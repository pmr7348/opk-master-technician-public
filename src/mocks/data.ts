// msw 가 내려주는 가짜 데이터 — 화면은 이 응답만 보고 그린다 (src/mocks 는 문구 검사 제외)
import { bundle3Data } from "./bundle3.ts";
import { PAYOUT } from "./payout.ts";
import { dayLabel, jobTimeline, orderSlotsFromSchedule, slotsAfter } from "./timeline.ts";
import { bundle4Data } from "./bundle4.ts";
import { bundle6Data } from "./bundle6.ts";
import { bundle5Data } from "./bundle5.ts";
import { pickFor, pickParam } from "./picks.ts";
import { ACCEPT_LIMIT, AS_SYMPTOM, addressHidden, TODAY, areaOf, payoutFor, doorOf, house, jobs, netText, md, ORDER, PAYS, requiredTraining, ruleFor, sumBy, trainingTodo } from "./ledger.ts";
const sumText = (s: "scheduled" | "paid") => sumBy(s).toLocaleString("en-US");
export type ScreenResponse = {
  view: string;
  vars: Record<string, string | number>;
  /** 행 라벨(row.* · label.*)에 붙는 값 */
  values: Record<string, string>;
  /** 마감까지 남은 초 (없으면 0) */
  seconds: number;
  /** 사진 칸: 찍은 장수 */
  photoDone: number;
  /** 고객이 원하는 방문 날짜 */
  slots: { date: string; time: string; clash: boolean }[];
  /** 화면별 데이터 (새로 조립한 화면이 읽는다) */
  data: Record<string, unknown>;
};

const baseVars: Record<string, string | number> = {
  name: "김도어", phone: "010-1234-5678", time: "14분 32초", work: ORDER.work, area: areaOf(jobs[ORDER.accepted]), distance: ORDER.distance,
  amount: ORDER.amount, count: 3, company: "한울도어", gross: "100,000", fee: "15,000", place: "현관", dateTime: "11월 13일 금요일 오후 1시 ~ 4시",
  date: "11월 13일 금요일", max: ACCEPT_LIMIT, training: requiredTraining(), years: 5, before: "85,000", after: "92,000", total: 5, n: 1, point: "문틀 안쪽",
  diff: "+7,000", done: 2, left: 3, slot: "정면", type: "문틀 파손", from: "11월 14일", to: "11월 18일", reason: "고객 일정", grade: "일반",
  days: 3, jobs: 4, minutes: 3, seconds: 45, state: "방문 예정", dong: house(jobs[ORDER.accepted]).area,
};

const values: Record<string, string> = {
  door: "여닫이문", size: "900×2100mm", remove: "철거 필요", housing: "아파트",
      "remove-yes": "철거 필요", "remove-no": "철거 없음",
  address: house(jobs.m1).address, "address-hidden": "방문 전날부터 보여요", scheduled: "85,000원", paid: "120,000원", hold: "0원",
};

const stepOf = (s: string) => (/^site/.test(s) ? 2 : /^dimension/.test(s) ? 3 : /^photos/.test(s) ? 4 : s === "proposal" ? 5 : /^(quote|submit)/.test(s) ? 6 : 1);
const photoOf = (s: string) =>
  s === "photos" || s === "after-photos" || s === "as-after-photos" ? 5 : /incomplete|partial|pending/.test(s) ? 3 : /^(after|as-after)/.test(s) ? 4 : 2;

/** 일정 변경 요청 상태 — 고객이 원하는 새 날짜는 지금 일정과 다른 날 */
function wantVars(screen: string, state: string): Record<string, string> {
  if (screen !== "job-detail") return {};
  const w = jobTimeline(state, /^(as-|company-as-)|^offline-as-/.test(state)).want;
  return w ? { date: dayLabel(...w) } : {};
}

/** 작업 상세 표본 — 작업 종류(실측 · 시공 · 점검) · 지역 · 문 · 상세 주소는 그 상태의 단계에서 정한다. 목록 · 일정의 같은 작업과 같은 값
 *  (점검 예정 = 야탑동 11.13 · 점검 당일 이후 = 이매동 오늘 오전 11시 · 오늘 시공 = 서현동 미닫이문 오후 2시 · 그 밖의 시공 = 정자동 · 실측 = 정자동) */
export function jobSample(state: string) {
  const pk = pickFor(state);
  const j = pk ? { work: pk.work as string, area: `성남시 ${pk.gu} ${pk.area}`, address: pk.address, door: pk.door } : jobSampleBase(state);
  const [doorName, count] = j.door.split(" ");
  return { ...j, doorName, count: Number(count.replace(/\D/g, "")) };
}
function jobSampleBase(state: string) {
  const j = jobs[ruleFor(state).sample];
  return { work: j.work as string, area: areaOf(j), address: house(j).address, door: doorOf(j) };
}

export function screenView(screen: string, state: string): ScreenResponse {
  const photoDone = photoOf(state);
  const total = screen === "install-flow" ? 4 : 5;
  const seconds = screen === "offer-preview" || /install-offer/.test(state) ? (state === "expired" || state === "install-offer-expired" ? 0 : screen === "offer-preview" ? 872 : 3300) : 0;
  return {
    view: state,
    vars: { ...baseVars, ...(screen === "job-detail" ? (({ work, area }) => ({ work, area }))(jobSample(state)) : {}), ...wantVars(screen, state), n: stepOf(state), total: screen === "measure-flow" && /^(default|consent|site|dimension|photos|proposal|quote|submit)/.test(state) ? 6 : total, done: photoDone, left: Math.max(0, total - photoDone) },
    values,
    seconds,
    photoDone,
    data: screenData(screen, state),
    slots: [
      { date: "11월 13일 금요일", time: "오후 1시 ~ 4시", clash: false },
      { date: "11월 15일 일요일", time: "오후 2시", clash: true },
      { date: "11월 17일 화요일", time: "오전 9시", clash: false },
    ],
  };
}

export const customerPhotos = ["/assets/photos/photo-pair1-before.jpg", "/assets/photos/photo-pair2-before.jpg", "/assets/photos/sample-doorway-a.png", "/assets/photos/sample-doorway-b.png", "/assets/photos/photo-measure1.jpg"];

const orderSlots = orderSlotsFromSchedule();

/** 화면별 응답 데이터 — 문구가 아니라 값(이름 · 시각 · 장소 · 금액)이다 */
function screenData(screen: string, state: string): Record<string, unknown> {
  const b3 = bundle3Data(screen, state);
  if (b3) return b3;
  const b5 = bundle5Data(screen, state);
  if (b5) return b5;
  const b6 = bundle6Data(screen, state);
  if (b6) return b6;
  const b4 = bundle4Data(screen, state);
  if (b4) return b4;
  if (screen === "home") {
    const company = state === "company";
    const none = state === "empty" || state === "pre-approval";
    return {
      resting: state === "resting",
      company,
      today: none ? [] : [{ time: jobs.m1.time, work: jobs.m1.work, area: areaOf(jobs.m1), door: doorOf(jobs.m1), leftHours: 2 }],
      order: none || state === "resting" ? null : { work: ORDER.work, area: areaOf(jobs[ORDER.accepted]), distance: ORDER.distance, door: doorOf(jobs[ORDER.accepted]), amount: ORDER.amount, seconds: ORDER.seconds },
      todos: none || company ? [] : [
        { kind: "quote-unsent", icon: "clock", action: "open-failed-submit" },
        { kind: "reschedule", icon: "schedule", action: "open-job-detail" },
        { kind: "document", icon: "certificate", action: "" },
        { kind: "quote-kept", icon: "clock", action: "open-failed-submit" },
      ],
      installOffer: none || company ? null : { area: house(jobs.m1i).area, work: jobs.m1i.work, door: doorOf(jobs.m1i), seconds: 3300 },
      asRequest: none || company ? null : { area: "영통동", work: "점검", door: "여닫이문 1짝", seconds: 2400 },
      settlement: company ? { count: 3 } : none ? null : { scheduled: sumText("scheduled"), paid: sumText("paid"), nextPay: md(PAYS.p1.payDate!) },
      review: ["business", "training", "account"],
      reviewCurrent: 1,
    };
  }
  if (screen === "offer-preview") {
    return {
      slots: orderSlots,
      chosenId: "s2",
      // 교육이 모자라 못 받는 주문(fail-skill)은 아직 안 받은 교육의 문 종류 — 그 밖에는 수락하면 m13 작업이 되는 주문
      door: state === "fail-skill" ? `${trainingTodo()[0].door} 1짝` : doorOf(jobs[ORDER.accepted]),
      size: "약 900×2100mm",
      remove: true,
      housing: "아파트",
      workKind: "measure-install",
      housingKind: "apartment",
      place: ["현관 앞 문틀", "거실 쪽 문틀"],
      photos: ["/assets/photos/photo-pair1-before.jpg", "/assets/photos/photo-pair2-before.jpg"],
      proposeSlots: [
        { id: "p1", day: "11월 18일", weekday: "수요일", time: "오전 9시 ~ 12시", clash: false },
        { id: "p2", day: "11월 19일", weekday: "목요일", time: "오후 1시 ~ 4시", clash: false },
      ],
      payout: 85000, gross: "100,000", fee: "15,000", payoutText: PAYOUT.job,
      dong: house(jobs[ORDER.accepted]).area, company:state === "company" ? "한울도어" : "",
    };
  }
  if (screen === "job-detail") {
    // 진행 단계 — 작업(예약 · 실측 · 견적 · 시공 · 완료) 또는 점검(예약 · 점검 · 완료). step 이 단계 수와 같으면 모두 끝난 것
    const as = /^(as-|company-as-)|^offline-as-/.test(state);
    const doneAll = /^(done|company-done|as-done|as-done-warranty|company-as-done)$/.test(state);
    const tl = jobTimeline(state, as);
    const sample = jobSample(state);
    const step = as ? (doneAll ? 3 : 1) : doneAll ? 5 : /^(install|product|confirm|company-install|reschedule-requested|offline-install)/.test(state) ? 3 : /^(quote|submit)/.test(state) ? 2 : 1;
    return {
      flow: as ? "as" : "job",
      step,
      stepDates: tl.steps,
      noShow: { attempts: 2, minutes: 15 },
      // 실측을 마친 뒤 마감된 표본만 실측비가 있다(실측 전 취소 표본은 없음)
      measureFee: state === "quote-expired" ? pickFor(state)?.pay ?? netText("p2") : null,
      giveUpReasons: [{ id: "schedule", label: "일정이 맞지 않아요" }, { id: "distance", label: "거리가 너무 멀어요" }, { id: "other", label: "그 밖의 사정이 있어요" }],
      date: dayLabel(...tl.visit),
      time: tl.time,
      area: sample.area,
      address: sample.address, // 방문 전날 뒤(주소 가림 안내가 없는 상태)에 보이는 상세 주소
      door: sample.door,
      size: "약 900×2100mm",
      // 점검은 고객이 말한 증상(원장) · 그 밖은 철거 여부
      request: as ? AS_SYMPTOM : null,
      payoutText: payoutFor(state, pickParam()) === null ? null : pickFor(state)?.pay ?? payoutFor(state, pickParam()),
      addressHidden: addressHidden(tl.visit),
      today: [2026, ...TODAY],
      slots: slotsAfter(tl.visit),
    };
  }
  return {};
}
