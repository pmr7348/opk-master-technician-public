import { useLayoutEffect, useRef } from "react";
import { Text } from "@seed-design/react";
import { OpkIcon } from "../OpkIcon";

/** 토스트 — 흰 알약 + 그린 체크 원 · 하단 고정 영역(버튼 · 탭 바) 바로 위 x4 (한 자리 · pv-89 · rv-99). 정본 시안 kit.tsx Toast */
export function ToastPill({ message, testId }: { message: string; testId?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  /* 하단 영역 높이를 재서 그 위에 앉힌다 — 버튼 줄 · 두 버튼 · 탭 바 어느 화면이든 같은 간격 */
  useLayoutEffect(() => {
    const el = ref.current;
    const screen = el?.closest(".b-screen") ?? document.querySelector(".b-screen");
    if (!el || !screen) return;
    const low = screen.querySelector<HTMLElement>(":scope > .b-bar, :scope > .s-tabbar");
    if (low) el.style.bottom = `calc(${low.offsetHeight}px + var(--seed-dimension-x4))`;
  });
  return (
    <div ref={ref} className="b-toast is-low is-on" role="status" aria-live="polite" data-testid={testId}>
      <span className="b-toast-check" aria-hidden="true"><OpkIcon name="check" size={16} /></span>
      <Text textStyle="t5Medium">{message}</Text>
    </div>
  );
}
