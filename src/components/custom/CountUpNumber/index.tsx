import { useEffect, useState } from "react";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || !!(window as unknown as { __HARNESS_CAPTURE__?: boolean }).__HARNESS_CAPTURE__;

/** 시작 값 — 0 이 아니라 끝 값과 같은 자릿수의 가장 작은 수(예: 105,405 → 100,000). 자릿수가 늘며 '원'이 밀리지 않는다 (fq-ui-07) */
const startOf = (target: number) => (target >= 10 ? 10 ** (String(Math.trunc(target)).length - 1) : 0);

/** 숫자 카운트업 (easeOutCubic · 600ms) — 움직임 줄이기 · 캡처 모드는 바로 최종값 */
export function useCountUp(target: number, ms = 600) {
  const [v, setV] = useState(() => (still() ? target : startOf(target)));
  useEffect(() => {
    if (still()) { setV(target); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const from = startOf(target);
      setV(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export function CountUpNumber({ value }: { value: number }) {
  const v = useCountUp(value);
  return <span className="num" aria-label={value.toLocaleString("ko-KR")}>{v.toLocaleString("ko-KR")}</span>;
}

/** 문장 속 첫 금액(콤마 숫자)만 카운트업 — 단위 · 앞뒤 글자는 그대로 (예: 받는 돈 · 정산 금액) */
export function useCountUpText(text: string, ms = 700) {
  const m = text.match(/^([^\d]*)([\d,]+)(.*)$/s);
  const n = useCountUp(m ? Number(m[2].replace(/,/g, "")) : 0, ms);
  return m ? `${m[1]}${n.toLocaleString("ko-KR")}${m[3]}` : text;
}
