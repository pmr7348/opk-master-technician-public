// 실측 진행(measure-flow) — 시안에는 사진 단계(MeasureB)뿐이라, 같은 s3kit · kit 부품(시트 · 상태 카드 · 2D 그림 · 확인 묶음)으로 나머지 상태를 만든다.
// 사진 단계는 시안 PhotoStep(InstallB) 그대로. 문구는 content.json 키만(ct) — 없는 키는 자리만 비슷한 기존 키로 채우고 build-log '문구 키 필요'에 모은다.
import { useEffect, useState, type ReactNode } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { AmountCompare, amountDelta } from "../../components/custom/AmountCompare";
import { Bar, ErrorView, OfflineBanner, Problem, Sheet, Shell, SkelLead, SkelList, Toast } from "./kit";
import { Pill, TopBar, stateParam } from "./parts";
import { ct, cm } from "./ct";
import { Done, InfoRow, InputBox, Lead, OptX, Status, StepTop, useOv } from "./s3kit";
import { LineBtn } from "../btn";
import { CheckRow, RadioList } from "../seed";
import { CheckGroup, ConsentFlow, Dlg, PhotoStep, QrDialog } from "./InstallB";
import { measureData } from "../../mocks/b2data";
import { jobSample } from "../../mocks/data";
import { t as tc } from "../../lib/content";
import { goBack, goState, openCamera, toJob } from "./flow";

const TOTAL = 6;
const stepOf = (st: string): number => {
  if (st === "default" || st.startsWith("consent") || st === "offline-consent") return 1;
  if (st.startsWith("site-check")) return 2;
  if (st.startsWith("dimension")) return 3;
  if (st.startsWith("photos") || st === "written-record" || st === "offline") return 4;
  if (st === "proposal") return 5;
  return 6;
};

export function MeasureFlow() {
  const st = stateParam("default");
  const t = ct("measure-flow", st);
  const D = ct("measure-flow", "default");
  const [ov, setOv] = useOv();
  const close = () => setOv(null);
  const [reason, setReason] = useState("");
  const [vals, setVals] = useState<Record<string, string>>(st === "dimensions-incomplete" ? measureData.dimsPartial : st === "dimensions" ? measureData.dims : st === "dimension-warning" ? measureData.dimsWarn : {});
  const [extra, setExtra] = useState<string[]>([]); // 추가 작업은 여러 개가 함께 붙을 수 있어 체크로 받는다 (rv-68)
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState(false);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(false), 3000);
    return () => clearTimeout(id);
  }, [toast]);
  const n = stepOf(st);
  const to = (s: string) => () => goState(s);
  const back = () => goBack("job-detail", "arrival-day");
  const camera = () => openCamera({ screen: "measure-flow", state: st }, { screen: "measure-flow", state: "photos" });
  const step = <StepTop title={D("top-bar-title")} progress={D("step-progress", "", { total: TOTAL, n })} n={n} total={TOTAL}
    onBack={() => { if (dirty || st.startsWith("dimension")) { setToast(true); window.setTimeout(back, 900); } else back(); }} />;
  const plain = <TopBar back title={D("top-bar-title")} onBack={back} />;
  const primary = (label: string, onClick?: () => void, testId?: string) => (
    <ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" onClick={onClick} data-testid={testId}>{label}</ActionButton>
  );
  const bar = (label: string, extra?: ReactNode, note?: string, onClick?: () => void, testId?: string) => (
    <Bar note={note ? <Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{note}</Text> : undefined}>
      {primary(label, onClick, testId)}
      {extra}
    </Bar>
  );
  const paperLabel = D("consent-method-sheet.paper");
  const paperBtn = () => <ActionButton className="b-text-btn" variant="ghost" size="medium" data-testid="consent-paper-button" onClick={() => setOv("consent-paper-dialog")}>{t("consent-paper-button")}</ActionButton>;

  if (st === "loading") return <Shell top={plain} busy label={t("title")}><SkelLead lines={2} /><SkelList title={t("title")} rows={4} /></Shell>;
  if (st === "error") return <Shell top={plain}><ErrorView title={t("title")} desc={t("description")} retry={t("retry")} /></Shell>;

  /* 사진 단계 — 시안 그대로 */
  if (st === "photos" || st === "photos-incomplete" || st === "photos-partial") {
    return <PhotoStep st={st} t={t} top={step} measure noteSrc={ct("measure-flow", "photos-incomplete")} onCamera={camera} onNext={to("proposal")} onView={() => openCamera({ screen: "measure-flow", state: st }, { screen: "measure-flow", state: st }, "review")} />;
  }

  /* 동의 */
  if (st === "default") {
    return (
      <Shell top={step} bar={bar(t("request-consent"), undefined, t("privacy-note"), () => setOv("consent-method-sheet"), "request-consent-button")}>
        <Status art="state-camera-permission" title={t("title")} desc={t("description")} />
        <ConsentFlow t={t} src={D} ov={ov} setOv={setOv} kind="again" paperLabel={paperLabel} onSent={to("consent-waiting")} />
        {ov === "consent-qr-dialog" ? <QrDialog t={D} onClose={close} /> : null}
        <Dlg ov={ov} id="consent-assist-dialog" t={t} onYes={to("consent-waiting")} onNo={close} />
        <Dlg ov={ov} id="consent-decline-dialog" t={t} onYes={to("written-record")} onNo={close} />
        <Dlg ov={ov} id="consent-paper-dialog" t={t} onYes={to("consent-agreed")} onNo={close} />
      </Shell>
    );
  }
  if (st === "consent-waiting" || st === "photos-consent-pending") {
    const waiting = st === "consent-waiting";
    return (
      <Shell top={step} bar={waiting
        ? bar(t("continue-without-photos"), <><LineBtn kind="gray" className="cta-56" testId="consent-other-method-button" onClick={() => setOv("consent-other-method-sheet")}>{ct("install-flow", "consent-waiting")("consent-other-method-button")}</LineBtn>{paperBtn()}</>, undefined, to("site-check"), "continue-without-photos")
        : bar(t("request-other-method"), paperBtn(), t("privacy-note"), () => setOv("consent-other-method-sheet"), "consent-other-method-button")}>
        <Status art={waiting ? "state-expired" : "state-locked"} badge={waiting ? t("state-badge") : undefined} title={t("title")} desc={t("description")} />
        <ConsentFlow t={t} src={D} ov={ov} setOv={setOv} kind="waiting" paperLabel={paperLabel} onSent={to("consent-waiting")} />
        {ov === "consent-qr-dialog" ? <QrDialog t={D} onClose={close} /> : null}
        <Dlg ov={ov} id="consent-paper-dialog" t={t} onYes={to("consent-agreed")} onNo={close} />
      </Shell>
    );
  }
  if (st === "consent-agreed" || st === "consent-partial" || st === "consent-refused") {
    const art = st === "consent-agreed" ? "state-consent" : st === "consent-partial" ? "state-consent-partial" : "state-consent-declined";
    return (
      <Shell top={step} bar={bar(t("next-step"), undefined, undefined, to(st === "consent-refused" ? "written-record" : "site-check"), "next-step")}>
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

  /* 현장 확인 */
  if (st === "site-check" || st === "site-check-incomplete") {
    const inc = st === "site-check-incomplete";
    const items = ["wall", "ceiling", "floor", "remove", "electric"];
    const S = ct("measure-flow", "site-check");
    const sh = (k: string) => S(`stop-measure-sheet.${k}`);
    return (
      <Shell top={step} bar={inc ? bar(t("check-remaining-items"), undefined, undefined, to("site-check")) : bar(t("next-step"), <ActionButton className="b-text-btn" variant="ghost" size="medium" data-testid="stop-measure-button" onClick={() => setOv("stop-measure-sheet")}>{S("stop-measure-button")}</ActionButton>, undefined, to("dimensions"))}>
        <Lead title={t("title")} desc={inc ? undefined : t("description")} />
        {inc ? <Problem tone="warning">{t("problem-banner", "", { n: 2 })}</Problem> : null}
        <CheckGroup title={S("check-group-title")} tile="tile-work" state={cm("button.confirm")} items={items.map((k, i): [string, boolean] => [S(`item.${k}`), inc ? i < 3 : true])} />
        <Sheet testId="stop-measure-sheet" disabled={!reason} open={ov === "stop-measure-sheet"} onOpenChange={(o) => !o && close()} title={sh("title")} desc={sh("description")} confirm={sh("confirm")} close={sh("close")} onConfirm={to("measure-stopped")}>
          <RadioList value={reason} onValueChange={setReason} label={sh("title")}>
            {["wall", "reinforce", "electric", "other"].map((k) => <OptX key={k} value={k} title={sh(`reason.${k}`)} />)}
          </RadioList>
        </Sheet>
      </Shell>
    );
  }

  /* 치수 */
  if (st === "dimensions" || st === "dimensions-incomplete" || st === "dimension-warning") {
    const inc = st === "dimensions-incomplete";
    const warn = st === "dimension-warning";
    const Dm = ct("measure-flow", "dimensions");
    const pw = ct("measure-flow", "dimension-warning");
    const points = ["top", "middle", "bottom"];
    const emptyPoints = points.filter((p) => !(vals[`${p}-width`] ?? "").trim() || !(vals[`${p}-height`] ?? "").trim()).length; // 비어 있는 위치 수 (입력값에서 센다)
    return (
      <Shell top={step} bar={inc ? bar(t("enter-remaining-dimensions"), undefined, undefined, to("dimensions")) : warn
        ? bar(t("recheck-dimensions"), <LineBtn kind="gray" className="cta-56" testId="proceed-anyway-button" onClick={() => setOv("proceed-anyway-sheet")}>{t("proceed-anyway-button")}</LineBtn>, undefined, to("dimensions"))
        : bar(t("next-step"), undefined, undefined, to("photos-incomplete"))}>
        <Lead title={t("title")} desc={warn ? t("description", "", { point: `${Dm("point.middle")} ${Dm("field.width")}`, diff: measureData.warnDiff }) : Dm("description")} />
        {inc && emptyPoints > 0 ? <Problem tone="warning">{t("problem-banner", "", { n: emptyPoints })}</Problem> : null}
        {warn ? <Problem tone="warning">{t("banner", "", { point: Dm("point.middle"), field: Dm("field.width") })}</Problem> : null}
        {points.map((p) => (
          <section className="s-sec m-grp b-in" key={p}>
            <Text as="h2" textStyle="t7Bold" className="s-sec-h">{Dm(`point.${p}`)}</Text>
            <div className="a-two">
              {["width", "height"].map((f) => (
                <InputBox key={f} testId={`dim-${p}-${f}`} invalid={warn && p === "middle" && f === "width"} hint={warn && p === "middle" && f === "width" ? t("field-hint.larger", "", { diff: measureData.warnDiff }) : undefined} label={Dm(`field.${f}`)} value={vals[`${p}-${f}`] ?? ""} inputMode="numeric"
                  onChange={(v) => { setVals({ ...vals, [`${p}-${f}`]: v }); setDirty(true); }} />
              ))}
            </div>
          </section>
        ))}
        <Sheet testId="proceed-anyway-sheet" open={ov === "proceed-anyway-sheet"} onOpenChange={(o) => !o && close()} title={pw("proceed-anyway-sheet.title")} desc={pw("proceed-anyway-sheet.description")} confirm={pw("proceed-anyway-sheet.confirm")} close={pw("proceed-anyway-sheet.cancel")} onConfirm={to("photos-incomplete")} />
        {toast ? <Toast testId="autosave-toast">{Dm("autosave-toast")}</Toast> : null}
      </Shell>
    );
  }

  /* 서면 기록 */
  if (st === "written-record") {
    return (
      <Shell top={step} bar={<Bar note={Object.values(vals).some((v) => v.trim()) ? undefined : <Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{t("disabled-next")}</Text>}><ActionButton className={"cta-56 b-cta" + (Object.values(vals).some((v) => v.trim()) ? "" : " b-disabled")} variant="brandSolid" size="large" disabled={!Object.values(vals).some((v) => v.trim())} onClick={to("proposal")}>{t("next-step")}</ActionButton></Bar>}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="i-text b-in">
          {["site", "dimensions"].map((f) => <InputBox key={f} label={t(`field.${f}`)} value={vals[f] ?? ""} onChange={(v) => setVals({ ...vals, [f]: v })} placeholder={t("field.placeholder")} multiline />)}
        </section>
      </Shell>
    );
  }

  /* 제품 · 견적 */
  if (st === "proposal") {
    const R = (k: string) => t(`change-reason-sheet.${k}`);
    return (
      <Shell top={step} bar={bar(t("next-step"), undefined, undefined, to("quote"))}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="s-sec b-in">
          <ul className="s-list"><InfoRow tile="tile-door" title={jobSample("default").door} meta={t("product-meta")} end={<Pill tone="positive">{t("product-state")}</Pill>} /></ul>
          <LineBtn kind="gray" className="cta-56 jd-gap" testId="change-product-button" onClick={() => setOv("change-reason-sheet")}>{t("change-product-button")}</LineBtn>
        </section>
        <Sheet testId="change-reason-sheet" open={ov === "change-reason-sheet"} onOpenChange={(o) => !o && close()} title={R("title")} desc={R("description")} confirm={R("confirm")} close={R("close")}>
          <InputBox label={R("label")} value="" placeholder={R("placeholder")} multiline />
        </Sheet>
      </Shell>
    );
  }
  if (st === "quote") {
    const X = (k: string) => t(`extra-work-sheet.${k}`);
    return (
      <Shell top={step} bar={bar(t("next-step"), undefined, undefined, to("submit-confirm"))}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="b-amount b-in">
          <Text textStyle="t5Medium" color="fg.neutralMuted">{t("total-label")}</Text>
          <Text className="num fit-amt-text b-display" as="p" textStyle="t12Bold">{measureData.total}</Text>
        </section>
        <section className="s-sec b-in">
          <div className="jd-face">
            {["product", "install", "extra"].map((k) => (
              <div className="b-vrow" key={k}><Text className="b-vrow-label" textStyle="t5Regular" color="fg.neutralMuted">{t(`line.${k}`)}</Text><Text className="b-vrow-value num" as="span" textStyle="t5Bold" align="right">{measureData.lines[k]}</Text></div>
            ))}
          </div>
          <LineBtn kind="gray" className="cta-56 jd-gap" testId="add-extra-work-button" onClick={() => setOv("extra-work-sheet")}>{t("add-extra-work-button")}</LineBtn>
        </section>
        <Sheet testId="extra-work-sheet" open={ov === "extra-work-sheet"} onOpenChange={(o) => !o && close()} title={X("title")} desc={X("description")} confirm={X("confirm")} close={X("close")}>
          <ul className="s3-chk-list" aria-label={X("title")}>
            {measureData.extras.map((k) => (
              <li key={k}>
                <CheckRow row checked={extra.includes(k)} onCheckedChange={(c) => setExtra(c ? [...extra, k] : extra.filter((x) => x !== k))}><Text as="span" textStyle="t6Medium">{X(`option.${k}`)}</Text></CheckRow>
              </li>
            ))}
          </ul>
        </Sheet>
      </Shell>
    );
  }

  /* 제출 */
  if (st === "submit-confirm" || st === "submit-reconfirm") {
    const re = st === "submit-reconfirm";
    return (
      <Shell top={step} bar={bar(t("submit-quote"), undefined, undefined, to("submitted"), "submit-quote")}>
        <Lead title={t("title")} desc={t("description")} />
        {re ? <section className="s-sec b-in"><AmountCompare before={tc("screens.offer-preview.default.payout-amount", { amount: measureData.before })} after={tc("screens.offer-preview.default.payout-amount", { amount: measureData.after })} diffText={(() => { const x = amountDelta(measureData.before, measureData.after); return t(x.up ? "amount-diff.up" : "amount-diff.down", "", { diff: x.diff }); })()} label={t("amount-compare", "", { before: measureData.before, after: measureData.after })} /></section> : null}
        <section className="s-sec b-in">
          <ul className="s-list">
            {(["consent", "site", "dimensions", "photos", "proposal", "quote"] as const).map((k) => (
              <InfoRow key={k} tile={{ consent: "tile-sign", site: "tile-place", dimensions: "tile-size", photos: "tile-photo", proposal: "tile-door", quote: "tile-money" }[k]} title={D(`step.${k}`)} end={(() => {
                const v = ct("measure-flow", "submit-confirm")(`summary.state.${k}`, "", { n: 5, amount: measureData.total.replace(/원$/, "") });
                /* 견적 줄은 금액 = 굵은 숫자(상태 칩 아님 · rv-108) */
                return k === "quote" ? <Text as="span" textStyle="t6Bold" className="num s-amt-bold">{v}</Text> : <Pill tone="positive">{v}</Pill>;
              })()} />
            ))}
          </ul>
        </section>
      </Shell>
    );
  }
  if (st === "submitted") return <Shell top={plain} bar={bar(t("open-job-detail"), undefined, undefined, toJob("quote-waiting"), "open-job-detail")}><Done art="done-quote" title={t("title")} desc={t("description")} /></Shell>;
  if (st === "submit-queued") return <Shell top={plain} bar={bar(t("open-job-detail"), undefined, undefined, toJob("submit-pending"), "open-job-detail")}><Done art="done-quote" badge={t("state-badge")} title={t("title")} desc={t("description")} /></Shell>;
  if (st === "measure-stopped") {
    return (
      <Shell top={plain} bar={bar(t("open-job-detail"), undefined, undefined, toJob("flag-ops-check"), "open-job-detail")}>
        <Status art="state-expired" badge={t("state-badge")} tone="warning" warn title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "offline") {
    return (
      <Shell top={step} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />} bar={bar(t("next-step"), undefined, undefined, to("offline-submit"))}>
        <Status art="state-camera-permission" title={t("title")} desc={t("photos-description")} />
      </Shell>
    );
  }
  if (st === "offline-submit") {
    return (
      <Shell top={step} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />} bar={bar(t("queue-quote-submit"), undefined, undefined, to("submit-queued"))}>
        <Status art="done-quote" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  return <Shell top={plain}><Status art="state-error" title={st} /></Shell>;
}
