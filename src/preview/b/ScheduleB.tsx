// 시안용 임시 문구 — 일정(schedule) · default / day-none(일정 없는 날) / empty / loading / error / offline / pre-approval / rest-day + month-picker 시트
// 근거 ref: toss 053(주간 날짜 스트립 · 날짜 묶음 머리 · '소식이 없어요' 빈 날) · toss 040(요일 작게 날짜 크게 · 선택일 면) · soomgo 033(월 캘린더 → 월 이동은 시트)
// 패턴 id: tux-06 · ux-21 · cmp-20(근접 대체) · tvis-01 · tvis-02 · ux-23 · vis-12
import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { today, week, jobsByDay, dayName, tileOfWork } from "./data";
import { Empty, IconChevDown, Pill, Row, TabBar, TopBar, stateParam } from "./parts";
import { ErrorView, OfflineBanner, Opt, PendingReview, Sheet, Shell, SkelList, useOverlay } from "./kit";

export function ScheduleB() {
  const st = stateParam("default");
  const [sel, setSel] = useState(st === "day-none" ? 13 : today);
  const days = Object.keys(jobsByDay).map(Number).filter((d) => d > sel).sort();
  const first = jobsByDay[sel]?.[0]?.id;
  const [monthOpen, setMonthOpen] = useOverlay("month");
  const [month, setMonth] = useState(11);
  const offline = st === "offline";
  const topBar = (
    <TopBar title="일정" right={
      <>
        <button type="button" className="s-textbtn press" aria-haspopup="dialog" onClick={() => setMonthOpen(true)}><span className="num">11월</span><IconChevDown /></button>
        <button type="button" className="s-textbtn press" onClick={() => setSel(today)}>오늘</button>
      </>} />
  );
  if (st === "loading") {
    return (
      <Shell top={topBar} tab="schedule" busy label="일정을 불러오는 중">
        <SkelList title="일정을 불러오고 있어요" rows={4} head={<div className="s-strip k-skel-strip" aria-hidden="true">{week.map((w) => <span key={w.d} className="s-day"><span className="s-day-w">{w.w}</span><span className="s-day-n num">{w.d}</span></span>)}</div>} />
      </Shell>
    );
  }
  if (st === "error") {
    return <Shell top={topBar} tab="schedule"><ErrorView title="일정을 불러오지 못했어요" desc="연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요" /></Shell>;
  }
  if (st === "pre-approval") {
    return <Shell top={topBar} tab="schedule"><PendingReview title="승인되면 일정이 여기에 쌓여요" desc="심사가 끝나는 대로 알려 드릴게요" banner="심사가 진행 중이에요" steps={["사업자 확인", "교육·자격 확인", "정산 계좌 확인"]} cta="심사 이어서 하기" /></Shell>;
  }
  if (st === "rest-day") {
    return (
      <Shell top={topBar} tab="schedule">
        <Empty art="empty-schedule" title="쉬는 기간이에요" desc="11월 18일부터 11월 22일까지는 새 주문 알림이 오지 않아요"
          cta={<ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large">쉬는 기간 바꾸기</ActionButton>} />
      </Shell>
    );
  }

  if (st === "empty") {
    return (
      <div className="b-screen">
        <TopBar title="일정" />
        <main className="b-scroll">
          <Empty art="empty-schedule" title="확정된 일정이 아직 없어요" desc="새 주문을 수락하면 여기에 쌓여요"
            cta={<ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large">새 주문 보러 가기</ActionButton>} />
        </main>
        <TabBar on="schedule" />
      </div>
    );
  }

  return (
    <div className="b-screen">
      {topBar}
      {offline ? <OfflineBanner title="인터넷이 끊겼어요" desc="마지막으로 불러온 일정이에요" /> : null}
      {/* 주간 날짜 스트립 — 요일 작게 · 날짜 크게 · 고른 날 그래파이트 면 · 일정 있는 날 아래 주황 점 */}
      <div className="s-strip" role="group" aria-label="이번 주">
        {week.map(({ d, w }) => {
          const n = jobsByDay[d]?.length ?? 0;
          return (
            <button key={d} type="button" className={`s-day press${d === sel ? " is-sel" : ""}${n ? " has" : ""}`} onClick={() => setSel(d)}
              aria-pressed={d === sel} aria-label={`${d}일 ${w}요일, ${n ? `일정 ${n}건` : "일정 없음"}${d === today ? ", 오늘" : ""}`}>
              <span className="s-day-w">{d === today ? "오늘" : w}</span>
              <span className="s-day-n num">{d}</span>
              <span className="s-day-dots" aria-hidden="true">{Array.from({ length: Math.min(n, 3) }, (_, i) => <i key={i} />)}</span>
            </button>
          );
        })}
      </div>

      <main className="b-scroll">
        <section className="s-sec b-in" key={sel}>
          <div className="s-dayhead">
            <Text as="h2" textStyle="t7Bold" className="num">{dayName(sel)}</Text>
            {sel === today ? <Pill tone="neutral">오늘</Pill> : null}
            {(jobsByDay[sel]?.length ?? 0) > 0 ? <Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="s-dayhead-sum num">{`일정 ${jobsByDay[sel].length}건`}</Text> : null}
          </div>
          {jobsByDay[sel] ? (
            <ul className="s-list">
              {jobsByDay[sel].map((j) => (
                <Row key={j.id} tile={tileOfWork(j.work)}
                  title={`${j.time} ${j.work}`} meta={[j.area, j.door]}
                  end={j.id === first && sel === today ? <Pill tone="brand">다음 일정</Pill> : undefined}
                  aria={`${j.time} ${j.work}, ${j.area}, ${j.door}. 작업 보기`} />
              ))}
            </ul>
          ) : (
            <p className="s-none"><img className="s-none-ico" src="/assets/2d-v2/tile-clock.svg" alt="" /><Text textStyle="t6Bold" color="fg.neutralMuted">이날은 일정이 없어요</Text></p>
          )}
        </section>
        {days.map((d) => (
          <section className="s-sec b-in" key={d} style={{ ["--i" as string]: 1 }}>
            <div className="s-dayhead"><Text as="h2" textStyle="t7Bold" className="num">{dayName(d)}</Text></div>
            <ul className="s-list">
              {jobsByDay[d].map((j) => (
                <Row key={j.id} tile={tileOfWork(j.work)} title={`${j.time} ${j.work}`} meta={[j.area, j.door]} aria={`${j.time} ${j.work}, ${j.area}, ${j.door}. 작업 보기`} />
              ))}
            </ul>
          </section>
        ))}
        <div className="b-scroll-end" />
      </main>
      <TabBar on="schedule" />
      <Sheet open={monthOpen} onOpenChange={setMonthOpen} title="몇 월을 볼까요?" confirm="이 달 보기" close="닫기">
        <div className="k-months" role="radiogroup" aria-label="월">
          {[9, 10, 11, 12].map((m) => <Opt key={m} on={month === m} title={`${m}월`} meta={m === 11 ? "이번 달 · 일정 3건" : m === 12 ? "일정 없음" : "지난 달"} onPick={() => setMonth(m)} />)}
        </div>
      </Sheet>
    </div>
  );
}
