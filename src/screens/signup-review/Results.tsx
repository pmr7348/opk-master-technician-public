import { useEffect, useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { t } from "../../lib/content";
import { go, replace } from "../../lib/nav";
import { Shell } from "../../ui/Shell";
import { PrimaryBtn, TextBtn } from "../../ui/btn";
import { StatusPill } from "../../components/custom/StatusPill";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { g } from "../../ui/parts";
import { OfflineBanner } from "../../ui/StatusScreen";
import { ErrorView, SkelLead, SkelList } from "../../ui/b3";
import { Done, HeroLead, joinLabel, InfoRow, InputBox, Status, StepTop, TopLine, UploadCard } from "../../ui/b4";
import { CheckRow, RadioList, RadioRow } from "../../ui/seed";
import { ReviewSteps } from "../../ui/steps";
import { STEP, TOTAL, flow, mk, type P } from "./shared";

/** 약관 동의 — 첫 단계 */
export function Terms({ view, to }: P) {
  const { T } = mk(view);
  useEffect(() => { sessionStorage.removeItem("opk:signup-start"); }, []);
  const list: [string, boolean][] = [["terms", true], ["privacy", true], ["location", true], ["marketing", false]];
  const [agreed, setAgreedRaw] = useState<string[]>(flow.agreed);
  const setAgreed = (f: string[] | ((a: string[]) => string[])) => setAgreedRaw((a) => { const n = typeof f === "function" ? f(a) : f; flow.agreed = n; return n; });
  const left = list.filter((x) => x[1] && !agreed.includes(x[0])).length;
  const all = agreed.length === list.length;
  const toggle = (k: string) => setAgreed((a) => (a.includes(k) ? a.filter((x) => x !== k) : [...a, k]));
  return (
    <Shell top={<TopLine title={T("top-bar-title")} onBack={() => go("login")} />} barMeta={left > 0 ? T("remaining", { n: left }) : undefined}
      bar={<PrimaryBtn disabled={left > 0} testId="agree-terms-and-continue" onClick={() => to("default")}>{T("agree-terms-and-continue")}</PrimaryBtn>}>
      <HeroLead title={T("title")} desc={T("description")} />
      <section className="n-terms b-in" style={{ ["--i" as string]: 1 }}>
        <CheckRow row weight="bold" checked={all} indeterminate={!all && agreed.length > 0} testId="agree-all" onCheckedChange={(c) => setAgreed(c ? list.map((x) => x[0]) : [])}><Text as="span" textStyle="t7Bold">{T("agree-all")}</Text></CheckRow>
        <ul className="s-list">
          {list.map(([k, r]) => (
            <li key={k} className="n-term">
              <CheckRow checked={agreed.includes(k)} onCheckedChange={() => toggle(k)}>
                <Text as="span" textStyle="t5Medium" className="n-term-b">{r ? T("term.badge.required") : T("term.badge.optional")}</Text>
                <Text as="span" textStyle="t6Medium" className="n-term-t">{T(`term.${k}`)}</Text>
              </CheckRow>
              <ActionButton variant="ghost" size="small" className="n-term-v" aria-label={T("term.aria", { badge: r ? T("term.badge.required") : T("term.badge.optional"), title: T(`term.${k}`) })} onClick={() => { sessionStorage.setItem("opk:signup-start", "terms"); go("legal-doc"); }}>
                <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("term.view")}</Text><OpkIcon className="b-row-chev" name="chevron-right" />
              </ActionButton>
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}

/** 가입 시작 — 단계 3개 */
export function Intro({ view, to }: P) {
  const { T } = mk(view);
  const [type, setType] = useState<"individual" | "company">(flow.company ? "company" : "individual");
  const go1 = () => { flow.company = type === "company"; to(type === "company" ? "company-member" : "business"); };
  const steps = [["tile-business", "business"], ["tile-certificate", "training"], ["tile-account", "account"]];
  return (
    <Shell top={<TopLine title={T("top-bar-title")} onBack={() => to("terms")} />} bar={<PrimaryBtn testId="next-step" onClick={go1}>{T("next-step")}</PrimaryBtn>}>
      <section className="s3-intro b-in">
        <img src={g("done-review")} alt={""} />
      </section>
      <HeroLead title={T("title")} desc={T("description")} />
      <p className="s3-intro-chip b-in"><StatusPill tone="brand">{T("total-time-note")}</StatusPill></p>
      <section className="s-sec b-in" aria-label={T("member-type.aria")}>
        <Text as="h2" textStyle="t7Bold" className="s-sec-h">{T("member-type.title")}</Text>
        <RadioList className="b-days" value={type} onValueChange={(v) => setType(v === "company" ? "company" : "individual")} label={T("member-type.aria")}>
          <RadioRow value="individual" testId="member-individual" title={T("member-type.individual")} meta={T("member-type.individual-desc")} />
          <RadioRow value="company" testId="member-company" title={T("member-type.company")} meta={T("member-type.company-desc")} />
        </RadioList>
      </section>
      <ol className="s3-sl b-in" style={{ ["--i" as string]: 1 }} aria-label={T("steps-label")}>
        {steps.map(([, k], i) => (
          <li key={k} className="s3-sl-i">
            <span className="s3-sl-badge num" aria-hidden="true">{i + 1}</span>
            <button type="button" className="s3-sl-card press" onClick={() => to("business")} aria-label={joinLabel(T("step-progress", { total: 3, n: i + 1 }), T(`step.${k}`), T(`step-hint.${k}`))}>
              <span className="s3-sl-text">
                <span className="s3-sl-top"><Text as="span" textStyle="t6Bold">{T(`step.${k}`)}</Text><StatusPill tone="neutral">{T("state.before")}</StatusPill></span>
                <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T(`step-hint.${k}`)}</Text>
              </span>
              <OpkIcon className="b-row-chev s-chev" name="chevron-right" />
            </button>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

/** 서류 확인 중 — 앱 안에서 넘어온 경우에만 잠시 뒤 다음 단계로 (확인 결과는 flow 에 있다) */
export function Verifying({ view, to }: P) {
  const { T, S } = mk(view);
  useEffect(() => {
    if (!flow.viaApp || (window as unknown as { __HARNESS_CAPTURE__?: boolean }).__HARNESS_CAPTURE__) return;
    const id = setTimeout(() => { flow.viaApp = false; to(flow.fail ? "verify-failed" : flow.company ? "company-member" : "training"); }, 2200);
    return () => clearTimeout(id);
  }, [to]);
  return (
    <Shell top={<StepTop title={S("default", "top-bar-title")} progress={S("default", "step-progress", { total: TOTAL, n: STEP.verifying })} n={STEP.verifying} total={TOTAL} onBack={() => to("business")} />} busy label={T("title")}>
      <Status art="empty-jobs" title={T("title")} desc={T("description")} />
    </Shell>
  );
}

/** 입력 확인 */
export function Confirm({ view, d, to }: P) {
  const { T, S } = mk(view);
  const D = (k: string) => S("default", k);
  const pill = (k: string) => <StatusPill tone="positive">{T(k)}</StatusPill>;
  return (
    <Shell top={<StepTop title={D("top-bar-title")} progress={S("default", "step-progress", { total: TOTAL, n: STEP.confirm })} n={STEP.confirm} total={TOTAL} onBack={() => to("region")} />}
      bar={<PrimaryBtn testId="submit-review" onClick={() => to("reviewing")}>{T("submit-review")}</PrimaryBtn>}>
      <HeroLead title={T("title")} desc={T("description")} />
      <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
        <ul className="s-list">
          <InfoRow tile="tile-business" title={D("step.business")} meta={T("sum.business", { company: d.company, number: d.number })} end={pill("sum.uploaded")} />
          <InfoRow tile="tile-certificate" title={D("step.training")} meta={d.training} end={pill("sum.uploaded")} />
          <InfoRow tile="tile-account" title={D("step.account")} meta={T("sum.account", { bank: d.bankShort, last: d.last })} end={pill("sum.entered")} />
          <InfoRow tile="tile-place" title={T("field.region")} meta={d.region} end={pill("sum.picked")} />
        </ul>
      </section>
    </Shell>
  );
}

/** 심사 중 · 승인 · 반려 */
export function Outcome({ view, d }: P) {
  const { T, S } = mk(view);
  const top = <TopLine title={S("default", "top-bar-title")} onBack={() => go("home")} />;
  if (view === "approved") {
    return <Shell top={top} bar={<PrimaryBtn testId="go-home" onClick={() => go("home")}>{T("go-home")}</PrimaryBtn>}><Done art="done-review" title={T("title")} desc={T("description")} /></Shell>;
  }
  if (view === "rejected") {
    return (
      <Shell top={top} bar={<PrimaryBtn testId="open-support" onClick={() => go("support")}>{T("open-support")}</PrimaryBtn>}>
        <Status art="state-suspended" tone="warning" warn badge={S("default", "state-badge")} title={T("title")} desc={T("description")}>
          <div className="n-qa n-reject">
            <Text as="p" textStyle="t5Medium" color="fg.neutralMuted">{T("reason.heading")}</Text>
            <Text as="p" textStyle="t6Bold">{T("reason.value", { reason: d.rejectReason })}</Text>
          </div>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="n-eff">{T("reapply-note", { date: d.reapplyDate })}</Text>
        </Status>
      </Shell>
    );
  }
  return (
    <Shell top={top} bar={<TextBtn testId="go-home" onClick={() => go("home", "pre-approval")}>{t("common.button.go-home")}</TextBtn>}>
      <Status art="state-expired" badge={T("state-badge")} title={T("title")} desc={T("description")}>
        <ReviewSteps className="s3-steps" current={1} steps={["business", "training", "account"].map((k) => ({ id: k, label: S("default", `step.${k}`) }))} />
      </Status>
    </Shell>
  );
}

/** 불러오는 중 · 오류 · 끊김 */
export function Fallback({ view, to }: P) {
  const { T, S } = mk(view);
  const plain = <TopLine title={S("default", "top-bar-title")} onBack={() => (view === "loading" || view === "error" ? replace("signup-review", "terms") : to("terms"))} />;
  if (view === "loading") return <Shell top={plain} busy label={T("title")}><SkelLead lines={2} /><SkelList title={T("title")} rows={3} /></Shell>;
  if (view === "error") return <Shell top={plain}><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;
  const B = (k: string) => S("business", k);
  return (
    <Shell top={<StepTop title={S("default", "top-bar-title")} progress={S("default", "step-progress", { total: TOTAL, n: 1 })} n={1} total={TOTAL} onBack={() => to("default")} />}
      banner={<OfflineBanner title={T("offline-banner")} desc={T("description")} />}
      barMeta={T("title")} bar={<PrimaryBtn disabled testId="next-step">{B("next-step")}</PrimaryBtn>}>
      <HeroLead title={B("title")} desc={B("description")} />
      <section className="i-text"><UploadCard tile="tile-business" label={B("upload-trigger")} /><InputBox mode="readonly" label={B("field.name")} value="" placeholder={B("field.name-placeholder")} /></section>
    </Shell>
  );
}
