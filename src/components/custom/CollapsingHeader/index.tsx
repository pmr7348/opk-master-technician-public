import type { ReactNode } from "react";
import { Text } from "@seed-design/react";

type Props = { title: string; summary?: [string, string?]; collapsed: boolean; back: ReactNode; right?: ReactNode };

/** 상단 56px 바 — 기본 제목 ↔ 스크롤 150px 이후 두 줄 요약 (opacity + translateY 교차) */
export function CollapsingHeader({ title, summary, collapsed, back, right }: Props) {
  return (
    <header className="b-top" data-testid="collapsing-header">
      {back}
      <div className="b-top-center">
        <Text className={`b-top-title${collapsed && summary ? "" : " is-on"}`} as="h1" textStyle="t5Medium">{title}</Text>
        {summary ? (
          <div className={`b-top-sum${collapsed ? " is-on" : ""}`} aria-hidden={!collapsed}>
            <Text textStyle="t4Regular" color="fg.neutralMuted">{summary[0]}</Text>
            {summary[1] ? <Text className="num" textStyle="t5Bold">{summary[1]}</Text> : null}
          </div>
        ) : null}
      </div>
      {right}
    </header>
  );
}
