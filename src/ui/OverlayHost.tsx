import { useState, type ReactNode } from "react";
import { Text } from "@seed-design/react";
import { fill, stateContent, type ContentNode } from "../lib/content";
import { stateDef } from "../lib/spec";
import { clicksOf } from "../engine/rules";
import { FloatingSheet } from "../components/custom/FloatingSheet";
import { ToastPill } from "../components/custom/ToastPill";
import { OpkIcon } from "../components/custom/OpkIcon";
import { DayRow, type Slot } from "./parts";
import { AlertDialog, RadioList, RadioRow } from "./seed";
import { ListRow } from "./rows";
import { LineBtn, PrimaryBtn, TextBtn } from "./btn";

type Ov = { active?: { id: string; kind: string; open: { waitFor: string; steps: { click?: string }[] } }; open: (id: string) => boolean; close: () => void };
const RESERVED = new Set(["change", "counter", "alt", "title", "description", "confirm", "close", "cancel", "disabled", "confirm-title", "confirm-description"]);

type Props = {
  screen: string; view: string; ov: Ov; slots?: Slot[]; clashBadge?: string; clashReason?: (s: Slot) => string;
  onConfirm?: (id: string) => void;
  /** 되돌릴 수 없는 확정을 묻는 확인 창 id — 확정은 약한 보조 버튼, 취소가 주 버튼 (DR-64) */
  weakConfirm?: string[];
  /** 겹침 시트 id → 시트 안 고르는 줄 (예: 시공 날짜) */
  extra?: Record<string, ReactNode>;
  /** 고른 날짜(본문과 같은 선택) — 주면 시트도 같은 선택으로 열린다 */
  picked?: string | null;
  onPick?: (id: string) => void;
  /** 이 id 의 겹침 화면은 화면이 직접 그린다 */
  skip?: string[];
  /** 날짜를 골라야 확정되는 시트 id(이름에 slot 이 없어도) */
  pickDay?: string[];
  /** 시트 id → 하나만 고르는 선택지(고르기 전 확정 비활성). testId 가 겹침 화면 열기 id 와 같으면 고르면서 그 화면을 연다 */
  choices?: Record<string, { id: string; label: string; testId: string }[]>;
};

/** 겹침 화면 한 곳 — 토스트 · 다이얼로그 · 시트. 내용은 그 상태 content 의 overlay id 묶음에서 온다. 말풍선은 누른 자리 곁에서 화면이 그린다 */
export function OverlayHost({ screen, view, ov, slots, clashBadge, clashReason, onConfirm, weakConfirm = [], extra, picked: pickedIn, onPick, skip = [], pickDay = [], choices }: Props) {
  const [choice, setChoice] = useState<string | null>(null);
  const [local, setLocal] = useState<string | null>(null);
  const picked = pickedIn !== undefined ? pickedIn : local;
  const setPicked = (id: string) => { setLocal(id); onPick?.(id); };
  const a = ov.active;
  if (!a) return null;
  const cnt = stateContent(screen, view);
  const node = cnt[a.id];
  if (a.kind === "toast") return <ToastPill message={typeof node === "string" ? fill(node) : ""} testId={a.open.waitFor} />;
  if (a.kind === "popover" || skip.includes(a.id) || typeof node !== "object") return null;
  const n = node as ContentNode;
  const s = (k: string, v?: Record<string, string | number>) => (typeof n[k] === "string" ? fill(n[k] as string, v) : undefined);
  const done = (confirmId?: string) => { ov.close(); onConfirm?.(confirmId ?? a.id); };

  if (a.kind === "dialog") {
    const weak = weakConfirm.includes(a.id) || a.id === "withdraw-confirm-dialog"; // 탈퇴 확인 창만 그만두기(취소)가 주 버튼 — 사용자 결정 2026-11-11
    const yes = s("confirm");
    const no = s("cancel") ?? s("close");
    return (
      <AlertDialog title={s("title") ?? ""} desc={s("description")} testId={a.open.waitFor} onClose={ov.close}>
        {weak ? (
          <>
            {yes ? <LineBtn kind="gray" className="cta-56" testId={`${a.id}-yes`} onClick={() => done()}>{yes}</LineBtn> : null}
            {no ? <PrimaryBtn testId={`${a.id}-no`} onClick={ov.close}>{no}</PrimaryBtn> : null}
          </>
        ) : (
          <>
            {no ? <LineBtn kind="gray" className="cta-56" testId={`${a.id}-no`} onClick={ov.close}>{no}</LineBtn> : null}
            {yes ? <PrimaryBtn testId={`${a.id}-yes`} onClick={() => done()}>{yes}</PrimaryBtn> : null}
          </>
        )}
      </AlertDialog>
    );
  }

  // 시트 — 이 시트에서 한 단계 더 가는 겹침 화면(확인 창 등)이 있으면 그 id 를 누름 대상에 붙인다
  const mine = clicksOf(a as never);
  const kids = (stateDef(screen, view)?.overlays ?? []).map(clicksOf).filter((c) => c.length === mine.length + 1 && c.slice(0, mine.length).join(">") === mine.join(">")).map((c) => c[c.length - 1]);
  const isSlot = /slot/.test(a.id) || pickDay.includes(a.id);
  const list = choices?.[a.id];
  const chosen = list?.find((c) => c.id === choice);
  const day = slots?.find((x) => x.id === picked);
  const options = Object.keys(n).filter((k) => typeof n[k] === "string" && !RESERVED.has(k) && !k.includes(".") && !/note$/.test(k) && k !== "date-note");
  const matchKid = (k: string) => kids.find((id) => id.endsWith(`-${k}`) || id.includes(`-${k}-`));
  const usedKids = new Set([...options.map(matchKid).filter(Boolean) as string[], ...(list?.map((c) => c.testId) ?? [])]);
  const confirmKid = kids.find((k) => !usedKids.has(k));
  const label = isSlot ? (day ? s("confirm", { date: day.day }) : (s("disabled") ?? s("confirm"))) : s("confirm");
  const noteKeys = Object.keys(n).filter((k) => /note$/.test(k) && k !== "date-note" && typeof n[k] === "string");
  const rows: ReactNode = isSlot && slots ? (
    <RadioList className="b-days" value={picked ?? ""} onValueChange={setPicked}>{slots.map((x) => <DayRow key={x.id} slot={x} badge={clashBadge} reason={clashReason?.(x)} />)}</RadioList>
  ) : null;
  return (
    <FloatingSheet open onClose={ov.close} testId={a.open.waitFor} title={isSlot && day && s("confirm-title") ? (s("confirm-title", { dateTime: `${day.day} ${day.time}` }) ?? "") : (s("title") ?? "")} description={isSlot && day && s("confirm-description") ? s("confirm-description") : s("description")}
      footer={<>
        {label ? (
          <PrimaryBtn disabled={(isSlot && !day) || (!!list && !chosen)} testId={confirmKid ?? "sheet-confirm"}
            onClick={() => { const kid = chosen && (kids.includes(chosen.testId) ? chosen.testId : (kids.length === 1 && !confirmKid ? kids[0] : undefined)); if (kid && ov.open(kid)) return; if (confirmKid && ov.open(confirmKid)) return; done(); }}>{label}</PrimaryBtn>
        ) : null}
        {s("close") ? <TextBtn onClick={ov.close}>{s("close")}</TextBtn> : null}
      </>}>
      {isSlot && s("date-note") ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="b-datenote">{s("date-note")}</Text> : null}
      {rows}
      {extra?.[a.id]}
      {list ? (
        <RadioList className="b-days" label={s("title")} value={choice ?? ""} onValueChange={setChoice}>
          {list.map((c) => <RadioRow key={c.id} value={c.id} title={c.label} testId={c.testId} textStyle="t5Bold" onPick={() => { if (kids.includes(c.testId)) ov.open(c.testId); }} />)}
        </RadioList>
      ) : null}
      {noteKeys.map((k) => <p key={k} className="jd-offnote"><OpkIcon name="wifi-off" size={20} /><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{s(k)}</Text></p>)}
      {options.length ? (
        <ul className="s-list">
          {options.map((k) => <ListRow key={k} title={s(k)} aria={s(k)} testId={matchKid(k) ?? `option-${k}`} onClick={() => { const id = matchKid(k); if (id && ov.open(id)) return; done(k); }} />)}
        </ul>
      ) : null}
    </FloatingSheet>
  );
}
