// 시안용 임시 문구 — 내 활동 설정(activity-settings) · default / empty / region-edit / rest-edit(+겹침 확인) / notify-edit / account-edit / account-identity / account-verifying / account-verify-failed / company / loading / error / offline / pre-approval + 저장 토스트
// 근거 ref: kmong 038(활동 정보 — 아이콘 + 값 줄 · '활동 지역 추가하기') · daangn 021(범위 슬라이더 시트) · toss 043(비활성 폼) · toss 044(시트) · paywork 031(확인 중) · baeminconnect 025(설정 행)
// 패턴 id: ux-18 · cmp-10 · cmp-15 · cmp-22 · tux-08 · tvis-08 · tvis-10 · tcmp-11
import { useState } from "react";
import { ActionButton, SliderControl, SliderHiddenInput, SliderRange, SliderRoot, SliderThumb, SliderTrack, SwitchControl, SwitchHiddenInput, SwitchRoot, SwitchThumb, Text } from "@seed-design/react";
import { IconChevronDown, IconClose } from "../shared/icons";
import { Empty, Pill, SectionBand, TopBar, g, stateParam } from "./parts";
import { Bar, ChipRow, Confirm, ErrorView, FieldBox, OfflineBanner, Opt, PendingReview, Problem, SetRow, Sheet, Shell, SkelList, Toast, sheetParam, useOverlay } from "./kit";

const down = <IconChevronDown />;

function SwitchLine({ on, onChange }: { on: boolean; onChange?: (v: boolean) => void }) {
  return (
    <li className="s-li a-sw">
      <span className="a-sw-t">
        <Text as="span" textStyle="t6Bold">새 주문 알림 받기</Text>
        <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{on ? "켜짐" : "꺼짐"}</Text>
      </span>
      <SwitchRoot size="32" checked={on} onCheckedChange={(c) => onChange?.(c)} aria-label="새 주문 알림 받기"><SwitchControl><SwitchThumb /></SwitchControl><SwitchHiddenInput /></SwitchRoot>
    </li>
  );
}

const banks = ["신한은행", "국민은행", "우리은행", "하나은행", "농협은행"];

export function ActivitySettingsB() {
  const st = stateParam("default");
  const [notify, setNotify] = useState(true);
  const [bank, setBank] = useState("신한은행");
  const [bankOpen, setBankOpen] = useOverlay("bank");
  const [district, setDistrict] = useState("분당구");
  const [km, setKm] = useState(10);
  const offline = st === "offline";
  const company = st === "company";
  const toast = new URLSearchParams(window.location.search).get("toast");
  const top = <TopBar back title="내 활동 설정" />;
  const edit = (t: string) => <TopBar back title={t} />;
  const save = (label = "저장하기", disabled = false, note?: string) => (
    <Bar note={note ? <Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{note}</Text> : undefined}>
      <ActionButton className={`cta-56 b-cta${disabled ? " b-disabled" : ""}`} variant="brandSolid" size="large" disabled={disabled}>{label}</ActionButton>
    </Bar>
  );
  const lead = (t: string, d: string) => (
    <section className="i-hero b-in"><Text as="p" textStyle="t9Bold" className="b-lead-h">{t}</Text><Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{d}</Text></section>
  );

  if (st === "loading") return <Shell top={top} busy label="설정을 불러오는 중"><SkelList title="설정을 불러오고 있어요" rows={4} /></Shell>;
  if (st === "error") return <Shell top={top}><ErrorView title="설정을 불러오지 못했어요" desc="연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요" /></Shell>;
  if (st === "pre-approval") {
    return (
      <Shell top={top} banner={<div className="k-chips-scroll"><Pill tone="neutral">심사가 진행 중이에요</Pill></div>}>
        <p className="a-desc">새 주문 알림은 정해 둔 지역과 시간에만 와요</p>
        <section className="s-sec b-in">
          <SectionBand>주문 받는 곳</SectionBand>
          <ul className="s-list"><SetRow tile="tile-place" label="활동 지역" value="분당구 정자동 외 2곳" /></ul>
        </section>
        <div className="s-gap" />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <SectionBand>정산</SectionBand>
          <ul className="s-list"><SetRow tile="tile-account" label="정산 계좌" value="신한 ···· 1234 · 확인 중" /></ul>
        </section>
      </Shell>
    );
  }

  /* ───── 편집 계열 ───── */
  if (st === "region-edit") {
    return (
      <div className="b-screen">
        {edit("활동 지역")}
        <main className="b-scroll">
          {lead("일하고 싶은 지역을 골라 주세요", "고른 지역의 주문만 알려 드려요")}
          <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
            <p className="a-count"><Text as="span" textStyle="t6Bold">2곳 골랐어요</Text><Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="num" aria-label="최대 5곳까지 고를 수 있어요">2 / 5곳</Text></p>
            <div className="a-region">
              {["성남시 분당구", "성남시 수정구"].map((r) => <span key={r} className="a-tag">{r}<IconClose aria-hidden="true" /></span>)}
            </div>
            <SectionBand>시</SectionBand>
            <ChipRow items={["성남시", "용인시", "하남시"]} on="성남시" label="시" />
          </section>
          <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
            <SectionBand>구</SectionBand>
            <ChipRow items={["분당구", "수정구", "중원구"]} on={district} onPick={setDistrict} label="구" />
          </section>
          <div className="s-gap" />
          <section className="s-sec b-in" style={{ ["--i" as string]: 3 }}>
            <Text as="h2" textStyle="t7Bold" className="s-sec-h">주문 받을 거리</Text>
            <div className="a-range">
              <Text as="p" textStyle="t6Bold" className="num">{`내 지역에서 ${km}km까지`}</Text>
              <SliderRoot min={5} max={30} step={1} defaultValues={[10]} onValuesChange={(v) => setKm(v[0])} aria-label="주문 받을 거리">
                <SliderControl><SliderTrack><SliderRange /></SliderTrack><SliderThumb thumbIndex={0} aria-label="거리"><SliderHiddenInput thumbIndex={0} /></SliderThumb></SliderControl>
              </SliderRoot>
              <div className="a-range-row"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="num">5km</Text><Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="num">30km</Text></div>
            </div>
          </section>
          <div className="b-scroll-end" />
        </main>
        {save()}
      </div>
    );
  }
  if (st === "rest-edit") {
    return (
      <div className="b-screen">
        {edit("쉬는 기간")}
        <main className="b-scroll">
          {lead("쉬고 싶은 기간을 골라 주세요", "쉬는 동안에는 새 주문 알림이 오지 않아요")}
          <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
            <FieldBox label="쉬기 시작하는 날" value="11월 18일 화요일" suffix={down} />
            <FieldBox label="다시 시작하는 날" value="11월 22일 토요일" suffix={down} />
          </section>
        </main>
        {save()}
        {sheetParam() === "overlap" ? <Confirm title="확정된 작업이 있어요" desc="겹치는 작업 1건은 그대로 진행돼요. 그래도 저장할까요?" yes="저장하기" no="다시 고르기" /> : null}
      </div>
    );
  }
  if (st === "notify-edit") {
    return (
      <div className="b-screen">
        {edit("알림 시간")}
        <main className="b-scroll">
          {lead("알림 받을 시간을 골라 주세요", "이 시간 밖에는 새 주문 알림이 오지 않아요")}
          <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
            <ul className="s-list"><SwitchLine on={notify} onChange={setNotify} /></ul>
          </section>
          <section className="i-text b-in" style={{ ["--i" as string]: 2, opacity: notify ? 1 : 0.5 }}>
            <FieldBox label="알림 시작 시간" value="오전 8시" suffix={down} />
            <FieldBox label="알림 끝나는 시간" value="오후 8시" suffix={down} />
          </section>
        </main>
        {save()}
      </div>
    );
  }
  if (st === "account-edit") {
    return (
      <div className="b-screen">
        {edit("정산 계좌")}
        <main className="b-scroll">
          {lead("정산 계좌를 바꿔요", "본인 명의 계좌만 쓸 수 있어요")}
          <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
            <FieldBox label="은행" value={bank} suffix={down} />
            <FieldBox label="계좌번호" value="110-482-337741" />
            <FieldBox label="예금주" value="김도어" locked />
          </section>
        </main>
        {save("저장하고 본인 확인하기")}
        <Sheet open={bankOpen} onOpenChange={setBankOpen} title="은행을 골라 주세요" confirm="선택하기">
          <div role="radiogroup" aria-label="은행">{banks.map((b) => <Opt key={b} on={bank === b} title={b} onPick={() => setBank(b)} />)}</div>
        </Sheet>
      </div>
    );
  }
  if (st === "account-identity") {
    return (
      <div className="b-screen">
        {edit("정산 계좌")}
        <main className="b-scroll"><Empty art="state-locked" title="본인 확인이 필요해요" desc="돈이 들어가는 계좌라서 한 번 더 확인해요" /></main>
        {save("본인 확인하기")}
      </div>
    );
  }
  if (st === "account-verifying") {
    return (
      <div className="b-screen">
        {edit("정산 계좌")}
        <main className="b-scroll">
          <section className="i-wait" role="status"><img className="s-empty-art" src={g("empty-settlement")} alt="" /><Text as="p" textStyle="t8Bold" className="s-empty-h">계좌를 확인하고 있어요</Text><Text as="p" textStyle="t5Regular" color="fg.neutralMuted">끝날 때까지는 기존 계좌로 지급돼요</Text></section>
          <section className="s-sec">
            <ul className="s-list"><SetRow tile="tile-account" label="정산 계좌" value="국민 ···· 7741" /></ul>
            <p className="s-sub-line"><Pill tone="neutral">확인 중</Pill><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">확인이 끝나면 알려 드릴게요</Text></p>
          </section>
        </main>
        {save("설정으로 돌아가기")}
      </div>
    );
  }
  if (st === "account-verify-failed") {
    return (
      <div className="b-screen">
        {edit("정산 계좌")}
        <main className="b-scroll">
          {lead("계좌를 확인하지 못했어요", "본인 명의 계좌만 쓸 수 있어요")}
          <Problem>은행, 계좌번호, 예금주를 다시 확인해 주세요</Problem>
          <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
            <FieldBox label="은행" value="국민은행" suffix={down} />
            <FieldBox label="계좌번호" value="110-482-337741" />
            <FieldBox label="예금주" value="김도어" locked />
          </section>
        </main>
        {save("계좌 다시 입력하기")}
      </div>
    );
  }

  /* ───── 목록 계열 ───── */
  const emptyRegion = st === "empty";
  return (
    <div className="b-screen">
      {top}
      {offline ? <OfflineBanner title="인터넷이 끊겼어요" desc="마지막으로 불러온 설정이에요. 바꾸려면 연결이 필요해요" /> : null}
      <main className="b-scroll">
        {emptyRegion ? (
          <section className="a-ok b-in">
            <img className="s-empty-art" src={g("empty-region")} alt="" />
            <Text as="p" textStyle="t8Bold" className="s-empty-h">활동 지역을 정해 주세요</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">지역을 정해야 그 지역의 새 주문을 받을 수 있어요</Text>
            <ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large">활동 지역 추가하기</ActionButton>
          </section>
        ) : <p className="a-desc">새 주문 알림은 정해 둔 지역과 시간에만 와요</p>}
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <SectionBand>주문 받는 곳</SectionBand>
          <ul className="s-list"><SetRow tile="tile-place" label="활동 지역" value={emptyRegion ? "아직 정하지 않았어요" : "분당구 정자동 외 2곳"} muted={emptyRegion} /></ul>
        </section>
        <div className="s-gap" />
        <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
          <SectionBand>주문 받는 때</SectionBand>
          <ul className="s-list">
            <SetRow tile="tile-schedule" label="쉬는 기간" value="쉬는 기간 없음" muted />
            <SetRow tile="tile-clock" label="알림 받는 시간" value={emptyRegion ? "하루 종일" : "오전 8시 ~ 오후 8시"} />
            <SwitchLine on={notify} onChange={setNotify} />
          </ul>
        </section>
        <div className="s-gap" />
        <section className="s-sec b-in" style={{ ["--i" as string]: 3 }}>
          <SectionBand>정산</SectionBand>
          <ul className="s-list">
            {company ? <li className="s-li"><p className="m-co" style={{ margin: 0 }}><img src={g("tile-company")} alt="" /><Text textStyle="t5Regular">정산 계좌는 한솔도어에서 관리해요</Text></p></li>
              : <SetRow tile="tile-account" label="정산 계좌" value={emptyRegion ? "등록한 계좌가 없어요" : "신한 ···· 1234"} muted={emptyRegion} />}
          </ul>
        </section>
        <div className="b-scroll-end" />
      </main>
      {toast ? <Toast>{toast === "region" ? "활동 지역을 저장했어요" : "저장했어요"}</Toast> : null}
    </div>
  );
}
