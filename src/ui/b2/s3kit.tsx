// 시안용 임시 문구 — 3차 묶음(signup-review · login · install-flow · opk-camera) 공용 부품. 문구는 content.json 키(ct.ts)만 읽고, 없는 키는 fallback + 보고.
// 근거 ref: toss 045(시트) · toss 046(완료) · paywork 031(심사 중) · tosssecurities 052(시트) · baeminconnect 025(행 목록) · daangn 021(입력)
// 패턴 id: ux-12 · ux-13 · ux-14 · cmp-11 · cmp-12 · cmp-19 · ux-26
import { useState, type ReactNode } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { FloatingSheet } from "../../components/custom/FloatingSheet";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { Pill, g } from "./parts";
import { sheetParam } from "./kit";
import { RadioRow, TextAreaInput, TextInput } from "../seed";

/** ?sheet= 로 겹침 화면 열기 — 눌러서도 열고 닫힘 */
export function useOv(): [string | null, (v: string | null) => void] {
  const [ov, setOv] = useState<string | null>(sheetParam());
  return [ov, setOv];
}

/** 단계 화면 상단 — b4 의 StepTop 하나를 그대로 쓴다 (분절 막대 한 벌 · QA-3) */
export { StepTop } from "../b4";

/** 작은 제목 줄(뒤로 없음) — 로그인 첫 화면 */
export function PlainTop({ title }: { title: string }) {
  return <header className="s-top"><Text as="h1" className="s-top-title is-plain" textStyle="t6Bold">{title}</Text></header>;
}

/** 문장형 제목 + 설명 (+ 상태 알약) */
export function Lead({ title, desc, badge, tone = "neutral", warn }: { title: ReactNode; desc?: ReactNode; badge?: string; tone?: "brand" | "neutral" | "positive" | "warning"; warn?: boolean }) {
  return (
    <section className="i-hero b-in">
      {badge ? <Pill tone={tone} warn={warn}>{badge}</Pill> : null}
      <Text as="p" textStyle="t9Bold" className="b-lead-h">{title}</Text>
      {desc ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text> : null}
    </section>
  );
}

/** 가운데 상태 화면 — 그림 · (알약) · 제목 · 설명 · 아래 내용 */
export function Status({ art, title, desc, badge, tone = "neutral", warn, children }: { art: string; title: string; desc?: string; badge?: string; tone?: "brand" | "neutral" | "positive" | "warning"; warn?: boolean; children?: ReactNode }) {
  return (
    <section className="s-empty s3-status b-in" aria-live="polite">
      <img className="s-empty-art" src={g(art)} alt={""} />
      {badge ? <Pill tone={tone} warn={warn}>{badge}</Pill> : null}
      <Text as="p" textStyle="t8Bold" className="s-empty-h">{title}</Text>
      {desc ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text> : null}
      {children}
    </section>
  );
}

/** 완료 화면 — 다른 완료 화면과 같은 짜임(가운데 그림 · 제목 · 문장) */
export function Done({ art, title, desc, badge }: { art: string; title: string; desc?: string; badge?: string }) {
  return (
    <section className="t-done-hero">
      <img src={g(art)} alt={""} />
      {badge ? <Pill tone="neutral">{badge}</Pill> : null}
      <Text as="p" textStyle="t9Bold" className="b-lead-h">{title}</Text>
      {desc ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text> : null}
    </section>
  );
}

export { InfoRow, PickRow } from "../b4";

/** 고르는 시트 — 줄 목록 + 닫기 (확인 버튼 없음: 줄을 누르면 바로 고름). FloatingSheet 하나로 */
export function PickSheet({ open, onClose, title, desc, close, children, testId }: { testId?: string; open: boolean; onClose: () => void; title: string; desc?: string; close: string; children: ReactNode }) {
  return (
    <FloatingSheet open={open} onClose={onClose} testId={testId ?? ""} title={title} description={desc} footer={<ActionButton className="b-text-btn" variant="ghost" size="medium" onClick={onClose}>{close}</ActionButton>}>
      <div className="s3-pick"><ul className="s-list">{children}</ul></div>
    </FloatingSheet>
  );
}

/** 라디오 줄 — 막힌 선택지(이유 글자 포함) 지원. RadioList 안에서 쓴다 (SEED Radio) */
export function OptX({ value, title, meta, disabled, onPick, testId }: { testId?: string; value: string; title: string; meta?: string; disabled?: boolean; onPick?: () => void }) {
  return <RadioRow value={value} title={title} meta={meta} disabled={disabled} testId={testId} onPick={onPick} />;
}

/** 글자 입력 칸 — SEED TextField (여러 줄은 TextFieldTextarea) */
export function InputBox({ label, value, onChange, placeholder, inputMode, multiline, locked, testId, invalid, hint }: { hint?: string; testId?: string; label: string; value: string; onChange?: (v: string) => void; placeholder?: string; inputMode?: "numeric" | "text"; multiline?: boolean; locked?: boolean; invalid?: boolean }) {
  if (multiline) return <TextAreaInput label={label} value={value} onChange={(v) => onChange?.(v)} placeholder={placeholder} testId={testId} />;
  return <TextInput label={label} value={value} onChange={onChange} placeholder={placeholder} inputMode={inputMode} readOnly={locked} testId={testId} invalid={invalid} hint={hint} />;
}

/** 서류 올리기 칸 — 점선 면 + 그림 + 한 줄. 올린 뒤에는 그린 체크 + 파일 이름 */
export function UploadCard({ tile, label, done, doneMeta, onClick }: { tile: string; label: string; done?: boolean; doneMeta?: string; onClick?: () => void }) {
  return (
    <button type="button" className={`s3-up press${done ? " is-done" : ""}`} onClick={onClick} aria-label={done && doneMeta ? `${label}, ${doneMeta}` : label}>
      <img src={g(tile)} alt={""} />
      <span className="s3-up-t">
        <Text as="span" textStyle="t6Bold">{label}</Text>
        {done && doneMeta ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{doneMeta}</Text> : null}
      </span>
      {done ? <span className="s3-up-ok" aria-hidden="true"><OpkIcon name="check" /></span> : <OpkIcon name="chevron-right" className="b-row-chev s-chev" />}
    </button>
  );
}

/** 키-값 줄 — 아이콘 없이 왼쪽 회색 라벨 · 오른쪽 진한 값 한 줄 (토스식). 줄 높이 56 */
export function KV({ label, value, end }: { label: string; value: ReactNode; end?: ReactNode }) {
  return (
    <li className="s3-kv">
      <Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="s3-kv-l">{label}</Text>
      <Text as="span" textStyle="t6Bold" className="s3-kv-v num">{value}</Text>
      {end}
    </li>
  );
}
