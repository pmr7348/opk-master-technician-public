// 시안용 임시 문구 — OPK 카메라(opk-camera) · default / loading / error / locked / processing / mask-failed / review(+가림 팝오버) / video-recording / offline
// 근거 ref: baeminconnect 031(촬영 화면 · 가운데 틀) · toss 019 · toss 020 · tosssecurities 052 · kmong 044(촬영 미리보기)
// 패턴 id: cmp-06 · cmp-04 · cmp-05 · ux-10 · ux-28 · vis-07 · vis-14 · cmp-21 · ux-26
import { useEffect, useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { OpkIcon } from "../../components/custom/OpkIcon";
import { Bar, Shell } from "./kit";
import { Status } from "./s3kit";
import { LineBtn, TextBtn } from "../btn";
import { IconBtn } from "../seed";
import { FloatingSheet } from "../../components/custom/FloatingSheet";
import { stateParam } from "./parts";
import { showToast } from "../../lib/toast";
import { ct, cm } from "./ct";
import { armCamera, camCtx, confirmShot, disarm, exitCamera, goState, isArmed } from "./flow";
const photo = "/assets/photos/photo-pair1-before.jpg";

const Close = ({ onClick }: { onClick?: () => void }) => <IconBtn label={cm("button.close")} testId="close-camera" className="c-x" onClick={onClick} svg={<OpkIcon name="close" />} />;

/** 어두운 촬영 화면 틀 — 위 줄(닫기 · 제목 · 가림 안내) · 가운데 보는 화면 · 아래 셔터 */
function Cam({ title, mask, banner, children, foot, frozen, rec, onClose }: { onClose?: () => void; title: string; mask?: string; banner?: React.ReactNode; children?: React.ReactNode; foot: React.ReactNode; frozen?: boolean; rec?: React.ReactNode }) {
  return (
    <div className="b-screen c-cam">
      <header className="c-top">
        <Close onClick={onClose} />
        <Text as="h1" textStyle="t6Bold" className="c-title">{title}</Text>
        {rec ?? <span className="c-x-gap" />}
      </header>
      {banner}
      <main className="c-view">
        <img className={`c-img${frozen ? " is-frozen" : ""}`} src={photo} alt={""} />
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
  const [off, setOff] = useState<string[]>([]);   // 가림을 푼 상자 이름들
  const [sel, setSel] = useState("a");              // 방금 누른 상자
  const [extra, setExtra] = useState(0);
  const MAX_EXTRA = 3;                              // 빈 자리(세 곳)만큼만 — 다 차면 [가릴 곳 추가] 잠금
  const isOn = (id: string) => !off.includes(id);
  const press = (id: string) => { setSel(id); setPop(true); };
  const slot = cm("photo-guide.slot.front");
  const cc = camCtx();
  const close = () => exitCamera(cc.ret);
  const snap = () => { armCamera(); goState("processing"); };
  // 셔터 뒤 가림 처리 중 → 확인 화면으로 저절로 (주소로 직접 연 처리 중 화면은 머문다)
  useEffect(() => {
    if (st !== "processing" || !isArmed()) return;
    const id = window.setTimeout(() => { disarm(); goState("review"); }, 1400);
    return () => window.clearTimeout(id);
  }, [st]);
  const shutter = (label: string) => (
    <>
      <button type="button" className="c-shutter press" aria-label={label} data-testid="capture-shutter" onClick={snap}><span /></button>
      <Text as="span" textStyle="t6Bold" className="c-shutter-l">{label}</Text>
    </>
  );
  const light = <header className="s-top"><IconBtn label={cm("button.close")} testId="close-camera" onClick={close} svg={<OpkIcon name="close" />} /></header>;

  if (st === "loading") {
    /* 어두운 카메라 바탕 뼈대 — 사진 틀 + 모서리 + 셔터 자리 (rv-122) */
    return (
      <div className="b-screen c-cam" aria-busy="true">
        <header className="c-top"><Close onClick={close} /><span className="c-x-gap" /></header>
        <main className="c-view c-load" role="status" aria-label={t("title")}>
          <span className="c-corner is-tl" /><span className="c-corner is-tr" /><span className="c-corner is-bl" /><span className="c-corner is-br" />
          <span className="c-spin" aria-hidden="true" />
          <Text as="p" textStyle="t5Regular" className="c-proc-d c-load-note">{t("title")}</Text>
        </main>
        <footer className="c-foot"><span className="c-load-shutter" aria-hidden="true" /><Text as="span" textStyle="t6Bold" className="c-shutter-l is-ghost" aria-hidden="true">{D("capture-shutter")}</Text></footer>
      </div>
    );
  }
  if (st === "error") {
    return (
      <Shell top={light} bar={<Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" data-testid="open-settings" onClick={() => showToast("device-settings")}>{t("open-settings")}</ActionButton></Bar>}>
        <Status art="state-camera-permission" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "storage-full") {
    return (
      <Shell top={light} bar={<Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" data-testid="free-up-space" onClick={() => showToast("storage-settings")}>{t("free-up-space", "")}</ActionButton></Bar>}>
        <Status art="state-storage-full" title={t("title", "")} desc={t("description", "", { needed: "200MB" })} />
      </Shell>
    );
  }
  if (st === "locked") {
    return (
      <Shell top={light} bar={<Bar><LineBtn className="cta-56" kind="gray" testId="close-camera-button" onClick={close}>{t("close-camera")}</LineBtn></Bar>}>
        <Status art="state-locked" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "mask-failed") {
    return (
      <Shell top={light} bar={<Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" data-testid="retake-photo" onClick={() => goState("default")}>{t("retake-photo")}</ActionButton></Bar>}>
        <Status art="state-mask-fail" title={t("title")} desc={t("description")} />
      </Shell>
    );
  }
  if (st === "processing") {
    return (
      <Cam title={D("title", "", { slot })} onClose={close} frozen foot={<><span className="c-load-shutter is-blank" aria-hidden="true" /><Text as="span" textStyle="t6Bold" className="c-shutter-l is-ghost" aria-hidden="true">{D("capture-shutter")}</Text></>}>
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
        <header className="s-top"><IconBtn label={cm("button.back")} testId="back-button" onClick={() => goState("default")} svg={<OpkIcon name="close" />} /></header>
        <main className="b-scroll">
          <section className="i-hero b-in">
            <Text as="p" textStyle="t9Bold" className="b-lead-h">{t("title")}</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{t("description")}</Text>
          </section>
          <div className="c-review b-in" style={{ ["--i" as string]: 1 }}>
            <img src={photo} alt={""} />
            <button type="button" data-testid="mask-region" className={`c-blur is-a${isOn("a") ? "" : " is-off"}${pop && sel === "a" ? " is-press" : ""}`} aria-pressed={isOn("a")} aria-label={t("mask-popover.title")} onClick={() => press("a")}>
              <span className="c-blur-tag">{isOn("a") ? t("mask-tag.on", "") : t("mask-tag.off", "")}</span>
            </button>
            <button type="button" className={`c-blur is-b${isOn("b") ? "" : " is-off"}${pop && sel === "b" ? " is-press" : ""}`} aria-pressed={isOn("b")} aria-label={t("mask-popover.title")} onClick={() => press("b")}>
              <span className="c-blur-tag">{isOn("b") ? t("mask-tag.on", "") : t("mask-tag.off", "")}</span>
            </button>
            {Array.from({ length: extra }).map((_, i) => (
              <button key={i} type="button" className={`c-blur is-x is-x${i}${isOn(`x${i}`) ? "" : " is-off"}${pop && sel === `x${i}` ? " is-press" : ""} c-blur-new`} aria-pressed={isOn(`x${i}`)} aria-label={t("mask-popover.title")} onClick={() => press(`x${i}`)}><span className="c-blur-tag">{isOn(`x${i}`) ? t("mask-tag.on", "") : t("mask-tag.off", "")}</span></button>
            ))}
            {pop ? (
              <FloatingSheet open onClose={() => setPop(false)} testId="mask-popover" title={t("mask-popover.title")} description={t("mask-popover.description")}
                footer={<>
                  <LineBtn kind="gray" className="cta-56" onClick={() => setOff(isOn(sel) ? [...off, sel] : off.filter((x) => x !== sel))}>{isOn(sel) ? t("mask-popover.release", "") : t("mask-popover.restore", "")}</LineBtn>
                  <LineBtn kind="gray" className="cta-56" testId="mask-add" disabled={extra >= MAX_EXTRA} onClick={() => { setExtra(extra + 1); setSel(`x${extra}`); setPop(false); }}>{t("mask-popover.add")}</LineBtn>
                  <TextBtn onClick={() => setPop(false)}>{cm("button.close")}</TextBtn>
                </>} />
            ) : null}
          </div>
        </main>
        <Bar><ActionButton className="cta-56 b-cta" variant="brandSolid" size="large" data-testid="confirm-photo" onClick={() => { confirmShot(); exitCamera(cc.done); }}>{t("confirm-photo")}</ActionButton></Bar>
      </div>
    );
  }
  if (st === "video-recording") {
    return (
      <Cam title={t("title")} onClose={close} rec={<span className="c-rec"><span className="c-rec-dot" aria-hidden="true" /><Text as="span" textStyle="t6Bold" className="num">{t("elapsed", "", { time: "00:12" })}</Text></span>}
        foot={
          <>
            <button type="button" className="c-shutter is-stop press" aria-label={t("stop-recording")} data-testid="stop-recording" onClick={() => exitCamera(cc.done)}><span /></button>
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
      foot={shutter(t("capture-shutter"))} onClose={close} />
  );
}
