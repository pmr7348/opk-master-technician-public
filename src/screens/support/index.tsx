import { useState } from "react";
import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { goBack } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { LineBtn, PrimaryBtn, TextBtn } from "../../ui/btn";
import { Band } from "../../ui/parts";
import { Pill, Row, TopBar } from "../../ui/b3";
import { Dialog, HeroLead, Note, PickRow, PickSheet, Done } from "../../ui/b4";
import { PickField } from "../../ui/seed";
import { CallPop, ErrorScreen, Faq, OfflineBanner, Sec, SkelRows, Status, TextArea, useKept } from "../../ui/b6";

type Inq = { id: number; type: string; date: string; answered: boolean };
type Job = { work: string; area: string; date: string };
type D = { hours: string; inquiries: Inq[]; jobs: Job[]; maxBody: number; details: Record<number, { question: string; answer: string }> };
const TYPES = ["job", "settlement", "review", "app", "etc"];

/** 운영팀 문의 — 자주 묻는 질문 · 내 문의 내역 · 전화하기 · 문의 쓰기(유형 · 작업 시트 · 나가기 창) · 보냄 · 상세. 정본 시안 NewB Support 를 그대로 옮김 */
export function Support({ view, data, onView }: { view: string; data: ScreenResponse; onView?: (v: string) => void }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const T = (k: string, v?: Record<string, string | number>) => t(`screens.support.${view}.${k}`, v);
  const D0 = (k: string, v?: Record<string, string | number>) => t(`screens.support.default.${k}`, v);
  const F = (k: string, v?: Record<string, string | number>) => t(`screens.support.inquiry-form.${k}`, v);
  const ov = useOverlays("support", view);
  const [faq, setFaq] = useState(1);
  const [body, setBody] = useState("");
  const [type, setType] = useState("");
  const [job, setJob] = useState("");
  const [pop, setPop] = useState(false);
  const [picked, setPicked] = useKept("opk.inquiry", 2);
  const to = (v: string) => onView?.(v);
  const top = <TopBar title={D0("top-bar-title")} onBack={() => goBack("my-page")} />;
  const callOps = () => { if (!ov.open("call-ops-button")) setPop(true); };
  const popover = ov.active?.id === "call-ops-popover" || pop ? (
    <CallPop at="bottom" testId="call-ops-popover" title={D0("call-ops-popover.title")} desc={D0("call-ops-popover.description", { hours: d.hours })}
      confirm={D0("call-ops-popover.confirm")} close={D0("call-ops-popover.close")} onClose={() => { ov.close(); setPop(false); }} />
  ) : null;
  const call = <LineBtn kind="gray" className="cta-56" testId="call-ops-button" onClick={callOps}>{D0("call-ops")}</LineBtn>;

  if (view === "loading") return <Shell top={top} busy label={T("title")}><SkelRows label={T("title")} rows={4} /></Shell>;
  if (view === "error") return <ErrorScreen top={top} title={T("title")} desc={T("description")} retry={T("retry")} />;
  if (view === "offline") {
    return (
      <Shell top={top} banner={<OfflineBanner title={T("offline-banner")} />}
        bar={<PrimaryBtn testId="call-ops-button" onClick={callOps}>{T("call-ops")}</PrimaryBtn>}>
        <Status art="state-error" title={T("title")} desc={T("description")} />
        {popover}
      </Shell>
    );
  }
  if (view === "empty") {
    return (
      <Shell top={top}>
        <Status art="empty-inquiry" title={T("title")} desc={T("description")}>
          <PrimaryBtn className="s-empty-cta" testId="start-inquiry" onClick={() => to("inquiry-form")}>{T("start-inquiry")}</PrimaryBtn>
          {call}
        </Status>
        {popover}
      </Shell>
    );
  }
  if (view === "inquiry-form") {
    const ready = body.trim().length > 0 && type !== "";
    const a = ov.active?.id;
    const jobLabel = (j: Job) => F("inquiry-job-sheet.job-row", { work: j.work, area: j.area, date: j.date });
    return (
      <Shell top={<TopBar title={T("top-bar-title")} onBack={() => { if (!ov.open("back-button")) to("default"); }} />}
        bar={<PrimaryBtn disabled={!ready} testId="submit-inquiry" onClick={() => to("inquiry-submitted")}>{T("submit-inquiry")}</PrimaryBtn>}>
        <HeroLead title={T("title")} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <div className="i-pickgroup">
            <PickField label={T("type-field.label")} value={type ? F(`inquiry-type-sheet.option.${type}`) : undefined} placeholder={T("type-field.placeholder")} testId="inquiry-type-select" onClick={() => ov.open("inquiry-type-select")} />
            <PickField label={T("job-field.label")} value={job || undefined} placeholder={T("job-field.placeholder")} testId="inquiry-job-select" onClick={() => ov.open("inquiry-job-select")} />
          </div>
        </section>
        <section className="i-text b-in" style={{ ["--i" as string]: 2 }}>
          <TextArea label={T("body.label")} value={body} placeholder={T("body.placeholder")} testId="inquiry-body" onChange={(v) => { setBody(v); ov.setDirty(v.length > 0); }} />
          <p className="n-count"><Text textStyle="t4Regular" color="fg.neutralMuted" className="num">{T("body.count", { n: body.length, max: d.maxBody })}</Text></p>
        </section>
        <Note icon="camera">{T("photo-note")}</Note>
        {a === "inquiry-type-sheet" ? (
          <PickSheet testId="inquiry-type-sheet" onClose={ov.close} title={T("inquiry-type-sheet.title")} close={T("inquiry-type-sheet.close")}>
            {TYPES.map((k) => <PickRow key={k} testId={`inquiry-type-${k}`} title={T(`inquiry-type-sheet.option.${k}`)} onPick={() => { setType(k); ov.close(); }} />)}
          </PickSheet>
        ) : null}
        {a === "inquiry-job-sheet" ? (
          <PickSheet testId="inquiry-job-sheet" onClose={ov.close} title={T("inquiry-job-sheet.title")} close={T("inquiry-job-sheet.close")}>
            <PickRow testId="inquiry-job-none" title={T("inquiry-job-sheet.option.none")} onPick={() => { setJob(T("inquiry-job-sheet.option.none")); ov.close(); }} />
            {d.jobs.map((j) => <PickRow key={jobLabel(j)} title={jobLabel(j)} onPick={() => { setJob(jobLabel(j)); ov.close(); }} />)}
          </PickSheet>
        ) : null}
        {a === "leave-dialog" ? (
          <Dialog testId="leave-dialog" title={T("leave-dialog.title")} desc={T("leave-dialog.description")}
            left={{ label: T("leave-dialog.cancel"), testId: "leave-cancel-button", onClick: ov.close }}
            right={{ label: T("leave-dialog.confirm"), testId: "leave-confirm-button", onClick: () => { ov.close(); to("default"); } }} />
        ) : null}
      </Shell>
    );
  }
  if (view === "inquiry-submitted") {
    return (
      <Shell top={<></>}
        bar={<><PrimaryBtn testId="back-to-origin" onClick={() => goBack("my-page")}>{T("back-to-origin")}</PrimaryBtn><TextBtn testId="back-to-support" onClick={() => to("default")}>{T("back-to-support")}</TextBtn></>}>
        <Done art="done-inquiry" title={T("title")} desc={T("description")} />
      </Shell>
    );
  }
  if (view === "inquiry-detail") {
    const q = d.inquiries.find((x) => x.id === picked) ?? d.inquiries[0];
    const det = (q && d.details[q.id]) ?? d.details[2];
    const answered = !!det?.answer;
    return (
      <Shell top={<TopBar title={T("top-bar-title")} onBack={() => to("default")} />}
        bar={<PrimaryBtn testId="ask-followup" onClick={() => to("inquiry-form")}>{T("ask-followup")}</PrimaryBtn>}>
        <section className="n-qa b-in">
          <Text as="h2" textStyle="t7Bold">{T("question.heading")}</Text>
          <Text as="p" textStyle="t4Regular" color="fg.neutralMuted" className="num">{T("question.meta", { type: q ? F(`inquiry-type-sheet.option.${q.type}`) : "", date: q?.date ?? "" })}</Text>
          <Text as="p" textStyle="t5Regular">{det?.question}</Text>
        </section>
        <section className="n-qa is-answer b-in" style={{ ["--i" as string]: 1 }}>
          <span className="n-qa-head">
            <Text as="h2" textStyle="t7Bold">{T("answer.heading")}</Text>
            <Pill tone={answered ? "positive" : "neutral"}>{answered ? T("status.answered") : T("status.waiting")}</Pill>
          </span>
          <Text as="p" textStyle="t5Regular">{answered ? det?.answer : T("answer.waiting-note")}</Text>
        </section>
      </Shell>
    );
  }
  return (
    <Shell top={top} bar={<><PrimaryBtn testId="start-inquiry" onClick={() => to("inquiry-form")}>{D0("start-inquiry")}</PrimaryBtn>{call}</>}>
      <HeroLead title={D0("title")} desc={D0("description")} />
      <Sec title={D0("faq.heading")}>
        <ul className="n-faq">
          {[1, 2, 3].map((n) => <Faq key={n} testId={`faq-item-${n}`} open={faq === n} onToggle={() => setFaq(faq === n ? 0 : n)} question={D0(`faq.${n}.question`)} answer={D0(`faq.${n}.answer`)} />)}
        </ul>
      </Sec>
      <Band />
      <Sec title={D0("inquiries.heading")}>
        <ul className="s-list">
          {d.inquiries.map((q) => {
            const type = F(`inquiry-type-sheet.option.${q.type}`);
            const status = D0(`inquiry-row.status.${q.answered ? "answered" : "waiting"}`);
            return (
              <Row key={q.id} tile="tile-support" testId={`inquiry-row-${q.id}`} title={type} meta={q.date}
                end={<Pill tone={q.answered ? "positive" : "neutral"}>{status}</Pill>}
                aria={D0("inquiry-row.aria", { type, status, date: q.date })} onClick={() => { setPicked(q.id); to("inquiry-detail"); }} />
            );
          })}
        </ul>
      </Sec>
      {popover}
    </Shell>
  );
}
