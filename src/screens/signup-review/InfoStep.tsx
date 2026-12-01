import { useState } from "react";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { PrimaryBtn, TextBtn } from "../../ui/btn";
import { StatusPill } from "../../components/custom/StatusPill";
import { FloatingSheet } from "../../components/custom/FloatingSheet";
import { Opt } from "../../ui/b3";
import { PickField, RadioList } from "../../ui/seed";
import { HeroLead, InfoRow, InputBox, StepTop, joinLabel } from "../../ui/b4";
import { prevView } from "./DocStep";
import { STEP, TOTAL, flow, mk, type P } from "./shared";

/** 은행 · 지역 고르기 시트 — 라디오 줄 + 선택하기 + 닫기 */
export function ChooseSheet({ testId, title, label, items, value, onChange, confirm, close, onClose }: { testId: string; title: string; label: string; items: string[]; value: string; onChange: (v: string) => void; confirm: string; close: string; onClose: () => void }) {
  return (
    <FloatingSheet open onClose={onClose} testId={testId} title={title}
      footer={<><PrimaryBtn testId="sheet-confirm" onClick={onClose}>{confirm}</PrimaryBtn><TextBtn onClick={onClose}>{close}</TextBtn></>}>
      <RadioList value={value} onValueChange={onChange} label={label}>{items.map((b) => <Opt key={b} value={b} title={b} />)}</RadioList>
    </FloatingSheet>
  );
}

/** 정산 계좌 · 소속 기업 · 활동 지역 단계 */
export function InfoStep({ view, d, to }: P) {
  const { T, S } = mk(view);
  const ov = useOverlays("signup-review", view);
  const [bank, setBank] = useState(d.bank);
  const [region, setRegion] = useState(d.region);
  const [acct, setAcct] = useState(d.accountNo);
  const n = STEP[view];
  const back = view === "region" && flow.company ? "company-member" : prevView[view];
  const top = <StepTop title={S("default", "top-bar-title")} progress={S("default", "step-progress", { total: TOTAL, n })} n={n} total={TOTAL} onBack={() => to(back)} />;
  const next = (v: string) => <PrimaryBtn testId="next-step" onClick={() => to(v)}>{T("next-step")}</PrimaryBtn>;
  const regionLabel = S("confirm", "field.region");
  if (view === "account") {
    return (
      <Shell top={top} bar={next("region")}>
        <HeroLead title={T("title")} desc={T("description")} />
        <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
          <PickField label={T("field.bank")} value={bank} testId="bank-select-button" onClick={() => ov.open("bank-select-button")} ariaLabel={joinLabel(T("field.bank"), bank)} />
          <InputBox label={T("field.number")} value={acct} onChange={setAcct} inputMode="numeric" />
          <InputBox mode="readonly" label={T("field.holder")} value={d.holder} />
        </section>
        {ov.active?.id === "bank-sheet" ? <ChooseSheet testId={ov.active.open.waitFor} title={T("bank-sheet.title")} label={T("field.bank")} items={d.banks} value={bank} onChange={setBank} confirm={T("bank-sheet.confirm")} close={T("bank-sheet.close")} onClose={ov.close} /> : null}
      </Shell>
    );
  }
  if (view === "company-member") {
    return (
      <Shell top={top} bar={next("training")}>
        <HeroLead title={T("title")} desc={T("description")} />
        <section className="s-sec b-in" style={{ ["--i" as string]: 1 }}>
          <ul className="s-list"><InfoRow tile="tile-company" title={d.company} meta={T("company-meta")} end={<StatusPill tone="positive">{T("company-badge")}</StatusPill>} /></ul>
        </section>
      </Shell>
    );
  }
  return (
    <Shell top={top} bar={next("confirm")}>
      <HeroLead title={T("title")} desc={T("description")} />
      <section className="i-text b-in" style={{ ["--i" as string]: 1 }}>
        <PickField label={regionLabel} value={region} testId="region-select-button" onClick={() => ov.open("region-select-button")} ariaLabel={joinLabel(regionLabel, region)} />
      </section>
      {ov.active?.id === "region-sheet" ? <ChooseSheet testId={ov.active.open.waitFor} title={T("region-sheet.title")} label={T("region-sheet.title")} items={d.regions} value={region} onChange={setRegion} confirm={T("region-sheet.confirm")} close={T("region-sheet.close")} onClose={ov.close} /> : null}
    </Shell>
  );
}
