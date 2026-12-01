import { useRef, useState, type ReactNode } from "react";
import { Text } from "@seed-design/react";
import { CollapsingHeader } from "../components/custom/CollapsingHeader";
import { StickyActionBar } from "../components/custom/StickyActionBar";
import { BottomTabBar } from "../components/custom/BottomTabBar";
import { t } from "../lib/content";
import { go } from "../lib/nav";
import { useBarSnap } from "./useBarSnap";
import { useBarRaised } from "./useBarRaised";
import { Dot, IconBtn } from "./seed";

type Props = {
  title?: string;
  summary?: [string, string?];
  onBack?: () => void;
  left?: ReactNode;
  right?: ReactNode;
  /** 탭 화면의 큰 제목 줄 등 — 주면 기본 상단 줄 대신 쓴다 */
  top?: ReactNode;
  banner?: ReactNode;
  tab?: string;
  bar?: ReactNode;
  barMeta?: string;
  overlay?: ReactNode;
  snapMax?: number;
  busy?: boolean;
  label?: string;
  children: ReactNode;
};

/** 화면 틀 — 상단 56(뒤로 · 제목 18 굵게 · 오른쪽) · (배너) · 스크롤 본문 · 하단 고정 영역 · 탭 바. 본문이 스크롤되면 하단 경계가 생긴다 */
export function Shell({ title, summary, onBack, left, right, top, banner, tab, bar, barMeta, overlay, snapMax, busy, label, children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const scRef = useRef<HTMLElement>(null);
  useBarSnap(scRef, !!(bar || tab), children, snapMax ?? 200);
  useBarRaised(scRef, !!bar);
  const back = onBack ? (
    <IconBtn icon="back" label={t("common.button.back")} testId="back-button" onClick={onBack} />
  ) : null;
  return (
    <div className="b-screen" aria-busy={busy || undefined}>
      {top ?? (summary ? (
        <CollapsingHeader title={title ?? ""} summary={summary} collapsed={collapsed} back={back} right={right} />
      ) : (
        <header className="b-top">
          {back}
          {left}
          <div className="b-top-center">{title ? <Text className="b-top-title is-on" as="h1" textStyle="t5Medium">{title}</Text> : null}</div>
          {right}
        </header>
      ))}
      {banner}
      <main className="b-scroll" ref={scRef} aria-label={label} onScroll={(e) => { setCollapsed(e.currentTarget.scrollTop > 150); }}>
        {children}
        <div className="b-scroll-end" />
      </main>
      {bar ? <StickyActionBar meta={barMeta}>{bar}</StickyActionBar> : null}
      {!bar && tab ? <BottomTabBar current={tab} onGo={go} /> : null}
      {overlay}
    </div>
  );
}

/** 알림 종 버튼 (홈 · 일정 · 작업 · 정산 · 마이 상단) */
export function Bell() {
  return (
    <IconBtn icon="bell" label={t("common.label.notifications")} testId="notification-bell" className="h-bell" onClick={() => go("notifications")} extra={<Dot />} />
  );
}

/** 문장형 큰 제목 + 설명 (정본 시안 OfferB b-lead) */
export function Lead({ title, kicker, desc, extra, children, aria, done }: { aria?: string; title?: string; kicker?: string; desc?: string; extra?: string; children?: ReactNode; done?: boolean }) {
  return (
    <section className={`b-lead b-in${done ? " t-done-hero" : ""}`} aria-live="polite">
      {children}
      {title ? <Text as="h1" className="b-lead-h" textStyle="t9Bold" aria-label={aria}>{kicker ? <span className="l2">{kicker}</span> : null}{title}</Text> : null}
      {desc ? <Text as="p" className="num" textStyle="t5Regular" color="fg.neutralMuted" style={{ margin: 0 }}>{desc}</Text> : null}
      {extra ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" style={{ margin: 0 }}>{extra}</Text> : null}
    </section>
  );
}
