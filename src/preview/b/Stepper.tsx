// 시안용 — 진행 단계(스테퍼) 공통 컴포넌트. job-detail 상태 카드 · 점검 진행 등 P4 에서 그대로 이식 (수치는 visual-spec stepper).
// 트랙 4px 둥근 끝 · 지나온 구간 그린 그라데이션 · 마디 = 끝남(20 그린 + 흰 체크) / 지금(24 흰 원 + 주황 3px 테두리 + 안쪽 점 + 후광 맥박) / 남음(14 연회색)
import { Text } from "@seed-design/react";

export type StepItem = { name: string; date?: string };

export function Stepper({ steps, current, label }: { steps: StepItem[]; current: number; label: string }) {
  const n = steps.length;
  const p = n > 1 ? current / (n - 1) : 0;
  return (
    <ol className="stp" style={{ ["--n" as string]: n, ["--p" as string]: p }} aria-label={label}>
      <li className="stp-track" aria-hidden="true"><span className="stp-fill" /></li>
      {steps.map((s, i) => {
        const st = i < current ? "done" : i === current ? "cur" : "todo";
        return (
          <li key={s.name} className={`stp-i is-${st}`} aria-current={st === "cur" ? "step" : undefined}>
            <span className="stp-node" aria-hidden="true">
              {st === "done" ? <svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
              {st === "cur" ? <span className="stp-dot" /> : null}
            </span>
            <Text as="span" textStyle="t4Regular" className="stp-l">{s.name}</Text>
            <Text as="span" textStyle="t4Regular" className="stp-d num">{st === "done" ? s.date ?? "" : ""}</Text>
          </li>
        );
      })}
    </ol>
  );
}
