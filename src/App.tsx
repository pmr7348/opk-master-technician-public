import { hasScreen } from "./lib/spec";
import { useRoute } from "./lib/nav";
import { ScreenPage } from "./engine/ScreenPage";
import { Gallery } from "./screens/gallery";
import { AppToast } from "./ui/AppToast";

// 경로 /{screen-id}?state={state-id} — 상태가 없으면 default
export default function App() {
  const { screen, state } = useRoute();
  if (location.pathname === "/") return <Gallery />;
  return <><ScreenPage screen={hasScreen(screen) ? screen : "login"} state={state} /><AppToast /></>;
}
