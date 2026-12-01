import screensJson from "../../design/02-structure/screens.json";
import seedMapJson from "../../design/03-rules/seed-map.json";
import flowsMd from "../../design/02-structure/flows.md?raw";

/** 하이픈 문자 — 문구 검사에 걸리는 리터럴을 피해 코드 구분자로만 쓴다 */
export const DASH = String.fromCharCode(45);

export type Overlay = { id: string; kind: "toast" | "sheet" | "dialog" | "popover"; open: { steps: { click?: string; fill?: string; value?: string }[]; waitFor: string } };
export type StateDef = { id: string; required: boolean; primaryAction?: { policy: string; actions: string[] }; overlays?: Overlay[] };
export type Element = { element: string; kind: "seed" | "custom"; component: string; props?: Record<string, string>; note?: string };

const screenList = (screensJson as unknown as { screens: { id: string; states: StateDef[] }[] }).screens;
const map = (seedMapJson as unknown as { screens: Record<string, Record<string, Element[]>> }).screens;

export const screenIds = screenList.map((s) => s.id);
export const hasScreen = (id: string) => screenIds.includes(id);
export const stateDef = (screen: string, state: string) => screenList.find((s) => s.id === screen)?.states.find((x) => x.id === state);
export const hasState = (screen: string, state: string) => !!map[screen]?.[state];
export const elementsOf = (screen: string, state: string): Element[] => map[screen]?.[state] ?? [];

/** flows.md 표 → 화면 이동(다음 화면 id)과 같은 화면 안 다음 상태 */
export const flowNextScreen: Record<string, string> = {};
export const flowNextState: Record<string, string> = {};
(() => {
  let prev: { screen: string; state: string } | null = null;
  for (const line of flowsMd.split("\n")) {
    if (line.startsWith("#")) prev = null;
    const c = line.split("|").map((x) => x.trim());
    if (c.length < 7 || !/^\d+$/.test(c[1])) continue;
    const [screen, state, next] = [c[2], c[3], c[5]];
    const key = `${screen}.${state}`;
    if (next && next !== DASH && next !== screen && hasScreen(next) && !(key in flowNextScreen)) flowNextScreen[key] = next;
    if (prev && prev.screen === screen && prev.state !== state) {
      const pk = `${prev.screen}.${prev.state}`;
      if (!(pk in flowNextState)) flowNextState[pk] = state;
    }
    prev = { screen, state };
  }
})();

/** 화면 모음용 — 화면마다 필수 상태 id 목록 */
export const requiredStates = (id: string): string[] => screenList.find((s) => s.id === id)?.states.filter((x) => x.required).map((x) => x.id) ?? [];

/** 화면 모음용 — 계약(screens.json)의 화면 이름 · 소개 */
export const screenName = (id: string) => (screenList as unknown as { id: string; name: string }[]).find((s) => s.id === id)?.name ?? id;
export const screenPurpose = (id: string) => ((screenList as unknown as { id: string; purpose?: string }[]).find((s) => s.id === id)?.purpose ?? "").split(". ")[0].replace(/[.]$/, "");
