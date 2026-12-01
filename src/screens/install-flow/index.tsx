import type { ScreenResponse } from "../../mocks/data";
import { setVars } from "../../lib/content";
import { InstallB } from "../../ui/b2/InstallB";
import { setStateParam } from "../../ui/b2/parts";

/** 시공 · A/S 점검 진행 — 정본 시안 InstallB 이식. 상태는 msw 응답의 view 만 본다 */
export function InstallFlow({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  setStateParam(view);
  return <InstallB key={view} />;
}
