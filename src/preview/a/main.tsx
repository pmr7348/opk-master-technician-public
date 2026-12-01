// 시안용 임시 문구 — A안 · 현장 장부 (Ledger)
import { createRoot } from "react-dom/client";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@seed-design/css/all.css";
import "../shared/brand.css";
import "./a.css";
import { useScreenParam } from "../shared/hooks";

// 첫 프레임이 늦으면 진입 모션을 건너뛴다 (brand.css .no-entrance)
requestAnimationFrame((t) => { if (t > 400) document.documentElement.classList.add("no-entrance"); });
import { OfferA } from "./OfferA";
import { MeasureA } from "./MeasureA";

function App() {
  const screen = useScreenParam("offer-preview");
  return screen === "measure-flow" ? <MeasureA /> : <OfferA />;
}

createRoot(document.getElementById("root")!).render(<App />);
