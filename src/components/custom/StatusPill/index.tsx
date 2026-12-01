import type { ReactNode } from "react";
import { Badge } from "@seed-design/react";
import { OpkIcon } from "../OpkIcon";

type Tone = "brand" | "neutral" | "positive" | "warning" | "critical" | "informative";

/** 상태 배지 — SEED Badge(weak · large). 주의면 앞에 경고 아이콘. 읽기 전용(선 없음 · DR-69 ③) */
export function StatusPill({ tone = "neutral", warn, children }: { tone?: Tone; warn?: boolean; children: ReactNode }) {
  return (
    <Badge tone={tone} variant="weak" size="large" className="k-badge">
      {warn || tone === "warning" ? <OpkIcon name="alert" size={16} className="k-badge-ico" /> : null}
      {children}
    </Badge>
  );
}
