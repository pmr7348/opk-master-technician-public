import { useLayoutEffect, type RefObject } from "react";

/**
 * 하단 고정 영역이 있는 화면의 첫 화면 끝 잘림 — 사용자 결정(2026-11-11)으로 '빈 틈을 끼워 맞추는' 방식은 없앴다.
 * 줄 위에 marginTop 을 넣어 밀지 않는다(스크롤하면 목록 중간 빈칸으로 보였다). 끝에 걸친 줄은 하단 영역 위 흰 페이드(x5)로 자연스럽게 사라진다.
 * 이전에 넣은 틈이 남아 있으면 걷어 내기만 한다.
 */
export function useBarSnap(ref: RefObject<HTMLElement | null>, enabled: boolean, dep: unknown, maxShift = 200) {
  void maxShift;
  useLayoutEffect(() => {
    const sc = ref.current;
    if (!sc) return;
    sc.querySelectorAll<HTMLElement>("[data-shift]").forEach((e) => { e.style.marginTop = ""; e.removeAttribute("data-shift"); });
  }, [ref, enabled, dep]);
}
