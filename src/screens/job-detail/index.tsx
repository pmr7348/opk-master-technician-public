import { useEffect, useState, type ReactNode } from "react";
import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { has, raw, setVars, stateContent, t } from "../../lib/content";
import { joinDateTime } from "../../lib/format";
import { go, goBack, reload, replace } from "../../lib/nav";
import { readAccepted } from "../offer-preview";
import { fmtTime } from "../../lib/time";
import { stateDef } from "../../lib/spec";
import { bestMatch, clicksOf } from "../../engine/rules";
import { useOverlays } from "../../ui/overlay";
import { Band, Section, TileRow, tile, g, type Slot } from "../../ui/parts";
import { Shell } from "../../ui/Shell";
import { LoadingScreen, OfflineBanner, Problem } from "../../ui/StatusScreen";
import { OverlayHost } from "../../ui/OverlayHost";
import { LineBtn, PrimaryBtn, TextBtn } from "../../ui/btn";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { StatusPill } from "../../components/custom/StatusPill";
import { FloatingSheet } from "../../components/custom/FloatingSheet";
import { showToast } from "../../lib/toast";
import { Stepper } from "../../components/custom/Stepper";
import { AmountCompare, amountDelta } from "../../components/custom/AmountCompare";
import { DeadlineCountdown, useSeconds } from "../../components/custom/DeadlineCountdown";

type D = {
  flow: "job" | "as"; step: number; stepDates: string[]; date: string; time: string; area: string; address?: string; door: string; size: string; request: string | null; payoutText: string | null; addressHidden: boolean; today: [number, number, number]; slots: Slot[];
  noShow: { attempts: number; minutes: number };
  giveUpReasons: { id: string; label: string }[];
  measureFee: string | null;
};

/** 다시 보내기 → 그 자리에서 '보내는 중' 상태로 */
const RESEND: Record<string, string> = { "submit-failed": "submit-pending", "install-submit-failed": "install-submit-pending", "as-submit-failed": "as-submit-pending" };
/** 채팅 · 내 기록이 의미 없는(끝났거나 고객과 이어지지 않은) 상태 */
const NO_CUSTOMER = /^(cancelled|abandoned|loading|error|quote-expired|install-offer-expired|submit-cancelled|install-submit-cancelled|as-submit-cancelled)$/;
const RECORD_OK = /^(measuring|quote-waiting|submit-|install-submit|installing|confirm-waiting|done|company-done|as-in-progress|as-submit|as-done|company-as-done|offline-measuring|offline-installing|offline-as-in-progress)/;
/** 하단 고정 영역의 보조(기본 보조 = 회색 선 버튼) */
const IN_BAR = new Set(["pass-install", "cancel-request", "notify-manager", "no-show-button"]);
const SHARED = new Set(["request-reschedule", "give-up", "contact-ops", "call-button"]);
const JOB_STEPS = ["reserve", "measure", "quote", "install", "done"];
const AS_STEPS = ["as.reserve", "as.check", "as.done"];
/** 진행 단계를 그리지 않는 끝난 상태 — 취소 · 마감 · 포기 */
const NO_STEPPER = /cancelled$|expired$|^abandoned$/;
/** 되돌릴 수 없는 확정을 묻는 확인 창 — 확정은 약한 보조 버튼(DR-64) */
const WEAK_CONFIRM: string[] = [];

/** 상태 칩 의미 틴트(DR-69 ③ · rv-107) — 진행 중 = brand · 예정 · 기다림 = neutral · 완료 = positive · 보류 · 주의 = warning */
const CHIP_PROGRESS = /^(offline-)?(arrival-day|install-arrival-day|as-arrival-day|measuring|installing|as-in-progress)$/;
const CHIP_DONE = /^(done|company-done|as-done|as-done-warranty|company-as-done)$/;
const CHIP_WARN = /^flag-|-failed$|^submit-reconfirm$/;
function chipTone(view: string, flag: boolean): "brand" | "neutral" | "positive" | "warning" {
  if (flag || CHIP_WARN.test(view)) return "warning";
  if (CHIP_DONE.test(view)) return "positive";
  if (CHIP_PROGRESS.test(view)) return "brand";
  return "neutral";
}

/** 작업 상세 — 상태 카드 1개(상태마다 내용만 바뀜 · 진행 단계 스테퍼) + 가는 곳 · 방문 일정 · 요청 내용 · 받는 돈. 정보 줄 = 회색 정보 면 · 버튼 = 선 버튼 */
export function JobDetail({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const base = `screens.job-detail.${view}`;
  const def = "screens.job-detail.default";
  const own = (k: string) => has(`${base}.${k}`);
  const K = (k: string) => (own(k) ? `${base}.${k}` : `${def}.${k}`);
  const T = (k: string, v?: Record<string, string | number>) => t(K(k), v);
  const ov = useOverlays("job-detail", view);
  const sec = useSeconds(data.seconds);

  if (view === "loading") return <LoadingScreen title={T("top-bar-title")} onBack={goBack} text={T("title")} lead />;
  if (view === "error") {
    return (
      <Shell title={T("top-bar-title")} onBack={goBack}>
        <section className="s-empty b-in" aria-live="polite">
          <img className="s-empty-art" src={g("state-error")} alt={""} />
          <Text as="p" textStyle="t8Bold" className="s-empty-h">{T("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{T("description")}</Text>
          <PrimaryBtn className="s-empty-cta" testId="retry" onClick={reload}>{T("retry")}</PrimaryBtn>
        </section>
      </Shell>
    );
  }

  const def0 = stateDef("job-detail", view);
  const actions = def0?.primaryAction?.actions ?? [];
  const primary = actions.find((a) => own(a));
  const stateKeys = Object.keys(stateContent("job-detail", view));
  const barSecondary = stateKeys.filter((k) => IN_BAR.has(k));
  const bodyKeys = [...SHARED].filter((k) => own(k) && k !== primary);

  // 겹침 화면을 여는 id → 이 화면의 버튼
  const pool = [...(primary ? [primary] : []), ...barSecondary, ...bodyKeys];
  const trig: Record<string, string> = {};
  for (const id of new Set((def0?.overlays ?? []).map((o) => clicksOf(o)[0]))) {
    const name = id === "call-button" ? "call-button" : bestMatch(id, pool);
    if (name && !trig[name]) trig[name] = id;
  }
  const tid = (k: string) => trig[k] ?? k;
  const off = view.startsWith("offline");
  const [callOpen, setCallOpen] = useState(false);
  const ovB = useOverlays("job-detail", "install-offer"); // 기업 소속 [대신 수락하고 날짜 고르기]도 같은 날짜 시트
  const [, setTick] = useState(0);
  const press = (k: string) => {
    if (trig[k] && ov.open(trig[k])) return;
    switch (k) {
      case "call-button": setCallOpen(true); return;
      case "accept-install-on-behalf-and-pick-slot": ovB.open("install-accept-button"); return;
      case "arrive": go("measure-flow"); return;
      case "resume-measure": go("measure-flow", off ? undefined : view === "flag-consent-refused" ? "written-record" : "site-check"); return;
      case "reconfirm-quote": go("measure-flow", "submit-reconfirm"); return;
      case "arrive-install": go("install-flow"); return;
      case "resume-install": go("install-flow", off ? undefined : "before-photos-incomplete"); return;
      case "arrive-as": go("install-flow", off ? undefined : "as-consent"); return;
      case "resume-as": go("install-flow", off ? undefined : "as-note"); return;
      case "view-settlement": go("settlement-detail", "paid"); return;
      case "view-completed-count": go("settlement", "company"); return;
      case "open-job-list": go("job-list"); return;
      case "write-opinion": go("issue-report", "opinion-form"); return;
      case "contact-ops": go("support", "inquiry-form"); return;
      case "resend-submit": if (RESEND[view]) replace("job-detail", RESEND[view]); return;
      default:
    }
  };
  // 시공 수락 확정 → '수락하는 중' 에 잠깐 머문 뒤 시공 예정으로
  useEffect(() => {
    if (view !== "install-accepting" || !sessionStorage.getItem("opk:accepting")) return;
    const id = window.setTimeout(() => { sessionStorage.removeItem("opk:accepting"); replace("job-detail", "install-scheduled"); }, 1600);
    return () => window.clearTimeout(id);
  }, [view]);
  const onConfirm = (id: string) => {
    switch (id) {
      case "reschedule-sheet": showToast(view === "reschedule-requested" ? "reschedule-resent" : "reschedule-requested"); replace("job-detail", "reschedule-requested"); break;
      case "accept": case "decline": replace("job-detail", view === "flag-reschedule" ? "default" : "install-scheduled"); break;
      case "no-show-sheet": replace("job-detail", "flag-ops-check"); break;
      case "give-up-confirm": showToast("give-up-done"); replace("job-detail", "abandoned"); break;
      case "install-slot-sheet": sessionStorage.setItem("opk:accepting", "1"); replace("job-detail", "install-accepting"); break;
      case "pass-confirm": showToast("install-passed"); replace("job-detail", "install-offer-expired"); break;
      case "reschedule-cancel-dialog": replace("job-detail", "install-scheduled"); break;
      default:
    }
    setTick((n) => n + 1);
  };

  const title = own("task-title") || !own("title") ? T("task-title", { date: d.date }) : T("title");
  const body = own("task-description") ? T("task-description") : own("description") && !own("offline-banner") ? T("description") : undefined;
  const flag = /flag/.test(view);
  const dl = has("screens.offer-preview.default.deadline-header") ? (raw("screens.offer-preview.default.deadline-header") as string).split("{time}") : ["", ""];
  const shared = (k: string) => (has(`${def}.${k}`) ? t(`${def}.${k}`) : "");
  const ids = d.flow === "as" ? AS_STEPS : JOB_STEPS;
  const doneAll = d.step >= ids.length;
  const steps = ids.map((id, i) => ({ name: t(`common.job-progress.step.${id}`), date: d.stepDates[i] }));
  const showSteps = !NO_STEPPER.test(view);
  const stepLabel = doneAll
    ? t("common.job-progress.aria-done", { step: steps[steps.length - 1].name })
    : t("common.job-progress.aria-current", { total: steps.length, n: d.step + 1, step: steps[d.step].name });
  const popover = ov.active?.kind === "popover" ? (stateContent("job-detail", view)[ov.active.id] as Record<string, string> | undefined)
    : callOpen ? (stateContent("job-detail", "default")["call-popover"] as Record<string, string> | undefined) : undefined;
  const closePop = () => { ov.close(); setCallOpen(false); };
  const acc = view === "default" ? readAccepted() : null;
  // 자세한 주소는 방문 전날부터 — 같은 작업은 모든 상태에서 같은 규칙(방문일 − 1일 > 오늘 이면 숨김). 수락 화면에서 고른 날이 있으면 그 날
  const accDay = acc ? /(\d+)월 (\d+)일/.exec(acc.day) : null;
  const addrHidden = accDay ? (new Date(d.today[0], Number(accDay[1]) - 1, Number(accDay[2])).getTime() - new Date(d.today[0], d.today[1] - 1, d.today[2]).getTime()) / 86400000 > 1 : d.addressHidden;

  const trigger = (k: string, node: (props: { onClick: () => void; testId: string }) => ReactNode) => node({ onClick: () => press(k), testId: tid(k) });

  return (
    <Shell title={T("top-bar-title")} onBack={goBack}
      summary={[t("common.job-detail.collapsed.line1", { work: String(data.vars.work), area: d.area }), T("collapsing-header.line2", { date: d.date, time: fmtTime(sec) })]}
      banner={own("offline-banner") ? <OfflineBanner title={T("offline-banner")} desc={own("description") ? T("description") : undefined} testId="offline-banner" /> : undefined}
      right={data.seconds > 0 ? <DeadlineCountdown seconds={sec} timeText={fmtTime(sec)} suffix={dl[1]?.trim() ?? ""} /> : undefined}
      bar={primary || barSecondary.length ? <>
        {primary ? <PrimaryBtn testId={tid(primary)} ariaLabel={own(`${primary}.aria`) ? T(`${primary}.aria`) : undefined} onClick={() => press(primary)}>{T(primary)}</PrimaryBtn> : null}
        {barSecondary.map((k) => (
          <LineBtn key={k} kind="gray" className="b-secondary" testId={tid(k)} ariaLabel={own(`${k}.aria`) ? T(`${k}.aria`) : undefined} onClick={() => press(k)}>{T(k)}</LineBtn>
        ))}
      </> : undefined}
      overlay={<>{view === "company-install-offer" ? <OverlayHost screen="job-detail" view="install-offer" ov={ovB} slots={d.slots} onConfirm={onConfirm} /> : null}<OverlayHost screen="job-detail" view={view} ov={ov} slots={d.slots} weakConfirm={WEAK_CONFIRM} pickDay={["reschedule-sheet"]}
        choices={{ "give-up-sheet": (has(`${base}.give-up-sheet.title`) ? d.giveUpReasons : []).map((r) => ({ id: r.id, label: t(`${base}.give-up-sheet.reason.${r.id}`), testId: `give-up-reason-${r.id}` })) }}
        extra={has(`${base}.no-show-sheet.attempts.label`) ? {
          "no-show-sheet": (
            <div className="jd-plain" data-testid="no-show-record">
              <div className="b-vrow">{tile("support")}<Text className="b-vrow-label" textStyle="t5Regular" color="fg.neutralMuted">{t(`${base}.no-show-sheet.attempts.label`)}</Text><Text className="b-vrow-value num" as="span" textStyle="t5Bold" align="right">{t(`${base}.no-show-sheet.attempts.value`, { n: d.noShow.attempts })}</Text></div>
              <div className="b-vrow">{tile("clock")}<Text className="b-vrow-label" textStyle="t5Regular" color="fg.neutralMuted">{t(`${base}.no-show-sheet.wait.label`)}</Text><Text className="b-vrow-value num" as="span" textStyle="t5Bold" align="right">{t(`${base}.no-show-sheet.wait.value`, { minutes: d.noShow.minutes })}</Text></div>
            </div>
          ),
        } : undefined}
        onConfirm={onConfirm} /></>}>

      {own("problem-banner") && view !== "submit-reconfirm" ? <Problem testId="problem-banner">{T("problem-banner")}</Problem> : null}
      {own("flag-banner") ? <Problem tone="warning" testId="flag-banner">{T("flag-banner")}</Problem> : null}

      {/* 상태 카드 — 위치 고정 · 내용만 바뀐다 */}
      <section className="jd-card b-in" data-testid="task-card" data-flag={flag || undefined}>
        {has(K("state-badge")) ? <StatusPill tone={chipTone(view, flag)}>{T("state-badge")}</StatusPill> : null}
        <Text as="h1" textStyle="t8Bold" className="jd-card-h">{title}</Text>
        {body ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="jd-card-p">{body}</Text> : null}
        {own("result-number") && d.payoutText ? (() => {
          /* 받은 금액 문장은 2순위(18 · 금액만 굵게) — 제목(22 굵게)과 겹치지 않게 (rv-115) */
          const [pre, post] = T("result-number", { amount: "@@AMT@@" }).split("@@AMT@@");
          const unit = t("screens.offer-preview.default.payout-amount", { amount: d.payoutText }).slice(d.payoutText.length); /* 단위 글자는 content 의 금액 표기에서 읽는다 */
          const joined = post.startsWith(unit) ? unit : "";
          return <Text as="p" className="num jd-card-p" textStyle="t6Regular" data-testid="result-number">{pre}<Text as="span" textStyle="t6Bold">{d.payoutText}{joined}</Text>{post.slice(joined.length)}</Text>;
        })() : null}
        {own("measure-fee-note") && d.measureFee ? <Text as="p" textStyle="t5Medium" color="fg.neutral" className="jd-card-p" data-testid="measure-fee-note">{T("measure-fee-note", { amount: d.measureFee })}</Text> : null}
        {own("state-note") ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="jd-card-p">{T("state-note")}</Text> : null}
        {own("deadline-note") ? <Text as="p" className="num jd-card-p" textStyle="t5Medium" color="fg.neutral">{T("deadline-note", { time: fmtTime(sec) })}</Text> : null}
        {own("amount-compare") ? (
          <AmountCompare testId="amount-compare" before={t("screens.offer-preview.default.payout-amount", { amount: String(data.vars.before) })} after={t("screens.offer-preview.default.payout-amount", { amount: String(data.vars.after) })}
            diffText={(() => { const x = amountDelta(String(data.vars.before), String(data.vars.after)); return T(x.up ? "amount-diff.up" : "amount-diff.down", { diff: x.diff }); })()} label={T("amount-compare")} />
        ) : null}
        {showSteps ? (
          <div className="jd-steps" data-testid="job-progress">
            <Stepper steps={steps} current={d.step} label={stepLabel} />
          </div>
        ) : null}
      </section>
      {own("disabled-reason") ? <p className="b-note jd-reason"><Text textStyle="t5Regular" color="fg.neutralMuted">{T("disabled-reason")}</Text></p> : null}

      <Band />
      <Section title={own("section.where") ? T("section.where") : shared("section.where")}>
        <div className="jd-plain">
          <TileRow icon="place" label={T("row.address")} value={addrHidden ? d.area : (d.address ?? d.area)} testId="info-row" />
          {addrHidden ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="jd-face-note">{shared("row.address-hidden")}</Text> : null}
        </div>
        <div className="jd-contact">
          {trigger("call-button", ({ onClick, testId }) => (
            <LineBtn kind="gray" testId={testId} onClick={onClick} icon={<OpkIcon name="phone" size={20} />}>{shared("call-button")}</LineBtn>
          ))}
          <LineBtn kind="gray" testId="directions-button" icon={<OpkIcon name="pin" size={20} />} onClick={() => { showToast("external-opened"); window.open(`https://map.naver.com/p/search/${encodeURIComponent(d.area)}`, "_blank", "noopener"); }}>{t("common.label.directions")}</LineBtn>
          {popover ? (
            <FloatingSheet open onClose={closePop} testId={ov.active?.open.waitFor ?? "call-popover"} title={popover.title} description={popover.description}
              footer={<>
                {popover.confirm ? <LineBtn kind="brand" className="cta-56" testId="call-confirm" onClick={() => { closePop(); showToast("external-opened"); window.open("tel:15880000"); }}>{popover.confirm}</LineBtn> : null}
                <TextBtn onClick={closePop}>{t("common.button.close")}</TextBtn>
              </>} />
          ) : null}
        </div>
        {NO_CUSTOMER.test(view) ? null : (
          <div className="jd-chat">
            <LineBtn kind="gray" testId="open-chat" icon={<OpkIcon name="chat" size={20} />} onClick={() => go("chat", view === "done" || view === "company-done" || view === "as-done" ? "closed" : undefined)}>{shared("open-chat")}</LineBtn>
          </div>
        )}
      </Section>
      <Band />
      <Section title={shared("section.when")} className={view === "install-offer" || view === "company-install-offer" ? "fold-28" : undefined}>
        <div className="jd-plain">
          {own("row.install-date-note")
            ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="jd-face-note jd-date-note">{T("row.install-date-note")}</Text>
            : <TileRow icon="schedule" label={T("row.date")} value={acc ? joinDateTime(`${acc.day} ${acc.weekday}`, acc.time) : joinDateTime(d.date, d.time)} />}
        </div>
      </Section>
      <Band />
      <Section title={shared("section.request")}>
        <div className="jd-plain">
          <TileRow icon="door" label={T("row.door")} value={d.door} />
          <TileRow icon="size" label={t("screens.offer-preview.default.row.size")} value={d.size.replace(" × ", "×")} />
          <TileRow icon="demolish" label={T("row.request")} value={d.request ?? t("screens.offer-preview.default.row.remove-yes")} />
        </div>
      </Section>
      {d.payoutText && own("row.payout") ? (
        <>
          <Band />
          <Section title={shared("section.money")}>
            <div className="jd-plain"><TileRow icon="money" label={T("row.payout")} value={t("screens.offer-preview.default.payout-amount", { amount: d.payoutText })} /></div>
          </Section>
        </>
      ) : null}
      <Band />
      <Section title={shared("section.record")}>
        {RECORD_OK.test(view) ? (
          <LineBtn kind="gray" testId="open-record" onClick={() => go("record-view", /^as-/.test(view) || view === "company-as-done" ? "as-record" : /install|done/.test(view) ? "install-record" : "default")}>{shared("open-record")}</LineBtn>
        ) : <Text as="p" className="b-none" textStyle="t5Regular" color="fg.neutralMuted">{T("row.record-none")}</Text>}
      </Section>
      {bodyKeys.filter((k) => k !== "call-button").length ? (
        <>
          <Band />
          <div className="jd-actions">
            {bodyKeys.filter((k) => k !== "call-button").map((k, i) => (i === 0 && k === "request-reschedule"
              ? <LineBtn key={k} kind="gray" testId={tid(k)} onClick={() => press(k)}>{T(k)}</LineBtn>
              : <TextBtn key={k} testId={tid(k)} onClick={() => press(k)}>{T(k)}</TextBtn>))}
          </div>
        </>
      ) : null}
    </Shell>
  );
}
