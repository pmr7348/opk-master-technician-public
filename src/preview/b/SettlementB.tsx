// 시안용 임시 문구 — 정산(settlement) · default / on-hold(지급 보류) / company(업체 소속) / empty / loading / error / offline / pre-approval + period 시트 · pay-rule 팝오버
// 근거 ref: baeminconnect 004(기간 · 큰 금액 · 상태) · toss 040(회색 요약 면 안 두 숫자 + 월 이동 · 날짜 묶음 머리) · toss 039(행 제목 자체가 금액) · tosssecurities 050(날짜 · 내용 2줄 · 금액 우정렬)
// 패턴 id: ux-15 · vis-01 · tvis-02 · cmp-03 · cmp-08 · vis-12 · tcmp-02 · ux-03
import { ActionButton, Text } from "@seed-design/react";
import { useState } from "react";
import { pays, payLabel, tileOfWork, moneyText, type Pay } from "./data";
import { Empty, IconChevDown, IconInfo, Pill, Row, SectionBand, TabBar, TopBar, stateParam } from "./parts";
import { ErrorView, OfflineBanner, Opt, PendingReview, Popover, Sheet, Shell, SkelLead, SkelList, useOverlay, sheetParam } from "./kit";
import { FitAmount, STEPS_B } from "../shared/FitAmount";
import { won } from "../shared/mock";

const sum = (l: Pay[]) => l.reduce((a, b) => a + b.amount, 0);
const badgeOf = { scheduled: "now", paid: "done", hold: "alert" } as const;

function PayRows({ list }: { list: Pay[] }) {
  return (
    <ul className="s-list">
      {list.map((p) => (
        <Row key={p.id} tile={tileOfWork(p.work)} badge={badgeOf[p.status]} title={`${p.work} · ${p.area}`}
          meta={[p.date, <span className={`s-nb${p.status === "hold" ? " s-hold-txt" : ""}`}>{payLabel[p.status]}</span>]}
          end={<Text as="span" textStyle="t6Bold" className="num">{moneyText(p.amount, p.status)}</Text>}
          aria={`${p.work}, ${p.area}, ${payLabel[p.status]}, ${won(p.amount)}원. 자세히 보기`} />
      ))}
    </ul>
  );
}

export function SettlementB() {
  const st = stateParam("default");
  const hold = st === "on-hold";
  const list = pays.filter((p) => hold || p.status !== "hold");
  const sched = list.filter((p) => p.status === "scheduled");
  const paid = list.filter((p) => p.status === "paid");
  const held = list.filter((p) => p.status === "hold");

  const [periodOpen, setPeriodOpen] = useOverlay("period");
  const [popOpen, setPopOpen] = useState(sheetParam() === "pay-rule");
  const [period, setPeriod] = useState("이번 달");
  const top = <TopBar title="정산" right={<button type="button" className="s-textbtn press" aria-haspopup="dialog" onClick={() => setPeriodOpen(true)}><span className="num">2025년 11월</span><IconChevDown /></button>} />;
  const periodSheet = (
    <Sheet open={periodOpen} onOpenChange={setPeriodOpen} title="기간을 골라 주세요" confirm="이 기간 보기">
      <div role="radiogroup" aria-label="기간">
        {[["이번 달", "2025년 11월"], ["지난 달", "2025년 10월"], ["최근 3개월", "2025년 9월 ~ 11월"]].map(([t, m]) => <Opt key={t} on={period === t} title={t} meta={m} onPick={() => setPeriod(t)} />)}
      </div>
    </Sheet>
  );
  const offline = st === "offline";
  if (st === "loading") return <Shell top={top} tab="settlement" busy><SkelLead /><SkelList title="정산 내역을 불러오고 있어요" rows={3} /></Shell>;
  if (st === "error") return <Shell top={top} tab="settlement"><ErrorView title="정산 내역을 불러오지 못했어요" desc="연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요" /></Shell>;
  if (st === "pre-approval") return <Shell top={top} tab="settlement"><PendingReview title="승인되면 정산을 볼 수 있어요" desc="심사가 끝나는 대로 알려 드릴게요" banner="심사가 진행 중이에요" steps={["사업자 확인", "교육·자격 확인", "정산 계좌 확인"]} cta="심사 이어서 하기" /></Shell>;

  if (st === "empty") {
    return (
      <div className="b-screen">
        {top}
        <main className="b-scroll">
          <Empty art="empty-settlement" title="아직 정산 내역이 없어요" desc="작업을 마치면 여기에 쌓여요"
            cta={<ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large">작업 목록 보기</ActionButton>} />
        </main>
        <TabBar on="settlement" />
      </div>
    );
  }

  if (st === "company") {
    return (
      <div className="b-screen">
        {top}
        <main className="b-scroll">
          <section className="s-lead-blk b-in">
            <Text as="p" textStyle="t9Bold" className="b-lead-h">이번 달 <span className="b-em num">3건</span>을<br />마쳤어요</Text>
            <p className="s-co"><img src="/assets/2d-v2/tile-company.svg" alt="" /><Text textStyle="t5Regular" color="fg.neutral">정산은 한솔도어에서 받아요</Text></p>
          </section>
          <div className="s-gap" />
          <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
            <SectionBand count={3}>마친 작업</SectionBand>
            <ul className="s-list">
              {[["시공", "정자동", "11월 8일"], ["실측", "구미동", "11월 6일"], ["시공", "이매동", "11월 3일"]].map(([w, a, d]) => (
                <Row key={a} tile={tileOfWork(w)} badge="done" title={`${w} · ${a}`} meta={`${d} · 완료`} aria={`${w}, ${a}, ${d} 완료. 자세히 보기`} />
              ))}
            </ul>
          </section>
          <div className="b-scroll-end" />
        </main>
        <TabBar on="settlement" />
      </div>
    );
  }

  return (
    <div className="b-screen">
      {top}
      {offline ? <OfflineBanner title="인터넷이 끊겼어요" desc="마지막으로 불러온 내역이에요" /> : null}
      <main className="b-scroll">
        {/* 1단 — 문장 + 핵심 금액(화면 최대 숫자) */}
        <section className="s-lead-blk b-in">
          <Text as="p" textStyle="t6Medium" color="fg.neutralMuted" className="s-cap">이번 달 받을 돈</Text>
          <FitAmount className="b-display s-display" steps={STEPS_B} shown={`${won(sum(sched))}원`} finalText={`${won(sum(sched))}원`} label={`${won(sum(sched))}원`} />
          <div className="s-nextpay">
            <Text as="span" textStyle="t5Regular" color="fg.neutral">다음 지급일은 <span className="num">11월 21일</span>이에요</Text>
            <button type="button" className="s-infobtn press" aria-label="지급 기준 보기" aria-haspopup="dialog" onClick={() => setPopOpen(!popOpen)}><IconInfo /></button>
            <Popover open={popOpen} onClose={() => setPopOpen(false)} title="지급은 이렇게 해요" desc="수수료를 뺀 금액이 정해진 지급일에 들어와요" />
          </div>
        </section>
        {/* 작은 정보 시각화 — 이번 달 돈의 흐름(받은 · 지급 예정 · 보류) 비율 막대 (toss 039 지출 비교 · 048 범위 막대) */}
        <section className="s-flow b-in" style={{ ["--i" as string]: 1 }} aria-label="이번 달 돈의 흐름">
          <div className="s-flow-bar" role="img" aria-label={`받은 돈 ${won(sum(paid))}원, 지급 예정 ${won(sum(sched))}원, 보류 ${won(sum(held))}원`}>
            <i className="is-paid" style={{ flexGrow: sum(paid) }} /><i className="is-sched" style={{ flexGrow: sum(sched) }} />{sum(held) > 0 ? <i className="is-hold" style={{ flexGrow: sum(held) }} /> : null}
          </div>
          <div className="s-flow-key">
            <Text as="span" textStyle="t4Regular" color="fg.neutral"><i className="is-paid" />받은 돈</Text>
            <Text as="span" textStyle="t4Regular" color="fg.neutral"><i className="is-sched" />지급 예정</Text>
            {sum(held) > 0 ? <Text as="span" textStyle="t4Regular" color="fg.neutral"><i className="is-hold" />보류</Text> : null}
          </div>
        </section>
        {/* 2단 — 연회색 면 안 두 숫자 (toss 040) */}
        <section className="s-sum b-in" style={{ ["--i" as string]: 1 }} aria-label="받은 돈과 보류된 돈">
          <div className="s-sum-i">
            <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">받은 돈</Text>
            <Text as="span" textStyle="t8Bold" className="num">{`${won(sum(paid))}원`}</Text>
          </div>
          <div className={`s-sum-i${hold ? " is-hold" : ""}`}>
            <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">보류된 돈</Text>
            <Text as="span" textStyle="t8Bold" className="num">{`${won(sum(held))}원`}</Text>
            {hold ? <Pill tone="warning" warn>{held.length}건이 보류 중이에요</Pill> : null}
          </div>
        </section>
        {hold ? (
          <p className="s-holdnote b-in" style={{ ["--i" as string]: 2 }}>
            <Text as="span" textStyle="t5Regular" color="fg.neutral">문제 접수가 들어온 작업의 정산만 보류돼요. 다른 정산은 그대로 지급돼요</Text>
          </p>
        ) : null}
        {/* 3단 — 상태별 묶음 + 건별 행 */}
        {hold ? (
          <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
            <SectionBand count={held.length}>보류</SectionBand>
            <PayRows list={held} />
          </section>
        ) : null}
        <section className="s-sec b-in" style={{ ["--i" as string]: 3 }}>
          <SectionBand count={sched.length}>지급 예정</SectionBand>
          <PayRows list={sched} />
        </section>
        <section className="s-sec b-in" style={{ ["--i" as string]: 4 }}>
          <SectionBand count={paid.length}>지급 완료</SectionBand>
          <PayRows list={paid} />
        </section>
        <div className="b-scroll-end" />
      </main>
      <TabBar on="settlement" />
      {periodSheet}
    </div>
  );
}
