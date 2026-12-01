// 버튼 변형 체계(DR-64) — 주 버튼(채움) · 강조 보조(주황 선) · 기본 보조(회색 선) · 글자 버튼. 회색 면은 버튼에 쓰지 않는다(정보 면 전용).
// 정본 시안 btn.tsx 1:1 (SEED ActionButton + 클래스)
import type { ReactNode } from "react";
import { ActionButton } from "@seed-design/react";

export function LineBtn({ kind, children, className = "", icon, onClick, disabled, testId, ariaLabel }: { kind: "gray" | "brand"; children: ReactNode; className?: string; icon?: ReactNode; onClick?: () => void; disabled?: boolean; testId?: string; ariaLabel?: string }) {
  return (
    <ActionButton variant={kind === "brand" ? "brandOutline" : "neutralOutline"} size="medium" className={`b-line is-${kind} ${className}`} onClick={onClick} disabled={disabled} data-testid={testId} aria-label={ariaLabel}>
      {icon}{children}
    </ActionButton>
  );
}

/** 주 버튼 — 18 굵게 · 56 · 채움 #C9480F (SEED brandSolid large) */
export function PrimaryBtn({ children, onClick, disabled, testId, className = "", ariaLabel }: { children: ReactNode; onClick?: () => void; disabled?: boolean; testId?: string; className?: string; ariaLabel?: string }) {
  return (
    <ActionButton className={`cta-56 b-cta press${disabled ? " b-disabled" : ""} ${className}`} variant="brandSolid" size="large" disabled={disabled} data-testid={testId} aria-label={ariaLabel} onClick={onClick}>{children}</ActionButton>
  );
}

/** 글자 버튼 — 물러나기([닫기] · [나중에] · [돌아가기]) */
export function TextBtn({ children, onClick, testId }: { children: ReactNode; onClick?: () => void; testId?: string }) {
  return <ActionButton className="b-text-btn" variant="ghost" size="medium" onClick={onClick} data-testid={testId}>{children}</ActionButton>;
}
