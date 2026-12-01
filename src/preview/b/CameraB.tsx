// 시안용 임시 문구 — OPK 카메라(opk-camera) · default / loading / error / locked / processing / mask-failed / review(+가림 팝오버) / video-recording / offline
// 근거 ref: baeminconnect 031(촬영 화면 · 가운데 틀) · toss 019 · toss 020 · tosssecurities 052 · kmong 044(촬영 미리보기)
// 패턴 id: cmp-06 · cmp-04 · cmp-05 · ux-10 · ux-28 · vis-07 · vis-14 · cmp-21 · ux-26
import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { IconClose } from "../shared/icons";
import { Bar, ErrorView, OfflineBanner, Shell, SkelLead } from "./kit";
import { Status } from "./s3kit";
import { LineBtn } from "./btn";
import { stateParam } from "./parts";
import { ct } from "./ct";
import photo from "../shared/assets/photo-pair1-before.jpg";

const Close = () => <button type="button" className="c-x press" aria-label="닫기"><IconClose /></button>;

/** 어두운 촬영 화면 틀 — 위 줄(닫기 · 제목 · 가림 안내) · 가운데 보는 화면 · 아래 셔터 */
function Cam({ title, mask, banner, children, foot, frozen, rec }: { title: string; mask?: string; banner?: React.ReactNode; children?: React.ReactNode; foot: React.ReactNode; frozen?: boolean; rec?: React.ReactNode }) {
  return (
    <div className="b-screen c-cam">
      <header className="c-top">
        <Close />
        <Text as="h1" textStyle="t6Bold" className="c-title">{title}</Text>
        {rec ?? <span className="c-x-gap" />}
      </header>
      {banner}
      <main className="c-view">
        <img className={`c-img${frozen ? " is-frozen" : ""}`} src={photo} alt="" />
        <span className="c-corner is-tl" /><span className="c-corner is-tr" /><span className="c-corner is-bl" /><span className="c-corner is-br" />
        {mask ? <p className="c-mask"><span className="c-mask-dot" aria-hidden="true" /><Text as="span" textStyle="t5Medium">{mask}</Text></p> : null}
        {children}
      </main>
      <footer className="c-foot">{foot}</footer>
    </div>
  );
}

export function CameraB() {
  const st = stateParam("default");
  const t = ct("opk-camera", st);
  const D = ct("opk-camera", "default");
  const [pop, setPop] = useState(new URLSearchParams(window.location.search).get("sheet") === "mask-popover");
  const [on, setOn] = useState(true);
  const slot = "정면";
  const shutter = (label: string) => (
    <>
      <button type="button" className="c-shutter press" aria-label={label}><span /></button>
      <Text as="span" textStyle="t6Bold" className="c-shutter-l">{label}</Text>
    </>
  );
  const light = <header className="s-top"><button type="button" className="b-iconbtn press" aria-label="닫기"><IconClose /></button></header>;

  if (st === "loading") {
    return (
      <Shell top={light} busy label={t("title")}>
        <SkelLead lines={2} />
        <Text as="p" textStyle="t6Bold" color="fg.neutralMuted" className="s3-loadnote">{t("title")}</Text>
      </Shell>
    );
  }
  if (st === "error") {
    return (
      <Shell top={light} bar={<Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">{t("open-settings")}</ActionButton></Bar>}>
        <Status art="state-camera-permission" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "storage-full") {
    return (
      <Shell top={light} bar={<Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">{t("free-up-space", "기기 저장 공간 열기")}</ActionButton></Bar>}>
        <Status art="state-error" title={t("title", "저장 공간이 부족해요")} desc={t("description", "사진을 찍으려면 {needed} 정도 비워 주세요. 이미 찍은 사진은 그대로 있어요", { needed: "200MB" })} />
      </Shell>
    );
  }
  if (st === "locked") {
    return (
      <Shell top={light} bar={<Bar><LineBtn className="cta-56" kind="gray">{t("close-camera")}</LineBtn></Bar>}>
        <Status art="state-locked" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "mask-failed") {
    return (
      <Shell top={light} bar={<Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">{t("retake-photo")}</ActionButton></Bar>}>
        <Status art="state-mask-fail" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "processing") {
    return (
      <Cam title={D("title", "", { slot })} frozen foot={<span className="c-shutter-l" aria-hidden="true" />}>
        <div className="c-proc" role="status">
          <span className="c-spin" aria-hidden="true" />
          <Text as="p" textStyle="t7Bold">{t("title")}</Text>
          <Text as="p" textStyle="t5Regular" className="c-proc-d">{t("description")}</Text>
        </div>
      </Cam>
    );
  }
  if (st === "review") {
    return (
      <div className="b-screen">
        <header className="s-top"><button type="button" className="b-iconbtn press" aria-label="뒤로"><IconClose /></button></header>
        <main className="b-scroll">
          <section className="i-hero b-in">
            <Text as="p" textStyle="t9Bold" className="b-lead-h">{t("title")}</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{t("description")}</Text>
          </section>
          <div className="c-review b-in" style={{ ["--i" as string]: 1 }}>
            <img src={photo} alt="" />
            <button type="button" className={`c-blur is-a${on ? "" : " is-off"}`} aria-pressed={on} aria-label={t("mask-popover.title")} onClick={() => setPop(true)}>
              <span className="c-blur-tag">{on ? t("mask-tag.on", "가림") : t("mask-tag.off", "풀림")}</span>
            </button>
            <button type="button" className="c-blur is-b" aria-pressed aria-label={t("mask-popover.title")} onClick={() => setPop(true)}><span className="c-blur-tag">{t("mask-tag.on", "가림")}</span></button>
            {pop ? (
              <>
                <button type="button" className="k-pop-scrim" aria-label="닫기" onClick={() => setPop(false)} />
                <div className="k-pop c-pop" role="dialog" aria-label={t("mask-popover.title")}>
                  <Text as="p" textStyle="t6Bold" className="k-pop-h">{t("mask-popover.title")}</Text>
                  <Text as="p" textStyle="t5Regular" color="fg.neutral">{t("mask-popover.description")}</Text>
                  <div className="c-pop-btns">
                    <LineBtn kind="gray" onClick={() => setOn(!on)}>{on ? t("mask-popover.release", "가림 풀기") : t("mask-popover.restore", "다시 가리기")}</LineBtn>
                    <LineBtn kind="gray">{t("mask-popover.add")}</LineBtn>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </main>
        <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large">{t("confirm-photo")}</ActionButton></Bar>
      </div>
    );
  }
  if (st === "video-recording") {
    return (
      <Cam title={t("title")} rec={<span className="c-rec"><span className="c-rec-dot" aria-hidden="true" /><Text as="span" textStyle="t6Bold" className="num">{t("elapsed", "", { time: "00:12" })}</Text></span>}
        foot={
          <>
            <button type="button" className="c-shutter is-stop press" aria-label={t("stop-recording")}><span /></button>
            <Text as="span" textStyle="t6Bold" className="c-shutter-l">{t("stop-recording")}</Text>
          </>
        }>
        <p className="c-mask"><span className="c-mask-dot" aria-hidden="true" /><Text as="span" textStyle="t5Medium">{t("description")}</Text></p>
      </Cam>
    );
  }
  const offline = st === "offline";
  return (
    <Cam title={D("title", "", { slot })} mask={D("mask-status")}
      banner={offline ? <div className="c-off" role="status"><Text as="span" textStyle="t5Bold">{t("offline-banner")}</Text><Text as="span" textStyle="t5Regular">{t("description")}</Text></div> : undefined}
      foot={shutter(t("capture-shutter"))} />
  );
}
