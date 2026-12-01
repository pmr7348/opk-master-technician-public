import type { ScreenResponse } from "../../mocks/data";
import { setVars } from "../../lib/content";
import { CameraB } from "../../ui/b2/CameraB";
import { setStateParam } from "../../ui/b2/parts";

/** OPK 카메라 — 정본 시안 CameraB 이식 */
export function OpkCamera({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  setStateParam(view);
  return <CameraB key={view} />;
}
