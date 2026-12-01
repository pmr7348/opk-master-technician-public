import { useState } from "react";
import { SwitchControl, SwitchHiddenInput, SwitchRoot, SwitchThumb, Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { has, setVars, t } from "../../lib/content";
import { go, reload } from "../../lib/nav";
import { fmtTime } from "../../lib/time";
import { useOverlays } from "../../ui/overlay";
import { Bell, Shell } from "../../ui/Shell";
import { g, None, Row, SectionBand } from "../../ui/parts";
import { LoadingScreen, OfflineBanner, Problem } from "../../ui/StatusScreen";
import { LineBtn, PrimaryBtn } from "../../ui/btn";
import { ToastPill } from "../../components/custom/ToastPill";
import { ReviewSteps } from "../../ui/steps";

type Todo = { kind: string; icon: string; action: string };
type D = {
  resting: boolean; company: boolean; today: { time: string; work: string; area: string; door: string; leftHours: number }[];
  order: { work: string; area: string; distance: string; door: string; amount: string; seconds: number } | null;
  todos: Todo[]; installOffer: { area: string; work: string; door: string; seconds: number } | null; asRequest: { area: string; work: string; door: string; seconds: number } | null;
  settlement: { scheduled?: string; paid?: string; count?: number; nextPay?: string } | null; review: string[]; reviewCurrent: number;
};

/** 누른 줄이 가리키는 작업의 상태까지 들고 간다 — [화면, 상태] */
const TARGET: Record<string, [string, string?]> = {
  "open-failed-submit": ["job-detail", "submit-failed"], "open-job-detail": ["job-detail", "flag-reschedule"], "open-install-offer": ["job-detail", "install-offer"],
  "open-as-request": ["issue-report", "as-detail"], "open-offer-preview": ["offer-preview", "default"],
};

/** 홈 — 오늘 일정 · 새 주문 · 해야 할 일 · 이번 달 정산 (기본 · 빈 · 쉬는 중 · 끊김 · 승인 전 · 기업 소속 · 알림 꺼짐).
 *  시안 코드가 없는 화면이라 visual-spec home 과 같은 kit 부품(탭 화면 상단 · 문장형 제목 · 면 · Row · 구분 띠)으로 조립 */
export function Home({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const base = `screens.home.${view}`;
  const K = (k: string) => (has(`${base}.${k}`) ? `${base}.${k}` : `screens.home.default.${k}`);
  const Tx = (k: string, v?: Record<string, string | number>) => t(K(k), v);
  const own = (k: string) => has(`${base}.${k}`);
  const ov = useOverlays("home", view);
  const [rest, setRest] = useState(!d.resting);
  const toast = ov.active?.kind === "toast" ? <ToastPill message={Tx(rest ? "rest-toast-on" : "rest-toast")} testId={ov.active.id} /> : null;
  const go2 = (key: string) => () => { const [s, st] = TARGET[key] ?? ["job-detail"]; go(s, st); };

  /* 탭 화면 상단 — 로고 왼쪽 · 알림 종 오른쪽 (큰 제목 줄 · s-top) */
  const top = (
    <header className="s-top">
      <img className="h-logo" src="/assets/opk-master-logo.svg" alt={t("screens.login.splash.brand-logo")} />
      <span className="s-top-right"><Bell /></span>
    </header>
  );

  if (view === "loading") return <LoadingScreen top={top} text={Tx("title")} tab="home" lead />;
  if (view === "error") {
    return (
      <Shell top={top} tab="home">
        <section className="s-empty b-in" aria-live="polite">
          <img className="s-empty-art" src={g("state-error")} alt={""} />
          <Text as="p" textStyle="t8Bold" className="s-empty-h">{Tx("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{Tx("description")}</Text>
          <PrimaryBtn className="s-empty-cta" testId="retry" onClick={reload}>{Tx("retry")}</PrimaryBtn>
        </section>
      </Shell>
    );
  }

  // 승인 전 — 심사 안내 (승인되면 새 주문을 받을 수 있어요)
  if (view === "pre-approval") {
    return (
      <Shell top={top} tab="home">
        <section className="k-pend b-in">
          <img className="s-empty-art" src={g("state-locked")} alt={""} />
          <Text as="p" textStyle="t8Bold" className="s-empty-h">{Tx("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{Tx("description")}</Text>
          <div className="k-pend-card" data-testid="review-progress">
            <Text as="p" textStyle="t7Bold" className="k-pend-head" data-testid="review-banner">{Tx("review-banner")}</Text>
            <ReviewSteps current={d.reviewCurrent} steps={d.review.map((id) => ({ id, label: t(`${base}.review-progress.${id}`) }))} />
          </div>
          <PrimaryBtn className="s-empty-cta" testId="continue-review" onClick={() => go("signup-review", "training")}>{Tx("continue-review")}</PrimaryBtn>
        </section>
        <div className="s-gap" />
        <section className="s-sec b-in"><SectionBand>{Tx("today-title")}</SectionBand><None>{Tx("today-schedule-row.none")}</None></section>
        <div className="s-gap" />
        <section className="s-sec b-in"><SectionBand>{Tx("order-title")}</SectionBand><None>{Tx("new-order-row.none")}</None></section>
      </Shell>
    );
  }

  const empty = view === "empty";
  const resting = view === "resting";
  const heading = own("title") ? Tx("title") : Tx("greeting");
  const sub = own("description") ? Tx("description") : undefined;

  return (
    <Shell top={top} tab="home" overlay={toast}
      banner={view === "offline" ? <OfflineBanner title={Tx("offline-banner")} testId="offline-banner" /> : undefined}>
      {/* 문장형 큰 제목 */}
      {empty ? <img className="h-art" src={g("empty-home")} alt={""} /> : null}
      <section className="b-lead b-in" aria-live="polite">
        <Text as="h1" className="b-lead-h" textStyle="t9Bold">{heading}</Text>
        {sub ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" style={{ margin: 0 }}>{sub}</Text> : null}
      </section>

      {view === "push-blocked" ? (
        <div className="h-pushblock" data-testid="push-blocked-banner">
          <Problem>{Tx("push-blocked-banner")}</Problem>
          <div className="h-pushblock-act"><LineBtn kind="brand" className="b-secondary" testId="open-push-settings" onClick={() => go("app-settings")}>{Tx("open-push-settings")}</LineBtn></div>
        </div>
      ) : null}

      {empty ? (
        <div className="h-cta"><PrimaryBtn testId="open-schedule" onClick={() => go("schedule")}>{Tx("open-schedule")}</PrimaryBtn></div>
      ) : null}
      {resting ? (
        <div className="h-cta"><PrimaryBtn testId="turn-on-receiving" onClick={() => setRest(true)}>{Tx("turn-on-receiving")}</PrimaryBtn></div>
      ) : null}

      {/* 오늘 주문 받기 토글 — 면 상자(정보 면) 안 글자 라벨 + 스위치 */}
      {resting && !d.company ? null : !d.company ? (
        <div className="i-pay h-rest" data-testid="rest-toggle-row" onClick={(e) => { if ((e.target as HTMLElement).closest("label.seed-switch__root")) return; setRest(!rest); ov.open("rest-toggle"); }}>
          <Text textStyle="t6Bold" className="h-rest-t">{Tx(rest ? "rest-toggle.on" : "rest-toggle.off")}</Text>
          <SwitchRoot size="24" checked={rest} onCheckedChange={(c) => { setRest(c); ov.open("rest-toggle"); }} data-testid="rest-toggle">
            <SwitchControl><SwitchThumb /></SwitchControl>
            <SwitchHiddenInput aria-label={Tx("rest-toggle.aria")} />
          </SwitchRoot>
        </div>
      ) : (
        <div className="m-co b-in" data-testid="company-note">
          <img src={g("tile-company")} alt={""} />
          <span className="h-co-t">
            <Text as="p" textStyle="t7Bold" className="num" style={{ margin: 0 }}>{Tx("settlement.count", { count: d.settlement?.count ?? 0 })}</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" style={{ margin: 0 }}>{Tx("company-note", { company: String(data.vars.company) })}</Text>
          </span>
        </div>
      )}

      {/* 빈 화면에서도 '오늘 일정' 은 두고, 안내 문구(today-schedule-row.none)가 다른 날 일정으로 이어 준다 */}
      {(
        <>
        <div className="s-gap" />
        <section className="s-sec b-in" aria-label={Tx("today-title")}>
          <SectionBand>{Tx("today-title")}</SectionBand>
          {d.today.length ? (
            <ul className="s-list">
              {d.today.map((r) => (
                <Row key={r.time} icon="schedule-now" testId="today-schedule-row" onClick={() => go("job-detail", "arrival-day")}
                  title={Tx("today-schedule-row.title", { time: r.time, work: r.work })} meta={Tx("today-schedule-row.meta", { area: r.area, door: r.door })}
                  aria={Tx("today-schedule-row.aria", { time: r.time, work: r.work, area: r.area, door: r.door })}
                  sub={<Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="num s-row-step">{Tx("today-schedule-row.remaining", { left: t("common.time.hours", { h: r.leftHours }) })}</Text>} />
              ))}
            </ul>
          ) : <None>{Tx("today-schedule-row.none")}</None>}
        </section>

        </>
      )}

      <div className="s-gap" />
      <section className="s-sec b-in" aria-label={Tx("order-title")}>
        <SectionBand>{Tx("order-title")}</SectionBand>
        {d.order && rest ? (
          <ul className="s-list">
            <Row icon="place" testId="new-order-row" onClick={go2("open-offer-preview")}
              title={Tx("new-order-row.title", { work: d.order.work, area: d.order.area })} meta={Tx("new-order-row.meta", { door: d.order.door, distance: d.order.distance })}
              aria={Tx("new-order-row.aria", { work: d.order.work, area: d.order.area, door: d.order.door, amount: d.order.amount, time: fmtTime(d.order.seconds), company: String(data.vars.company) })}
              sub={d.company ? (
                <Text className="num" as="span" textStyle="t5Regular" color="fg.neutralMuted">{Tx("new-order-row.deadline", { time: fmtTime(d.order.seconds) })}</Text>
              ) : (
                <span className="s-sub-line">
                  <Text className="num" as="span" textStyle="t6Bold">{Tx("new-order-row.payout", { amount: d.order.amount })}</Text>
                  <Text className="num" as="span" textStyle="t5Regular" color={d.order.seconds && d.order.seconds <= 180 ? "fg.warning" : "fg.neutralMuted"}>{view === "offline" ? Tx("new-order-row.deadline") : Tx("new-order-row.deadline", { time: fmtTime(d.order.seconds) })}</Text>
                </span>
              )} />
          </ul>
        ) : <None>{d.order && !rest ? t("screens.home.resting.new-order-row.none") : Tx("new-order-row.none")}</None>}
      </section>

      {!d.company ? (
        <>
          <div className="s-gap" />
          <section className="s-sec b-in" aria-label={Tx("todo-title")}>
            <SectionBand>{Tx("todo-title")}</SectionBand>
            {d.todos.length || d.installOffer || d.asRequest ? (
              <ul className="s-list">
                {d.todos.filter((x) => x.kind !== "quote-kept" || own("todo.quote-kept")).map((x) => (
                  <Row key={x.kind} icon={x.icon} testId="todo-row" onClick={x.action ? (x.kind === "reschedule" ? () => go("job-detail", "flag-reschedule") : go2(x.action)) : () => go("signup-review", "needs-fix")}
                    title={Tx(`todo.${x.kind}`)} meta={x.kind === "quote-kept" ? Tx("todo-row.kept-meta") : Tx("todo-row.meta", { area: String(data.vars.dong), work: String(data.vars.work) })}
                    aria={Tx("todo-row.aria", { title: Tx(`todo.${x.kind}`), area: String(data.vars.dong), work: String(data.vars.work) })}
                    warn={x.kind === "quote-unsent" || x.kind === "reschedule"} />
                ))}
                {d.installOffer ? <Row icon="work" testId="open-install-offer" onClick={go2("open-install-offer")} title={Tx("install-offer-row.title", { area: d.installOffer.area })}
                  meta={Tx("install-offer-row.meta", { work: d.installOffer.work, door: d.installOffer.door, time: fmtTime(d.installOffer.seconds) })}
                  aria={Tx("install-offer-row.aria", { area: d.installOffer.area, work: d.installOffer.work, door: d.installOffer.door, time: fmtTime(d.installOffer.seconds) })} /> : null}
                {d.asRequest ? <Row icon="shield" testId="open-as-request" onClick={go2("open-as-request")} title={Tx("as-request-row.title", { area: d.asRequest.area })}
                  meta={Tx("as-request-row.meta", { work: d.asRequest.work, door: d.asRequest.door, time: fmtTime(d.asRequest.seconds) })}
                  aria={Tx("as-request-row.aria", { area: d.asRequest.area, work: d.asRequest.work, door: d.asRequest.door, time: fmtTime(d.asRequest.seconds) })} /> : null}
              </ul>
            ) : <None>{Tx("todo-row.none")}</None>}
          </section>

          <div className="s-gap" />
          <section className="s-sec b-in" aria-label={Tx("settlement-title")}>
            <SectionBand>{Tx("settlement-title")}</SectionBand>
            {d.settlement?.scheduled ? (
              <>
                <ul className="s-list">
                  <Row icon="money" testId="month-settlement-summary" onClick={() => go("settlement")} title={Tx("settlement.scheduled", { amount: d.settlement.scheduled })}
                    aria={Tx("month-settlement-summary.aria", { amount: d.settlement.scheduled, paid: d.settlement.paid ?? "" })} />
                  <Row icon="money" onClick={() => go("settlement")} title={Tx("settlement.paid", { amount: d.settlement.paid ?? "" })}
                    aria={Tx("month-settlement-summary.aria", { amount: d.settlement.scheduled, paid: d.settlement.paid ?? "" })} />
                </ul>
                {has(`${base}.month-settlement-summary.next-pay`) || has("screens.home.default.month-settlement-summary.next-pay") ? (
                  <Text as="p" className="num h-nextpay" textStyle="t5Regular" color="fg.neutralMuted">{Tx("month-settlement-summary.next-pay", { date: d.settlement.nextPay ?? "" })}</Text>
                ) : null}
              </>
            ) : <None>{Tx("month-settlement-summary.none")}</None>}
          </section>
        </>
      ) : null}
    </Shell>
  );
}
