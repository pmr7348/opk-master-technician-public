// 앱 전체 토스트 한 곳 — 어떤 화면에서든 showToast("reschedule-requested") 로 common.toast.* 문구를 3초 보여 준다.
// (화면이 바뀌어도 이어서 보인다 — 확정 뒤 이동하는 흐름에서 쓰는 한 줄 알림)
const EVT = "opk:toast";
export type ToastKey =
  | "reschedule-requested" | "reschedule-resent" | "give-up-done" | "install-passed" | "proposal-sent" | "period-applied" | "opinion-sent"
  | "device-settings" | "storage-settings" | "external-opened" | "photo-added" | "training-opened";

export function showToast(key: ToastKey) {
  window.dispatchEvent(new CustomEvent<ToastKey>(EVT, { detail: key }));
}
export const TOAST_EVENT = EVT;
