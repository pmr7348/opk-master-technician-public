import { Text } from "@seed-design/react";
import { OpkIcon } from "../components/custom/OpkIcon";
import { StatusPill } from "../components/custom/StatusPill";
import { t } from "../lib/content";

type Step = { id: string; label: string };

/** 심사 단계 세로 타임라인 하나 — 완료 = 그린 채움 원 + 흰 체크 · 지금 = 주황 채움 원 + 연한 바깥 링 · 대기 = 회색 선 원 + 숫자.
 *  원 사이는 세로선(완료 구간은 그린). 상태 말은 오른쪽 작은 칩(완료 그린 · 지금 주황 · 대기 회색). 눌러 보이는 라디오 모양을 쓰지 않는다 (fq-ui-20) */
export function ReviewSteps({ steps, current, className }: { steps: Step[]; current: number; className?: string }) {
  return (
    <ol className={`k-steps${className ? ` ${className}` : ""}`}>
      {steps.map((x, i) => {
        const st = i < current ? "done" : i === current ? "cur" : "wait";
        return (
          <li key={x.id} className={`is-${st}`} aria-current={st === "cur" ? "step" : undefined}>
            <span className="k-step-dot" aria-hidden="true">
              {st === "done" ? <OpkIcon name="check" /> : <Text as="span" textStyle="t4Bold" color="inherit" className="num">{i + 1}</Text>}
            </span>
            <Text as="span" textStyle="t6Medium" color={st === "wait" ? "fg.neutralMuted" : "fg.neutral"}>{x.label}</Text>
            <span className="k-step-state"><StatusPill tone={st === "done" ? "positive" : st === "cur" ? "brand" : "neutral"}>{t(`screens.signup-review.reviewing.step-state.${st}`)}</StatusPill></span>
          </li>
        );
      })}
    </ol>
  );
}
