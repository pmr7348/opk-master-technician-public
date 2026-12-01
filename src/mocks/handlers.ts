import type { RequestHandler } from "msw";

// 모든 화면이 공통으로 쓰는 기본 응답 (상태별 응답은 scenarios.ts)
export const handlers: RequestHandler[] = [];
