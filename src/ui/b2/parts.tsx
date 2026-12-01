// 시안용 임시 문구 — 화면 디자인 단계 공용 부품 (B′ 언어 · b.css 와 함께). 모든 값은 SEED 토큰.
import type { ReactNode } from "react";
import { Text } from "@seed-design/react";
import { cm } from "./ct";
import { BottomTabBar } from "../../components/custom/BottomTabBar";
import { go, goBack } from "../../lib/nav";
import { StatusPill } from "../../components/custom/StatusPill";
import { IconBtn } from "../seed";
import { ListRow, type PayBadge } from "../rows";

export const g = (n: string) => `/assets/2d-v2/${n}.svg`;
let curState = "";
export const setStateParam = (s: string) => { curState = s; };
export const stateParam = (fallback: string) => curState || fallback;


/** 하단 탭 바 — 5칸 · 칸 높이 56 · 선택 = 그래파이트 아이콘 + 굵은 글자 (주황은 누를 곳 한 군데 규칙 때문에 쓰지 않는다) */
export function TabBar({ on }: { on: string }) {
  return <BottomTabBar current={on === "my" ? "my-page" : on} onGo={go} />;
}

/** 상단 줄 — 뒤로(상세만) 또는 왼쪽 큰 제목 + 오른쪽 행동 */
export function TopBar({ title, back, right, onBack }: { title?: string; back?: boolean; right?: ReactNode; onBack?: () => void }) {
  return (
    <header className="s-top">
      {back ? <IconBtn icon="back" label={cm("button.back")} testId="back-button" onClick={onBack ?? (() => goBack())} /> : null}
      {title ? <Text as="h1" className="s-top-title" textStyle={back ? "t5Medium" : "t8Bold"}>{title}</Text> : null}
      <span className="s-top-right">{right}</span>
    </header>
  );
}

export const Pill = StatusPill;

export { TileBadge, Meta, type PayBadge } from "../rows";

/** 행 — ListRow 하나(앞 타일 · 제목 · 보조 · 오른쪽 값 · 끝 꺾쇠) */
export function Row({ tile, title, meta, end, sub, aria, badge, chev = true, go }: { go?: string; badge?: PayBadge; chev?: boolean; tile: string; title: ReactNode; meta?: ReactNode; end?: ReactNode; sub?: ReactNode; aria: string }) {
  return <ListRow tile={tile} title={title} meta={meta} end={end} sub={sub} aria={aria} badge={badge} chev={chev} onClick={() => { if (go) window.location.search = go; }} />;
}

/** 빈 화면 — 2톤 일러스트 한 물체 + 제목 + 이유 + 다음 행동 1개 */
export function Empty({ art, title, desc, cta }: { art: string; title: string; desc: string; cta?: ReactNode }) {
  return (
    <section className="s-empty b-in" aria-live="polite">
      <img className="s-empty-art" src={art.includes("/") ? art : g(art)} alt={""} />
      <Text as="p" textStyle="t8Bold" className="s-empty-h">{title}</Text>
      <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text>
      {cta}
    </section>
  );
}

export const SectionBand = ({ children }: { children: ReactNode }) => (
  <div className="s-band">
    <Text as="h2" textStyle="t7Bold">{children}</Text>
  </div>
);
