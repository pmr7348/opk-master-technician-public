// 누른 줄(작업 목록 · 일정 · 정산)이 가리키는 작업 표본 — 원장(ledger.ts)에서 파생한다. 앱 안 이동 때 주소에 `pick={id}` 로 실려 온다(?state 는 상태 id 그대로).
// 작업 상세(jobSample · jobTimeline)와 정산 상세(bundle3)가 이 표를 같이 읽어, 누른 줄과 열린 화면의 지역 · 날짜 · 문 · 작업 종류가 같다.
import { doorOf, house, jobs, netText, PAYS, type Day } from "./ledger.ts";
export type { Day };
export type JobPick = {
  /** 이 작업을 열 때의 작업 상세 상태 */
  state: string;
  work: "실측" | "시공" | "점검";
  /** 동 이름 — 앞에 '성남시 분당구 ' 또는 구 이름이 붙는다 */
  area: string;
  gu: string;
  address: string;
  door: string;
  visit: Day;
  time: string;
  /** 진행 단계 날짜(예약 → 실측 → 견적 → 시공 → 완료 순으로 앞에서부터) */
  steps: Day[];
  /** 받는 돈(정산 목록 줄 금액과 같다) — 없으면 기본 표본 */
  pay?: string;
};

export const JOB_PICKS: Record<string, JobPick> = Object.fromEntries(
  Object.entries(jobs).filter(([, j]) => j.pick).map(([id, j]) => [id, { state: j.state, work: j.work, gu: house(j).gu, area: house(j).area, address: house(j).address, door: doorOf(j), visit: j.visit, time: j.time, steps: [...j.steps] as Day[], pay: j.pay ? netText(j.pay) : undefined }]),
);

/** 정산 줄 id → 그 줄의 작업 pick id (p1 = 작업 목록 완료 d1 …) */
export const PAY_JOB: Record<string, string> = Object.fromEntries(Object.entries(PAYS).map(([id, p]) => [id, p.job]));

export const pickParam = (): string | null => (typeof location === "undefined" ? null : new URLSearchParams(location.search).get("pick"));
/** 요청한 상태와 맞는 pick 만 쓴다 */
export function pickFor(state: string): JobPick | null {
  const id = pickParam();
  const p = id ? JOB_PICKS[id] : undefined;
  return p && (p.state === state || (p.state === "done" && state === "company-done")) ? p : null;
}
