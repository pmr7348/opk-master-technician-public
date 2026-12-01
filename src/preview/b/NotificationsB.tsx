// 시안용 임시 문구 — 알림함(notifications) · default(안 읽음 + 읽음) / filter(유형별) / empty / loading / error / offline / pre-approval + action 시트
// 근거 ref: daangn 035(활동 알림 — 위 작은 이름 · 오른쪽 시각 · 본문 두 줄 · 점 세 개 메뉴) · toss 039(행 제목 자체가 핵심 · 날짜 묶음) · tosssecurities 053(탭 밑 날짜 묶음 머리)
// 패턴 id: ux-19 · cmp-22 · tux-07 · tcmp-05 · tvis-02 · vis-12 · tvis-08 · tvis-10
import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { IconChevronRight } from "../shared/icons";
import { Empty, TopBar, g, stateParam } from "./parts";
import { ChipRow, ErrorView, OfflineBanner, PendingReview, Sheet, Shell, SkelList, Toast, useOverlay } from "./kit";

type Kind = "new-order" | "reschedule" | "quote-result" | "settlement";
type N = { id: string; kind: Kind; body: string; time: string; unread: boolean; group: "오늘" | "이전" };
/** DR-46 알림 종류 아이콘 — 새 주문 = 장소 · 일정 변경 = 달력 · 견적 결과 = 줄자 · 정산 = ₩ */
const tileOf: Record<Kind, string> = { "new-order": "tile-place", reschedule: "tile-schedule", "quote-result": "tile-size", settlement: "tile-money" };
const titleOf: Record<Kind, string> = { "new-order": "새 주문이 왔어요", reschedule: "일정 변경 요청이 왔어요", "quote-result": "견적 결과가 나왔어요", settlement: "정산 소식이 있어요" };
const chipOf: Record<Kind, string> = { "new-order": "새 주문", reschedule: "일정", "quote-result": "견적", settlement: "정산" };
const list: N[] = [
  { id: "n1", kind: "new-order", body: "실측 · 분당구 정자동 · 6.4km", time: "6분 전", unread: true, group: "오늘" },
  { id: "n2", kind: "reschedule", body: "11월 14일로 바꿔 달라는 요청이에요", time: "1시간 전", unread: true, group: "오늘" },
  { id: "n3", kind: "settlement", body: "83,500원 정산 소식이에요", time: "3시간 전", unread: false, group: "오늘" },
  { id: "n4", kind: "quote-result", body: "수정구 신흥동 견적 결과를 확인해 주세요", time: "어제", unread: false, group: "이전" },
  { id: "n5", kind: "new-order", body: "시공 · 분당구 서현동 · 3.1km", time: "2일 전", unread: false, group: "이전" },
  { id: "n6", kind: "settlement", body: "126,000원 정산 소식이에요", time: "5일 전", unread: false, group: "이전" },
];
const chips = ["전체", "안 읽음", "새 주문", "일정", "견적", "정산"];

function Item({ n, onMore }: { n: N; onMore: () => void }) {
  return (
    <li className="s-li">
      <button type="button" onContextMenu={(e) => { e.preventDefault(); onMore(); }} className={`s-row n-row press${n.unread ? "" : " is-read"}`} aria-label={`${titleOf[n.kind]}, ${n.body}, ${n.time}. ${n.unread ? "읽지 않은 알림. " : ""}자세히 보기`}>
        <span className="s-tile-wrap"><img className="s-tile" src={g(tileOf[n.kind])} alt="" /></span>
        <span className="s-row-text">
          <Text as="span" textStyle="t6Bold" color={n.unread ? "fg.neutral" : "fg.neutralMuted"}>{titleOf[n.kind]}</Text>
          <Text as="span" textStyle="t5Regular" color={n.unread ? "fg.neutral" : "fg.neutralMuted"} className="n-body">{n.body}</Text>
          <Text as="span" textStyle="t4Regular" color="fg.neutralMuted" className="num">{n.time}</Text>
        </span>
        {n.unread ? <span className="n-dot" role="img" aria-label="읽지 않은 알림" /> : null}
        <IconChevronRight className="b-row-chev s-chev" />
      </button>
    </li>
  );
}

export function NotificationsB() {
  const st = stateParam("default");
  const [chip, setChip] = useState(st === "filter" ? "새 주문" : "전체");
  const [action, setAction] = useOverlay("action");
  const offline = st === "offline";
  /* pv-92 '모두 읽음' — 읽을 알림이 있는 상태(default · filter · marked)에서만. offline 은 막힌 모양, 빈 화면 · 오류 · 불러오는 중 · 심사 전에는 두지 않는다 */
  const canMark = st === "default" || st === "filter" || st === "marked" || st === "offline";
  const top = <TopBar back title="알림" right={canMark ? <button type="button" className="s-textbtn n-mark press" disabled={offline} aria-disabled={offline || undefined}>모두 읽음</button> : undefined} />;

  if (st === "loading") return <Shell top={top} busy label="알림을 불러오는 중"><SkelList title="알림을 불러오고 있어요" rows={5} /></Shell>;
  if (st === "error") return <Shell top={top}><ErrorView title="알림을 불러오지 못했어요" desc="연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요" /></Shell>;
  if (st === "pre-approval") return <Shell top={top}><PendingReview title="승인되면 주문 알림이 와요" desc="심사 결과도 이곳으로 알려 드려요" banner="심사가 진행 중이에요" steps={["사업자 확인", "교육·자격 확인", "정산 계좌 확인"]} cta="심사 이어서 하기" /></Shell>;
  if (st === "empty") {
    return (
      <Shell top={top}>
        <Empty art="empty-notifications" title="새 알림이 없어요" desc="주문과 일정 소식이 오면 여기에 모아 드려요"
          cta={<ActionButton className="cta-56 s-empty-cta" variant="brandSolid" size="large">홈으로 가기</ActionButton>} />
      </Shell>
    );
  }

  const shown = list.filter((n) => chip === "전체" || (chip === "안 읽음" ? n.unread : chipOf[n.kind] === chip));
  const groups = (["오늘", "이전"] as const).map((gname) => [gname, shown.filter((n) => n.group === gname)] as const).filter(([, l]) => l.length);
  const unreadN = list.filter((n) => n.unread).length;

  return (
    <div className="b-screen">
      {top}
      {offline ? <OfflineBanner title="인터넷이 끊겼어요" desc="마지막으로 불러온 알림이에요" /> : null}
      <div className="k-chips-scroll"><ChipRow items={chips} on={chip} onPick={setChip} label="알림 종류" /></div>
      <main className="b-scroll">
        {groups.length === 0 ? (
          <Text as="p" textStyle="t6Bold" color="fg.neutralMuted" className="s-none n-grp">이 종류의 알림은 없어요</Text>
        ) : groups.map(([gname, l], i) => (
          <section className="s-sec b-in" key={gname} style={{ ["--i" as string]: i }}>
            <div className="s-band">
              <Text as="h2" textStyle="t7Bold">{gname}</Text>
              {gname === "오늘" && chip === "전체" ? <Text as="span" textStyle="t5Medium" color="fg.neutralMuted" className="num">{`안 읽은 알림 ${unreadN}건`}</Text> : null}
            </div>
            <ul className="s-list">{l.map((n) => <Item key={n.id} n={n} onMore={() => setAction(true)} />)}</ul>
          </section>
        ))}
        <div className="b-scroll-end" />
      </main>
      <Sheet open={action} onOpenChange={setAction} title="이 알림을" confirm="읽음으로 표시" reset="삭제하기" close="닫기" />
      {st === "marked" ? <Toast>모두 읽음으로 표시했어요</Toast> : null}
    </div>
  );
}
