import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { goBack } from "../../lib/nav";
import { Shell } from "../../ui/Shell";
import { OfflineBanner } from "../../ui/StatusScreen";
import { PrimaryBtn } from "../../ui/btn";
import { g } from "../../ui/parts";
import { ErrorView, Pill, SkelList, TopBar } from "../../ui/b3";
import { Band, SetRow, keysOf } from "../../ui/b5";
import { Edits } from "./Edits";
import { saved } from "./shared";
import type { D } from "./shared";

const EDITS = ["region-edit", "rest-edit", "notify-edit", "account-edit", "account-identity", "account-verifying", "account-verify-failed"];

/** 내 활동 설정 — 설명 한 줄 → 주문 받는 곳 · 주문 받는 때 · 정산 값 줄 + 알림 스위치, 줄을 누르면 편집 화면 (기본 · 빈 · 기업 소속 · 끊김 · 승인 전 + 편집 7상태). 정본 시안 ActivitySettingsB 를 그대로 옮김 */
export function ActivitySettings({ view, data, onView }: { view: string; data: ScreenResponse; onView: (v: string | null) => void }) {
  const d = data.data as unknown as D;
  setVars({ ...data.vars, company: d.company });
  const { T, def } = keysOf("activity-settings", view);
  const top = <TopBar title={t(`${def}.top-bar-title`)} onBack={goBack} />;

  if (EDITS.includes(view)) return <Edits view={view} d={d} onView={onView} notify />;
  if (view === "loading") return <Shell top={top} busy label={T("title")}><SkelList title={T("title")} rows={4} /></Shell>;
  if (view === "error") return <Shell top={top}><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;

  const emptyRegion = view === "empty";
  const company = view === "company";
  const offline = view === "offline";
  const lock = offline;
  const intro = t(`${def}.description`);
  const savedRegion = saved.region;
  const pickLabel = (p: { city: string; district: string }) => t("screens.activity-settings.region-edit.region-district-pick.label", p);
  const regionValue = savedRegion ? (savedRegion.length === 1 ? T("row.region.value-one", { region: pickLabel(savedRegion[0]) }) : T("row.region.value", { region: pickLabel(savedRegion[0]), n: savedRegion.length - 1 })) : emptyRegion || d.region.count === 0 ? T("row.region.value-none") : d.region.count === 1 ? T("row.region.value-one", { region: d.region.first }) : T("row.region.value", { region: d.region.first, n: d.region.count - 1 });
  const restValue = d.rest ? T("row.rest.value", d.rest) : T("row.rest.value-none");
  const notifyValue = emptyRegion ? T("row.notify.value-all") : T("row.notify.value", { from: d.notify.from, to: d.notify.to });
  const accountValue = emptyRegion ? T("row.account.value-none") : T("row.account.value", d.account);
  const go2 = (v: string) => (lock ? undefined : () => onView(v));
  const rows = (
    <>
      <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
        <Band>{T("section-band.region")}</Band>
        <ul className="s-list"><SetRow tile="tile-place" label={T("row.region")} value={regionValue} muted={emptyRegion} disabled={lock} testId="open-setting-item" onClick={go2("region-edit")} aria={T("row.region.aria", { value: regionValue })} /></ul>
      </section>
      <div className="s-gap" />
      <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
        <Band>{T("section-band.time")}</Band>
        <ul className="s-list">
          <SetRow tile="tile-schedule" label={T("row.rest")} value={restValue} muted={!d.rest} disabled={lock} testId="setting-row" onClick={go2("rest-edit")} aria={T("row.rest.aria", { value: restValue })} />
          <SetRow tile="tile-clock" label={T("row.notify")} value={notifyValue} disabled={lock} testId="setting-row" onClick={go2("notify-edit")} aria={T("row.notify.aria", { value: notifyValue })} />
          
        </ul>
      </section>
      <div className="s-gap" />
      <section className="s-sec b-in" style={{ ["--i" as string]: 3 }}>
        <Band>{T("section-band.account")}</Band>
        <ul className="s-list">
          {company ? (
            <li className="s-li"><p className="m-co" style={{ margin: 0 }}><img src={g("tile-company")} alt={""} /><Text textStyle="t5Regular">{T("description", { company: d.company })}</Text></p></li>
          ) : (
            <SetRow tile="tile-account" label={T("row.account")} value={accountValue} muted={emptyRegion} disabled={lock} testId="setting-row" onClick={go2("account-edit")} aria={T("row.account.aria", { value: accountValue })} />
          )}
        </ul>
      </section>
    </>
  );

  return (
    <Shell top={top}
      banner={offline ? <OfflineBanner title={T("offline-banner")} desc={T("description")} testId="offline-banner" /> : view === "pre-approval" ? <div className="k-chips-scroll"><Pill tone="neutral">{T("review-banner")}</Pill></div> : undefined}>
      <span className="b5-mark" aria-hidden="true" />
      {emptyRegion ? (
        <section className="a-ok b-in">
          <img className="s-empty-art" src={g("empty-region")} alt={""} />
          <Text as="p" textStyle="t8Bold" className="s-empty-h">{T("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{T("description")}</Text>
          <PrimaryBtn className="s-empty-cta" testId="add-region" onClick={() => onView("region-edit")}>{T("add-region")}</PrimaryBtn>
        </section>
      ) : <p className="a-desc"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{intro}</Text></p>}
      {rows}
    </Shell>
  );
}
