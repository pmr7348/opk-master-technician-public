import { useState, type ReactNode } from "react";
import { ActionButton, TextFieldInput, TextFieldRoot, Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { goBack } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { TextBtn } from "../../ui/btn";
import { Pill } from "../../ui/b3";
import { Note, PickRow, PickSheet } from "../../ui/b4";
import { IconBtn } from "../../ui/seed";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { CallPop, ErrorScreen, OfflineBanner, SkelChat, Status } from "../../ui/b6";
import { Shell } from "../../ui/Shell";

type Msg = { id: number; mine: boolean; body: string; time: string; read?: boolean; failed?: boolean };
type D = { work: string; area: string; now: string; days?: number; messages: Msg[] };
const PHRASES = ["greeting", "arrive-10", "arrived", "parking", "call-me"];

/** 고객 채팅 — 말풍선(내 말 = 연한 주황 · 고객 = 회색) · 빠른 문구 시트 · 전송 실패 · 읽기 전용 · 오프라인 전화 (default · empty · send-failed · closed · loading · error · offline). 정본 시안 NewB Chat 을 그대로 옮김 */
export function Chat({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const T = (k: string, v?: Record<string, string | number>) => t(`screens.chat.${view}.${k}`, v);
  const D0 = (k: string, v?: Record<string, string | number>) => t(`screens.chat.default.${k}`, v);
  const ov = useOverlays("chat", view);
  const [txt, setTxt] = useState("");
  const [sent, setSent] = useState<Msg[]>([]);
  const [resent, setResent] = useState(false);

  const head = (right?: ReactNode) => (
    <header className="s-top n-chat-top">
      <IconBtn icon="back" label={t("common.button.back")} testId="back-button" onClick={() => goBack("job-detail")} />
      <span className="n-chat-h">
        <Text as="h1" className="s-top-title" textStyle="t5Bold">{D0("top-bar-title")}</Text>
        {d?.work && d?.area ? <Text as="span" textStyle="t4Regular" color="fg.neutralMuted">{D0("header.subtitle", { work: d.work, area: d.area })}</Text> : null}
      </span>
      <span className="s-top-right">{right}</span>
    </header>
  );

  if (view === "loading") return <Shell top={head()} busy label={T("title")}><SkelChat label={T("title")} /></Shell>;
  if (view === "error") return <ErrorScreen top={head()} title={T("title")} desc={T("description")} retry={T("retry")} />;

  const send = () => {
    if (!txt.trim()) return;
    setSent([...sent, { id: 1000 + sent.length, mine: true, body: txt, time: d.now, read: false }]);
    setTxt("");
  };
  const input = (placeholder: string, disabled?: boolean, withQuick = true) => (
    <footer className="n-input b-bar">
      {withQuick ? <div className="n-quick-row"><ActionButton className="n-quick" variant="neutralOutline" size="medium" data-testid="quick-phrase-button" onClick={() => ov.open("quick-phrase-button")}>{D0("quick-phrase-button")}</ActionButton></div> : null}
      <div className="n-input-wrap">
        <TextFieldRoot className="n-input-row" size="large" value={txt} onValueChange={setTxt} disabled={disabled}>
          <TextFieldInput data-testid="message-input" placeholder={placeholder} aria-label={placeholder} onKeyDown={(e) => { if (e.key === "Enter") send(); }} />
        </TextFieldRoot>
        <ActionButton className="n-send" variant="brandSolid" size="large" data-testid="send-message" aria-label={D0("send-message")} disabled={!txt || disabled} onClick={send}><OpkIcon name="send" /></ActionButton>
      </div>
    </footer>
  );
  const quick = ov.active?.id === "quick-phrase-sheet" ? (
    <PickSheet testId="quick-phrase-sheet" onClose={ov.close} title={D0("quick-phrase-sheet.title")} close={D0("quick-phrase-sheet.close")}>
      {PHRASES.map((k) => <PickRow key={k} testId={`phrase-${k}`} title={D0(`quick-phrase-sheet.phrase.${k}`)} onPick={() => { setTxt(D0(`quick-phrase-sheet.phrase.${k}`)); ov.close(); }} />)}
    </PickSheet>
  ) : null;
  const safe = <p className="n-safe"><Text textStyle="t4Regular" color="fg.neutralMuted">{D0("safe-number-note")}</Text>{view === "default" ? <Text as="span" textStyle="t4Regular" color="fg.neutralMuted" className="n-period">{D0("period-note", { days: d?.days ?? 7 })}</Text> : null}</p>;

  if (view === "empty" && sent.length === 0) {
    return (
      <div className="b-screen">
        {head()}
        <main className="b-scroll">{safe}<Status art="empty-chat" title={T("title")} desc={T("description")} /><div className="b-scroll-end" /></main>
        {input(D0("input.placeholder-short"))}
        {quick}
      </div>
    );
  }

  const bubble = (m: Msg) => {
    const failed = m.failed && !resent;
    return (
      <div key={m.id} className={`n-msg${m.mine ? " is-mine" : ""}${failed ? " is-fail" : ""}`} role="group"
        aria-label={D0(m.mine ? "message.aria.mine" : "message.aria.customer", { time: m.time, body: m.body })}>
        <span className="n-bubble"><Text textStyle="t5Regular">{m.body}</Text></span>
        <span className="n-msg-meta">
          {failed ? (
            <>
              <Pill tone="warning">{T("message.failed")}</Pill>
              <TextBtn testId="resend-message" onClick={() => setResent(true)}>{T("resend-message")}</TextBtn>
            </>
          ) : (
            <>
              {m.mine && m.read ? <Text as="span" textStyle="t4Regular" color="fg.neutralMuted">{D0("message.read")}</Text> : null}
              <Text as="span" textStyle="t4Regular" color="fg.neutralMuted" className="num">{D0("message.time", { time: m.time })}</Text>
            </>
          )}
        </span>
      </div>
    );
  };
  const all = [...d.messages, ...sent];
  const list = (
    <>
      {safe}
      <div className="n-msgs">{all.map(bubble)}</div>
    </>
  );

  if (view === "closed") {
    return <div className="b-screen">{head()}<Note icon="lock">{T("closed-banner", { days: d?.days ?? 7 })}</Note><main className="b-scroll">{list}<div className="b-scroll-end" /></main>{input(T("input.disabled"), true, false)}</div>;
  }
  if (view === "offline") {
    return (
      <div className="b-screen">
        {head(<TextBtn testId="call-button" onClick={() => ov.open("call-button")}>{T("call-customer")}</TextBtn>)}
        <OfflineBanner title={T("offline-banner")} desc={T("description")} />
        <main className="b-scroll">{list}<div className="b-scroll-end" /></main>
        {input(T("input.disabled"), true, false)}
        {ov.active?.id === "call-popover" ? <CallPop at="top" testId="call-popover" title={T("call-popover.title")} desc={T("call-popover.description")} confirm={T("call-popover.confirm")} close={t("common.button.close")} onClose={ov.close} /> : null}
      </div>
    );
  }
  return <div className="b-screen">{head()}<main className="b-scroll">{list}<div className="b-scroll-end" /></main>{input(view === "send-failed" ? T("input.placeholder-short") : D0("input.placeholder-short"))}{quick}</div>;
}
