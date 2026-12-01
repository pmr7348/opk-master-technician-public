import { useEffect, useRef, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 숫자 카운트업 — 400~800ms · reduced-motion 이면 바로 최종값 */
export function useCountUp(target: number, ms = 700, delay = 0) {
  const [v, setV] = useState(reduced() ? target : 0);
  useEffect(() => {
    if (reduced()) { setV(target); return; }
    let raf = 0;
    const t0 = performance.now() + delay;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / ms));
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms, delay]);
  return v;
}

/** 마감 카운트다운 (초) */
export function useCountdown(startSec: number, paused = false) {
  const [sec, setSec] = useState(startSec);
  const ref = useRef(startSec);
  useEffect(() => {
    if (paused) return; // 수락 확정 뒤에는 멈춘다
    const id = setInterval(() => { ref.current = Math.max(0, ref.current - 1); setSec(ref.current); }, 1000);
    return () => clearInterval(id);
  }, [paused]);
  return sec;
}

export function useScreenParam(fallback: string) {
  return new URLSearchParams(window.location.search).get("screen") ?? fallback;
}

/** 시안 확인용: ?sec=150 처럼 남은 시간을 바꿔 3분 이하 상태를 본다 */
export function secParam(fallback: number) {
  const v = Number(new URLSearchParams(window.location.search).get("sec"));
  return Number.isFinite(v) && v > 0 ? Math.round(v) : fallback;
}
/** 주 버튼 뒤에 붙이는 짧은 남은 시간 — '3분 남음' · '45초 남음' */
export const shortLeft = (sec: number) => (sec >= 60 ? `${Math.ceil(sec / 60)}분 남음` : `${sec}초 남음`);

/** B′ 용 — 마감을 실제보다 길게 말하지 않는다: 분은 내림 · 1분 미만은 초 ('2분 남음' · '45초 남음') */
export const shortLeftFloor = (sec: number) => (sec >= 60 ? `${Math.floor(sec / 60)}분 남음` : `${sec}초 남음`);
