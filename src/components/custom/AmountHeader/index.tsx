import { Text } from "@seed-design/react";
import { useCountUp } from "../CountUpNumber";
import { FitAmount } from "../../../ui/FitAmount";

type Props = { label?: string; amountText: string; formula?: string; formulaAria?: string; masked?: boolean; testId?: string };

/** 위 라벨 → Display 금액(처음 한 번 카운트업 · 폭에 맞춰 단계 축소) → 계산 한 줄. 정본 시안 OfferB 받는 돈 */
export function AmountHeader({ label, amountText, formula, formulaAria, testId }: Props) {
  const m = amountText.match(/^([\d,]+)(.*)$/);
  const target = m ? Number(m[1].replace(/,/g, "")) : 0;
  const n = useCountUp(target);
  const shown = m ? `${n.toLocaleString("ko-KR")}${m[2]}` : amountText;
  return (
    <section className="b-amount b-in" data-testid={testId} aria-label={label}>
      {label ? <Text textStyle="t5Medium" color="fg.neutralMuted">{label}</Text> : null}
      <FitAmount className="b-display" shown={shown} finalText={amountText} label={amountText} />
      {formula ? <Text className="num" as="p" textStyle="t5Regular" color="fg.neutralMuted" aria-label={formulaAria}>{formula}</Text> : null}
    </section>
  );
}
