import { useState } from "react";
import { Text } from "@seed-design/react";
import { go } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { PrimaryBtn } from "../../ui/btn";
import { StatusPill } from "../../components/custom/StatusPill";
import { SectionBand } from "../../ui/parts";
import { Problem } from "../../ui/StatusScreen";
import { HeroLead, InfoRow, InputBox, PickRow, PickSheet, StepTop, TopLine, UploadCard } from "../../ui/b4";
import { STEP, TOTAL, digits, fmtBiz, flow, mk, type P } from "./shared";

/** 서류 올리기 시트 — 카메라 · 사진첩 · 파일 (줄을 누르면 바로 올림) */
function SourceSheet({ view, testId, onClose, onPick }: { view: string; testId: string; onClose: () => void; onPick: () => void }) {
  const { T } = mk(view);
  return (
    <PickSheet testId={testId} onClose={onClose} title={T("upload-source-sheet.title")} close={T("upload-source-sheet.close")}>
      <PickRow tile="tile-photo" title={T("upload-source-sheet.camera")} onPick={onPick} />
      <PickRow tile="tile-album" title={T("upload-source-sheet.gallery")} onPick={onPick} />
      <PickRow tile="tile-doc" title={T("upload-source-sheet.file")} onPick={onPick} />
    </PickSheet>
  );
}

export const prevView: Record<string, string> = { business: "default", training: "business", account: "training", "company-member": "business", region: "account", confirm: "region" };

/** 서류 올리기 단계 — business · verify-failed · training · needs-fix */
export function DocStep({ view, d, to }: P) {
  const { T, S } = mk(view);
  const D = (k: string) => S("default", k);
  const ov = useOverlays("signup-review", view);
  const [up, setUp] = useState(false);
  const [num, setNum] = useState("");
  const isBiz = view === "business" || view === "verify-failed";
  const failed = view === "verify-failed";
  const fix = view === "needs-fix";
  const trigger = failed ? "reupload-doc-button" : fix ? "resubmit-upload-button" : isBiz ? "upload-business-doc-button" : "upload-training-doc-button";
  const onPick = () => {
    ov.close();
    if (failed) { flow.fail = false; flow.viaApp = true; to("verifying"); } else if (fix) to("reviewing"); else setUp(true);
  };
  const ready = isBiz ? up && digits(num).length >= 10 : up;
  const next = () => {
    if (isBiz) { flow.fail = digits(num) === d.failNumber; flow.company = fmtBiz(digits(num)) === d.number; flow.viaApp = true; to("verifying"); } else to(flow.company ? "region" : "account");
  };
  const top = fix
    ? <TopLine title={D("top-bar-title")} onBack={() => go("home")} />
    : <StepTop title={D("top-bar-title")} progress={S("default", "step-progress", { total: TOTAL, n: STEP[view] })} n={STEP[view]} total={TOTAL} onBack={() => to(view === "training" && flow.company ? "company-member" : prevView[view] ?? "default")} />;
  const bar = failed || fix
    ? <PrimaryBtn testId={trigger} onClick={() => ov.open(trigger)}>{failed ? T("reupload-doc") : T("resubmit")}</PrimaryBtn>
    : <PrimaryBtn disabled={!ready} testId="next-step" onClick={next}>{T("next-step")}</PrimaryBtn>;
  const biz = (k: string) => S("business", k);
  const badge = (k: string, warn: boolean) => <StatusPill tone={warn ? "warning" : "positive"} warn={warn}>{T(k)}</StatusPill>;
  return (
    <Shell top={top} bar={bar} barMeta={failed || fix || ready ? undefined : T("disabled-next")}>
      <HeroLead title={T("title")} desc={failed || fix ? undefined : T("description")} />
      {failed || fix ? <Problem tone="warning">{T("problem-banner")}</Problem> : null}
      {fix ? (
        <div className="n-qa n-reject n-fix-pad b-in">
          <Text as="p" textStyle="t5Medium" color="fg.neutralMuted">{T("reason-label")}</Text>
          <Text as="p" textStyle="t6Bold">{T("reason", { reason: d.fixReason })}</Text>
        </div>
      ) : null}
      {failed ? (
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <ul className="s-list"><InfoRow tile="tile-business" title={D("step.business")} meta={T("reason.unreadable")} end={badge("state.fix", true)} /></ul>
        </section>
      ) : null}
      {fix ? (
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <SectionBand>{T("submitted-docs")}</SectionBand>
          <ul className="s-list">
            <InfoRow tile="tile-business" title={D("step.business")} end={badge("state.checked", false)} />
            <InfoRow tile="tile-certificate" title={D("step.training")} end={badge("state.fix", true)} />
            <InfoRow tile="tile-account" title={D("step.account")} end={badge("state.checked", false)} />
          </ul>
        </section>
      ) : (
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          <UploadCard tile={isBiz ? "tile-business" : "tile-certificate"} label={isBiz ? biz("upload-trigger") : T("upload-trigger")} done={up} doneMeta={isBiz ? d.businessFile : d.trainingFile} testId={trigger} onClick={() => ov.open(trigger)} />
          {isBiz ? (
            <>
              <InputBox label={biz("field.number")} value={fmtBiz(digits(num))} onChange={setNum} placeholder={biz("field.number-placeholder")} inputMode="numeric" testId="business-number" />
              <InputBox mode="readonly" label={biz("field.name")} value={up ? d.company : ""} placeholder={biz("field.name-placeholder")} />
            </>
          ) : null}
        </section>
      )}
      {ov.active?.id === "upload-source-sheet" ? <SourceSheet view={view} testId={ov.active.open.waitFor} onClose={ov.close} onPick={onPick} /> : null}
    </Shell>
  );
}
