// 시안용 임시 문구 — 마이(my-page) · default / company(기업 소속) / new-master(신규 기사 · 게이지) / loading / error / offline / pre-approval + logout 확인 창
// 근거 ref: baeminconnect 024(큰 이름 + 두 숫자 · 메뉴 행 + 꺾쇠) · 025(메뉴 목록) · 028(기록 — 숫자 큰 글자) · kmong 038(프로필 위 + 연회색 두 칸 + 활동 정보) · toss 039(행 + 꺾쇠)
// 패턴 id: ux-16 · ux-17 · ux-18 · cmp-09 · tvis-02 · vis-12 · tvis-08 · tvis-10
import { Text } from "@seed-design/react";
import { ct } from "./ct";
import { Pill, Row, TopBar, g, stateParam } from "./parts";
import logoutTile from "../shared/assets/tile-logout.svg";
import { Confirm, Problem, ErrorView, OfflineBanner, PendingReview, Shell, SkelList, SkelLead, sheetParam, type TabId } from "./kit";

const Gauge = ({ on, total, title, foot, img }: { on: number; total: number; title: string; foot: [string, string]; img?: string }) => (
  <section className="m-gauge b-in" style={{ ["--i" as string]: 1 }} aria-label={title}>
    <div className="m-gauge-head">
      {img ? <img src={img} alt="" /> : null}
      <Text as="p" textStyle="t6Bold">{title}</Text>
    </div>
    <div className="m-bar" role="img" aria-label={`${total}칸 중 ${on}칸`}>{Array.from({ length: total }).map((_, i) => <i key={i} className={i < on ? "on" : ""} />)}</div>
    <div className="m-gauge-foot"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{foot[0]}</Text><Text as="span" textStyle="t5Medium" className="num">{foot[1]}</Text></div>
  </section>
);

export function MyPageB() {
  const st = stateParam("default");
  const tab: TabId = "my";
  const top = <TopBar title="마이" />;
  const offline = st === "offline";
  const company = st === "company";
  const master = st === "new-master";
  const pend = st === "pending-submit";
  const M = ct("my-page", "pending-submit");
  if (st === "loading") {
    return (
      <Shell top={top} tab={tab} busy label="내 정보를 불러오는 중">
        <section className="m-prof" aria-hidden="true"><span className="m-ava" /><SkelLead lines={2} /></section>
        <SkelList title="내 정보를 불러오고 있어요" rows={4} />
      </Shell>
    );
  }
  if (st === "error") return <Shell top={top} tab={tab}><ErrorView title="내 정보를 불러오지 못했어요" desc="연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요" /></Shell>;
  if (st === "pre-approval") return <Shell top={top} tab={tab}><PendingReview title="승인되면 모든 메뉴를 쓸 수 있어요" desc="심사가 끝나는 대로 알려 드릴게요" banner="심사가 진행 중이에요" steps={["사업자 확인", "교육·자격 확인", "정산 계좌 확인"]} cta="심사 이어서 하기" /></Shell>;

  return (
    <Shell top={top} tab={tab} banner={offline ? <OfflineBanner title="인터넷이 끊겼어요" desc="마지막으로 불러온 정보예요" /> : undefined}>
      {/* 프로필 — 큰 이름 + 등급 칩 (raw 024 · 038) */}
      <section className="m-prof b-in">
        <span className="m-ava"><img src={g("tile-person")} alt="김도어 기사님 프로필" /></span>
        <div className="m-prof-text">
          <Text as="p" textStyle="t9Bold">김도어 기사님</Text>
          {master ? <Pill tone="brand">신규 기사님이에요</Pill> : <Pill tone="neutral">등급 B</Pill>}
        </div>
      </section>
      {company ? (
        <p className="m-co b-in"><img src={g("tile-company")} alt="" /><Text textStyle="t5Regular">한솔도어 소속이에요</Text></p>
      ) : (
        <section className="m-stats b-in" style={{ ["--i" as string]: 1 }} aria-label="이번 달 요약">
          <div className="m-stat"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">이번 달 마친 작업</Text><Text as="span" textStyle="t8Bold" className="num">{master ? "1건" : "4건"}</Text></div>
          <div className="m-stat"><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">이번 달 받은 돈</Text><Text as="span" textStyle="t8Bold" className="num">{master ? "0원" : "224,000원"}</Text></div>
        </section>
      )}
      {pend ? <div className="n-pend"><Problem>{M("pending-banner", "", { n: 2 })}</Problem></div> : null}
      {master ? <Gauge on={1} total={5} title="신규 기사 기간이 24일, 4건 남았어요" foot={["지금까지", "1건 / 5건"]} img="/assets/2d-v2/tile-clock.svg" /> : null}
      {!master && !company ? <Gauge on={4} total={6} title="다음 등급까지 2건 남았어요" foot={["등급 B", "등급 A"]} img="/assets/2d-v2/tile-certificate.svg" /> : null}
      <div className="s-gap" />
      <section className="s-sec m-menu b-in" style={{ ["--i" as string]: 2 }}>
        <ul className="s-list">
          {!company ? <Row tile="tile-money" title="정산" aria="정산 열기" /> : null}
          <Row tile="tile-certificate" title="교육·자격" aria="교육·자격 열기" />
          <Row tile="tile-place" title="내 활동 설정" aria="내 활동 설정 열기" />
          <Row tile="tile-notice" title={M("menu.notices")} aria={`${M("menu.notices")} 열기`} go="?screen=notices" />
          <Row tile="tile-settings" title={M("menu.app-settings")} aria={`${M("menu.app-settings")} 열기`} go="?screen=app-settings" />
          <Row tile="tile-support" title="운영팀에 문의하기" aria="운영팀에 문의하기 열기" go="?screen=support" />
        </ul>
      </section>
      <div className="s-gap" />
      <section className="s-sec m-menu m-logout">
        <ul className="s-list"><Row tile={logoutTile} title="로그아웃" chev={false} aria="로그아웃" /></ul>
      </section>
      {sheetParam() === "logout-pending-dialog" ? <Confirm title={M("logout-pending-dialog.title")} desc={M("logout-pending-dialog.description", "", { n: 2 })} yes={M("logout-pending-dialog.cancel")} no={M("logout-pending-dialog.confirm")} tone="brand" /> : null}
      {sheetParam() === "logout" || sheetParam() === "logout-dialog" ? <Confirm title="로그아웃할까요?" desc="다시 로그인하려면 인증번호가 필요해요" yes="로그아웃" no="취소" tone="brand" /> : null}
    </Shell>
  );
}
