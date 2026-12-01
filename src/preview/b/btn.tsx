// 시안용 — 버튼 변형 체계(DR-62): 주 버튼(채움) · 강조 보조(주황 선) · 기본 보조(회색 선) · 글자 버튼. 회색 면은 버튼에 쓰지 않는다(정보 면 전용).
import type { ReactNode } from "react";
import { ActionButton } from "@seed-design/react";

export function LineBtn({ kind, children, className = "", icon, onClick, disabled }: { kind: "gray" | "brand"; children: ReactNode; className?: string; icon?: ReactNode; onClick?: () => void; disabled?: boolean }) {
  return (
    <ActionButton variant={kind === "brand" ? "brandOutline" : "neutralOutline"} size="medium" className={`b-line is-${kind} ${className}`} onClick={onClick} disabled={disabled}>
      {icon}{children}
    </ActionButton>
  );
}
