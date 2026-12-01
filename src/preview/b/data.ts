// 시안용 임시 데이터 — 숫자끼리 서로 맞춘다 (ui-detail I). 실제 문구는 content.json
export type Job = { id: string; time: string; work: string; area: string; door: string };
export const week = [
  { d: 9, w: "일" }, { d: 10, w: "월" }, { d: 11, w: "화" }, { d: 12, w: "수" }, { d: 13, w: "목" }, { d: 14, w: "금" }, { d: 15, w: "토" },
];
export const today = 12;
export const jobsByDay: Record<number, Job[]> = {
  10: [{ id: "j0", time: "오후 2시", work: "시공", area: "분당구 서현동", door: "스윙도어 1짝" }],
  12: [
    { id: "j1", time: "오전 9시", work: "실측", area: "분당구 정자동", door: "스윙도어 1짝" },
    { id: "j2", time: "오후 2시", work: "시공", area: "분당구 서현동", door: "미닫이문 1짝" },
  ],
  14: [{ id: "j3", time: "오전 10시", work: "실측", area: "수정구 신흥동", door: "스윙도어 2짝" }],
};
export const dayName = (d: number) => `${d}일 ${week.find((x) => x.d === d)?.w}요일`;

export type PayStatus = "scheduled" | "paid" | "hold";
export type ListJob = { id: string; work: string; area: string; date: string; door: string; badge: string; tone: "brand" | "neutral" | "positive" | "warning"; step?: string; amount?: number; pay?: PayStatus; as?: boolean };
/** DR-46 작업 종류 → 행 앞 아이콘(모든 화면 같은 뜻) */
export const tileOfWork = (work: string) => (work === "실측" ? "tile-size" : work === "시공" ? "tile-door" : "tile-work");
export const ongoing: ListJob[] = [
  { id: "o1", work: "실측", area: "정자동", date: "11월 12일 오전 9시", door: "스윙도어 1짝", badge: "실측 진행 중", tone: "neutral", step: "6단계 중 4단계" },
  { id: "o2", work: "시공", area: "서현동", date: "11월 12일 오후 2시", door: "미닫이문 1짝", badge: "방문 예정", tone: "neutral" },
  { id: "o3", work: "실측", area: "신흥동", date: "11월 14일 오전 10시", door: "스윙도어 2짝", badge: "방문 예정", tone: "neutral" },
  { id: "o4", work: "점검 요청", area: "야탑동", date: "11월 15일 오전 11시", door: "스윙도어 1짝", badge: "답이 필요해요", tone: "warning", as: true },
];
export const done: ListJob[] = [
  { id: "d1", work: "시공", area: "정자동", date: "11월 8일", door: "스윙도어 1짝", badge: "완료", tone: "neutral", amount: 83500, pay: "scheduled" },
  { id: "d2", work: "실측", area: "구미동", date: "11월 6일", door: "스윙도어 1짝", badge: "완료", tone: "neutral", amount: 30000, pay: "scheduled" },
  { id: "d3", work: "시공", area: "이매동", date: "11월 3일", door: "미닫이문 2짝", badge: "완료", tone: "neutral", amount: 126000, pay: "paid" },
  { id: "d4", work: "시공", area: "서현동", date: "11월 2일", door: "스윙도어 1짝", badge: "완료", tone: "neutral", amount: 98000, pay: "paid" },
];
export const gaveUp: ListJob[] = [
  { id: "g1", work: "시공", area: "수내동", date: "11월 1일", door: "스윙도어 1짝", badge: "포기", tone: "neutral" },
];

export type Pay = { id: string; work: string; area: string; date: string; amount: number; status: PayStatus };
export const pays: Pay[] = [
  { id: "p1", work: "시공", area: "정자동", date: "11월 8일", amount: 83500, status: "scheduled" },
  { id: "p2", work: "실측", area: "구미동", date: "11월 6일", amount: 30000, status: "scheduled" },
  { id: "p3", work: "시공", area: "이매동", date: "11월 3일", amount: 126000, status: "paid" },
  { id: "p4", work: "시공", area: "서현동", date: "11월 2일", amount: 98000, status: "paid" },
  { id: "p5", work: "시공", area: "수내동", date: "10월 30일", amount: 74000, status: "hold" },
];
export const payLabel = { scheduled: "지급 예정", paid: "지급 완료", hold: "보류" } as const;
/** DR-45 돈 표기 — 부호 + 는 지급 완료에만 */
export const moneyText = (n: number, status: PayStatus) => `${status === "paid" ? "+" : ""}${n.toLocaleString("ko-KR")}원`;
export const receipt = { gross: 110000, fee: 16500, deduction: 10000, payout: 110000 - 16500 - 10000 };

/** 3차 묶음 표본 데이터 — 문구 키가 없는 값(이름 · 번호 · 지역 · 메모)은 여기서 온다 */
export const sample = {
  door: "스윙도어", count: 1, set: 1,
  company: "한솔도어", number: "123-45-67890", training: "스윙도어 시공 교육", region: "성남시 분당구", bank: "신한", last: "7741",
  noteSymptom: "문이 닫힐 때 아래쪽이 바닥에 끌려요", noteDone: "문틀 경첩을 새것으로 바꿨어요",
};
