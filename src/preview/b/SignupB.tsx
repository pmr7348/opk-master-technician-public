// 시안용 임시 문구 — 가입·입점 심사(signup-review) · default / business(+서류 시트) / verifying / verify-failed / training / account(+은행 시트) / company-member / region(+지역 시트) / confirm / reviewing / needs-fix / approved / loading / error / offline
// 근거 ref: paywork 031(심사 중) · toss 045(시트) · toss 046(완료) · baeminconnect 012(단계별 입력) · kmong 038(입력 카드) · daangn 021(고르기 시트)
// 패턴 id: ux-12 · ux-13 · ux-14 · ux-07 · ux-28 · ux-04 · cmp-11 · cmp-12 · cmp-19 · cmp-14 · cmp-08 · vis-06 · vis-14 · ux-26
import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { IconCheck, IconChevronRight } from "../shared/icons";
import { Bar, ErrorView, OfflineBanner, Opt, Problem, Sheet, Shell, SkelLead, SkelList } from "./kit";
import { Pill, SectionBand, TopBar, g, stateParam } from "./parts";
import { ct, cm } from "./ct";
import { sample } from "./data";
import { Done, InfoRow, InputBox, Lead, PickRow, PickSheet, Status, StepTop, UploadCard, useOv } from "./s3kit";

const TOTAL = 5;
const stepOf: Record<string, number> = { business: 1, "verify-failed": 1, verifying: 1, training: 2, account: 3, "company-member": 3, region: 4, confirm: 5 };
const banks = ["신한은행", "국민은행", "우리은행", "하나은행", "농협은행"];
const regions = ["성남시 분당구", "성남시 수정구", "성남시 중원구", "용인시 수지구"];

export function SignupB() {
  const st = stateParam("default");
  const t = ct("signup-review", st);
  const D = ct("signup-review", "default");
  const [ov, setOv] = useOv();
  const [bank, setBank] = useState("신한은행");
  const [region, setRegion] = useState("성남시 분당구");
  const [num, setNum] = useState("");
  const [agreed, setAgreed] = useState<string[]>(st === "terms" ? ["terms"] : []);
  const close = () => setOv(null);
  const src = ct("signup-review", "business");
  const U = ct("signup-review", "business");
  const SrcSheet = (
    <PickSheet open={ov === "upload-source-sheet"} onClose={close} title={U("upload-source-sheet.title")} close={U("upload-source-sheet.close")}>
      <PickRow tile="tile-photo" title={U("upload-source-sheet.camera")} onPick={close} />
      <PickRow tile="tile-album" title={U("upload-source-sheet.gallery")} onPick={close} />
      <PickRow tile="tile-doc" title={U("upload-source-sheet.file")} onPick={close} />
    </PickSheet>
  );
  const step = (n: number) => <StepTop title={D("top-bar-title")} progress={D("step-progress", "", { total: TOTAL, n })} n={n} total={TOTAL} />;
  const plain = <TopBar back title={D("top-bar-title")} />;
  const next = (label: string, disabled?: boolean, note?: string) => (
    <Bar note={note ? <Text className="b-wait" textStyle="t5Regular" color="fg.neutralMuted">{note}</Text> : undefined}>
      <ActionButton className={`cta-56 b-cta${disabled ? " b-disabled" : ""}`} variant="brandSolid" size="large" disabled={disabled}>{label}</ActionButton>
    </Bar>
  );

  if (st === "loading") return <Shell top={plain} busy label={t("title")}><SkelLead lines={2} /><SkelList title={t("title")} rows={3} /></Shell>;
  if (st === "error") return <Shell top={plain}><ErrorView title={t("title")} desc={t("description")} retry={t("retry")} /></Shell>;

  if (st === "terms") {
    const list: [string, boolean][] = [["terms", true], ["privacy", true], ["location", true], ["marketing", false]];
    const req = list.filter((x) => x[1]);
    const left = req.filter((x) => !agreed.includes(x[0])).length;
    const all = agreed.length === list.length;
    const toggle = (k: string) => setAgreed((a) => (a.includes(k) ? a.filter((x) => x !== k) : [...a, k]));
    return (
      <Shell top={plain} bar={next(t("agree-terms-and-continue"), left > 0, left > 0 ? t("remaining", "", { n: left }) : undefined)}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="n-terms b-in" style={{ ["--i" as string]: 1 }}>
          <button type="button" className={`n-chk is-all press${all ? " is-on" : ""}`} aria-pressed={all} onClick={() => setAgreed(all ? [] : list.map((x) => x[0]))}>
            <span className="n-chk-c" aria-hidden="true"><IconCheck /></span><Text as="span" textStyle="t7Bold">{t("agree-all")}</Text>
          </button>
          <ul className="s-list">
            {list.map(([k, r]) => (
              <li key={k} className="n-term">
                <button type="button" className={`n-chk press${agreed.includes(k) ? " is-on" : ""}`} aria-pressed={agreed.includes(k)} onClick={() => toggle(k)}>
                  <span className="n-chk-c" aria-hidden="true"><IconCheck /></span>
                  <Text as="span" textStyle="t5Medium" className="n-term-b">{r ? t("term.badge.required") : t("term.badge.optional")}</Text>
                  <Text as="span" textStyle="t6Medium" className="n-term-t">{t(`term.${k}`)}</Text>
                </button>
                <button type="button" className="n-term-v press" aria-label={t("term.aria", "", { badge: r ? "필수" : "선택", title: t(`term.${k}`) })} onClick={() => { window.location.search = "?screen=legal-doc"; }}>
                  <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{t("term.view")}</Text><IconChevronRight className="b-row-chev" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </Shell>
    );
  }
  if (st === "rejected") {
    return (
      <Shell top={plain} bar={next(t("open-support"))}>
        <Status art="state-suspended" tone="warning" warn badge={D("state-badge", "심사 결과")} title={t("title")} desc={t("description")}>
          <div className="n-qa n-reject">
            <Text as="p" textStyle="t5Medium" color="fg.neutralMuted">{t("reason.heading")}</Text>
            <Text as="p" textStyle="t6Bold">{t("reason.value", "", { reason: "사업자등록증의 대표자 이름이 달라요" })}</Text>
          </div>
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="n-eff">{t("reapply-note", "", { date: "11월 24일" })}</Text>
        </Status>
      </Shell>
    );
  }
  if (st === "verifying") {
    return <Shell top={step(1)} busy label={t("title")}><Status art="empty-jobs" title={t("title")} desc={t("description")} /></Shell>;
  }
  if (st === "reviewing") {
    return (
      <Shell top={plain} bar={<Bar><ActionButton className="b-text-btn" variant="ghost" size="medium">{cm("button.go-home", undefined, "홈으로")}</ActionButton></Bar>}>
        <Status art="state-expired" badge={t("state-badge")} title={t("title")} desc={t("description")}>
          <ol className="k-steps s3-steps">
            {[D("step.business"), D("step.training"), D("step.account")].map((s, i) => (
              <li key={s} className={i < 1 ? "is-done" : i === 1 ? "is-cur" : ""}>
                <span className="k-step-dot" aria-hidden="true">{i < 1 ? <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" /></svg> : null}</span>
                <Text as="span" textStyle="t6Medium" color={i <= 1 ? "fg.neutral" : "fg.neutralMuted"}>{s}</Text>
                <Text as="span" textStyle="t4Regular" color="fg.neutralMuted" className="k-step-state">{i < 1 ? t("step-state.done", "확인했어요") : i === 1 ? t("step-state.cur", "확인 중") : t("step-state.wait", "차례를 기다려요")}</Text>
              </li>
            ))}
          </ol>
        </Status>
      </Shell>
    );
  }
  if (st === "approved") {
    return (
      <Shell top={plain} bar={<Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">{t("go-home")}</ActionButton></Bar>}>
        <Done art="done-review" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "offline") {
    return (
      <Shell top={step(1)} banner={<OfflineBanner title={t("offline-banner")} desc={t("description")} />}
        bar={next(src("next-step"), true, t("title"))}>
        <Lead title={src("title")} desc={src("description")} />
        <section className="i-text"><UploadCard tile="tile-business" label={src("upload-trigger")} /></section>
      </Shell>
    );
  }

  if (st === "business" || st === "training" || st === "verify-failed" || st === "needs-fix") {
    const isBiz = st === "business" || st === "verify-failed";
    const failed = st === "verify-failed";
    const fix = st === "needs-fix";
    return (
      <Shell top={fix ? plain : step(stepOf[st])}
        bar={failed || fix
          ? <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" onClick={() => setOv("upload-source-sheet")}>{failed ? t("reupload-doc") : t("resubmit")}</ActionButton></Bar>
          : next(t("next-step"), true, t("disabled-next", "서류를 올리면 다음으로 갈 수 있어요"))}>
        <Lead title={failed || fix ? t("title") : t("title")} desc={failed || fix ? undefined : t("description")} />
        {failed || fix ? <Problem>{t("problem-banner")}</Problem> : null}
        {failed ? (
          <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
            <ul className="s-list">
              <InfoRow tile="tile-business" title={D("step.business")} meta={t("reason.unreadable")} end={<Pill tone="warning" warn>{t("state.fix", "보완")}</Pill>} />
            </ul>
          </section>
        ) : null}
        {fix ? (
          <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
            <SectionBand>{t("submitted-docs", "제출한 서류")}</SectionBand>
            <ul className="s-list">
              <InfoRow tile="tile-business" title={D("step.business")} end={<Pill tone="positive">{t("state.checked", "확인했어요")}</Pill>} />
              <InfoRow tile="tile-certificate" title={D("step.training")} end={<Pill tone="warning" warn>{t("state.fix", "보완")}</Pill>} />
              <InfoRow tile="tile-account" title={D("step.account")} end={<Pill tone="positive">{t("state.checked", "확인했어요")}</Pill>} />
            </ul>
          </section>
        ) : null}
        {!fix ? (
          <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
            <UploadCard tile={isBiz ? "tile-business" : "tile-certificate"} label={isBiz ? src("upload-trigger") : t("upload-trigger")} onClick={() => setOv("upload-source-sheet")} />
            {isBiz ? (
              <>
                <InputBox label={src("field.number")} value={num} onChange={setNum} placeholder={t("field.number-placeholder", "000-00-00000")} inputMode="numeric" />
                <InputBox label={src("field.name")} value="" placeholder={t("field.name-placeholder", "서류에서 읽어 와요")} locked />
              </>
            ) : null}
          </section>
        ) : null}
        {SrcSheet}
      </Shell>
    );
  }

  if (st === "account") {
    return (
      <Shell top={step(3)} bar={next(t("next-step"))}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          <button type="button" className="s3-fieldbtn press" onClick={() => setOv("bank-sheet")} aria-label={`${t("field.bank")}, ${bank}`}>
            <InputBox label={t("field.bank")} value={bank} locked />
          </button>
          <InputBox label={t("field.number")} value="110-482-337741" inputMode="numeric" />
          <InputBox label={t("field.holder")} value="김도어" locked />
        </section>
        <Sheet open={ov === "bank-sheet"} onOpenChange={(o) => !o && close()} title={t("bank-sheet.title")} confirm={t("bank-sheet.confirm", "선택하기")} close={t("bank-sheet.close")}>
          <div role="radiogroup" aria-label={t("field.bank")}>{banks.map((b) => <Opt key={b} on={bank === b} title={b} onPick={() => setBank(b)} />)}</div>
        </Sheet>
      </Shell>
    );
  }
  if (st === "company-member") {
    return (
      <Shell top={step(3)} bar={next(t("next-step"))}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <ul className="s-list"><InfoRow tile="tile-company" title={sample.company} meta={t("company-meta", "사업자 확인을 마친 기업이에요")} end={<Pill tone="positive">{t("company-badge", "소속")}</Pill>} /></ul>
        </section>
      </Shell>
    );
  }
  if (st === "region") {
    return (
      <Shell top={step(4)} bar={next(t("next-step"))}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          <button type="button" className="s3-fieldbtn press" onClick={() => setOv("region-sheet")} aria-label={`${ct("signup-review", "confirm")("field.region")}, ${region}`}>
            <InputBox label={ct("signup-review", "confirm")("field.region")} value={region} locked />
          </button>
        </section>
        <Sheet open={ov === "region-sheet"} onOpenChange={(o) => !o && close()} title={t("region-sheet.title")} confirm={t("region-sheet.confirm")} close={t("region-sheet.close")}>
          <div role="radiogroup" aria-label={t("region-sheet.title")}>{regions.map((r) => <Opt key={r} on={region === r} title={r} onPick={() => setRegion(r)} />)}</div>
        </Sheet>
      </Shell>
    );
  }
  if (st === "confirm") {
    return (
      <Shell top={step(5)} bar={next(t("submit-review"))}>
        <Lead title={t("title")} desc={t("description")} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <ul className="s-list">
            <InfoRow tile="tile-business" title={D("step.business")} meta={t("sum.business", "", { company: sample.company, number: sample.number })} end={<Pill tone="positive">{t("sum.uploaded", "올렸어요")}</Pill>} />
            <InfoRow tile="tile-certificate" title={D("step.training")} meta={sample.training} end={<Pill tone="positive">{t("sum.uploaded", "올렸어요")}</Pill>} />
            <InfoRow tile="tile-account" title={D("step.account")} meta={t("sum.account", "", { bank: sample.bank, last: sample.last })} end={<Pill tone="positive">{t("sum.entered", "입력했어요")}</Pill>} />
            <InfoRow tile="tile-place" title={ct("signup-review", "confirm")("field.region")} meta={sample.region} end={<Pill tone="positive">{t("sum.picked", "골랐어요")}</Pill>} />
          </ul>
        </section>
      </Shell>
    );
  }
  /* default — 시작: 단계 3개(원형 번호 + 세로 연결선) · 한 줄 설명 · 걸리는 시간 · 상태 알약 · 꺾쇠 */
  const steps = [
    ["tile-business", D("step.business"), D("step-hint.business")],
    ["tile-certificate", D("step.training"), D("step-hint.training")],
    ["tile-account", D("step.account"), D("step-hint.account")],
  ];
  return (
    <Shell top={plain} bar={next(t("next-step"))}>
      <section className="s3-intro b-in">
        <img src={g("done-review")} alt="" />
        <Pill tone="brand">{t("total-time-note")}</Pill>
      </section>
      <Lead title={t("title")} desc={t("description")} />
      <ol className="s3-sl b-in" style={{ ["--i" as string]: 1 }} aria-label={t("steps-label", "가입 단계")}>
        {steps.map(([tile, name, desc], i) => (
          <li key={name} className="s3-sl-i">
            <span className="s3-sl-badge num" aria-hidden="true">{i + 1}</span>
            <button type="button" className="s3-sl-card press" aria-label={`${i + 1}단계 ${name}. ${desc}`}>
              <img className="s3-sl-ico" src={g(tile)} alt="" />
              <span className="s3-sl-text">
                <span className="s3-sl-top"><Text as="span" textStyle="t6Bold">{name}</Text><Pill tone="neutral">{t("state.before", "시작 전")}</Pill></span>
                <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{desc}</Text>
                
              </span>
              <IconChevronRight className="b-row-chev s-chev" />
            </button>
          </li>
        ))}
      </ol>
    </Shell>
  );
}
