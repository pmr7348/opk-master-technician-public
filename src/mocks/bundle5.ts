import { RESCHEDULE_WANT, stepDay } from "./timeline.ts";
import { ACCEPT_LIMIT, COURSES, dayLabel, daysAgo, HOUSES, jobs, jobsOn, TODAY, listOf, md, sumBy, netText, NOTIF_EVENTS, PAYOUT, PAYS, TRAINING_APPLIED, WARRANTY_YEARS, ymdLabel, type House, type Ymd } from "./ledger.ts";
// 5묶음(notifications · training · issue-report · my-page · activity-settings) 목업 값 — 이름 · 날짜 · 건수처럼 문구 키가 없는 값 (src/mocks 는 문구 검사 제외)
// 화면은 이 응답만 보고 상태를 그린다. 상태별 시나리오(loading · error 포함)는 아래 bundle5Scenarios.
import { delay, http, HttpResponse, type JsonBodyType, type RequestHandler } from "msw";

const evJob = (id: keyof typeof jobs) => HOUSES[jobs[id].house];
const evArea = (id: keyof typeof jobs) => `${evJob(id).gu} ${evJob(id).area}`;
const evAge = (day: [number, number]) => `${daysAgo(day)}일`;
const notifications = {
  // 이전 알림은 최근 것이 위 — 날짜(며칠 전)가 작은 순
  items: [
    { id: "n1", kind: "new-order", work: "실측", area: "분당구 정자동", distance: "6.4", time: "6분", unread: true, group: "today" },
    { id: "n2", kind: "reschedule", date: `${RESCHEDULE_WANT[0]}월 ${RESCHEDULE_WANT[1]}일`, time: "1시간", unread: true, group: "today" },
    { id: "n3", kind: "settlement", amount: netText(NOTIF_EVENTS.scheduled.pay), time: "3시간", unread: false, group: "today" },
    ...([
      { days: 2, n: { id: "n5", kind: "new-order", work: "시공", area: "분당구 서현동", distance: "3.1", time: "2일", unread: false, group: "before" } },
      { days: daysAgo(PAYS[NOTIF_EVENTS.paid.pay].paidDate!), n: { id: "n6", kind: "settlement-paid", amount: netText(NOTIF_EVENTS.paid.pay), time: `${daysAgo(PAYS[NOTIF_EVENTS.paid.pay].paidDate!)}일`, unread: false, group: "before" } },
      { days: daysAgo(NOTIF_EVENTS.quoteExpired.day), n: { id: "n9", kind: "quote-expired", area: evArea(NOTIF_EVENTS.quoteExpired.job), pick: NOTIF_EVENTS.quoteExpired.job, state: jobs[NOTIF_EVENTS.quoteExpired.job].state, time: evAge(NOTIF_EVENTS.quoteExpired.day), unread: false, group: "before" } },
      { days: daysAgo(NOTIF_EVENTS.quoteResult.day), n: { id: "n4", kind: "quote-result", area: evArea(NOTIF_EVENTS.quoteResult.job), pick: NOTIF_EVENTS.quoteResult.job, state: jobs[NOTIF_EVENTS.quoteResult.job].state, time: evAge(NOTIF_EVENTS.quoteResult.day), unread: false, group: "before" } },
      { days: daysAgo(PAYS[NOTIF_EVENTS.hold.pay].holdSince!), n: { id: "n8", kind: "settlement-hold", amount: netText(NOTIF_EVENTS.hold.pay), time: `${daysAgo(PAYS[NOTIF_EVENTS.hold.pay].holdSince!)}일`, unread: false, group: "before" } },
      { days: daysAgo(NOTIF_EVENTS.quotePaid.day), n: { id: "n7", kind: "quote-paid", area: evArea(NOTIF_EVENTS.quotePaid.job), pick: NOTIF_EVENTS.quotePaid.job, state: jobs[NOTIF_EVENTS.quotePaid.job].state, time: evAge(NOTIF_EVENTS.quotePaid.day), unread: false, group: "before" } },
    ].sort((x, y) => x.days - y.days).map((x) => x.n)),
  ],
  review: ["business", "training", "account"],
  reviewCurrent: 1,
};

const doneCourses = COURSES.filter((c) => c.done);
const training = {
  // 이수일은 원장(COURSES) — 그 문 종류의 첫 시공일보다 앞선다
  done: doneCourses.map((c) => ({ id: c.id, name: c.name, date: md(c.done!) })),
  todo: COURSES.filter((c) => !c.done).map((c) => ({ id: c.id, name: c.name })),
  door: COURSES.filter((c) => c.done && c.door).map((c) => c.door).join(" · "),
  // 시공 가능한 문 종류 — 화면은 개수를 설명에, 이름은 칸 아래 칩으로
  doors: COURSES.filter((c) => c.done && c.door).map((c) => c.door as string),
  // 교육 일정은 시공 일정과 겹치지 않는 날
  applied: { course: COURSES.find((c) => c.id === TRAINING_APPLIED.course)!.name, date: `${md(TRAINING_APPLIED.day)} ${TRAINING_APPLIED.time}`, place: TRAINING_APPLIED.place },
  review: ["business", "training", "account"],
  reviewCurrent: 1,
};

/** 점검 정보 칸 — 시공한 날 · 보증 끝난 날은 그 집의 시공일 + 보증 기간 */
const asInfo = (h: House) => ({ amount: PAYOUT.as, warrantyDate: ymdLabel([h.installed![0] + WARRANTY_YEARS, h.installed![1], h.installed![2]] as Ymd), region: `${h.gu} ${h.area}`, installed: ymdLabel(h.installed!), door: `${h.door} ${h.count}짝`, company: "한울도어" });

const issue = {
  issues: [
    { id: "i1", kind: "as", tile: "tile-work", work: "점검 요청", area: HOUSES[jobs.as13.house].area, date: md(jobs.as13.asked!), status: "need" },
    { id: "i2", kind: "dispute", tile: "tile-shield", work: "시공", area: HOUSES[jobs.d5.house].area, date: md(PAYS.p5.holdSince!), status: "watch" },
    { id: "i3", kind: "as", tile: "tile-work", work: "점검 요청", area: HOUSES[jobs.asPast.house].area, date: md(jobs.asPast.asked!), status: "done" },
  ],
  // 보증 밖 표본 — 시공한 날 · 보증 끝난 날 모두 오늘(2026.11.12)보다 과거. 보증 안 표본(asWarranty)과 따로 둔다
  as: asInfo(HOUSES[jobs.as13.house]),
  asWarranty: asInfo(HOUSES.yt2),
  slots: [
    { id: "s1", day: "11월 13일", weekday: "금요일", time: "오전 9시 ~ 12시", clash: false },
    { id: "s2", day: "11월 13일", weekday: "금요일", time: "오후 1시 ~ 4시", clash: false },
    { id: "s3", day: "11월 13일", weekday: "금요일", time: "오후 4시 ~ 6시", clash: false },
  ],
  // 점검 단계 날짜 = 원장 as13: 요청받은 날(asked) → 날짜 확정은 오늘(수락한 날)
  stepDates: [stepDay(...jobs.as13.asked!), stepDay(...TODAY)],
  types: [{ id: "shake" }, { id: "revisit" }, { id: "settlement" }, { id: "other" }],
  opinionSample: "시공한 날 경첩을 모두 조였고, 방문했을 때는 흔들림이 없었어요.",
};

const my = {
  name: "김도어", grade: "B", company: "한울도어",
  stats: { done: String(listOf("done").length), paid: sumBy("paid").toLocaleString("en-US") },
  master: { done: "1", paid: "0", days: 24, jobs: 4, on: 1, total: 5 },
  grade2: { on: 4, total: 6, left: 2, next: "A" },
  pending: 2,
  review: ["business", "training", "account"],
  reviewCurrent: 1,
};

const activity = {
  region: { first: "성남시 분당구", count: 2 }, // 활동 지역 고르기(region-edit)의 고른 지역 2곳 — 성남시 분당구 · 성남시 수정구
  rest: null as null | { from: string; to: string },
  notify: { from: "8", to: "8" },
  notifyOn: true,
  account: { bank: "신한은행", masked: "···· 1234", last: "1234" },
  accountVerifying: { bank: "신한은행", masked: "···· 1234", last: "1234" },
  company: "한울도어",
  banks: ["신한은행", "국민은행", "우리은행", "하나은행", "농협은행"],
  bank: "신한은행",
  accountNo: "110-482-331234",
  holder: "김도어",
  cities: [
    { id: "성남시", districts: ["분당구", "수정구", "중원구"] },
    { id: "용인시", districts: ["수지구", "기흥구", "처인구"] },
    { id: "하남시", districts: ["하남시 전체"] },
  ],
  picked: [{ city: "성남시", district: "분당구" }, { city: "성남시", district: "수정구" }],
  limit: ACCEPT_LIMIT, km: 10, kmMin: 5, kmMax: 30,
  // 쉬는 기간 후보 — 겹침(busy)은 원장의 그날 작업에서 센다
  restDates: [13, 17, 18, 19, 20, 21, 22, 24].map((day) => ({ id: `d${day}`, label: dayLabel(11, day), busy: jobsOn([11, day]) > 0, count: jobsOn([11, day]) })),
  restFrom: "d17", restTo: "d18", busyCount: [13, 17, 18, 19, 20, 21, 22, 24].reduce((n, day) => n + jobsOn([11, day]), 0),
  times: {
    from: [{ id: "7", label: "오전 7시" }, { id: "8", label: "오전 8시" }, { id: "9", label: "오전 9시" }],
    to: [{ id: "6", label: "오후 6시" }, { id: "8", label: "오후 8시" }, { id: "9", label: "오후 9시" }],
  },
  review: ["business", "training", "account"],
  reviewCurrent: 1,
};

export function bundle5Data(screen: string, state: string): Record<string, unknown> | null {
  if (screen === "notifications") return { ...notifications, state };
  if (screen === "training") return { ...training, state };
  if (screen === "issue-report") return { ...issue, state };
  if (screen === "my-page") return { ...my, state };
  if (screen === "activity-settings") return { ...activity, state };
  return null;
}

/** 화면 id → 상태 id → 그 상태를 만드는 msw 핸들러 (data.ts 의 screenView 를 쓴다) */
export function bundle5Scenarios(view: (screen: string, state: string) => JsonBodyType): Record<string, Record<string, RequestHandler[]>> {
  const ok = (screen: string, state: string) => http.get(`/api/screens/${screen}`, () => HttpResponse.json(view(screen, state)));
  const loading = (screen: string) => http.get(`/api/screens/${screen}`, async () => { await delay("infinite"); return HttpResponse.json({}); });
  const error = (screen: string) => http.get(`/api/screens/${screen}`, () => new HttpResponse(null, { status: 500 }));
  const build = (screen: string, states: string[]) =>
    Object.fromEntries(states.map((s) => [s, [s === "loading" ? loading(screen) : s === "error" ? error(screen) : ok(screen, s)]]));
  return {
    notifications: build("notifications", ["default", "loading", "empty", "error", "offline", "pre-approval"]),
    training: build("training", ["default", "loading", "empty", "error", "offline", "pre-approval", "needs-fix", "applied", "apply-done"]),
    "issue-report": build("issue-report", ["default", "loading", "empty", "error", "offline", "as-detail", "company-as-detail", "as-detail-warranty", "as-accepting", "as-accepted", "as-fail-taken", "opinion-form", "opinion-submitted"]),
    "my-page": build("my-page", ["default", "company", "pre-approval", "new-master", "pending-submit", "loading", "error", "offline"]),
    "activity-settings": build("activity-settings", ["default", "loading", "empty", "error", "offline", "pre-approval", "region-edit", "rest-edit", "notify-edit", "account-edit", "account-identity", "account-verifying", "account-verify-failed", "company"]),
  };
}
