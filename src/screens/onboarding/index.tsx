import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { replace } from "../../lib/nav";
import { g } from "../../ui/parts";
import { PrimaryBtn, TextBtn } from "../../ui/btn";
import { StickyActionBar } from "../../components/custom/StickyActionBar";
import "../../ui/b4.css";

/** 온보딩 — 처음 여는 기기에서 보는 3장 (default · step-2 · step-3). 건너뛰기는 모든 장에 보인다. 정본 시안 NewB Onboarding 을 그대로 옮김 */
export function Onboarding({ view, data, onView }: { view: string; data: ScreenResponse; onView?: (v: string) => void }) {
  setVars(data.vars);
  const arts = (data.data as unknown as { arts: string[] }).arts;
  const idx = view === "step-2" ? 1 : view === "step-3" ? 2 : 0;
  const T = (k: string) => t(`screens.onboarding.${view}.${k}`);
  const last = idx === 2;
  const finish = () => { try { localStorage.setItem("opk:onboarded", "1"); } catch { /* 없음 */ } replace("login", "default"); };
  return (
    <div className="b-screen n-onb">
      <header className="s-top n-onb-top">
        <span className="s-top-right"><TextBtn testId="skip-button" onClick={finish}>{T("skip")}</TextBtn></span>
      </header>
      <main className="b-scroll n-onb-main">
        <div className="n-onb-art"><img src={g(arts[idx])} alt={T("illustration.alt")} /></div>
        <div className="n-onb-text n-slide">
          <Text as="h1" textStyle="t10Bold" className="b-lead-h">{T("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{T("description")}</Text>
        </div>
        <div className="n-dots" role="img" aria-label={T("page-indicator.aria")}>{[0, 1, 2].map((i) => <i key={i} className={i === idx ? "on" : ""} />)}</div>
      </main>
      <StickyActionBar>
        <PrimaryBtn testId={last ? "go-login" : "next-onboarding"} onClick={() => (last ? finish() : onView?.(idx === 0 ? "step-2" : "step-3"))}>{last ? T("go-login") : T("next-onboarding")}</PrimaryBtn>
      </StickyActionBar>
    </div>
  );
}
