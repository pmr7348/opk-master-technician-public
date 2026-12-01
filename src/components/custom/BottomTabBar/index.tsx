import { useEffect, type SVGProps } from "react";
import { t } from "../../../lib/content";

const ic = (p: SVGProps<SVGSVGElement>) => ({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, ...p });
const TabHome = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><path d="M4 11l8-6.5 8 6.5V19a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z" /></svg>;
const TabCal = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><rect x="4" y="5.5" width="16" height="14.5" rx="3" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></svg>;
const TabJob = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><rect x="5" y="4" width="14" height="17" rx="3" /><path d="M9 9h6M9 13h6M9 17h3" /></svg>;
const TabPay = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><rect x="3.5" y="6" width="17" height="12.5" rx="3" /><circle cx="12" cy="12.25" r="2.6" /></svg>;
const TabMy = (p: SVGProps<SVGSVGElement>) => <svg {...ic(p)}><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></svg>;

const tabs = [
  { screen: "home", Icon: TabHome, label: "common.tab.home" },
  { screen: "schedule", Icon: TabCal, label: "common.tab.schedule" },
  { screen: "job-list", Icon: TabJob, label: "common.tab.jobs" },
  { screen: "settlement", Icon: TabPay, label: "common.tab.settlement" },
  { screen: "my-page", Icon: TabMy, label: "common.tab.my" },
] as const;

/** 아이콘 팝은 탭을 실제로 바꾼 순간 한 번 — 로딩 → 데이터 교체로 다시 마운트돼도 같은 탭이면 튀지 않는다 (fq-ui-04) */
let lastTab = "";

/** 하단 탭 5칸 — 정본 시안 parts.tsx TabBar. 칸 높이 56 · 선택 = 그래파이트 굵게 + 아이콘 선 2.4 (주황 아님) */
export function BottomTabBar({ current, onGo }: { current: string; onGo: (screen: string) => void; raised?: boolean }) {
  const pop = lastTab !== current;
  useEffect(() => { lastTab = current; }, [current]);
  return (
    <nav className="s-tabbar" data-testid="tab-bar">
      {tabs.map(({ screen, Icon, label }) => (
        <button key={screen} type="button" className={`s-tab press${screen === current ? (pop ? " is-on is-pop" : " is-on") : ""}`} aria-current={screen === current ? "page" : undefined} onClick={() => onGo(screen)}>
          <Icon className="s-tab-ico" /><span>{t(label)}</span>
        </button>
      ))}
    </nav>
  );
}
