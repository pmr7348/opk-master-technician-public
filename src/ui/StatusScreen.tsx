import type { ReactNode } from "react";
import { Skeleton, Text } from "@seed-design/react";
import { Shell } from "./Shell";
import { PrimaryBtn, LineBtn } from "./btn";
import { Banner } from "./seed";
import { g } from "./parts";

export type Btn = { label: string; onClick: () => void; testId?: string };

/** 오류 · 마감 · 수락 실패처럼 그림 + 한 문장 + 다음 행동만 있는 화면 — 그림은 2d-v2 (뒤에 연한 틴트 원이 그림 안에 들어 있다) */
export function StatusScreen({ title, onBack, art, heading, desc, buttons, tab }: { title?: string; onBack?: () => void; art?: string; heading: string; desc?: string; buttons: Btn[]; tab?: string }) {
  return (
    <Shell title={title} onBack={onBack} tab={tab}
      bar={buttons.length ? <>
        {buttons.map((b, i) => (i === 0
          ? <PrimaryBtn key={b.label} testId={b.testId} onClick={b.onClick}>{b.label}</PrimaryBtn>
          : <LineBtn key={b.label} kind="gray" className="b-secondary" testId={b.testId} onClick={b.onClick}>{b.label}</LineBtn>))}
      </> : undefined}>
      <section className="s-empty b-in" aria-live="polite">
        {art ? <img className="s-empty-art" src={art} alt={""} /> : null}
        <Text as="p" textStyle="t8Bold" className="s-empty-h">{heading}</Text>
        {desc ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text> : null}
      </section>
    </Shell>
  );
}

const W = (n: number) => `calc(var(--seed-dimension-x16) * ${n})`;
const bar = (w: string, h = "var(--seed-dimension-x5)") => <Skeleton radius="full" style={{ width: w, height: h }} />;

/** 불러오는 중 — 실제 줄 간격 그대로의 알약 막대 + 읽히는 이유 한 줄(작은 회색) (정본 시안 kit.tsx SkelList) */
export function LoadingScreen({ title, onBack, text, tab, bar: bottom, top, rows = 4, lead }: { title?: string; onBack?: () => void; text: string; tab?: string; bar?: ReactNode; top?: ReactNode; rows?: number; lead?: boolean }) {
  return (
    <Shell title={title} onBack={onBack} tab={tab} bar={bottom} top={top} busy label={text}>
      {lead ? (
        <section className="b-lead b-skel" aria-hidden="true">
          {bar(W(2), "var(--seed-dimension-x8)")}
          {bar(W(3), "var(--seed-dimension-x8)")}
          {bar(W(4))}
        </section>
      ) : null}
      <section className="s-sec k-skel" aria-label={text}>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="k-skel-note">{text}</Text>
        {Array.from({ length: rows }).map((_, i) => (
          <div className="k-skel-row" key={i}>
            <Skeleton radius="8" style={{ borderRadius: "var(--seed-radius-r4)", width: "calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))", height: "calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))", flex: "none" }} />
            <span className="k-skel-text">{bar(W(i % 2 ? 1.6 : 2.1))}{bar(W(i % 2 ? 2.4 : 1.9), "var(--seed-dimension-x4)")}</span>
          </div>
        ))}
      </section>
    </Shell>
  );
}

/** 오프라인 — 상단 안내 줄 상주 (SEED PageBanner · warning · 둘째 줄 설명) */
export function OfflineBanner({ title, desc, testId }: { title: string; desc?: string; testId?: string }) {
  return <Banner tone="warning" title={title} testId={testId}>{desc}</Banner>;
}

/** 문제 안내 줄 — SEED PageBanner. 오류 = critical(빨강) · 확인이 필요한 안내 = warning(노랑) */
export function Problem({ children, testId, tone = "critical" }: { children: ReactNode; testId?: string; tone?: "critical" | "warning" }) {
  return <Banner tone={tone} testId={testId}>{children}</Banner>;
}

/** 안내 한 줄 (정보) — SEED PageBanner neutral */
export function InfoNote({ children, testId }: { children: ReactNode; testId?: string }) {
  return <Banner tone="neutral" testId={testId}>{children}</Banner>;
}

export { g };
