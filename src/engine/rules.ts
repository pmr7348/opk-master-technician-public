// 화면 엔진이 쓰는 표 — 코드에는 문구가 없고, 이름 · 자산 경로 · 이동 대상만 있다
import { DASH, type Overlay } from "../lib/spec";

/** 빈 상태 그림 (화면 id → assets/2d/empty-*.svg) */
export const emptyArt: Record<string, string> = {
  home: "home", schedule: "schedule", "job-list": "jobs", settlement: "settlement", "settlement-detail": "settlement", notifications: "notifications",
  training: "training", "issue-report": "inquiry", "signup-review": "region", "activity-settings": "region", "my-page": "home",
};

/** 상태 id → 상태 그림 */
export function artFor(screen: string, view: string): string {
  if (view === "error" || view === "mask-failed") return "/assets/2d-v2/state-error.svg";
  if (view === "expired" || view === "install-offer-expired") return "/assets/2d-v2/state-expired.svg";
  if (view === "locked") return "/assets/2d-v2/state-locked.svg";
  if (view.startsWith("fail") || view.endsWith("fail-taken")) return "/assets/2d-v2/state-offer-fail.svg";
  if (view === "empty") return emptyArt[screen] ? `/assets/2d-v2/empty-${emptyArt[screen]}.svg` : "/assets/2d/state-empty.svg";
  return "/assets/2d/state-empty.svg";
}

/** 완료 순간 3D 아이콘 (화면.상태) */
export const doneArt: Record<string, string> = {
  "offer-preview.success": "icon-accept-success",
  "measure-flow.submitted": "icon-quote-sent",
  "install-flow.submitted": "icon-install-done",
  "install-flow.as-submitted": "icon-install-done",
  "job-detail.done": "icon-install-done",
  "signup-review.approved": "icon-review-approved",
};

/** 눌러서 다른 화면으로 가는 행·버튼 (요소 이름 패턴 → 화면 id) */
export const rowTargets: [RegExp, string][] = [
  [/^open-job-detail$|^open-install-offer$|^open-failed-submit$|^job-row$|^today-schedule-row$|^todo-row$|^day-job-row$/, "job-detail"],
  [/^open-offer-preview$|^new-order-row$/, "offer-preview"],
  [/^open-as-request$/, "issue-report"],
  [/^open-schedule$/, "schedule"],
  [/^open-settlement-detail$|^settlement-row$/, "settlement-detail"],
  [/^open-training$/, "training"],
  [/^notification-bell$/, "notifications"],
];
export const targetOf = (name: string) => rowTargets.find(([re]) => re.test(name))?.[1];

/** 하단 탭 현재 칸 */
export const tabOf = (screen: string) => screen;

/** 사진 칸 (화면 → 칸 id 목록 · 3D 렌더 · 문구 키) */
export type Slot = { id: string; img: string; slotKey: string; tipKey: string; altKey: string; icon: string };
const measure = ["front", "left", "right", "ceiling", "floor"].map((id): Slot => ({
  id, img: `/assets/3d/photo-guide-${id}@2x.png`, slotKey: `common.photo-guide.slot.${id}`, tipKey: `common.photo-guide.${id}`, altKey: `common.photo-guide.alt.${id}`, icon: `/assets/2d-v2/photo-slot-${id}.svg`,
}));
const install = ["front", "open", "closed", "hardware"].map((id): Slot => ({
  id, img: `/assets/3d/photo-guide-install-${id}@2x.png`, slotKey: `common.photo-guide.slot.${id}`, tipKey: `common.photo-guide.install.${id}`, altKey: `common.photo-guide.alt.install-${id}`,
  icon: `/assets/2d-v2/photo-slot-install-${id}.svg`,
}));
export const slotsOf = (screen: string): Slot[] => (screen === "measure-flow" ? measure : install);

/** 겹침 화면 열기 — 클릭 경로 */
export const clicksOf = (o: Overlay) => o.open.steps.filter((s) => s.click).map((s) => s.click as string);

const STOP = new Set(["button", "sheet", "dialog", "toast", "popover", "option", "the", "row", "btn"]);
const tokens = (s: string) => s.split(DASH).filter((x) => x && !STOP.has(x));

/** 눌러서 겹침 화면을 여는 id 를 화면의 버튼 · 요소에 붙이기 위한 점수 맞춤 */
export function bestMatch(id: string, names: string[]): string | undefined {
  if (names.includes(id)) return id;
  const a = tokens(id);
  let best: string | undefined;
  let score = 0;
  for (const n of names) {
    const b = tokens(n);
    const s = a.filter((x) => b.includes(x)).length;
    if (s > score) { score = s; best = n; }
  }
  return best;
}
