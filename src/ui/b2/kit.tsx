// 시안용 임시 문구 — 화면 디자인 단계 공용 상태 부품 (loading · error · offline · pre-approval · 시트 · 팝오버 · 입력 행)
// 근거 ref: toss 019(스켈레톤) · toss 020(빈/오류) · toss 044 · 045 · tosssecurities 052(시트) · paywork 031(심사 중) · daangn 021(범위 슬라이더)
// 패턴 id: tvis-08 · tvis-10 · ux-25 · ux-16 · cmp-09 · cmp-10 · tcmp-11
import { useRef, useState, type ReactNode } from "react";
import { useBarSnap } from "../useBarSnap";
import { useBarRaised } from "../useBarRaised";
import { ActionButton, Skeleton, Text } from "@seed-design/react";
import { Empty, TabBar } from "./parts";
import { AlertDialog } from "../seed";
import { FloatingSheet } from "../../components/custom/FloatingSheet";
import { ToastPill } from "../../components/custom/ToastPill";
import { LineBtn } from "../btn";
import { reload } from "../../lib/nav";

export type TabId = "home" | "schedule" | "job-list" | "settlement" | "my";
export const sheetParam = (): string | null => null;
export const dlg = (v: string) => (v ? v : "");

/** 화면 틀 — 상단 줄 · (오프라인 배너) · 본문 스크롤 · 하단(고정 버튼 또는 탭 바) */
export function Shell({ top, banner, tab, bar, children, busy, label }: { top: ReactNode; banner?: ReactNode; tab?: TabId; bar?: ReactNode; children: ReactNode; busy?: boolean; label?: string }) {
  const scRef = useRef<HTMLElement>(null);
  useBarSnap(scRef, !!(bar || tab), children, 200); // DR-4 첫 화면 끝 잘림 금지
  useBarRaised(scRef, !!bar); // 아래에 내용이 남아 있으면 하단 영역 윗변 그림자
  return (
    <div className="b-screen" aria-busy={busy || undefined}>
      {top}
      {banner}
      <main className="b-scroll" aria-label={label} ref={scRef}>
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

export { OfflineBanner, Problem } from "../StatusScreen";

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
            <Skeleton radius="8" style={{ borderRadius: "var(--seed-radius-r4)", width: "calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))", height: "calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))", flex: "none" }} />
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
export function ErrorView({ title, desc, retry = "" }: { title: string; desc: string; retry?: string }) {
  return <Empty art="state-error" title={title} desc={desc} cta={<ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large" data-testid="retry" onClick={reload}>{retry}</ActionButton>} />;
}

/** 떠 있는 시트 — 확인 버튼 하나 + 닫기 글자 버튼 (DR-18 · DR-28). FloatingSheet(SEED BottomSheet) 하나로 */
export function Sheet({ open, onOpenChange, title, desc, children, confirm, disabled, close = "", reset, testId, onConfirm }: { testId?: string; onConfirm?: () => void;
  open: boolean; onOpenChange: (v: boolean) => void; title: string; desc?: string; children?: ReactNode; confirm: string; disabled?: boolean; close?: string; reset?: string;
}) {
  return (
    <FloatingSheet open={open} onClose={() => onOpenChange(false)} testId={testId ?? ""} title={title} description={desc}
      footer={<>
        <ActionButton className={`cta-56 b-cta${disabled ? " b-disabled" : ""}`} variant="brandSolid" size="large" disabled={disabled} data-testid={testId ? `${testId}-confirm` : undefined} onClick={() => { onOpenChange(false); onConfirm?.(); }}>{confirm}</ActionButton>
        {reset ? <LineBtn kind="gray">{reset}</LineBtn> : null}
        <ActionButton className="b-text-btn" variant="ghost" size="medium" onClick={() => onOpenChange(false)}>{close}</ActionButton>
      </>}>
      {children}
    </FloatingSheet>
  );
}

/** 가운데 확인 창 — 되돌리기 어려운 일(로그아웃 · 겹침 저장) 앞 한 번 더 확인 (SEED Dialog) */
export function Confirm({ title, desc, yes, no, tone = "brand", testId, onYes, onNo }: { testId?: string; title: string; desc: string; yes: string; no: string; tone?: "brand" | "neutral"; onYes?: () => void; onNo?: () => void }) {
  return (
    <AlertDialog title={title} desc={desc} testId={testId} onClose={onNo}>
      {tone === "neutral" ? (
        <>
          <LineBtn kind="gray" className="cta-56" testId={testId ? `${testId}-yes` : undefined} onClick={onYes}>{yes}</LineBtn>
          <ActionButton className="cta-56" variant="brandSolid" size="large" data-testid={testId ? `${testId}-no` : undefined} onClick={onNo}>{no}</ActionButton>
        </>
      ) : (
        <>
          <LineBtn kind="gray" className="cta-56" testId={testId ? `${testId}-no` : undefined} onClick={onNo}>{no}</LineBtn>
          <ActionButton className="cta-56" variant="brandSolid" size="large" data-testid={testId ? `${testId}-yes` : undefined} onClick={onYes}>{yes}</ActionButton>
        </>
      )}
    </AlertDialog>
  );
}

/** 토스트 — 완료 알림 한 모양(ToastPill) */
export function Toast({ children, testId }: { children: string; low?: boolean; testId?: string }) {
  return <ToastPill message={children} testId={testId} />;
}

export function useOverlay(name: string): [boolean, (v: boolean) => void] {
  const [o, setO] = useState(sheetParam() === name);
  return [o, setO];
}
