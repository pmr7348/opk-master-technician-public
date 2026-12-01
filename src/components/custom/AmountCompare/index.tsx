import { Text } from "@seed-design/react";
import { OpkIcon } from "../OpkIcon";

type Props = { before: string; after: string; diffText?: string; label: string; testId?: string };

/** 이전 금액 → 새 금액 나란히(새 금액 t13 굵게 · 화살표 → ) + 아래 차이 한 줄(단위 포함 문장 · 주의색). 작업 상세 · 실측 두 화면이 같은 짜임 (rv-106).
 *  비교 문장(label)은 같은 말을 두 번 하지 않게 접근성 이름으로만 */
export function AmountCompare({ before, after, diffText, label, testId }: Props) {
  return (
    <div className="jd-compare" data-testid={testId} role="group" aria-label={label}>
      <div className="jd-compare-row">
        <Text className="num" textStyle="t7Medium" color="fg.neutralMuted">{before}</Text>
        <OpkIcon name="arrow-right" size={20} />
        <Text className="num" textStyle="t9Bold">{after}</Text>
      </div>
      {diffText ? <Text as="p" className="num jd-compare-diff" textStyle="t5Bold" color="fg.warning">{diffText}</Text> : null}
    </div>
  );
}

/** 이전 · 새 금액 글자('85,000원')에서 숫자만 읽어 차이 { 크기 · 늘었는지 } 를 돌려준다 */
export function amountDelta(before: string, after: string) {
  const n = (s: string) => Number(s.replace(/[^0-9]/g, ""));
  const d = n(after) - n(before);
  return { diff: Math.abs(d).toLocaleString("ko-KR"), up: d >= 0 };
}
