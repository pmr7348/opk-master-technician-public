import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { has, setVars, t } from "../../lib/content";
import { go, goBack } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { CountFitAmount, STEPS_B } from "../../ui/FitAmount";
import { OfflineBanner } from "../../ui/StatusScreen";
import { LineBtn, PrimaryBtn, TextBtn } from "../../ui/btn";
import { Band, g } from "../../ui/parts";
import { ErrorView, Pill, Row, SkelLead, SkelList, TopBar, splitMeta, tileOfKind } from "../../ui/b3";
import { InfoBubble } from "../../ui/seed";

type D = {
  who: string; job: { work: string; kind: string; area: string; date: string; door: string }; jobPick: string; jobState: string; amount: string; payDate: string; paidDate: string;
  account: string; settlementNo: string; feeRate: number; gross: string; fee: string; deduction: string | null; deductionItem: string | null; company: string;
};

/** 정산 상세 — 작은 이름 줄 → 화면 최대 금액 → 영수증(이렇게 계산했어요) → 하단 버튼 (지급 예정 · 지급 완료 · 보류 · 업체 소속 · 끊김). 정본 시안 SettlementDetailB 를 그대로 옮김 */
export function SettlementDetail({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const base = `screens.settlement-detail.${view}`;
  const def = "screens.settlement-detail.default";
  const own = (k: string) => has(`${base}.${k}`);
  const K = (k: string) => (own(k) ? `${base}.${k}` : `${def}.${k}`);
  const T = (k: string, v?: Record<string, string | number>) => t(K(k), v);
  const ov = useOverlays("settlement-detail", view);
  const money = (a: string) => t("screens.settlement.default.settlement-row.amount", { amount: a });
  const top = <TopBar title={T("top-bar-title")} onBack={goBack} />;

  if (view === "loading") return <Shell top={top} busy label={T("title")}><SkelLead /><SkelList title={T("title")} rows={3} /></Shell>;
  if (view === "error") return <Shell top={top}><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;

  const paid = view === "paid";
  const hold = view === "on-hold";
  const company = view === "company";
  const toJob = () => go("job-detail", company ? "company-done" : d.jobState, d.jobPick);

  /* company — 금액은 업체가 받아서 숨긴다 (DR-33) */
  if (company) {
    return (
      <Shell top={top} bar={<LineBtn kind="gray" className="cta-56" testId="open-job-detail" onClick={toJob}>{T("open-job-detail")}</LineBtn>}>
        <section className="s-lead-blk b-in">
          <p className="s-who"><img src={g(tileOfKind("install"))} alt={""} /><Text textStyle="t5Medium" color="fg.neutralMuted">{d.who}</Text><Pill tone="positive">{T("status-badge")}</Pill></p>
          <Text as="h1" textStyle="t9Bold" className="b-lead-h">{T("title")}</Text>
          <p className="s-co"><img src={g("tile-company")} alt={""} /><Text textStyle="t5Regular" color="fg.neutral">{T("description", { company: d.company })}</Text></p>
        </section>
        <Band />
        <section className="s-sec b-in">
          <Text as="h2" textStyle="t7Bold" className="s-sec-h">{T("section-band.payinfo")}</Text>
          <dl className="s-info">
            <div><dt>{T("row.to")}</dt><dd>{d.company}</dd></div>
            <div><dt>{T("row.settlement-no")}</dt><dd className="num">{d.settlementNo}</dd></div>
          </dl>
        </section>
      </Shell>
    );
  }

  const badge = hold ? <Pill tone="warning" warn>{T("status-badge")}</Pill>
    : paid ? <Pill tone="positive">{T("status-badge")}</Pill>
    : <Pill tone="neutral">{T("status-badge")}</Pill>;
  const popOpen = ov.active?.id === "deduction-popover";
  const canHelp = has(`${base}.deduction-popover.title`);
  const payDate = paid ? d.paidDate : d.payDate;

  return (
    <Shell top={top}
      banner={view === "offline" ? <OfflineBanner title={T("offline-banner")} desc={T("description")} testId="offline-banner" /> : undefined}
      bar={hold
        ? <PrimaryBtn testId="write-opinion" onClick={() => go("issue-report", "opinion-form")}>{T("write-opinion")}</PrimaryBtn>
        : <><LineBtn kind="gray" className="cta-56" testId="open-job-detail" onClick={toJob}>{T("open-job-detail")}</LineBtn>
          <TextBtn testId="contact-settlement" onClick={() => go("support", "inquiry-form")}>{T("contact-ops")}</TextBtn></>}>
      {/* 1) 작은 이름 줄 + 화면 최대 금액 — 아이콘은 작업 종류(시공 = 문) */}
      <section className="s-lead-blk b-in">
        <p className="s-who">
          <img src={g(tileOfKind(d.job.kind))} alt={""} />
          <Text textStyle="t5Medium" color="fg.neutralMuted">{d.who}</Text>
          {badge}
        </p>
        {hold
          ? <Text as="h1" textStyle="t7Bold" className="s-sent">{T("title")}</Text>
          : <Text as="p" textStyle="t6Medium" color="fg.neutralMuted" className="s-sent">{t(`screens.settlement.default.label.${paid ? "paid" : "scheduled"}`)}</Text>}
        <CountFitAmount className={`b-display s-display${hold ? " is-muted" : ""}`} steps={STEPS_B} finalText={money(d.amount)}
          label={hold ? T("amount-breakdown.title", { amount: d.amount }) : T("title", { amount: d.amount })} />
        {hold
          ? <Text as="p" textStyle="t5Regular" color="fg.neutral" className="s-hold-desc">{T("description")}</Text>
          : <Text as="p" textStyle="t5Regular" color="fg.neutral" className="num">{T("pay-date", { date: payDate })}</Text>}
      </section>

      {/* 2) 영수증 — 이렇게 계산했어요. 빼는 돈은 눌러 펼침 · 뜻 풀이는 줄 안에서 펼쳐 아래 합계 줄을 가리지 않는다 (pv-86) */}
      <section className="s-receipt b-in" aria-label={T("section-band.breakdown")}>
        <Text as="h2" textStyle="t7Bold" className="s-rc-h">{T("section-band.breakdown")}</Text>
        <dl className="s-rc" data-testid="breakdown-row">
          <div className="s-rc-r"><dt>{T("row.gross")}</dt><dd className="num">{money(d.gross)}</dd></div>
          <div className="s-rc-r"><dt>{T("row.fee-rate", { rate: d.feeRate })}</dt><dd className="num">{money(d.fee)}</dd></div>
          {d.deduction ? (
            <div className="s-rc-box is-open">
              <div className="s-rc-r s-rc-tog">
                <dt>
                  <span className="s-rc-label">{T("row.deduction")}</span>
                  {canHelp ? (
                    <InfoBubble open={popOpen} onOpenChange={(o) => (o ? ov.open("deduction-help-button") : ov.close())} label={t(`${def}.deduction-popover.title`)} triggerTestId="deduction-help-button" testId="deduction-popover"
                      title={t(`${def}.deduction-popover.title`)} desc={t(`${def}.deduction-popover.description`)} />
                  ) : null}
                </dt>
                <dd className="num">{money(d.deduction)}</dd>
              </div>
              <div className="s-rc-more">
                <div><div className="s-rc-sub"><span>{d.deductionItem}</span><span className="num">{money(d.deduction)}</span></div></div>
              </div>
            </div>
          ) : null}
          <div className="s-rc-r s-rc-total"><dt>{hold ? T("row.payout-hold") : T("row.payout")}</dt><dd className={`num${hold ? " s-muted-val" : ""}`}>{money(d.amount)}</dd></div>
        </dl>
      </section>

      <section className={`s-sec b-in s-after-receipt${view === "offline" ? " fold-20" : ""}`}>
        <Text as="h2" textStyle="t7Bold" className="s-sec-h">{T("section-band.payinfo")}</Text>
        <dl className="s-info">
          <div><dt>{T("row.pay-date")}</dt><dd className={hold ? "s-muted-val" : "num"}>{hold ? T("row.hold-date") : payDate}</dd></div>
          <div><dt>{T("row.account")}</dt><dd className="num">{d.account}</dd></div>
          {hold ? null : <div><dt>{T("row.settlement-no")}</dt><dd className="num">{d.settlementNo}</dd></div>}
        </dl>
      </section>

      {/* 3) 보류 — 하단 버튼이 '의견 쓰기'라 작업으로 가는 길은 이 줄이 맡는다 (DR-51) */}
      {hold ? (
        <section className="s-sec b-in">
          <Text as="h2" textStyle="t7Bold" className="s-sec-h">{T("section-band.job")}</Text>
          <ul className="s-list">
            <Row tile={tileOfKind(d.job.kind)} testId="open-job-detail" onClick={toJob}
              title={t("screens.job-list.default.job-row.title", { work: d.job.work, area: d.job.area })}
              meta={splitMeta(t("screens.job-list.default.job-row.meta", { date: d.job.date, door: d.job.door }))}
              aria={t("screens.job-list.default.job-row.aria", { work: d.job.work, area: d.job.area, date: d.job.date })} />
          </ul>
        </section>
      ) : null}
    </Shell>
  );
}
