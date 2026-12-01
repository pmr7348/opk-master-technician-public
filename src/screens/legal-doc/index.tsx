import { useState } from "react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { goBack } from "../../lib/nav";
import { Shell } from "../../ui/Shell";
import { LineBtn, PrimaryBtn } from "../../ui/btn";
import { ToastPill } from "../../components/custom/ToastPill";
import { Pill, TopBar } from "../../ui/b3";
import { ErrorScreen, OfflineBanner, SkelDoc, Status } from "../../ui/b6";
import { Text } from "@seed-design/react";

type D = { doc: string; effective: string };
/** 앱 설정 · 가입 · 로그인에서 연 문서 종류를 이어 받는 자리 */
export const LEGAL_KEY = "opk.legalDoc";

/** 약관 · 개인정보 처리방침 보기 — 조문 글 + 닫기 하나 (default · loading · error · offline). 정본 시안 NewB Legal 을 그대로 옮김 */
export function LegalDoc({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const T = (k: string, v?: Record<string, string | number>) => t(`screens.legal-doc.${view}.${k}`, v);
  const D0 = (k: string, v?: Record<string, string | number>) => t(`screens.legal-doc.default.${k}`, v);
  let kind = d.doc ?? "terms";
  try { kind = sessionStorage.getItem(LEGAL_KEY) ?? kind; } catch { /* 보관함을 못 읽어도 기본 문서 */ }
  const [toast, setToast] = useState(false);
  const top = <TopBar title={D0("top-bar-title", { "doc-title": D0(`doc.${kind}`) })} onBack={() => goBack("login")} />;
  const close = <PrimaryBtn testId="close-doc" onClick={() => goBack("login")}>{D0("close-doc")}</PrimaryBtn>;

  if (view === "loading") return <Shell top={top} busy label={T("title")}><SkelDoc label={T("title")} /></Shell>;
  if (view === "error") return <ErrorScreen top={top} title={T("title")} desc={T("description")} retry={T("retry")} />;
  if (view === "offline") {
    return (
      <Shell top={top} banner={<OfflineBanner title={T("offline-banner")} />} bar={close}>
        <Status art="state-doc-offline" title={T("title")} desc={T("description")} />
      </Shell>
    );
  }
  return (
    <Shell top={top} bar={close}>
      <section className="n-doc b-in">
        <Pill tone="neutral">{D0("effective-date", { date: d.effective })}</Pill>
        <div className="n-doc-sec">
          <Text as="h2" textStyle="t7Bold">{D0("placeholder.title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutral">{D0("placeholder.description")}</Text>
        </div>
        <LineBtn kind="gray" className="b-secondary" testId="open-full-doc" onClick={() => { setToast(true); window.setTimeout(() => setToast(false), 3000); }}>{D0("placeholder.open-full")}</LineBtn>
      </section>
      {toast ? <ToastPill message={D0("placeholder.open-toast")} testId="open-doc-toast" /> : null}
    </Shell>
  );
}
