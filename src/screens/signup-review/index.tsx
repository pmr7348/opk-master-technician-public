import { useEffect } from "react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars } from "../../lib/content";
import { DocStep } from "./DocStep";
import { InfoStep } from "./InfoStep";
import { Confirm, Fallback, Intro, Outcome, Terms, Verifying } from "./Results";
import type { D } from "./shared";

/** 가입 · 입점 심사 — 약관 → 단계 입력(서류 · 계좌 · 지역) → 확인 → 심사 결과. 정본 시안 SignupB 를 그대로 옮김 */
export function SignupReview({ view, data, onView }: { view: string; data: ScreenResponse; onView?: (v: string) => void }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const to = (v: string) => onView?.(v);
  // 로그인에서 '가입 시작하기'로 넘어오면 첫 단계(약관)부터
  useEffect(() => {
    if (view === "default" && sessionStorage.getItem("opk:signup-start") === "terms") { sessionStorage.removeItem("opk:signup-start"); onView?.("terms"); }
  }, [view, onView]);
  const p = { view, data, d, to };
  if (view === "terms") return <Terms {...p} />;
  if (view === "default") return <Intro {...p} />;
  if (view === "business" || view === "verify-failed" || view === "training" || view === "needs-fix") return <DocStep {...p} />;
  if (view === "verifying") return <Verifying {...p} />;
  if (view === "account" || view === "company-member" || view === "region") return <InfoStep {...p} />;
  if (view === "confirm") return <Confirm {...p} />;
  if (view === "reviewing" || view === "approved" || view === "rejected") return <Outcome {...p} />;
  return <Fallback {...p} />;
}
