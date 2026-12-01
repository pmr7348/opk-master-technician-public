import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { go, goBack, replace } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { LineBtn, PrimaryBtn } from "../../ui/btn";
import { ToastPill } from "../../components/custom/ToastPill";
import { TopBar } from "../../ui/b3";
import { Dialog, Done, HeroLead, InfoRow, PickRow, PickSheet } from "../../ui/b4";
import { ErrorScreen, OfflineBanner, SkelRows, Status } from "../../ui/b6";

type D = { jobs: number; payments: number; date: string; company: string; years: number };
const REASONS = ["few-orders", "hard-to-use", "settlement", "stop-work", "other"];

/** 회원 탈퇴 — 확인할 것 3줄 → 사유 시트 → 확인 창(되돌릴 수 없어요) → 완료. 막힘(작업 · 정산) · 소속 기업 안내. 탈퇴는 약하게 — 그만두기가 주 버튼 (DR-64). 정본 시안 NewB Withdraw 를 그대로 옮김 */
export function Withdraw({ view, data, onView }: { view: string; data: ScreenResponse; onView?: (v: string) => void }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const T = (k: string, v?: Record<string, string | number>) => t(`screens.withdraw.${view}.${k}`, v);
  const D0 = (k: string, v?: Record<string, string | number>) => t(`screens.withdraw.default.${k}`, v);
  const ov = useOverlays("withdraw", view);
  const top = <TopBar title={D0("top-bar-title")} onBack={() => goBack("app-settings")} />;
  const a = ov.active?.id;

  if (view === "loading") return <Shell top={top} busy label={T("title")}><SkelRows label={T("title")} rows={3} /></Shell>;
  if (view === "error") return <ErrorScreen top={top} title={T("title")} desc={T("description")} retry={T("retry")} />;
  if (view === "offline") {
    return (
      <Shell top={top} banner={<OfflineBanner title={T("offline-banner")} />}>
        <Status art="state-error" title={T("title")} desc={T("description")} />
      </Shell>
    );
  }
  if (view === "done") {
    return (
      <Shell top={<></>} bar={<PrimaryBtn testId="go-login" onClick={() => replace("login", "default")}>{T("go-login")}</PrimaryBtn>}>
        <Done art="done-withdraw" title={T("title")} desc={T("description", { years: d.years })} />
      </Shell>
    );
  }
  if (view === "blocked") {
    return (
      <Shell top={top} bar={<PrimaryBtn testId="open-job-list" onClick={() => go("job-list")}>{T("open-job-list")}</PrimaryBtn>}>
        <Status art="state-locked" title={T("title")} desc={T("description", { jobs: d.jobs, payments: d.payments })} />
      </Shell>
    );
  }
  if (view === "blocked-settlement") {
    return (
      <Shell top={top} bar={<PrimaryBtn testId="open-settlement" onClick={() => go("settlement")}>{T("open-settlement")}</PrimaryBtn>}>
        <Status art="state-locked" title={T("title")} desc={T("description", { payments: d.payments, date: d.date })} />
      </Shell>
    );
  }
  if (view === "company") {
    return (
      <Shell top={top} bar={<PrimaryBtn testId="notify-manager-button" onClick={() => ov.open("notify-manager-button")}>{T("notify-manager")}</PrimaryBtn>}
        overlay={a === "notify-manager-toast" ? <ToastPill message={T("notify-manager-toast")} testId="notify-manager-toast" /> : undefined}>
        <Status art="state-company" title={T("title")} desc={T("description", { company: d.company })} />
      </Shell>
    );
  }
  return (
    <Shell top={top} bar={<>
      <PrimaryBtn testId="withdraw-cancel" onClick={() => goBack("app-settings")}>{T("keep-using")}</PrimaryBtn>
      <LineBtn kind="gray" className="b-secondary" testId="withdraw-button" onClick={() => ov.open("withdraw-button")}>{T("request-withdraw")}</LineBtn>
    </>}>
      <HeroLead title={T("title")} desc={T("description")} />
      <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
        <ul className="s-list">
          <InfoRow tile="tile-clock" title={T("notice.record", { years: d.years })} />
          <InfoRow tile="tile-money" title={T("notice.settlement")} />
          <InfoRow tile="tile-shield" title={T("notice.rejoin")} />
        </ul>
      </section>
      {/* 되돌릴 수 없는 행동 — 그만두기가 주 버튼, 탈퇴하기는 약한 회색 선 보조 버튼. 둘 다 하단 고정(DR-64 ① · 일부러 약하게) */}
      {a === "withdraw-reason-sheet" ? (
        <PickSheet testId="withdraw-reason-sheet" onClose={ov.close} title={T("withdraw-reason-sheet.title")} desc={T("withdraw-reason-sheet.description")} close={T("withdraw-reason-sheet.close")}>
          {REASONS.map((k) => <PickRow key={k} testId={`withdraw-reason-${k}`} title={T(`withdraw-reason-sheet.option.${k}`)} onPick={() => ov.open("withdraw-reason-other")} />)}
        </PickSheet>
      ) : null}
      {a === "withdraw-confirm-dialog" ? (
        <Dialog closeOn="right" testId="withdraw-confirm-dialog" title={T("withdraw-confirm-dialog.title")} desc={T("withdraw-confirm-dialog.description")}
          left={{ label: T("withdraw-confirm-dialog.confirm"), testId: "withdraw-confirm-button", onClick: () => { ov.close(); onView?.("done"); } }}
          right={{ label: T("withdraw-confirm-dialog.cancel"), testId: "withdraw-keep-button", onClick: ov.close }} />
      ) : null}
    </Shell>
  );
}
