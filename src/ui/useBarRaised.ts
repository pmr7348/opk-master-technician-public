import { useEffect, type RefObject } from "react";

/**
 * 하단 영역 윗변 그림자(is-raised) — 본문 아래에 내용이 남아 있으면 켜고(스크롤 전에도), 맨 아래까지 내리면 끈다.
 * 아래에 내용이 없는 화면(스크롤 없음)은 얇은 구분선만. 하단 영역(.b-bar)을 쓰는 모든 화면 틀이 같이 쓴다.
 * 클래스는 DOM 에 직접 붙여, 하단 영역 컴포넌트가 다시 그려져도 영향받지 않는다 (is-raised 는 React 가 관리하지 않는다).
 */
export function useBarRaised(ref: RefObject<HTMLElement | null>, dep: unknown) {
  useEffect(() => {
    const sc = ref.current;
    const bar = sc?.parentElement?.querySelector<HTMLElement>(":scope > .b-bar");
    if (!sc || !bar) return;
    const update = () => {
      const remain = sc.scrollHeight - sc.clientHeight - sc.scrollTop;
      bar.classList.toggle("is-raised", remain > 2);
    };
    update();
    sc.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(sc);
    Array.from(sc.children).forEach((c) => ro.observe(c));
    const mo = new MutationObserver(() => { update(); Array.from(sc.children).forEach((c) => ro.observe(c)); });
    mo.observe(sc, { childList: true, subtree: true });
    return () => { sc.removeEventListener("scroll", update); ro.disconnect(); mo.disconnect(); bar.classList.remove("is-raised"); };
  }, [ref, dep]);
}
