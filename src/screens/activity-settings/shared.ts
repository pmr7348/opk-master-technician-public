/** 저장한 값 — 설정 화면 요약이 저장 뒤에 바뀌게 (화면이 바뀌어도 이어진다) */
export const saved: { region?: { city: string; district: string }[] } = {};

/** 활동 설정 응답 데이터 (mocks/bundle5.ts 의 activity) */
export type D = {
  region: { first: string; count: number }; rest: null | { from: string; to: string };
  notify: { from: string; to: string }; notifyOn: boolean;
  account: { bank: string; masked: string; last: string }; accountVerifying: { bank: string; masked: string; last: string };
  company: string; banks: string[]; bank: string; accountNo: string; holder: string;
  cities: { id: string; districts: string[] }[]; picked: { city: string; district: string }[]; limit: number; km: number; kmMin: number; kmMax: number;
  restDates: { id: string; label: string; busy: boolean; count: number }[]; restFrom: string; restTo: string; busyCount: number;
  times: { from: { id: string; label: string }[]; to: { id: string; label: string }[] };
  review: string[]; reviewCurrent: number;
};
