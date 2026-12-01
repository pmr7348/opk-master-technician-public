import { useState } from "react";
import { showToast } from "../../lib/toast";
import { Skeleton, Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { fill, has, raw, setVars, t } from "../../lib/content";
import { go, goBack, reload } from "../../lib/nav";
import { fmtTime } from "../../lib/time";
import { useOverlays } from "../../ui/overlay";
import { ListRow } from "../../ui/rows";
import { Band, DayRow, g, Section, TileRow, type Slot } from "../../ui/parts";
import { AlertDialog, RadioList } from "../../ui/seed";
import { Lead, Shell } from "../../ui/Shell";
import { OfflineBanner, StatusScreen, type Btn } from "../../ui/StatusScreen";
import { OverlayHost } from "../../ui/OverlayHost";
import { LineBtn, PrimaryBtn, TextBtn } from "../../ui/btn";
import { AmountHeader } from "../../components/custom/AmountHeader";
import { DeadlineCountdown, URGENT_SEC, useSeconds } from "../../components/custom/DeadlineCountdown";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { StatusPill } from "../../components/custom/StatusPill";

type D = {
  slots: Slot[]; proposeSlots: Slot[]; workKind: string; housingKind: string; chosenId: string; door: string; size: string; remove: boolean; housing: string; place: string[]; photos: string[];
  gross: string; fee: string; payoutText: string; dong: string; company: string;
};

const FAIL_ART: Record<string, string> = { expired: "state-expired", "fail-taken": "state-expired", "fail-limit": "empty-jobs", "fail-resting": "empty-rest", "fail-region": "empty-region", "fail-skill": "empty-training" };
const FAIL_TO: Record<string, [string, string?]> = { "close-offer": ["home"], "open-job-list": ["job-list"], "turn-on-receiving": ["offer-preview", "default"], "apply-training": ["training"] };
/** 수락한 날짜 — 완료 화면 · 작업 상세까지 들고 간다 (화면이 바뀌어도 같은 날짜) */
const ACC = "opk:accepted-slot";
/** 업체 소속 기사가 수락했는지 — 수락 완료 화면이 금액 대신 '정산은 업체에서' 한 줄을 보이게 한다(DR-33) */
const ACC_CO = "opk:accepted-company";
export const readAccepted = (): Slot | null => { try { const v = sessionStorage.getItem(ACC); return v ? (JSON.parse(v) as Slot) : null; } catch { return null; } };

const W = (n: number) => `calc(var(--seed-dimension-x16) * ${n})`;
const bar = (w: string, h: string) => <Skeleton radius="full" style={{ width: w, height: h }} />;

/** 제안할 날짜 고르기 줄 (시트 안 · 자기 선택 상태) */
function ProposeRows({ slots }: { slots: Slot[] }) {
  const [on, setOn] = useState("");
  return <RadioList className="b-days" value={on} onValueChange={setOn}>{slots.map((s) => <DayRow key={s.id} slot={s} />)}</RadioList>;
}

/** 고객 사진 크게 보기 (불빛 창) */
function PhotoDialog({ start, photos, onClose, alt, title, desc, counter, close, testId }: { start: number; photos: string[]; onClose: () => void; alt: (n: number) => string; title: string; desc: string; counter: (n: number) => string; close: string; testId: string }) {
  const [i, setI] = useState(start);
  return (
    <AlertDialog title={title} testId={testId} onClose={onClose} role="dialog" className="n-light-box"
      media={<><img src={photos[i - 1]} alt={alt(i)} onClick={() => setI((i % photos.length) + 1)} />
        <span className="n-light-meta"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text><StatusPill tone="neutral">{counter(i)}</StatusPill></span></>}>
      <LineBtn kind="gray" className="cta-56" onClick={onClose}>{close}</LineBtn>
    </AlertDialog>
  );
}

/** 주문 미리보기·수락 — 시안 B′ OfferB 1:1: 문장형 제목 · 금액 Display · 날짜 · 작업 내용 · 고객 사진 · 하단 고정. 수락 전 · 확정 중 · 끊김 · 실패 · 마감 · 수락 완료 */
export function OfferPreview({ view, data, onView }: { view: string; data: ScreenResponse; onView: (v: string) => void }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const base = `screens.offer-preview.${view}`;
  const own = (k: string) => has(`${base}.${k}`);
  /** 업체 소속 새 주문 — 금액 키가 그 상태에 없고 정산 안내 키만 있다. 금액 Display · 산식 · 머리줄 금액을 그리지 않는다 */
  const coView = own("payout-note") && !own("payout-label");
  const coDone = view === "success" && (() => { try { return sessionStorage.getItem(ACC_CO) === "1"; } catch { return false; } })();
  const noteKey = "screens.offer-preview.company.payout-note";
  const coNote = (cls = "b-note") => <p className={cls}><Text textStyle="t5Regular" color="fg.neutralMuted">{t(noteKey, { company: String(data.vars.company) })}</Text></p>;
  const K = (k: string) => (own(k) ? `${base}.${k}` : `screens.offer-preview.default.${k}`);
  const T = (k: string, v?: Record<string, string | number>) => t(K(k), v);
  const ov = useOverlays("offer-preview", view);
  const [picked, setPicked] = useState<string | null>(null);
  const [photoAt, setPhotoAt] = useState(1);
  const sec = useSeconds(data.seconds);
  const urgent = sec <= URGENT_SEC && data.seconds > 0;
  const suffix = urgent ? ` ${t("common.cta-suffix.minutes", { minutes: Math.max(1, Math.floor(sec / 60)) })}` : "";
  const chosen = (view === "success" ? readAccepted() : null) ?? (d.slots ?? []).find((s) => s.id === (picked ?? d.chosenId)) ?? (d.slots ?? [])[0];
  const timeText = fmtTime(sec);
  const lead = (raw("screens.offer-preview.default.deadline-header") as string).split("{time}");
  const clashBadge = T("slot-clash-badge");
  const clashReason = (s: Slot) => fill(raw("screens.offer-preview.default.slot-clash-reason") as string, { time: s.time });
  const title = T("title", { work: String(data.vars.work), training: String(data.vars.training), max: String(data.vars.max) });
  const top = T("top-bar-title");

  if (view === "loading") {
    return (
      <Shell title={top} onBack={goBack} busy label={T("title")}
        bar={<PrimaryBtn disabled>{T("accept-disabled")}</PrimaryBtn>}>
        <section className="b-lead b-skel" aria-hidden="true">{bar(W(2), "var(--seed-dimension-x8)")}{bar(W(3), "var(--seed-dimension-x8)")}{bar(W(4), "var(--seed-dimension-x5)")}</section>
        <section className="s-sec k-skel" aria-label={T("title")}><Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="k-skel-note">{T("title")}</Text></section>
        <section className="b-amount b-skel" aria-hidden="true">{bar(W(3), "var(--seed-dimension-x5)")}{bar(W(4), "var(--seed-dimension-x12)")}{bar(W(4), "var(--seed-dimension-x5)")}</section>
        <Band />
        <section className="b-sec b-skel" aria-hidden="true">
          {bar(W(2), "var(--seed-dimension-x6)")}
          {[0, 1, 2].map((i) => (
            <div key={i} className="b-vrow">
              <Skeleton radius="8" style={{ width: "var(--seed-dimension-x12)", height: "var(--seed-dimension-x12)" }} />
              <span className="b-day-text">{bar(W(2), "var(--seed-dimension-x5)")}</span>
            </div>
          ))}
        </section>
      </Shell>
    );
  }
  if (view === "error") {
    return (
      <Shell title={top} onBack={goBack}>
        <section className="s-empty b-in" aria-live="polite">
          <img className="s-empty-art" src={g("state-error")} alt={""} />
          <Text as="p" textStyle="t8Bold" className="s-empty-h">{title}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{T("description")}</Text>
          <PrimaryBtn className="s-empty-cta" testId="retry" onClick={reload}>{T("retry")}</PrimaryBtn>
        </section>
      </Shell>
    );
  }
  if (FAIL_ART[view]) {
    const buttons: Btn[] = Object.keys(FAIL_TO).filter((k) => own(k)).map((k) => ({ label: T(k), testId: k, onClick: () => go(FAIL_TO[k][0], FAIL_TO[k][1]) }));
    return <StatusScreen title={top} onBack={goBack} art={g(FAIL_ART[view])} heading={title} desc={T("description", { max: String(data.vars.max) })} buttons={buttons} />;
  }

  // 수락 완료 — 마감이 멈추고 '✓ 수락 완료'로 바뀐다. 같은 사실을 제목이 말하므로 토스트는 쓰지 않는다(pv-89 ①)
  if (view === "success") {
    const dayText = [chosen.day, chosen.weekday].join(String.fromCharCode(32));
    return (
      <Shell snapMax={200} title={T("top-bar-title")} onBack={goBack}
        right={<span className="b-timer is-done b-fade-swap" role="status"><span className="b-timer-ok" aria-hidden="true"><OpkIcon name="check" /></span><Text textStyle="t5Bold" color="inherit">{T("deadline-header")}</Text></span>}
        bar={<>
          <PrimaryBtn testId="open-job-detail" onClick={() => go("job-detail", "default", coDone ? "m13c" : undefined)}>{T("open-job-detail")}</PrimaryBtn>
          <TextBtn onClick={() => go("home")}>{T("go-home")}</TextBtn>
        </>}>
        <Lead done title={T("title", { date: `${chosen.day} ${chosen.weekday}` })}><img src={g("done-accept")} alt={""} /></Lead>
        {coDone ? coNote("b-note b-in") : (
          <section className="b-amount b-in" aria-label={T("payout-label", { amount: d.payoutText })}>
            <Text className="num b-done-amount" as="p" textStyle="t7Bold">{T("payout-label", { amount: d.payoutText })}</Text>
            <Text className="num" as="p" textStyle="t5Regular" color="fg.neutralMuted" aria-label={T("payout-formula", { gross: d.gross, fee: d.fee })}>{T("payout-formula-short", { gross: d.gross, fee: d.fee })}</Text>
          </section>
        )}
        <Band />
        <Section title={T("slots-title")}>
          {/* 확정된 날짜는 읽기 전용 — 면 · 선 · 라디오 없이 아이콘 + 글자 (DR-76 ②) */}
          <ul className="s-list"><ListRow tile="tile-schedule" title={dayText} meta={chosen.clash ? [chosen.time, clashReason(chosen)] : chosen.time} /></ul>
        </Section>
        <p className="b-note"><Text textStyle="t5Regular" color="fg.neutralMuted">{T("next-note")}</Text></p>
      </Shell>
    );
  }

  // 수락 전(기본 · 기업 소속) · 확정 중 · 끊김
  const accepting = view === "accepting";
  const offline = view === "offline";
  const disabled = accepting || offline;
  const onBehalf = own("accept-on-behalf-and-pick-slot");
  const pickedSlot = picked ? (d.slots ?? []).find((s) => s.id === picked) : undefined;
  const mainLabel = accepting ? T("accept-busy") : offline ? T("accept-disabled")
    : pickedSlot ? `${T("slot-sheet.confirm", { date: pickedSlot.day })}${suffix}`
    : (onBehalf ? T("accept-on-behalf-and-pick-slot") : urgent ? T("accept-and-pick-slot-short") : T("accept-and-pick-slot")) + suffix;
  const kicker = T("title-line1", { area: d.dong, distance: String(data.vars.distance) });
  const leadTitle = accepting ? T("title") : title;
  const photoOpen = ov.active?.id === "customer-photo-dialog";

  return (
    <Shell snapMax={200} title={top} onBack={goBack} summary={coView ? [kicker] : [kicker, T("payout-amount", { amount: d.payoutText })]}
      banner={offline ? <OfflineBanner title={T("offline-banner")} testId="offline-banner" /> : undefined}
      right={data.seconds > 0 ? <DeadlineCountdown seconds={sec} timeText={timeText} suffix={lead[1]?.trim() ?? ""} label={[timeText, T("deadline-note")].join(String.fromCharCode(32))} /> : undefined}
      bar={<>
        <PrimaryBtn disabled={disabled} testId="accept-button" onClick={() => ov.open("accept-button")}><span key={`${urgent ? "u" : "n"}${picked ?? ""}`} className="b-cta-label">{mainLabel}</span></PrimaryBtn>
        {!disabled ? <LineBtn kind="gray" className="b-secondary" testId="propose-button" onClick={() => ov.open("propose-button")}>{T("propose-sheet-open")}</LineBtn> : null}
      </>}
      overlay={<>
        <OverlayHost screen="offer-preview" view={view} ov={ov} slots={d.slots} clashBadge={clashBadge} clashReason={clashReason} picked={picked} onPick={setPicked} skip={["customer-photo-dialog"]}
          extra={{ "propose-sheet": <ProposeRows slots={d.proposeSlots} /> }} onConfirm={(id) => {
            if (id === "slot-sheet") { const s = (d.slots ?? []).find((x) => x.id === picked); if (s) { try { sessionStorage.setItem(ACC, JSON.stringify(s)); sessionStorage.setItem(ACC_CO, coView ? "1" : "0"); } catch { /* 보관 못 해도 진행 */ } } onView("success"); }
            else if (id === "propose-sheet") { showToast("proposal-sent"); onView("accepting"); }
          }} />
        {photoOpen ? (
          <PhotoDialog start={photoAt} photos={d.photos} onClose={ov.close} testId="customer-photo-dialog"
            alt={(n) => T("customer-photo-dialog.alt", { n })} title={T("customer-photo-dialog.title")} desc={T("customer-photo-dialog.description")}
            counter={(n) => T("customer-photo-dialog.counter", { n, total: d.photos.length })} close={T("customer-photo-dialog.close")} />
        ) : null}
      </>}>
      <section className="b-lead b-in" aria-live="polite">
        <Text as="h1" className="b-lead-h" textStyle="t9Bold" aria-label={accepting || offline ? undefined : T("title-aria", { area: d.dong, distance: String(data.vars.distance), work: String(data.vars.work) })}><span className="l2">{kicker}</span>{leadTitle}</Text>
        <Text as="p" className="num" textStyle="t5Regular" color="fg.neutralMuted" style={{ margin: 0 }}>{accepting || offline ? T("description") : T("title-meta", { "work-kind": t(`common.work-kind.${d.workKind}`), housing: t(`common.housing.${d.housingKind}`) })}</Text>
        {onBehalf ? <div className="o-chip"><StatusPill tone="neutral">{T("state-note", { company: String(data.vars.company) })}</StatusPill></div> : null}
      </section>
      {coView ? coNote("b-note b-in") : <AmountHeader label={T("payout-label")} amountText={T("payout-amount", { amount: d.payoutText })} formula={T("payout-formula-short", { gross: d.gross, fee: d.fee })} formulaAria={T("payout-formula", { gross: d.gross, fee: d.fee })} testId="payout-summary" />}
      <Band />
      <Section title={T("slots-title")}>
        <RadioList className="b-days" label={T("slots-hint")} value={accepting ? d.chosenId : (picked ?? "")} onValueChange={(v) => { if (!accepting) setPicked(v); }}>
          {d.slots.map((s) => <DayRow key={s.id} slot={s} locked={accepting} badge={clashBadge} reason={clashReason(s)} />)}
        </RadioList>
      </Section>
      <Band />
      <Section title={T("work-title")} hint={T("work-hint")} className={view === "default" ? "fold-24" : offline ? "fold-12" : undefined}>
        <TileRow icon="door" label={T("row.door")} value={d.door} testId="order-info-row" />
        <TileRow icon="size" label={T("row.size")} value={d.size.replace(" × ", "×")} />
        <TileRow icon="demolish" label={T("row.remove")} value={T(d.remove ? "row.remove-yes" : "row.remove-no")} />
        <TileRow icon="place" label={T("row.housing")} value={d.housing} />
      </Section>
      <Band />
      <section className="b-sec" aria-label={T("photos-title")}>
        <Text as="h2" className="b-sec-title" textStyle="t7Bold">{T("photos-title")}</Text>
        <div className="b-photos">
          {d.photos.map((src, i) => (
            <button key={src} type="button" className="b-photo-btn press" data-testid={`customer-photo-${i}`} aria-label={T("photo-alt", { place: d.place[i] ?? "" })} onClick={() => { setPhotoAt(i + 1); ov.open("customer-photo-0"); }}>
              <img className="b-photo" src={src} alt={T("photo-alt", { place: d.place[i] ?? "" })} />
            </button>
          ))}
        </div>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" style={{ margin: 0 }}>{T("photos-hint")}</Text>
      </section>
      <p className="b-note"><Text textStyle="t5Regular" color="fg.neutralMuted">{T("address-note")}</Text></p>
      <p className="b-note"><Text textStyle="t5Regular" color="fg.neutralMuted">{T("decline-note")}</Text></p>
    </Shell>
  );
}
