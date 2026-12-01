import { useEffect, useState } from "react";
import { stateDef } from "../lib/spec";
import { clicksOf } from "../engine/rules";

/** 겹침 화면 열기 — screens.json overlays 의 클릭 순서대로. 토스트는 3초 뒤 닫힌다 */
export function useOverlays(screen: string, view: string) {
  const overlays = stateDef(screen, view)?.overlays ?? [];
  const [path, setPath] = useState<string[]>([]);
  const [dirty, setDirty] = useState(false);
  useEffect(() => { setPath([]); }, [screen, view]);
  const key = path.join(">");
  const active = path.length ? overlays.find((o) => clicksOf(o).join(">") === key) : undefined;
  useEffect(() => {
    if (active?.kind !== "toast") return;
    const id = setTimeout(() => setPath([]), 3000);
    return () => clearTimeout(id);
  }, [active]);
  const open = (id: string) => {
    const p = [...path, id].join(">");
    const need = (o: (typeof overlays)[number]) => !o.open.steps.some((x) => x.fill) || dirty;
    if (overlays.some((o) => clicksOf(o).join(">") === p && need(o)) || overlays.some((o) => clicksOf(o).join(">").startsWith(`${p}>`))) {
      setPath([...path, id]);
      return true;
    }
    return false;
  };
  return { active, open, close: () => setPath([]), dirty, setDirty };
}
