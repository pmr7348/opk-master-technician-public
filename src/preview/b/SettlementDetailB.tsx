import { LineBtn } from "./btn";
// 시안용 임시 문구 — 정산 상세(settlement-detail) · default(지급 예정) / expanded / paid / on-hold / company / loading / error / offline + deduction-popover
// 근거 ref: toss 041(작은 이름 줄 → 화면 최대 금액 → 라벨 좌 · 값 우 행 → 띠 → 관련 내역) · baeminconnect 026(최종 금액 먼저 + 연회색 공제 박스 + 지급일 · 영수증 톱니 경계)
// 패턴 id: ux-15 · vis-01 · vis-10 · cmp-07 · cmp-08 · cmp-13 · cmp-14 · tux-08 · tvis-02 · tvis-08 · tvis-10
import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { receipt as r, tileOfWork } from "./data";
import { IconChevDown, IconInfo, Pill, TopBar, g, stateParam } from "./parts";
import { IconChevronRight } from "../shared/icons";
import { Bar, ErrorView, OfflineBanner, Popover, Shell, SkelLead, SkelList, sheetParam } from "./kit";
import { FitAmount, STEPS_B } from "../shared/FitAmount";
import { won } from "../shared/mock";

export function SettlementDetailB() {
  const st = stateParam("default");
  const [open, setOpen] = useState(st === "expanded");
  const [pop, setPop] = useState(sheetParam() === "deduction");
  const paid = st === "paid";
  const hold = st === "on-hold";
  const company = st === "company";
  const offline = st === "offline";
  const payoutLabel = paid ? "받은 돈" : hold ? "보류 중인 돈" : "받는 돈";
  const top = <TopBar back title="정산 상세" />;

  if (st === "loading") return <Shell top={top} busy label="정산 내역을 불러오는 중"><SkelLead /><SkelList title="정산 내역을 불러오고 있어요" rows={3} /></Shell>;
  if (st === "error") return <Shell top={top}><ErrorView title="정산 내역을 불러오지 못했어요" desc="연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요" /></Shell>;

  /* company — 금액은 업체가 받아서 숨김(DR-33) */
  if (company) {
    return (
      <div className="b-screen">
        {top}
        <main className="b-scroll">
          <section className="s-lead-blk b-in">
            <p className="s-who">
              <img src={g(tileOfWork("시공"))} alt="" />
              <Text textStyle="t5Medium" color="fg.neutralMuted">시공 · 정자동 · 11월 8일</Text>
              <Pill tone="positive">완료</Pill>
            </p>
            <Text as="p" textStyle="t9Bold" className="b-lead-h">시공을 마쳤어요</Text>
            <p className="s-co"><img src={g("tile-company")} alt="" /><Text textStyle="t5Regular" color="fg.neutral">정산은 한솔도어에서 받아요</Text></p>
          </section>
          <div className="s-gap" />
          <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
            <Text as="h2" textStyle="t7Bold" className="s-sec-h">지급 정보</Text>
            <dl className="s-info">
              <div><dt>받는 곳</dt><dd>한솔도어</dd></div>
              <div><dt>정산 번호</dt><dd className="num">2511-0087</dd></div>
            </dl>
          </section>
        </main>
        <Bar><LineBtn kind="gray" className="cta-56">작업 보기</LineBtn></Bar>
      </div>
    );
  }

  return (
    <div className="b-screen">
      {top}
      {offline ? <OfflineBanner title="인터넷이 끊겼어요" desc="마지막으로 불러온 내역이에요" /> : null}
      <main className="b-scroll">
        {/* 1) 작은 이름 줄 + 화면 최대 금액 (toss 041) — 아이콘은 작업 종류(시공 = 문) */}
        <section className="s-lead-blk b-in">
          <p className="s-who">
            <img src={g(tileOfWork("시공"))} alt="" />
            <Text textStyle="t5Medium" color="fg.neutralMuted">시공 · 정자동 · 11월 8일</Text>
            {hold ? <Pill tone="warning" warn>보류</Pill> : paid ? <Pill tone="positive">지급 완료</Pill> : <Pill tone="neutral">지급 예정</Pill>}
          </p>
          {hold ? <Text as="p" textStyle="t7Bold" className="s-sent">이 정산은 잠시 보류됐어요</Text> : <Text as="p" textStyle="t6Medium" color="fg.neutralMuted" className="s-sent">{paid ? "받은 돈" : "받을 돈"}</Text>}
          <FitAmount className={`b-display s-display${hold ? " is-muted" : ""}`} steps={STEPS_B} shown={`${won(r.payout)}원`} finalText={`${won(r.payout)}원`} label={`${won(r.payout)}원`} />
          {hold ? (
            <Text as="p" textStyle="t5Regular" color="fg.neutral" className="s-hold-desc">문제 접수가 풀리면 바로 지급돼요</Text>
          ) : (
            <Text as="p" textStyle="t5Regular" color="fg.neutral" className="num">{paid ? "11월 14일에 지급됐어요" : "11월 21일에 지급돼요"}</Text>
          )}
        </section>

        {/* 2) 영수증 — 이렇게 계산했어요. 아래 끝 톱니 (vis-10) · 빼는 돈은 눌러 펼침 (cmp-07) */}
        <section className="s-receipt b-in" style={{ ["--i" as string]: 1 }} aria-label="이렇게 계산했어요">
          <Text as="h2" textStyle="t7Bold" className="s-rc-h">이렇게 계산했어요</Text>
          <dl className="s-rc">
            <div className="s-rc-r"><dt>고객이 결제한 금액</dt><dd className="num">{`${won(r.gross)}원`}</dd></div>
            <div className="s-rc-r"><dt>수수료 <span className="num">15%</span></dt><dd className="num">{`-${won(r.fee)}원`}</dd></div>
            <div className={`s-rc-box${open ? " is-open" : ""}`}>
              <button type="button" className="s-rc-r s-rc-tog press" aria-expanded={open} onClick={() => setOpen(!open)}>
                <dt>빼는 돈 <IconChevDown className="s-rc-chev" /></dt>
                <dd className="num">{`-${won(r.deduction)}원`}</dd>
              </button>
              <div className="s-rc-more" aria-hidden={!open}>
                <div>
                  <div className="s-rc-sub"><span>미리 받은 실측비</span><span className="num">{`-${won(r.deduction)}원`}</span></div>
                  <p className="s-rc-note">
                    <button type="button" className="s-infobtn s-rc-info press" aria-label="빼는 돈이 뭐예요?" aria-haspopup="dialog" onClick={() => setPop(!pop)}><IconInfo /></button>
                    <Text textStyle="t5Regular" color="fg.neutralMuted">미리 받은 실측비처럼 정해진 금액이 빠져요</Text>
                  </p>
                </div>
              </div>
              <Popover open={pop} onClose={() => setPop(false)} title="빼는 돈이 뭐예요?" desc="미리 받은 실측비처럼 정해진 금액이 빠져요" />
            </div>
            <div className="s-rc-r s-rc-total"><dt>{payoutLabel}</dt><dd className={`num${hold ? " s-muted-val" : ""}`}>{`${won(r.payout)}원`}</dd></div>
          </dl>
        </section>

        {/* 3) 지급 정보 — 보류면 지급일은 '정해지지 않았다'고 말한다 (DR-50) */}
        <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
          <Text as="h2" textStyle="t7Bold" className="s-sec-h">지급 정보</Text>
          <dl className="s-info">
            <div><dt>지급일</dt><dd className={hold ? "s-muted-val" : "num"}>{hold ? "보류가 풀리면 정해져요" : paid ? "11월 14일" : "11월 21일"}</dd></div>
            <div><dt>받는 계좌</dt><dd className="num">신한 ···· 1234</dd></div>
            {hold ? (
              /* DR-51 작업으로 가는 길은 한 상태에 하나 — 하단 버튼이 '의견 쓰기'인 보류는 지급 정보 끝 줄이 그 길 (정산 번호 줄은 보류에서 뺀다) */
              <div><dt>작업</dt><dd><button type="button" className="s-link press" aria-label="시공, 정자동, 11월 8일. 작업 보기">시공 · 정자동<IconChevronRight className="s-link-chev" /></button></dd></div>
            ) : (
              <div><dt>정산 번호</dt><dd className="num">2511-0087</dd></div>
            )}
          </dl>
        </section>
        <div className="b-scroll-end" />
      </main>
      <Bar>
        {hold ? <ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">의견 쓰기</ActionButton> : <LineBtn kind="gray" className="cta-56">작업 보기</LineBtn>}
      </Bar>
    </div>
  );
}
