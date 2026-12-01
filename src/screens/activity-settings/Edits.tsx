import { useEffect, useState } from "react";
import { SliderControl, SliderHiddenInput, SliderRange, SliderRoot, SliderThumb, SliderTrack, Text } from "@seed-design/react";
import { t } from "../../lib/content";
import { go } from "../../lib/nav";
import { Shell } from "../../ui/Shell";
import { Problem } from "../../ui/StatusScreen";
import { PrimaryBtn } from "../../ui/btn";
import { g } from "../../ui/parts";
import { ToastPill } from "../../components/custom/ToastPill";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { Empty, Pill, TopBar } from "../../ui/b3";
import { Dialog, HeroLead, InputBox } from "../../ui/b4";
import { Band, Chips, FieldBtn, SetRow } from "../../ui/b5";
import { PickChip } from "../../ui/seed";
import { ChipSuffixIcon } from "@seed-design/react";
import { saved } from "./shared";
import type { D } from "./shared";
import { ChooseSheet } from "../signup-review/InfoStep";

const CAPTURE = () => !!(window as unknown as { __HARNESS_CAPTURE__?: boolean }).__HARNESS_CAPTURE__;
const S = "screens.activity-settings";

/** 겹침 화면 하나 — 이 화면의 편집 상태는 '바꿨는지'(dirty)를 직접 알고 있어 나가기 · 저장 때 어떤 창을 띄울지 스스로 정한다 */
function useEditOverlay(view: string, onView: (v: string | null) => void) {
  const [open, setOpen] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const toList = () => onView("default");
  /* 저장 토스트 — 앱 안에서는 잠깐 보인 뒤 목록으로 돌아간다 (주소로 바로 열면 머문다) */
  useEffect(() => {
    if (open !== "save-toast") return;
    const id = setTimeout(() => { setOpen(null); if (!CAPTURE()) toList(); }, CAPTURE() ? 3000 : 1600);
    return () => clearTimeout(id);
  }, [open]);
  useEffect(() => { setOpen(null); setDirty(false); }, [view]);
  return { open, setOpen, dirty, touch: () => setDirty(true), back: () => (dirty ? setOpen("leave-dialog") : toList()), toList, close: () => setOpen(null) };
}

/** 편집 상태 — 활동 지역 · 쉬는 기간 · 알림 시간 · 정산 계좌(입력 · 본인 확인 · 확인 중 · 실패) */
export function Edits({ view, d, onView, notify }: { view: string; d: D; onView: (v: string | null) => void; notify: boolean }) {
  const E = useEditOverlay(view, onView);
  const k = (key: string, v?: Record<string, string | number>) => t(`${S}.${view}.${key}`, v);
  const [from, setFrom] = useState(d.restFrom);
  const [to, setTo] = useState(d.restTo);
  /* 고른 기간 안에서 겹치는 작업 수 */
  const restBusy = d.restDates.reduce((n, x, i) => n + (i >= d.restDates.findIndex((y) => y.id === from) && i <= d.restDates.findIndex((y) => y.id === to) ? x.count : 0), 0);
  const frame = (title: string) => <TopBar title={title} onBack={E.back} />;

  /* 공통 겹침 — 나가기 확인 · 겹침 저장 확인 · 저장 토스트 */
  const overlays = (
    <>
      {E.open === "leave-dialog" ? (
        <Dialog testId="leave-dialog" title={k("leave-dialog.title")} desc={k("leave-dialog.description")}
          left={{ label: k("leave-dialog.cancel"), onClick: E.close, testId: "leave-cancel" }}
          right={{ label: k("leave-dialog.confirm"), onClick: E.toList, testId: "leave-confirm" }} />
      ) : null}
      {E.open === "rest-overlap-dialog" ? (
        <Dialog testId="rest-overlap-dialog" title={k("rest-overlap-dialog.title")} desc={k("rest-overlap-dialog.description", { n: restBusy })}
          left={{ label: k("rest-overlap-dialog.cancel"), onClick: E.close, testId: "overlap-cancel" }}
          right={{ label: k("rest-overlap-dialog.confirm"), onClick: () => E.setOpen("save-toast"), testId: "overlap-confirm" }} />
      ) : null}
      {E.open === "save-toast" ? <ToastPill message={k("save-toast")} testId="save-toast" /> : null}
    </>
  );

  /* ───── 활동 지역 ───── */
  const [city, setCity] = useState(d.cities[0].id);
  const [picked, setPicked] = useState(d.picked);
  const [km, setKm] = useState(d.km);
  /* ───── 쉬는 기간 ───── */
  const [field, setField] = useState<"from" | "to">("from");
  /* ───── 알림 시간 ───── */
  const [nFrom, setNFrom] = useState(d.notify.from);
  const [nTo, setNTo] = useState(d.notify.to);
  const [nField, setNField] = useState<"from" | "to">("from");
  /* ───── 정산 계좌 ───── */
  const [bank, setBank] = useState(view === "account-verify-failed" ? d.banks[1] : d.bank);
  const [acct, setAcct] = useState(d.accountNo);

  if (view === "region-edit") {
    const districts = d.cities.find((c) => c.id === city)?.districts ?? [];
    const has = (c: string, x: string) => picked.some((p) => p.city === c && p.district === x);
    const toggle = (x: string) => {
      E.touch();
      setPicked(has(city, x) ? picked.filter((p) => !(p.city === city && p.district === x)) : picked.length >= d.limit ? picked : [...picked, { city, district: x }]);
    };
    const label = (p: { city: string; district: string }) => t(`${S}.region-edit.region-district-pick.label`, p);
    return (
      <Shell top={frame(t(`${S}.default.row.region`))} overlay={overlays} barMeta={picked.length ? undefined : k("save-hint")}
        bar={<PrimaryBtn disabled={!picked.length} testId="save-button" onClick={() => { saved.region = picked; E.setOpen("save-toast"); }}>{k("save-settings")}</PrimaryBtn>}>
        <HeroLead title={k("title")} desc={k("description")} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <p className="a-count"><Text as="span" textStyle="t6Bold">{picked.length ? k("selected-count", { n: picked.length }) : k("selected-count.none")}</Text><Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="num" aria-label={k("selected-limit", { max: d.limit })}>{k("selected-fraction", { n: picked.length, max: d.limit })}</Text></p>
          <div className="a-region">
            {picked.map((p) => (
              <PickChip key={label(p)} on ariaLabel={k("selected-remove-aria", p)} testId="selected-region" suffix={<ChipSuffixIcon><OpkIcon name="close" size={16} /></ChipSuffixIcon>}
                onClick={() => { E.touch(); setPicked(picked.filter((x) => x !== p)); }}>{label(p)}</PickChip>
            ))}
          </div>
          <Band>{k("section-band.city")}</Band>
          <Chips items={d.cities.map((c) => ({ id: c.id, label: c.id }))} on={city} onPick={setCity} label={k("section-band.city")} />
        </section>
        <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
          <Band>{k("section-band.district")}</Band>
          <Chips label={k("section-band.district")} on={districts.filter((x) => has(city, x))} onPick={toggle}
            items={districts.map((x, i) => ({ id: x, label: x, testId: i === districts.length - 1 ? "region-district-pick" : undefined, aria: k(has(city, x) ? "region-district-pick.aria-on" : "region-district-pick.aria-off", { city, district: x }) }))} />
          <div className="a-chips-gap" />
        </section>
        <div className="s-gap" />
        <section className="s-sec b-in" style={{ ["--i" as string]: 3 }}>
          <Text as="h2" textStyle="t7Bold" className="s-sec-h">{k("range-title")}</Text>
          <div className="a-range">
            <Text as="p" textStyle="t6Bold" className="num">{k("range-label", { distance: km })}</Text>
            <SliderRoot min={d.kmMin} max={d.kmMax} step={1} defaultValues={[d.km]} onValuesChange={(v) => { setKm(v[0]); E.touch(); }} aria-label={k("range-aria", { distance: km })}>
              <SliderControl><SliderTrack><SliderRange /></SliderTrack><SliderThumb thumbIndex={0} aria-label={k("range-aria", { distance: km })}><SliderHiddenInput thumbIndex={0} /></SliderThumb></SliderControl>
            </SliderRoot>
            <div className="a-range-row"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="num">{k("range-min", { min: d.kmMin })}</Text><Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="num">{k("range-max", { max: d.kmMax })}</Text></div>
          </div>
        </section>
      </Shell>
    );
  }

  if (view === "rest-edit") {
    const idx = (id: string) => d.restDates.findIndex((x) => x.id === id);
    const label = (id: string) => d.restDates[idx(id)]?.label ?? "";
    const pick = (id: string) => {
      E.touch();
      if (field === "from") { setFrom(id); if (idx(id) > idx(to)) setTo(id); setField("to"); } else { setTo(id); if (idx(id) < idx(from)) setFrom(id); }
    };
    const overlap = d.restDates.some((x, i) => x.busy && i >= idx(from) && i <= idx(to));
    const chipTest = (id: string) => (id === "d19" ? "rest-date-pick" : d.restDates[idx(id)]?.busy ? "rest-date-pick-busy" : undefined);
    const fieldOf = (f: "from" | "to", id: string) => (
      <FieldBtn label={k(`setting-field.${f}`)} value={k("setting-field.value", { date: label(id) })} active={field === f} onClick={() => setField(f)}
        aria={k("setting-field.aria", { label: k(`setting-field.${f}`), value: label(id) })} testId={`rest-field-${f}`} />
    );
    return (
      <Shell top={frame(k("section-band.rest"))} overlay={overlays}
        bar={<PrimaryBtn testId="save-button" onClick={() => E.setOpen(overlap ? "rest-overlap-dialog" : "save-toast")}>{k("save-settings")}</PrimaryBtn>}>
        <HeroLead title={k("title")} desc={k("description")} />
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          {fieldOf("from", from)}
          {fieldOf("to", to)}
          <Chips className="a-pick-chips" label={k("date-chips.aria")} on={field === "from" ? from : to} onPick={pick}
            items={d.restDates.map((x) => ({ id: x.id, label: x.label, testId: chipTest(x.id), aria: k(x.busy ? "date-chip.aria-busy" : (field === "from" ? from : to) === x.id ? "date-chip.aria-on" : "date-chip.aria-off", { date: x.label }) }))} />
        </section>
      </Shell>
    );
  }

  if (view === "notify-edit") {
    const list = d.times[nField];
    const labelOf = (f: "from" | "to", id: string) => d.times[f].find((x) => x.id === id)?.label ?? "";
    const fieldOf = (f: "from" | "to", id: string) => (
      <FieldBtn label={k(`setting-field.${f}`)} value={k("setting-field.value", { time: labelOf(f, id) })} active={notify && nField === f} onClick={() => notify && setNField(f)}
        aria={k("setting-field.aria", { label: k(`setting-field.${f}`), value: labelOf(f, id) })} testId={`notify-field-${f}`} />
    );
    return (
      <Shell top={frame(k("section-band.time"))} overlay={overlays}
        bar={<PrimaryBtn testId="save-button" onClick={() => E.setOpen("save-toast")}>{k("save-settings")}</PrimaryBtn>}>
        <HeroLead title={k("title")} desc={k("description")} />
        <section className={`i-text b-in${notify ? "" : " a-dim"}`} style={{ ["--i" as string]: 2 }}>
          {fieldOf("from", nFrom)}
          {fieldOf("to", nTo)}
          <Chips className="a-pick-chips" label={k("time-chips.aria")} on={nField === "from" ? nFrom : nTo}
            onPick={(id) => { if (!notify) return; E.touch(); if (nField === "from") { setNFrom(id); setNField("to"); } else setNTo(id); }}
            items={list.map((x) => ({ id: x.id, label: x.label, aria: k((nField === "from" ? nFrom : nTo) === x.id ? "time-chip.aria-on" : "time-chip.aria-off", { time: x.label }), testId: nField === "from" && x.id === "9" ? "notify-time-pick" : undefined }))} />
        </section>
      </Shell>
    );
  }

  /* ───── 정산 계좌 ───── */
  const band = t(`${S}.account-edit.section-band.account`);
  const acctTop = <TopBar title={band} onBack={view === "account-edit" ? E.back : () => onView("default")} />;
  const accountForm = (
    <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
      <FieldBtn label={t(`${S}.account-edit.setting-field.bank`)} value={bank} testId="bank-select-button" aria={`${t(`${S}.account-edit.setting-field.bank`)} ${bank}`} onClick={() => E.setOpen("bank-sheet")} />
      <InputBox label={t(`${S}.account-edit.setting-field.number`)} value={acct} placeholder={t(`${S}.account-edit.setting-field.number.placeholder`)} inputMode="numeric" testId="account-number-input" onChange={(v) => { setAcct(v); E.touch(); }} />
      <InputBox mode="readonly" label={t(`${S}.account-edit.setting-field.holder`)} value={t(`${S}.account-edit.setting-field.holder.value`, { name: d.holder })} />
    </section>
  );
  const bankSheet = E.open === "bank-sheet" ? (
    <ChooseSheet testId="bank-sheet" title={t(`${S}.account-edit.bank-sheet.title`)} label={t(`${S}.account-edit.setting-field.bank`)} items={d.banks} value={bank}
      onChange={(b) => { setBank(b); E.touch(); }} confirm={t("screens.signup-review.account.bank-sheet.confirm")} close={t(`${S}.account-edit.bank-sheet.close`)} onClose={E.close} />
  ) : null;

  if (view === "account-edit") {
    return (
      <Shell top={acctTop} overlay={<>{overlays}{bankSheet}</>}
        bar={<PrimaryBtn testId="save-button" onClick={() => onView("account-identity")}>{k("save-settings")}</PrimaryBtn>}>
        <HeroLead title={k("title")} desc={k("description")} />
        {accountForm}
      </Shell>
    );
  }
  if (view === "account-identity") {
    return (
      <Shell top={acctTop} bar={<PrimaryBtn testId="verify-identity" onClick={() => onView("account-verifying")}>{k("verify-identity")}</PrimaryBtn>}>
        <Empty art="state-locked" title={k("title")} desc={k("description")} />
      </Shell>
    );
  }
  if (view === "account-verifying") {
    const av = d.accountVerifying;
    return (
      <Shell top={acctTop} busy label={k("title")} bar={<PrimaryBtn testId="back-to-settings" onClick={() => go("my-page")}>{k("back-to-settings")}</PrimaryBtn>}>
        <span className="b5-mark" aria-hidden="true" />
        <section className="i-wait" role="status">
          <img className="s-empty-art" src={g("empty-settlement")} alt={""} />
          <Text as="p" textStyle="t8Bold" className="s-empty-h">{k("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{k("description")}</Text>
        </section>
        <section className="s-sec">
          <ul className="s-list"><SetRow tile="tile-account" label={t(`${S}.default.row.account`)} value={k("setting-field.value", { bank: av.bank, masked: av.masked })} aria={k("setting-field.value", { bank: av.bank, masked: av.masked })} disabled /></ul>
          <p className="s-sub-line is-indent"><Pill tone="neutral">{k("state-badge")}</Pill><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{k("state-note")}</Text></p>
        </section>
      </Shell>
    );
  }
  /* account-verify-failed */
  return (
    <Shell top={acctTop} overlay={bankSheet} bar={<PrimaryBtn testId="re-enter-account" onClick={() => onView("account-edit")}>{k("re-enter-account")}</PrimaryBtn>}>
      <HeroLead title={k("title")} desc={t(`${S}.account-edit.description`)} />
      <Problem testId="problem-banner">{k("problem-banner")}</Problem>
      {accountForm}
    </Shell>
  );
}
