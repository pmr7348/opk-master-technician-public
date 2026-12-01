// 시안용 임시 문구 — 화면 디자인 단계 공용 상태 부품 (loading · error · offline · pre-approval · 시트 · 팝오버 · 입력 행)
// 근거 ref: toss 019(스켈레톤) · toss 020(빈/오류) · toss 044 · 045 · tosssecurities 052(시트) · paywork 031(심사 중) · daangn 021(범위 슬라이더)
// 패턴 id: tvis-08 · tvis-10 · ux-25 · ux-16 · cmp-09 · cmp-10 · tcmp-11
import { useState, type ReactNode } from "react";
import {
  ActionButton, BottomSheetBackdrop, BottomSheetBody, BottomSheetContent, BottomSheetDescription, BottomSheetFooter, BottomSheetHeader,
  BottomSheetPositioner, BottomSheetRoot, BottomSheetTitle, Skeleton, Text,
} from "@seed-design/react";
import { IconCheck, IconChevronRight, IconWifiOff } from "../shared/icons";
import { Empty, Pill, TabBar, g } from "./parts";
import { LineBtn } from "./btn";

export type TabId = "home" | "schedule" | "job-list" | "settlement" | "my";
export const sheetParam = () => new URLSearchParams(window.location.search).get("sheet");
export const dlg = (v: string) => (v ? v : "");

/** 화면 틀 — 상단 줄 · (오프라인 배너) · 본문 스크롤 · 하단(고정 버튼 또는 탭 바) */
export function Shell({ top, banner, tab, bar, children, busy, label }: { top: ReactNode; banner?: ReactNode; tab?: TabId; bar?: ReactNode; children: ReactNode; busy?: boolean; label?: string }) {
  return (
    <div className="b-screen" aria-busy={busy || undefined}>
      {top}
      {banner}
      <main className="b-scroll" aria-label={label}>
        {children}
        <div className="b-scroll-end" />
      </main>
      {bar ?? (tab ? <TabBar on={tab} /> : null)}
    </div>
  );
}

/** 하단 고정 버튼 영역 — DR-4 · DR-20 */
export function Bar({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <footer className="b-bar">
      {note}
      {children}
    </footer>
  );
}

/** 오프라인 — 상단 안내 줄 상주(DR §5 offline). 기기에 있는 것은 그대로 보임 */
export function OfflineBanner({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="k-banner" role="status">
      <IconWifiOff className="k-banner-ico" />
      <span className="k-banner-text">
        <Text as="span" textStyle="t5Bold" className="k-banner-h">{title}</Text>
        <Text as="span" textStyle="t5Regular" color="fg.neutral">{desc}</Text>
      </span>
    </div>
  );
}

/** 문제 안내 줄 — 노랑 면 + ▲ + 진한 글자 (DR-13) */
export function Problem({ children }: { children: ReactNode }) {
  return (
    <div className="k-problem" role="alert">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3z" fill="currentColor" /></svg>
      <Text as="span" textStyle="t5Medium">{children}</Text>
    </div>
  );
}

const bar = (w: string, h = "var(--seed-dimension-x5)") => <Skeleton radius="full" style={{ width: w, height: h }} />;
const W = (n: number) => `calc(var(--seed-dimension-x16) * ${n})`;

/** 로딩 — 실제 줄 간격 그대로의 알약 막대. 이유 문장은 작은 회색 글자(DR §5 loading) */
export function SkelList({ title, rows = 4, head }: { title: string; rows?: number; head?: ReactNode }) {
  return (
    <>
      {head}
      <section className="s-sec k-skel" aria-label={title}>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="k-skel-note">{title}</Text>
        {Array.from({ length: rows }).map((_, i) => (
          <div className="k-skel-row" key={i}>
            <Skeleton radius="r4" style={{ borderRadius: "var(--seed-radius-r4)", width: "calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))", height: "calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))", flex: "none" }} />
            <span className="k-skel-text">{bar(W(i % 2 ? 1.6 : 2.1))}{bar(W(i % 2 ? 2.4 : 1.9), "var(--seed-dimension-x4)")}</span>
          </div>
        ))}
      </section>
    </>
  );
}

/** 큰 금액 로딩 머리 */
export function SkelLead({ lines = 3 }: { lines?: number }) {
  return (
    <section className="s-lead-blk k-skel">
      {bar(W(1.4), "var(--seed-dimension-x5)")}
      {bar(W(3), "var(--seed-dimension-x12)")}
      {lines > 2 ? bar(W(2.4), "var(--seed-dimension-x5)") : null}
    </section>
  );
}

/** 오류 — 일러스트 단계 + 이유 + 다음 행동 하나 */
export function ErrorView({ title, desc, retry = "다시 시도" }: { title: string; desc: string; retry?: string }) {
  return <Empty art="state-error" title={title} desc={desc} cta={<ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large">{retry}</ActionButton>} />;
}

/** 승인 전(pre-approval) — 잠긴 일러스트 + 확인 3단계 + 심사 이어서 하기 */
export function PendingReview({ title, desc, banner, steps, cta, doneCount = 1 }: { title: string; desc: string; banner: string; steps: string[]; cta: string; doneCount?: number }) {
  return (
    <section className="k-pend b-in">
      <img className="s-empty-art" src={g("state-locked")} alt="" />
      <Text as="p" textStyle="t8Bold" className="s-empty-h">{title}</Text>
      <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text>
      <div className="k-pend-card">
        <Text as="p" textStyle="t7Bold" className="k-pend-head">{banner}</Text>
        <ol className="k-steps">
          {steps.map((t, i) => (
            <li key={t} className={i < doneCount ? "is-done" : i === doneCount ? "is-cur" : ""}>
              <span className="k-step-dot" aria-hidden="true">{i < doneCount ? <IconCheck /> : null}</span>
              <Text as="span" textStyle="t6Medium" color={i <= doneCount ? "fg.neutral" : "fg.neutralMuted"}>{t}</Text>
              <Text as="span" textStyle="t4Regular" color="fg.neutralMuted" className="k-step-state">{i < doneCount ? "확인했어요" : i === doneCount ? "확인 중" : "차례를 기다려요"}</Text>
            </li>
          ))}
        </ol>
      </div>
      <ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large">{cta}</ActionButton>
    </section>
  );
}

/** 라디오 행 — 시트 안 선택 (OfferB 날짜 행과 같은 고름 원) */
export function Opt({ on, title, meta, onPick }: { on: boolean; title: string; meta?: string; onPick: () => void }) {
  return (
    <div className={`b-day-wrap${on ? " is-on" : ""}`}>
      <button type="button" role="radio" aria-checked={on} className="b-day press" onClick={onPick}>
        <span className="b-day-check" aria-hidden="true"><IconCheck /></span>
        <span className="b-day-text">
          <Text as="span" textStyle="t6Bold">{title}</Text>
          {meta ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{meta}</Text> : null}
        </span>
      </button>
    </div>
  );
}

/** 떠 있는 시트 — 확인 버튼 하나 + 닫기 글자 버튼 (DR-18 · DR-28) */
export function Sheet({ open, onOpenChange, title, desc, children, confirm, disabled, close = "닫기", reset }: {
  open: boolean; onOpenChange: (v: boolean) => void; title: string; desc?: string; children?: ReactNode; confirm: string; disabled?: boolean; close?: string; reset?: string;
}) {
  return (
    <BottomSheetRoot open={open} onOpenChange={onOpenChange}>
      <BottomSheetBackdrop className="b-backdrop" />
      <BottomSheetPositioner>
        <BottomSheetContent className="b-sheet">
          <span className="b-handle" aria-hidden="true" />
          <BottomSheetHeader className="b-sheet-head">
            <BottomSheetTitle>{title}</BottomSheetTitle>
            {desc ? <BottomSheetDescription>{desc}</BottomSheetDescription> : null}
          </BottomSheetHeader>
          {children ? <BottomSheetBody><div className="b-sheet-days">{children}</div></BottomSheetBody> : null}
          <BottomSheetFooter className="b-sheet-foot">
            <ActionButton className={`cta-56 b-cta${disabled ? " b-disabled" : ""}`} variant="brandSolid" size="large" disabled={disabled} onClick={() => onOpenChange(false)}>{confirm}</ActionButton>
            {reset ? <LineBtn kind="gray">{reset}</LineBtn> : null}
            <ActionButton className="b-text-btn" variant="ghost" size="medium" onClick={() => onOpenChange(false)}>{close}</ActionButton>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheetPositioner>
    </BottomSheetRoot>
  );
}

/** 말풍선 팝오버 — 짧은 뜻 풀이(DR-49). 화살표가 누른 곳을 가리키고 바깥을 누르면 닫힘. 본문 위에 떠서 가린다 */
export function Popover({ open, onClose, title, desc, className }: { open: boolean; onClose: () => void; title: string; desc: string; className?: string }) {
  if (!open) return null;
  return (
    <>
      <button type="button" className="k-pop-scrim" aria-label="닫기" onClick={onClose} />
      <div className={`k-pop ${className ?? ""}`} role="dialog" aria-label={title}>
        <Text as="p" textStyle="t6Bold" className="k-pop-h">{title}</Text>
        <Text as="p" textStyle="t5Regular" color="fg.neutral">{desc}</Text>
      </div>
    </>
  );
}

/** 가운데 확인 창 — 되돌리기 어려운 일(로그아웃 · 겹침 저장) 앞 한 번 더 확인 */
export function Confirm({ title, desc, yes, no, tone = "brand" }: { title: string; desc: string; yes: string; no: string; tone?: "brand" | "neutral" }) {
  return (
    <div className="k-dlg-wrap" role="presentation">
      <div className="k-dlg" role="alertdialog" aria-label={title}>
        <Text as="p" textStyle="t8Bold" className="k-dlg-h">{title}</Text>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text>
        <div className="k-dlg-btns">
          {tone === "neutral" ? (
            <>
              <LineBtn kind="gray" className="cta-56">{yes}</LineBtn>
              <ActionButton className="cta-56" variant="brandSolid" size="large">{no}</ActionButton>
            </>
          ) : (
            <>
              <LineBtn kind="gray" className="cta-56">{no}</LineBtn>
              <ActionButton className="cta-56" variant="brandSolid" size="large">{yes}</ActionButton>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** 토스트 — 위에서 내려오는 흰 알약 (DR §5 완료) */
export function Toast({ children, low }: { children: ReactNode; low?: boolean }) {
  return (
    <div className={`b-toast is-on${low ? " is-low" : ""}`} role="status">
      <span className="b-toast-check" aria-hidden="true"><IconCheck /></span>
      <Text textStyle="t5Medium">{children}</Text>
    </div>
  );
}

/** 값 행 — 라벨(회색) · 값(굵게) · › (DR-48). 누르면 바꾸는 화면/시트로 */
export function SetRow({ tile, label, value, muted, onClick, aria }: { tile?: string; label: string; value: ReactNode; muted?: boolean; onClick?: () => void; aria?: string }) {
  return (
    <li className="s-li">
      <button type="button" className="s-row k-set press" onClick={onClick} aria-label={aria ?? `${label}, ${typeof value === "string" ? value : ""}. 바꾸기`}>
        {tile ? <span className="s-tile-wrap"><img className="s-tile" src={g(tile)} alt="" /></span> : null}
        <span className="s-row-text">
          <Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="s-row-meta">{label}</Text>
          <Text as="span" textStyle="t6Bold" color={muted ? "fg.neutralMuted" : "fg.neutral"} className="s-row-title num">{value}</Text>
        </span>
        <IconChevronRight className="b-row-chev s-chev" />
      </button>
    </li>
  );
}

/** 입력 칸 모양의 값 — 라벨 위 · 값 칸 아래 (누르면 시트/키패드) */
export function FieldBox({ label, value, placeholder, locked, suffix }: { label: string; value?: string; placeholder?: string; locked?: boolean; suffix?: ReactNode }) {
  return (
    <div className="k-field">
      <Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="k-field-l">{label}</Text>
      <div className={`k-field-box${locked ? " is-locked" : ""}${value ? "" : " is-empty"}`}>
        <Text as="span" textStyle="t6Medium" color={value ? "fg.neutral" : "fg.neutralMuted"} className="num">{value ?? placeholder}</Text>
        {suffix}
      </div>
    </div>
  );
}

/** 칩 한 줄 — DR-37: 선택 = 연한 주황 면 + 진한 글자 */
export function ChipRow({ items, on, onPick, label }: { items: string[]; on: string; onPick?: (v: string) => void; label: string }) {
  return (
    <div className="k-chips" role="group" aria-label={label}>
      {items.map((t) => (
        <button key={t} type="button" className={`k-chip press${t === on ? " is-on" : ""}`} aria-pressed={t === on} onClick={() => onPick?.(t)}>{t}</button>
      ))}
    </div>
  );
}

export function useOverlay(name: string): [boolean, (v: boolean) => void] {
  const [o, setO] = useState(sheetParam() === name);
  return [o, setO];
}
