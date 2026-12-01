import type { ScreenResponse } from "../../mocks/data";
import { t } from "../../lib/content";

export type D = {
  banks: string[]; bank: string; regions: string[]; region: string; company: string; number: string; training: string; bankShort: string; last: string; fixReason: string;
  accountNo: string; holder: string; businessFile: string; trainingFile: string; rejectReason: string; reapplyDate: string; failNumber: string;
};
export type P = { view: string; data: ScreenResponse; d: D; to: (v: string) => void };

export const TOTAL = 5;
export const STEP: Record<string, number> = { business: 1, "verify-failed": 1, verifying: 1, training: 2, account: 3, "company-member": 3, region: 4, confirm: 5 };
export const digits = (s: string) => s.replace(/\D/g, "");
export const fmtBiz = (d: string) => (d.length > 5 ? `${d.slice(0, 3)}-${d.slice(3, 5)}-${d.slice(5, 10)}` : d.length > 3 ? `${d.slice(0, 3)}-${d.slice(3)}` : d);
export const mk = (view: string) => ({
  T: (k: string, v?: Record<string, string | number>) => t(`screens.signup-review.${view}.${k}`, v),
  S: (state: string, k: string, v?: Record<string, string | number>) => t(`screens.signup-review.${state}.${k}`, v),
});
/** 서류 확인 결과를 다음 화면에 알리는 값 (화면이 바뀌어도 이어진다) */
export const flow = { fail: false, company: false, viaApp: false, agreed: ["terms"] as string[] };
