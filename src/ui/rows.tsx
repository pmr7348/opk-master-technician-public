// 목록 줄 한 곳 — 앞 타일 · 제목 · 보조 · 오른쪽 값 · 끝 꺾쇠. (QA 2단계 fq-seed-15: 흩어진 Row ×3 · SetRow ×3 · InfoRow ×2 · PickRow ×2 를 하나로)
// 누를 수 있는 줄은 줄 전체가 버튼(DR-48), 읽기 줄은 div. 글자는 SEED Text, 앞 타일 · 배지는 그림(Custom) + SEED Badge.
import type { ReactNode } from "react";
import { Text } from "@seed-design/react";
import { OpkIcon } from "../components/custom/OpkIcon";
import { g } from "./parts";

export type PayBadge = "now" | "done" | "alert";

/** 타일 모서리 정산 배지 — DR-47: 지급 예정 = 무채색 시계 · 지급 완료 = 그린 체크 · 보류 = 노랑 ▲ */
export function TileBadge({ kind }: { kind: PayBadge }) {
  if (kind === "now") return <img className="s-tile-badge" src={g("badge-pending")} alt={""} />;
  if (kind === "alert") {
    return (
      <span className="s-tile-badge s-badge-warn" aria-hidden="true">
        <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="currentColor" /><path d="M10 5.4l4.4 7.9H5.6z" className="s-badge-warn-tri" /></svg>
      </span>
    );
  }
  return <img className="s-tile-badge" src={g("badge-done")} alt={""} />;
}

/** 목록 줄 메타 — 의미 단위로 묶어 넘치면 덩어리째 다음 줄로 (DR-59) */
export function Meta({ parts }: { parts: ReactNode[] }) {
  return <>{parts.map((x, i) => <span key={i} className="s-meta-g">{x}</span>)}</>;
}

type Props = {
  /** 타일 그림 이름(2d-v2 · 'tile-…' 포함) 또는 경로 */
  tile?: string;
  badge?: PayBadge;
  title: ReactNode;
  meta?: ReactNode[] | ReactNode;
  end?: ReactNode;
  sub?: ReactNode;
  aria?: string;
  onClick?: () => void;
  testId?: string;
  /** 누를 수 있는 줄의 끝 꺾쇠 (기본: 누를 수 있으면 true) */
  chev?: boolean;
  /** 앞 주의 표시(홈 '해야 할 일') */
  warn?: boolean;
  /** 값 줄 — 위 회색 이름 · 아래 굵은 현재 값 (DR-48) */
  set?: { muted?: boolean; soft?: boolean };
};

const src = (tile: string) => (tile.includes("/") ? tile : g(tile));

export function ListRow({ tile, badge, title, meta, end, sub, aria, onClick, testId, chev, warn, set }: Props) {
  const showChev = chev ?? !!onClick;
  const titleEl = set
    ? <Text as="span" textStyle={set.muted ? "t6Regular" : "t6Bold"} color={set.muted ? "fg.neutralMuted" : "fg.neutral"} className="s-row-title num">{title}</Text>
    : (
      <Text as="span" textStyle="t6Bold" color="fg.neutral" className="s-row-title">
        {warn ? <OpkIcon name="alert" size={16} className="h-warn-ico" /> : null}{title}
      </Text>
    );
  const metaEl = meta ? (
    <Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className={`s-row-meta${Array.isArray(meta) ? " s-meta" : ""}`}>{Array.isArray(meta) ? <Meta parts={meta} /> : meta}</Text>
  ) : null;
  const inner = (
    <>
      {tile ? <span className="s-tile-wrap"><img className="s-tile" src={src(tile)} alt={""} />{badge ? <TileBadge kind={badge} /> : null}</span> : null}
      <span className="s-row-text">
        {set ? <>{metaEl}{titleEl}</> : <>{titleEl}{metaEl}</>}
        {sub}
      </span>
      {end ? <span className="s-row-end">{end}</span> : null}
      {showChev ? <OpkIcon className="b-row-chev s-chev" name="chevron-right" /> : null}
    </>
  );
  return (
    <li className={warn ? "s-li h-warn" : "s-li"}>
      {onClick ? (
        <button type="button" className={`s-row press${set ? " k-set" : ""}${set?.soft ? " is-soft" : ""}`} aria-label={aria} aria-disabled={set?.soft || undefined} onClick={onClick} data-testid={testId}>{inner}</button>
      ) : (
        <div className="s-row s3-info" data-testid={testId}>{inner}</div>
      )}
    </li>
  );
}
