// 6묶음(notices · support · chat · record-view · app-settings · withdraw · legal-doc) 공용 부품 — 정본 시안 src/preview/b 의 kit.tsx · s3kit.tsx · NewB.tsx 를 그대로 옮기고 문구는 content.json 키로만 받는다.
// 틀(상단 줄 · 상태 그림 · 시트 · 줄)은 3묶음 b3 · 4묶음 b4 부품을 그대로 쓰고, 여기에는 이 묶음에서만 쓰는 것만 둔다.
import "./b6.css";
import { useState, type ReactNode } from "react";
import { Skeleton, SwitchControl, SwitchHiddenInput, SwitchRoot, SwitchThumb, Text } from "@seed-design/react";
import { t } from "../lib/content";
import { Shell } from "./Shell";
import { PrimaryBtn, TextBtn, LineBtn } from "./btn";
import { Status as BaseStatus } from "./b4";
import { OfflineBanner } from "./StatusScreen";
import { reload } from "../lib/nav";
import { StatusPill } from "../components/custom/StatusPill";
import { FloatingSheet } from "../components/custom/FloatingSheet";
import { PickChip, TextAreaInput } from "./seed";
import { ListRow } from "./rows";

/** 상태 화면 — 라운드 25(A5 · rv-98): 다른 화면과 같은 틀(그림 칸 160 정사각 · 같은 위 여백) 하나만 쓴다. 가운데 정렬 감싸개는 없앴다 */
export function Status(props: Parameters<typeof BaseStatus>[0]) {
  return <BaseStatus {...props} />;
}
export { OfflineBanner };

const W = (n: number) => `calc(var(--seed-dimension-x16) * ${n})`;
const bar = (w: string, h = "var(--seed-dimension-x5)") => <Skeleton radius="full" style={{ width: w, height: h }} />;
const box = (w: string, h: string) => <Skeleton radius="8" style={{ borderRadius: "var(--seed-radius-r4)", width: w, height: h }} />;

/** 섹션 — 제목(+ 건수) + 내용 (정본 NewB Sec) */
export function Sec({ title, count, children }: { title?: string; count?: string; children: ReactNode }) {
  return (
    <section className="s-sec b-in">
      {title ? <div className="s-band"><Text as="h2" textStyle="t7Bold">{title}</Text>{count ? <Text as="span" className="num" textStyle="t5Medium" color="fg.neutralMuted">{count}</Text> : null}</div> : null}
      {children}
    </section>
  );
}

/** 값 줄 — 라벨(회색) · 값(굵게) · ›. 고르기 전 안내는 옅은 글자 (ListRow 하나) */
export function SetRow({ label, value, muted, onClick, testId, aria }: { label: string; value: ReactNode; muted?: boolean; onClick?: () => void; testId?: string; aria?: string }) {
  return <ListRow title={value} meta={label} aria={aria} onClick={onClick ?? (() => undefined)} testId={testId} set={{ muted }} />;
}

/** 알림 토글 줄 — 이름 16 + 설명 14 두 줄 묶음, 토글은 세로 중앙. locked = 끌 수 없는 줄(흐림) */
export function SwitchRow({ label, note, on, onChange, locked, aria, testId }: { label: string; note: string; on: boolean; onChange?: (v: boolean) => void; locked?: boolean; aria: string; testId?: string }) {
  return (
    <li className={`s-li a-sw n-sw${locked ? " is-lock" : ""}`} data-testid={testId} onClick={(e) => { if (locked || (e.target as HTMLElement).closest("label.seed-switch__root")) return; onChange?.(!on); }}>
      <span className="a-sw-t">
        <Text as="span" textStyle="t6Bold">{label}</Text>
        <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{note}</Text>
      </span>
      <SwitchRoot size="24" checked={on} disabled={locked} onCheckedChange={(c) => onChange?.(c)} aria-label={aria}><SwitchControl><SwitchThumb /></SwitchControl><SwitchHiddenInput /></SwitchRoot>
    </li>
  );
}

/** 칩 한 줄 — SEED Chip. 고름 = 브랜드 한 가지 (공지 분류) */
export function ChipRow({ items, on, onPick, label, chipAria }: { items: [string, string][]; on: string; onPick: (id: string) => void; label: string; chipAria?: (label: string, on: boolean) => string }) {
  return (
    <div className="k-chips-scroll n-tabs">
      <div className="k-chips" role="group" aria-label={label}>
        {items.map(([id, text]) => <PickChip key={id} on={id === on} ariaLabel={chipAria?.(text, id === on)} testId={`category-tab-${id}`} onClick={() => onPick(id)}>{text}</PickChip>)}
      </div>
    </div>
  );
}

/** 여러 줄 글자 입력 칸 — SEED TextFieldTextarea */
export function TextArea({ label, value, onChange, placeholder, testId }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; testId?: string }) {
  return <TextAreaInput label={label} value={value} onChange={onChange} placeholder={placeholder} testId={testId} />;
}

/** 전화 걸기 확인 — 떠 있는 시트 한 모양(FloatingSheet). 확정 = 강조 보조 · 닫기 = 글자 버튼 */
export function CallPop({ title, desc, confirm, close, onClose, onConfirm, testId }: { title: string; desc: string; confirm: string; close: string; onClose: () => void; onConfirm?: () => void; testId: string; at?: "top" | "bottom" }) {
  return (
    <FloatingSheet open onClose={onClose} testId={testId} title={title} description={desc}
      footer={<><LineBtn kind="brand" className="cta-56" onClick={onConfirm ?? onClose}>{confirm}</LineBtn><TextBtn onClick={onClose}>{close}</TextBtn></>} />
  );
}

/** 오류 — 그림 + 이유 + 설명 바로 아래 [다시 시도] (다른 묶음 ErrorView 와 같은 모양) */
export function ErrorScreen({ top, title, desc, retry }: { top: ReactNode; title: string; desc: string; retry: string }) {
  return (
    <Shell top={top}>
      <Status art="state-error" title={title} desc={desc}><PrimaryBtn className="s-empty-cta" testId="retry" onClick={reload}>{retry}</PrimaryBtn></Status>
    </Shell>
  );
}

/** 불러오기 뼈대 — 안내 한 줄(작은 회색 · 모든 화면 한 모양) + 화면 짜임을 닮은 막대 (pv-109) */
function Skel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="b6-skel" aria-label={label}>
      <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="b6-skel-note">{label}</Text>
      {children}
    </section>
  );
}

/** 약관 글 — 조문 제목 막대 + 글줄 막대 */
export function SkelDoc({ label }: { label: string }) {
  return (
    <Skel label={label}>
      {bar(W(1.4), "var(--seed-dimension-x6)")}
      {[0, 1, 2].map((i) => (
        <div className="b6-skel-block" key={i}>
          {bar(W(1.8), "var(--seed-dimension-x5)")}
          <Skeleton className="b6-skel-line" radius="full" style={{ height: "var(--seed-dimension-x4)" }} />
          <Skeleton className="b6-skel-line" radius="full" style={{ height: "var(--seed-dimension-x4)" }} />
          {bar(W(2.2), "var(--seed-dimension-x4)")}
        </div>
      ))}
    </Skel>
  );
}

/** 채팅 — 왼쪽 · 오른쪽 말풍선 막대 */
export function SkelChat({ label }: { label: string }) {
  const rows: [boolean, number][] = [[false, 2.4], [true, 2], [false, 1.6], [true, 2.6]];
  return (
    <Skel label={label}>
      <div className="b6-skel-msgs">
        {rows.map(([mine, w], i) => <div key={i} className={`b6-skel-msg${mine ? " is-mine" : ""}`}>{box(W(w), "var(--seed-dimension-x12)")}</div>)}
      </div>
    </Skel>
  );
}

/** 기록 — 섹션 제목 막대 + 3열 사진 칸 */
export function SkelGrid({ label }: { label: string }) {
  return (
    <Skel label={label}>
      {bar(W(1.6), "var(--seed-dimension-x5)")}
      <div className="b6-skel-grid">{[0, 1, 2, 3, 4, 5].map((i) => <Skeleton key={i} className="b6-skel-cell" radius="8" style={{ borderRadius: "var(--seed-radius-r4)" }} />)}</div>
    </Skel>
  );
}

/** 목록 · 줄 — 앞 둥근 칸 + 두 줄 막대 */
export function SkelRows({ label, rows = 4 }: { label: string; rows?: number }) {
  return (
    <Skel label={label}>
      <div className="b6-skel-rows">
        {Array.from({ length: rows }).map((_, i) => (
          <div className="k-skel-row" key={i}>
            {box("calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))", "calc(var(--seed-dimension-x10) + var(--seed-dimension-x1))")}
            <span className="k-skel-text">{bar(W(i % 2 ? 1.6 : 2.1))}{bar(W(i % 2 ? 2.4 : 1.9), "var(--seed-dimension-x4)")}</span>
          </div>
        ))}
      </div>
    </Skel>
  );
}

/** 사진 3열 — 칸을 누르면 크게 본다. remote = 기기에 없는 사진(오프라인) */
export type Photo = { id: string; slot: string; src: string; masked: number };
export function PhotoGrid({ photos, onOpen, remote, hint }: { photos: Photo[]; onOpen?: (p: Photo) => void; remote?: (slot: string) => string; hint?: string }) {
  return (
    <>
    {/* 안내는 사진 묶음 위 한 줄 · 한 번만 — 칸 아래는 이름만 (rv-119) */}
    {hint ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="n-ph-note">{hint}</Text> : null}
    <ul className="n-grid">
      {photos.map((p) => (
        <li key={p.id}>
          <button type="button" className="n-ph press" data-testid={`photo-tile-${p.id}`} aria-label={p.slot} onClick={() => onOpen?.(p)}>
            {remote ? <span className="n-ph-off"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="currentColor" /></svg></span> : <img src={p.src} alt={""} />}
            {!remote ? <span className="n-ph-chip"><StatusPill>{t("screens.record-view.default.photo.masked-count", { n: p.masked })}</StatusPill></span> : null}
          </button>
          <Text as="span" textStyle="t5Medium" className="n-ph-n">{remote ? remote(p.slot) : p.slot}</Text>
        </li>
      ))}
    </ul>
    </>
  );
}

/** 접는 질문 한 줄 (자주 묻는 질문) */
export function Faq({ open, onToggle, question, answer, testId }: { open: boolean; onToggle: () => void; question: string; answer: string; testId: string }) {
  return (
    <li className={open ? "is-open" : ""}>
      <button type="button" className="n-faq-q press" aria-expanded={open} data-testid={testId} onClick={onToggle}>
        <Text as="span" textStyle="t6Bold">{question}</Text>
        <svg className="n-faq-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="n-faq-a">{answer}</Text> : null}
    </li>
  );
}

/** 한 번 쓰고 마는 상태(고른 공지 · 누른 사진)를 화면이 바뀌어도 잇는 작은 보관함 */
export function useKept<T>(key: string, initial: T): [T, (v: T) => void] {
  const read = (): T => { try { const s = sessionStorage.getItem(key); return s ? (JSON.parse(s) as T) : initial; } catch { return initial; } };
  const [v, setV] = useState<T>(read);
  return [v, (n: T) => { try { sessionStorage.setItem(key, JSON.stringify(n)); } catch { /* 저장 못 해도 화면은 그대로 */ } setV(n); }];
}
