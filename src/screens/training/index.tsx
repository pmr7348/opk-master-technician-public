import { useState } from "react";
import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { go, goBack } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { OfflineBanner, Problem } from "../../ui/StatusScreen";
import { PrimaryBtn, LineBtn } from "../../ui/btn";
import { g } from "../../ui/parts";
import { OverlayHost } from "../../ui/OverlayHost";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { SegmentBar } from "../../components/custom/SegmentProgress";
import { Empty, ErrorView, Opt, PendingReview, Pill, Row, SkelList, TopBar, splitMeta } from "../../ui/b3";
import { RadioList } from "../../ui/seed";
import { Band, keysOf } from "../../ui/b5";


type D = {
  done: { id: string; name: string; date: string }[]; todo: { id: string; name: string }[];
  applied: { course: string; date: string; place: string }; door: string; doors: string[]; review: string[]; reviewCurrent: number;
};

/** 실측 · 시공 가능 두 칸 — 체크 원 + 제목 한 줄 + 설명 한 줄 (DR-61) */
function Scope({ measure, install, mLabel, iLabel, mDesc, iDesc, aria, chips }: { measure: boolean; install: boolean; mLabel: string; iLabel: string; mDesc: string; iDesc: string; aria: string; chips: string[] }) {
  const cell = (on: boolean, label: string, desc: string) => (
    <div className={`t-scope-i${on ? " is-on" : ""}`}>
      <span className="t-scope-head">
        <span className="t-scope-ico" aria-hidden="true"><OpkIcon name="check" /></span>
        <Text as="p" textStyle="t7Bold" className="t-scope-sub">{label}</Text>
      </span>
      <Text as="p" textStyle="t4Regular" color="fg.neutralMuted" className="t-scope-sub t-scope-desc">{desc}</Text>
    </div>
  );
  return <section className="t-scope b-in" aria-label={aria}>{cell(measure, mLabel, mDesc)}{cell(install, iLabel, iDesc)}
    {chips.length ? <ul className="t-scope-chips">{chips.map((c) => <li key={c}><Pill tone="neutral">{c}</Pill></li>)}</ul> : null}</section>;
}

/** 이수 현황 — 칸 분절 막대(이수한 칸 그린) + 숫자 + 다음 이수 안내 (토스 048 범위 막대 문법) */
function Progress({ title, count, aria, barAria, caption, done, total }: { title: string; count: string; aria: string; barAria: string; caption: string; done: number; total: number }) {
  return (
    <section className="t-prog b-in" aria-label={aria}>
      <div className="t-prog-head">
        <Text as="p" textStyle="t6Bold">{title}</Text>
        <Text as="p" textStyle="t6Bold" className="num">{count}</Text>
      </div>
      <SegmentBar on={done} total={total} role="img" aria-label={barAria} />
      <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{caption}</Text>
    </section>
  );
}

/** 교육·자격 — 이수 현황 + 실측·시공 범위 + 이수한 교육 + 받을 교육 + 신청 시트 (기본 · 빈 · 보완 · 끊김 · 승인 전 · 신청 접수 · 신청 완료). 정본 시안 TrainingB 를 그대로 옮김 */
export function Training({ view, data, onView }: { view: string; data: ScreenResponse; onView: (v: string | null) => void }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const { T, def } = keysOf("training", view);
  const ov = useOverlays("training", view);
  const [pick, setPick] = useState(d.todo?.[0]?.id ?? "");
  const top = <TopBar title={T("top-bar-title")} onBack={goBack} />;
  const doneBand = T("section-band.done");
  const rowOf = (c: { id: string; name: string; date: string }, i = 0, fix = false) => (
    <Row key={c.id} tile="tile-certificate" title={c.name} meta={T("license-row.meta", { date: c.date })} aria={T("license-row.aria", { course: c.name, scope: t(`${def}.scope.install`), date: c.date })} testId="license-row"
      end={fix && i === 0 ? <Pill tone="warning" warn>{T("status.fix")}</Pill> : <Pill tone="positive">{T("status.done")}</Pill>} />
  );

  const host = (
    <OverlayHost screen="training" view={view} ov={ov} 
      onConfirm={(id) => { if (id === "apply-cancel-dialog") onView("default"); else onView("apply-done"); }}
      extra={{
        "training-apply-sheet": (
          <RadioList value={pick} onValueChange={setPick} label={t(`${def}.sheet-group-aria`)}>
            {(d.todo ?? []).map((c) => <Opt key={c.id} value={c.id} title={c.name} meta={t(`${def}.sheet-option-meta`)} testId={`course-${c.id}`} />)}
          </RadioList>
        ),
      }} />
  );

  if (view === "loading") return <Shell top={top} busy label={T("title")}><SkelList title={T("title")} rows={4} /></Shell>;
  if (view === "error") return <Shell top={top}><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;
  if (view === "pre-approval") return <Shell top={top}><PendingReview base="screens.training.pre-approval" doneCount={d.reviewCurrent} steps={d.review} onContinue={() => go("signup-review", "training")} /></Shell>;

  if (view === "empty") {
    return (
      <Shell top={top} overlay={host}>
        <Empty art="empty-training" title={T("title")} desc={T("description")}
          cta={<PrimaryBtn className="s-empty-cta" testId="apply-training-button" onClick={() => ov.open("apply-training-button")}>{T("apply-training")}</PrimaryBtn>} />
      </Shell>
    );
  }

  if (view === "applied") {
    const A = d.applied;
    return (
      <Shell top={top} overlay={host}
        bar={<LineBtn kind="gray" className="cta-56" testId="cancel-apply-button" onClick={() => ov.open("cancel-apply-button")}>{T("cancel-apply")}</LineBtn>}>
        <section className="t-done-hero">
          <img src={g("done-quote")} alt={""} />
          <Text as="p" textStyle="t9Bold" className="b-lead-h">{T("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{T("description")}</Text>
        </section>
        <div className="s-gap" />
        <section className="s-sec">
          <Band>{T("schedule-card.title")}</Band>
          <ul className="s-list">
            <Row tile="tile-schedule" title={T("schedule-card.course", { course: A.course })} meta={splitMeta(T("schedule-card.date", { date: A.date, place: A.place }))}
              end={<Pill tone="neutral">{T("schedule-card.status")}</Pill>} aria={T("schedule-card.course", { course: A.course })} testId="schedule-card" />
          </ul>
        </section>
      </Shell>
    );
  }

  if (view === "apply-done") {
    return (
      <Shell top={top} bar={<PrimaryBtn testId="confirm-done" onClick={() => onView("applied")}>{T("confirm-done")}</PrimaryBtn>}>
        <section className="t-done-hero">
          <img src={g("done-quote")} alt={""} />
          <Text as="p" textStyle="t9Bold" className="b-lead-h">{T("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{T("description")}</Text>
        </section>
        <div className="s-gap" />
        <section className="s-sec">
          <Band>{doneBand}</Band>
          <ul className="s-list">{d.done.map((c) => rowOf(c))}</ul>
        </section>
      </Shell>
    );
  }

  const fix = view === "needs-fix";
  const total = d.done.length + d.todo.length;
  const offline = view === "offline";
  return (
    <Shell top={top} overlay={host}
      banner={offline ? <OfflineBanner title={T("offline-banner")} desc={T("description")} testId="offline-banner" /> : undefined}
      bar={offline
        ? <PrimaryBtn disabled testId="apply-training-button">{t(`${def}.apply-training`)}</PrimaryBtn>
        : fix
          ? <PrimaryBtn testId="resubmit-doc" onClick={() => go("signup-review")}>{T("resubmit-doc")}</PrimaryBtn>
          : <PrimaryBtn testId="apply-training-button" onClick={() => ov.open("apply-training-button")}>{t(`${def}.apply-training`)}</PrimaryBtn>}>
      <span className="b5-mark" aria-hidden="true" />
      <Progress done={d.done.length} total={total} title={T("progress.title")} count={T("progress.count", { done: d.done.length, total })}
        aria={T("progress.aria", { done: d.done.length, total })} barAria={T("progress.bar-aria", { done: d.done.length, total })}
        caption={d.done.length < total ? T("progress.caption", { n: total - d.done.length }) : T("progress.done-all")} />
      <Scope measure install mLabel={t(`${def}.scope.measure`)} iLabel={t(`${def}.scope.install`)} aria={T("scope.aria")}
        mDesc={T("scope.measure-desc")} iDesc={T("scope.install-desc", { n: (d.doors ?? []).length })} chips={d.doors ?? []} />
      {fix ? <Problem testId="problem-banner">{T("problem-banner")}</Problem> : null}
      <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
        <Band>{doneBand}</Band>
        <ul className="s-list">{d.done.map((c, i) => rowOf(c, i, fix))}</ul>
      </section>
      {/* DR-52 보완 · 끊김은 이수 현황만 — 받을 교육 목록은 이 상태에서 뺀다(할 일을 하나로) */}
      {fix || offline ? null : (
        <>
          <div className="s-gap" />
          <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
            <Band>{T("section-band.todo")}</Band>
            <ul className="s-list">
              {d.todo.map((c) => (
                <Row key={c.id} tile="tile-certificate" title={c.name} meta={T("row.todo-meta")} end={<Pill tone="neutral">{T("status.todo")}</Pill>} aria={T("row.todo-aria", { course: c.name })} testId={`todo-${c.id}`} onClick={() => { setPick(c.id); ov.open("apply-training-button"); }} />
              ))}
            </ul>
          </section>
        </>
      )}
    </Shell>
  );
}
