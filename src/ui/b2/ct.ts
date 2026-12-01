// 3차 묶음 문구 — content.json 키만 읽는다 (직접 값 금지). 없는 키는 window.__missingKeys 에 모아 보고하고, 화면에는 시안용 임시 문구(fallback)를 쓴다.
import content from "../../../design/03-rules/content.json";

type Dict = Record<string, unknown>;
const screens = (content as unknown as { screens: Record<string, Dict>; common: Dict }).screens;
const common = (content as unknown as { common: Dict }).common;
const missing: Record<string, string> = ((window as unknown as { __missingKeys?: Record<string, string> }).__missingKeys ??= {});

const tie = (s: string) => s.replace(/([^ ])·([^ ])/g, (_m, a2: string, b2: string) => [a2, b2].join(String.fromCharCode(0x2060, 183, 0x2060)));
const fill0 = (s: string, vars?: Record<string, string | number>) => (vars ? s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`)) : s);
const fill = (s: string, vars?: Record<string, string | number>) => tie(fill0(s, vars));

function look(obj: Dict | undefined, key: string): string | undefined {
  if (!obj) return undefined;
  if (typeof obj[key] === "string") return obj[key] as string;
  const i = key.indexOf(".");
  if (i > 0) {
    const nested = obj[key.slice(0, i)];
    if (nested && typeof nested === "object") return look(nested as Dict, key.slice(i + 1));
  }
  return undefined;
}

/** 화면 · 상태별 문구 읽기. 키가 없으면 fallback 을 쓰고 '없는 키' 로 기록 */
export function ct(screen: string, state: string) {
  const base = screens[screen]?.[state] as Dict | undefined;
  const t = (key: string, fallback = "", vars?: Record<string, string | number>) => {
    const v = look(base, key);
    if (v == null) { missing[`${screen}.${state}.${key}`] = fallback; return fill(fallback, vars); }
    return fill(v, vars);
  };
  return t;
}
/** common.* 문구 */
export function cm(key: string, vars?: Record<string, string | number>, fallback = "") {
  const v = common[key];
  if (typeof v !== "string") { missing[`common.${key}`] = fallback; return fill(fallback, vars); }
  return fill(v, vars);
}
