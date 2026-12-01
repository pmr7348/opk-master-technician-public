import { useEffect, useLayoutEffect, useState } from "react";
import type { ScreenResponse } from "../mocks/data";
import { hasState } from "../lib/spec";
import { MOCK_ON } from "../mocks/enabled.ts";
import { Home } from "../screens/home";
import { OfferPreview } from "../screens/offer-preview";
import { JobDetail } from "../screens/job-detail";
import { Schedule } from "../screens/schedule";
import { JobList } from "../screens/job-list";
import { Settlement } from "../screens/settlement";
import { SettlementDetail } from "../screens/settlement-detail";
import { MeasureFlow } from "../screens/measure-flow";
import { InstallFlow } from "../screens/install-flow";
import { OpkCamera } from "../screens/opk-camera";
import { Login } from "../screens/login";
import { Onboarding } from "../screens/onboarding";
import { SignupReview } from "../screens/signup-review";
import { PermissionGuide } from "../screens/permission-guide";
import { AppGate } from "../screens/app-gate";
import { Notifications } from "../screens/notifications";
import { Training } from "../screens/training";
import { IssueReport } from "../screens/issue-report";
import { MyPage } from "../screens/my-page";
import { ActivitySettings } from "../screens/activity-settings";
import { LegalDoc } from "../screens/legal-doc";
import { Notices } from "../screens/notices";
import { Support } from "../screens/support";
import { Chat } from "../screens/chat";
import { RecordView } from "../screens/record-view";
import { AppSettings } from "../screens/app-settings";
import { Withdraw } from "../screens/withdraw";

// 새 컴포넌트로 조립을 마친 화면×상태 (나머지는 범용 엔진이 임시로 그린다)
const built = new Set(["notifications", "training", "issue-report", "my-page", "activity-settings", "schedule", "job-list", "settlement", "settlement-detail", "home", "offer-preview", "job-detail", "install-flow", "opk-camera", "measure-flow", "login", "onboarding", "signup-review", "permission-guide", "app-gate", "legal-doc", "notices", "support", "chat", "record-view", "app-settings", "withdraw"]);

type Loaded = { kind: "loading" } | { kind: "error"; at: string } | { kind: "ok"; data: ScreenResponse; at: string };

const blank: ScreenResponse = { view: "", vars: {}, values: {}, seconds: 0, photoDone: 0, slots: [], data: {} };

/** 화면 하나 — msw 응답(없으면 로딩 · 오류면 error)만 보고 상태를 그린다 */
export function ScreenPage({ screen, state }: { screen: string; state: string }) {
  const [res, setRes] = useState<Loaded>({ kind: "loading" });
  const [local, setLocal] = useState<string | null>(null);
  const [last, setLast] = useState(blank);

  const [tick, setTick] = useState(0);
  useEffect(() => {
    const on = () => { setRes({ kind: "loading" }); setTick((n) => n + 1); };
    window.addEventListener("opk:reload", on);
    return () => window.removeEventListener("opk:reload", on);
  }, []);

  const at = `${screen}|${state}`;
  useEffect(() => {
    let alive = true;
    // 같은 화면 안 단계 이동은 이전 화면을 둔 채 새 응답을 받는다(불러오는 중 깜빡임 없음)
    setRes((prev) => (prev.kind === "ok" && prev.at.split("|")[0] === screen ? prev : { kind: "loading" }));
    setLocal(null);
    const t0 = Date.now();
    (async () => {
      if (MOCK_ON) {
        const m = await import("../mocks/browser.ts");
        m.applyScenario(screen, state);
      }
      try {
        const r = await fetch(`/api/screens/${screen}`);
        if (tick > 0) await new Promise((ok) => setTimeout(ok, Math.max(0, 700 - (Date.now() - t0))));
        if (!alive) return;
        if (!r.ok) { setRes({ kind: "error", at }); return; }
        const data = (await r.json()) as ScreenResponse;
        setLast(data);
        setRes({ kind: "ok", data, at });
      } catch {
        if (alive) setRes({ kind: "error", at });
      }
    })();
    return () => { alive = false; };
  }, [screen, state, tick]);

  // 다른 화면의 응답이 남아 있으면(앱 안 이동 직후) 새 응답이 올 때까지 불러오는 중으로 본다
  const cur: Loaded = res.kind !== "loading" && res.at !== at && res.at.split("|")[0] !== screen ? { kind: "loading" } : res;
  const data = cur.kind === "ok" ? cur.data : last;
  const view = cur.kind === "loading" ? "loading" : cur.kind === "error" ? "error" : (local ?? cur.data.view);
  const shown = hasState(screen, view) ? view : "default";
  // 상태 id 를 html 에 달아 둔다 — 실패 · 완료 연출이 상태 이름으로 고른다 (motion.css)
  useLayoutEffect(() => {
    document.documentElement.dataset.screen = screen;
    document.documentElement.dataset.view = shown;
  }, [screen, shown]);
  if (built.has(screen)) {
    const key = `${screen}.${shown}`;
    // 4묶음 — 불러오기 · 오류 상태가 없는 화면은 응답이 올 때까지 비워 둔다
    if (cur.kind !== "ok" && ["onboarding", "permission-guide", "app-gate"].includes(screen)) return null;
    if (screen === "login") return <Login key={key} view={shown} data={data} onView={setLocal} />;
    // 5묶음
    if (screen === "notifications") return <Notifications key={key} view={shown} data={data} />;
    if (screen === "training") return <Training key={key} view={shown} data={data} onView={setLocal} />;
    if (screen === "issue-report") return <IssueReport key={key} view={shown} data={data} onView={setLocal} />;
    if (screen === "my-page") return <MyPage key={key} view={shown} data={data} />;
    if (screen === "activity-settings") return <ActivitySettings key={key} view={shown} data={data} onView={setLocal} />;
    if (screen === "onboarding") return <Onboarding key={key} view={shown} data={data} onView={setLocal} />;
    if (screen === "signup-review") return <SignupReview key={key} view={shown} data={data} onView={setLocal} />;
    if (screen === "permission-guide") return <PermissionGuide key={key} view={shown} data={data} />;
    if (screen === "app-gate") return <AppGate key={key} view={shown} data={data} />;
    if (screen === "legal-doc") return <LegalDoc key={key} view={shown} data={data} />;
    if (screen === "notices") return <Notices key={key} view={shown} data={data} onView={setLocal} />;
    if (screen === "support") return <Support key={key} view={shown} data={data} onView={setLocal} />;
    if (screen === "chat") return <Chat key={key} view={shown} data={data} />;
    if (screen === "record-view") return <RecordView key={key} view={shown} data={data} />;
    if (screen === "app-settings") return <AppSettings key={key} view={shown} data={data} />;
    if (screen === "withdraw") return <Withdraw key={key} view={shown} data={data} onView={setLocal} />;
    if (screen === "schedule") return <Schedule key={key} view={shown} data={data} />;
    if (screen === "job-list") return <JobList key={key} view={shown} data={data} />;
    if (screen === "settlement") return <Settlement key={key} view={shown} data={data} />;
    if (screen === "settlement-detail") return <SettlementDetail key={key} view={shown} data={data} />;
    if (screen === "home") return <Home key={key} view={shown} data={data} />;
    if (screen === "offer-preview") return <OfferPreview key={key} view={shown} data={data} onView={setLocal} />;
    if (screen === "measure-flow") return <MeasureFlow key={key} view={shown} data={data} />;
    if (screen === "install-flow") return <InstallFlow key={key} view={shown} data={data} />;
    if (screen === "opk-camera") return <OpkCamera key={key} view={shown} data={data} />;
    return <JobDetail key={key} view={shown} data={data} />;
  }
  return null;
}
