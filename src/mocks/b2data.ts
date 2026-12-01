import { AS_SYMPTOM, consentReusedDate, MEASURE_DIMS } from "./ledger.ts";
// 2묶음(measure-flow · install-flow · opk-camera) 목업 값 — 이름 · 번호 · 지역 같은 문구 키가 없는 값 (src/mocks 는 문구 검사 제외)
export const sample = {
  set: 1,
  company: "한울도어", number: "123-45-67890", training: "여닫이문 시공", region: "성남시 분당구", bank: "신한은행", last: "1234",
  noteSymptom: AS_SYMPTOM, noteDone: "문틀 경첩을 새것으로 바꿨어요",
  one: "1장", four: "4장", five: "5장", sec12: "12초",
  phone: "010-1234-5678", needed: "200MB",
  // 점검 때 다시 쓰는 동의 = 그 집을 시공할 때 받은 동의의 날짜(원장)
  dateShort: consentReusedDate(),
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

export const measureData = {
  dimsWarn: { "top-width": "900", "top-height": "2100", "middle-width": "1013", "middle-height": "2101", "bottom-width": "899", "bottom-height": "2100" } as Record<string, string>,
  warnDiff: "114",
  dims: MEASURE_DIMS,
  dimsPartial: { "top-width": "900", "top-height": "2100" } as Record<string, string>,
  total: "1,285,000원", before: "1,200,000", after: "1,285,000",
  extras: ["frame", "remove", "wiring"],
  lines: { product: "980,000원", install: "250,000원", extra: "55,000원" } as Record<string, string>,
};
