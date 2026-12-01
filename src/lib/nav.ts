import { useEffect, useRef, useState } from "react";
import { hasState } from "./spec";

const EVT = "opk:navigate";

// ── 화면 전환 방향 (motion.css 의 html[data-nav]) ──
// 앱 안 이동만 움직인다 — 주소로 직접 연 화면 · 정지 캡처(__HARNESS_CAPTURE__)는 전환 없이 끝 상태.
const TABS = ["home", "schedule", "job-list", "settlement", "my-page"];
const MODAL = ["opk-camera"];
const here = () => location.pathname.split("/").filter(Boolean)[0] ?? "";
let curScreen = here();
const stillMode = () => !!(window as unknown as { __HARNESS_CAPTURE__?: unknown }).__HARNESS_CAPTURE__;
let navTimer = 0;
function setNav(dir: string) {
  if (stillMode()) return;
  const el = document.documentElement;
  el.removeAttribute("data-nav");
  void el.offsetWidth; // 같은 방향이 연달아 와도 처음부터 다시 재생
  el.setAttribute("data-nav", dir);
  clearTimeout(navTimer);
  navTimer = window.setTimeout(() => el.removeAttribute("data-nav"), 450);
}
// 앱 안에서 쌓은 이동 깊이 — 0 이면(주소로 직접 연 화면) 뒤로가기는 지정한 대체 화면으로 간다
let depth = 0;
let popSteps = 1; // history.go(-n) 로 한 번에 n칸 돌아갈 때 깊이도 n 줄인다
let replacing = false; // 겹침 창 기록 칸을 걷는 중이면 창 쪽에서 또 물러나지 않는다
const overlayOnTop = () => !!(history.state as { ovl?: number } | null)?.ovl;
window.addEventListener("popstate", () => {
  const next = here();
  if (next !== curScreen) setNav(MODAL.includes(curScreen) ? "modal-back" : "back");
  curScreen = next;
  depth = Math.max(0, depth - popSteps);
  popSteps = 1;
});

const curState = () => new URLSearchParams(location.search).get("state") ?? "";
/** 끊김 상태에서 연 화면은 이동해도 끊김이 이어진다 — 그 화면에 끊김 모양(offline · offline-{상태})이 있으면 그것으로 */
const carryOffline = (screen: string, state?: string) => {
  if (!/^offline/.test(curState())) return state;
  if (state && state !== "default" && hasState(screen, `offline-${state}`)) return `offline-${state}`;
  if ((!state || state === "default") && hasState(screen, "offline")) return "offline";
  return state;
};
const urlOf = (screen: string, state?: string, pick?: string) => `/${screen}${state && state !== "default" ? `?state=${state}` : state === "default" ? "?state=default" : ""}${pick ? `${state ? "&" : "?"}pick=${pick}` : ""}`;

/** 앱 안 이동 — pick 은 누른 줄의 작업 표본 id(같은 작업을 열기 위한 값 · 상태 id 가 아니다). state 를 주면 그 상태로 연다(누른 카드가 가리키는 작업의 상태 · 흐름의 다음 단계). 안 주면 끊김만 이어 가고 나머지는 기본 상태 */
export function go(screen: string, state?: string, pick?: string) {
  const st = carryOffline(screen, state);
  if (screen !== curScreen) setNav(MODAL.includes(screen) ? "modal" : TABS.includes(screen) && TABS.includes(curScreen) ? "tab" : "push");
  curScreen = screen;
  // 겹침 화면(확인 창)이 열려 있던 기록 칸은 새 화면이 대신 차지한다 — 기기 뒤로가 '창 → 앞 화면' 한 칸으로 간다
  if (overlayOnTop()) history.replaceState({}, "", urlOf(screen, st, pick));
  else { depth += 1; history.pushState({}, "", urlOf(screen, st, pick)); }
  window.dispatchEvent(new Event(EVT));
}
/** 이동 기록을 바꿔 치운다(로그아웃 · 탈퇴 · 세션 만료 · 스플래시) — 기기 뒤로를 눌러도 앞 화면이 안 열린다 */
export function replace(screen: string, state?: string) {
  if (screen !== curScreen) setNav("push");
  const url = urlOf(screen, carryOffline(screen, state));
  const apply = () => {
    replacing = false;
    curScreen = screen;
    depth = 0;
    history.replaceState({}, "", url);
    window.dispatchEvent(new Event(EVT));
  };
  // 확인 창이 쌓아 둔 기록 칸 위에서 대체하면 아래 칸(앞 화면)이 남는다 — 한 칸 물러난 뒤 그 자리를 대체한다
  if (overlayOnTop()) {
    popSteps = 1;
    replacing = true;
    window.addEventListener("popstate", apply, { once: true });
    history.back();
    return;
  }
  apply();
}
/** 같은 화면 안 다음 단계(실측 · 시공 단계) — 기록에 쌓아 뒤로가 이전 단계로 간다 */
export function goState(state: string) {
  go(here(), state);
}
export function goBack(fallback: unknown = "home", fallbackState?: unknown) {
  // onBack={goBack} 처럼 누름 이벤트가 첫 인자로 들어와도 기본 대체 화면(홈)으로 간다
  // 확인 창이 열려 있으면 그 기록 칸까지 두 칸을 돌아간다
  const extra = overlayOnTop() ? 1 : 0;
  if (depth - extra > 0) { popSteps = 1 + extra; history.go(-(1 + extra)); }
  else replace(typeof fallback === "string" ? fallback : "home", typeof fallbackState === "string" ? fallbackState : undefined);
}
/** 오류 화면 [다시 시도] — 불러오는 중을 거쳐 같은 주소를 다시 받는다 */
export function reload() {
  window.dispatchEvent(new Event("opk:reload"));
}

export function useRoute() {
  const read = () => ({ screen: location.pathname.split("/").filter(Boolean)[0] ?? "login", state: new URLSearchParams(location.search).get("state") ?? "default" });
  const [r, setR] = useState(read);
  useEffect(() => {
    const on = () => setR(read());
    window.addEventListener(EVT, on);
    window.addEventListener("popstate", on);
    return () => { window.removeEventListener(EVT, on); window.removeEventListener("popstate", on); };
  }, []);
  return r;
}

/** 확인 창이 열려 있는 동안 기기 뒤로가 창만 닫는다 — 열릴 때 기록 한 칸을 쌓고, 뒤로가 오면 닫고, 다른 방법으로 닫히면 그 칸을 걷는다 */
export function useBackClose(open: boolean, onClose: () => void) {
  const ref = useRef(onClose);
  ref.current = onClose;
  useEffect(() => {
    if (!open) return;
    let pushed = false;
    let popped = false;
    const on = () => { popped = true; ref.current(); };
    // 개발 모드(StrictMode)의 효과 두 번 실행에 안 걸리게 한 박자 뒤에 쌓는다
    const id = window.setTimeout(() => {
      depth += 1;
      history.pushState({ ovl: 1 }, "");
      pushed = true;
      window.addEventListener("popstate", on, { once: true });
    }, 0);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("popstate", on);
      if (pushed && !popped && !replacing && overlayOnTop()) { popSteps = 1; history.back(); }
    };
  }, [open]);
}
