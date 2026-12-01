import type { ReactNode } from "react";
import { Text } from "@seed-design/react";

/** 하단 고정 영역 — 상태 한 줄(meta) → 주 버튼 → 보조. 스크롤 뒤 경계 */
export function StickyActionBar({ meta, children }: { meta?: string; children: ReactNode }) {
  return (
    <footer className="b-bar" data-testid="action-bar">
      {meta ? <Text className="b-wait" as="p" textStyle="t5Regular" color="fg.neutralMuted">{meta}</Text> : null}
      <div className="b-actions">{children}</div>
    </footer>
  );
}
