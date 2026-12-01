// 4묶음(login · onboarding · signup-review · permission-guide · app-gate) 목업 값 — 이름 · 번호 · 시각 · 버전처럼 문구 키가 없는 값 (src/mocks 는 문구 검사 제외)
// 화면은 이 응답만 보고 상태를 그린다. 상태별 시나리오(loading · error 포함)는 아래 bundle4Scenarios.
import { delay, http, HttpResponse, type JsonBodyType, type RequestHandler } from "msw";

const login = {
  phone: "010-1234-5678",
  timer: "2분 41초",
  // 인증번호를 틀린 상태로 열면 이 값이 칸에 들어 있다
  failedCode: "482910",
  // 이 값으로 인증번호를 확인하면 '달라요'
  wrongCode: "000000",
  // 이 번호로 끝나는 번호는 가입 전 번호
  unregisteredTail: "0000",
};

const onboarding = { arts: ["onboarding-order", "onboarding-field", "onboarding-pay"] };

const signup = {
  banks: ["신한은행", "국민은행", "우리은행", "하나은행", "농협은행"],
  bank: "신한은행",
  regions: ["성남시 분당구", "성남시 수정구", "성남시 중원구", "용인시 수지구"],
  region: "성남시 분당구",
  company: "한울도어",
  number: "123-45-67890",
  training: "여닫이문 시공 교육",
  bankShort: "신한은행",
  last: "1234",
  accountNo: "110-482-331234",
  holder: "김도어",
  businessFile: "사업자등록증.jpg",
  trainingFile: "교육이수증.jpg",
  fixReason: "교육 이수증의 이름이 흐리게 찍혀서 읽을 수 없어요",
  rejectReason: "사업자등록증의 대표자 이름이 달라요",
  reapplyDate: "11월 24일",
  // 이 사업자등록번호는 서류와 달라 확인에 실패한다
  failNumber: "0000000000",
};

const permission = { on: ["location"], items: ["notification", "camera", "location"] };

const gate = {
  current: "1.2.0", latest: "1.3.0",
  start: "오늘 오후 11시", end: "내일 오전 2시",
  hours: "평일 오전 9시 ~ 오후 6시",
  effective: "2026년 12월 1일",
};

export function bundle4Data(screen: string, state: string): Record<string, unknown> | null {
  if (screen === "login") return { ...login, state };
  if (screen === "onboarding") return onboarding;
  if (screen === "signup-review") return signup;
  if (screen === "permission-guide") return permission;
  if (screen === "app-gate") return gate;
  return null;
}

/** 화면 id → 상태 id → 그 상태를 만드는 msw 핸들러 (data.ts 의 screenView 를 쓴다) */
export function bundle4Scenarios(view: (screen: string, state: string) => JsonBodyType): Record<string, Record<string, RequestHandler[]>> {
  const ok = (screen: string, state: string) => http.get(`/api/screens/${screen}`, () => HttpResponse.json(view(screen, state)));
  const loading = (screen: string) => http.get(`/api/screens/${screen}`, async () => { await delay("infinite"); return HttpResponse.json({}); });
  const error = (screen: string) => http.get(`/api/screens/${screen}`, () => new HttpResponse(null, { status: 500 }));
  const build = (screen: string, states: string[], special: Record<string, RequestHandler> = {}) =>
    Object.fromEntries(states.map((s) => [s, [special[s] ?? ok(screen, s)]]));
  const spec = (screen: string) => ({ loading: loading(screen), error: error(screen) });
  return {
    login: build("login", ["splash", "default", "code-sent", "code-failed", "not-registered", "loading", "error", "offline"], spec("login")),
    onboarding: build("onboarding", ["default", "step-2", "step-3"]),
    "signup-review": build("signup-review", ["terms", "default", "business", "verifying", "verify-failed", "training", "account", "company-member", "region", "confirm", "reviewing", "needs-fix", "rejected", "approved", "loading", "error", "offline"], spec("signup-review")),
    "permission-guide": build("permission-guide", ["default", "denied"]),
    "app-gate": build("app-gate", ["default", "maintenance", "session-expired", "account-suspended", "terms-update"]),
  };
}
