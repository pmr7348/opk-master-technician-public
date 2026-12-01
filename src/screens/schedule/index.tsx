import { useState } from "react";
import { Skeleton, Text, ActionButton } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { has, setVars, t } from "../../lib/content";
import { go } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { OfflineBanner } from "../../ui/StatusScreen";
import { PrimaryBtn, TextBtn } from "../../ui/btn";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { FloatingSheet } from "../../components/custom/FloatingSheet";
import { Empty, ErrorView, Opt, PendingReview, Pill, Row, SkelList, TopBar, splitMeta, tileOfKind } from "../../ui/b3";
import { RadioList } from "../../ui/seed";

type Job = { id: string; time: string; kind: string; work: string; area: string; door: string; state: string; pick?: string };
type D = {
  today: number; monthLabel: string; week: { d: number; w: string; name: string }[]; byDay: Record<number, Job[]>;
  months: { id: number; title: string; meta: string; n: number }[]; currentMonth: number; rest: { from: string; to: string }; review: string[]; reviewCurrent: number;
};

/** 일정 — 주간 날짜 스트립 + 고른 날 일정 + 다음 일정들 (기본 · 빈 · 끊김 · 승인 전 · 쉬는 기간). 정본 시안 ScheduleB 를 그대로 옮김 */
export function Schedule({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const base = `screens.schedule.${view}`;
  const def = "screens.schedule.default";
  const own = (k: string) => has(`${base}.${k}`);
  const K = (k: string) => (own(k) ? `${base}.${k}` : `${def}.${k}`);
  const T = (k: string, v?: Record<string, string | number>) => t(K(k), v);
  const ov = useOverlays("schedule", view);
  const [sel, setSel] = useState(d.today ?? 0);
  const [month, setMonth] = useState(d.currentMonth ?? 0);
  const [applied, setApplied] = useState(d.currentMonth ?? 0);
  const monthLabel = d.months?.find((m) => m.id === applied)?.title ?? d.monthLabel;
  const todayText = t(`${def}.month-calendar.today`);

  const right = (
    <>
      <ActionButton variant="ghost" size="medium" aria-haspopup="dialog" aria-label={t(`${def}.month-title-button.aria`, { month: String(d.monthLabel).replace(/D/g, "") })} data-testid="month-title-button" onClick={() => ov.open("month-title-button")}>
        <span className="num">{monthLabel}</span><OpkIcon name="chevron-down" />
      </ActionButton>
      <ActionButton variant="ghost" size="medium" data-testid="today-button" onClick={() => setSel(d.today)}>{todayText}</ActionButton>
    </>
  );
  const top = <TopBar title={T("top-bar-title")} right={view === "empty" || !d.monthLabel ? undefined : right} />;

  if (view === "loading") {
    const head = (
      <div className="s-strip k-skel-strip" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => <span key={i} className="s-day"><Skeleton radius="full" style={{ width: "var(--seed-dimension-x6)", height: "var(--seed-dimension-x10)" }} /></span>)}
      </div>
    );
    return <Shell top={top} tab="schedule" busy label={T("title")}><SkelList title={T("title")} rows={4} head={head} /></Shell>;
  }
  if (view === "error") return <Shell top={top} tab="schedule"><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;
  if (view === "pre-approval") {
    return <Shell top={top} tab="schedule"><PendingReview base={base} doneCount={d.reviewCurrent} steps={d.review} onContinue={() => go("signup-review", "training")} /></Shell>;
  }
  if (view === "rest-day") {
    return (
      <Shell top={top} tab="schedule">
        <Empty art="empty-rest" title={T("title")} desc={T("description", { from: d.rest.from, to: d.rest.to })}
          cta={<PrimaryBtn className="s-empty-cta" testId="edit-rest-period" onClick={() => go("activity-settings")}>{T("edit-rest-period")}</PrimaryBtn>} />
      </Shell>
    );
  }
  if (view === "empty") {
    return (
      <Shell top={top} tab="schedule">
        <Empty art="empty-schedule" title={T("title")} desc={T("description")}
          cta={<PrimaryBtn className="s-empty-cta" testId="view-new-orders" onClick={() => go("home")}>{T("view-new-orders")}</PrimaryBtn>} />
      </Shell>
    );
  }

  const later = Object.keys(d.byDay).map(Number).filter((x) => x > sel).sort((a, b) => a - b);
  const nameOf = (n: number) => d.week.find((w) => w.d === n)?.name ?? String(n);
  const jobRow = (j: Job, i: number, all: Job[]) => (
    <Row key={j.id} tile={tileOfKind(j.kind)} testId="day-job-row" onClick={() => go("job-detail", j.state, j.pick)}
      title={i === 0 && all === d.byDay[d.today] && sel === d.today
        ? <span className="s-title-chip">{T("day-job-row.title", { time: j.time, work: j.work })}<Pill tone="neutral">{t(`${def}.next-schedule-chip`)}</Pill></span>
        : T("day-job-row.title", { time: j.time, work: j.work })} meta={splitMeta(T("day-job-row.meta", { area: j.area, door: j.door }))}
      aria={T("day-job-row.aria", { time: j.time, work: j.work, area: j.area, door: j.door })} />
  );

  const strip = (
        <div className="s-strip" role="group" aria-label={t(`${def}.week-strip.aria`)}>
      {d.week.map(({ d: day, w, name }) => {
        const n = d.byDay[day]?.length ?? 0;
        const label = n ? T("month-calendar.day-aria", { date: name, n }) : T("month-calendar.day-aria-none", { date: name });
        return (
          <button key={day} type="button" className={`s-day press${day === sel ? " is-sel" : ""}${n ? " has" : ""}`} data-testid="day-cell" onClick={() => setSel(day)}
            aria-pressed={day === sel} aria-label={day === d.today ? [label, todayText].join(", ") : label}>
            <span className="s-day-w">{day === d.today ? todayText : w}</span>
            <span className="s-day-n num">{day}</span>
            <span className="s-day-dots" aria-hidden="true">{Array.from({ length: Math.min(n, 3) }, (_, i) => <i key={i} />)}</span>
          </button>
        );
      })}
    </div>

  );

  return (
    <Shell top={top} tab="schedule"
      banner={<>{view === "offline" ? <OfflineBanner title={T("offline-banner")} desc={T("description")} testId="offline-banner" /> : null}{strip}</>}
      overlay={
        <FloatingSheet open={ov.active?.id === "month-picker-sheet"} onClose={ov.close} testId="month-picker-sheet" title={t(`${def}.month-picker-sheet.title`)}
          footer={<>
            <PrimaryBtn testId="month-confirm" onClick={() => { setApplied(month); ov.close(); }}>{t(`${def}.month-picker-sheet.confirm`)}</PrimaryBtn>
            <TextBtn onClick={ov.close}>{t(`${def}.month-picker-sheet.close`)}</TextBtn>
          </>}>
          <RadioList className="k-months" value={String(month)} onValueChange={(v) => setMonth(Number(v))}>
            {d.months.map((m) => <Opt key={m.id} value={String(m.id)} title={m.title} meta={t(`${def}.month-picker-sheet.option-meta.${m.meta === "current" || m.meta === "count" ? m.meta : m.meta}`, { n: m.n })} />)}
          </RadioList>
        </FloatingSheet>
      }>
      <section className="s-sec b-in" key={sel}>
        <div className="s-dayhead">
          <Text as="h2" textStyle="t7Bold" className="num">{nameOf(sel)}</Text>
          {sel === d.today ? <Pill tone="neutral">{todayText}</Pill> : null}
          {d.byDay[sel]?.length ? <Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="s-dayhead-sum num">{t(`${def}.day-summary`, { n: d.byDay[sel].length })}</Text> : null}
        </div>
        {d.byDay[sel] ? <ul className="s-list">{d.byDay[sel].map(jobRow)}</ul> : (
          <p className="s-none"><img className="s-none-ico" src="/assets/2d-v2/tile-clock.svg" alt={""} /><Text textStyle="t6Bold" color="fg.neutralMuted">{T("day-empty")}</Text></p>
        )}
      </section>
      {later.map((day) => (
        <section className="s-sec b-in" key={day}>
          <div className="s-dayhead"><Text as="h2" textStyle="t7Bold" className="num">{nameOf(day)}</Text></div>
          <ul className="s-list">{d.byDay[day].map(jobRow)}</ul>
        </section>
      ))}
    </Shell>
  );
}
