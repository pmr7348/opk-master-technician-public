import { Stepper } from "./Stepper";
// 시안용 임시 문구 — A/S · 문제 접수(issue-report) · default / empty / loading / error / offline / as-detail / as-detail-warranty / company-as-detail / as-accepting / as-accepted(처리 타임라인) / as-fail-taken / opinion-form / opinion-submitted + slot 시트
// 근거 ref: socar 036(문의 유형 선택) · 037(문의 폼 — 큰 라벨 · 입력 면 · 첨부 칸 · 하단 큰 버튼) · toss 045(시트) · toss 046(완료 3D + 문장) · baeminconnect 028(기록 행)
// 패턴 id: ux-20 · cmp-15 · cmp-10 · tux-04 · tvis-07 · tvis-08 · tvis-10
import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { IconCamera, IconCheck } from "../shared/icons";
import { Empty, Pill, Row, SectionBand, TopBar, g, stateParam } from "./parts";
import { Bar, ErrorView, FieldBox, OfflineBanner, Opt, Sheet, Shell, SkelList, useOverlay } from "./kit";

const slots = [
  { id: "s1", t: "11월 13일 목요일", m: "오전 9시 ~ 12시" },
  { id: "s2", t: "11월 14일 금요일", m: "오후 1시 ~ 4시" },
  { id: "s3", t: "11월 15일 토요일", m: "오전 9시 ~ 12시" },
];

const issues = [
  { id: "i1", tile: "tile-work", title: "점검 요청 · 야탑동", meta: "11월 9일 접수", kind: "시공 후 점검", status: <Pill tone="warning" warn>답이 필요해요</Pill> },
  { id: "i2", tile: "tile-shield", title: "시공 · 수내동", meta: "11월 5일 접수", kind: "문제 접수", status: <Pill tone="neutral">운영팀이 보는 중</Pill> },
  { id: "i3", tile: "tile-work", title: "점검 요청 · 이매동", meta: "10월 28일 접수", kind: "시공 후 점검", status: <Pill tone="positive">처리 완료</Pill> },
];

export function IssueReportB() {
  const st = stateParam("default");
  const [slot, setSlot] = useState("s1");
  const [slotOpen, setSlotOpen] = useOverlay("slot");
  const offline = st === "offline";
  const listTop = <TopBar back title="점검·문제 접수" />;

  if (st === "loading") return <Shell top={listTop} busy label="접수 내역을 불러오는 중"><SkelList title="접수 내역을 불러오고 있어요" rows={4} /></Shell>;
  if (st === "error") return <Shell top={listTop}><ErrorView title="접수 내역을 불러오지 못했어요" desc="연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요" /></Shell>;
  if (st === "empty") {
    return (
      <Shell top={listTop}>
        <Empty art="empty-inquiry" title="접수된 요청이 없어요" desc="점검 요청이나 문제 접수가 오면 여기에 보여요"
          cta={<ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large">문제 접수하기</ActionButton>} />
      </Shell>
    );
  }

  /* ───── 접수 상세 계열 ───── */
  if (st === "as-detail" || st === "as-detail-warranty" || st === "company-as-detail") {
    const warranty = st === "as-detail-warranty";
    const co = st === "company-as-detail";
    return (
      <div className="b-screen">
        <TopBar back title="점검 요청" />
        <main className="b-scroll">
          <section className="i-hero b-in">
            {warranty ? <Pill tone="neutral">보증 점검 · 정산 없음</Pill> : co ? <Pill tone="neutral">한솔도어 소속으로 받는 요청이에요</Pill> : <Pill tone="neutral">시공 후 점검</Pill>}
            <Text as="p" textStyle="t9Bold" className="b-lead-h">시공 후 점검 요청이 왔어요</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{warranty ? "보증 기간 안이라 따로 받는 돈은 없어요" : "시공한 문을 다시 봐 달라는 요청이에요"}</Text>
          </section>
          <div className="i-pay b-in" style={{ ["--i" as string]: 1 }}>
            <img src={g(warranty ? "tile-shield" : co ? "tile-company" : "tile-money")} alt="" />
            <Text as="p" textStyle="t6Bold">{warranty ? "보증 점검은 정산되지 않아요" : co ? "정산은 한솔도어에서 받아요" : "점검하면 25,000원을 받아요"}</Text>
          </div>
          <div className="s-gap" />
          <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
            <Text as="h2" textStyle="t7Bold" className="s-sec-h">점검할 곳</Text>
            <dl className="s-info">
              <div><dt>지역</dt><dd>분당구 야탑동</dd></div>
              <div><dt>시공한 날</dt><dd className="num">11월 8일</dd></div>
              <div><dt>문</dt><dd>스윙도어 1짝</dd></div>
              <div><dt>보증 기간</dt><dd className="num">내년 11월 8일까지</dd></div>
            </dl>
          </section>
          <div className="b-scroll-end" />
        </main>
        <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" onClick={() => setSlotOpen(true)}>{co ? "대신 수락하고 날짜 고르기" : "수락하고 방문 날짜 고르기"}</ActionButton></Bar>
        <Sheet open={slotOpen} onOpenChange={setSlotOpen} title="언제 갈 수 있는지 골라 주세요" desc="고르면 고객에게 바로 방문이 확정돼요" confirm={`${slots.find((x) => x.id === slot)!.t.slice(0, 7)}로 ${co ? "대신 " : ""}수락하기`}>
          <div role="radiogroup" aria-label="방문 날짜">{slots.map((x) => <Opt key={x.id} on={slot === x.id} title={x.t} meta={x.m} onPick={() => setSlot(x.id)} />)}</div>
        </Sheet>
      </div>
    );
  }
  if (st === "as-accepting") {
    return (
      <div className="b-screen" aria-busy="true">
        <TopBar back title="점검 요청" />
        <main className="b-scroll">
          <section className="i-wait" role="status">
            <span className="i-spin" aria-hidden="true" />
            <Text as="p" textStyle="t8Bold" className="s-empty-h">수락하고 있어요</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">잠시만 기다려 주세요</Text>
          </section>
        </main>
        <Bar><ActionButton className="cta-56 b-cta b-disabled" variant="brandSolid" size="large" disabled>수락하고 있어요</ActionButton></Bar>
      </div>
    );
  }
  if (st === "as-accepted") {
    return (
      <div className="b-screen">
        <TopBar back title="점검 요청" />
        <main className="b-scroll">
          <section className="t-done-hero">
            <img src="/assets/2d-v2/done-accept.svg" alt="" />
            <Text as="p" textStyle="t9Bold" className="b-lead-h">11월 13일 점검 방문으로 수락했어요</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">고객에게 알림을 보냈어요</Text>
          </section>
          <div className="s-gap" />
          <section className="s-sec">
            <Text as="h2" textStyle="t7Bold" className="s-sec-h">이렇게 진행돼요</Text>
            <Stepper label="점검 진행 단계" current={2} steps={[{ name: "요청", date: "11/9" }, { name: "날짜 확정", date: "11/12" }, { name: "점검" }, { name: "완료" }]} />
          </section>
        </main>
        <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">작업 보러 가기</ActionButton></Bar>
      </div>
    );
  }
  if (st === "as-fail-taken") {
    return (
      <div className="b-screen">
        <TopBar back title="점검 요청" />
        <main className="b-scroll"><Empty art="state-offer-fail" title="아쉽게도 다른 기사님이 먼저 수락했어요" desc="요청이 취소됐을 수도 있어요. 다음 요청이 오면 알려 드릴게요" /></main>
        <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">목록으로 가기</ActionButton></Bar>
      </div>
    );
  }
  if (st === "opinion-form") {
    return (
      <div className="b-screen">
        <TopBar back title="의견 쓰기" />
        <main className="b-scroll">
          <section className="i-hero b-in">
            <Text as="p" textStyle="t9Bold" className="b-lead-h">어떤 일이 있었는지 알려 주세요</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">있었던 일을 그대로 적어 주세요. 운영팀이 함께 살펴봐요</Text>
          </section>
          <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
            <FieldBox label="어떤 일인가요?" value="문이 흔들린다고 해요" suffix={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>} />
            <div className="k-field">
              <Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="k-field-l">의견</Text>
              <div className="k-field-box i-area"><Text as="span" textStyle="t6Medium" className="n-body">시공한 날 경첩을 모두 조였고, 방문했을 때는 흔들림이 없었어요.</Text></div>
            </div>
          </section>
          <section className="i-text">
            <Text as="span" textStyle="t5Medium" color="fg.neutralMuted">사진 (선택)</Text>
            <div className="i-photos" style={{ padding: 0 }}>
              <button type="button" className="i-photo-add press" aria-label="사진 올리기"><IconCamera width={28} height={28} /><Text as="span" textStyle="t4Regular">추가</Text></button>
            </div>
          </section>
        </main>
        <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">의견 보내기</ActionButton></Bar>
      </div>
    );
  }
  if (st === "opinion-submitted") {
    return (
      <div className="b-screen">
        <TopBar back title="의견 쓰기" />
        <main className="b-scroll">
          <section className="t-done-hero">
            <img src="/assets/2d-v2/done-quote.svg" alt="" />
            <Text as="p" textStyle="t9Bold" className="b-lead-h">의견을 보냈어요</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">운영팀이 확인하고 알려 드릴게요</Text>
          </section>
        </main>
        <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">목록으로 가기</ActionButton></Bar>
      </div>
    );
  }

  /* ───── 목록 default ───── */
  return (
    <div className="b-screen">
      {listTop}
      {offline ? <OfflineBanner title="인터넷이 끊겼어요" desc="접수와 수락은 연결되면 할 수 있어요. 기존 내역만 보여요" /> : null}
      <main className="b-scroll">
        <section className="s-sec b-in">
          <SectionBand count={issues.length}>접수 내역</SectionBand>
          <ul className="s-list">
            {issues.map((i) => (
              <Row key={i.id} tile={i.tile} title={i.title} meta={`${i.kind} · ${i.meta}`} sub={<span className="s-sub-line">{i.status}</span>} aria={`${i.title}, ${i.kind}. 자세히 보기`} />
            ))}
          </ul>
        </section>
        <p className="s-holdnote k-wrap"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">문제 접수가 들어오면 그 작업의 정산이 잠시 보류될 수 있어요</Text></p>
        <div className="b-scroll-end" />
      </main>
      {offline ? (
        <Bar note={<Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">연결되면 문제를 접수할 수 있어요</Text>}>
          <ActionButton className="cta-56 b-cta b-disabled" variant="brandSolid" size="large" disabled>문제 접수하기</ActionButton>
        </Bar>
      ) : null}
    </div>
  );
}
