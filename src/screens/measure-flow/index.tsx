import type { ScreenResponse } from "../../mocks/data";
import { setVars } from "../../lib/content";
import { MeasureFlow as Flow } from "../../ui/b2/MeasureFlow";
import { setStateParam } from "../../ui/b2/parts";

/** 실측 진행 — 사진 단계는 시안(PhotoStep) 그대로, 나머지는 같은 s3kit · kit 부품 */
export function MeasureFlow({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  setStateParam(view);
  return <Flow key={view} />;
}
