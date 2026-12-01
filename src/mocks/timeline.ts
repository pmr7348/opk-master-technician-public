// 표본 날짜의 단일 출처 — 앱의 오늘 = 2026년 11월 12일(목). 요일은 2026 달력 함수로 구한다.
import { pickFor } from "./picks.ts";
import { dayLabel, jobs, myVisits, ruleFor, stepDay, TODAY as TODAY_DAY, wd, type Day } from "./ledger.ts";
// 날짜 · 요일 도우미와 표본 시간표는 원장(ledger.ts)이 단일 출처다
export { dayLabel, stepDay, wd };
export const TODAY = { m: TODAY_DAY[0], d: TODAY_DAY[1] };

/** 고객이 일정 변경을 요청한 날 — 알림 · 작업 상세가 함께 쓴다 */
export const RESCHEDULE_WANT: Day = jobs.m13.want!;
export type JobTimeline = { visit: Day; time: string; steps: string[]; want?: Day };

/** 작업 상세 상태별 시간표 — 원장(ledger.ts)의 RULES 가 상태 → 작업 · 단계 수를 정하고, 방문일 · 시각 · 단계 날짜는 그 작업에서 읽는다. 누른 줄(pick)이 있으면 그 표본이 먼저다 */
export function jobTimeline(state: string, _as: boolean): JobTimeline {
  const s = (...x: Day[]) => x.map(([m, d]) => stepDay(m, d));
  const pk = pickFor(state);
  if (pk) return { visit: pk.visit, time: pk.time, steps: s(...pk.steps) };
  const r = ruleFor(state);
  const j = jobs[r.tl];
  return { visit: j.visit, time: j.time, steps: s(...j.steps.slice(0, r.n)), ...(r.want ? { want: r.want } : {}) };
}

/** 일정 변경 · 시공 날짜 후보 — 지금 방문일 다음 날들(현재 일정과 같은 날 없음) */
export function slotsAfter([m, d]: Day) {
  const times = ["오전 9시 ~ 12시", "오후 1시 ~ 4시", "오전 9시 ~ 12시"];
  return [2, 3, 4].map((add, i) => {
    const dt = new Date(2026, m - 1, d + add);
    const mm = dt.getMonth() + 1, dd = dt.getDate();
    return { id: `s${i + 1}`, day: `${mm}월 ${dd}일`, weekday: `${wd(mm, dd)}요일`, time: times[i], clash: false };
  });
}

/** 시간대(from~to시)에 내 방문이 겹치면 겹침 — 내 일정은 원장의 진행 중 작업에서 읽는다 */
export const slotClash = ([m, d]: Day, from: number, to: number) => myVisits().some((v) => v.day[0] === m && v.day[1] === d && v.range[0] < to && from < v.range[1]);

/** 새 주문 방문 날짜 후보 — 겹침은 내 일정에서 계산 */
export function orderSlotsFromSchedule() {
  const cand: [Day, number, number, string][] = [[[11, 12], 9, 12, "오전 9시 ~ 12시"], [[11, 13], 13, 16, "오후 1시 ~ 4시"], [[11, 14], 9, 12, "오전 9시 ~ 12시"]];
  return cand.map(([[m, d], from, to, time], i) => ({ id: `s${i + 1}`, day: `${m}월 ${d}일`, weekday: `${wd(m, d)}요일`, time, clash: slotClash([m, d], from, to) }));
}
