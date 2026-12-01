// 시안용 임시 문구 — 3차 묶음(signup-review · login · install-flow · opk-camera) 공용 부품. 문구는 content.json 키(ct.ts)만 읽고, 없는 키는 fallback + 보고.
// 근거 ref: toss 045(시트) · toss 046(완료) · paywork 031(심사 중) · tosssecurities 052(시트) · baeminconnect 025(행 목록) · daangn 021(입력)
// 패턴 id: ux-12 · ux-13 · ux-14 · cmp-11 · cmp-12 · cmp-19 · ux-26
import { useState, type ReactNode } from "react";
import {
  ActionButton, BottomSheetBackdrop, BottomSheetBody, BottomSheetContent, BottomSheetDescription, BottomSheetFooter, BottomSheetHeader,
  BottomSheetPositioner, BottomSheetRoot, BottomSheetTitle, Text,
} from "@seed-design/react";
import { IconBack, IconCheck, IconChevronRight } from "../shared/icons";
import { Pill, g } from "./parts";
import { sheetParam } from "./kit";

/** ?sheet= 로 겹침 화면 열기 — 눌러서도 열고 닫힘 */
export function useOv(): [string | null, (v: string | null) => void] {
  const [ov, setOv] = useState<string | null>(sheetParam());
  return [ov, setOv];
}

/** 단계 화면 상단 — 뒤로 + '제목 · n단계 중 m단계' + 분절 진행 막대 (measure-flow 와 같은 틀) */
export function StepTop({ title, progress, n, total }: { title: string; progress: string; n: number; total: number }) {
  return (
    <>
      <header className="b-top">
        <button className="b-iconbtn press" aria-label="뒤로" type="button"><IconBack /></button>
        <div className="b-top-center">
          <Text className="b-top-title is-on" as="h1" textStyle="t5Medium"><span>{title} · <span className="num">{progress}</span></span></Text>
        </div>
      </header>
      <div className="b-steps" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={n} aria-valuetext={progress} aria-label={title}>
        {Array.from({ length: total }, (_, i) => <span key={i} className={`b-seg${i < n ? " is-done" : ""}${i === n - 1 ? " is-cur" : ""}`} />)}
      </div>
    </>
  );
}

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
      <img className="s-empty-art" src={g(art)} alt="" />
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
      <img src={g(art)} alt="" />
      {badge ? <Pill tone="neutral">{badge}</Pill> : null}
      <Text as="p" textStyle="t9Bold" className="b-lead-h">{title}</Text>
      {desc ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text> : null}
    </section>
  );
}

/** 누를 수 없는 정보 줄 — 앞 아이콘 타일 · 제목 · 보조 · 오른쪽 알약 */
export function InfoRow({ tile, title, meta, end }: { tile: string; title: string; meta?: string; end?: ReactNode }) {
  return (
    <li className="s-li">
      <div className="s-row s3-info">
        <span className="s-tile-wrap"><img className="s-tile" src={g(tile)} alt="" /></span>
        <span className="s-row-text">
          <Text as="span" textStyle="t6Bold" className="s-row-title">{title}</Text>
          {meta ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="s-row-meta">{meta}</Text> : null}
        </span>
        {end ? <span className="s-row-end">{end}</span> : null}
      </div>
    </li>
  );
}

/** 눌러서 고르는 줄 — 시트 안 선택지 · 서류 가져올 곳 */
export function PickRow({ tile, title, meta, onPick, aria }: { tile: string; title: string; meta?: string; onPick?: () => void; aria?: string }) {
  return (
    <li className="s-li">
      <button type="button" className="s-row press" onClick={onPick} aria-label={aria ?? title}>
        <span className="s-tile-wrap"><img className="s-tile" src={g(tile)} alt="" /></span>
        <span className="s-row-text">
          <Text as="span" textStyle="t6Bold" className="s-row-title">{title}</Text>
          {meta ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="s-row-meta">{meta}</Text> : null}
        </span>
        <IconChevronRight className="b-row-chev s-chev" />
      </button>
    </li>
  );
}

/** 고르는 시트 — 줄 목록 + 닫기 (확인 버튼 없음: 줄을 누르면 바로 고름) */
export function PickSheet({ open, onClose, title, desc, close, children }: { open: boolean; onClose: () => void; title: string; desc?: string; close: string; children: ReactNode }) {
  return (
    <BottomSheetRoot open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <BottomSheetBackdrop className="b-backdrop" />
      <BottomSheetPositioner>
        <BottomSheetContent className="b-sheet">
          <span className="b-handle" aria-hidden="true" />
          <BottomSheetHeader className="b-sheet-head">
            <BottomSheetTitle>{title}</BottomSheetTitle>
            {desc ? <BottomSheetDescription>{desc}</BottomSheetDescription> : null}
          </BottomSheetHeader>
          <BottomSheetBody><div className="b-sheet-days s3-pick"><ul className="s-list">{children}</ul></div></BottomSheetBody>
          <BottomSheetFooter className="b-sheet-foot">
            <ActionButton className="b-text-btn" variant="ghost" size="medium" onClick={onClose}>{close}</ActionButton>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheetPositioner>
    </BottomSheetRoot>
  );
}

/** 라디오 줄 — 막힌 선택지(이유 글자 포함) 지원 */
export function OptX({ on, title, meta, disabled, onPick }: { on: boolean; title: string; meta?: string; disabled?: boolean; onPick: () => void }) {
  return (
    <div className={`b-day-wrap${on ? " is-on" : ""}${disabled ? " is-off" : ""}`}>
      <button type="button" role="radio" aria-checked={on} aria-disabled={disabled || undefined} className="b-day press" onClick={() => { if (!disabled) onPick(); }}>
        <span className="b-day-check" aria-hidden="true"><IconCheck /></span>
        <span className="b-day-text">
          <Text as="span" textStyle="t6Bold">{title}</Text>
          {meta ? <Text as="span" textStyle="t5Regular" color={disabled ? "fg.neutral" : "fg.neutralMuted"}>{meta}</Text> : null}
        </span>
      </button>
    </div>
  );
}

/** 글자 입력 칸 — 라벨 위 · 칸 아래 (FieldBox 와 같은 모양 · 실제로 입력됨) */
export function InputBox({ label, value, onChange, placeholder, inputMode, multiline, locked }: { label: string; value: string; onChange?: (v: string) => void; placeholder?: string; inputMode?: "numeric" | "text"; multiline?: boolean; locked?: boolean }) {
  return (
    <label className="k-field">
      <Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="k-field-l">{label}</Text>
      <div className={`k-field-box s3-box${value ? "" : " is-empty"}${locked ? " is-locked" : ""}${multiline ? " is-multi" : ""}`}>
        {multiline
          ? <textarea className="s3-input" value={value} placeholder={placeholder} rows={3} onChange={(e) => onChange?.(e.target.value)} />
          : <input className="s3-input num" value={value} placeholder={placeholder} inputMode={inputMode} readOnly={locked} onChange={(e) => onChange?.(e.target.value)} />}
      </div>
    </label>
  );
}

/** 서류 올리기 칸 — 점선 면 + 그림 + 한 줄. 올린 뒤에는 그린 체크 + 파일 이름 */
export function UploadCard({ tile, label, done, doneMeta, onClick }: { tile: string; label: string; done?: boolean; doneMeta?: string; onClick?: () => void }) {
  return (
    <button type="button" className={`s3-up press${done ? " is-done" : ""}`} onClick={onClick} aria-label={done && doneMeta ? `${label}, ${doneMeta}` : label}>
      <img src={g(tile)} alt="" />
      <span className="s3-up-t">
        <Text as="span" textStyle="t6Bold">{label}</Text>
        {done && doneMeta ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{doneMeta}</Text> : null}
      </span>
      {done ? <span className="s3-up-ok" aria-hidden="true"><IconCheck /></span> : <IconChevronRight className="b-row-chev s-chev" />}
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
