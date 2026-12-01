import { useState } from "react";
import { Text, ActionButton } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { has, setVars, t } from "../../lib/content";
import { go } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { OfflineBanner } from "../../ui/StatusScreen";
import { LineBtn, PrimaryBtn, TextBtn } from "../../ui/btn";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { FloatingSheet } from "../../components/custom/FloatingSheet";
import { Empty, ErrorView, Opt, PendingReview, Pill, Row, SkelList, TopBar, splitMeta, tileOfKind } from "../../ui/b3";
import { RadioList, TabBarSeed } from "../../ui/seed";


type Tab = "ongoing" | "done" | "gave-up";
type Item = {
  id: string; kind: string; work: string; area: string; date: string; door: string;
  badge?: string; tone?: "neutral" | "warning"; step?: string; as?: boolean; amount?: string; pay?: "scheduled" | "paid"; passed?: boolean; reason?: string; state?: string; pick?: string;
};
type D = { ongoing: Item[]; done: Item[]; gaveUp: Item[]; kinds: { id: string; title: string }[] };

const TABS: Tab[] = ["ongoing", "done", "gave-up"];
const ALL = "all";
const ALL_KEY = "screens.job-list.default.filter-all";

/** 작업 목록 — 상태 탭(+개수) + 작업 줄 (진행 중 · 완료 · 포기 · 빈 · 끊김 · 승인 전) + 걸러 보기 시트. 정본 시안 JobListB 를 그대로 옮김 */
export function JobList({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const base = `screens.job-list.${view}`;
  const def = "screens.job-list.default";
  const own = (k: string) => has(`${base}.${k}`);
  const K = (k: string) => (own(k) ? `${base}.${k}` : `${def}.${k}`);
  const T = (k: string, v?: Record<string, string | number>) => t(K(k), v);
  const ov = useOverlays("job-list", view);
  const [tab, setTab] = useState<Tab>(view === "tab-done" ? "done" : view === "tab-gave-up" ? "gave-up" : "ongoing");
  const [kind, setKind] = useState(ALL);
  const [pick, setPick] = useState(ALL);
  const kindTitle = (id: string) => (id === ALL ? t(ALL_KEY) : d.kinds.find((k) => k.id === id)?.title ?? id);

  /* DR-62 거름 = 아이콘 + 지금 거름 글자 */
  const top = (
    <TopBar title={T("top-bar-title")} right={
      <ActionButton variant="ghost" size="medium" className="s-filterbtn" aria-haspopup="dialog" aria-label={t(`${def}.filter-button.aria`, { kind: kindTitle(kind) })} data-testid="filter-button" onClick={() => { setPick(kind); ov.open("filter-button"); }}>
        <OpkIcon name="filter" /><span>{kind === ALL ? t(`${def}.filter-button`) : kindTitle(kind)}</span><OpkIcon name="chevron-down" />
      </ActionButton>} />
  );

  if (view === "loading") return <Shell top={top} tab="job-list" busy label={T("title")}><SkelList title={T("title")} rows={5} /></Shell>;
  if (view === "error") return <Shell top={top} tab="job-list"><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;
  if (view === "pre-approval") {
    return <Shell top={top} tab="job-list"><PendingReview base={base} doneCount={1} steps={["business", "training", "account"]} onContinue={() => go("signup-review", "training")} /></Shell>;
  }

  const lists: Record<Tab, Item[]> = { ongoing: view === "empty" ? [] : d.ongoing, done: d.done, "gave-up": d.gaveUp };
  const base0 = lists[tab];
  const rows = kind === ALL ? base0 : base0.filter((j) => (kind === "as" ? j.as : j.kind === kind));
  const label = (x: Tab) => t(`${def}.tab.${x}`);
  const payTone = (p: string) => (p === "paid" ? "positive" : "neutral");

  const sub = (j: Item) => {
    if (tab === "ongoing") {
      return (
        <span className="s-sub-line">
          <Pill tone={j.tone ?? "neutral"} warn={j.tone === "warning"}>{t(`screens.job-detail.${j.badge ?? "default"}.state-badge`)}</Pill>
          {j.step ? <Text as="span" textStyle="t5Medium" color="fg.neutral" className="num">{t(`${def}.job-row.step`, { step: j.step })}</Text> : null}
        </span>
      );
    }
    if (tab === "gave-up" && j.reason) return <Text as="span" textStyle="t5Regular" color="fg.neutral">{t("screens.job-list.tab-gave-up.gave-up-reason", { reason: j.reason })}</Text>;
    if (tab === "done" && j.passed) return <Text as="span" textStyle="t5Regular" color="fg.neutral">{t("screens.job-detail.quote-expired.task-description")}</Text>;
    return undefined;
  };

  const tabsEl = (
    <TabBarSeed value={tab} onValueChange={(v) => setTab(v as typeof tab)} label={t(`${def}.tab-list.aria`)}
      items={TABS.map((x) => ({ id: x, testId: `tab-${x}`, label: <>{label(x)} <span className="num s-tab-n">{lists[x].length}</span></> }))} />
  );

  return (
    <Shell top={top} tab="job-list"
      banner={<>{view === "offline" ? <OfflineBanner title={T("offline-banner")} desc={T("description")} testId="offline-banner" /> : null}{tabsEl}</>}
      overlay={
        <FloatingSheet open={ov.active?.id === "filter-sheet"} onClose={ov.close} testId="filter-sheet" title={t(`${def}.filter-sheet.title`)}
          footer={<>
            <PrimaryBtn testId="filter-confirm" onClick={() => { setKind(pick); ov.close(); }}>{t(`${def}.filter-sheet.confirm`)}</PrimaryBtn>
            <LineBtn kind="gray" testId="filter-reset" onClick={() => setPick(ALL)}>{t(`${def}.filter-sheet.reset`)}</LineBtn>
            <TextBtn onClick={ov.close}>{t(`${def}.filter-sheet.close`)}</TextBtn>
          </>}>
          <RadioList value={pick} onValueChange={setPick}>
            {[{ id: ALL, title: kindTitle(ALL) }, ...d.kinds].map((k) => <Opt key={k.id} value={k.id} title={k.title} meta={k.id === ALL ? t(`${def}.filter-all-meta`) : undefined} />)}
          </RadioList>
        </FloatingSheet>
      }>
      {rows.length === 0 ? (
        <Empty art="empty-jobs" title={view === "empty" ? t("screens.job-list.empty.title") : t(`${def}.filtered-empty.title`)} desc={view === "empty" ? t("screens.job-list.empty.description") : t(`${def}.filtered-empty.description`)}
          cta={<PrimaryBtn className="s-empty-cta" testId="view-new-orders" onClick={() => go("home")}>{t("screens.job-list.empty.view-new-orders")}</PrimaryBtn>} />
      ) : (
        <section className="s-sec b-in" key={tab}>
          {tab === "done" ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="s-lead">{t("screens.job-list.tab-done.title")}</Text> : null}
          {tab === "gave-up" ? <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="s-lead">{t("screens.job-list.tab-gave-up.title")}</Text> : null}
          <ul className="s-list">
            {rows.map((j) => {
              const v = { work: j.work, area: j.area, date: j.date, door: j.door };
              const aria = j.as ? [[j.work, j.area, j.date].join(", "), T("open-as-request")].join(". ") : T("job-row.aria", v);
              return (
                <Row key={j.id} tile={tileOfKind(j.kind)} testId={j.as ? "open-as-request" : "job-row"} onClick={() => go("job-detail", j.state ?? (j.as ? "as-scheduled" : "default"), j.pick)}
                  title={T("job-row.title", v)} meta={splitMeta(T("job-row.meta", v))} sub={sub(j)} aria={aria}
                  end={j.amount && j.pay ? (
                    /* DR-45 돈 = 정산 상태 칩 + 같은 표기 */
                    <span className="s-amt-col">
                      <Text as="span" textStyle="t6Bold" className="num">{t("screens.settlement.default.settlement-row.amount", { amount: j.amount })}</Text>
                      <Pill tone={payTone(j.pay)}>{j.pay === "paid" ? t(`${def}.job-row.status.paid`) : t(`screens.settlement.default.status.${j.pay}`)}</Pill>
                    </span>
                  ) : undefined} />
              );
            })}
          </ul>
        </section>
      )}
    </Shell>
  );
}
