// 시안용 임시 문구 — 스플래시·로그인(login) · splash / default / code-sent(+재전송 토스트) / code-failed / not-registered / loading / error / offline
// 근거 ref: toss 019(스켈레톤) · toss 020(빈/오류) · baeminconnect 012(번호 입력 한 화면 한 질문) · tosssecurities 052 · daangn 004(인증번호 칸)
// 패턴 id: ux-04 · ux-07 · ux-14 · ux-26 · cmp-11 · cmp-13 · cmp-21
import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { Bar, ErrorView, OfflineBanner, Problem, SkelLead, Toast } from "./kit";
import { TopBar, stateParam } from "./parts";
import { ct } from "./ct";
import { InputBox, Lead, PickRow, PickSheet, PlainTop, Status, useOv } from "./s3kit";
import { Shell } from "./kit";
import logo from "../shared/assets/opk-logo-black.svg";

const fmt = (d: string) => (d.length > 7 ? `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}` : d.length > 3 ? `${d.slice(0, 3)}-${d.slice(3)}` : d);

/** 인증번호 6칸 — 칸마다 숫자 하나, 맨 앞 빈 칸에 깜빡이는 자리. 실제 입력은 투명 입력칸이 받음 */
function Otp({ value, onChange, label, bad }: { value: string; onChange: (v: string) => void; label: string; bad?: boolean }) {
  return (
    <div className="k-field">
      <Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="k-field-l">{label}</Text>
      <label className={`s3-otp${bad ? " is-bad" : ""}`}>
        <input className="s3-otp-in" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={value} aria-label={label} onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 6))} />
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={`s3-otp-c num${i === value.length && !bad ? " is-cur" : ""}${value[i] ? " has" : ""}`}><Text as="span" textStyle="t8Bold">{value[i] ?? ""}</Text></span>
        ))}
      </label>
    </div>
  );
}

export function LoginB() {
  const st = stateParam("default");
  const t = ct("login", st);
  const [ov, setOv] = useOv();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState(st === "code-failed" ? "482910" : "");
  const ok = phone.replace(/\D/g, "").length >= 10;

  if (st === "splash") {
    return (
      <div className="b-screen s3-splash" role="status" aria-label={t("brand-logo")}>
        <img className="s3-logo" src={logo} alt="" />
        <Text as="p" textStyle="t7Bold" className="s3-brand">{t("brand-logo")}</Text>
      </div>
    );
  }
  const back = <TopBar back title={ct("login", "code-sent")("top-bar-title")} />;
  if (st === "loading") {
    return (
      <Shell top={back} busy label={t("title")}>
        <SkelLead lines={2} />
        <Text as="p" textStyle="t6Bold" color="fg.neutralMuted" className="s3-loadnote">{t("title")}</Text>
      </Shell>
    );
  }
  if (st === "error") return <Shell top={back}><ErrorView title={t("title")} desc={t("description")} retry={t("retry")} /></Shell>;

  if (st === "not-registered") {
    return (
      <Shell top={back} bar={<Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">{t("start-signup")}</ActionButton></Bar>}>
        <Status art="empty-inquiry" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "offline") {
    const d = ct("login", "default");
    return (
      <Shell top={<PlainTop title={d("top-bar-title")} />} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />}
        bar={<Bar note={<Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{t("title")}</Text>}><ActionButton className="cta-56 b-cta b-disabled" variant="brandSolid" size="large" disabled>{d("send-code")}</ActionButton></Bar>}>
        <Lead title={d("title")} desc={d("description")} />
        <section className="i-text"><InputBox label={d("phone-input.label")} value="" placeholder={d("phone-input.placeholder")} inputMode="numeric" locked /></section>
      </Shell>
    );
  }
  if (st === "code-sent" || st === "code-failed") {
    const failed = st === "code-failed";
    const sentT = ct("login", "code-sent");
    return (
      <Shell top={back}
        bar={<Bar>
          {failed
            ? <ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" onClick={() => setCode("")}>{t("retry-code")}</ActionButton>
            : <ActionButton className={`cta-56 b-cta${code.length < 6 ? " b-disabled" : ""}`} variant="brandSolid" size="large" disabled={code.length < 6}>{t("verify-code")}</ActionButton>}
        </Bar>}>
        {failed ? <Lead title={t("title")} /> : <Lead title={t("title")} desc={t("description", "", { phone: "010-1234-5678" })} />}
        {failed ? <Problem>{t("problem-banner")}</Problem> : null}
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          <Otp label={sentT("code-input.label")} value={code} onChange={setCode} bad={failed} />
          {failed ? null : (
            <p className="s3-timer"><Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="num">{t("timer", "", { time: "2분 41초" })}</Text></p>
          )}
          {failed ? null : <ActionButton className="b-text-btn s3-resend" variant="ghost" size="medium">{t("resend-code-button")}</ActionButton>}
        </section>
        {ov === "resend-toast" ? <Toast low>{t("resend-toast")}</Toast> : null}
      </Shell>
    );
  }
  /* default */
  return (
    <Shell top={<PlainTop title={t("top-bar-title")} />}
      bar={<Bar>
        <ActionButton className={`cta-56 b-cta${ok ? "" : " b-disabled"}`} variant="brandSolid" size="large" disabled={!ok}>{t("send-code")}</ActionButton>
      </Bar>}>
      <section className="s3-welcome b-in">
        <img className="s3-mark" src={logo} alt="" />
        <Text as="p" textStyle="t10Bold" className="b-lead-h">{t("welcome-title")}</Text>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{t("welcome-description")}</Text>
      </section>
      <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
        <Text as="h2" textStyle="t7Bold" className="s3-ask">{t("title")}</Text>
        <InputBox label={t("phone-input.label")} value={fmt(phone.replace(/\D/g, "").slice(0, 11))} onChange={setPhone} placeholder={t("phone-input.placeholder")} inputMode="numeric" />
        <p className="s3-hint"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{t("description")}</Text></p>
        <ActionButton className="b-text-btn s3-resend" variant="ghost" size="medium" onClick={() => setOv("login-help-sheet")}>{t("login-help", "로그인이 안 되나요?")}</ActionButton>
      </section>
      <p className="s3-legal b-in" style={{ ["--i" as string]: 2 }}><Text as="span" textStyle="t4Regular" color="fg.neutralMuted">{t("legal-note")}</Text></p>
      <PickSheet open={ov === "login-help-sheet"} onClose={() => setOv(null)} title={t("login-help-sheet.title")} desc={t("login-help-sheet.description")} close={t("login-help-sheet.close")}>
        <PickRow tile="tile-person" title={t("login-help-sheet.option.number-changed")} meta={t("login-help-sheet.number-changed-guide")} />
        <PickRow tile="tile-chat" title={t("login-help-sheet.option.no-code")} />
        <PickRow tile="tile-help" title={t("login-help-sheet.option.other")} />
        <PickRow tile="tile-support" title={t("login-help-sheet.call-ops")} />
      </PickSheet>
    </Shell>
  );
}
