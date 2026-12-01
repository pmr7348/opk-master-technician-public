/** 글자 포맷 순수 함수 (문구는 없다 — 구분 문자와 단위 계산만) */
export const NBSP = String.fromCharCode(160);
const SP = String.fromCharCode(32);

/** 시각 안의 공백을 줄바꿈 안 되는 공백으로 — '오전 10시' 가 끊기지 않게 */
export const nb = (s: string) => s.split(SP).join(NBSP);

/** 날짜 + 시각을 한 값으로 (날짜와 시각 사이에서만 줄이 바뀐다) */
export const joinDateTime = (date: string, time: string) => [date, nb(time)].join(SP);

/** 초 → 시 · 분 · 초 (내림) */
export function splitSeconds(total: number) {
  const sec = Math.max(0, Math.floor(total));
  return { h: Math.floor(sec / 3600), m: Math.floor((sec % 3600) / 60), s: sec % 60 };
}
