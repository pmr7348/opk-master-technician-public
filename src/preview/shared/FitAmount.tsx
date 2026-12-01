// 시안용 — 큰 금액 폭 맞춤 규칙: 줄바꿈 · 말줄임 없이 폭에 맞춰 단계 축소 (design-rules DR-39)
import { useLayoutEffect, useRef, useState } from "react";
import { Text } from "@seed-design/react";

/** B′ 48 → 40 → 36 → 32px · A 는 40 → 36 → 32px. 36 은 SEED 토큰이 없어 t14 의 0.75배로 만든다. */
export const STEPS_B = [
  "var(--seed-font-size-t14)",
  "var(--seed-font-size-t13)",
  "calc(var(--seed-font-size-t14) * 0.75)",
  "var(--seed-font-size-t12)",
];
export const STEPS_A = STEPS_B.slice(1);

/** 시안 확인용: ?amount=12500000 처럼 받는 돈을 바꿔 본다 */
export function amountParam(fallback: number) {
  const v = Number(new URLSearchParams(window.location.search).get("amount"));
  return Number.isFinite(v) && v > 0 ? Math.round(v) : fallback;
}

type Props = { color?: "inherit"; shown: string; finalText: string; steps: string[]; className?: string; label: string };

/** shown = 지금 그리는 글자(카운트업 중이면 일부) · finalText = 끝 글자(크기는 이 글자로 정한다 — 숫자가 올라가는 동안 크기가 튀지 않게) */
export function FitAmount({ color, shown, finalText, steps, className, label }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const sizer = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);

  useLayoutEffect(() => {
    const fit = () => {
      const b = box.current, s = sizer.current;
      if (!b || !s) return;
      let pick = steps.length - 1;
      for (let i = 0; i < steps.length; i++) {
        s.style.fontSize = steps[i];
        if (s.scrollWidth <= b.clientWidth) { pick = i; break; }
      }
      setStep(pick);
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [finalText, steps]);

  return (
    <div ref={box} className="fit-amt" data-step={step}>
      <Text className={`num fit-amt-text ${className ?? ""}`} as="p" textStyle="t14Bold" color={color} aria-label={label} style={{ fontSize: steps[step], lineHeight: 1.2 }}>{shown}</Text>
      <span ref={sizer} className="num fit-amt-text fit-amt-sizer" aria-hidden="true">{finalText}</span>
    </div>
  );
}
