import { useState } from "react";
import { showToast } from "../../lib/toast";
import { Text, ActionButton } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { go, goBack } from "../../lib/nav";
import { Shell } from "../../ui/Shell";
import { LineBtn } from "../../ui/btn";
import { Band } from "../../ui/parts";
import { Pill, Row, TopBar } from "../../ui/b3";
import { InfoRow } from "../../ui/b4";
import { Problem } from "../../ui/StatusScreen";
import { ErrorScreen, OfflineBanner, Sec, SetRow, SwitchRow } from "../../ui/b6";
import { LEGAL_KEY } from "../legal-doc";

type Sw = { reschedule: boolean; settlement: boolean; notice: boolean; sound: boolean; vibration: boolean };
type D = { switches: Sw; name: string; phone: string; notifyFrom: string; notifyTo: string; pushBlocked: boolean };
const KEYS: (keyof Sw)[] = ["settlement", "notice", "sound", "vibration"];
const DOCS: [string, string][] = [["terms", "terms"], ["privacy", "privacy"], ["license", "license"]];

/** 앱 설정 — 알림 토글(줄마다 한 줄 설명) · 알림 시간대 · 계정 · 앱 정보 · 약관 · 회원 탈퇴 링크 (default · push-blocked · error · offline). 정본 시안 NewB AppSettings 를 그대로 옮김 */
export function AppSettings({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const T = (k: string, v?: Record<string, string | number>) => t(`screens.app-settings.${view}.${k}`, v);
  const D0 = (k: string, v?: Record<string, string | number>) => t(`screens.app-settings.default.${k}`, v);
  const [on, setOn] = useState<Sw | null>(null);
  const top = <TopBar title={D0("top-bar-title")} onBack={() => goBack("my-page")} />;

  if (view === "error") return <ErrorScreen top={top} title={T("title")} desc={T("description")} retry={T("retry")} />;
  if (!d.switches) return <Shell top={top}>{null}</Shell>;

  const blocked = view === "push-blocked";
  const off = view === "offline";
  const cur = on ?? d.switches;
  const openDoc = (k: string) => { try { sessionStorage.setItem(LEGAL_KEY, k); } catch { /* 보관함을 못 써도 기본 문서 */ } go("legal-doc"); };
  const aria = (label: string, v: boolean) => D0(`switch.aria.${v ? "on" : "off"}`, { label });

  return (
    <Shell top={top} banner={off ? <OfflineBanner title={T("offline-banner")} desc={T("description")} /> : undefined}>
      {blocked ? (
        <>
          <Problem testId="blocked-banner">{T("blocked-banner")}</Problem>
          <div className="n-pad"><LineBtn kind="brand" className="b-secondary" testId="open-device-settings" onClick={() => showToast("device-settings")}>{T("open-push-settings")}</LineBtn></div>
        </>
      ) : null}
      <Sec title={D0("section.notification")}>
        <ul className="s-list">
          <SwitchRow testId="notification-switch-new-order" label={D0("row.new-order")} note={D0("row.new-order.note-short")} on={!blocked} locked aria={aria(D0("row.new-order"), !blocked)} />
          <SwitchRow testId="notification-switch-reschedule" label={D0("row.reschedule")} note={D0("row.reschedule.note-short")} on={!blocked} locked aria={aria(D0("row.reschedule"), !blocked)} />
          {KEYS.map((k) => {
            const v = blocked ? false : cur[k];
            return (
              <SwitchRow key={k} testId={`notification-switch-${k}`} label={D0(`row.${k}`)} note={D0(k === "settlement" ? "row.settlement.note-short" : `row.${k}.note`)} on={v} locked={blocked || off}
                aria={aria(D0(`row.${k}`), v)} onChange={(c) => setOn({ ...cur, [k]: c })} />
            );
          })}
          <SetRow label={D0("row.notify-time")} value={D0("row.notify-time.value", { from: d.notifyFrom, to: d.notifyTo })} testId="notify-time-row" onClick={() => go("activity-settings")} />
        </ul>
      </Sec>
      <Band />
      <Sec title={D0("section.account")}>
        <ul className="s-list n-kv">
          <InfoRow tile="tile-person" title={D0("row.name")} end={<Text as="span" textStyle="t6Bold">{d.name}</Text>} />
          <InfoRow tile="tile-person" title={D0("row.phone")} end={<Text as="span" textStyle="t6Bold" className="num">{d.phone}</Text>} />
        </ul>
        <p className="n-eff"><Text textStyle="t5Regular" color="fg.neutralMuted">{D0("phone-change-note")}</Text></p>
        <ul className="s-list"><Row tile="tile-support" testId="contact-ops" title={D0("contact-ops")} aria={D0("contact-ops")} onClick={() => go("support")} /></ul>
      </Sec>
      <Band />
      <Sec title={D0("section.info")}>
        <ul className="s-list">
          <InfoRow tile="tile-settings" title={D0("row.version")} end={<Pill tone="positive">{D0("row.version.latest")}</Pill>} />
          {DOCS.map(([k, key]) => <Row key={k} tile="tile-doc" testId={`doc-row-${k}`} title={D0(`row.${key}`)} aria={D0(`row.${key}`)} onClick={() => openDoc(k)} />)}
        </ul>
      </Sec>
      <div className="n-withdraw">
        <ActionButton variant="ghost" size="medium" data-testid="withdraw-link" onClick={() => go("withdraw")}>{D0("withdraw-link")}</ActionButton>
      </div>
    </Shell>
  );
}
