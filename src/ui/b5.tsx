// 5묶음(notifications · training · issue-report · my-page · activity-settings) 공용 부품 — 정본 시안 src/preview/b 의 kit.tsx · parts.tsx · MyPageB · ActivitySettingsB 를 그대로 옮기고 문구는 content.json 키로만 받는다.
import "./b5.css";
import type { ReactNode } from "react";
import { SwitchControl, SwitchHiddenInput, SwitchRoot, SwitchThumb, Text } from "@seed-design/react";
import { has, t } from "../lib/content";
import { InputBox } from "./b4";
import { PickChip, PickField } from "./seed";
import { ListRow } from "./rows";

/** 상태별 문구 — 그 상태에 키가 있으면 그것을, 없으면 default 의 것을 쓴다 */
export function keysOf(screen: string, view: string) {
  const base = `screens.${screen}.${view}`;
  const def = `screens.${screen}.default`;
  const own = (k: string) => has(`${base}.${k}`);
  const K = (k: string) => (own(k) ? `${base}.${k}` : `${def}.${k}`);
  const T = (k: string, v?: Record<string, string | number>) => t(K(k), v);
  return { base, def, own, K, T };
}

/** 섹션 머리 — 제목 (+ 오른쪽 작은 글자) */
export function Band({ children, aside }: { children: ReactNode; aside?: string }) {
  return (
    <div className="s-band">
      <Text as="h2" textStyle="t7Bold">{children}</Text>
      {aside ? <Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="num">{aside}</Text> : null}
    </div>
  );
}

/** 칩 한 줄 — SEED Chip. 고름 = 브랜드 한 가지 (여러 개 · 하나 모두) */
export function Chips({ items, on, onPick, label, className = "", pickTestId }: { items: { id: string; label: string; testId?: string; aria?: string }[]; on: string | string[]; onPick?: (id: string) => void; label: string; className?: string; pickTestId?: string }) {
  const sel = (id: string) => (Array.isArray(on) ? on.includes(id) : on === id);
  return (
    <div className={`k-chips ${className}`} role="group" aria-label={label} data-testid={pickTestId}>
      {items.map((c) => <PickChip key={c.id} on={sel(c.id)} ariaLabel={c.aria} testId={c.testId} onClick={() => onPick?.(c.id)}>{c.label}</PickChip>)}
    </div>
  );
}

/** 값 행 — 앞 아이콘 · 회색 라벨 · 굵은 현재 값 · › (DR-48). 누르면 바꾸는 화면으로 (ListRow 하나) */
export function SetRow({ tile, label, value, muted, onClick, aria, testId, disabled }: { tile: string; label: string; value: ReactNode; muted?: boolean; onClick?: () => void; aria: string; testId?: string; disabled?: boolean }) {
  return <ListRow tile={tile} title={value} meta={label} aria={aria} onClick={onClick ?? (() => undefined)} testId={testId} set={{ muted, soft: disabled }} />;
}

/** 알림 스위치 줄 — 이름 + 켜짐/꺼짐 한 줄 설명(앱 설정 토글 줄과 같은 짜임 · n-sw) + SEED Switch */
export function SwitchLine({ label, note, on, onChange, aria, disabled, testId }: { label: string; note: string; on: boolean; onChange?: (v: boolean) => void; aria: string; disabled?: boolean; testId?: string }) {
  return (
    <li className={`s-li a-sw n-sw${disabled ? " is-lock" : ""}`}>
      <span className="a-sw-t">
        <Text as="span" textStyle="t6Bold">{label}</Text>
        <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{note}</Text>
      </span>
      <SwitchRoot size="24" checked={on} disabled={disabled} onCheckedChange={(c) => onChange?.(c)} aria-label={aria} data-testid={testId}><SwitchControl><SwitchThumb /></SwitchControl><SwitchHiddenInput /></SwitchRoot>
    </li>
  );
}

/** 입력 칸 모양의 값 — 누르면 고르는 칸(SEED FieldButton) · locked = 읽기 전용(SEED TextField 회색 면) */
export function FieldBtn({ label, value, placeholder, locked, onClick, active, aria, testId }: { label: string; value?: string; placeholder?: string; locked?: boolean; onClick?: () => void; active?: boolean; aria?: string; testId?: string }) {
  if (locked) return <InputBox mode="readonly" label={label} value={value ?? ""} placeholder={placeholder} />;
  return <PickField label={label} value={value} placeholder={placeholder} onClick={onClick} active={active} ariaLabel={aria ?? label} testId={testId} />;
}

/** 점 세 개 — 알림 줄 오른쪽 위 메뉴 버튼 */
export function MoreIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.8" fill="currentColor" /><circle cx="12" cy="12" r="1.8" fill="currentColor" /><circle cx="18.5" cy="12" r="1.8" fill="currentColor" /></svg>;
}

