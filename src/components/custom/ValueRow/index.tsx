import type { ReactNode } from "react";
import { Text } from "@seed-design/react";
import { OpkIcon } from "../OpkIcon";

type Props = {
  title?: string; meta?: string; label?: string; value?: string; leading?: ReactNode; trailing?: ReactNode;
  onClick?: () => void; testId?: string; chevron?: boolean; aria?: string;
};

/** 선 없는 행 — 56px 이상. 누를 수 있는 행은 행 전체가 누름 영역 */
export function ValueRow({ title, meta, label, value, leading, trailing, onClick, testId, chevron, aria }: Props) {
  const inner = (
    <>
      {leading}
      {label !== undefined ? <Text className="b-vrow-label" textStyle="t5Regular" color="fg.neutralMuted">{label}</Text> : null}
      {value !== undefined ? <Text className="b-vrow-value num" as="span" textStyle="t5Bold" align="right">{value}</Text> : null}
      {title !== undefined ? (
        <span className="b-vrow-text">
          <Text textStyle="t5Bold">{title}</Text>
          {meta ? <Text textStyle="t4Regular" color="fg.neutralMuted">{meta}</Text> : null}
        </span>
      ) : null}
      {trailing}
      {chevron ? <OpkIcon className="b-chev" name="chevron-right" size={20} /> : null}
    </>
  );
  return onClick ? (
    <button type="button" className="b-vrow press" onClick={onClick} data-testid={testId} aria-label={aria}>{inner}</button>
  ) : (
    <div className="b-vrow" data-testid={testId}>{inner}</div>
  );
}
