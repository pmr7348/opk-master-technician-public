import type { HTMLAttributes } from "react";
import { Text } from "@seed-design/react";

/** 분절 막대 — 앱 안 막대 한 벌 (칸 = 단계 · 건수 · 과정). 채운 칸 = 그린, 남은 칸 = 진한 회색(DR-42). 채운 칸은 왼쪽에서 차례로 채워진다.
 *  단계 화면 상단(StepTop) · 마이 신규 기사 게이지 · 교육 이수 현황이 모두 이것 하나를 쓴다 (QA-3 · fq-seed-16) */
export function SegmentBar({ on, total, className, ...rest }: { on: number; total: number; className?: string } & Omit<HTMLAttributes<HTMLDivElement>, "children">) {
  return (
    <div className={`seg-bar${className ? ` ${className}` : ""}`} {...rest}>
      {Array.from({ length: total }, (_, i) => <i key={i} className={i < on ? "on" : undefined} />)}
    </div>
  );
}

/** 진행 문장이 붙는 분절 막대 (DR-42) */
export function SegmentProgress({ total, current, sentence }: { total: number; current: number; sentence?: string }) {
  return (
    <div data-testid="step-progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current} aria-valuetext={sentence}>
      {sentence ? <Text className="b-steptext" as="p" textStyle="t5Medium">{sentence}</Text> : null}
      <SegmentBar className="b-steps" on={current} total={total} />
    </div>
  );
}
