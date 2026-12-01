import { Text } from "@seed-design/react";

type Day = { id: string; weekday: string; date: number; marked: boolean };

/** 7칸 가로 스트립 — 선택일은 연회색 면 + 굵게 */
export function DayStrip({ days, selected, testId }: { days: Day[]; selected: string; testId?: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", padding: "0 var(--seed-dimension-x4)" }} data-testid={testId}>
      {days.map((d) => (
        <button key={d.id} type="button" className="b-cal-day press" style={{ minHeight: "var(--seed-dimension-x14)", borderRadius: "var(--seed-radius-r4)", background: d.id === selected ? "var(--seed-color-bg-neutral-weak)" : "transparent" }}>
          <Text textStyle="t4Regular" color="fg.neutralMuted">{d.weekday}</Text>
          <Text className="num" textStyle={d.id === selected ? "t7Bold" : "t7Medium"}>{d.date}</Text>
          <span style={{ width: "var(--seed-dimension-x1)", height: "var(--seed-dimension-x1)", borderRadius: "var(--seed-radius-full)", background: d.marked ? "var(--seed-color-fg-neutral)" : "transparent" }} />
        </button>
      ))}
    </div>
  );
}
