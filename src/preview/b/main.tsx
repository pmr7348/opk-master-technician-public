// 시안용 임시 문구 — B′안 · 토스 스타일 (Plain Talk)
import { createRoot } from "react-dom/client";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@seed-design/css/all.css";
import "../shared/brand.css";
import "./b.css";
import "./screens.css";
import "./s2.css";
import { useScreenParam } from "../shared/hooks";

// 첫 프레임이 늦으면 진입 모션을 건너뛴다 (brand.css .no-entrance)
requestAnimationFrame((t) => { if (t > 400 && !new URLSearchParams(location.search).has("motion")) document.documentElement.classList.add("no-entrance"); });
import { OfferB } from "./OfferB";
import { MeasureB } from "./MeasureB";
import { ScheduleB } from "./ScheduleB";
import { JobListB } from "./JobListB";
import { SettlementB } from "./SettlementB";
import { SettlementDetailB } from "./SettlementDetailB";
import { NotificationsB } from "./NotificationsB";
import { TrainingB } from "./TrainingB";
import { IssueReportB } from "./IssueReportB";
import { MyPageB } from "./MyPageB";
import { ActivitySettingsB } from "./ActivitySettingsB";
import "./s3.css";
import { LoginB } from "./LoginB";
import { SignupB } from "./SignupB";
import { CameraB } from "./CameraB";
import { InstallB } from "./InstallB";
import { NEW_SCREENS, NewScreen, Stopped } from "./NewB";

function App() {
  const screen = useScreenParam("offer-preview");
  const state = new URLSearchParams(location.search).get("state") ?? "";
  if (NEW_SCREENS.includes(screen)) return <NewScreen screen={screen} />;
  if (screen === "measure-flow" && state === "measure-stopped") return <Stopped screen="measure-flow" st={state} />;
  if (screen === "install-flow" && state === "install-stopped") return <Stopped screen="install-flow" st={state} />;
  if (screen === "measure-flow") return <MeasureB />;
  if (screen === "schedule") return <ScheduleB />;
  if (screen === "job-list") return <JobListB />;
  if (screen === "settlement") return <SettlementB />;
  if (screen === "settlement-detail") return <SettlementDetailB />;
  if (screen === "notifications") return <NotificationsB />;
  if (screen === "training") return <TrainingB />;
  if (screen === "issue-report") return <IssueReportB />;
  if (screen === "my-page") return <MyPageB />;
  if (screen === "activity-settings") return <ActivitySettingsB />;
  if (screen === "login") return <LoginB />;
  if (screen === "signup-review") return <SignupB />;
  if (screen === "opk-camera") return <CameraB />;
  if (screen === "install-flow") return <InstallB />;
  return <OfferB />;
}

createRoot(document.getElementById("root")!).render(<App />);
