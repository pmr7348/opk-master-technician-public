// 3묶음(일정 · 작업 목록 · 정산 · 정산 상세) 공용 부품 — 정본 시안 src/preview/b 의 parts.tsx · kit.tsx 를 그대로 옮기고 문구는 content.json 키로만 받는다.
import "./b3.css";
import type { ReactNode } from "react";
import { Skeleton, Text } from "@seed-design/react";
import { StatusPill } from "../components/custom/StatusPill";
import { t } from "../lib/content";
import { g } from "./parts";
import { ReviewSteps } from "./steps";
import { PrimaryBtn } from "./btn";
import { IconBtn, RadioRow } from "./seed";
import { ListRow, type PayBadge } from "./rows";
import { reload } from "../lib/nav";


/** DR-46 작업 종류 → 행 앞 아이콘 (모든 화면 같은 뜻) */
export const tileOfKind = (kind: string) => (kind === "measure" ? "tile-size" : kind === "install" ? "tile-door" : "tile-work");

/** 가운뎃점으로 이어 쓴 문구를 의미 묶음으로 나눈다 — 점은 CSS 가 같은 줄일 때만 그린다 (DR-59) */
export const splitMeta = (s: string) => s.split(/\s·\s/);

/** 상단 줄 — 뒤로(상세만) 또는 왼쪽 큰 제목 + 오른쪽 행동 (정본 TopBar) */
export function TopBar({ title, onBack, right }: { title: string; onBack?: () => void; right?: ReactNode }) {
  return (
    <header className="s-top">
      {onBack ? <IconBtn icon="back" label={t("common.button.back")} testId="back-button" onClick={onBack} /> : null}
      <Text as="h1" className="s-top-title" textStyle={onBack ? "t5Medium" : "t8Bold"}>{title}</Text>
      <span className="s-top-right">{right}</span>
    </header>
  );
}

export const Pill = StatusPill;

export { TileBadge, type PayBadge } from "./rows";

/** 목록 줄 메타 — 의미 단위로 묶어 넘치면 덩어리째 다음 줄로 */
export { Meta } from "./rows";

/** 행 — 앞 타일(44) · 제목 · 보조 · 오른쪽(값/칩) · 끝 꺾쇠. 줄 전체가 누름 영역 (ListRow 하나) */
export function Row({ tile, title, meta, end, sub, aria, badge, onClick, testId }: { badge?: PayBadge; tile: string; title: ReactNode; meta?: ReactNode[] | ReactNode; end?: ReactNode; sub?: ReactNode; aria: string; onClick?: () => void; testId?: string }) {
  return <ListRow tile={tile} title={title} meta={meta} end={end} sub={sub} aria={aria} badge={badge} onClick={onClick ?? (() => undefined)} testId={testId} />;
}

/** 빈 화면 — 2톤 일러스트 한 물체 + 제목 + 이유 + 다음 행동 1개 */
export function Empty({ art, title, desc, cta }: { art: string; title: string; desc?: string; cta?: ReactNode }) {
  return (
    <section className="s-empty b-in" aria-live="polite">
      <img className="s-empty-art" src={g(art)} alt={""} />
      <Text as="p" textStyle="t8Bold" className="s-empty-h">{title}</Text>
      {desc ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text> : null}
      {cta}
    </section>
  );
}

/** 오류 — 일러스트 + 이유 + 다음 행동 하나 */
export function ErrorView({ title, desc, retry }: { title: string; desc: string; retry: string }) {
  return <Empty art="state-error" title={title} desc={desc} cta={<PrimaryBtn className="s-empty-cta" testId="retry" onClick={reload}>{retry}</PrimaryBtn>} />;
}

const bar = (w: string, h = "var(--seed-dimension-x5)") => <Skeleton radius="full" style={{ width: w, height: h }} />;
const W = (n: number) => `calc(var(--seed-dimension-x16) * ${n})`;

/** 로딩 — 실제 줄 간격 그대로의 알약 막대 + 읽히는 이유 한 줄 (정본 kit.tsx SkelList) */
export function SkelList({ title, rows = 4, head }: { title: string; rows?: number; head?: ReactNode }) {
  return (
    <>
      {head}
      <section className="s-sec k-skel" aria-label={title}>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="k-skel-note">{title}</Text>
        {Array.from({ length: rows }).map((_, i) => (
          <div className="k-skel-row" key={i}>
            <Skeleton radius="8" style={{ borderRadius: "var(--seed-radius-r4)", width: "calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))", height: "calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))", flex: "none" }} />
            <span className="k-skel-text">{bar(W(i % 2 ? 1.6 : 2.1))}{bar(W(i % 2 ? 2.4 : 1.9), "var(--seed-dimension-x4)")}</span>
          </div>
        ))}
      </section>
    </>
  );
}

/** 큰 금액 로딩 머리 */
export function SkelLead({ lines = 3 }: { lines?: number }) {
  return (
    <section className="s-lead-blk k-skel" aria-hidden="true">
      {bar(W(1.4))}
      {bar(W(3), "var(--seed-dimension-x12)")}
      {lines > 2 ? bar(W(2.4)) : null}
    </section>
  );
}

/** 승인 전 — 잠긴 일러스트 + 확인 3단계 + 심사 이어서 하기 */
export function PendingReview({ base, doneCount, steps, onContinue }: { base: string; doneCount: number; steps: string[]; onContinue: () => void }) {
  return (
    <section className="k-pend b-in">
      <img className="s-empty-art" src={g("state-locked")} alt={""} />
      <Text as="p" textStyle="t8Bold" className="s-empty-h">{t(`${base}.title`)}</Text>
      <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{t(`${base}.description`)}</Text>
      <div className="k-pend-card" data-testid="review-progress">
        <Text as="p" textStyle="t7Bold" className="k-pend-head" data-testid="review-banner">{t(`${base}.review-banner`)}</Text>
        <ReviewSteps current={doneCount} steps={steps.map((id) => ({ id, label: t(`${base}.review-progress.${id}`) }))} />
      </div>
      <PrimaryBtn className="s-empty-cta" testId="continue-review" onClick={onContinue}>{t(`${base}.continue-review`)}</PrimaryBtn>
    </section>
  );
}

/** 라디오 행 — 시트 안 선택 (SEED Radio · RadioList 안에서 쓴다) */
export function Opt({ value, title, meta, testId }: { value: string; title: string; meta?: string; testId?: string }) {
  return <RadioRow value={value} title={title} meta={meta} testId={testId} />;
}

/** 섹션 제목 줄 + 오른쪽 건수 (정본 parts.tsx SectionBand) */
export const CountBand = ({ children, count }: { children: ReactNode; count?: string }) => (
  <div className="s-band">
    <Text as="h2" textStyle="t7Bold">{children}</Text>
    {count ? <Text as="span" className="num" textStyle="t5Medium" color="fg.neutralMuted">{count}</Text> : null}
  </div>
);
