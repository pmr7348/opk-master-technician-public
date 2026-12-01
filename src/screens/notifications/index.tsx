import { useState } from "react";
import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { go, goBack } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { OfflineBanner } from "../../ui/StatusScreen";
import { LineBtn, PrimaryBtn, TextBtn } from "../../ui/btn";
import { g } from "../../ui/parts";
import { FloatingSheet } from "../../components/custom/FloatingSheet";
import { ToastPill } from "../../components/custom/ToastPill";
import { Band } from "../../ui/b5";
import { IconBtn } from "../../ui/seed";
import { ActionButton } from "@seed-design/react";
import { Empty, ErrorView, PendingReview, SkelList, TopBar } from "../../ui/b3";
import { Chips, MoreIcon, keysOf } from "../../ui/b5";

type Kind = "new-order" | "reschedule" | "quote-result" | "quote-paid" | "quote-expired" | "settlement" | "settlement-paid" | "settlement-hold";
type N = { id: string; group: "today" | "before"; kind: Kind; work?: string; area?: string; distance?: string; date?: string; amount?: string; pick?: string; state?: string; time: string; unread: boolean };
type D = { items: N[]; review: string[]; reviewCurrent: number };

/** DR-46 알림 종류 아이콘 — 새 주문 = 장소 · 일정 변경 = 달력 · 견적 결과 = 줄자 · 정산 = ₩ */
const TILE: Record<Kind, string> = { "new-order": "tile-place", reschedule: "tile-schedule", "quote-result": "tile-size", "quote-paid": "tile-size", "quote-expired": "tile-size", settlement: "tile-money", "settlement-paid": "tile-money", "settlement-hold": "tile-money" };
/** 종류 칩 — 같은 갈래(견적 3가지 · 정산 3가지)는 한 칩 */
const CAT = (k: Kind) => (k.startsWith("settlement") ? "settlement" : k.startsWith("quote") ? "quote-result" : k);
/** 알림을 누르면 가는 화면 — flows.md 알림 시나리오 (새 주문 → offer-preview · 일정 · 견적 → job-detail · 정산 → settlement-detail) */
const TARGET: Record<Kind, [string, string]> = { "new-order": ["offer-preview", "default"], reschedule: ["job-detail", "flag-reschedule"], "quote-result": ["job-detail", "install-offer"], "quote-paid": ["job-detail", "install-offer"], "quote-expired": ["job-detail", "quote-expired"], settlement: ["settlement-detail", "default"], "settlement-paid": ["settlement-detail", "paid"], "settlement-hold": ["settlement-detail", "on-hold"] };
const CHIPS = ["all", "unread", "new-order", "reschedule", "quote-result", "settlement"];

/** 알림함 — 종류 칩 + 알림 줄(안 읽음 점 · 오른쪽 위 메뉴) + 알림 메뉴 시트. 정본 시안 NotificationsB 를 그대로 옮김 */
export function Notifications({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const { T, def } = keysOf("notifications", view);
  const ov = useOverlays("notifications", view);
  const [chip, setChip] = useState("all");
  const [items, setItems] = useState(d.items ?? []);
  const [target, setTarget] = useState<string | null>(null);
  const [marked, setMarked] = useState(false);
  const offline = view === "offline";
  const sel = items.find((n) => n.id === target);

  /* pv-92 '모두 읽음' — 읽을 알림이 있는 상태(default · offline)에서만. offline 은 막힌 모양 · 빈 화면 · 오류 · 불러오는 중 · 심사 전에는 두지 않는다 */
  const canMark = view === "default" || view === "offline";
  const top = (
    <TopBar title={T("top-bar-title")} onBack={goBack}
      right={<>{canMark ? <ActionButton variant="ghost" size="medium" className="n-mark" disabled={offline} aria-disabled={offline || undefined} data-testid="mark-all-read" onClick={() => { setItems(items.map((n) => ({ ...n, unread: false }))); setMarked(true); setTimeout(() => setMarked(false), 2600); }}>{T("mark-all-read")}</ActionButton> : null}
        <IconBtn label={t(`${def}.settings-aria`)} testId="open-notification-settings" onClick={() => go("app-settings")} svg={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" /></svg>} /></>} />
  );

  if (view === "loading") return <Shell top={top} busy label={T("title")}><SkelList title={T("title")} rows={5} /></Shell>;
  if (view === "error") return <Shell top={top}><ErrorView title={T("title")} desc={T("description")} retry={T("retry")} /></Shell>;
  if (view === "pre-approval") return <Shell top={top}><PendingReview base="screens.notifications.pre-approval" doneCount={d.reviewCurrent} steps={d.review} onContinue={() => go("signup-review", "training")} /></Shell>;
  if (view === "empty") {
    return (
      <Shell top={top}>
        <Empty art="empty-notifications" title={T("title")} desc={T("description")}
          cta={<PrimaryBtn className="s-empty-cta" testId="open-home" onClick={() => go("home")}>{T("open-home")}</PrimaryBtn>} />
      </Shell>
    );
  }

  const valsOf = (n: N) => ({ work: n.work ?? "", area: n.area ?? "", distance: n.distance ?? "", date: n.date ?? "", amount: n.amount ?? "" });
  const bodyOf = (n: N) => t(`${def}.type.${n.kind}.body`, valsOf(n));
  const shown = items.filter((n) => chip === "all" || (chip === "unread" ? n.unread : CAT(n.kind) === chip));
  const open = (n: N) => { setItems(items.map((x) => (x.id === n.id ? { ...x, unread: false } : x))); n.pick && n.state ? go("job-detail", n.state, n.pick) : go(TARGET[n.kind][0], TARGET[n.kind][1]); };
  const chipItems = CHIPS.map((id) => ({ id, label: T(`filter.${id}`) }));
  const unreadN = items.filter((n) => n.unread).length;
  const groups = (["today", "before"] as const).map((gk) => [gk, shown.filter((n) => n.group === gk)] as const).filter(([, l]) => l.length);

  return (
    <Shell top={top}
      banner={<>
        {offline ? <OfflineBanner title={T("offline-banner")} desc={T("description")} testId="offline-banner" /> : null}
        <div className="k-chips-scroll"><Chips items={chipItems} on={chip} onPick={setChip} label={T("filter-group.aria")} /></div>
      </>}
      overlay={<>
        {marked ? <ToastPill message={T("mark-all-read.done")} testId="mark-all-read-toast" /> : null}
        <FloatingSheet open={ov.active?.id === "notification-action-sheet"} onClose={ov.close} testId="notification-action-sheet" title={t(`${def}.notification-action-sheet.title`)}
          footer={<>
            <PrimaryBtn testId="sheet-mark-read" onClick={() => { if (sel) setItems(items.map((x) => (x.id === sel.id ? { ...x, unread: false } : x))); ov.close(); }}>{t(`${def}.notification-action-sheet.mark-read`)}</PrimaryBtn>
            <LineBtn kind="gray" className="cta-56" testId="sheet-delete" onClick={() => { if (sel) setItems(items.filter((x) => x.id !== sel.id)); ov.close(); }}>{t(`${def}.notification-action-sheet.delete`)}</LineBtn>
            <TextBtn onClick={ov.close}>{t(`${def}.notification-action-sheet.close`)}</TextBtn>
          </>} />
      </>}>
      <span className="b5-mark" aria-hidden="true" />
      {shown.length === 0 ? (
        <Text as="p" textStyle="t6Bold" color="fg.neutralMuted" className="n-none">{T("filter-empty")}</Text>
      ) : groups.map(([gk, list], gi) => (
        <section className="s-sec b-in" key={gk} style={{ ["--i" as string]: gi }}>
          <Band aside={gk === "today" && chip === "all" ? T("unread-count", { n: unreadN }) : undefined}>{T(`group.${gk}`)}</Band>
          <ul className="s-list">
            {list.map((n) => {
              const i = shown.indexOf(n);
              const title = t(`${def}.type.${n.kind}`, valsOf(n));
              const time = t(`${def}.notification-row.time`, { time: n.time });
              return (
                <li className="s-li n-li" key={n.id}>
                  <button type="button" className={`s-row n-row press${n.unread ? "" : " is-read"}`} data-testid={i === 0 ? "open-notification-target" : "notification-row"}
                    onContextMenu={(e) => { e.preventDefault(); setTarget(n.id); ov.open("notification-more-button"); }}
                    onClick={() => open(n)}
                    aria-label={t(`${def}.notification-row.aria`, { title, body: bodyOf(n), time: n.time })}>
                    <span className="s-tile-wrap"><img className="s-tile" src={g(TILE[n.kind])} alt={""} /></span>
                    <span className="s-row-text">
                      <span className="n-title"><Text as="span" textStyle="t6Bold" color={n.unread ? "fg.neutral" : "fg.neutralMuted"}>{title}</Text></span>
                      <Text as="span" textStyle="t5Regular" color={n.unread ? "fg.neutral" : "fg.neutralMuted"} className="n-body">{bodyOf(n)}</Text>
                      <Text as="span" textStyle="t4Regular" color="fg.neutralMuted" className="num">{time}</Text>
                    </span>
                    {n.unread ? <span className="n-dot" role="img" aria-label={t(`${def}.unread-dot`)} /> : null}
                  </button>
                  <button type="button" className="n-more press" aria-label={t(`${def}.notification-action-sheet.title`)} aria-haspopup="dialog" data-testid={i === 0 ? "notification-more-button" : undefined}
                    onClick={() => { setTarget(n.id); ov.open("notification-more-button"); }}><MoreIcon /></button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </Shell>
  );
}
