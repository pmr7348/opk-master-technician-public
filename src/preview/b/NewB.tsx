// 시안용 임시 문구 — 4차 묶음 새 화면 10개 (onboarding · permission-guide · legal-doc · app-gate · notices · support · chat · record-view · app-settings · withdraw)
// 문구는 content.json 키(ct.ts)만 읽고 없는 키는 fallback + 보고. 목록 아이콘 · 상태 그림은 public/assets/2d-v2 (원형 틴트 그릇) · 모션은 2D(CSS)만.
// 근거 ref: toss 046(완료·상태) · toss 045(시트) · baeminconnect 025(목록 줄) · baeminconnect 024(설정 메뉴) · daangn 004(입력) · kmong 038(카드)
// 패턴 id: ux-19 · cmp-15 · ux-03 · cmp-03 · vis-08 · ux-25 · ux-26 · cmp-13 · cmp-21 · ux-12 · ux-14
import { useState, type ReactNode } from "react";
import { ActionButton, SwitchControl, SwitchHiddenInput, SwitchRoot, SwitchThumb, Text } from "@seed-design/react";
import { IconBack, IconCheck, IconChevronDown, IconClose } from "../shared/icons";
import { Pill, Row, TopBar, g, stateParam } from "./parts";
import { Bar, ChipRow, Confirm, ErrorView, OfflineBanner, Problem, SetRow, Shell, SkelList, SkelLead } from "./kit";
import { Done, InfoRow, InputBox, Lead, PickRow, PickSheet, Status, useOv } from "./s3kit";
import { LineBtn } from "./btn";
import { ct, cm } from "./ct";
import p1 from "../shared/assets/photo-pair1-before.jpg";
import p2 from "../shared/assets/photo-pair2-before.jpg";
import a1 from "../shared/assets/photo-pair1-after.jpg";
import "./new.css";

const go = (screen: string, state?: string) => `?screen=${screen}${state ? `&state=${state}` : ""}`;
const primary = (label: string, opts?: { disabled?: boolean; onClick?: () => void }) => (
  <ActionButton className={`cta-56 b-cta${opts?.disabled ? " b-disabled" : ""}`} variant="brandSolid" size="large" disabled={opts?.disabled} onClick={opts?.onClick}>{label}</ActionButton>
);
const ghost = (label: string, onClick?: () => void) => <ActionButton className="b-text-btn" variant="ghost" size="medium" onClick={onClick}>{label}</ActionButton>;
const bar = (main: ReactNode, extra?: ReactNode, note?: string) => (
  <Bar note={note ? <Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{note}</Text> : undefined}>{main}{extra}</Bar>
);
const Sec = ({ title, count, children }: { title?: string; count?: string; children: ReactNode }) => (
  <section className="s-sec b-in">
    {title ? <div className="s-band"><Text as="h2" textStyle="t7Bold">{title}</Text>{count ? <Text as="span" className="num" textStyle="t5Medium" color="fg.neutralMuted">{count}</Text> : null}</div> : null}
    {children}
  </section>
);
const Note = ({ tile, children }: { tile: string; children: ReactNode }) => (
  <p className="n-note b-in"><img src={g(tile)} alt="" /><Text textStyle="t5Regular" color="fg.neutral">{children}</Text></p>
);
/** 중앙 단일 상태 화면(공통 로딩 · 오류 · 오프라인) */
function Common({ screen, st, top, offlineBody }: { screen: string; st: string; top: ReactNode; offlineBody?: ReactNode }) {
  const t = ct(screen, st);
  if (st === "loading") return <Shell top={top} busy label={t("title")}><SkelLead lines={2} /><SkelList title={t("title")} rows={4} /></Shell>;
  if (st === "error") return <Shell top={top}><ErrorView title={t("title")} desc={t("description")} retry={t("retry", cm("button.retry", undefined, "다시 시도"))} /></Shell>;
  return <Shell top={top} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />} bar={offlineBody ? undefined : undefined}>{offlineBody}</Shell>;
}

/* ───────────────── onboarding ───────────────── */
function Onboarding() {
  const [st, setSt] = useState(stateParam("default"));
  const idx = st === "step-2" ? 1 : st === "step-3" ? 2 : 0;
  const t = ct("onboarding", st);
  const arts = ["onboarding-order", "onboarding-field", "onboarding-pay"];
  const next = () => setSt(idx === 0 ? "step-2" : "step-3");
  return (
    <div className="b-screen n-onb">
      <header className="s-top n-onb-top"><span className="s-top-right"><ActionButton className="b-text-btn n-skip" variant="ghost" size="medium">{t("skip")}</ActionButton></span></header>
      <main className="b-scroll n-onb-main">
        <div key={idx} className="n-onb-art"><img src={g(arts[idx])} alt={t("illustration.alt")} /></div>
        <div key={`t${idx}`} className="n-onb-text n-slide">
          <Text as="h1" textStyle="t10Bold" className="b-lead-h">{t("title")}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{t("description")}</Text>
        </div>
        <div className="n-dots" role="img" aria-label={t("page-indicator.aria")}>{[0, 1, 2].map((i) => <i key={i} className={i === idx ? "on" : ""} />)}</div>
      </main>
      {bar(primary(idx === 2 ? t("go-login") : t("next-onboarding"), { onClick: idx === 2 ? undefined : next }))}
    </div>
  );
}

/* ───────────────── permission-guide ───────────────── */
function Permission() {
  const st = stateParam("default");
  const t = ct("permission-guide", st);
  const [ov, setOv] = useOv();
  const denied = st === "denied";
  const items: [string, string, boolean][] = [["tile-bell", "notification", false], ["tile-photo", "camera", false], ["tile-place", "location", true]];
  if (st !== "default" && st !== "denied") return <Common screen="permission-guide" st={st} top={<TopBar back title="" />} />;
  return (
    <Shell top={<TopBar />} bar={bar(primary(denied ? t("open-device-settings") : t("allow-permissions")), ghost(t("skip-permission"), () => setOv("skip-warning-dialog")))}>
      <Lead title={t("title")} desc={t("description")} />
      <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
        <ul className="s-list">
          {items.map(([tile, k, on]) => (
            <InfoRow key={k} tile={tile} title={t(`item.${k}.title`)} meta={t(`item.${k}.description`)}
              end={denied ? (on ? <Pill tone="positive">{t("item.state.on")}</Pill> : <Pill tone="warning" warn>{t("item.state.off")}</Pill>) : undefined} />
          ))}
        </ul>
      </section>
      {ov === "skip-warning-dialog" ? <div onClick={() => setOv(null)}><Confirm title={t("skip-warning-dialog.title")} desc={t("skip-warning-dialog.description")} yes={t("skip-warning-dialog.cancel")} no={t("skip-warning-dialog.confirm")} /></div> : null}
    </Shell>
  );
}

/* ───────────────── legal-doc ───────────────── */
function Legal() {
  const st = stateParam("default");
  const t = ct("legal-doc", st);
  const D = ct("legal-doc", "default");
  const top = <TopBar back title={D("doc.terms")} />;
  if (st === "loading" || st === "error") return <Common screen="legal-doc" st={st} top={top} />;
  if (st === "offline") {
    return (
      <Shell top={top} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />} bar={bar(primary(t("close-doc")))}>
        <Status art="state-doc" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  return (
    <Shell top={top} bar={bar(primary(D("close-doc")))}>
      <section className="n-doc b-in">
        <Pill tone="neutral">{D("effective-date", "", { date: "2026년 11월 1일" })}</Pill>
        {[1, 2, 3].map((n) => (
          <div key={n} className="n-doc-sec">
            <Text as="h2" textStyle="t7Bold">{D(`section.${n}.title`)}</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutral">{D(`paragraph.${n}`)}</Text>
          </div>
        ))}
      </section>
    </Shell>
  );
}

/* ───────────────── app-gate ───────────────── */
function StackDlg({ title, desc, main, rows, close }: { title: string; desc: string; main: string; rows: string[]; close?: string }) {
  return (
    <div className="k-dlg-wrap" role="presentation">
      <div className="k-dlg" role="alertdialog" aria-label={title}>
        <Text as="p" textStyle="t8Bold" className="k-dlg-h">{title}</Text>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text>
        <div className="n-stack">
          {primary(main)}
          <LineBtn kind="gray" className="cta-56">{rows[0]}</LineBtn>
          <div className="n-links">
            <ActionButton className="b-text-btn" variant="ghost" size="medium">{rows[2]}</ActionButton>
            <ActionButton className="b-text-btn n-weak" variant="ghost" size="small">{rows[1]}</ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
}
function CallPop({ title, desc, confirm, close, onClose, className = "" }: { title: string; desc: string; confirm: string; close: string; onClose: () => void; className?: string }) {
  return (
    <>
      <button type="button" className="k-pop-scrim n-scrim" aria-label={close} onClick={onClose} />
      <div className={`n-call ${className}`} role="dialog" aria-label={title}>
        <Text as="p" textStyle="t7Bold">{title}</Text>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text>
        <div className="n-call-btns">{ghost(close, onClose)}<ActionButton className="n-call-go" variant="brandSolid" size="medium">{confirm}</ActionButton></div>
      </div>
    </>
  );
}
function Gate() {
  const st = stateParam("default");
  const t = ct("app-gate", st);
  const [ov, setOv] = useOv();
  const kept = (k: string) => <Note tile="tile-shield-done">{t(k)}</Note>;
  if (st === "terms-update") {
    return (
      <Shell top={<TopBar />} bar={bar(primary(t("agree-terms")), <>{<LineBtn kind="gray" className="cta-56">{t("view-terms")}</LineBtn>}{ghost(t("decline-terms"), () => setOv("terms-decline-dialog"))}</>)}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <ul className="s-list"><PickRow tile="tile-doc" title={t("term.terms")} /><PickRow tile="tile-doc" title={t("term.privacy")} /></ul>
          <p className="n-eff"><Text textStyle="t5Regular" color="fg.neutralMuted" className="num">{t("effective-note", "", { date: "2026년 12월 1일" })}</Text></p>
        </section>
        {ov === "terms-decline-dialog" ? <StackDlg title={t("terms-decline-dialog.title")} desc={t("terms-decline-dialog.description")} main={t("terms-decline-dialog.confirm")} rows={[t("terms-decline-dialog.contact-ops"), t("terms-decline-dialog.withdraw"), t("terms-decline-dialog.logout")]} close={t("terms-decline-dialog.close")} /> : null}
      </Shell>
    );
  }
  const map: Record<string, { art: string; bar: ReactNode; body?: ReactNode }> = {
    default: { art: "state-update", bar: bar(primary(t("open-store"))), body: <Text as="p" textStyle="t4Regular" color="fg.neutralMuted" className="num n-ver">{t("version-note", "", { current: "1.2.0", latest: "1.3.0" })}</Text> },
    maintenance: { art: "state-maintenance", bar: bar(primary(t("check-again")), <LineBtn kind="gray" className="cta-56">{t("continue-work")}</LineBtn>), body: kept("kept-note") },
    "session-expired": { art: "state-session", bar: bar(primary(t("go-login"))), body: kept("kept-note") },
    "account-suspended": { art: "state-suspended", bar: bar(primary(t("call-ops"), { onClick: () => setOv("call-ops-popover") })) },
  };
  const m = map[st] ?? map.default;
  return (
    <Shell top={null} bar={m.bar}>
      <Status art={m.art} title={t("title")} desc={t("description", "", { start: "오늘 오후 11시", end: "내일 오전 2시" })}>{m.body}</Status>
      {ov === "call-ops-popover" ? <CallPop className="is-bottom" title={t("call-ops-popover.title")} desc={t("call-ops-popover.description", "", { hours: "평일 오전 9시 ~ 오후 6시" })} confirm={t("call-ops-popover.confirm")} close={t("call-ops-popover.close")} onClose={() => setOv(null)} /> : null}
    </Shell>
  );
}

/* ───────────────── notices ───────────────── */
const notices = [
  { id: 1, t: "11월 정산 일정 안내", d: "11월 10일", c: "정산", pin: true, unread: true },
  { id: 2, t: "새 교육 일정이 열렸어요", d: "11월 7일", c: "교육", unread: true },
  { id: 3, t: "서비스 점검이 있어요", d: "11월 3일", c: "서비스" },
  { id: 4, t: "개인정보 처리방침이 바뀌어요", d: "10월 28일", c: "정책" },
  { id: 5, t: "추석 연휴 정산 안내", d: "10월 2일", c: "정산" },
];
function Notices() {
  const st = stateParam("default");
  const t = ct("notices", st);
  const D = ct("notices", "default");
  const tabs = ["all", "service", "policy", "training", "settlement"].map((k) => [k, D(`tab.${k}`)] as const);
  const [tab, setTab] = useState(D("tab.all"));
  const top = <TopBar back title={D("top-bar-title")} />;
  if (st === "loading" || st === "error") return <Common screen="notices" st={st} top={top} />;
  if (st === "empty") return <Shell top={top} bar={bar(primary(t("open-home")))}><Status art="empty-notices" title={t("title")} desc={t("description")} /></Shell>;
  if (st === "notice-detail") {
    const n = notices[0];
    return (
      <Shell top={<TopBar back title={t("top-bar-title")} />} bar={bar(primary(t("back-to-list")))}>
        <section className="n-detail b-in">
          <span className="n-detail-meta"><Pill tone="neutral">{n.c}</Pill><Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="num">{n.d}</Text></span>
          <Text as="h2" textStyle="t9Bold" className="b-lead-h">{n.t}</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutral">11월 정산은 12월 5일에 지급돼요. 지급일에 맞춰 정산 화면에서 받을 돈을 확인할 수 있어요.</Text>
          <Text as="p" textStyle="t5Regular" color="fg.neutral">궁금한 점은 운영팀 문의로 남겨 주세요.</Text>
        </section>
      </Shell>
    );
  }
  const off = st === "offline";
  const list = notices.filter((n) => tab === D("tab.all") || n.c === tab);
  return (
    <Shell top={top} banner={off ? <OfflineBanner title={t("offline-banner")} desc={t("description")} /> : undefined}>
      <div className="k-chips-scroll n-tabs"><ChipRow label={D("top-bar-title")} items={tabs.map((x) => x[1])} on={tab} onPick={setTab} /></div>
      <section className="s-sec b-in">
        <ul className="s-list">
          {list.map((n) => (
            <Row key={n.id} tile="tile-notice" aria={D("notice-row.aria", "", { title: n.t, date: n.d })}
              title={<>{n.unread ? <span className="n-unread" role="img" aria-label={D("unread-dot")} /> : null}{n.t}</>}
              meta={D("notice-row.date", "", { date: n.d })} end={n.pin ? <Pill tone="brand">{D("pinned-badge")}</Pill> : undefined} go={go("notices", "notice-detail")} />
          ))}
        </ul>
      </section>
    </Shell>
  );
}

/* ───────────────── support ───────────────── */
const inquiries = [{ type: "정산", d: "11월 8일", done: false }, { type: "앱 사용", d: "11월 1일", done: true }];
function Support() {
  const st = stateParam("default");
  const t = ct("support", st);
  const D = ct("support", "default");
  const F = ct("support", "inquiry-form");
  const [ov, setOv] = useOv();
  const [open, setOpen] = useState(1);
  const [body, setBody] = useState("");
  const [type, setType] = useState("");
  const [job, setJob] = useState("");
  const close = () => setOv(null);
  const top = <TopBar back title={D("top-bar-title")} />;
  const call = <LineBtn kind="gray" className="cta-56" onClick={() => setOv("call-ops-popover")}>{D("call-ops")}</LineBtn>;
  const pop = ov === "call-ops-popover" ? <CallPop className="is-bottom" title={D("call-ops-popover.title")} desc={D("call-ops-popover.description", "", { hours: "평일 오전 9시 ~ 오후 6시" })} confirm={D("call-ops-popover.confirm")} close={D("call-ops-popover.close")} onClose={close} /> : null;

  if (st === "loading" || st === "error") return <Common screen="support" st={st} top={top} />;
  if (st === "offline") {
    return (
      <Shell top={top} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />} bar={bar(primary(t("call-ops"), { onClick: () => setOv("call-ops-popover") }))}>
        <Status art="state-error" title={t("title")} desc={t("description")} />
        {pop}
      </Shell>
    );
  }
  if (st === "empty") {
    return (
      <Shell top={top} bar={bar(primary(t("start-inquiry")), <LineBtn kind="gray" className="cta-56">{t("call-ops")}</LineBtn>)}>
        <Status art="empty-inquiry" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "inquiry-form") {
    const ready = body.trim().length > 0 && type !== "";
    return (
      <Shell top={<TopBar back title={t("top-bar-title")} />} bar={bar(primary(t("submit-inquiry"), { disabled: !ready }))}>
        <Lead title={t("title")} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <ul className="s-list">
            <SetRow label={t("type-field.label")} value={type || t("type-field.placeholder")} muted={!type} onClick={() => setOv("inquiry-type-sheet")} />
            <SetRow label={t("job-field.label")} value={job || t("job-field.placeholder")} muted={!job} onClick={() => setOv("inquiry-job-sheet")} />
          </ul>
        </section>
        <section className="i-text b-in" style={{ ["--i" as string]: 2 }}>
          <InputBox label={t("body.label")} value={body} onChange={setBody} placeholder={t("body.placeholder")} multiline />
          <p className="n-count"><Text textStyle="t4Regular" color="fg.neutralMuted" className="num">{t("body.count", "", { n: body.length, max: 500 })}</Text></p>
        </section>
        <Note tile="tile-photo">{t("photo-note")}</Note>
        <PickSheet open={ov === "inquiry-type-sheet"} onClose={close} title={t("inquiry-type-sheet.title")} close={t("inquiry-type-sheet.close")}>
          {["job", "settlement", "review", "app", "etc"].map((k) => <PickRow key={k} tile="tile-reason" title={t(`inquiry-type-sheet.option.${k}`)} onPick={() => { setType(t(`inquiry-type-sheet.option.${k}`)); close(); }} />)}
        </PickSheet>
        <PickSheet open={ov === "inquiry-job-sheet"} onClose={close} title={t("inquiry-job-sheet.title")} close={t("inquiry-job-sheet.close")}>
          <PickRow tile="tile-work" title={t("inquiry-job-sheet.option.none")} onPick={() => { setJob(t("inquiry-job-sheet.option.none")); close(); }} />
          {[["스윙도어 시공", "분당구", "11월 12일"], ["실측", "수지구", "11월 9일"]].map(([w, a, d]) => { const v = t("inquiry-job-sheet.job-row", "", { work: w, area: a, date: d }); return <PickRow key={v} tile="tile-work" title={v} onPick={() => { setJob(v); close(); }} />; })}
        </PickSheet>
        {ov === "leave-dialog" ? <Confirm title={t("leave-dialog.title")} desc={t("leave-dialog.description")} yes={t("leave-dialog.cancel")} no={t("leave-dialog.confirm")} /> : null}
      </Shell>
    );
  }
  if (st === "inquiry-submitted") {
    return <Shell top={<TopBar />} bar={bar(primary(t("back-to-support")), ghost(t("back-to-origin")))}><Done art="done-review" title={t("title")} desc={t("description")} /></Shell>;
  }
  if (st === "inquiry-detail") {
    return (
      <Shell top={<TopBar back title={t("top-bar-title")} />} bar={bar(primary(t("ask-followup")))}>
        <section className="n-qa b-in">
          <Text as="h2" textStyle="t7Bold">{t("question.heading")}</Text>
          <Text as="p" textStyle="t4Regular" color="fg.neutralMuted" className="num">{t("question.meta", "", { type: "정산", date: "11월 8일" })}</Text>
          <Text as="p" textStyle="t5Regular">이번 달 정산 금액이 달라요. 어디서 확인할 수 있나요?</Text>
        </section>
        <section className="n-qa is-answer b-in" style={{ ["--i" as string]: 1 }}>
          <span className="n-qa-head"><Text as="h2" textStyle="t7Bold">{t("answer.heading")}</Text><Pill tone="positive">{t("status.answered")}</Pill></span>
          <Text as="p" textStyle="t5Regular">정산 화면의 건별 내역에서 공제 금액을 볼 수 있어요. 그래도 다르면 알려 주세요.</Text>
        </section>
      </Shell>
    );
  }
  return (
    <Shell top={top} bar={bar(primary(D("start-inquiry")), call)}>
      <Lead title={D("title")} desc={D("description")} />
      <Sec title={D("faq.heading")}>
        <ul className="n-faq">
          {[1, 2, 3].map((n) => (
            <li key={n} className={open === n ? "is-open" : ""}>
              <button type="button" className="n-faq-q press" aria-expanded={open === n} onClick={() => setOpen(open === n ? 0 : n)}>
                <Text as="span" textStyle="t6Bold">{D(`faq.${n}.question`)}</Text><IconChevronDown className="n-faq-ico" />
              </button>
              {open === n ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="n-faq-a">{D(`faq.${n}.answer`)}</Text> : null}
            </li>
          ))}
        </ul>
      </Sec>
      <Sec title={D("inquiries.heading")}>
        <ul className="s-list">
          {inquiries.map((q) => <Row key={q.d} tile="tile-support" title={q.type} meta={q.d} end={q.done ? <Pill tone="positive">{D("inquiry-row.status.answered")}</Pill> : <Pill tone="neutral">{D("inquiry-row.status.waiting")}</Pill>} aria={D("inquiry-row.aria", "", { type: q.type, status: q.done ? "답변 완료" : "답변 대기", date: q.d })} go={go("support", "inquiry-detail")} />)}
        </ul>
      </Sec>
      {pop}
    </Shell>
  );
}

/* ───────────────── chat ───────────────── */
function Chat() {
  const st = stateParam("default");
  const t = ct("chat", st);
  const D = ct("chat", "default");
  const [ov, setOv] = useOv();
  const [txt, setTxt] = useState("");
  const close = () => setOv(null);
  const head = (right?: ReactNode) => (
    <header className="s-top n-chat-top">
      <button type="button" className="b-iconbtn press" aria-label={cm("button.back", undefined, "뒤로")}><IconBack /></button>
      <span className="n-chat-h">
        <Text as="h1" className="s-top-title" textStyle="t5Bold">{D("top-bar-title")}</Text>
        <Text as="span" textStyle="t4Regular" color="fg.neutralMuted">{D("header.subtitle", "", { work: "스윙도어 시공", area: "분당구" })}</Text>
      </span>
      <span className="s-top-right">{right}</span>
    </header>
  );
  const input = (placeholder: string, disabled?: boolean, withQuick = true) => (
    <footer className="n-input b-bar">
      {withQuick ? <ActionButton className="n-quick" variant="neutralWeak" size="small" disabled={disabled} onClick={() => setOv("quick-phrase-sheet")}>{D("quick-phrase-button")}</ActionButton> : null}
      <span className={`n-input-row${disabled ? " is-off" : ""}`}>
        <input className="n-input-in" value={txt} placeholder={placeholder} disabled={disabled} onChange={(e) => setTxt(e.target.value)} aria-label={placeholder} />
        <ActionButton className={`n-send${txt && !disabled ? "" : " b-disabled"}`} variant="brandSolid" size="small" disabled={!txt || disabled}>{D("send-message")}</ActionButton>
      </span>
    </footer>
  );
  const Msg = ({ mine, children, time, meta }: { mine?: boolean; children: ReactNode; time: string; meta?: ReactNode }) => (
    <div className={`n-msg${mine ? " is-mine" : ""}`}>
      <span className="n-bubble"><Text textStyle="t5Regular">{children}</Text></span>
      <span className="n-msg-meta">{meta}<Text as="span" textStyle="t4Regular" color="fg.neutralMuted" className="num">{D("message.time", "", { time })}</Text></span>
    </div>
  );
  const safe = <p className="n-safe"><Text textStyle="t4Regular" color="fg.neutralMuted">{D("safe-number-note")}</Text></p>;

  if (st === "loading" || st === "error") return <Common screen="chat" st={st} top={head()} />;
  const quick = (
    <PickSheet open={ov === "quick-phrase-sheet"} onClose={close} title={D("quick-phrase-sheet.title")} close={D("quick-phrase-sheet.close")}>
      {["greeting", "arrive-10", "arrived", "parking", "call-me"].map((k) => <PickRow key={k} tile="tile-chat" title={D(`quick-phrase-sheet.phrase.${k}`)} onPick={() => { setTxt(D(`quick-phrase-sheet.phrase.${k}`)); close(); }} />)}
    </PickSheet>
  );
  if (st === "empty") {
    return (
      <div className="b-screen">
        {head()}
        <main className="b-scroll">{safe}<Status art="empty-chat" title={t("title")} desc={t("description")} /></main>
        {input(t("input.placeholder"))}
        {quick}
      </div>
    );
  }
  const list = (
    <>
      {safe}
      <div className="n-msgs">
        <Msg time="오전 9:12">내일 오전에 오시는 거 맞죠?</Msg>
        <Msg mine time="오전 9:14" meta={st === "send-failed" ? null : <Text as="span" textStyle="t4Regular" color="fg.neutralMuted">{D("message.read")}</Text>}>네, 10시쯤 도착할게요</Msg>
        {st === "send-failed" ? (
          <div className="n-msg is-mine is-fail">
            <span className="n-bubble"><Text textStyle="t5Regular">현관 비밀번호 알려 주실 수 있나요?</Text></span>
            <span className="n-msg-meta"><Text as="span" textStyle="t4Bold" className="n-fail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3z" fill="currentColor" /></svg>{t("message.failed")}</Text>{ghost(t("resend-message"))}</span>
          </div>
        ) : <Msg time="오전 9:15">알겠습니다</Msg>}
      </div>
    </>
  );
  if (st === "send-failed") {
    return <div className="b-screen">{head()}<Problem>{t("problem-banner")}</Problem><main className="b-scroll">{list}</main>{input(t("input.placeholder"), false)}{quick}</div>;
  }
  if (st === "closed") {
    return <div className="b-screen">{head()}<Note tile="tile-clock">{t("closed-banner")}</Note><main className="b-scroll">{list}</main>{input(t("input.disabled"), true, false)}</div>;
  }
  if (st === "offline") {
    return (
      <div className="b-screen">
        {head(ghost(t("call-customer"), () => setOv("call-popover")))}
        <OfflineBanner title={t("offline-banner")} desc={t("description")} />
        <main className="b-scroll">{list}</main>
        {input(t("input.disabled"), true, false)}
        {ov === "call-popover" ? <CallPop className="is-top" title={t("call-popover.title")} desc={t("call-popover.description")} confirm={t("call-popover.confirm")} close={cm("button.close", undefined, "닫기")} onClose={close} /> : null}
      </div>
    );
  }
  return <div className="b-screen">{head()}<main className="b-scroll">{list}</main>{input(D("input.placeholder"))}{quick}</div>;
}

/* ───────────────── record-view ───────────────── */
const slotNames = ["front", "left", "right", "ceiling", "floor"];
function Grid({ items, count, onOpen, remote }: { items: [string, string][]; count?: number; onOpen: (name: string, n: number, src: string) => void; remote?: string }) {
  return (
    <ul className="n-grid">
      {items.map(([name, src], i) => (
        <li key={name}>
          <button type="button" className="n-ph press" onClick={() => onOpen(name, (i % 2) + 1, src)} aria-label={name}>
            {remote ? <span className="n-ph-off"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="currentColor" /></svg></span> : <img src={src} alt="" />}
            {count && !remote ? <span className="n-ph-chip"><Pill tone="neutral">{`가림 ${(i % 2) + 1}곳`}</Pill></span> : null}
          </button>
          <Text as="span" textStyle="t5Medium" className="n-ph-n">{name}</Text>
          {remote ? <Text as="span" textStyle="t4Regular" color="fg.neutralMuted">{remote}</Text> : null}
        </li>
      ))}
    </ul>
  );
}
function Record() {
  const st = stateParam("default");
  const t = ct("record-view", st);
  const D = ct("record-view", "default");
  const [ov, setOv] = useOv();
  const slot = (k: string) => cm(`photo-guide.slot.${k}`);
  const top = <TopBar back title={D("top-bar-title")} />;
  if (st === "loading" || st === "error") return <Common screen="record-view" st={st} top={top} />;
  const asRec = st !== "default" && st !== "install-record";
  const first: [string, number, string] = asRec ? [slot("before"), 1, p2] : [slot("front"), 1, p1];
  const [sel, setSel] = useState<[string, number, string]>(first);
  const open = (name: string, n: number, src: string) => { setSel([name, n, src]); setOv("photo-viewer-dialog"); };
  const before = slotNames.map((k) => [slot(k), k === "left" || k === "right" ? p2 : p1] as [string, string]);
  const after = ["front", "open", "closed", "hardware"].map((k) => [slot(k), a1] as [string, string]);
  const viewer = ov === "photo-viewer-dialog" ? (
    <div className="k-dlg-wrap n-light" role="presentation">
      <div className="k-dlg n-light-box" role="dialog" aria-label={t("photo-viewer-dialog.title", "", { slot: sel[0] })}>
        <img src={sel[2]} alt="" />
        <Text as="p" textStyle="t7Bold" className="k-dlg-h">{ct("record-view", "default")("photo-viewer-dialog.title", "", { slot: sel[0] })}</Text>
        <span className="n-light-meta"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{ct("record-view", "default")("photo-viewer-dialog.description")}</Text><Pill tone="neutral">{ct("record-view", "default")("photo-viewer-dialog.masked-count", "", { n: sel[1] })}</Pill></span>
        <LineBtn kind="gray" className="cta-56" onClick={() => setOv(null)}>{ct("record-view", "default")("photo-viewer-dialog.close")}</LineBtn>
      </div>
    </div>
  ) : null;
  const ro = <Note tile="tile-shield">{D("read-only-note")}</Note>;
  if (st === "written-only") {
    return (
      <Shell top={top}>
        <Lead title={t("title")} desc={t("description")} />
        <Sec title={t("section.written")}><div className="n-qa"><Text as="p" textStyle="t5Regular">고객이 촬영에 동의하지 않아 치수와 상태를 글로 남겼어요. 문 크기 900 x 2100, 벽 상태 양호.</Text></div></Sec>
        {ro}
      </Shell>
    );
  }
  if (st === "offline") {
    return (
      <Shell top={top} banner={<OfflineBanner title={t("offline-banner")} desc={t("title")} />}>
        {ro}
        <Sec title={D("section.photos")}><Grid items={before.slice(0, 3)} onOpen={() => {}} remote={t("photo-remote")} /></Sec>
      </Shell>
    );
  }
  return (
    <Shell top={top}>
      {ro}
      {st === "default" ? (
        <>
          <Sec title={D("section.dimensions")}>
            <ul className="s-list n-kv">
              {[["문 1", 900, 2100], ["문 2", 850, 2050]].map(([p, w, h]) => <InfoRow key={p as string} tile="tile-door" title={D("dimension-row", "", { point: p as string, width: w, height: h })} />)}
            </ul>
          </Sec>
          <Sec title={D("section.photos")}><Grid items={before} count={1} onOpen={open} /></Sec>
          <Sec><ul className="s-list"><Row tile="tile-money" title={D("quote-view")} aria={D("quote-view")} /></ul></Sec>
        </>
      ) : st === "install-record" ? (
        <>
          <Sec title={t("section.before-photos")}><Grid items={before} count={1} onOpen={open} /></Sec>
          <Sec title={t("section.after-photos")}><Grid items={after} count={1} onOpen={open} /></Sec>
          <Sec title={t("section.video")}><ul className="s-list"><Row tile="tile-video" title={slot("video") || t("section.video")} aria={t("section.video")} end={<Pill tone="neutral">{t("video-length", "", { time: "0:12" })}</Pill>} /></ul></Sec>
        </>
      ) : (
        <>
          <Sec title={t("section.as-before")}><Grid items={[[slot("before"), p2]]} count={1} onOpen={open} /></Sec>
          <Sec title={t("section.as-after")}><Grid items={[[slot("after"), a1]]} count={1} onOpen={open} /></Sec>
          <Sec title={t("section.as-note")}><div className="n-qa"><Text as="p" textStyle="t5Regular">도어클로저를 새 부품으로 바꾸고 문이 부드럽게 닫히는지 확인했어요.</Text></div></Sec>
        </>
      )}
      {viewer}
    </Shell>
  );
}

/* ───────────────── app-settings ───────────────── */
function SwitchRow({ label, note, on, onChange, locked }: { label: string; note?: string; on: boolean; onChange?: (v: boolean) => void; locked?: boolean }) {
  return (
    <li className={`s-li a-sw n-sw${locked ? " is-lock" : ""}`}>
      <span className="a-sw-t">
        <Text as="span" textStyle="t6Bold">{label}</Text>
        {note ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{note}</Text> : null}
      </span>
      <SwitchRoot size="32" checked={on} disabled={locked} onCheckedChange={(c) => onChange?.(c)} aria-label={label}><SwitchControl><SwitchThumb /></SwitchControl><SwitchHiddenInput /></SwitchRoot>
    </li>
  );
}
function AppSettings() {
  const st = stateParam("default");
  const t = ct("app-settings", st);
  const D = ct("app-settings", "default");
  const [on, setOn] = useState({ r: true, s: true, n: true, snd: true, vib: true });
  const top = <TopBar back title={D("top-bar-title")} />;
  if (st === "error") return <Common screen="app-settings" st={st} top={top} />;
  const blocked = st === "push-blocked";
  const off = st === "offline";
  const sw = (k: keyof typeof on, label: string, note: string) => <SwitchRow label={label} note={note} on={blocked ? false : on[k]} locked={blocked} onChange={(v) => setOn({ ...on, [k]: v })} />;
  return (
    <Shell top={top} banner={off ? <OfflineBanner title={t("offline-banner", "인터넷이 끊겼어요")} desc={t("offline-desc", "저장된 설정을 보여 드려요")} /> : undefined}>
      {blocked ? <><Problem>{t("blocked-banner")}</Problem><div className="n-pad"><LineBtn kind="brand" className="cta-56">{t("open-push-settings", "알림 설정 열기")}</LineBtn></div></> : null}
      <Sec title={D("section.notification")}>
        <ul className="s-list">
          <SwitchRow label={D("row.new-order")} note={D("row.new-order.note")} on={!blocked} locked />
          {sw("r", D("row.reschedule"), D("row.reschedule.note", "고객이 방문 날짜를 바꾸면 알려 드려요"))}{sw("s", D("row.settlement"), D("row.settlement.note", "정산 내역과 지급 소식을 알려 드려요"))}{sw("n", D("row.notice"), D("row.notice.note", "운영팀 공지가 올라오면 알려 드려요"))}{sw("snd", D("row.sound"), D("row.sound.note", "알림이 올 때 소리로 알려 드려요"))}{sw("vib", D("row.vibration"), D("row.vibration.note", "알림이 올 때 진동으로 알려 드려요"))}
          <SetRow label={D("row.notify-time")} value={D("row.notify-time.value", "", { from: "오전 8시", to: "오후 8시" })} />
        </ul>
      </Sec>
      <Sec title={D("section.account")}>
        <ul className="s-list n-kv">
          <InfoRow tile="tile-person" title={D("row.name")} end={<Text as="span" textStyle="t6Bold">김도어</Text>} />
          <InfoRow tile="tile-person" title={D("row.phone")} end={<Text as="span" textStyle="t6Bold" className="num">010-1234-5678</Text>} />
        </ul>
        <p className="n-eff"><Text textStyle="t5Regular" color="fg.neutralMuted">{D("phone-change-note")}</Text></p>
        <ul className="s-list"><Row tile="tile-support" title={D("contact-ops")} aria={D("contact-ops")} go={go("support")} /></ul>
      </Sec>
      <Sec title={D("section.info")}>
        <ul className="s-list">
          <InfoRow tile="tile-settings" title={D("row.version")} end={<Pill tone="positive">{D("row.version.latest")}</Pill>} />
          <Row tile="tile-doc" title={D("row.terms")} aria={D("row.terms")} go={go("legal-doc")} />
          <Row tile="tile-doc" title={D("row.privacy")} aria={D("row.privacy")} go={go("legal-doc")} />
          <Row tile="tile-doc" title={D("row.license")} aria={D("row.license")} go={go("legal-doc")} />
        </ul>
      </Sec>
      <div className="n-withdraw"><button type="button" className="n-link press" onClick={() => { window.location.search = go("withdraw"); }}><Text as="span" textStyle="t5Medium" color="fg.neutralMuted">{D("withdraw-link")}</Text></button></div>
    </Shell>
  );
}

/* ───────────────── withdraw ───────────────── */
function Withdraw() {
  const st = stateParam("default");
  const t = ct("withdraw", st);
  const D = ct("withdraw", "default");
  const [ov, setOv] = useOv();
  const close = () => setOv(null);
  const top = <TopBar back title={D("top-bar-title")} />;
  if (st === "loading" || st === "error") return <Common screen="withdraw" st={st} top={top} />;
  if (st === "offline") return <Shell top={top} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />}><Status art="state-error" title={t("title")} desc={t("description")} /></Shell>;
  if (st === "done") return <Shell top={null} bar={bar(primary(t("go-login")))}><Done art="done-review" title={t("title")} desc={t("description")} /></Shell>;
  if (st === "blocked") return <Shell top={top} bar={bar(primary(t("open-job-list")))}><Status art="state-locked" title={t("title")} desc={t("description", "", { jobs: 2, payments: 1 })} /></Shell>;
  if (st === "blocked-settlement") return <Shell top={top} bar={bar(primary(t("open-settlement")))}><Status art="state-locked" title={t("title")} desc={t("description", "", { payments: 1, date: "11월 28일" })} /></Shell>;
  if (st === "company") {
    return (
      <Shell top={top} bar={bar(primary(t("notify-manager"), { onClick: () => setOv("notify-manager-toast") }))}>
        <Status art="state-company" title={t("title")} desc={t("description", "", { company: "한솔도어" })} />
        {ov === "notify-manager-toast" ? <div className="b-toast is-on is-low" role="status"><span className="b-toast-check" aria-hidden="true"><IconCheck /></span><Text textStyle="t5Medium">{t("notify-manager-toast")}</Text></div> : null}
      </Shell>
    );
  }
  return (
    <Shell top={top}>
      <Lead title={D("title")} desc={D("description")} />
      <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
        <ul className="s-list">
          <InfoRow tile="tile-clock" title={D("notice.record", "", { period: "1년" })} />
          <InfoRow tile="tile-money" title={D("notice.settlement")} />
          <InfoRow tile="tile-shield" title={D("notice.rejoin")} />
        </ul>
      </section>
      {/* 되돌릴 수 없는 행동 — 돌아가기가 주 버튼, 탈퇴하기는 약한 회색 선 (DR-64 예외 · 일부러 약하게) */}
      <div className="n-wd-actions b-in" style={{ ["--i" as string]: 2 }}>
        {primary(D("withdraw-confirm-dialog.cancel"))}
        <LineBtn kind="gray" className="cta-56" onClick={() => setOv("withdraw-reason-sheet")}>{D("request-withdraw")}</LineBtn>
      </div>
      <PickSheet open={ov === "withdraw-reason-sheet"} onClose={close} title={D("withdraw-reason-sheet.title")} desc={D("withdraw-reason-sheet.description")} close={D("withdraw-reason-sheet.close")}>
        {["few-orders", "hard-to-use", "settlement", "stop-work", "other"].map((k) => <PickRow key={k} tile="tile-reason" title={D(`withdraw-reason-sheet.option.${k}`)} onPick={() => setOv("withdraw-confirm-dialog")} />)}
      </PickSheet>
      {ov === "withdraw-confirm-dialog" ? <Confirm title={D("withdraw-confirm-dialog.title")} desc={D("withdraw-confirm-dialog.description")} yes={D("withdraw-confirm-dialog.confirm")} no={D("withdraw-confirm-dialog.cancel")} tone="neutral" /> : null}
    </Shell>
  );
}

/** 오퍼 · 기타 화면에서 쓰는 사진 크게 보기 창 */
export function PhotoDialog({ onClose }: { onClose?: () => void }) {
  const t = ct("offer-preview", "default");
  const [i, setI] = useState(1);
  const imgs = [p1, p2, p1];
  return (
    <div className="k-dlg-wrap n-light" role="presentation">
      <div className="k-dlg n-light-box" role="dialog" aria-label={t("customer-photo-dialog.title")}>
        <img src={imgs[i - 1]} alt={t("customer-photo-dialog.alt", "", { n: i })} onClick={() => setI((i % 3) + 1)} />
        <Text as="p" textStyle="t7Bold" className="k-dlg-h">{t("customer-photo-dialog.title")}</Text>
        <span className="n-light-meta"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{t("customer-photo-dialog.description")}</Text><Pill tone="neutral">{t("customer-photo-dialog.counter", "", { n: i, total: 3 })}</Pill></span>
        <LineBtn kind="gray" className="cta-56" onClick={onClose}>{t("customer-photo-dialog.close")}</LineBtn>
      </div>
    </div>
  );
}

/** 진행하던 작업 멈춤 안내(실측 · 시공 중단) */
export function Stopped({ screen, st }: { screen: "measure-flow" | "install-flow"; st: string }) {
  const t = ct(screen, st);
  const m = ct("measure-flow", "measure-stopped");
  const inst = screen === "install-flow";
  return (
    <Shell top={<TopBar back title={inst ? ct("install-flow", "default")("top-bar-title", "시공") : "실측"} />} bar={bar(primary(t("open-job-detail", m("open-job-detail"))))}>
      <Status art="state-expired" badge={t("state-badge", m("state-badge"))} tone="warning" warn title={t("title", "시공을 멈췄어요")} desc={t("description", "입력한 내용은 저장했어요. 운영팀이 확인하고 알려 드릴게요")} />
    </Shell>
  );
}

export function NewScreen({ screen }: { screen: string }) {
  switch (screen) {
    case "onboarding": return <Onboarding />;
    case "permission-guide": return <Permission />;
    case "legal-doc": return <Legal />;
    case "app-gate": return <Gate />;
    case "notices": return <Notices />;
    case "support": return <Support />;
    case "chat": return <Chat />;
    case "record-view": return <Record />;
    case "app-settings": return <AppSettings />;
    case "withdraw": return <Withdraw />;
    default: return null;
  }
}
export const NEW_SCREENS = ["onboarding", "permission-guide", "legal-doc", "app-gate", "notices", "support", "chat", "record-view", "app-settings", "withdraw"];
void IconClose;
