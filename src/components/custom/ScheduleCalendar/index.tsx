import { Text } from "@seed-design/react";

type Props = { days: number; startOffset: number; selected: number; jobs: number[]; testId?: string };

/** 월 7열 격자 — 작업 있는 날은 점, 선택일은 brand 면. 날짜 칸 최소 48px */
export function ScheduleCalendar({ days, startOffset, selected, jobs, testId }: Props) {
  return (
    <div className="b-cal" role="grid" data-testid={testId}>
      {Array.from({ length: startOffset }, (_, i) => <span key={`b${i}`} />)}
      {Array.from({ length: days }, (_, i) => i + 1).map((d) => (
        <button key={d} type="button" className={`b-cal-day press${d === selected ? " is-sel" : ""}${jobs.includes(d) ? " is-job" : ""}`}>
          <Text className="num" textStyle="t5Medium" color="inherit">{d}</Text>
        </button>
      ))}
    </div>
  );
}
