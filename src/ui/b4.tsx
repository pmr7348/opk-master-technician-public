// 4묶음(login · onboarding · signup-review · permission-guide · app-gate) 공용 부품 — 정본 시안 src/preview/b 의 s3kit.tsx · kit.tsx 를 그대로 옮기고 문구는 content.json 키로만 받는다.
import "./b4.css";
import type { ReactNode } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { SegmentBar } from "../components/custom/SegmentProgress";
import { OpkIcon, type OpkIconName } from "../components/custom/OpkIcon";
import { FloatingSheet } from "../components/custom/FloatingSheet";
import { t } from "../lib/content";
import { g } from "./parts";
import { LineBtn, PrimaryBtn, TextBtn } from "./btn";
import { AlertDialog, IconBtn, StateBadge, TextInput } from "./seed";
import { ListRow } from "./rows";

export const joinLabel = (...p: string[]) => p.join(String.fromCharCode(44, 32));
const SEP = String.fromCharCode(32, 183, 32);
export type Tone = "brand" | "neutral" | "positive" | "warning";

/** 단계 화면 상단 — 뒤로 + '제목 · n단계 중 m단계' + 분절 진행 막대 (measure-flow 와 같은 틀) */
export function StepTop({ title, progress, n, total, onBack }: { title: string; progress: string; n: number; total: number; onBack?: () => void }) {
  return (
    <>
      <header className="b-top">
        <IconBtn icon="back" label={t("common.button.back")} testId="back-button" onClick={onBack} />
        <div className="b-top-center">
          <Text className="b-top-title is-on" as="h1" textStyle="t5Medium"><span>{title}{SEP}<span className="num">{progress}</span></span></Text>
        </div>
      </header>
      <SegmentBar className="b-steps" on={n} total={total} role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={n} aria-valuetext={progress} aria-label={title} />
    </>
  );
}

/** 상단 줄 — 뒤로(선택) + 18 굵은 제목 (정본 TopBar) */
export function TopLine({ title, onBack }: { title?: string; onBack?: () => void }) {
  return (
    <header className="s-top">
      {onBack ? <IconBtn icon="back" label={t("common.button.back")} testId="back-button" onClick={onBack} /> : null}
      {title ? <Text as="h1" className={`s-top-title${onBack ? "" : " is-plain"}`} textStyle={onBack ? "t5Medium" : "t6Bold"}>{title}</Text> : null}
      <span className="s-top-right" />
    </header>
  );
}

/** 문장형 제목 + 설명 (+ 상태 알약) */
export function HeroLead({ title, desc, badge, tone = "neutral", warn }: { title: ReactNode; desc?: ReactNode; badge?: string; tone?: Tone; warn?: boolean }) {
  return (
    <section className="i-hero b-in">
      {badge ? <StateBadge tone={tone} warn={warn}>{badge}</StateBadge> : null}
      <Text as="p" textStyle="t9Bold" className="b-lead-h">{title}</Text>
      {desc ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text> : null}
    </section>
  );
}

/** 가운데 상태 화면 — 그림 · (알약) · 제목 · 설명 · 아래 내용 */
export function Status({ art, title, desc, badge, tone = "neutral", warn, children, alt }: { art: string; title: string; desc?: string; badge?: string; tone?: Tone; warn?: boolean; children?: ReactNode; alt?: string }) {
  return (
    <section className="s-empty s3-status b-in" aria-live="polite">
      <img className="s-empty-art" src={g(art)} alt={alt ?? ""} />
      {badge ? <StateBadge tone={tone} warn={warn}>{badge}</StateBadge> : null}
      <Text as="p" textStyle="t8Bold" className="s-empty-h">{title}</Text>
      {desc ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text> : null}
      {children}
    </section>
  );
}

/** 완료 화면 — 다른 완료 화면과 같은 짜임(가운데 그림 · 제목 · 문장) */
export function Done({ art, title, desc }: { art: string; title: string; desc?: string }) {
  return (
    <section className="t-done-hero">
      <img src={g(art)} alt={""} />
      <Text as="p" textStyle="t9Bold" className="b-lead-h">{title}</Text>
      {desc ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text> : null}
    </section>
  );
}

/** 누를 수 없는 정보 줄 — 앞 아이콘 타일 · 제목 · 보조 · 오른쪽 알약 (ListRow 하나) */
export function InfoRow({ tile, title, meta, end }: { tile: string; title: string; meta?: string; end?: ReactNode }) {
  return <ListRow tile={tile} title={title} meta={meta} end={end} />;
}

/** 눌러서 고르는 줄 — 시트 안 선택지 · 서류 가져올 곳 (ListRow 하나) */
export function PickRow({ tile, title, meta, onPick, testId, aria }: { tile?: string; title: string; meta?: string; onPick?: () => void; testId?: string; aria?: string }) {
  return <ListRow tile={tile} title={title} meta={meta} aria={aria ?? title} onClick={onPick ?? (() => undefined)} testId={testId} />;
}

/** 고르는 시트 — 줄 목록 + 닫기 (확인 버튼 없음: 줄을 누르면 바로 고름) */
export function PickSheet({ onClose, title, desc, close, testId, children }: { onClose: () => void; title: string; desc?: string; close: string; testId: string; children: ReactNode }) {
  return (
    <FloatingSheet open onClose={onClose} testId={testId} title={title} description={desc} footer={<TextBtn onClick={onClose}>{close}</TextBtn>}>
      <div className="s3-pick"><ul className="s-list">{children}</ul></div>
    </FloatingSheet>
  );
}

/** 글자 입력 칸 — SEED TextField. edit = 쓸 수 있음 · readonly = 읽기 전용(SEED 회색 면) */
export function InputBox({ label, value, onChange, placeholder, inputMode, mode = "edit", testId, invalid }: { label: string; value: string; onChange?: (v: string) => void; placeholder?: string; inputMode?: "numeric" | "text"; mode?: "edit" | "readonly"; testId?: string; invalid?: boolean }) {
  return <TextInput label={label} value={value} onChange={onChange} placeholder={placeholder} inputMode={inputMode} readOnly={mode === "readonly"} testId={testId} invalid={invalid} />;
}

/** 서류 올리기 칸 — 점선 면 + 그림 + 한 줄. 올린 뒤에는 그린 체크 + 파일 이름 */
export function UploadCard({ tile, label, done, doneMeta, onClick, testId }: { tile: string; label: string; done?: boolean; doneMeta?: string; onClick?: () => void; testId?: string }) {
  return (
    <button type="button" className={`s3-up press${done ? " is-done" : ""}`} onClick={onClick} data-testid={testId} aria-label={done && doneMeta ? joinLabel(label, doneMeta) : label}>
      <img src={g(tile)} alt={""} />
      <span className="s3-up-t">
        <Text as="span" textStyle="t6Bold">{label}</Text>
        {done && doneMeta ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{doneMeta}</Text> : null}
      </span>
      {done ? <span className="s3-up-ok" aria-hidden="true"><OpkIcon name="check" /></span> : <OpkIcon className="b-row-chev s-chev" name="chevron-right" />}
    </button>
  );
}

/** 인증번호 6칸 — 칸마다 숫자 하나, 맨 앞 빈 칸에 깜빡이는 자리. 실제 입력은 투명 입력칸이 받음 */
export function Otp({ value, onChange, label, bad }: { value: string; onChange: (v: string) => void; label: string; bad?: boolean }) {
  return (
    <div className="k-field">
      <Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="k-field-l">{label}</Text>
      <label className={`s3-otp${bad ? " is-bad" : ""}`}>
        <input className="s3-otp-in" inputMode="numeric" autoComplete="one-time-code" autoFocus={!bad && !(window as unknown as { __HARNESS_CAPTURE__?: unknown }).__HARNESS_CAPTURE__} maxLength={6} value={value} aria-label={label} data-testid="code-input" onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 6))} />
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={`s3-otp-c num${i === value.length && !bad ? " is-cur" : ""}${value[i] ? " has" : ""}`}><Text as="span" textStyle="t8Bold">{value[i] ?? ""}</Text></span>
        ))}
      </label>
    </div>
  );
}

/** 안내 한 줄 면 — 아이콘 + 글자, 20px 여백선 폭 · 왼쪽 정렬 (pv-112) */
export function Note({ icon, children, plain }: { icon: OpkIconName; children: ReactNode; plain?: boolean }) {
  /* plain = 안심 안내 한 줄 — 면 없이 흰 바탕 · 아이콘 16 + t5 muted (DR-76 ② · rv-93) */
  if (plain) return <p className="n-note is-plain b-in"><OpkIcon name={icon} size={16} /><Text textStyle="t5Regular" color="fg.neutralMuted">{children}</Text></p>;
  return <p className="n-note is-gate b-in"><OpkIcon name={icon} size={20} /><Text textStyle="t5Regular" color="fg.neutral">{children}</Text></p>;
}

/** 확인 창 — SEED Dialog. 왼쪽 기본 보조 · 오른쪽 주 버튼 */
type DlgBtn = { label: string; onClick: () => void; testId?: string };
/** 확인 창 — 왼쪽 회색 선 · 오른쪽 주 버튼(주황 채움 · DR-64). 로그아웃 · 나가기는 오른쪽 = 실제 행동.
 *  탈퇴 확인 창만 반대(사용자 결정 2026-11-11): 오른쪽 = 그만두기(주 버튼) · 왼쪽 = 탈퇴하기(회색 선) — closeOn="right" 로 바깥 · Esc 는 그만두기로 닫힌다 */
export function Dialog({ title, desc, left, right, testId, closeOn = "left" }: { title: string; desc: string; left: DlgBtn; right: DlgBtn; testId: string; closeOn?: "left" | "right" }) {
  return (
    <AlertDialog title={title} desc={desc} testId={testId} onClose={(closeOn === "right" ? right : left).onClick}>
      <LineBtn kind="gray" className="cta-56" testId={left.testId} onClick={left.onClick}>{left.label}</LineBtn>
      <PrimaryBtn testId={right.testId} onClick={right.onClick}>{right.label}</PrimaryBtn>
    </AlertDialog>
  );
}

/** 쌓인 확인 창 — 주 버튼 · 기본 보조 · 글자 버튼 둘 (약관 동의 거절). 바깥 · Esc 로는 닫히지 않는다 */
export function StackDialog({ title, desc, main, second, links, testId }: { title: string; desc: string; main: { label: string; onClick: () => void; testId?: string }; second: { label: string; onClick: () => void; testId?: string }; links: { label: string; onClick: () => void; testId?: string; weak?: boolean }[]; testId: string }) {
  return (
    <AlertDialog title={title} desc={desc} testId={testId} stack>
      <PrimaryBtn testId={main.testId} onClick={main.onClick}>{main.label}</PrimaryBtn>
      <LineBtn kind="gray" className="cta-56" testId={second.testId} onClick={second.onClick}>{second.label}</LineBtn>
      <div className="n-links">
        {links.map((l) => <TextBtn key={l.label} testId={l.testId} onClick={l.onClick}>{l.label}</TextBtn>)}
      </div>
    </AlertDialog>
  );
}

/** 전화 걸기 확인 — 떠 있는 시트 한 모양(FloatingSheet). 확정 = 강조 보조 · 닫기 = 글자 버튼 */
export function CallCard({ title, desc, confirm, close, onClose, onConfirm, testId }: { title: string; desc: string; confirm: string; close: string; onClose: () => void; onConfirm: () => void; testId: string }) {
  return (
    <FloatingSheet open onClose={onClose} testId={testId} title={title} description={desc}
      footer={<><LineBtn kind="brand" className="cta-56" onClick={onConfirm}>{confirm}</LineBtn><TextBtn onClick={onClose}>{close}</TextBtn></>} />
  );
}

/** 라디오 시트 줄이 아닌 로딩 막대 한 줄 안내 (pv-109 — 다른 화면과 같은 t5 · 옅은 글자) */
export function LoadNote({ children }: { children: ReactNode }) {
  return <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="s3-loadnote">{children}</Text>;
}

/** 밑줄 글자 버튼 — 입력 칸 아래 도움 · 다시 받기. 시작선 = 20px 여백선 (pv-113) */
export function LinkBtn({ children, onClick, testId }: { children: ReactNode; onClick?: () => void; testId?: string }) {
  return <ActionButton className="b-text-btn s3-resend" variant="ghost" size="medium" onClick={onClick} data-testid={testId}>{children}</ActionButton>;
}
