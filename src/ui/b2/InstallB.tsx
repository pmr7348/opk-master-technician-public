// 시안용 임시 문구 — 시공 진행(install-flow) · 시공 / A/S 점검 모든 필수 상태 + 겹침(시트 · 다이얼로그). 문구는 content.json 키만 읽고 없는 키는 fallback 으로 두며 보고한다.
// 근거 ref: baeminconnect 031(촬영 단계 · 목록) · toss 045(동의 시트) · toss 046(완료) · paywork 031(기다림) · tosssecurities 052(시트) · measure-flow B′(사진 목록 + 3D 안내)
// 패턴 id: ux-13 · ux-07 · ux-05 · ux-06 · ux-09 · ux-08 · cmp-19 · cmp-04 · cmp-05 · cmp-11 · cmp-12 · cmp-21 · vis-05 · vis-07 · vis-13 · ux-26
import { useState, type ReactNode } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { Bar, Confirm, ErrorView, OfflineBanner, Problem, Sheet, Shell, SkelList, SkelLead } from "./kit";
import { Pill, TopBar, g, stateParam } from "./parts";
import { ct, cm } from "./ct";
import { Done, InfoRow, InputBox, Lead, OptX, PickRow, PickSheet, Status, StepTop, useOv } from "./s3kit";
import { LineBtn } from "../btn";
import { AlertDialog, CheckRow, RadioList } from "../seed";
import { sample } from "../../mocks/b2data";
import { jobSample } from "../../mocks/data";
import { damageDraft, goBack, goState, openCamera, resetDamage, toJob } from "./flow";
const p1 = "/assets/photos/photo-pair1-before.jpg";
const p2 = "/assets/photos/photo-pair2-before.jpg";
const a1 = "/assets/photos/photo-pair1-after.jpg";

const TOTAL = 5;
const AS_TOTAL = 6;
const isAS = (st: string) => st.startsWith("as-");
const stepOf = (st: string): number => {
  if (isAS(st)) {
    if (st.startsWith("as-consent") || st === "as-photos-consent-pending") return st === "as-photos-consent-pending" ? 3 : 1;
    if (st === "as-written-record" || st === "as-symptom-note") return 2;
    if (st === "as-before-photos") return 3; /* 순서: 동의 1 · 증상 2 · 조치 전 사진 3 · 조치 내용 4 · 조치 후 사진 5 · 제출 6 (flows pc-41 · rv-63) */
    if (st === "as-note" || st === "as-out-of-warranty" || st === "as-hold") return 4;
    if (st === "as-after-photos" || st === "as-photos-incomplete" || st === "as-photos-partial") return 5;
    return 6;
  }
  if (st.startsWith("consent") || st.startsWith("damage") || st === "product-damage" || st === "default" || st === "offline-consent") return 1;
  if (st === "written-record" || st === "photos-consent-pending" || st.startsWith("before") || st === "offline") return 2;
  if (st.startsWith("after")) return 3;
  if (st === "video") return 4;
  return 5;
};

type SlotState = "done" | "next" | "empty" | "locked";
type Slot = { id: string; name: string; guide?: string; icon: string; tip: string; state: SlotState; shot?: string; cls?: string };

const mk = (): Record<string, Omit<Slot, "state">> => ({
  front: { id: "front", name: cm("photo-guide.slot.front", undefined, ""), guide: "front", icon: "front", tip: cm("photo-guide.front"), shot: p1, cls: "" },
  left: { id: "left", name: cm("photo-guide.slot.left"), guide: "left", icon: "left", tip: cm("photo-guide.left"), shot: p2, cls: "ph-l" },
  right: { id: "right", name: cm("photo-guide.slot.right"), guide: "right", icon: "right", tip: cm("photo-guide.right"), shot: p2, cls: "ph-r" },
  ceiling: { id: "ceiling", name: cm("photo-guide.slot.ceiling"), guide: "ceiling", icon: "ceiling", tip: cm("photo-guide.ceiling"), shot: p1, cls: "ph-l" },
  floor: { id: "floor", name: cm("photo-guide.slot.floor"), guide: "floor", icon: "floor", tip: cm("photo-guide.floor"), shot: p1, cls: "ph-r" },
  ifront: { id: "ifront", name: cm("photo-guide.slot.front"), guide: "install-front", icon: "install-front", tip: cm("photo-guide.install.front"), shot: a1, cls: "" },
  iopen: { id: "iopen", name: cm("photo-guide.slot.open"), guide: "install-open", icon: "install-open", tip: cm("photo-guide.install.open"), shot: a1, cls: "ph-l" },
  iclosed: { id: "iclosed", name: cm("photo-guide.slot.closed"), guide: "install-closed", icon: "install-closed", tip: cm("photo-guide.install.closed"), shot: a1, cls: "ph-r" },
  ihard: { id: "ihard", name: cm("photo-guide.slot.hardware"), guide: "install-hardware", icon: "install-hardware", tip: cm("photo-guide.install.hardware"), shot: a1, cls: "ph-r" },
  asb: { id: "asb", name: cm("photo-guide.slot.before"), icon: "as-before", tip: cm("photo-guide.as.before"), shot: p2, cls: "ph-l" },
  asa: { id: "asa", name: cm("photo-guide.slot.after"), icon: "as-after", tip: cm("photo-guide.as.after"), shot: a1, cls: "ph-l" },
});
const pick = (ids: string[], states: SlotState[]): Slot[] => { const m = mk(); return ids.map((id, i) => ({ ...m[id], state: states[i] })); };

/** 사진 단계 화면 → 칸 구성 */
function slotsFor(st: string): Slot[] {
  const B = ["front", "left", "right", "ceiling", "floor"];
  const A = ["ifront", "iopen", "iclosed", "ihard"];
  switch (st) {
    case "before-photos": return pick(B, ["done", "done", "done", "done", "done"]);
    case "before-photos-incomplete": return pick(B, ["done", "done", "done", "next", "empty"]);
    case "before-photos-guide": return pick(B, ["empty", "empty", "empty", "empty", "empty"]);
    case "before-photos-partial": return pick(B, ["done", "locked", "locked", "done", "done"]);
    case "after-photos": return pick(A, ["done", "done", "done", "done"]);
    case "after-photos-incomplete": return pick(A, ["done", "done", "next", "empty"]);
    case "after-photos-partial": return pick(A, ["done", "locked", "done", "done"]);
    case "as-before-photos": return pick(["asb"], ["done"]);
    case "as-after-photos": return pick(["asa"], ["done"]);
    case "as-photos-incomplete": return pick(["asb", "asa"], ["done", "next"]);
    case "as-photos-partial": return pick(["asb", "asa"], ["done", "locked"]);
    default: return pick(B, ["done", "done", "done", "done", "done"]);
  }
}

export function PhotoStep({ st, t, top, privacy, noteSrc, measure, onCamera, onNext, onView }: { onView?: () => void; st: string; t: ReturnType<typeof ct>; top: ReactNode; privacy?: boolean; noteSrc?: ReturnType<typeof ct>; measure?: boolean; onCamera?: () => void; onNext?: () => void }) {
  const slots = slotsFor(measure ? `before-${st}` : st);
  const done = slots.filter((s) => s.state === "done").length;
  const remain = slots.filter((s) => s.state !== "done" && s.state !== "locked"); /* pv-97 실제 남은 칸 */
  const next = remain[0]; /* 다음 차례 = 아직 안 찍은 첫 칸 */
  const lockedN = slots.filter((s) => s.state === "locked").length;
  const [focus, setFocus] = useState((next ?? slots[0]).id);
  const [ov, setOv] = useOv();
  const cur = slots.find((s) => s.id === focus)!;
  const left = remain.length;
  const allDone = left === 0;
  const partial = st.includes("partial");
  const ready = allDone;
  const guideIds = slots.filter((s) => s.guide);
  const lock = (n: string) => ov === n;
  const noteT = (k: string, fb: string) => (noteSrc ?? ct("install-flow", "before-photos-incomplete"))(k, fb);
  const bar = left > 0 && done > 0 ? (
    <Bar note={<Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{noteT("disabled-next", "")}</Text>}>
      <ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" data-testid="capture-remaining" onClick={onCamera}><span key={focus} className="b-cta-label">{noteT("capture-remaining-photo", "").replace("{slot}", (remain.find((s) => s.id === focus) ?? next).name)}</span></ActionButton>
    </Bar>
  ) : left > 0 ? (
    /* 0장 — 다음 비활성 (screens.json before-photos-guide 는 next-step 이지만 찍기 전에는 켜지지 않는다 · structure-builder 확인 요청) */
    <Bar note={<Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{noteT("disabled-next", "")}</Text>}>
      <ActionButton className="cta-56 b-cta b-disabled" variant="brandSolid" size="large" disabled>{t("next-step")}</ActionButton>
    </Bar>
  ) : (
    <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" data-testid="next-step" onClick={onNext}>{t("next-step")}</ActionButton></Bar>
  );
  void lock; void setOv; void ready;
  return (
    <Shell top={top} bar={bar}>
      <Lead title={st.includes("incomplete") || st === "offline" ? t("title", "", { left }) : t("title")} desc={st.includes("incomplete") ? undefined : t("description")} />
      {partial ? null : null}
      {allDone ? (
        <section className="b-shot s3-asart b-in" style={{ ["--i" as string]: 1 }} aria-label={cm("photo-guide.card-title.done", { n: done }, "")}>
          <img src={g("done-install")} alt={""} />
          <div className="b-shot-body">
            <Text as="p" textStyle="t6Bold">{lockedN ? cm("photo-guide.card-desc.done-locked", { n: done, locked: lockedN }, "") : cm("photo-guide.card-desc.done", { n: done }, "")}</Text>
          </div>
        </section>
      ) : cur.guide ? (
        <section className="b-shot b-in" style={{ ["--i" as string]: 1 }} aria-label={cur.name}>
          <div className="b-shot-media">
            <div className="b-guide-float">
              {guideIds.map((s) => (
                <img key={s.id} className={`b-guide-img${s.id === focus ? " is-on" : ""}`} src={`/assets/2d-v2/guide-${s.guide}.svg`} alt={s.id === focus ? cm(`photo-guide.alt.${s.guide}`) : ""} aria-hidden={s.id !== focus} />
              ))}
            </div>
          </div>
          <div key={focus} className="b-shot-body" aria-live="polite">
            <Text as="p" textStyle="t6Bold">{cm(cur.id === next?.id ? "photo-guide.card-title.next" : "photo-guide.card-title.preview", { slot: cur.name })}</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{cur.tip}</Text>
          </div>
        </section>
      ) : (
        <section className="b-shot s3-asart b-in" style={{ ["--i" as string]: 1 }} aria-label={cur.name}>
          <img src={g(`photo-slot-${cur.icon}`)} alt={cm(`photo-guide.alt.${cur.icon}`)} />
          <div className="b-shot-body">
            <Text as="p" textStyle="t6Bold">{cm("photo-guide.card-title.next", { slot: cur.name })}</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{cur.tip}</Text>
          </div>
        </section>
      )}
      <section className="b-sec b-in" style={{ ["--i" as string]: 2 }} aria-label={cm("photo-list.heading", { total: slots.length })}>
        <div className="b-sec-head">
          <Text as="h2" className="b-sec-title" textStyle="t7Bold">{cm("photo-list.heading", { total: slots.length })}</Text>
          {allDone ? null : <Text className="num" textStyle="t5Medium" color="fg.neutralMuted">{cm("photo-list.count", { done })}</Text>}
        </div>
        <ul className="b-rows">
          {slots.map((s, i) => {
            const isNext = s.id === next?.id && !allDone;
            const label = s.state === "done" ? cm("photo-list.state.done") : s.state === "locked" ? t("slot-locked") : isNext ? cm("photo-list.state.next") : cm("photo-list.state.empty");
            return (
              <li key={s.id} className={`b-row${s.state === "done" ? " is-done" : ""}${isNext ? " is-next is-pulse" : ""}${s.state !== "done" && s.state !== "locked" && s.id === focus ? " is-focus" : ""}${s.state === "locked" ? " is-locked" : ""}`} style={{ ["--i" as string]: i }}>
                <button type="button" className="b-row-btn press" onClick={() => { if (s.state === "done") onView?.(); else if (s.state !== "locked") { if (s.id === focus && onCamera) onCamera(); else setFocus(s.id); } }}
                  aria-label={s.state === "done" ? cm("photo-list.aria.done", { slot: s.name }) : cm("photo-list.aria.other", { slot: s.name, state: label })}>
                  <span className="b-row-thumb">
                    <span className="b-row-img">
                      {s.state === "done" ? (
                        <>
                          <img className={`ph ${s.cls}`} src={s.shot} alt={""} />
                          <span className="b-row-ok" aria-hidden="true"><OpkIcon name="check" /></span>
                        </>
                      ) : <img className="ic" src={g(`photo-slot-${s.icon}`)} alt={""} />}
                    </span>
                  </span>
                  <span className="b-row-text">
                    <Text as="span" textStyle="t6Bold" color="fg.neutral">{s.name}</Text>
                    {isNext ? <Text as="span" className="b-row-pill" textStyle="t5Bold" color="inherit">{label}</Text>
                      : s.state === "locked" ? <Text as="span" className="s3-lock" textStyle="t5Medium"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" fill="currentColor" /><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>{label}</Text>
                      : <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{label}</Text>}
                  </span>
                  {s.state === "done" ? <OpkIcon name="chevron-right" className="b-row-chev" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
      {privacy === false ? null : (
        <p className="b-tip b-in" style={{ ["--i" as string]: 3 }}>
          <img className="b-tile-ico" src={g("tile-shield")} alt={""} />
          <Text textStyle="t5Regular" color="fg.neutral">{t("privacy-note")}</Text>
        </p>
      )}
    </Shell>
  );
}

/** 촬영 동의 받는 방법 4가지(시트) — 줄을 누르면 그 방법의 확인 창으로 */
export function ConsentFlow({ t, ov, setOv, kind, src, paperLabel, onSent }: { t: ReturnType<typeof ct>; ov: string | null; setOv: (v: string | null) => void; kind: "again" | "reused" | "waiting"; src?: ReturnType<typeof ct>; paperLabel?: string; onSent?: () => void }) {
  const close = () => setOv(null);
  const other = kind === "waiting";
  const base = src ?? ct("install-flow", "consent-again");
  const methodT = (k: string) => base(`consent-method-sheet.${k}`);
  const sms = base;
  const paperT = paperLabel ?? base("consent-method-sheet.paper");
  return (
    <>
      {!other && kind !== "reused" ? (
        <PickSheet testId="consent-method-sheet" open={ov === "consent-method-sheet"} onClose={close} title={methodT("title")} desc={methodT("description")} close={methodT("close")}>
          <PickRow testId="method-qr" tile="tile-qr" title={methodT("qr")} onPick={() => setOv("consent-qr-dialog")} />
          <PickRow testId="method-sms" tile="tile-chat" title={methodT("sms")} onPick={() => setOv("consent-sms-sheet")} />
          <PickRow testId="method-assist" tile="tile-person" title={methodT("assist")} onPick={() => setOv("consent-assist-dialog")} />
          <PickRow testId="method-decline" tile="tile-shield" title={methodT("decline")} onPick={() => setOv("consent-decline-dialog")} />
          <PickRow testId="method-paper" tile="tile-sign" title={paperT} onPick={() => setOv("consent-paper-dialog")} />
        </PickSheet>
      ) : null}
      {kind === "reused" ? (
        <PickSheet testId="consent-method-sheet" open={ov === "consent-method-sheet"} onClose={close} title={methodT("title")} desc={methodT("description")} close={methodT("close")}>
          <PickRow testId="method-qr" tile="tile-qr" title={methodT("qr")} onPick={() => setOv("consent-qr-dialog")} />
          <PickRow testId="method-sms" tile="tile-chat" title={methodT("sms")} onPick={() => setOv("consent-sms-sheet")} />
          <PickRow testId="method-assist" tile="tile-person" title={methodT("assist")} onPick={() => setOv("consent-assist-dialog")} />
          <PickRow testId="method-decline" tile="tile-shield" title={methodT("decline")} onPick={() => setOv("consent-decline-dialog")} />
          <PickRow testId="method-paper" tile="tile-sign" title={paperT} onPick={() => setOv("consent-paper-dialog")} />
        </PickSheet>
      ) : null}
      {other ? (
        <PickSheet testId="consent-other-method-sheet" open={ov === "consent-other-method-sheet"} onClose={close} title={t("consent-other-method-sheet.title")} desc={t("consent-other-method-sheet.description")} close={t("consent-other-method-sheet.close")}>
          <PickRow tile="tile-qr" title={t("consent-other-method-sheet.qr")} onPick={() => setOv("consent-qr-dialog")} />
          <PickRow tile="tile-chat" title={t("consent-other-method-sheet.sms")} onPick={() => setOv("consent-sms-sheet")} />
          <PickRow tile="tile-sign" title={t("consent-other-method-sheet.paper")} onPick={() => setOv("consent-paper-dialog")} />
        </PickSheet>
      ) : null}
      <Sheet testId="consent-sms-sheet" open={ov === "consent-sms-sheet"} onOpenChange={(o) => !o && close()} title={sms("consent-sms-sheet.title")} desc={sms("consent-sms-sheet.description")} confirm={sms("consent-sms-sheet.confirm")} close={sms("consent-sms-sheet.close")} onConfirm={onSent}>
        <InputBox testId="consent-phone-input" label={sms("consent-sms-sheet.phone-label")} value={sample.phone} inputMode="numeric" />
      </Sheet>
    </>
  );
}

export function Dlg({ ov, id, t, tone = "brand", onYes, onNo }: { ov: string | null; id: string; t: ReturnType<typeof ct>; tone?: "brand" | "neutral"; onYes?: () => void; onNo?: () => void }) {
  if (ov !== id) return null;
  return <Confirm testId={id} title={t(`${id}.title`)} desc={t(`${id}.description`)} yes={t(`${id}.confirm`)} no={t(`${id}.cancel`)} tone={tone} onYes={onYes} onNo={onNo} />;
}

/** QR 동의 창 — 고객 휴대폰으로 찍는 QR (시안용 무늬) */
export function QrDialog({ t, onClose }: { t: ReturnType<typeof ct>; onClose?: () => void }) {
  const cells = Array.from({ length: 169 }, (_, i) => ((i * 7 + Math.floor(i / 13) * 3) % 5 < 2));
  return (
    <AlertDialog title={t("consent-qr-dialog.title")} desc={t("consent-qr-dialog.description")} testId="consent-qr-dialog" onClose={onClose}
      media={<div className="s3-qr" aria-hidden="true">
        {cells.map((on, i) => <i key={i} className={on ? "on" : ""} />)}
        <span className="s3-qr-f is-a" /><span className="s3-qr-f is-b" /><span className="s3-qr-f is-c" />
      </div>}>
      <LineBtn kind="gray" className="cta-56" testId="consent-qr-close" onClick={onClose}>{t("consent-qr-dialog.close")}</LineBtn>
    </AlertDialog>
  );
}

export function InstallB() {
  const st = stateParam("default");
  const as = isAS(st);
  const t = ct("install-flow", st);
  const D = ct("install-flow", "default");
  const [ov, setOv] = useOv();
  const close = () => setOv(null);
  const [dmg, setDmgS] = useState(damageDraft.kind);
  const setDmg = (v: string) => { damageDraft.kind = v; setDmgS(v); };
  const [handling, setHandling] = useState("hold");
  const [stopR, setStopR] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const noteFilled = Object.values(notes).some((v) => v.trim());
  const n = stepOf(st);
  const job = jobSample(as ? "as-arrival-day" : "install-arrival-day"); // 작업 상세와 같은 표본 한 출처
  const topTitle = as ? D("as-top-bar-title", "") : D("top-bar-title");
  const to = (s: string) => () => goState(s);
  const back = () => goBack("job-detail", as ? "as-arrival-day" : "install-arrival-day");
  const camTo = (done: string) => () => openCamera({ screen: "install-flow", state: st }, { screen: "install-flow", state: done });
  const step = <StepTop title={topTitle} progress={D("step-progress", "", { total: as ? AS_TOTAL : TOTAL, n })} n={n} total={as ? AS_TOTAL : TOTAL} onBack={back} />;
  const plain = <TopBar back title={topTitle} onBack={back} />;
  const primary = (label: string, onClick?: () => void, disabled?: boolean, testId?: string) => (
    <ActionButton className={`cta-56 b-cta${disabled ? " b-disabled" : ""}`} variant="brandSolid" size="large" disabled={disabled} onClick={onClick} data-testid={testId}>{label}</ActionButton>
  );
  const bar = (label: string, extra?: ReactNode, note?: string, onClick?: () => void, testId?: string) => (
    <Bar note={note ? <Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{note}</Text> : undefined}>
      {primary(label, onClick, undefined, testId)}
      {extra}
    </Bar>
  );
  const other = st.includes("consent") ? t("consent-other-method-button", "") : "";
  const paperBtn = () => <ActionButton className="b-text-btn" variant="ghost" size="medium" data-testid="consent-paper-button" onClick={() => setOv("consent-paper-dialog")}>{t("consent-paper-button")}</ActionButton>;

  if (st === "loading") return <Shell top={plain} busy label={t("title")}><SkelLead lines={2} /><SkelList title={t("title")} rows={4} /></Shell>;
  if (st === "error") return <Shell top={plain}><ErrorView title={t("title")} desc={t("description")} retry={t("retry")} /></Shell>;

  /* ── 사진 단계 ── */
  if (/^(before|after)-photos|^as-(before|after)-photos|^as-photos-(incomplete|partial)/.test(st)) {
    const doneTo = /^before/.test(st) ? "before-photos" : /^after/.test(st) ? "after-photos" : "as-after-photos";
    const nextTo = st === "as-before-photos" ? "as-note" : /^as-/.test(st) ? "as-submit-confirm" : /^before/.test(st) ? "after-photos-incomplete" : "video";
    return <PhotoStep st={st} t={t} top={step} onCamera={camTo(doneTo)} onNext={to(nextTo)} onView={() => openCamera({ screen: "install-flow", state: st }, { screen: "install-flow", state: st }, "review")} />;
  }
  if (st === "offline") {
    const slots = "before-photos-incomplete";
    return (
      <>
        <PhotoOffline t={t} top={step} slots={slots} onCamera={camTo("offline")} onView={() => openCamera({ screen: "install-flow", state: st }, { screen: "install-flow", state: st }, "review")} />
      </>
    );
  }

  /* ── 제품 확인 ── */
  if (st === "default") {
    return (
      <Shell top={step} bar={bar(t("next-step"), <><LineBtn kind="gray" className="cta-56" testId="report-damage-button" onClick={() => setOv("damage-report-sheet")}>{t("report-damage")}</LineBtn><ActionButton className="b-text-btn" variant="ghost" size="medium" data-testid="stop-install-button" onClick={() => setOv("stop-install-sheet")}>{t("stop-install-button")}</ActionButton></>, undefined, to("before-photos-incomplete"), "next-step")}>
        <Lead title={t("title")} desc={t("description")} />
        <CheckGroup title={t("item.quantity")} tile="tile-door" state={t("check.state", "")} items={[[t("item-meta.quantity", "", { door: job.doorName, count: job.count, set: sample.set }), true]]} />
        <CheckGroup title={t("item.damage")} tile="photo-slot-as-before" state={t("check.state", "")} items={[[t("item-meta.damage"), false]]} />
        <Sheet testId="stop-install-sheet" disabled={!stopR} open={ov === "stop-install-sheet"} onOpenChange={(o) => !o && close()} title={t("stop-install-sheet.title")} desc={t("stop-install-sheet.description")} confirm={t("stop-install-sheet.confirm")} close={t("stop-install-sheet.close")} onConfirm={to("install-stopped")}>
          <RadioList value={stopR} onValueChange={setStopR} label={t("stop-install-sheet.title")}>
            {["size", "site", "other"].map((k) => <OptX key={k} value={k} title={t(`stop-install-sheet.reason.${k}`)} />)}
          </RadioList>
        </Sheet>
        <Sheet testId="damage-report-sheet" open={ov === "damage-report-sheet"} onOpenChange={(o) => !o && close()} title={t("damage-report-sheet.title")} desc={t("damage-report-sheet.description")} confirm={t("damage-report-sheet.confirm")} close={t("damage-report-sheet.close")} onConfirm={to("damage-reported")}>
          <RadioList value={dmg} onValueChange={setDmg} label={t("damage-report-sheet.title")}>
            {[["scratch", t("damage-type.scratch", "")], ["crack", t("damage-type.crack", "")], ["dent", t("damage-type.dent", "")]].map(([id, label]) => <OptX key={id} value={id} title={label} />)}
          </RadioList>
        </Sheet>
      </Shell>
    );
  }
  if (st === "product-damage") {
    return (
      <Shell top={step} bar={bar(t("submit-damage-report"), undefined, undefined, () => { resetDamage(); goState("damage-reported"); }, "submit-damage-report")}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <RadioList value={dmg} onValueChange={setDmg} label={t("title")} className="b-days">
            {[["scratch", t("damage-type.scratch", "")], ["crack", t("damage-type.crack", "")], ["dent", t("damage-type.dent", "")]].map(([id, label]) => <OptX key={id} value={id} title={label} />)}
          </RadioList>
        </section>
        <section className="i-text b-in" style={{ ["--i" as string]: 2 }}>
          <button type="button" className={`s3-up press${damageDraft.photos ? " is-done" : ""}`} data-testid="damage-photo-add" onClick={() => { camTo("product-damage")(); damageDraft.pending = true; }}>
            <img className={damageDraft.photos ? "is-shot" : undefined} src={damageDraft.photos ? "/assets/photos/photo-pair1-before.jpg" : g("tile-photo")} alt={""} />
            <span className="s3-up-t">
              <Text as="span" textStyle="t6Bold">{t("damage-photo-add", "")}</Text>
              {damageDraft.photos ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{cm("photo-list.count", { done: damageDraft.photos })}</Text> : null}
            </span>
            {damageDraft.photos ? <span className="s3-up-ok" aria-hidden="true"><OpkIcon name="check" /></span> : <OpkIcon name="chevron-right" className="b-row-chev s-chev" />}
          </button>
        </section>
      </Shell>
    );
  }
  if (st === "damage-reported" || st === "damage-continue-disabled") {
    const dis = st === "damage-continue-disabled";
    const typeName = t("damage-type.crack", "");
    const ho = (k: string) => t(`visit-handling-sheet.${k}`, "", { type: typeName });
    return (
      <Shell top={step} bar={bar(t("choose-visit-handling"), undefined, undefined, () => setOv("visit-handling-sheet"), "choose-handling-button")}>
        <Status art="state-offer-fail" tone="warning" warn badge={t("damage-badge", "")} title={t("title")} desc={t("description", "", { type: typeName })} />
        <Sheet testId="visit-handling-sheet" open={ov === "visit-handling-sheet"} onOpenChange={(o) => !o && close()} title={ho("title")} desc={ho("description")} confirm={ho("confirm")} close={ho("close")} onConfirm={() => { if (handling === "hold") goState("damage-hold"); else goState("default"); }}>
          <RadioList value={dis && handling === "continue" ? "" : handling} onValueChange={setHandling} label={ho("title")}>
            <OptX value="hold" title={ho("hold")} />
            <OptX testId="handling-continue-option" value="continue" title={ho("continue")} meta={dis ? ho("continue-disabled") : undefined} disabled={dis} onPick={() => { setHandling("continue"); setOv("resident-confirm-dialog"); }} />
          </RadioList>
        </Sheet>
        <Dlg ov={ov} id="resident-confirm-dialog" t={t} onYes={to("default")} onNo={close} />
      </Shell>
    );
  }
  if (st === "damage-hold" || st === "as-hold") {
    return <Shell top={step} bar={bar(t("open-job-detail"), undefined, undefined, toJob(st === "as-hold" ? "as-in-progress" : "flag-ops-check"), "open-job-detail")}><Status art="state-expired" title={t("title")} desc={t("description")} /></Shell>;
  }

  /* ── 동의 ── */
  if (st === "consent-again" || st === "as-consent") {
    return (
      <Shell top={step} bar={bar(t("request-consent"), undefined, undefined, () => setOv("consent-method-sheet"), "request-consent-button")}>
        <Status art="state-camera-permission" title={t("title")} desc={t("description")} />
        <ConsentFlow t={t} ov={ov} setOv={setOv} kind="again" onSent={to(as ? "as-consent-waiting" : "consent-waiting")} />
        {ov === "consent-qr-dialog" ? <QrDialog t={t} onClose={close} /> : null}
        <Dlg ov={ov} id="consent-assist-dialog" t={t} onYes={to(as ? "as-consent-waiting" : "consent-waiting")} onNo={close} />
        <Dlg ov={ov} id="consent-decline-dialog" t={t} onYes={to(as ? "as-written-record" : "written-record")} onNo={close} />
        <Dlg ov={ov} id="consent-paper-dialog" t={t} onYes={to(as ? "as-before-photos" : "consent-agreed")} onNo={close} />
      </Shell>
    );
  }
  if (st === "as-consent-reused") {
    const reusedRows = [t("reused-item", "", {})];
    return (
      <Shell top={step} bar={bar(t("next-step"), <LineBtn kind="gray" className="cta-56" testId="request-new-consent-button" onClick={() => setOv("consent-method-sheet")}>{t("re-consent")}</LineBtn>, undefined, to("as-before-photos"), "next-step")}>
        <Lead title={t("title")} desc={t("description", "", { date: sample.dateShort, n: reusedRows.length })} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <ul className="s-list">
            {reusedRows.map((r) => <InfoRow key={r} tile="tile-photo-done" title={cm("photo-guide.slot.before")} meta={r} end={<Pill tone="positive">{t("state.agreed", "")}</Pill>} />)}
          </ul>
          <ActionButton className="b-text-btn s3-decline" variant="ghost" size="medium" data-testid="decline-this-time-button" onClick={() => setOv("consent-decline-dialog")}>{t("decline-this-time")}</ActionButton>
        </section>
        <ConsentFlow t={t} ov={ov} setOv={setOv} kind="reused" onSent={to("as-consent-waiting")} />
        {ov === "consent-qr-dialog" ? <QrDialog t={ct("install-flow", "as-consent")} onClose={close} /> : null}
        <Dlg ov={ov} id="consent-assist-dialog" t={ct("install-flow", "as-consent")} onYes={to("as-consent-waiting")} onNo={close} />
        <Dlg ov={ov} id="consent-paper-dialog" t={ct("install-flow", "as-consent")} onYes={to("as-before-photos")} onNo={close} />
        <Dlg ov={ov} id="consent-decline-dialog" t={t} onYes={to("as-written-record")} onNo={close} />
      </Shell>
    );
  }
  if (st === "consent-waiting" || st === "as-consent-waiting" || st === "photos-consent-pending" || st === "as-photos-consent-pending") {
    const waiting = st.endsWith("waiting");
    return (
      <Shell top={step} bar={waiting
        ? bar(t("continue-without-photos"), <><LineBtn kind="gray" className="cta-56" testId="consent-other-method-button" onClick={() => setOv("consent-other-method-sheet")}>{other}</LineBtn>{paperBtn()}</>, undefined, to(as ? "as-symptom-note" : "default"), "continue-without-photos")
        : bar(t("request-other-method"), paperBtn(), t("privacy-note"), () => setOv("consent-other-method-sheet"), "consent-other-method-button")}>
        <Status art={waiting ? "state-expired" : "state-locked"} badge={waiting ? t("state-badge") : undefined} title={t("title")} desc={t("description")} />
        <ConsentFlow t={t} ov={ov} setOv={setOv} kind="waiting" onSent={to(as ? "as-consent-waiting" : "consent-waiting")} />
        {ov === "consent-qr-dialog" ? <QrDialog t={ct("install-flow", "as-consent")} onClose={close} /> : null}
        <Dlg ov={ov} id="consent-paper-dialog" t={t} onYes={to(as ? "as-before-photos" : "consent-agreed")} onNo={close} />
      </Shell>
    );
  }
  if (st === "consent-agreed" || st === "consent-partial" || st === "consent-refused") {
    const art = st === "consent-agreed" ? "state-consent" : st === "consent-partial" ? "state-consent-partial" : "state-consent-declined";
    return (
      <Shell top={step} bar={bar(t("next-step"), undefined, undefined, to(st === "consent-refused" ? "written-record" : st === "consent-partial" ? "before-photos-partial" : "before-photos-incomplete"), "next-step")}>
        <Status art={art} badge={t("state-badge")} tone={st === "consent-agreed" ? "positive" : "warning"} warn={st !== "consent-agreed"} title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "offline-consent") {
    return (
      <Shell top={step} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />} bar={bar(t("switch-to-paper-consent"), undefined, undefined, () => setOv("consent-paper-dialog"), "consent-paper-button")}>
        <Status art="state-camera-permission" title={t("title")} desc={t("description")} />
        <Dlg ov={ov} id="consent-paper-dialog" t={t} onYes={to("consent-agreed")} onNo={close} />
      </Shell>
    );
  }

  /* ── 서면 · 메모 ── */
  if (st === "written-record" || st === "as-written-record") {
    const f = as ? [["before", ""], ["after", ""]] : [["before", ""], ["after", ""], ["work", ""]];
    return (
      <Shell top={step} bar={<Bar note={noteFilled ? undefined : <Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{t("disabled-next")}</Text>}>{primary(t("next-step"), to(as ? "as-submit-confirm" : "submit-confirm"), !noteFilled, "next-step")}</Bar>}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          {f.map(([id, label]) => <InputBox key={id} label={t(`field.${id}`, label)} value={notes[id] ?? ""} onChange={(v) => setNotes({ ...notes, [id]: v })} placeholder={t("field.placeholder", "")} multiline />)}
        </section>
      </Shell>
    );
  }
  if (st === "as-symptom-note" || st === "as-note") {
    return (
      <Shell top={step} bar={bar(t("next-step"), st === "as-note" ? <ActionButton className="b-text-btn" variant="ghost" size="medium" data-testid="out-of-warranty-link" onClick={to("as-out-of-warranty")}>{t("out-of-warranty-link")}</ActionButton> : undefined, undefined, to(st === "as-note" ? "as-after-photos" : "as-before-photos"), "next-step")}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          <InputBox label={t("field.note", st === "as-note" ? "" : "")} value={st === "as-note" ? sample.noteDone : sample.noteSymptom} multiline />
        </section>
      </Shell>
    );
  }
  if (st === "as-out-of-warranty") {
    const h = (k: string) => t(`ops-check-handling-sheet.${k}`);
    return (
      <Shell top={step} bar={bar(t("request-ops-check"), undefined, undefined, () => setOv("ops-check-handling-sheet"), "request-ops-check-button")}>
        <Status art="state-expired" title={t("title")} desc={t("description")} />
        <Sheet testId="ops-check-handling-sheet" open={ov === "ops-check-handling-sheet"} onOpenChange={(o) => !o && close()} title={h("title")} desc={h("description")} confirm={h("confirm")} close={h("close")} onConfirm={() => goState(handling === "hold" ? "as-hold" : "as-note")}>
          <RadioList value={handling} onValueChange={setHandling} label={h("title")}>
            <OptX value="hold" title={h("hold")} />
            <OptX value="continue" title={h("continue")} />
          </RadioList>
        </Sheet>
      </Shell>
    );
  }

  /* ── 영상 · 제출 ── */
  if (st === "video") {
    return (
      <Shell top={step} bar={bar(t("next-step"), undefined, undefined, to("submit-confirm"), "next-step")}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="s3-video b-in" style={{ ["--i" as string]: 1 }} role="button" tabIndex={0} data-testid="record-video" onClick={() => openCamera({ screen: "install-flow", state: "video" }, { screen: "install-flow", state: "submit-confirm" }, "video-recording")} onKeyDown={(e) => { if (e.key === "Enter") openCamera({ screen: "install-flow", state: "video" }, { screen: "install-flow", state: "submit-confirm" }, "video-recording"); }}>
          <img src={a1} alt={""} />
          <span className="s3-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5z" fill="currentColor" /></svg></span>
          <Pill tone="neutral">{t("no-audio")}</Pill>
        </section>
      </Shell>
    );
  }
  if (st === "submit-confirm" || st === "as-submit-confirm") {
    const rows = as
      ? [["tile-photo-done", cm("photo-guide.slot.before"), sample.one], ["tile-photo-done", cm("photo-guide.slot.after"), sample.one], ["tile-work", t("sum.note", ""), t("sum.done", "")]]
      : [["tile-photo-done", D("step.before"), sample.five], ["tile-photo-done", D("step.after"), sample.four], ["tile-video", D("step.video"), sample.sec12]];
    return (
      <Shell top={step} bar={bar(as ? t("submit-as") : t("submit-install"), undefined, undefined, to(as ? "as-submitted" : "submitted"), "submit-install")}>
        <Lead title={t("title")} desc={t("description")} />
        {!as ? <Problem tone="warning">{t("damage-chip")}</Problem> : null}
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <ul className="s-list">{rows.map(([tile, label, v]) => <InfoRow key={label} tile={tile} title={label} end={<Pill tone="positive">{v}</Pill>} />)}</ul>
        </section>
      </Shell>
    );
  }
  if (st === "submitted" || st === "as-submitted") {
    return <Shell top={plain} bar={bar(t("open-job-detail"), undefined, undefined, toJob(as ? "as-done" : "confirm-waiting"), "open-job-detail")}><Done art="done-install" title={t("title")} desc={t("description")} /></Shell>;
  }
  if (st === "submit-queued" || st === "as-submit-queued") {
    return <Shell top={plain} bar={bar(t("open-job-detail"), undefined, undefined, toJob(as ? "as-submit-pending" : "install-submit-pending"), "open-job-detail")}><Done art="done-quote" badge={t("state-badge")} title={t("title")} desc={t("description")} /></Shell>;
  }
  if (st === "offline-submit" || st === "as-offline-submit") {
    return (
      <Shell top={step} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />} bar={bar(as ? t("queue-as-submit") : t("queue-install-submit"), undefined, undefined, to(as ? "as-submit-queued" : "submit-queued"))}>
        <Status art="done-quote" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "install-stopped") {
    return (
      <Shell top={plain} bar={bar(t("open-job-detail"), undefined, undefined, toJob("flag-ops-check"), "open-job-detail")}>
        <Status art="state-expired" badge={t("state-badge")} tone="warning" warn title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  void other;
  return <Shell top={plain}><Status art="state-error" title={st} /></Shell>;
}

/** 확인 묶음 — 질문 제목 + 확인할 것마다 SEED 체크박스(눌러서 확인). 고른 줄 = 브랜드 한 가지 */
export function CheckGroup({ title, tile, items, state }: { title: string; tile: string; items: [string, boolean][]; state: string }) {
  const [on, setOn] = useState(items.map(([, v]) => v));
  const n = on.filter(Boolean).length;
  return (
    <section className="s3-chk b-in" aria-label={title}>
      <div className="s3-chk-head">
        <img src={g(tile)} alt={""} />
        <Text as="h2" textStyle="t7Bold" className="s3-chk-t">{title}</Text>
        <Pill tone={n === items.length ? "positive" : "neutral"}>{n === items.length ? state : `${n} / ${items.length}`}</Pill>
      </div>
      <ul className="s3-chk-list">
        {items.map(([label], i) => (
          <li key={label}>
            <CheckRow row checked={on[i]} onCheckedChange={(c) => setOn(on.map((v, j) => (j === i ? c : v)))}><Text as="span" textStyle="t6Medium">{label}</Text></CheckRow>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PhotoOffline({ t, top, slots, onCamera, onView }: { t: ReturnType<typeof ct>; top: ReactNode; slots: string; onCamera?: () => void; onView?: () => void }) {
  const ss = slotsFor(slots);
  const next = ss.find((s) => s.state === "next")!;
  const done = ss.filter((s) => s.state === "done").length;
  const dd = ct("install-flow", "before-photos-incomplete");
  const [focus, setFocus] = useState(next.id);
  const cur = ss.find((s) => s.id === focus && s.state !== "done" && s.state !== "locked") ?? next;
  return (
    <Shell top={top} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />} bar={<Bar note={<Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{dd("disabled-next", "")}</Text>}><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" onClick={onCamera}>{dd("capture-remaining-photo", "").replace("{slot}", cur.name)}</ActionButton></Bar>}>
      <Lead title={dd("title", "", { left: ss.length - done })} />
      <section className="b-sec b-in">
        <div className="b-sec-head">
          <Text as="h2" className="b-sec-title" textStyle="t7Bold">{cm("photo-list.heading", { total: ss.length })}</Text>
          <Text className="num" textStyle="t5Medium" color="fg.neutralMuted">{cm("photo-list.count", { done })}</Text>
        </div>
        <ul className="b-rows">
          {ss.map((s, i) => (
            <li key={s.id} className={`b-row${s.state === "done" ? " is-done" : ""}${s.id === next.id ? " is-next is-pulse" : ""}${s.state !== "done" && s.state !== "locked" && s.id === cur.id ? " is-focus" : ""}`} style={{ ["--i" as string]: i }}>
              <button type="button" className="b-row-btn press" onClick={() => { if (s.state === "done") onView?.(); else if (s.state !== "locked") { if (s.id === cur.id) onCamera?.(); else setFocus(s.id); } }}>
                <span className="b-row-thumb"><span className="b-row-img">
                  {s.state === "done" ? <><img className={`ph ${s.cls}`} src={s.shot} alt={""} /><span className="b-row-ok" aria-hidden="true"><OpkIcon name="check" /></span></> : <img className="ic" src={g(`photo-slot-${s.icon}`)} alt={""} />}
                </span></span>
                <span className="b-row-text">
                  <Text as="span" textStyle="t6Bold">{s.name}</Text>
                  {s.id === next.id ? <Text as="span" className="b-row-pill" textStyle="t5Bold" color="inherit">{cm("photo-list.state.next")}</Text> : <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{s.state === "done" ? cm("photo-list.state.done") : cm("photo-list.state.empty")}</Text>}
                </span>
                {s.state === "done" ? <OpkIcon name="chevron-right" className="b-row-chev" /> : null}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
