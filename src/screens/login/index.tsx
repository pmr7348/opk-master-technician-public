import { useEffect, useState } from "react";
import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { go, replace } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { OfflineBanner, Problem } from "../../ui/StatusScreen";
import { PrimaryBtn } from "../../ui/btn";
import { ToastPill } from "../../components/custom/ToastPill";
import { ErrorView, SkelLead } from "../../ui/b3";
import { HeroLead, InputBox, LinkBtn, LoadNote, Otp, PickRow, PickSheet, Status, TopLine } from "../../ui/b4";

type D = { phone: string; timer: string; failedCode: string; wrongCode: string; unregisteredTail: string };

const digits = (s: string) => s.replace(/\D/g, "");
const fmt = (d: string) => (d.length > 7 ? `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}` : d.length > 3 ? `${d.slice(0, 3)}-${d.slice(3)}` : d);
// 입력한 번호는 화면이 바뀌어도 이어진다 (default → code-sent)
let typed = "";

/** 스플래시 · 로그인 — 휴대폰 번호 → 인증번호. 정본 시안 LoginB 를 그대로 옮김 (splash · default · code-sent · code-failed · not-registered · loading · error · offline) */
export function Login({ view, data, onView }: { view: string; data: ScreenResponse; onView?: (v: string) => void }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const T = (k: string, v?: Record<string, string | number>) => t(`screens.login.${view}.${k}`, v);
  const S = (state: string, k: string, v?: Record<string, string | number>) => t(`screens.login.${state}.${k}`, v);
  const ov = useOverlays("login", view);
  const [phone, setPhone] = useState(typed);
  const [code, setCode] = useState(view === "code-failed" ? d.failedCode : "");
  const ok = digits(phone).length >= 10;
  const to = (v: string) => onView?.(v);

  // 앱을 처음 열면 로고를 잠깐 보여 준 뒤 온보딩으로 (캡처 중에는 머문다)
  useEffect(() => {
    if (view !== "splash" || (window as unknown as { __HARNESS_CAPTURE__?: boolean }).__HARNESS_CAPTURE__) return;
    let seen = false;
    try { seen = localStorage.getItem("opk:onboarded") === "1"; } catch { /* 보관함을 못 써도 온보딩 */ }
    const id = setTimeout(() => replace(seen ? "login" : "onboarding", seen ? "default" : undefined), 1800);
    return () => clearTimeout(id);
  }, [view]);

  if (view === "splash") {
    return (
      <div className="b-screen s3-splash" role="status" aria-label={T("brand-logo")}>
        <img className="s3-logo" src="/assets/opk-master-logo.svg" alt={S("splash", "brand-logo")} />
        <Text as="p" textStyle="t7Bold" className="s3-brand b4-sr">{T("brand-logo")}</Text>
      </div>
    );
  }
  const back = <TopLine title={S("code-sent", "top-bar-title")} onBack={() => (view === "loading" || view === "error" ? replace("login", "default") : to("default"))} />;
  if (view === "loading") {
    return (
      <Shell top={back} busy label={T("title")}>
        <SkelLead lines={2} />
        <LoadNote>{T("title")}</LoadNote>
      </Shell>
    );
  }
  if (view === "error") return <Shell top={back}><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;

  if (view === "not-registered") {
    return (
      <Shell top={back} bar={<PrimaryBtn testId="start-signup" onClick={() => { sessionStorage.setItem("opk:signup-start", "terms"); go("signup-review"); }}>{T("start-signup")}</PrimaryBtn>}>
        <Status art="state-unregistered" title={T("title")} desc={T("description")} />
      </Shell>
    );
  }
  if (view === "offline") {
    return (
      <Shell top={<TopLine title={S("default", "top-bar-title")} />} banner={<OfflineBanner title={T("offline-banner")} desc={T("description")} />}
        barMeta={T("title")} bar={<PrimaryBtn disabled testId="send-code">{S("default", "send-code")}</PrimaryBtn>}>
        <HeroLead title={S("default", "title")} desc={S("default", "description")} />
        <section className="i-text"><InputBox mode="readonly" label={S("default", "phone-input.label")} value="" placeholder={S("default", "phone-input.placeholder")} inputMode="numeric" /></section>
      </Shell>
    );
  }
  if (view === "code-sent" || view === "code-failed") {
    const failed = view === "code-failed";
    const shownPhone = typed ? fmt(digits(typed)) : d.phone;
    return (
      <Shell top={back}
        bar={failed
          ? <PrimaryBtn testId="retry-code" onClick={() => to("code-sent")}>{T("retry-code")}</PrimaryBtn>
          : <PrimaryBtn disabled={code.length < 6} testId="verify-code" onClick={() => { if (code === d.wrongCode) to("code-failed"); else go("permission-guide"); }}>{T("verify-code")}</PrimaryBtn>}>
        {failed ? <HeroLead title={T("title")} /> : <HeroLead title={T("title")} desc={T("description", { phone: shownPhone })} />}
        {failed ? <Problem tone="warning">{T("problem-banner")}</Problem> : null}
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          <Otp label={S("code-sent", "code-input.label")} value={code} onChange={setCode} bad={failed} />
          {failed ? null : (
            <p className="s3-timer"><Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="num">{T("timer", { time: d.timer })}</Text></p>
          )}
          {failed ? null : <LinkBtn testId="resend-code-button" onClick={() => ov.open("resend-code-button")}>{T("resend-code-button")}</LinkBtn>}
        </section>
        {ov.active?.kind === "toast" ? <ToastPill message={T("resend-toast")} testId={ov.active.open.waitFor} /> : null}
      </Shell>
    );
  }
  /* default */
  return (
    <Shell top={<TopLine title={T("top-bar-title")} />}
      bar={<PrimaryBtn disabled={!ok} testId="send-code" onClick={() => { typed = phone; to(digits(phone).endsWith(d.unregisteredTail) ? "not-registered" : "code-sent"); }}>{T("send-code")}</PrimaryBtn>}>
      <section className="s3-welcome b-in">
        <img className="s3-mark" src="/assets/opk-master-logo.svg" alt={S("splash", "brand-logo")} />
        <Text as="p" textStyle="t10Bold" className="b-lead-h">{T("welcome-title")}</Text>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{T("welcome-description")}</Text>
      </section>
      <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
        <Text as="h2" textStyle="t7Bold" className="s3-ask">{T("title")}</Text>
        <InputBox label={T("phone-input.label")} value={fmt(digits(phone).slice(0, 11))} onChange={(v) => { typed = v; setPhone(v); }} placeholder={T("phone-input.placeholder")} inputMode="numeric" testId="phone-input" />
        <p className="s3-hint"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("description")}</Text></p>
        <LinkBtn testId="login-help-button" onClick={() => ov.open("login-help-button")}>{T("login-help")}</LinkBtn>
      </section>
      <p className="s3-legal b-in" style={{ ["--i" as string]: 2 }} data-testid="legal-note">
        {T("legal-note-linked", { terms: "", privacy: "" }).split(/(|)/).map((part, i) => (part === "" || part === ""
          ? <button key={i} type="button" className="s3-legal-link press" data-testid={part === "" ? "legal-terms-link" : "legal-privacy-link"} onClick={() => go("legal-doc")}><Text as="span" textStyle="t4Regular" color="fg.neutral">{T(part === "" ? "legal-terms" : "legal-privacy")}</Text></button>
          : <Text key={i} as="span" textStyle="t4Regular" color="fg.neutralMuted">{part}</Text>))}
      </p>
      {ov.active?.id === "login-help-sheet" ? (
        <PickSheet testId={ov.active.open.waitFor} onClose={ov.close} title={T("login-help-sheet.title")} desc={T("login-help-sheet.description")} close={T("login-help-sheet.close")}>
          <PickRow tile="tile-person" title={T("login-help-sheet.option.number-changed")} meta={T("login-help-sheet.number-changed-guide")} onPick={ov.close} />
          <PickRow tile="tile-chat" title={T("login-help-sheet.option.no-code")} onPick={ov.close} />
          <PickRow tile="tile-help" title={T("login-help-sheet.option.other")} onPick={ov.close} />
          <PickRow tile="tile-support" title={T("login-help-sheet.call-ops")} onPick={ov.close} />
        </PickSheet>
      ) : null}
    </Shell>
  );
}
