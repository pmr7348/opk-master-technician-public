import content from "../../design/03-rules/content.json";

type Node = { [k: string]: string | Node };
const root = content as unknown as Node;
let ctx: Record<string, string | number> = {};

/** 화면이 응답에서 받은 값(이름 · 금액 · 날짜 …)을 문구 자리에 채운다 */
export function setVars(v: Record<string, string | number>) {
  ctx = v;
}

/** 점이 들어간 키("rest-toggle.on")도 찾도록 가장 긴 키부터 맞춰 내려간다 */
function dig(node: Node, parts: string[]): string | Node | undefined {
  for (let i = parts.length; i >= 1; i--) {
    const key = parts.slice(0, i).join(".");
    if (key in node) {
      const v = node[key];
      if (i === parts.length) return v;
      if (typeof v === "object") {
        const r = dig(v, parts.slice(i));
        if (r !== undefined) return r;
      }
    }
  }
  return undefined;
}

export function raw(path: string): string | Node | undefined {
  return dig(root, path.split("."));
}

export function has(path: string) {
  return typeof raw(path) === "string";
}

export function fill(text: string, extra?: Record<string, string | number>) {
  const v = { ...ctx, ...extra };
  return text.replace(/\{([a-zA-Z-]+)\}/g, (_m, k: string) => (k in v ? String(v[k]) : ""));
}

/** 가운뎃점 앞뒤에서 줄이 바뀌지 않게 묶는다(낱말 조각 방지) */
const tie = (s: string) => s.replace(/([^ ])·([^ ])/g, (_m, a2: string, b2: string) => [a2, b2].join(String.fromCharCode(0x2060, 183, 0x2060)));

export function t(path: string, extra?: Record<string, string | number>): string {
  const r = raw(path);
  if (typeof r !== "string") {
    if (import.meta.env.DEV) console.error(`[content] 없는 키: ${path}`);
    return path;
  }
  return tie(fill(r, extra));
}

/** 화면×상태의 문구 묶음 */
export function stateContent(screen: string, state: string): Node {
  const r = raw(`screens.${screen}.${state}`);
  return typeof r === "object" ? r : {};
}
export type ContentNode = Node;
