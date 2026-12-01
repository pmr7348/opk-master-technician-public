// 표본 원장(ledger) — 모든 작업 · 집(주소) · 날짜 · 문 종류 · 수량 · 금액 · 정산 줄 · 알림 · 교육 · 실측 기록의 단일 출처.
// data.ts · timeline.ts · picks.ts · bundle3 ~ 6 · b2data 는 여기서 파생해 읽는다. 값을 바꿀 때는 이 파일만 고치고
// `node design/05-review/full-qa/ledger-check.cjs` 로 불변식을 확인한다. (순수 데이터 — 다른 모듈을 import 하지 않는다. src/mocks 는 문구 검사 제외)

export type Day = [number, number];
export type Ymd = [number, number, number];

/** 앱의 오늘 = 2026년 11월 12일(목) */
export const TODAY: Day = [11, 12];
const W = ["일", "월", "화", "수", "목", "금", "토"];
export const wd = (m: number, d: number) => W[new Date(2026, m - 1, d).getDay()];
export const md = ([m, d]: Day) => `${m}월 ${d}일`;
export const ymdLabel = ([y, m, d]: Ymd) => `${y}년 ${m}월 ${d}일`;
export const dayLabel = (m: number, d: number) => `${m}월 ${d}일 ${wd(m, d)}요일`;
export const stepDay = (m: number, d: number) => `${m}.${String(d).padStart(2, "0")}`;
/** 오늘 − 그날 (일) */
export const daysAgo = ([m, d]: Day) => Math.round((new Date(2026, TODAY[0] - 1, TODAY[1]).getTime() - new Date(2026, m - 1, d).getTime()) / 86400000);
const won = (n: number) => n.toLocaleString("en-US");

// ── 기준값 ──────────────────────────────────────────────
/** 한 번에 받을 수 있는 작업 수(진행 중 줄 수 ≤ 이 값) */
export const ACCEPT_LIMIT = 5;
/** 보증 기간(년) — 시공일 + 이 기간까지가 보증 안 */
export const WARRANTY_YEARS = 1;
export const FEE_RATE = 15;
/** 받는 돈 표본 — 새 주문(실측) · 점검 */
export const PAYOUT = { job: "85,000", as: "25,000" } as const;

// ── 집(주소) — 같은 주소는 한 작업 계열(실측 → 시공 → 점검)만 가진다. 문 종류 · 수량은 집에 붙는다 ──
export type House = { gu: string; area: string; address: string; door: string; count: number; /** 이미 시공을 마친 집이면 시공한 날 */ installed?: Ymd };
export const HOUSES = {
  jj1: { gu: "분당구", area: "정자동", address: "성남시 분당구 정자동 123-4 정자아파트 101동 1203호", door: "여닫이문", count: 1 },
  jj2: { gu: "분당구", area: "정자동", address: "성남시 분당구 정자동 210-5 정자한솔 202동 805호", door: "여닫이문", count: 1 },
  jj3: { gu: "분당구", area: "정자동", address: "성남시 분당구 정자동 40-1 정자주공 104동 301호", door: "여닫이문", count: 1 },
  gm1: { gu: "분당구", area: "구미동", address: "성남시 분당구 구미동 55-2 구미빌라 3동 402호", door: "여닫이문", count: 1 },
  im1: { gu: "분당구", area: "이매동", address: "성남시 분당구 이매동 120 이매아파트 207동 1504호", door: "미닫이문", count: 2 },
  sh1: { gu: "분당구", area: "서현동", address: "성남시 분당구 서현동 77 서현아파트 305동 1102호", door: "미닫이문", count: 1 },
  sh2: { gu: "분당구", area: "서현동", address: "성남시 분당구 서현동 88 서현마을 112동 603호", door: "여닫이문", count: 1 },
  sn1: { gu: "분당구", area: "수내동", address: "성남시 분당구 수내동 31-7 수내아파트 105동 904호", door: "여닫이문", count: 1 },
  cm1: { gu: "분당구", area: "정자동", address: "성남시 분당구 정자동 77-3 정자현대 303동 404호", door: "여닫이문", count: 1 },
  sn2: { gu: "분당구", area: "수내동", address: "성남시 분당구 수내동 52-1 수내푸른마을 205동 1002호", door: "여닫이문", count: 1 },
  yt1: { gu: "분당구", area: "야탑동", address: "성남시 분당구 야탑동 45-6 야탑아파트 201동 702호", door: "여닫이문", count: 1, installed: [2025, 10, 2] },
  yt2: { gu: "분당구", area: "야탑동", address: "성남시 분당구 야탑동 118 야탑현대 305동 1201호", door: "여닫이문", count: 1, installed: [2026, 3, 14] },
  im2: { gu: "분당구", area: "이매동", address: "성남시 분당구 이매동 304 이매청구 108동 1101호", door: "여닫이문", count: 1, installed: [2025, 10, 20] },
  bh1: { gu: "분당구", area: "백현동", address: "성남시 분당구 백현동 540 백현마을 512동 1203호", door: "여닫이문", count: 1, installed: [2026, 3, 14] },
  pg1: { gu: "분당구", area: "판교동", address: "성남시 분당구 판교동 665 판교마을 301동 502호", door: "여닫이문", count: 1, installed: [2025, 12, 20] },
} as const satisfies Record<string, House>;
export type HouseId = keyof typeof HOUSES;

// ── 작업 ────────────────────────────────────────────────
export type Work = "실측" | "시공" | "점검";
export type Job = {
  house: HouseId;
  work: Work;
  visit: Day;
  time: string;
  /** 방문 시간대(시) — 일정 겹침 계산용 [from, to) */
  range: [number, number];
  /** 진행 단계 날짜(예약 → 실측 → 견적 → 시공 → 완료 순으로 앞에서부터) */
  steps: Day[];
  /** 이 작업을 열 때의 작업 상세 상태 */
  state: string;
  /** 누른 줄 id 를 ?pick= 으로 실어 같은 표본을 연다 */
  pick?: boolean;
  /** 목록에 나오는 자리 */
  list?: "ongoing" | "done" | "gave-up";
  badge?: string;
  /** 정산 줄 id */
  pay?: string;
  /** 새 주문 수락으로 생긴 작업(수락 전에는 내 일정에 없다) */
  fromOffer?: boolean;
  /** 점검 요청을 받은 날 · 고객이 원하는 새 일정 · 포기 이유 · 완료 목록의 '마감됨' */
  asked?: Day;
  want?: Day;
  reason?: string;
  passed?: boolean;
  /** 점검의 보증 */
  warranty?: "in" | "out";
  /** 업체 소속으로 받은 작업 — 돈 칸을 그리지 않는다(DR-33) */
  company?: boolean;
};

export const JOBS = {
  // 오늘 9시 정자동 실측 → 견적 → 시공 제안(11.20) — 같은 집, 같은 문
  m1: { house: "jj1", work: "실측", visit: [11, 12], time: "오전 9시", range: [9, 10], steps: [[11, 10], [11, 12], [11, 12]], state: "arrival-day", list: "ongoing", badge: "default" },
  m1i: { house: "jj1", work: "시공", visit: [11, 20], time: "오전 10시", range: [10, 12], steps: [[11, 10], [11, 12], [11, 12]], state: "install-scheduled", want: [11, 25] },
  // 수락 화면(offer-preview)에서 고른 날짜 — 새 주문이 작업이 된 것
  m13: { house: "jj2", work: "실측", visit: [11, 13], time: "오후 1시 ~ 4시", range: [13, 16], steps: [[11, 10]], state: "default", list: "ongoing", badge: "default", fromOffer: true, want: [11, 18] },
  // 업체 소속으로 수락한 새 주문(offer-preview.company → success → [작업 보기] ?pick=) — 돈 칸 없음(DR-33)
  m13c: { house: "cm1", work: "실측", visit: [11, 13], time: "오후 1시 ~ 4시", range: [13, 16], steps: [[11, 10]], state: "default", pick: true, fromOffer: true, company: true },
  // 점검: 야탑동 11.13(A/S 수락 화면에서 고른 날) · 이매동 오늘 11시(보증 밖) · 백현동(보증 안 완료) · 판교동 지난 점검
  as13: { house: "yt1", work: "점검", visit: [11, 13], time: "오전 9시 ~ 12시", range: [9, 12], steps: [[11, 9]], state: "as-scheduled", list: "ongoing", badge: "as-scheduled", asked: [11, 9], warranty: "out" },
  // 수락한 점검 요청 종류별 작업(issue-report as-accepted → ?pick=) — 보증 안(야탑동 118 · 시공 2026.3.14) · 업체 소속(보증 밖 야탑동 45-6)
  as13w: { house: "yt2", work: "점검", visit: [11, 13], time: "오전 9시 ~ 12시", range: [9, 12], steps: [[11, 9]], state: "as-scheduled", pick: true, asked: [11, 9], warranty: "in" },
  as13c: { house: "yt1", work: "점검", visit: [11, 13], time: "오전 9시 ~ 12시", range: [9, 12], steps: [[11, 9]], state: "as-scheduled", pick: true, asked: [11, 9], warranty: "out", company: true },
  asNow: { house: "im2", work: "점검", visit: [11, 12], time: "오전 11시", range: [11, 12], steps: [[11, 10], [11, 12], [11, 12]], state: "as-arrival-day", list: "ongoing", badge: "as-scheduled", warranty: "out" },
  asIn: { house: "bh1", work: "점검", visit: [11, 11], time: "오후 3시", range: [15, 16], steps: [[11, 9], [11, 11], [11, 11]], state: "as-done-warranty", warranty: "in" },
  asPast: { house: "pg1", work: "점검", visit: [10, 28], time: "오전 10시", range: [10, 12], steps: [[10, 26], [10, 28], [10, 28]], state: "as-done-warranty", asked: [10, 26], warranty: "in" },
  // 오늘 오후 2시 서현동 시공
  sh1: { house: "sh1", work: "시공", visit: [11, 12], time: "오후 2시", range: [14, 15], steps: [[11, 3], [11, 5], [11, 7]], state: "install-arrival-day", list: "ongoing", badge: "install-scheduled" },
  // 마친 작업 · 포기한 작업 (정산 줄 p1 ~ p5)
  d1: { house: "jj3", work: "시공", visit: [11, 8], time: "오전 10시", range: [10, 12], steps: [[10, 28], [10, 30], [11, 2], [11, 8], [11, 8]], state: "done", pick: true, list: "done", pay: "p1" },
  d2: { house: "gm1", work: "실측", visit: [11, 6], time: "오전 10시", range: [10, 12], steps: [[11, 4], [11, 6]], state: "quote-expired", pick: true, list: "done", pay: "p2", passed: true },
  d3: { house: "im1", work: "시공", visit: [11, 3], time: "오전 10시", range: [10, 12], steps: [[10, 22], [10, 24], [10, 27], [11, 3], [11, 3]], state: "done", pick: true, list: "done", pay: "p3" },
  d4: { house: "sh2", work: "시공", visit: [11, 2], time: "오전 10시", range: [10, 12], steps: [[10, 20], [10, 22], [10, 26], [11, 2], [11, 2]], state: "done", pick: true, list: "done", pay: "p4" },
  d5: { house: "sn1", work: "시공", visit: [10, 30], time: "오전 10시", range: [10, 12], steps: [[10, 18], [10, 20], [10, 24], [10, 30], [10, 30]], state: "done", pick: true, pay: "p5" },
  g1: { house: "sn2", work: "시공", visit: [11, 1], time: "오전 10시", range: [10, 12], steps: [[10, 28]], state: "abandoned", pick: true, list: "gave-up", reason: "고객 일정" },
} as const satisfies Record<string, Job>;
export type JobId = keyof typeof JOBS;

export const house = (j: Job) => HOUSES[j.house] as House;
export const doorOf = (j: Job) => `${house(j).door} ${house(j).count}짝`;
export const areaOf = (j: Job) => `성남시 ${house(j).gu} ${house(j).area}`;
export const kindOf = (w: Work): "measure" | "install" | "as" => (w === "실측" ? "measure" : w === "시공" ? "install" : "as");
export const jobs = JOBS as Record<string, Job>;

// ── 정산 줄 — 금액 = 총액 − 수수료(15%) − 빼는 돈. 합계 · 알림 · 상세가 모두 여기서 계산한다 ──
export type PayRow = { job: JobId; gross: number; deduction: number; item?: string; no: string; status: "scheduled" | "paid" | "hold"; payDate: Day | null; paidDate: Day | null; holdSince?: Day };
export const PAYS: Record<string, PayRow> = {
  p1: { job: "d1", gross: 110000, deduction: 10000, item: "미리 받은 실측비", no: "2511-0087", status: "scheduled", payDate: [12, 5], paidDate: null },
  p2: { job: "d2", gross: 40000, deduction: 0, no: "2511-0079", status: "scheduled", payDate: [12, 5], paidDate: null },
  p3: { job: "d3", gross: 160000, deduction: 10000, item: "미리 받은 실측비", no: "2511-0071", status: "paid", payDate: [11, 10], paidDate: [11, 10] },
  p4: { job: "d4", gross: 120000, deduction: 4000, item: "미리 받은 실측비", no: "2511-0066", status: "paid", payDate: [11, 5], paidDate: [11, 5] },
  p5: { job: "d5", gross: 100000, deduction: 11000, item: "미리 받은 실측비", no: "2510-0064", status: "hold", payDate: null, paidDate: null, holdSince: [11, 5] },
};
export const feeOf = (p: PayRow) => Math.round((p.gross * FEE_RATE) / 100);
export const netOf = (p: PayRow) => p.gross - feeOf(p) - p.deduction;
export const netText = (id: string) => won(netOf(PAYS[id]));
export const sumBy = (status: PayRow["status"]) => Object.values(PAYS).filter((p) => p.status === status).reduce((n, p) => n + netOf(p), 0);

// ── 교육 — 이수일 ≤ 그 문 종류의 첫 시공일 ──
export type Course = { id: string; door: string | null; name: string; done: Day | null };
export const COURSES: Course[] = [
  { id: "c3", door: "미닫이문", name: "미닫이문 시공 교육", done: [10, 24] },
  { id: "c1", door: "여닫이문", name: "여닫이문 시공 교육", done: [10, 22] },
  { id: "c2", door: null, name: "실측 기본 교육", done: [10, 14] },
  { id: "c4", door: "폴딩도어", name: "폴딩도어 시공 교육", done: null },
];
/** 교육 신청 표본 — 아직 안 받은 교육. 시공 일정과 겹치지 않는 날 */
export const TRAINING_APPLIED = { course: "c4", day: [11, 24] as Day, time: "오전 10시", place: "분당 교육장" };
export const trainingTodo = () => COURSES.filter((c) => !c.done);
/** 안 받은 교육 이름 중 '… 교육' 앞부분 — 새 주문이 요구하는 교육(offer-preview.fail-skill) */
export const requiredTraining = () => trainingTodo()[0].name.replace(/ 교육$/, "");

// ── 새 주문(offer-preview) — 수락하면 m13 작업이 된다 ──
export const ORDER = { work: "실측" as Work, accepted: "m13" as JobId, distance: "6.4", seconds: 872, amount: PAYOUT.job };

// ── 알림 — 금액 · 시각은 해당 정산 줄 · 일정에서 가져온다 ──
export const NOTIF_EVENTS = {
  paid: { pay: "p3" },
  hold: { pay: "p5" },
  scheduled: { pay: "p1" },
  // 견적 소식 — 구미동 실측(d2): 실측 11.6 → 견적 결과 11.7 → 결제 기한 마감 11.9. 정자동 시공(d1): 견적 결제 11.2
  quoteResult: { job: "d2" as JobId, day: [11, 7] as Day },
  quoteExpired: { job: "d2" as JobId, day: [11, 9] as Day },
  quotePaid: { job: "d1" as JobId, day: [11, 2] as Day },
};
/** 점검 요청의 증상(고객이 말한 내용) — 작업 상세 요청 내용 · 점검 처리 증상 메모가 같이 읽는다 */
export const AS_SYMPTOM = "문이 닫힐 때 아래쪽이 바닥에 끌려요";

// ── 동의 · 실측 기록 ──
/** 점검 때 다시 쓰는 동의 = 그 집을 시공할 때 받은 동의의 날짜 */
export const consentReusedDate = () => ymdLabel(HOUSES.im2.installed);
/** 실측 입력값(문 하나의 위 · 가운데 · 아래) — measure-flow 와 실측 기록(record-view)이 같이 읽는다 */
export const MEASURE_DIMS: Record<string, string> = { "top-width": "900", "top-height": "2100", "middle-width": "902", "middle-height": "2101", "bottom-width": "899", "bottom-height": "2100" };
/** 실측 기록의 작업 = 오늘 실측(m1) — 문 수는 그 집의 문 수 */
export const MEASURE_RECORD_JOB: JobId = "m1";
export const measureRecordDimensions = () => (["top", "middle", "bottom"] as const).map((k, i) => ({ point: ["위", "가운데", "아래"][i], width: Number(MEASURE_DIMS[`${k}-width`]), height: Number(MEASURE_DIMS[`${k}-height`]) }));

// ── 작업 상세 상태 → 표본 작업 ──
type Rule = { re: RegExp; sample: JobId; tl: JobId; n: number; want?: Day };
/** 앞에서부터 처음 맞는 줄. sample = 지역 · 문 · 작업 종류를 가져올 작업 · tl = 방문일 · 시각 · 단계 날짜를 가져올 작업 · n = 단계 날짜 수 */
export const RULES: Rule[] = [
  { re: /^(done|company-done)$/, sample: "d1", tl: "d1", n: 5 },
  { re: /^(install-arrival-day|offline-install-arrival-day|installing|confirm-waiting|install-submit-.*|offline-installing)$/, sample: "sh1", tl: "sh1", n: 3 },
  { re: /^(install-scheduled-reschedule|reschedule-requested)$/, sample: "m1i", tl: "m1i", n: 3, want: [11, 25] },
  // 시공 제안이 마감된 상태의 '실측한 날' 은 실측 날(11.12) — 시공 후보일(11.20)이 아니다
  { re: /^install-offer-expired$/, sample: "m1i", tl: "m1", n: 3 },
  { re: /^(install-offer|company-install-offer|install-accepting|product-preparing|install-scheduled)$/, sample: "m1i", tl: "m1i", n: 3 },
  // 견적 마감은 구미동 실측(d2 · 정산 p2 34,000원)의 이야기 — ?pick 없이 열어도 정자동 오늘 실측에 붙이지 않는다
  { re: /^quote-expired$/, sample: "d2", tl: "d2", n: 2 },
  { re: /^(quote-waiting|submit-(pending|failed|reconfirm|cancelled))$/, sample: "m1", tl: "m1", n: 2 },
  { re: /^(arrival-day|measuring|offline-arrival-day|offline-measuring)$/, sample: "m1", tl: "m1", n: 1 },
  { re: /^flag-(dispute|consent-refused|ops-check)$/, sample: "m1", tl: "m1", n: 1 },
  { re: /^flag-reschedule$/, sample: "m13", tl: "m13", n: 1, want: [11, 18] },
  { re: /^as-done-warranty$/, sample: "asIn", tl: "asIn", n: 3 },
  { re: /^(as-done|company-as-done)$/, sample: "asNow", tl: "asNow", n: 3 },
  { re: /^as-scheduled$/, sample: "as13", tl: "as13", n: 1 },
  { re: /^(as-|company-as-|offline-as-)/, sample: "asNow", tl: "asNow", n: 1 },
  // 그 밖(방문 예정 default · abandoned · cancelled …)은 수락한 새 주문
  { re: /.*/, sample: "m13", tl: "m13", n: 1 },
];
export const ruleFor = (state: string) => RULES.find((r) => r.re.test(state))!;

/** 오늘부터 그날까지 남은 일 수 */
export const daysUntil = (d: Day) => -daysAgo(d);
/** 자세한 주소는 방문 전날부터 보인다 — 방문일 − 1일 > 오늘 이면 숨김. 모든 상태가 같은 규칙 */
export const addressHidden = (visit: Day) => daysUntil(visit) > 1;

/** 받을 돈이 없거나 보이지 않는 상태 — 업체 소속(DR-33) · 포기 · 취소 · 제출 취소 · 시공 제안 마감 */
const NO_PAY = /^(company-|abandoned$|cancelled$|install-offer-expired$)|submit-cancelled$/;
/** 작업 상세 '이 작업으로 받는 돈' — 그 상태 작업의 원장 값. 받을 돈이 없으면 null(칸을 그리지 않는다) */
export function payoutFor(state: string, pick?: string | null): string | null {
  if (NO_PAY.test(state)) return null;
  // 누른 줄(수락한 점검 요청)의 작업이 업체 소속 · 보증 안이면 돈 칸 없음
  const pj = pick ? jobs[pick] : undefined;
  if (pj && pj.state === state && (pj.company || (pj.work === "점검" && pj.warranty === "in"))) return null;
  if (state === "quote-expired") return netText("p2");
  if (state === "done") return netText(jobs.d1.pay!);
  const j = jobs[ruleFor(state).sample];
  if (j.work === "점검") return j.warranty === "in" ? null : PAYOUT.as;
  return PAYOUT.job;
}

/** 쉬는 기간 후보 날짜의 겹치는 작업 수 — 일정 화면(myVisits)과 같은 기준: 진행 중 목록의 작업 중 앞으로(오늘 포함) 방문이 잡힌 것 — 수락해서 목록에 들어온 정자동 실측(m13)도 센다 */
export const jobsOn = ([m, d]: Day) => Object.values(jobs).filter((j) => j.list === "ongoing" && j.visit[0] === m && j.visit[1] === d && daysUntil(j.visit) >= 0).length;

/** 내 일정 — 새 주문 날짜 후보의 '겹쳐요' 는 여기서 계산한다(수락 전 새 주문 자신은 뺀다) */
export const myVisits = () => Object.values(jobs).filter((j) => j.list === "ongoing" && !j.fromOffer).map((j) => ({ day: j.visit, range: j.range }));

/** 진행 중 · 완료 · 포기 줄 */
export const listOf = (tab: "ongoing" | "done" | "gave-up") => (Object.entries(jobs) as [string, Job][]).filter(([, j]) => j.list === tab);
export const ONGOING_JOBS = listOf("ongoing");
/** 업체 소속 정산의 '마친 작업' — 업체용 상태(company-done)로 여는 마친 시공만. 금액은 보이지 않는다(DR-33) */
export const COMPANY_DONE: JobId[] = ["d1", "d3", "d4"];
