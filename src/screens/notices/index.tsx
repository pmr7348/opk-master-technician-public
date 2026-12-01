import { useState } from "react";
import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { go, goBack } from "../../lib/nav";
import { Shell } from "../../ui/Shell";
import { PrimaryBtn } from "../../ui/btn";
import { Pill, Row, TopBar } from "../../ui/b3";
import { ChipRow, ErrorScreen, OfflineBanner, SkelRows, Status, useKept } from "../../ui/b6";

type N = { id: number; title: string; date: string; category: string; pinned?: boolean; unread?: boolean; body: string[] };
const TABS = ["all", "service", "policy", "training", "settlement"];
/** 분류별 앞 그림 — 분류가 아이콘으로 읽힌다 (fq-ui-23) */
const CAT_TILE: Record<string, string> = { service: "tile-doc", policy: "tile-shield", training: "tile-certificate", settlement: "tile-money" };

/** 공지사항 — 분류 칩 · 고정(중요) 공지 · 안 읽음 점 · 공지 상세 (default · notice-detail · loading · empty · error · offline). 정본 시안 NewB Notices 를 그대로 옮김 */
export function Notices({ view, data, onView }: { view: string; data: ScreenResponse; onView?: (v: string) => void }) {
  setVars(data.vars);
  const list = ((data.data as unknown as { list?: N[] }).list ?? []) as N[];
  const T = (k: string, v?: Record<string, string | number>) => t(`screens.notices.${view}.${k}`, v);
  const D = (k: string, v?: Record<string, string | number>) => t(`screens.notices.default.${k}`, v);
  const [tab, setTab] = useState("all");
  const [picked, setPicked] = useKept("opk.notice", 1);
  const top = <TopBar title={D("top-bar-title")} onBack={() => goBack("my-page")} />;

  if (view === "loading") return <Shell top={top} busy label={T("title")}><SkelRows label={T("title")} rows={5} /></Shell>;
  if (view === "error") return <ErrorScreen top={top} title={T("title")} desc={T("description")} retry={T("retry")} />;
  if (view === "empty") {
    return (
      <Shell top={top}>
        <Status art="empty-notices" title={T("title")} desc={T("description")}><PrimaryBtn className="s-empty-cta" testId="open-home" onClick={() => go("home")}>{T("open-home")}</PrimaryBtn></Status>
      </Shell>
    );
  }
  if (view === "notice-detail") {
    const n = list.find((x) => x.id === picked) ?? list[0];
    if (!n) return <Shell top={top}>{null}</Shell>;
    return (
      <Shell top={<TopBar title={T("top-bar-title")} onBack={() => onView?.("default")} />}
        bar={<PrimaryBtn testId="back-to-list" onClick={() => onView?.("default")}>{T("back-to-list")}</PrimaryBtn>}>
        <section className="n-detail b-in">
          <span className="n-detail-meta">
            <Pill tone="neutral">{T("notice-category", { category: D(`tab.${n.category}`) })}</Pill>
            <Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="num">{T("notice-date", { date: n.date })}</Text>
          </span>
          <Text as="h2" textStyle="t9Bold" className="b-lead-h">{T("notice-title", { title: n.title })}</Text>
          {n.body.map((b) => <Text key={b} as="p" textStyle="t5Regular" color="fg.neutral">{T("notice-body", { body: b })}</Text>)}
        </section>
      </Shell>
    );
  }
  const shown = list.filter((n) => tab === "all" || n.category === tab);
  return (
    <Shell top={top} banner={view === "offline" ? <OfflineBanner title={T("offline-banner")} desc={T("description")} /> : undefined}>
      <ChipRow label={D("tab-group.aria")} chipAria={(label, on) => D(on ? "tab.aria-on" : "tab.aria-off", { label })} items={TABS.map((k) => [k, D(`tab.${k}`)] as [string, string])} on={tab} onPick={setTab} />
      <section className="s-sec b-in">
        <ul className="s-list">
          {shown.map((n) => (
            <Row key={n.id} tile={CAT_TILE[n.category] ?? "tile-notice"} testId={`notice-row-${n.id}`} aria={D("notice-row.aria", { title: n.title, date: n.date })}
              title={n.title}
              meta={D("notice-row.date", { date: n.date })}
              end={n.pinned || n.unread ? <>{n.pinned ? <Pill tone="brand">{D("pinned-badge")}</Pill> : null}{n.unread ? <span className="n-unread" role="img" aria-label={D("unread-dot")} /> : null}</> : undefined}
              onClick={() => { setPicked(n.id); onView?.("notice-detail"); }} />
          ))}
        </ul>
      </section>
    </Shell>
  );
}
