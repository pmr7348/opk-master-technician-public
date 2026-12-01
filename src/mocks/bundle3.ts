// 3묶음 화면(schedule · job-list · settlement · settlement-detail)이 읽는 응답 데이터 — 문구가 아니라 값(날짜 · 지역 · 금액 · 이름)이다.
// 숫자는 원장(ledger.ts)의 정산 줄에서 계산한다: 지급 예정 · 받은 돈 · 보류 합계 = 항목 합

import { pickParam } from "./picks.ts";
import { COMPANY_DONE, doorOf, house, jobs, kindOf, listOf, md, netText, ONGOING_JOBS, PAYS as LEDGER_PAYS, feeOf, sumBy, type Job } from "./ledger.ts";

type Work = "measure" | "install" | "as";
const workName: Record<Work, string> = { measure: "실측", install: "시공", as: "점검 요청" };

const weekday = ["일", "월", "화", "수", "목", "금", "토"];
const week = [8, 9, 10, 11, 12, 13, 14].map((d, i) => ({ d, w: weekday[i], name: `${d}일 ${weekday[i]}요일` }));
const won = (n: number) => n.toLocaleString("en-US");
const areaGu = (j: Job) => `${house(j).gu} ${house(j).area}`;
/** 일정 한 건 — 원장의 작업 하나. state · pick 은 누르면 열리는 작업 상세(상태 + 같은 표본을 가리키는 pick) */
const jobRow = (id: string, j: Job) => ({ id, time: j.time, kind: kindOf(j.work), work: workName[kindOf(j.work)], area: areaGu(j), door: doorOf(j), state: j.state, pick: j.pick ? id : undefined });

function schedule(state: string) {
  // 날짜별 일정 = 원장의 진행 중 · 완료 작업(포기한 작업은 일정에 없다)
  const byDay: Record<number, ReturnType<typeof jobRow>[]> = {};
  const shown = [...listOf("done"), ...listOf("ongoing")].sort(([, x], [, y]) => x.visit[1] - y.visit[1] || x.range[0] - y.range[0]);
  for (const [id, j] of shown) (byDay[j.visit[1]] ??= []).push(jobRow(id, j));
  const monthCount = (m: number) => (m === 11 ? Object.values(byDay).reduce((n, l) => n + l.length, 0) : 3); // 11월은 일정 표본에서 센다
  return {
    today: 12,
    monthLabel: "11월",
    week,
    byDay,
    months: [9, 10, 11, 12].map((m) => ({ id: m, title: `${m}월`, meta: m === 11 ? "current" : m === 12 ? "none" : "past", n: monthCount(m) })),
    currentMonth: 11,
    rest: { from: "11월 18일", to: "11월 22일" },
    review: ["business", "training", "account"],
    reviewCurrent: 1,
    hasJobs: state !== "empty",
  };
}

type Tone = "neutral" | "warning";
const row = (id: string, kind: Work, area: string, date: string, door: string, extra: Record<string, unknown> = {}) => ({ id, kind, work: workName[kind], area, date, door, ...extra });
const rowOf = (id: string, j: Job, date: string, extra: Record<string, unknown> = {}) => row(id, kindOf(j.work), house(j).area, date, doorOf(j), extra);

function jobList() {
  return {
    // 진행 중 = 원장의 ongoing (건수 ≤ 수락 한도)
    ongoing: ONGOING_JOBS.map(([id, j]) => rowOf(id, j, `${md(j.visit)} ${j.time}`, { badge: j.badge, tone: "neutral" as Tone, state: j.state, ...(j.work === "점검" ? { as: true } : {}), ...(j.pick ? { pick: id } : {}) })),
    // 완료 · 포기 줄 — 누르면 같은 표본(pick)의 작업 상세가 열린다
    done: listOf("done").map(([id, j]) => rowOf(id, j, md(j.visit), { state: j.state, pick: id, amount: netText(j.pay!), pay: LEDGER_PAYS[j.pay!].status === "paid" ? "paid" : "scheduled", ...(j.passed ? { passed: true } : {}) })),
    gaveUp: listOf("gave-up").map(([id, j]) => rowOf(id, j, md(j.visit), { state: j.state, pick: id, reason: j.reason })),
    kinds: ["measure", "install", "as"].map((k) => ({ id: k, title: workName[k as Work] })),
  };
}

const pay = (id: string) => {
  const p = LEDGER_PAYS[id], j = jobs[p.job];
  return { id, kind: kindOf(j.work), work: workName[kindOf(j.work)], area: house(j).area, date: md(j.visit), amount: netText(id), status: p.status, payDate: p.payDate ? md(p.payDate) : "" };
};
const PAYS = Object.keys(LEDGER_PAYS).map(pay);

function settlement(state: string) {
  return {
    periodLabel: "2026년 11월",
    periods: [{ id: "this-month", meta: "2026년 11월" }, { id: "last-month", meta: "2026년 10월" }, { id: "recent-3", meta: "2026년 9월 ~ 11월" }],
    nextPay: md(LEDGER_PAYS.p1.payDate!),
    list: PAYS,
    flow: { paid: sumBy("paid"), scheduled: sumBy("scheduled"), hold: state === "on-hold" ? sumBy("hold") : 0 },
    sum: { scheduled: won(sumBy("scheduled")), paid: won(sumBy("paid")), hold: state === "on-hold" ? won(sumBy("hold")) : "0" },
    holdCount: state === "on-hold" ? 1 : 0,
    company: { count: COMPANY_DONE.length, name: "한울도어" },
    // 업체 소속 정산 — 업체용 상태(company-done)로만 열린다. 금액은 보이지 않는다(DR-33)
    doneJobs: COMPANY_DONE.map((jid, i) => { const j = jobs[jid]; return { id: `c${i + 1}`, kind: kindOf(j.work), work: j.work, area: house(j).area, date: md(j.visit), state: "company-done", pick: jid }; }),
    review: ["business", "training", "account"],
    reviewCurrent: 1,
  };
}

/** 정산 상세 표본 — 목록(PAYS)의 줄을 그대로 쓴다(금액 = 총액 − 수수료 15% − 빼는 돈). 누른 줄 id(pick)가 상태와 맞으면 그 줄, 아니면 상태의 대표 줄:
 *  지급 예정 p1 정자동 · 지급 완료 p3 이매동 · 보류 p5 수내동. [작업 보기]는 그 줄 작업(작업 목록 d1 ~ d5)의 상세를 연다 */
const DETAIL_OF_STATE: Record<string, string> = { default: "p1", paid: "p3", "on-hold": "p5" };
const STATE_OF_STATUS = { scheduled: "default", paid: "paid", hold: "on-hold" } as const;

function settlementDetail(state: string) {
  const common = { company: "한울도어", account: "신한은행 ···· 1234", feeRate: 15 };
  const asked = pickParam();
  const ask = PAYS.find((p) => p.id === asked);
  const id = ask && STATE_OF_STATUS[ask.status] === state ? ask.id : DETAIL_OF_STATE[state] ?? "p1";
  const p = PAYS.find((x) => x.id === id)!;
  const q = LEDGER_PAYS[id];
  const j = jobs[q.job];
  // 빼는 돈이 없는 줄은 항목 · 금액이 null — 화면은 그 줄을 보이지 않는다
  return { ...common, deductionItem: q.deduction ? q.item ?? null : null, who: `${p.work} · ${p.area} · ${p.date}`, job: { work: p.work, kind: p.kind, area: p.area, date: p.date, door: doorOf(j) }, amount: p.amount,
    payDate: p.payDate, paidDate: q.paidDate ? md(q.paidDate) : "", gross: won(q.gross), fee: "-" + won(feeOf(q)), deduction: q.deduction ? "-" + won(q.deduction) : null, settlementNo: q.no, jobPick: q.job, jobState: j.state };
}
export function bundle3Data(screen: string, state: string): Record<string, unknown> | null {
  if (screen === "schedule") return schedule(state);
  if (screen === "job-list") return jobList();
  if (screen === "settlement") return settlement(state);
  if (screen === "settlement-detail") return settlementDetail(state);
  return null;
}

/** 화면 사이 건수 일치 — job-list 진행 중 수 · settlement 지급 예정 수를 withdraw 도 같은 원본에서 쓴다 */
export const ONGOING_COUNT = jobList().ongoing.length;
export const SCHEDULED_PAY_COUNT = PAYS.filter((p) => p.status === "scheduled").length;
