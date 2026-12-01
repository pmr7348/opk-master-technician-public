import { useEffect, useState } from "react";
import { showToast } from "../../lib/toast";
import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { go, goBack } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { OfflineBanner } from "../../ui/StatusScreen";
import { PrimaryBtn } from "../../ui/btn";
import { g, type Slot } from "../../ui/parts";
import { OverlayHost } from "../../ui/OverlayHost";
import { Stepper } from "../../components/custom/Stepper";
import { Empty, ErrorView, Pill, Row, SkelList, TopBar, splitMeta } from "../../ui/b3";
import { Done, HeroLead, PickRow, PickSheet } from "../../ui/b4";
import { TextAreaInput } from "../../ui/seed";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { Band, FieldBtn, keysOf } from "../../ui/b5";

type D = {
  issues: { id: string; kind: "as" | "dispute"; tile: string; work: string; area: string; date: string; status: "need" | "watch" | "done" }[];
  as: { amount: string; warrantyDate: string; region: string; installed: string; door: string; company: string };
  asWarranty: { amount: string; warrantyDate: string; region: string; installed: string; door: string; company: string };
  slots: Slot[]; stepDates: string[]; types: { id: string }[];
};

const STATUS: Record<string, { tone: "warning" | "neutral" | "positive"; warn?: boolean }> = { need: { tone: "warning", warn: true }, watch: { tone: "neutral" }, done: { tone: "positive" } };
const CAPTURE = () => !!(window as unknown as { __HARNESS_CAPTURE__?: boolean }).__HARNESS_CAPTURE__;
const FLAG = "opk.issue.accepting";
const PICKED = "opk.issue.slot";
const KIND = "opk.issue.kind";
/** 수락한 점검 요청 종류 → 그 작업의 원장 id(작업 상세가 ?pick= 으로 같은 작업을 연다) */
const KIND_JOB: Record<string, string> = { "as-detail": "as13", "as-detail-warranty": "as13w", "company-as-detail": "as13c" };

/** A/S · 문제 접수 — 접수 목록 · 점검 요청 상세(유상 · 보증 · 기업 소속) · 수락 · 처리 단계 · 의견 쓰기. 정본 시안 IssueReportB 를 그대로 옮김 */
export function IssueReport({ view, data, onView }: { view: string; data: ScreenResponse; onView: (v: string | null) => void }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const { T, def } = keysOf("issue-report", view);
  const ov = useOverlays("issue-report", view);
  const [picked, setPicked] = useState<string | null>(null);
  const [type, setType] = useState(d.types?.[0]?.id ?? "");
  const [text, setText] = useState("");
  const toList = () => onView("default");
  const listTop = <TopBar title={t(`${def}.top-bar-title`)} onBack={goBack} />;
  const formTop = (onBack: () => void) => <TopBar title={t("screens.issue-report.opinion-form.top-bar-title")} onBack={onBack} />;

  /* 수락 중 → 수락 완료 (앱 안에서 시트로 수락한 경우만 이어 감 · 주소로 바로 열면 머문다) */
  useEffect(() => {
    if (view !== "as-accepting" || CAPTURE() || !sessionStorage.getItem(FLAG)) return;
    const id = setTimeout(() => { sessionStorage.removeItem(FLAG); onView("as-accepted"); }, 1400);
    return () => clearTimeout(id);
  }, [view, onView]);

  if (view === "loading") return <Shell top={listTop} busy label={T("title")}><SkelList title={T("title")} rows={4} /></Shell>;
  if (view === "error") return <Shell top={listTop}><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;
  if (view === "empty") {
    return (
      <Shell top={listTop}>
        <Empty art="empty-inquiry" title={T("title")} desc={T("description")}
          cta={<PrimaryBtn className="s-empty-cta" testId="start-report" onClick={() => onView("opinion-form")}>{T("start-report")}</PrimaryBtn>} />
      </Shell>
    );
  }

  /* ───── 점검 요청 상세 계열 (+ 수락 중: 요청 내용은 그대로, 하단 주 버튼만 비활성 · DR-63 · rv-114) ───── */
  if (view === "as-detail" || view === "as-detail-warranty" || view === "company-as-detail" || view === "as-accepting") {
    const accepting = view === "as-accepting";
    const dv = accepting ? (sessionStorage.getItem(KIND) ?? "as-detail") : view;
    const Td = (k: string, v?: Record<string, string | number>) => t(`screens.issue-report.${dv}.${k}`, v);
    const warranty = dv === "as-detail-warranty";
    const co = dv === "company-as-detail";
    const A = warranty ? d.asWarranty : d.as;
    const act = co ? "accept-as-on-behalf-and-pick-slot" : "accept-as-and-pick-slot";
    return (
      <Shell top={listTop} busy={accepting || undefined} label={accepting ? T("title") : undefined}
        bar={accepting
          ? <PrimaryBtn disabled testId="accepting-button">{T("title")}</PrimaryBtn>
          : <PrimaryBtn testId="as-accept-button" onClick={() => ov.open("as-accept-button")}>{Td(act)}</PrimaryBtn>}
        overlay={accepting ? undefined : <OverlayHost screen="issue-report" view={view} ov={ov} slots={d.slots} picked={picked} onPick={setPicked}
          onConfirm={() => { sessionStorage.setItem(FLAG, "1"); sessionStorage.setItem(KIND, view); sessionStorage.setItem(PICKED, d.slots.find((x) => x.id === picked)?.day ?? ""); onView("as-accepting"); }} />}>
        <span className="b5-mark" aria-hidden="true" />
        <HeroLead badge={warranty ? Td("state-badge") : co ? Td("state-note", { company: A.company }) : Td("state-badge")} title={Td("title")} desc={Td("description")} />
        <div className="i-pay b-in" style={{ ["--i" as string]: 1 }}>
          <img src={g(warranty ? "tile-shield" : co ? "tile-company" : "tile-money")} alt={""} />
          <Text as="p" textStyle="t6Bold">{Td("payout-label", { amount: A.amount, company: A.company })}</Text>
        </div>
        <div className="s-gap" />
        <section className="s-sec b-in" style={{ ["--i" as string]: 2 }}>
          <Text as="h2" textStyle="t7Bold" className="s-sec-h">{Td("band")}</Text>
          <dl className="s-info" aria-label={Td("info.label")}>
            <div><dt>{Td("info.region")}</dt><dd>{A.region}</dd></div>
            <div><dt>{Td("info.installed")}</dt><dd className="num">{A.installed}</dd></div>
            <div><dt>{Td("info.door")}</dt><dd>{A.door}</dd></div>
            <div><dt>{Td("info.warranty")}</dt><dd className="num">{A.warrantyDate}</dd></div>
          </dl>
        </section>
      </Shell>
    );
  }

  if (view === "as-accepted") {
    const date = sessionStorage.getItem(PICKED) || d.slots[0]?.day || "";
    const names = ["request", "confirmed", "visit", "done"].map((k, i) => ({ name: T(`step.${k}`), date: d.stepDates[i] }));
    return (
      <Shell top={listTop} bar={<PrimaryBtn testId="open-job-detail" onClick={() => go("job-detail", "as-scheduled", KIND_JOB[sessionStorage.getItem(KIND) ?? ""])}>{T("open-job-detail")}</PrimaryBtn>}>
        <Done art="done-accept" title={T("title", { date })} desc={T("description")} />
        <div className="s-gap" />
        <section className="s-sec">
          <Text as="h2" textStyle="t7Bold" className="s-sec-h">{T("stepper-heading")}</Text>
          <Stepper label={T("stepper-aria")} current={2} steps={names} />
        </section>
      </Shell>
    );
  }

  if (view === "as-fail-taken") {
    return (
      <Shell top={listTop} bar={<PrimaryBtn testId="back-to-list" onClick={() => go("issue-report")}>{T("back-to-list")}</PrimaryBtn>}>
        <Empty art="state-expired" title={T("title")} desc={T("description")} />
      </Shell>
    );
  }

  /* ───── 의견 쓰기 ───── */
  if (view === "opinion-form") {
    const back = () => { if (!ov.open("back-button")) toList(); };
    const typeName = (id: string) => T(`issue-type-sheet.option.${id}`);
    const typeTitle = typeName(type);
    return (
      <Shell top={formTop(back)}
        bar={<PrimaryBtn disabled={!text.trim()} testId="submit-opinion" onClick={() => onView("opinion-submitted")}>{T("submit-opinion")}</PrimaryBtn>}
        overlay={
          <>
            <OverlayHost screen="issue-report" view={view} ov={ov} onConfirm={toList} skip={["issue-type-sheet"]} />
            {ov.active?.id === "issue-type-sheet" ? (
              <PickSheet onClose={ov.close} testId="issue-type-sheet" title={T("issue-type-sheet.title")} close={T("issue-type-sheet.close")}>
                {d.types.map((x) => <PickRow key={x.id} title={typeName(x.id)} testId={`type-${x.id}`} onPick={() => { setType(x.id); ov.setDirty(true); ov.close(); }} />)}
              </PickSheet>
            ) : null}
          </>
        }>
        <HeroLead title={T("title")} desc={T("description")} />
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          <FieldBtn label={T("field.type")} value={typeTitle} testId="issue-type-select" aria={`${T("field.type")} ${typeTitle}`} onClick={() => ov.open("issue-type-select")} />
          <TextAreaInput label={T("field.body")} value={text} placeholder={T("field.placeholder")} testId="opinion-input"
            onChange={(v) => { setText(v); ov.setDirty(true); }} />
        </section>
        <section className="i-text">
          <Text as="span" textStyle="t5Medium" color="fg.neutralMuted">{T("photo.label")}</Text>
          <div className="i-photos" style={{ padding: 0 }}>
            <button type="button" className="i-photo-add press" aria-label={T("photo.add-aria")} data-testid="photo-add" onClick={() => showToast("photo-added")}><OpkIcon name="camera" size={24} /><Text as="span" textStyle="t4Regular">{T("photo.add")}</Text></button>
          </div>
        </section>
      </Shell>
    );
  }

  if (view === "opinion-submitted") {
    return (
      <Shell top={formTop(toList)} bar={<PrimaryBtn testId="back-to-list" onClick={toList}>{T("back-to-list")}</PrimaryBtn>}>
        <Done art="done-quote" title={T("title")} desc={T("description")} />
      </Shell>
    );
  }

  /* ───── 접수 목록 (default · offline) ───── */
  const offline = view === "offline";
  return (
    <Shell top={listTop}
      banner={offline ? <OfflineBanner title={T("offline-banner")} desc={T("description")} testId="offline-banner" /> : undefined}
     >
      <span className="b5-mark" aria-hidden="true" />
      <section className="s-sec b-in">
        <Band>{T("band")}</Band>
        <ul className="s-list">
          {d.issues.map((i, n) => {
            const badge = t(`${def}.issue-badge.${i.kind}`);
            const v = { work: i.work, area: i.area, date: i.date, badge };
            return (
              <Row key={i.id} tile={i.tile} testId={n === 0 ? "open-issue" : "issue-row"} title={T("issue-row.title", v)}
                meta={[badge, ...splitMeta(T("issue-row.meta", v))]} aria={T("issue-row.aria", v)}
                sub={<span className="s-sub-line"><Pill tone={STATUS[i.status].tone} warn={STATUS[i.status].warn}>{T(`status.${i.status}`)}</Pill></span>}
                onClick={() => (offline ? undefined : onView(i.kind === "as" ? "as-detail" : "opinion-form"))} />
            );
          })}
        </ul>
      </section>
      <p className="s-holdnote k-wrap"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("hold-note")}</Text></p>
    </Shell>
  );
}
