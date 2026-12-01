import { Text } from "@seed-design/react";

type Step = { id: string; label: string; state: "done" | "cur" | "todo" };

/** 단계 점(완료 녹색 / 현재 링 / 대기 회색) + 단계 이름 — 세로 목록 */
export function StepTimeline({ steps, testId }: { steps: Step[]; testId?: string }) {
  return (
    <ol className="b-timeline" style={{ listStyle: "none", margin: 0 }} data-testid={testId}>
      {steps.map((s) => (
        <li key={s.id} className={`b-tl is-${s.state}`} aria-current={s.state === "cur" ? "step" : undefined}>
          <span className="b-tl-dot" />
          <Text textStyle={s.state === "todo" ? "t5Regular" : "t5Bold"} color={s.state === "todo" ? "fg.neutralMuted" : undefined}>{s.label}</Text>
        </li>
      ))}
    </ol>
  );
}
