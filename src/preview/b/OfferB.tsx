import { LineBtn } from "./btn";
import { PhotoDialog } from "./NewB";
// 시안용 임시 문구 — B′안 · 주문 미리보기·수락 (offer-preview · default → 수락 완료)
import { useEffect, useRef, useState } from "react";
import {
  ActionButton, Badge, BottomSheetBackdrop, BottomSheetBody, BottomSheetContent, BottomSheetDescription,
  BottomSheetFooter, BottomSheetHeader, BottomSheetPositioner, BottomSheetRoot, BottomSheetTitle,
  Skeleton, Text,
} from "@seed-design/react";
import { offer, won, minSec } from "../shared/mock";
import { useCountUp, useCountdown, secParam, shortLeftFloor } from "../shared/hooks";
import { IconAlert, IconBack, IconCheck } from "../shared/icons";
import { FitAmount, STEPS_B, amountParam } from "../shared/FitAmount";
// 한 목록 안 타일은 같은 연회색 면 + 같은 그래파이트 선 그림 한 체계 (pv-24)
const tDoor = "/assets/2d-v2/tile-door.svg"; // 타일은 public/assets/2d-v2 만 참조(복사본 tiles-g 사용 안 함)
const tSize = "/assets/2d-v2/tile-size.svg";
const tDemolish = "/assets/2d-v2/tile-demolish.svg";
import photoA from "../shared/assets/photo-pair1-before.jpg";
import photoB from "../shared/assets/photo-pair2-before.jpg";

const R = 11; // 타이머 링 반지름 (viewBox 28)
const CIRC = 2 * Math.PI * R;
const dayName = (day: string) => day.replace(/\s*\(.\)/, "");
const weekday = (day: string) => `${day.match(/\((.)\)/)?.[1] ?? ""}요일`;

type Slot = (typeof offer.slots)[number];

/** 날짜 행 — 본문과 확인 시트가 같이 쓰는 한 컴포넌트 (표기 · 겹침 배지 · 고른 표시 · 이유 줄이 같은 모양).
 *  고른 행의 연회색 면 안에 이유 줄이 들어간다. locked = 수락 확정 뒤 누를 수 없는 표시 */
function DayRow({ slot, on, onPick, locked = false }: { slot: Slot; on: boolean; onPick?: (id: string) => void; locked?: boolean }) {
  const inner = (
    <>
      <span className="b-day-check" aria-hidden="true"><IconCheck /></span>
      <span className="b-day-text">
        <Text className="num" as="span" textStyle="t5Bold">{`${dayName(slot.day)} ${weekday(slot.day)}`}</Text>
        <Text className="num" as="span" textStyle="t5Regular" color="fg.neutralMuted">{slot.time}</Text>
      </span>
      {slot.clash ? <Badge className="b-clash" tone="warning" variant="weak" size="large"><IconAlert className="b-badge-ico" />내 일정과 겹쳐요</Badge> : null}
    </>
  );
  return (
    <div data-slot={slot.id} className={`b-day-wrap${on ? " is-on" : ""}${slot.clash ? " is-clash" : ""}${locked ? " is-locked" : ""}`}>
      {locked ? (
        <div className="b-day">{inner}</div>
      ) : (
        <button type="button" role="radio" aria-checked={on} className="b-day press" onClick={() => onPick?.(slot.id)}>{inner}</button>
      )}
      {slot.clash ? (
        <div className="b-reason" aria-hidden={!on}>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">그날 오후 2시에 다른 일정이 있어요. 골라도 되지만 시간을 한 번 더 확인해 주세요.</Text>
        </div>
      ) : null}
    </div>
  );
}

/** 값 행 — 앞 아이콘 타일 + 라벨(왼, 회색) + 값(오른, 굵게). 행 56px 이상 */
function ValueRow({ tile, label, children }: { tile: string; label: string; children: React.ReactNode }) {
  return (
    <div className="b-vrow">
      <img className="b-tile-ico" src={tile} alt="" />
      <Text className="b-vrow-label" textStyle="t5Regular" color="fg.neutralMuted">{label}</Text>
      <Text className="b-vrow-value num" as="div" textStyle="t5Bold" align="right">{children}</Text>
    </div>
  );
}

/** 로딩 — 실제 레이아웃 그대로의 스켈레톤 (토스식 알약 막대) · 주 버튼은 이유가 읽히는 회색 면 */
function OfferLoadingB() {
  const bar = (w: string, h: string) => <Skeleton radius="full" style={{ width: w, height: h }} />;
  return (
    <div className="b-screen" aria-busy="true">
      <header className="b-top">
        <button className="b-iconbtn press" aria-label="뒤로"><IconBack /></button>
        <div className="b-top-center"><Text className="b-top-title is-on" as="h1" textStyle="t5Medium">새 주문</Text></div>
      </header>
      <main className="b-scroll" aria-label="주문을 불러오는 중">
        <section className="b-lead b-skel">
          {bar("calc(var(--seed-dimension-x16) * 2)", "var(--seed-dimension-x8)")}
          {bar("calc(var(--seed-dimension-x16) * 3)", "var(--seed-dimension-x8)")}
          {bar("calc(var(--seed-dimension-x16) * 4)", "var(--seed-dimension-x5)")}
        </section>
        <section className="b-amount b-skel">
          {bar("calc(var(--seed-dimension-x16) * 3)", "var(--seed-dimension-x5)")}
          {bar("calc(var(--seed-dimension-x16) * 4)", "var(--seed-dimension-x12)")}
          {bar("calc(var(--seed-dimension-x16) * 4)", "var(--seed-dimension-x5)")}
        </section>
        <div className="b-band" aria-hidden="true" />
        <section className="b-sec b-skel">
          {bar("calc(var(--seed-dimension-x16) * 2)", "var(--seed-dimension-x6)")}
          {[0, 1, 2].map((i) => (
            <div key={i} className="b-vrow">
              <Skeleton radius="r3" style={{ width: "var(--seed-dimension-x12)", height: "var(--seed-dimension-x12)" }} />
              <span className="b-day-text">{bar("calc(var(--seed-dimension-x16) * 2)", "var(--seed-dimension-x5)")}</span>
            </div>
          ))}
        </section>
      </main>
      <footer className="b-bar">
        <Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">주문을 불러오고 있어요. 잠시만 기다려 주세요.</Text>
        <div className="b-actions">
          <ActionButton className="cta-56 b-cta b-disabled" variant="brandSolid" size="large" disabled>주문을 불러오는 중이에요</ActionButton>
        </div>
      </footer>
    </div>
  );
}

export function OfferB() {
  if (new URLSearchParams(window.location.search).get("state") === "loading") return <OfferLoadingB />;
  return <OfferBContent />;
}

function OfferBContent() {
  const payout = amountParam(offer.payout);
  const pay = payout + offer.fee;
  const amount = useCountUp(payout, 600, 120);
  const [done, setDone] = useState(false); // 수락 확정 — 마감이 멈추고 화면이 '수락 완료' 상태로 바뀜
  const sec = useCountdown(secParam(offer.deadlineSec), done);
  const urgent = !done && sec <= 180;
  const frac = sec / (30 * 60);
  const dong = offer.area.split(" ").slice(-1)[0];

  const bodyRef = useRef<HTMLElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [raised, setRaised] = useState(false); // 본문이 하단 영역 밑으로 스크롤됐을 때만 경계
  const [sheet, setSheet] = useState(() => new URLSearchParams(window.location.search).get("sheet") === "1");
  const [toast, setToast] = useState(false);
  const [lightbox, setLightbox] = useState(() => new URLSearchParams(window.location.search).get("sheet") === "customer-photo-dialog");
  const [picked, setPicked] = useState<string | null>(null); // 고른 날짜 (본문 · 시트가 같은 선택). 처음엔 아무것도 골라져 있지 않다
  const [pulse, setPulse] = useState(false); // 3분 이하로 넘어가는 순간 링 한 번 맥박
  const chosen = offer.slots.find((s) => s.id === picked) ?? offer.slots[0];
  const wasUrgent = useRef(urgent);
  useEffect(() => {
    if (urgent && !wasUrgent.current) { setPulse(true); const id = setTimeout(() => setPulse(false), 900); return () => clearTimeout(id); }
    wasUrgent.current = urgent;
  }, [urgent]);
  const pick = (id: string) => setPicked(id);
  const left = urgent ? ` · ${shortLeftFloor(sec)}` : ""; // 3분 이하: 본문 주 버튼 · 시트 버튼에 같은 남은 시간

  // 겹치는 날을 고르면 펼쳐진 이유가 하단 영역에 걸리지 않게 그 행이 보이도록 본문만 부드럽게 올린다
  useEffect(() => {
    if (!picked || sheet || done) return;
    const id = setTimeout(() => {
      const body = bodyRef.current;
      const row = body?.querySelector(`[data-slot="${picked}"]`);
      if (!body || !row) return;
      const over = row.getBoundingClientRect().bottom - (body.getBoundingClientRect().bottom - 12);
      if (over > 0) body.scrollBy({ top: over, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, 260);
    return () => clearTimeout(id);
  }, [picked, sheet, done]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(false), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  const accept = () => {
    if (done || !picked) return;
    setDone(true); setSheet(false); setToast(true);
    bodyRef.current?.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <div className="b-screen">
      <header className="b-top">
        <button className="b-iconbtn press" aria-label="뒤로"><IconBack /></button>
        <div className="b-top-center">
          <Text className={`b-top-title${collapsed ? "" : " is-on"}`} as="h1" textStyle="t5Medium">{done ? "수락한 주문" : "새 주문"}</Text>
          <div className={`b-top-sum${collapsed ? " is-on" : ""}`} aria-hidden={!collapsed}>
            <Text textStyle="t5Regular" color="fg.neutralMuted">{`${dong} 실측`}</Text>
            <Text className="num" textStyle="t5Bold">{`${won(payout)}원 받아요`}</Text>
          </div>
        </div>
        {/* 마감 — 상단 고정 줄 오른쪽 글자(스크롤해도 보임 · 알림 모양 아님). 수락 확정 뒤에는 멈추고 '수락 완료'로 바뀐다 */}
        {done ? (
          <span className="b-timer is-done b-fade-swap" role="status">
            <span className="b-timer-ok" aria-hidden="true"><IconCheck /></span>
            <Text textStyle="t5Bold" color="inherit">수락 완료</Text>
          </span>
        ) : (
          <span className={`b-timer${urgent ? " is-urgent" : ""}${pulse ? " is-pulse" : ""}`} role="timer" aria-label={`수락 마감까지 ${minSec(sec)} 남음`}>
            <svg className="b-ring" viewBox="0 0 28 28" aria-hidden="true">
              <circle className="track" cx="14" cy="14" r={R} />
              <circle className="bar" cx="14" cy="14" r={R} strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - frac)} />
            </svg>
            {urgent ? <IconAlert className="b-warn-ico" /> : null}
            <Text className="num" textStyle="t5Bold" color="inherit">{minSec(sec)}</Text>
            <Text textStyle="t5Regular" color="inherit">남음</Text>
          </span>
        )}
      </header>

      <main className="b-scroll" ref={bodyRef} onScroll={(e) => { setCollapsed(e.currentTarget.scrollTop > 150); setRaised(e.currentTarget.scrollTop > 2); }}>
        <section key={done ? "lead-done" : "lead"} className={`b-lead b-in${done ? " t-done-hero" : ""}`} style={{ ["--i" as string]: 0 }} aria-live="polite">
          {done ? <img src="/assets/2d-v2/done-accept.svg" alt="" /> : null}
          <Text as="p" className="b-lead-h" textStyle="t9Bold">
            {done ? <>{dayName(chosen.day)} 방문으로<br />수락했어요</> : <>{dong} · {offer.distanceKm}km<br />실측 주문이 왔어요</>}
          </Text>
          <Text as="p" className="num" textStyle="t5Regular" color="fg.neutralMuted">
            {done ? `${weekday(chosen.day)} ${chosen.time} · ${dong}` : `${offer.work} · ${offer.housing}`}
          </Text>
        </section>

        {done ? (
          <section key="amount-done" className="b-amount b-in" style={{ ["--i" as string]: 1 }} aria-label="받는 돈">
            <Text className="num b-done-amount" as="p" textStyle="t7Bold">{`이 작업으로 ${won(payout)}원을 받아요`}</Text>
            <Text className="num" as="p" textStyle="t5Regular" color="fg.neutralMuted"><span className="b-nw">{`고객 결제 ${won(pay)}원`}</span>{" "}<span className="b-nw">{`− 수수료 ${won(offer.fee)}원`}</span></Text>
          </section>
        ) : (
          <section className="b-amount b-in" style={{ ["--i" as string]: 1 }} aria-label="받는 돈">
            <Text textStyle="t5Medium" color="fg.neutralMuted">수락하면 이만큼 받아요</Text>
            <FitAmount className="b-display" steps={STEPS_B} shown={`${won(amount)}원`} finalText={`${won(payout)}원`} label={`${won(payout)}원`} />
            <Text className="num" as="p" textStyle="t5Regular" color="fg.neutralMuted"><span className="b-nw">{`고객 결제 ${won(pay)}원`}</span>{" "}<span className="b-nw">{`− 수수료 ${won(offer.fee)}원`}</span></Text>
          </section>
        )}

        <div className="b-band" aria-hidden="true" />

        {/* 날짜가 첫 화면에 — 수락 여부를 가르는 정보 (PRD 한 화면 판단). 확정 뒤에는 정해진 날짜 한 줄만 */}
        {done ? (
          <section key="days-done" className="b-sec b-in" style={{ ["--i" as string]: 2 }} aria-label="정해진 방문 날짜">
            <Text as="h2" className="b-sec-title" textStyle="t7Bold">정해진 방문 날짜</Text>
            <div className="b-days"><DayRow slot={chosen} on locked /></div>
          </section>
        ) : (
          <section className="b-sec b-in" style={{ ["--i" as string]: 2 }} aria-label="방문 날짜">
            <Text as="h2" className="b-sec-title" textStyle="t7Bold">고객이 원하는 방문 날짜</Text>
            <div className="b-days" role="radiogroup" aria-label="가능한 방문 날짜를 골라 보세요">
              {offer.slots.map((s) => <DayRow key={s.id} slot={s} on={picked === s.id} onPick={pick} />)}
            </div>
          </section>
        )}

        <div className="b-band" aria-hidden="true" />

        <section className="b-sec b-in" style={{ ["--i" as string]: 3 }} aria-label="작업 내용">
          <div className="b-sec-head">
            <Text as="h2" className="b-sec-title" textStyle="t7Bold">작업 내용</Text>
            <Text textStyle="t5Regular" color="fg.neutralMuted">철거 · 고객 사진도 있어요</Text>
          </div>
          <ValueRow tile={tDoor} label="문">{offer.door}</ValueRow>
          <ValueRow tile={tSize} label="크기">{offer.size.replace(" × ", "×")}</ValueRow>
          <ValueRow tile={tDemolish} label="철거">{offer.demolition}</ValueRow>
        </section>

        <div className="b-band" aria-hidden="true" />

        <section className="b-sec" aria-label="고객 사진">
          <Text as="h2" className="b-sec-title" textStyle="t7Bold">고객이 보낸 사진이에요</Text>
          <div className="b-photos">
            <button className="b-photo-btn press" aria-label="고객 사진 1 크게 보기" onClick={() => setLightbox(true)}><img className="b-photo" src={photoA} alt="고객이 보낸 현관 앞 문틀 사진" /></button>
            <button className="b-photo-btn press" aria-label="고객 사진 2 크게 보기" onClick={() => setLightbox(true)}><img className="b-photo" src={photoB} alt="고객이 보낸 거실 쪽 문틀 사진" /></button>
          </div>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">사진을 누르면 크게 볼 수 있어요</Text>
        </section>

        <p className="b-note">
          <Text textStyle="t5Regular" color="fg.neutralMuted">{done ? "고객에게 예약 확정을 알렸어요." : "수락하면 고객에게 바로 예약이 확정돼요. 거절해도 불이익은 없어요."}</Text>
        </p>
        <div className="b-scroll-end" />
      </main>

      <footer className={`b-bar${raised ? " is-raised" : ""}`}>
        {done ? (
          <div className="b-actions b-fade-swap">
            <ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">작업 보러 가기</ActionButton>
            <ActionButton className="b-text-btn" variant="ghost" size="medium">홈으로</ActionButton>
          </div>
        ) : (
          <div className="b-actions">
            <ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" onClick={() => setSheet(true)}>
              <span key={`${urgent ? "u" : "n"}${picked ?? ""}`} className="b-cta-label">{`${picked ? `${dayName(chosen.day)}로 수락하기` : "수락하고 방문 날짜 고르기"}${left}`}</span>
            </ActionButton>
            <LineBtn kind="gray" className="b-secondary">다른 날짜를 제안할게요</LineBtn>
          </div>
        )}
      </footer>

      {/* 시트 — 본문에서 날짜를 골랐으면 '최종 확인'(같은 날짜가 골라진 채 열림), 안 골랐으면 고르는 시트.
          수락은 되돌리기 어려워(고객 예약이 바로 확정) 시트 없이 바로 확정하지 않고 한 번 더 확인한다 */}
      <BottomSheetRoot open={sheet} onOpenChange={setSheet}>
        <BottomSheetBackdrop className="b-backdrop" />
        <BottomSheetPositioner>
          <BottomSheetContent className="b-sheet">
            <span className="b-handle" aria-hidden="true" />
            <BottomSheetHeader className="b-sheet-head">
              <BottomSheetTitle>{picked ? `${dayName(chosen.day)} ${chosen.time}로 수락할까요?` : "언제 갈 수 있는지 골라 주세요"}</BottomSheetTitle>
              <BottomSheetDescription>고르면 고객에게 바로 예약이 확정돼요.</BottomSheetDescription>
            </BottomSheetHeader>
            <BottomSheetBody>
              <div className="b-days b-sheet-days" role="radiogroup" aria-label="방문 날짜">
                {offer.slots.map((s) => <DayRow key={s.id} slot={s} on={picked === s.id} onPick={pick} />)}
              </div>
            </BottomSheetBody>
            <BottomSheetFooter className="b-sheet-foot">
              <ActionButton className={`cta-56 b-cta${picked ? "" : " b-disabled"}`} variant="brandSolid" size="large" disabled={!picked} onClick={accept}>
                {picked ? `${dayName(chosen.day)}로 수락하기${left}` : "날짜를 골라 주세요"}
              </ActionButton>
              <ActionButton className="b-text-btn" variant="ghost" size="medium" onClick={() => setSheet(false)}>돌아가기</ActionButton>
            </BottomSheetFooter>
          </BottomSheetContent>
        </BottomSheetPositioner>
      </BottomSheetRoot>

      <div className={`b-toast is-low${toast ? " is-on" : ""}`} role="status" aria-live="polite">
        <span className="b-toast-check" aria-hidden="true"><IconCheck /></span>
        <Text textStyle="t5Medium">{`${dayName(chosen.day)} 방문이 확정됐어요`}</Text>
      </div>
      {lightbox ? <PhotoDialog onClose={() => setLightbox(false)} /> : null}
    </div>
  );
}
