import { useState } from "react";
import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { go, replace } from "../../lib/nav";
import { Dialog } from "../../ui/b4";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { OfflineBanner, Problem } from "../../ui/StatusScreen";
import { OverlayHost } from "../../ui/OverlayHost";
import { ErrorView, PendingReview, Pill, Row, SkelLead, SkelList, TopBar } from "../../ui/b3";
import { ListRow } from "../../ui/rows";
import { g } from "../../ui/parts";
import { keysOf } from "../../ui/b5";
import { SegmentBar } from "../../components/custom/SegmentProgress";

type D = {
  name: string; grade: string; company: string; stats: { done: string; paid: string };
  master: { done: string; paid: string; days: number; jobs: number; on: number; total: number };
  grade2: { on: number; total: number; left: number; next: string };
  pending: number; review: string[]; reviewCurrent: number;
};

/** 마이 — 큰 이름 + 등급 칩 → 이번 달 두 칸 → 게이지 카드 → 메뉴 행 → 로그아웃 (기본 · 기업 소속 · 신규 기사 · 보내지 않은 제출 · 승인 전 · 끊김). 정본 시안 MyPageB 를 그대로 옮김 */
export function MyPage({ view, data }: { view: string; data: ScreenResponse }) {
  const d = data.data as unknown as D;
  setVars({ ...data.vars, name: d.name, n: d.pending, days: d.master?.days, jobs: d.master?.jobs, company: d.company, grade: d.grade });
  const { T, def } = keysOf("my-page", view);
  const ov = useOverlays("my-page", view);
  const [lo, setLo] = useState(false);
  const top = <TopBar title={t(`${def}.top-bar-title`)} />;
  const money = (a: string) => T("stats.paid-value", { amount: a });

  if (view === "loading") {
    return (
      <Shell top={top} tab="my" busy label={T("title")}>
        <section className="m-prof" aria-hidden="true"><span className="m-ava" /><SkelLead lines={2} /></section>
        <SkelList title={T("title")} rows={4} />
      </Shell>
    );
  }
  if (view === "error") return <Shell top={top} tab="my"><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;
  if (view === "pre-approval") return <Shell top={top} tab="my"><PendingReview base="screens.my-page.pre-approval" doneCount={d.reviewCurrent} steps={d.review} onContinue={() => go("signup-review", "training")} /></Shell>;

  const company = view === "company";
  const master = view === "new-master";
  const pend = view === "pending-submit";
  const open = t(`${def}.open-menu-item`);
  const menu = (tile: string, key: string, to: string, testId: string) => {
    const title = T(key);
    return <Row tile={tile} title={title} aria={`${title} ${open}`} testId={testId} onClick={() => go(to)} />;
  };
  const stats = master ? d.master : d.stats;

  return (
    <Shell top={top} tab="my"
      banner={view === "offline" ? <OfflineBanner title={T("offline-banner")} desc={T("description")} testId="offline-banner" /> : undefined}
      overlay={<OverlayHost screen="my-page" view={view} ov={ov} onConfirm={() => replace("login", "default")} />}>
      <span className="b5-mark" aria-hidden="true" />
      {lo ? <Dialog testId="logout-dialog" title={t("screens.my-page.default.logout-dialog.title")} desc={t("screens.my-page.default.logout-dialog.description")} left={{ label: t("screens.my-page.default.logout-dialog.cancel"), onClick: () => setLo(false) }} right={{ label: t("screens.my-page.default.logout-dialog.confirm"), onClick: () => replace("login", "default") }} /> : null}
      {/* 프로필 — 큰 이름 + 등급 칩 (raw 024 · 038) */}
      <section className="m-prof b-in">
        <span className="m-ava"><img src={g("tile-person")} alt={T("profile-avatar.aria", { name: d.name })} /></span>
        <div className="m-prof-text">
          <Text as="p" textStyle="t9Bold">{T("profile-name", { name: d.name })}</Text>
          {master ? <Pill tone="brand">{T("title")}</Pill> : <Pill tone="neutral">{T("profile-grade", { grade: d.grade })}</Pill>}
        </div>
      </section>
      {company ? (
        <p className="m-co b-in"><img src={g("tile-company")} alt={""} /><Text textStyle="t5Regular">{T("company-note", { company: d.company })}</Text></p>
      ) : (
        <section className="m-stats b-in" style={{ ["--i" as string]: 1 }} aria-label={T("stats.aria")}>
          <div className="m-stat"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("stats.done-label")}</Text><Text as="span" textStyle="t8Bold" className="num">{T("stats.count-unit", { n: stats.done })}</Text></div>
          <div className="m-stat"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("stats.paid-label")}</Text><Text as="span" textStyle="t8Bold" className="num">{money(stats.paid)}</Text></div>
        </section>
      )}
      {pend ? <div className="n-pend"><Problem tone="warning" testId="pending-banner">{T("pending-banner", { n: d.pending })}</Problem></div> : null}
      {master ? (
        <section className="m-gauge b-in" style={{ ["--i" as string]: 1 }} aria-label={T("description")}>
          <div className="m-gauge-head"><OpkIcon name="clock" size={20} /><Text as="p" textStyle="t6Bold">{T("description", { days: d.master.days, jobs: d.master.jobs })}</Text></div>
          <SegmentBar on={d.master.on} total={d.master.total} role="img" aria-label={T("gauge.bar-aria", { on: d.master.on, total: d.master.total })} />
          <div className="m-gauge-foot"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("gauge.foot-label")}</Text><Text as="span" textStyle="t5Medium" className="num">{T("gauge.foot-count", { done: d.master.on, total: d.master.total })}</Text></div>
        </section>
      ) : null}
      {!master && !company ? (
        <section className="m-gauge b-in" style={{ ["--i" as string]: 1 }} aria-label={T("gauge.next-grade", { n: d.grade2.left })}>
          <div className="m-gauge-head"><img src={g("tile-certificate")} alt={""} /><Text as="p" textStyle="t6Bold">{T("gauge.next-grade", { n: d.grade2.left })}</Text></div>
          <SegmentBar on={d.grade2.on} total={d.grade2.total} role="img" aria-label={T("gauge.bar-aria", { on: d.grade2.on, total: d.grade2.total })} />
          <div className="m-gauge-foot"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("gauge.foot", { grade: d.grade })}</Text><Text as="span" textStyle="t5Medium" className="num">{T("gauge.foot", { grade: d.grade2.next })}</Text></div>
        </section>
      ) : null}
      <div className="s-gap" />
      <section className="s-sec m-menu b-in" style={{ ["--i" as string]: 2 }}>
        <ul className="s-list">
          {!company ? menu("tile-money", "menu.settlement", "settlement", "menu-settlement") : null}
          {menu("tile-certificate", "menu.training", "training", "menu-training")}
          {menu("tile-place", "menu.settings", "activity-settings", "menu-settings")}
          {menu("tile-notice", "menu.notices", "notices", "menu-notices")}
          {menu("tile-settings", "menu.app-settings", "app-settings", "menu-app-settings")}
          {menu("tile-support", "menu.contact", "support", "menu-contact")}
        </ul>
      </section>
      <div className="s-gap" />
      <section className="s-sec m-menu m-logout">
        <ul className="s-list">
          <ListRow tile="tile-logout" title={T("menu.logout")} aria={T("menu.logout")} chev={false} testId="logout-button" onClick={view === "offline" ? undefined : () => { if (!ov.open("logout-button")) setLo(true); }} />
        </ul>
        {view === "offline" ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="b-note" data-testid="logout-disabled-reason">{T("logout-disabled-reason")}</Text> : null}
      </section>
    </Shell>
  );
}

