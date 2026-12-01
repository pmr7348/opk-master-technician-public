// 시안용 임시 문구 — 작업 목록(job-list) · default(진행 중) / tab-done / tab-gave-up / empty / loading / error / offline / pre-approval + filter-sheet
// 근거 ref: daangn 023(밑줄 탭 + 개수 · 진회색 채움 상태 배지 · 줄 안 가격 굵게) · baeminconnect 002/003(상태 탭 + 개수) · toss 050(날짜 · 내용 2줄 · 금액 우정렬 · 거름 '전체 ⌄') · daangn 021(거름 시트)
// 패턴 id: ux-03 · cmp-03 · vis-12 · tcmp-02 · ux-23 · tvis-08 · tvis-10
import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { ongoing, done, gaveUp, tileOfWork, moneyText, type ListJob } from "./data";
import { Empty, IconFilter, IconChevDown, PayPill, Pill, Row, TabBar, TopBar, stateParam } from "./parts";
import { ErrorView, OfflineBanner, Opt, PendingReview, Sheet, Shell, SkelList, useOverlay } from "./kit";

type Tab = "ongoing" | "done" | "gave-up";
const lists = { ongoing, done, "gave-up": gaveUp };
const labels: Record<Tab, string> = { ongoing: "진행 중", done: "완료", "gave-up": "포기" };
const kinds = ["전체", "실측", "시공", "점검 요청"] as const;

export function JobListB() {
  const st = stateParam("default");
  const [tab, setTab] = useState<Tab>(st === "tab-done" ? "done" : st === "tab-gave-up" ? "gave-up" : "ongoing");
  const [filterOpen, setFilterOpen] = useOverlay("filter");
  const [kind, setKind] = useState<(typeof kinds)[number]>("전체");
  const base = st === "empty" && tab === "ongoing" ? [] : lists[tab];
  const rows = kind === "전체" ? base : base.filter((j) => (kind === "점검 요청" ? j.as : j.work === kind));
  const counts = { ongoing: st === "empty" ? 0 : ongoing.length, done: done.length, "gave-up": gaveUp.length };
  const offline = st === "offline";

  /* DR-62 거름 = 아이콘 + 지금 거름 글자 (40대) */
  const top = (
    <TopBar title="작업" right={
      <button type="button" className="s-textbtn s-filterbtn press" aria-haspopup="dialog" aria-label={`작업 걸러 보기, 지금 ${kind}`} onClick={() => setFilterOpen(true)}>
        <IconFilter /><span>{kind === "전체" ? "거르기" : kind}</span><IconChevDown />
      </button>} />
  );

  if (st === "loading") return <Shell top={top} tab="job-list" busy><SkelList title="작업 목록을 불러오고 있어요" rows={5} /></Shell>;
  if (st === "error") return <Shell top={top} tab="job-list"><ErrorView title="작업 목록을 불러오지 못했어요" desc="연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요" /></Shell>;
  if (st === "pre-approval") return <Shell top={top} tab="job-list"><PendingReview title="승인되면 작업이 여기에 모여요" desc="심사가 끝나는 대로 알려 드릴게요" banner="심사가 진행 중이에요" steps={["사업자 확인", "교육·자격 확인", "정산 계좌 확인"]} cta="심사 이어서 하기" /></Shell>;

  return (
    <div className="b-screen">
      {top}
      {offline ? <OfflineBanner title="인터넷이 끊겼어요" desc="마지막으로 불러온 목록이에요" /> : null}
      {/* 상태 탭 + 개수 — 줄 높이 48 이상 · 고른 탭은 굵기 + 밑줄(색만으로 말하지 않음) */}
      <div className="s-tabs" role="tablist" aria-label="작업 상태">
        {(Object.keys(lists) as Tab[]).map((t) => (
          <button key={t} type="button" role="tab" aria-selected={t === tab} className={`s-tabs-i press${t === tab ? " is-on" : ""}`} onClick={() => setTab(t)}>
            {labels[t]} <span className="num">{counts[t]}</span>
          </button>
        ))}
      </div>
      <main className="b-scroll">
        {rows.length === 0 ? (
          <Empty art="empty-jobs" title="진행 중인 작업이 없어요" desc="새 주문을 수락하면 여기에 보여요"
            cta={<ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large">새 주문 보러 가기</ActionButton>} />
        ) : (
          <section className="s-sec b-in" key={tab}>
            {tab === "done" ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="s-lead">마친 작업이에요 · 돈은 정산 상태로 보여요</Text> : null}
            {tab === "gave-up" ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="s-lead">포기한 작업이에요</Text> : null}
            <ul className="s-list">
              {rows.map((j: ListJob) => (
                <Row key={j.id} tile={tileOfWork(j.work)} title={`${j.work} · ${j.area}`} meta={[j.date, j.door]}
                  sub={j.amount ? undefined : <span className="s-sub-line"><Pill tone={j.tone} warn={j.tone === "warning"}>{j.badge}</Pill>{j.step ? <Text as="span" textStyle="t5Medium" color="fg.neutral" className="num">{j.step}</Text> : null}</span>}
                  end={j.amount && j.pay ? (
                    /* DR-45 돈 = 정산 상태 칩 + 같은 표기 ('+' 는 지급 완료에만) */
                    <span className="s-amt-col"><Text as="span" textStyle="t6Bold" className="num">{moneyText(j.amount, j.pay)}</Text><PayPill status={j.pay} /></span>
                  ) : undefined}
                  aria={`${j.work}, ${j.area}, ${j.date}. ${j.as ? "점검 요청 보기" : "작업 보기"}`} />
              ))}
            </ul>
          </section>
        )}
        <div className="b-scroll-end" />
      </main>
      <TabBar on="job-list" />
      <Sheet open={filterOpen} onOpenChange={setFilterOpen} title="어떤 작업을 볼까요?" confirm="적용하기" reset="처음으로">
        <div role="radiogroup" aria-label="작업 종류">
          {kinds.map((k) => <Opt key={k} on={kind === k} title={k} meta={k === "전체" ? "모든 작업" : undefined} onPick={() => setKind(k)} />)}
        </div>
      </Sheet>
    </div>
  );
}
