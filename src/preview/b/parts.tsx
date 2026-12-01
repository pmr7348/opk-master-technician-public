// 시안용 임시 문구 — 화면 디자인 단계 공용 부품 (B′ 언어 · b.css 와 함께). 모든 값은 SEED 토큰.
import type { ReactNode, SVGProps } from "react";
import { Text } from "@seed-design/react";
import { IconBack, IconChevronRight } from "../shared/icons";

export const g = (n: string) => `/assets/2d-v2/${n}.svg`;
export const stateParam = (fallback: string) => new URLSearchParams(window.location.search).get("state") ?? fallback;

const ic = (p: SVGProps<SVGSVGElement>) => ({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, ...p });
const TabHome = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><path d="M4 11l8-6.5 8 6.5V19a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z" /></svg>;
const TabCal = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><rect x="4" y="5.5" width="16" height="14.5" rx="3" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></svg>;
const TabJob = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><rect x="5" y="4" width="14" height="17" rx="3" /><path d="M9 9h6M9 13h6M9 17h3" /></svg>;
const TabPay = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><rect x="3.5" y="6" width="17" height="12.5" rx="3" /><circle cx="12" cy="12.25" r="2.6" /></svg>;
const TabMy = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></svg>;
export const IconFilter = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><path d="M4 7h16M7 12h10M10 17h4" /></svg>;
export const IconInfo = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8v.01" /></svg>;
export const IconChevDown = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><path d="M6 9l6 6 6-6" /></svg>;

/** 하단 탭 바 — 5칸 · 칸 높이 56 · 선택 = 그래파이트 아이콘 + 굵은 글자 (주황은 누를 곳 한 군데 규칙 때문에 쓰지 않는다) */
export function TabBar({ on }: { on: "home" | "schedule" | "job-list" | "settlement" | "my" }) {
  const items = [["home", "홈", TabHome], ["schedule", "일정", TabCal], ["job-list", "작업", TabJob], ["settlement", "정산", TabPay], ["my", "마이", TabMy]] as const;
  return (
    <nav className="s-tabbar" aria-label="주 메뉴">
      {items.map(([id, label, I]) => (
        <button key={id} type="button" className={`s-tab press${id === on ? " is-on" : ""}`} aria-current={id === on ? "page" : undefined}>
          <I className="s-tab-ico" /><span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

/** 상단 줄 — 뒤로(상세만) 또는 왼쪽 큰 제목 + 오른쪽 행동 */
export function TopBar({ title, back, right }: { title?: string; back?: boolean; right?: ReactNode }) {
  return (
    <header className="s-top">
      {back ? <button type="button" className="b-iconbtn press" aria-label="뒤로"><IconBack /></button> : null}
      {title ? <Text as="h1" className="s-top-title" textStyle={back ? "t5Medium" : "t8Bold"}>{title}</Text> : null}
      <span className="s-top-right">{right}</span>
    </header>
  );
}

/** 상태 배지 — 연한 면 + 진한 글자(+ 필요하면 ▲). 의미를 글자로도 말한다 */
export function Pill({ tone, children, warn }: { tone: "brand" | "neutral" | "positive" | "warning"; children: ReactNode; warn?: boolean }) {
  return (
    <span className={`s-pill is-${tone}`}>
      {warn ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3z" fill="currentColor" /></svg> : null}
      {children}
    </span>
  );
}

/** 타일 모서리 정산 배지 — DR-47: 지급 예정 = 무채색 시계 · 지급 완료 = 그린 체크 · 보류 = 노랑 ▲ (흰 테두리 원) */
export type PayBadge = "now" | "done" | "alert";
export function TileBadge({ kind }: { kind: PayBadge }) {
  /* 지급 예정 = badge-pending(무채색 시계, public/assets/2d-v2) */
  if (kind === "now") return <img className="s-tile-badge" src={g("badge-pending")} alt="" />;
  /* 보류 = 주의(노랑) 원 + ▲ — 같은 화면 요약 칩 · 줄 메타 · 상세 칩과 같은 주의 표시 (pv-54) */
  if (kind === "alert") {
    return (
      <span className="s-tile-badge s-badge-warn" aria-hidden="true">
        <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="currentColor" /><path d="M10 5.4l4.4 7.9H5.6z" className="s-badge-warn-tri" /></svg>
      </span>
    );
  }
  return <img className="s-tile-badge" src={g("badge-done")} alt="" />;
}

/** 목록 줄 메타 — 의미 단위(날짜 · 문 종류)로 묶어 넘치면 덩어리째 다음 줄로. 가운뎃점은 같은 줄일 때만 보인다 (DR-59) */
export function Meta({ parts }: { parts: ReactNode[] }) {
  return (
    <>
      {parts.map((x, i) => <span key={i} className="s-meta-g">{x}</span>)}
    </>
  );
}

export function PayPill({ status }: { status: "scheduled" | "paid" | "hold" }) {
  return status === "paid" ? <Pill tone="positive">지급 완료</Pill> : status === "hold" ? <Pill tone="warning" warn>보류</Pill> : <Pill tone="neutral">지급 예정</Pill>;
}

/** 행 — 앞 타일(44) · 제목 · 보조 · 오른쪽(값/칩) · 끝 꺾쇠(DR-48: 누를 수 있는 행은 항상 ›). 줄 전체가 누름 영역 */
export function Row({ tile, title, meta, end, sub, aria, badge, chev = true, go }: { go?: string; badge?: PayBadge; chev?: boolean; tile: string; title: ReactNode; meta?: ReactNode; end?: ReactNode; sub?: ReactNode; aria: string }) {
  return (
    <li className="s-li">
      <button type="button" className="s-row press" aria-label={aria} onClick={go ? () => { window.location.search = go; } : undefined}>
        <span className="s-tile-wrap"><img className="s-tile" src={tile.includes("/") ? tile : g(tile)} alt="" />{badge ? <TileBadge kind={badge} /> : null}</span>
        <span className="s-row-text">
          <Text as="span" textStyle="t6Bold" color="fg.neutral" className="s-row-title">{title}</Text>
          {meta ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className={`s-row-meta${Array.isArray(meta) ? " s-meta" : ""}`}>{Array.isArray(meta) ? <Meta parts={meta} /> : meta}</Text> : null}
          {sub}
        </span>
        {end ? <span className="s-row-end">{end}</span> : null}
        {chev ? <IconChevronRight className="b-row-chev s-chev" /> : null}
      </button>
    </li>
  );
}

/** 빈 화면 — 2톤 일러스트 한 물체 + 제목 + 이유 + 다음 행동 1개 */
export function Empty({ art, title, desc, cta }: { art: string; title: string; desc: string; cta?: ReactNode }) {
  return (
    <section className="s-empty b-in" aria-live="polite">
      <img className="s-empty-art" src={art.includes("/") ? art : g(art)} alt="" />
      <Text as="p" textStyle="t8Bold" className="s-empty-h">{title}</Text>
      <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text>
      {cta}
    </section>
  );
}

export const SectionBand = ({ children, count }: { children: ReactNode; count?: number }) => (
  <div className="s-band">
    <Text as="h2" textStyle="t7Bold">{children}</Text>
    {count != null ? <Text as="span" className="num" textStyle="t5Medium" color="fg.neutralMuted">{count}건</Text> : null}
  </div>
);
