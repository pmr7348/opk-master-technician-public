import type { ReactNode } from "react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { go, replace } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { LineBtn, PrimaryBtn, TextBtn } from "../../ui/btn";
import { CallCard, HeroLead, Note, PickRow, Status, StackDialog, TopLine } from "../../ui/b4";
import { Text } from "@seed-design/react";

type D = { current: string; latest: string; start: string; end: string; hours: string; effective: string };

/** 앱 사용 안내 — 앱을 더 쓸 수 없거나 확인이 필요할 때 (default 업데이트 · maintenance · session-expired · account-suspended · terms-update). 정본 시안 NewB Gate 를 그대로 옮김 */
export function AppGate({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const T = (k: string, v?: Record<string, string | number>) => t(`screens.app-gate.${view}.${k}`, v);
  const ov = useOverlays("app-gate", view);
  const kept = () => <Note icon="shield" plain>{T("kept-note")}</Note>;

  if (view === "terms-update") {
    const dlg = ov.active?.id === "terms-decline-dialog";
    return (
      <Shell top={<TopLine />}
        bar={<div className="b4-stack">
          <PrimaryBtn testId="agree-terms" onClick={() => go("home")}>{T("agree-terms")}</PrimaryBtn>
          <LineBtn kind="gray" className="cta-56" testId="view-terms" onClick={() => go("legal-doc")}>{T("view-terms")}</LineBtn>
          <TextBtn testId="terms-decline-button" onClick={() => ov.open("terms-decline-button")}>{T("decline-terms")}</TextBtn>
        </div>}>
        <HeroLead title={T("title")} desc={T("description")} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <ul className="s-list"><PickRow tile="tile-doc" title={T("term.terms")} onPick={() => go("legal-doc")} /><PickRow tile="tile-doc" title={T("term.privacy")} onPick={() => go("legal-doc")} /></ul>
          <p className="n-eff"><Text textStyle="t5Regular" color="fg.neutralMuted" className="num">{T("effective-note", { date: d.effective })}</Text></p>
        </section>
        {dlg && ov.active ? (
          <StackDialog testId={ov.active.open.waitFor} title={T("terms-decline-dialog.title")} desc={T("terms-decline-dialog.description")}
            main={{ label: T("terms-decline-dialog.confirm"), onClick: () => go("home") }}
            second={{ label: T("terms-decline-dialog.contact-ops"), onClick: () => go("support") }}
            links={[
              { label: T("terms-decline-dialog.logout"), onClick: () => replace("login", "default") },
              { label: T("terms-decline-dialog.withdraw"), onClick: () => go("withdraw") },
            ]} />
        ) : null}
      </Shell>
    );
  }

  const kinds: Record<string, () => { art: string; bar: ReactNode; body?: ReactNode; after?: ReactNode }> = {
    default: () => ({
      art: "state-update",
      bar: <PrimaryBtn testId="open-store" onClick={() => window.open("https://play.google.com/store/search?q=OPK%20Master", "_blank", "noopener")}>{T("open-store")}</PrimaryBtn>,
      body: <Text as="p" textStyle="t4Regular" color="fg.neutralMuted" className="num n-ver">{T("version-note", { current: d.current, latest: d.latest })}</Text>,
    }),
    maintenance: () => ({
      art: "state-maintenance",
      bar: <div className="b4-stack">
        <PrimaryBtn testId="check-again" onClick={() => replace("login", "default")}>{T("check-again")}</PrimaryBtn>
        <LineBtn kind="gray" className="cta-56" testId="continue-work" onClick={() => go("job-detail")}>{T("continue-work")}</LineBtn>
      </div>,
      after: kept(),
    }),
    "session-expired": () => ({ art: "state-session", bar: <PrimaryBtn testId="go-login" onClick={() => replace("login", "default")}>{T("go-login")}</PrimaryBtn>, after: kept() }),
    "account-suspended": () => ({ art: "state-suspended", bar: <PrimaryBtn testId="call-ops-button" onClick={() => ov.open("call-ops-button")}>{T("call-ops")}</PrimaryBtn> }),
  };
  const m = (kinds[view] ?? kinds.default)();
  return (
    <Shell top={<></>} bar={m.bar}>
      <Status art={m.art} alt={T("illustration.alt")} title={T("title")} desc={T("description", { start: d.start, end: d.end })}>{m.body}</Status>
      {m.after}
      {ov.active?.id === "call-ops-popover" ? (
        <CallCard testId={ov.active.open.waitFor} title={T("call-ops-popover.title")} desc={T("call-ops-popover.description", { hours: d.hours })}
          confirm={T("call-ops-popover.confirm")} close={T("call-ops-popover.close")} onClose={ov.close} onConfirm={ov.close} />
      ) : null}
    </Shell>
  );
}
