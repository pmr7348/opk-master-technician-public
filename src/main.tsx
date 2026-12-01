import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@seed-design/css/all.css";
import "./styles/base.css";
import "./styles/app.css";
import "./styles/b.css";
import "./styles/screens.css";
import "./styles/s2.css";
import "./styles/new.css";
import "./styles/s3.css";
import "./styles/tune.css";
import "./styles/seed-fit.css";
import "./styles/motion.css";
import App from "./App.tsx";
import { MOCK_ON } from "./mocks/enabled.ts";
import "./styles/qa3.css"; // QA 3단계 마무리 정리 — 화면 안 부품 CSS(b3~b6.css)까지 불러온 뒤
import "./styles/r25.css"; // 라운드 25 · 시각 다듬기 — 맨 마지막
import "./styles/r28.css"; // 라운드 28 · 섹션 제목 간격 · 하단 고정 영역 리듬 — 맨 마지막

// 첫 프레임이 늦으면 진입 모션을 건너뛴다 (base.css .no-entrance)
// (페이지 시작부터 잰 시각이 아니라, 이 줄이 돈 시각 대비 첫 프레임이 얼마나 늦었는지로 본다 — 배포본은 번들을 받느라 시작 시각이 늘 400ms 를 넘어 모션이 통째로 꺼졌었다)
const t0 = performance.now();
requestAnimationFrame((ts) => { if (ts - t0 > 400 && !new URLSearchParams(location.search).has("motion")) document.documentElement.classList.add("no-entrance"); });

// msw 워커는 개발 · 캡처 · 팀 공유 배포(VITE_MOCK=off 가 아니면)에서 켠다
async function enableMocking() {
  if (!MOCK_ON) return;
  const { startMocking } = await import("./mocks/browser.ts");
  await startMocking();
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
