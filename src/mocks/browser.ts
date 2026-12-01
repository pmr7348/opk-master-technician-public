import type { RequestHandler } from "msw";
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers.ts";
import { scenarios } from "./scenarios.ts";

export const worker = setupWorker(...handlers);

/** 화면 id + 상태 id 의 시나리오를 건다. 없는 조합이면 콘솔 오류 + default */
export function applyScenario(screen: string, state: string) {
  const table: Partial<Record<string, Partial<Record<string, RequestHandler[]>>>> = scenarios;
  const byScreen = table[screen];
  if (!byScreen) return;
  let chosen = byScreen[state];
  if (!chosen) {
    console.error(`[msw] 시나리오 없음: ${screen}.${state} — default 로 엽니다`);
    chosen = byScreen.default ?? [];
  }
  worker.resetHandlers();
  worker.use(...chosen);
}

/** 워커를 켜고 현재 경로의 시나리오를 건다 */
export async function startMocking() {
  await worker.start({ onUnhandledRequest: "bypass", quiet: true });
  const screen = location.pathname.split("/").filter(Boolean)[0] ?? "";
  const state = new URLSearchParams(location.search).get("state") ?? "default";
  applyScenario(screen, state);
}
