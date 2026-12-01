import { useState } from "react";
import { showToast } from "../../lib/toast";
import { Text, ActionButton } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { fill, has, raw, setVars, t } from "../../lib/content";
import { go } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { CountFitAmount, STEPS_B } from "../../ui/FitAmount";
import { OfflineBanner } from "../../ui/StatusScreen";
import { PrimaryBtn, TextBtn } from "../../ui/btn";
import { SectionBand } from "../../ui/parts";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { FloatingSheet } from "../../components/custom/FloatingSheet";
import { CountBand, Empty, ErrorView, Opt, PendingReview, Pill, Row, SkelLead, SkelList, TopBar, splitMeta, tileOfKind, type PayBadge } from "../../ui/b3";
import { InfoBubble } from "../../ui/seed";
import { RadioList } from "../../ui/seed";

type Status = "scheduled" | "paid" | "hold";
type Pay = { id: string; kind: string; work: string; area: string; date: string; amount: string; status: Status; payDate?: string };
type D = {
  periodLabel: string; periods: { id: string; meta: string }[]; nextPay: string; list: Pay[];
  flow: { paid: number; scheduled: number; hold: number }; sum: { scheduled: string; paid: string; hold: string }; holdCount: number;
  company: { count: number; name: string }; doneJobs: { id: string; kind: string; work: string; area: string; date: string; state: string; pick: string }[]; review: string[]; reviewCurrent: number;
};

const BADGE: Record<Status, PayBadge> = { scheduled: "now", paid: "done", hold: "alert" };

/** 정산 — 이번 달 받을 돈(화면 최대 숫자) + 돈의 흐름 막대 + 받은 돈 · 보류된 돈 + 상태별 건별 줄 (기본 · 보류 · 업체 소속 · 빈 · 끊김 · 승인 전). 정본 시안 SettlementB 를 그대로 옮김 */
export function Settlement({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const base = `screens.settlement.${view}`;
  const def = "screens.settlement.default";
  const own = (k: string) => has(`${base}.${k}`);
  const K = (k: string) => (own(k) ? `${base}.${k}` : `${def}.${k}`);
  const T = (k: string, v?: Record<string, string | number>) => t(K(k), v);
  const ov = useOverlays("settlement", view);
  const [period, setPeriod] = useState(d.periods?.[0]?.id ?? "");
  const [appliedPeriod, setAppliedPeriod] = useState(d.periods?.[0]?.id ?? "");
  const periodLabel = d.periods?.find((p) => p.id === appliedPeriod)?.meta ?? d.periodLabel;
  const money = (a: string) => t(`${def}.settlement-row.amount`, { amount: a });

  const top = (
    <TopBar title={T("top-bar-title")} right={!d.periodLabel ? undefined :
      <ActionButton variant="ghost" size="medium" aria-haspopup="dialog" data-testid="period-select-button" onClick={() => ov.open("period-select-button")}>
        <span className="num">{periodLabel}</span><OpkIcon name="chevron-down" />
      </ActionButton>} />
  );

  if (view === "loading") return <Shell top={top} tab="settlement" busy label={T("title")}><SkelLead /><SkelList title={T("title")} rows={3} /></Shell>;
  if (view === "error") return <Shell top={top} tab="settlement"><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;
  if (view === "pre-approval") {
    return <Shell top={top} tab="settlement"><PendingReview base={base} doneCount={d.reviewCurrent} steps={d.review} onContinue={() => go("signup-review", "training")} /></Shell>;
  }
  if (view === "empty") {
    return (
      <Shell top={top} tab="settlement">
        <Empty art="empty-settlement" title={T("title")} desc={T("description")}
          cta={<PrimaryBtn className="s-empty-cta" testId="open-job-list" onClick={() => go("job-list")}>{T("open-job-list")}</PrimaryBtn>} />
      </Shell>
    );
  }

  const sheet = (
    <FloatingSheet open={ov.active?.id === "period-sheet"} onClose={ov.close} testId="period-sheet" title={t(`${def}.period-sheet.title`)}
      footer={<>
        <PrimaryBtn testId="period-confirm" onClick={() => { setAppliedPeriod(period); ov.close(); showToast("period-applied"); }}>{t(`${def}.period-sheet.confirm`)}</PrimaryBtn>
        <TextBtn onClick={ov.close}>{t(`${def}.period-sheet.close`)}</TextBtn>
      </>}>
      <RadioList value={period} onValueChange={setPeriod}>
        {d.periods.map((p) => <Opt key={p.id} value={p.id} title={t(`${def}.period-sheet.option.${p.id}`)} meta={p.meta} />)}
      </RadioList>
    </FloatingSheet>
  );

  /* 업체 소속 — 돈은 업체가 받는다. 마친 건수 + 마친 작업만 (DR-33) */
  if (view === "company") {
    const [pre, post] = String(raw(`${base}.title`)).split("{count}");
    return (
      <Shell top={top} tab="settlement" overlay={sheet}>
        <section className="s-lead-blk b-in">
          <Text as="h1" textStyle="t9Bold" className="b-lead-h">{fill(pre)}<span className="b-em num">{d.company.count}</span>{fill(post ?? "")}</Text>
          <p className="s-co"><img src="/assets/2d-v2/tile-company.svg" alt={""} /><Text textStyle="t5Regular" color="fg.neutral">{T("description", { company: d.company.name })}</Text></p>
        </section>
        <div className="s-gap" />
        <section className="s-sec b-in">
          <SectionBand>{T("section-band.done")}</SectionBand>
          <ul className="s-list">
            {d.doneJobs.map((j) => {
              const v = { work: j.work, area: j.area, date: j.date };
              return (
                <Row key={j.id} tile={tileOfKind(j.kind)} badge="done" testId="settlement-row" onClick={() => go("job-detail", j.state, j.pick)}
                  title={T("settlement-row.title", v)} meta={T("settlement-row.meta", v)} aria={T("settlement-row.aria", v)} />
              );
            })}
          </ul>
        </section>
      </Shell>
    );
  }

  const hold = view === "on-hold";
  const list = d.list.filter((p) => hold || p.status !== "hold");
  const by = (s: Status) => list.filter((p) => p.status === s);
  const sched = by("scheduled"), paid = by("paid"), held = by("hold");
  const statusText = (s: Status) => t(`${def}.status.${s}`);

  const payRows = (items: Pay[]) => (
    <ul className="s-list">
      {items.map((p) => {
        const metaKey = has(K(`settlement-row.meta.${p.status}`)) ? `settlement-row.meta.${p.status}` : "settlement-row.meta";
        const parts = splitMeta(T(metaKey, { date: p.date, status: statusText(p.status), "pay-date": p.payDate ?? "" }));
        return (
          <Row key={p.id} tile={tileOfKind(p.kind)} badge={BADGE[p.status]} testId="settlement-row" onClick={() => go("settlement-detail", p.status === "hold" ? "on-hold" : p.status === "paid" ? "paid" : "default", p.id)}
            title={T("settlement-row.title", { work: p.work, area: p.area })}
            meta={[parts[0], <span className={`s-nb${p.status === "hold" ? " s-hold-txt" : ""}`}>{parts[1]}</span>]}
            end={<Text as="span" textStyle="t6Bold" className="num">{T("settlement-row.amount", { amount: p.amount })}</Text>}
            aria={T("settlement-row.aria", { work: p.work, area: p.area, status: statusText(p.status), amount: p.amount })} />
        );
      })}
    </ul>
  );

  const popOpen = ov.active?.id === "pay-rule-popover";
  const flowLabel = (k: "paid" | "scheduled" | "hold") => (k === "scheduled" ? statusText("scheduled") : k === "paid" ? t(`${def}.label.paid`) : statusText("hold"));

  return (
    <Shell top={top} tab="settlement" overlay={sheet}
      banner={view === "offline" ? <OfflineBanner title={T("offline-banner")} desc={T("description")} testId="offline-banner" /> : undefined}>
      {/* 1단 — 라벨 + 핵심 금액(화면 최대 숫자) + 다음 지급일 */}
      <section className="s-lead-blk b-in">
        <Text as="p" textStyle="t6Medium" color="fg.neutralMuted" className="s-cap">{t(`${def}.caption`)}</Text>
        <CountFitAmount className="b-display s-display" steps={STEPS_B} finalText={money(d.sum.scheduled)} label={T("month-summary", { amount: d.sum.scheduled })} />
        <div className="s-nextpay">
          <Text as="span" textStyle="t5Regular" color="fg.neutral">{T("next-pay-date", { date: d.nextPay })}</Text>
          <InfoBubble open={popOpen} onOpenChange={(o) => (o ? ov.open("pay-rule-info-button") : ov.close())} label={t(`${def}.pay-rule-info.aria`)} triggerTestId="pay-rule-info-button" testId="pay-rule-popover"
            title={t(`${def}.pay-rule-popover.title`)} desc={t(`${def}.pay-rule-popover.description`)} />
        </div>
      </section>
      {/* 작은 정보 시각화 — 이번 달 돈의 흐름(받은 · 지급 예정 · 보류) 비율 막대 */}
      <section className="s-flow b-in">
        <div className="s-flow-bar" role="img" aria-label={t(`${def}.money-flow.aria`, { scheduled: d.sum.scheduled, paid: d.sum.paid, hold: d.sum.hold })}>
          <i className="is-paid" style={{ flexGrow: d.flow.paid }} /><i className="is-sched" style={{ flexGrow: d.flow.scheduled }} />{d.flow.hold > 0 ? <i className="is-hold" style={{ flexGrow: d.flow.hold }} /> : null}
        </div>
        <div className="s-flow-key">
          <Text as="span" textStyle="t4Regular" color="fg.neutral"><i className="is-paid" />{flowLabel("paid")}</Text>
          <Text as="span" textStyle="t4Regular" color="fg.neutral"><i className="is-sched" />{flowLabel("scheduled")}</Text>
          {d.flow.hold > 0 ? <Text as="span" textStyle="t4Regular" color="fg.neutral"><i className="is-hold" />{flowLabel("hold")}</Text> : null}
        </div>
      </section>
      {/* 2단 — 연회색 면 안 두 숫자 */}
      <section className="s-sum b-in">
        <div className="s-sum-i">
          <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("label.paid")}</Text>
          <Text as="span" textStyle="t8Bold" className="num">{money(d.sum.paid)}</Text>
        </div>
        <div className={`s-sum-i${hold ? " is-hold" : ""}`}>
          <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("label.hold")}</Text>
          <Text as="span" textStyle="t8Bold" className="num">{money(d.sum.hold)}</Text>
          {hold ? <Pill tone="warning" warn>{T("problem-banner", { n: d.holdCount })}</Pill> : null}
        </div>
      </section>
      {hold ? <p className="s-holdnote b-in" data-testid="problem-banner"><Text as="span" textStyle="t5Regular" color="fg.neutral">{T("description")}</Text></p> : null}
      {/* 3단 — 상태별 묶음 + 건별 행 */}
      {hold ? <section className="s-sec b-in"><CountBand count={t(`${def}.section-band.count`, { n: held.length })}>{T("section-band.hold")}</CountBand>{payRows(held)}</section> : null}
      <section className="s-sec b-in"><CountBand count={t(`${def}.section-band.count`, { n: sched.length })}>{T("section-band.scheduled")}</CountBand>{payRows(sched)}</section>
      <section className="s-sec b-in"><CountBand count={t(`${def}.section-band.count`, { n: paid.length })}>{T("section-band.paid")}</CountBand>{payRows(paid)}</section>
    </Shell>
  );
}
