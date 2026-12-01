// 시안용 임시 문구 — 교육·자격(training) · default(이수 + 미이수) / empty / needs-fix / apply-done / loading / error / offline / pre-approval + apply 시트
// 근거 ref: baeminconnect 024(프로필 아래 두 숫자 · 메뉴 행) · kmong 038(활동 정보 카드 · 연회색 칸) · toss 045(동의 시트 구조) · toss 046(완료 큰 3D + 문장 제목)
// 패턴 id: ux-17 · ux-18 · cmp-09 · cmp-10 · tvis-07 · tcmp-11 · tvis-08 · tvis-10
import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { IconCheck } from "../shared/icons";
import emptyTraining from "../shared/assets/empty-training-v2.svg";
import { ct } from "./ct";
import { LineBtn } from "./btn";
import { Empty, Pill, Row, SectionBand, TopBar, stateParam } from "./parts";
import { Confirm, Bar, ErrorView, OfflineBanner, Opt, PendingReview, Problem, Sheet, Shell, SkelList, useOverlay } from "./kit";

const done = [
  { id: "c1", name: "스윙도어 시공 교육", date: "11월 3일" },
  { id: "c2", name: "실측 기본 교육", date: "10월 21일" },
];
const todo = [
  { id: "c3", name: "미닫이문 시공 교육" },
  { id: "c4", name: "폴딩도어 시공 교육" },
];

function Scope({ measure, install }: { measure: boolean; install: boolean }) {
  const cell = (on: boolean, t: string, sub: string) => (
    <div className={`t-scope-i${on ? " is-on" : ""}`}>
      <span className="t-scope-head">
        <span className="t-scope-ico" aria-hidden="true"><IconCheck /></span>
        <Text as="p" textStyle="t7Bold" className="t-scope-sub">{t}</Text>
      </span>
      <Text as="p" textStyle="t4Regular" color="fg.neutralMuted" className="t-scope-sub t-scope-desc">{sub}</Text>
    </div>
  );
  return (
    <section className="t-scope b-in" aria-label="작업 범위">
      {cell(measure, "실측 가능", measure ? "기본 교육을 마쳤어요" : "교육을 마치면 열려요")}
      {cell(install, "시공 가능", install ? "스윙도어까지" : "교육을 마치면 열려요")}
    </section>
  );
}

/** 이수 현황 — 4칸 분절 막대(이수한 칸 그린) + 숫자 + 다음 이수 안내 (토스 048 범위 막대 문법) */
function Progress({ done: d, total }: { done: number; total: number }) {
  return (
    <section className="t-prog b-in" aria-label={`전체 ${total}과정 중 ${d}과정 이수`}>
      <div className="t-prog-head">
        <Text as="p" textStyle="t6Bold">이수한 교육</Text>
        <Text as="p" textStyle="t6Bold" className="num"><span className="t-prog-n">{d}</span> / {total}과정</Text>
      </div>
      <div className="t-prog-bar" role="img" aria-label={`${total}칸 중 ${d}칸`}>{Array.from({ length: total }, (_, i) => <i key={i} className={i < d ? "on" : ""} />)}</div>
      <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{d < total ? `${total - d}과정을 더 받으면 모든 문을 시공할 수 있어요` : "모든 교육을 마쳤어요"}</Text>
    </section>
  );
}

export function TrainingB() {
  const st = stateParam("default");
  const [apply, setApply] = useOverlay("apply");
  const [pick, setPick] = useState("c3");
  const offline = st === "offline";
  const top = <TopBar back title="교육·자격" />;

  if (st === "loading") return <Shell top={top} busy label="교육 내역을 불러오는 중"><SkelList title="교육 내역을 불러오고 있어요" rows={4} /></Shell>;
  if (st === "error") return <Shell top={top}><ErrorView title="교육 내역을 불러오지 못했어요" desc="연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요" /></Shell>;
  if (st === "pre-approval") return <Shell top={top}><PendingReview title="승인되면 교육·자격이 열려요" desc="심사가 끝나는 대로 알려 드릴게요" banner="심사가 진행 중이에요" steps={["사업자 확인", "교육·자격 확인", "정산 계좌 확인"]} cta="심사 이어서 하기" doneCount={1} /></Shell>;
  if (st === "empty") {
    return (
      <Shell top={top}>
        <Empty art={emptyTraining} title="아직 이수한 교육이 없어요" desc="교육을 마치면 받을 수 있는 작업이 열려요"
          cta={<ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large" onClick={() => setApply(true)}>교육 신청하기</ActionButton>} />
        <ApplySheet open={apply} setOpen={setApply} pick={pick} setPick={setPick} />
      </Shell>
    );
  }
  if (st === "applied") {
    const A = ct("training", "applied");
    return (
      <Shell top={top} bar={<Bar><LineBtn kind="gray" className="cta-56">{A("cancel-apply")}</LineBtn></Bar>}>
        <section className="t-done-hero">
          <img src="/assets/2d-v2/done-quote.svg" alt="" />
          <Text as="p" textStyle="t9Bold" className="b-lead-h">{A("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{A("description")}</Text>
        </section>
        <div className="s-gap" />
        <section className="s-sec">
          <SectionBand>{A("schedule-card.title")}</SectionBand>
          <ul className="s-list"><Row tile="tile-schedule" title={A("schedule-card.course", "", { course: "미닫이문 시공 교육" })} meta={A("schedule-card.date", "", { date: "11월 20일 오전 10시", place: "분당 교육장" })} end={<Pill tone="neutral">{A("schedule-card.status")}</Pill>} aria="신청한 교육" chev={false} /></ul>
        </section>
        {useOverlayName() === "apply-cancel-dialog" ? <Confirm title={A("apply-cancel-dialog.title")} desc={A("apply-cancel-dialog.description")} yes={A("apply-cancel-dialog.cancel")} no={A("apply-cancel-dialog.confirm")} /> : null}
      </Shell>
    );
  }
  if (st === "apply-done") {
    return (
      <Shell top={top} bar={<Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">확인</ActionButton></Bar>}>
        <section className="t-done-hero">
          <img src="/assets/2d-v2/done-quote.svg" alt="" />
          <Text as="p" textStyle="t9Bold" className="b-lead-h">교육을 신청했어요</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">일정은 문자로 알려 드릴게요</Text>
        </section>
        <div className="s-gap" />
        <section className="s-sec">
          <SectionBand>이수한 교육</SectionBand>
          <ul className="s-list">{done.map((c) => <Row key={c.id} tile="tile-certificate" title={c.name} meta={`${c.date}에 이수했어요`} end={<Pill tone="positive">이수</Pill>} aria={`${c.name}, ${c.date}에 이수했어요`} />)}</ul>
        </section>
      </Shell>
    );
  }

  const fix = st === "needs-fix";
  return (
    <div className="b-screen">
      {top}
      {offline ? <OfflineBanner title="인터넷이 끊겼어요" desc="마지막으로 불러온 이수 현황이에요" /> : null}
      <main className="b-scroll">
        <Progress done={done.length} total={done.length + todo.length} />
        <Scope measure install />
        {fix ? <Problem>이수증이 흐리게 나왔어요. 전체가 보이게 다시 올려 주세요</Problem> : null}
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <SectionBand count={done.length}>이수한 교육</SectionBand>
          <ul className="s-list">
            {done.map((c, i) => (
              <Row key={c.id} tile="tile-certificate" title={c.name} meta={`${c.date}에 이수했어요`} end={fix && i === 0 ? <Pill tone="warning" warn>서류 보완</Pill> : <Pill tone="positive">이수</Pill>} aria={`${c.name}, ${c.date}에 이수했어요`} />
            ))}
          </ul>
        </section>
        {/* DR-52 보완 · 오프라인은 이수 현황만 — 받을 교육 목록은 이 상태에서 뺀다(할 일을 하나로) */}
        {fix || offline ? null : <><div className="s-gap" />
        <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
          <SectionBand count={todo.length}>아직 안 받은 교육</SectionBand>
          <ul className="s-list">
            {todo.map((c) => <Row key={c.id} tile="tile-certificate" title={c.name} meta="받으면 범위가 넓어져요" end={<Pill tone="neutral">미이수</Pill>} aria={`${c.name}, 미이수. 신청하기`} />)}
          </ul>
        </section></>}
        <div className="b-scroll-end" />
      </main>
      {offline ? (
        <Bar note={<Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">연결되면 교육을 신청할 수 있어요</Text>}>
          <ActionButton className="cta-56 b-cta b-disabled" variant="brandSolid" size="large" disabled>추가 교육 신청하기</ActionButton>
        </Bar>
      ) : fix ? (
        <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">서류 다시 올리기</ActionButton></Bar>
      ) : (
        <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" onClick={() => setApply(true)}>추가 교육 신청하기</ActionButton></Bar>
      )}
      <ApplySheet open={apply} setOpen={setApply} pick={pick} setPick={setPick} />
    </div>
  );
}

function ApplySheet({ open, setOpen, pick, setPick }: { open: boolean; setOpen: (v: boolean) => void; pick: string; setPick: (v: string) => void }) {
  return (
    <Sheet open={open} onOpenChange={setOpen} title="어떤 교육을 신청할까요?" desc="신청하면 일정을 문자로 알려 드려요" confirm="신청하기">
      <div role="radiogroup" aria-label="교육 종류">
        {todo.map((c) => <Opt key={c.id} on={pick === c.id} title={c.name} meta="하루 · 현장 교육" onPick={() => setPick(c.id)} />)}
      </div>
    </Sheet>
  );
}

const useOverlayName = () => new URLSearchParams(window.location.search).get("sheet");
