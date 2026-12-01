// 시안용 임시 문구 — 실제 문구는 content.json (ux-writer) 에서 온다. 숫자끼리는 서로 맞춘다 (ui-detail I).
export const offer = {
  area: "성남시 분당구 정자동",
  housing: "아파트",
  distanceKm: "6.4",
  work: "실측 후 시공",
  door: "스윙도어 1짝",
  size: "약 900 × 2100 mm",
  demolition: "기존 문 철거 있음",
  pay: 100000,
  fee: 15000,
  payout: 85000,
  deadlineSec: 14 * 60 + 32,
  slots: [
    { id: "s1", day: "11월 12일 (수)", time: "오전 9시 ~ 12시", clash: false },
    { id: "s2", day: "11월 13일 (목)", time: "오후 1시 ~ 4시", clash: true },
    { id: "s3", day: "11월 14일 (금)", time: "오전 9시 ~ 12시", clash: false },
  ],
};

export const measure = {
  step: 4,
  steps: 6,
  slots: [
    { id: "front", name: "정면", done: true },
    { id: "left", name: "왼쪽", done: true },
    { id: "right", name: "오른쪽", done: true },
    { id: "ceiling", name: "천장", done: false },
    { id: "floor", name: "바닥", done: false },
  ],
};

export const won = (n: number) => n.toLocaleString("ko-KR");
/** 남은 시간 — 시각(14:32)으로 읽히지 않게 '분 초' 단위로 */
export const minSec = (sec: number) =>
  sec >= 60 ? `${Math.floor(sec / 60)}분 ${sec % 60}초` : `${sec}초`;
export const mmss = (sec: number) =>
  `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
