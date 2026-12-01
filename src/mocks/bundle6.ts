// 6묶음(notices · support · chat · record-view · app-settings · withdraw · legal-doc) 목업 값 — 이름 · 날짜 · 번호 · 사진 경로처럼 문구 키가 없는 값 (src/mocks 는 문구 검사 제외)
// 화면은 이 응답만 보고 상태를 그린다. 상태별 시나리오(loading · error 포함)는 아래 bundle6Scenarios.
import { ONGOING_COUNT, SCHEDULED_PAY_COUNT } from "./bundle3.ts";
import { house, jobs, md, measureRecordDimensions } from "./ledger.ts";
import { delay, http, HttpResponse, type JsonBodyType, type RequestHandler } from "msw";

const hours = "평일 오전 9시 ~ 오후 6시";

const legal = { doc: "terms", effective: "2026년 11월 1일" };

const noticeList = [
  { id: 1, title: "11월 정산 일정 안내", date: "11월 10일", category: "settlement", pinned: true, unread: true },
  { id: 2, title: "새 교육 일정이 열렸어요", date: "11월 7일", category: "training", unread: true },
  { id: 3, title: "서비스 점검이 있어요", date: "11월 3일", category: "service" },
  { id: 4, title: "개인정보 처리방침이 바뀌어요", date: "10월 28일", category: "policy" },
  { id: 5, title: "추석 연휴 정산 안내", date: "10월 2일", category: "settlement" },
];
const noticeBody: Record<number, string[]> = {
  1: ["11월 정산은 12월 5일에 지급돼요. 지급일에 맞춰 정산 화면에서 받을 돈을 확인할 수 있어요.", "궁금한 점은 운영팀 문의로 남겨 주세요."],
  2: ["이번 달 새 교육 일정이 열렸어요. 마이 화면의 교육에서 신청할 수 있어요.", "정원이 차면 일찍 마감될 수 있어요."],
  3: ["11월 14일 새벽에 서비스 점검이 있어요. 점검 중에는 앱을 쓸 수 없어요.", "진행 중인 작업은 기기에 그대로 남아요."],
  4: ["12월 1일부터 바뀐 개인정보 처리방침이 적용돼요.", "자세한 내용은 앱 설정에서 확인할 수 있어요."],
  5: ["추석 연휴 전에 지급일이 앞당겨져요.", "정산 화면에서 지급 예정일을 확인해 주세요."],
};
const notices = (state: string) => ({
  list: state === "empty" ? [] : noticeList.map((n) => ({ ...n, body: noticeBody[n.id] })),
});

const inquiries = [
  { id: 1, type: "settlement", date: "11월 8일", answered: false },
  { id: 2, type: "app", date: "11월 1일", answered: true },
];
const support = (state: string) => ({
  hours,
  inquiries: state === "empty" ? [] : inquiries,
  // 문의할 수 있는 작업 = 오늘 시공(sh1) · 마친 시공(d1) — 작업 목록에 있는 작업
  jobs: (["sh1", "d1"] as const).map((id) => ({ work: `${house(jobs[id]).door} 시공`, area: house(jobs[id]).area, date: md(jobs[id].visit) })),
  maxBody: 500,
  // 문의 내역 한 건 한 건의 상세 — 답변 대기(1)는 답이 없고 답변 완료(2)는 답이 있다
  details: {
    1: { question: "이번 달 정산 금액이 달라요. 어디서 확인할 수 있나요?", answer: "" },
    2: { question: "카메라가 켜지지 않아요. 어떻게 해야 하나요?", answer: "카메라 권한을 확인해 주세요. 기기 설정에서 켤 수 있어요. 그래도 안 되면 알려 주세요." },
  } as Record<number, { question: string; answer: string }>,
});

// 채팅 표본 — default 계열은 '오늘 오후 2시 시공'(schedule · job-list 의 j2 = 서현동 미닫이문 1짝)의 대화,
// closed 는 이미 끝난 작업(작업 목록 완료 c3 = 이매동 시공 11월 3일 · 7일 지남)의 대화다
const chat = (state: string) => state === "closed" ? {
  work: `${house(jobs.d3).door} 시공`, area: house(jobs.d3).area, now: "오후 5:10", days: 7,
  messages: [
    { id: 1, mine: false, body: "시공 잘 마무리됐네요, 고생하셨어요", time: "오후 4:40" },
    { id: 2, mine: true, body: "감사합니다. 쓰시다 불편하면 편하게 말씀해 주세요", time: "오후 4:42", read: true },
    { id: 3, mine: false, body: "네, 문이 부드럽게 닫혀서 좋아요", time: "오후 4:45" },
  ],
} : {
  work: `${house(jobs.sh1).door} 시공`, area: house(jobs.sh1).area, now: "오전 9:16", days: 7,
  messages: state === "empty" ? [] : [
    { id: 1, mine: false, body: "오늘 오후에 오시는 거 맞죠?", time: "오전 9:12" },
    { id: 2, mine: true, body: "네, 2시쯤 도착할게요", time: "오전 9:14", read: state !== "send-failed" },
    state === "send-failed"
      ? { id: 3, mine: true, body: "현관 비밀번호 알려 주실 수 있나요?", time: "오전 9:15", failed: true }
      : { id: 3, mine: false, body: "알겠습니다", time: "오전 9:15" },
  ],
};

const pair1 = "/assets/photos/photo-pair1-before.jpg";
const pair2 = "/assets/photos/photo-pair2-before.jpg";
const after1 = "/assets/photos/photo-pair1-after.jpg";
const record = {
  // 그 작업(MEASURE_RECORD_JOB)의 문 하나를 위 · 가운데 · 아래에서 잰 값 — measure-flow 입력값과 같은 원장 값
  dimensions: measureRecordDimensions(),
  // 같은 사진의 가림 수는 목록 칩과 크게 보기 창이 이 값 하나를 함께 읽는다 (pv-108)
  measure: [
    { id: "front", slot: "front", src: pair1, masked: 1 },
    { id: "left", slot: "left", src: pair2, masked: 2 },
    { id: "right", slot: "right", src: pair2, masked: 1 },
    { id: "ceiling", slot: "ceiling", src: pair1, masked: 1 },
    { id: "floor", slot: "floor", src: pair1, masked: 1 },
  ],
  before: [
    { id: "before-front", slot: "front", src: pair1, masked: 1 },
    { id: "before-left", slot: "left", src: pair2, masked: 2 },
    { id: "before-right", slot: "right", src: pair2, masked: 1 },
    { id: "before-ceiling", slot: "ceiling", src: pair1, masked: 1 },
    { id: "before-floor", slot: "floor", src: pair1, masked: 1 },
  ],
  after: [
    { id: "after-front", slot: "front", src: after1, masked: 1 },
    { id: "after-open", slot: "open", src: after1, masked: 1 },
    { id: "after-closed", slot: "closed", src: after1, masked: 1 },
    { id: "after-hardware", slot: "hardware", src: after1, masked: 0 },
  ],
  asBefore: [{ id: "as-before", slot: "before", src: pair2, masked: 1 }],
  asAfter: [{ id: "as-after", slot: "after", src: after1, masked: 1 }],
  videoTime: "0:12",
  written: "고객이 촬영에 동의하지 않아 치수와 상태를 글로 남겼어요. 문 크기 900 x 2100, 벽 상태 양호.",
  asNote: "도어클로저를 새 부품으로 바꾸고 문이 부드럽게 닫히는지 확인했어요.",
};

const settings = {
  // 새 주문 · 작업은 업무에 필수라 끌 수 없다(켜짐 고정) — 나머지 넷은 바꿀 수 있다
  switches: { reschedule: true, settlement: true, notice: true, sound: true, vibration: true },
  name: "김도어", phone: "010-1234-5678",
  notifyFrom: "오전 8시", notifyTo: "오후 8시",
  pushBlocked: false,
};

const withdraw = { jobs: ONGOING_COUNT, payments: SCHEDULED_PAY_COUNT, date: "12월 5일", company: "한울도어", years: 5 };

export function bundle6Data(screen: string, state: string): Record<string, unknown> | null {
  if (screen === "legal-doc") return legal;
  if (screen === "notices") return notices(state);
  if (screen === "support") return support(state);
  if (screen === "chat") return chat(state);
  if (screen === "record-view") return record;
  if (screen === "app-settings") return { ...settings, pushBlocked: state === "push-blocked" };
  if (screen === "withdraw") return withdraw;
  return null;
}

/** 화면 id → 상태 id → 그 상태를 만드는 msw 핸들러 (data.ts 의 screenView 를 쓴다) */
export function bundle6Scenarios(view: (screen: string, state: string) => JsonBodyType): Record<string, Record<string, RequestHandler[]>> {
  const ok = (screen: string, state: string) => http.get(`/api/screens/${screen}`, () => HttpResponse.json(view(screen, state)));
  const loading = (screen: string) => http.get(`/api/screens/${screen}`, async () => { await delay("infinite"); return HttpResponse.json({}); });
  const error = (screen: string) => http.get(`/api/screens/${screen}`, () => new HttpResponse(null, { status: 500 }));
  const build = (screen: string, states: string[], special: Record<string, RequestHandler> = {}) =>
    Object.fromEntries(states.map((s) => [s, [special[s] ?? ok(screen, s)]]));
  const spec = (screen: string) => ({ loading: loading(screen), error: error(screen) });
  return {
    "legal-doc": build("legal-doc", ["default", "loading", "error", "offline"], spec("legal-doc")),
    notices: build("notices", ["default", "notice-detail", "loading", "empty", "error", "offline"], spec("notices")),
    support: build("support", ["default", "empty", "inquiry-form", "inquiry-submitted", "inquiry-detail", "loading", "error", "offline"], spec("support")),
    chat: build("chat", ["default", "empty", "send-failed", "closed", "loading", "error", "offline"], spec("chat")),
    "record-view": build("record-view", ["default", "install-record", "as-record", "written-only", "loading", "error", "offline"], spec("record-view")),
    "app-settings": build("app-settings", ["default", "push-blocked", "error", "offline"], { error: error("app-settings") }),
    withdraw: build("withdraw", ["default", "blocked", "blocked-settlement", "company", "done", "loading", "error", "offline"], spec("withdraw")),
  };
}
