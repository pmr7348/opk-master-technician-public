/** msw 켜기 — 개발 서버 · 팀 공유 배포(프로덕션 빌드)에서도 켠다. 끄려면 빌드 때 VITE_MOCK=off */
export const MOCK_ON = import.meta.env.DEV || import.meta.env.VITE_MOCK !== "off";
