import type { ReactNode } from "react";
import { Text } from "@seed-design/react";
import { StatusPill } from "../components/custom/StatusPill";
import { RadioRow } from "./seed";
import { ListRow } from "./rows";

/** 2D 그래픽 경로 (public/assets/2d-v2) */
export const g = (name: string) => `/assets/2d-v2/${name}.svg`;

/** 아이콘 타일 — 원형 그릇 + 같은 계열 2톤 글리프 (TDS Fill 문법 · 2d-v2) */
export const tile = (name: string) => <img className="b-tile-ico" src={g(`tile-${name}`)} alt={""} />;

/** 섹션 — 제목 + (오른쪽 힌트) + 내용 (정본 시안 OfferB) */
export function Section({ title, hint, children, label, tight, className }: { title: string; hint?: string; children: ReactNode; label?: string; tight?: boolean; className?: string }) {
  return (
    <section className={`b-sec b-in${tight ? " b-tight" : ""}${className ? ` ${className}` : ""}`} aria-label={label ?? title}>
      {hint ? (
        <div className="b-sec-head">
          <Text as="h2" className="b-sec-title" textStyle="t7Bold">{title}</Text>
          <Text textStyle="t5Regular" color="fg.neutralMuted">{hint}</Text>
        </div>
      ) : <Text as="h2" className="b-sec-title" textStyle="t7Bold">{title}</Text>}
      {children}
    </section>
  );
}

/** 값 행 — 앞 아이콘 타일 + 라벨(왼, 회색) + 값(오른, 굵게). 행 56 이상. 긴 값은 라벨 위 · 값 아래 */
export function TileRow({ icon, label, value, testId }: { icon: string; label: string; value: string; testId?: string }) {
  // 한 화면 안에서 같은 패턴 하나 — 라벨 14 위 · 값 16 굵게 아래, 둘 다 글자 시작선 x 76 (fq-ui-18)
  return (
    <div className="b-vrow" data-testid={testId}>
      {tile(icon)}
      <span className="b-vrow-text">
        <Text textStyle="t5Regular" color="fg.neutralMuted">{label}</Text>
        <Text className="num" textStyle="t5Bold">{value}</Text>
      </span>
    </div>
  );
}

export type Slot = { id: string; day: string; weekday: string; time: string; clash: boolean };

/** 날짜 행 — 본문과 시트가 같이 쓴다(RadioList 안에서). SEED 라디오 줄 · 겹침 칩은 SEED Badge · 이유는 고른 줄 안에서 펼쳐진다 */
export function DayRow({ slot, locked, badge, reason }: { slot: Slot; locked?: boolean; badge?: string; reason?: string }) {
  const dayText = [slot.day, slot.weekday].join(String.fromCharCode(32));
  return (
    <RadioRow value={slot.id} slot={slot.id} testId={locked ? undefined : `slot-${slot.id}`} title={dayText} meta={slot.time} textStyle="t5Bold" locked={locked}
      trailing={slot.clash && badge ? <StatusPill tone="warning">{badge}</StatusPill> : undefined} reason={slot.clash && reason ? reason : undefined} />
  );
}

export const Band = () => <div className="b-band" aria-hidden="true" />;

/** 목록 행 — ListRow 하나(앞 타일 · 제목 · 보조 · 오른쪽 값 · 끝 꺾쇠) */
export function Row({ icon, title, meta, end, sub, aria, onClick, testId, warn }: { icon: string; title: ReactNode; meta?: ReactNode; end?: ReactNode; sub?: ReactNode; aria: string; onClick?: () => void; testId?: string; warn?: boolean }) {
  return <ListRow tile={`tile-${icon}`} title={title} meta={meta} end={end} sub={sub} aria={aria} onClick={onClick ?? (() => undefined)} testId={testId} warn={warn} />;
}

/** 섹션 제목 줄 (탭 화면 · 목록) */
export const SectionBand = ({ children }: { children: ReactNode }) => (
  <div className="s-band"><Text as="h2" textStyle="t7Bold">{children}</Text></div>
);

/** 목록 안 '없음' 한 줄 */
export const None = ({ children }: { children: ReactNode }) => <Text as="p" className="b-none" textStyle="t5Regular" color="fg.neutralMuted">{children}</Text>;

export { StatusPill };
