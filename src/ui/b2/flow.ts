// 실측 · 시공 · 카메라 흐름의 이동 도우미 — 단계 이동은 같은 화면의 다음 상태(?state=)로, 카메라는 돌아올 곳을 기억한다
import { go, goBack, goState, replace } from "../../lib/nav";

type Tgt = { screen: string; state: string };
const KEY = "opk:cam";
const AUTO = "opk:cam-auto";

/** 사진 칸 · 영상 → OPK 카메라(모달). ret = 닫으면 돌아갈 곳, done = [이 사진 쓰기] 뒤에 갈 곳 */
/** 파손 신고 초안 — 카메라를 다녀와도 고른 종류 · 찍은 장수가 남게 (rv-128) */
export const damageDraft = { kind: "scratch", photos: 0, pending: false };
export const confirmShot = () => { if (damageDraft.pending) { damageDraft.photos += 1; damageDraft.pending = false; } };
export const resetDamage = () => { damageDraft.kind = "scratch"; damageDraft.photos = 0; damageDraft.pending = false; };

export function openCamera(ret: Tgt, done: Tgt, state?: string) {
  damageDraft.pending = false;
  try { sessionStorage.setItem(KEY, JSON.stringify({ ret, done })); } catch { /* 보관함을 못 써도 기본값 */ }
  go("opk-camera", state);
}
export function camCtx(): { ret: Tgt; done: Tgt } {
  try { const v = sessionStorage.getItem(KEY); if (v) return JSON.parse(v); } catch { /* 기본값 */ }
  return { ret: { screen: "measure-flow", state: "photos-incomplete" }, done: { screen: "measure-flow", state: "photos" } };
}
/** 셔터를 누르면 가림 처리 중 → 확인 화면으로 저절로 넘어가게 하는 표시 (주소로 직접 연 처리 중 화면은 넘어가지 않는다) */
export const armCamera = () => { try { sessionStorage.setItem(AUTO, "1"); } catch { /* 없음 */ } };
export const isArmed = () => { try { return sessionStorage.getItem(AUTO) === "1"; } catch { return false; } };
export const disarm = () => { try { sessionStorage.removeItem(AUTO); } catch { /* 없음 */ } };
export const exitCamera = (to: Tgt) => replace(to.screen, to.state);

export { go, goBack, goState, replace };

/** 작업 상세로 마무리 이동 — 기록을 바꿔 뒤로가 끝낸 단계로 돌아가지 않게 */
export const toJob = (state: string) => () => replace("job-detail", state);
