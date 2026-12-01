import { t } from "./content";
import { splitSeconds } from "./format";

/** 남은 시간 글자 — 시 · 분 · 초는 내림, 0 단위는 생략 (common.time.*) */
export function fmtTime(total: number): string {
  const { h, m, s } = splitSeconds(total);
  // 한 시간 이상은 시간 단위로 (common.time.hours · hours-minutes) — 분 · 초 는 그 아래만
  if (h > 0) return m > 0 ? t("common.time.hours-minutes", { h, m }) : t("common.time.hours", { h });
  const mm = m;
  if (mm > 0 && s > 0) return t("common.time.minutes-seconds", { m: mm, s });
  if (mm > 0) return t("common.time.minutes", { m: mm });
  return t("common.time.seconds", { s });
}
