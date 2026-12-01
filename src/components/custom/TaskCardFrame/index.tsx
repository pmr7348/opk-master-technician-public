import type { ReactNode } from "react";
import { Text } from "@seed-design/react";

type Props = { frame: "action" | "waiting" | "flag" | "offline" | "submit" | "reconfirm"; title: string; body?: string; badge?: ReactNode; children?: ReactNode; testId?: string };

/** 할 일 카드 1개 고정 위치 — 틀 6종. flag 는 앰버 줄 */
export function TaskCardFrame({ frame, title, body, badge, children, testId }: Props) {
  return (
    <section className="b-card" data-frame={frame} data-testid={testId}
      style={frame === "flag" ? { background: "var(--seed-color-bg-warning-weak)" } : undefined}>
      {badge}
      <Text as="h2" textStyle="t8Bold" style={{ margin: 0 }}>{title}</Text>
      {body ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" style={{ margin: 0 }}>{body}</Text> : null}
      {children}
    </section>
  );
}
