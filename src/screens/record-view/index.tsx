import { useState } from "react";
import { Text } from "@seed-design/react";
import type { ScreenResponse } from "../../mocks/data";
import { setVars, t } from "../../lib/content";
import { go, goBack } from "../../lib/nav";
import { Shell } from "../../ui/Shell";
import { LineBtn } from "../../ui/btn";
import { Band } from "../../ui/parts";
import { Pill, Row, TopBar } from "../../ui/b3";
import { HeroLead, InfoRow, Note } from "../../ui/b4";
import { AlertDialog } from "../../ui/seed";
import { ErrorScreen, OfflineBanner, PhotoGrid, Sec, SkelGrid, type Photo } from "../../ui/b6";

type D = {
  dimensions: { point: string; width: number; height: number }[];
  measure: Photo[]; before: Photo[]; after: Photo[]; asBefore: Photo[]; asAfter: Photo[];
  videoTime: string; written: string; asNote: string;
};

/** 내 기록 보기 — 읽기 전용: 실측 치수 · 가림 처리된 사진 · 사진 크게 보기 창 · 시공 전후 · A/S 전후 · 글 기록 (default · install-record · as-record · written-only · loading · error · offline). 정본 시안 NewB Record 를 그대로 옮김 */
export function RecordView({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const T = (k: string, v?: Record<string, string | number>) => t(`screens.record-view.${view}.${k}`, v);
  const D0 = (k: string, v?: Record<string, string | number>) => t(`screens.record-view.default.${k}`, v);
  const slot = (k: string) => t(`common.photo-guide.slot.${k}`);
  const [sel, setSel] = useState<Photo | null>(null);
  const top = <TopBar title={D0("top-bar-title")} onBack={() => goBack("job-detail")} />;
  const named = (ps: Photo[]): Photo[] => ps.map((p) => ({ ...p, slot: slot(p.slot) }));

  if (view === "loading") return <Shell top={top} busy label={T("title")}><SkelGrid label={T("title")} /></Shell>;
  if (view === "error") return <ErrorScreen top={top} title={T("title")} desc={T("description")} retry={T("retry")} />;

  const readOnly = <Note icon="lock">{T("read-only-note")}</Note>;
  const viewer = sel ? (
    <AlertDialog title={T("photo-viewer-dialog.title", { slot: sel.slot })} testId="photo-viewer-dialog" onClose={() => setSel(null)} role="dialog" className="n-light-box b6-viewer"
      media={<><img src={sel.src} alt={""} />
        <span className="n-light-meta">
          <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{T("photo-viewer-dialog.description")}</Text>
          <Pill tone="neutral">{T("photo-viewer-dialog.masked-count", { n: sel.masked })}</Pill>
        </span></>}>
      <LineBtn kind="gray" className="cta-56" testId="photo-viewer-close" onClick={() => setSel(null)}>{T("photo-viewer-dialog.close")}</LineBtn>
    </AlertDialog>
  ) : null;

  if (view === "written-only") {
    return (
      <Shell top={top}>
        <HeroLead title={T("title")} desc={T("description")} />
        <Sec title={T("section.written")}><div className="n-qa"><Text as="p" textStyle="t5Regular">{d.written}</Text></div></Sec>
        {readOnly}
      </Shell>
    );
  }
  if (view === "offline") {
    return (
      <Shell top={top} banner={<OfflineBanner title={T("offline-banner")} desc={T("title")} />}>
        {readOnly}
        <Sec title={D0("section.photos")}><PhotoGrid photos={named(d.measure).slice(0, 3)} remote={(slot) => T("photo-remote", { slot })} hint={T("photos-offline-hint")} /></Sec>
      </Shell>
    );
  }
  return (
    <Shell top={top}>
      {readOnly}
      {view === "default" ? (
        <>
          <Sec title={D0("section.dimensions")}>
            <ul className="s-list n-kv">
              {d.dimensions.map((x) => <InfoRow key={x.point} tile="tile-door" title={D0("dimension-row", { point: x.point, width: x.width, height: x.height })} />)}
            </ul>
          </Sec>
          <Band />
          <Sec title={D0("section.photos")}><PhotoGrid photos={named(d.measure)} onOpen={setSel} /></Sec>
          <Band />
          <Sec title={D0("section.quote")}><ul className="s-list"><Row tile="tile-money" testId="quote-view" title={D0("quote-view")} aria={D0("quote-view")} onClick={() => go("job-detail", "quote-waiting")} /></ul></Sec>
        </>
      ) : view === "install-record" ? (
        <>
          <Sec title={T("section.before-photos")}><PhotoGrid photos={named(d.before)} onOpen={setSel} /></Sec>
          <Band />
          <Sec title={T("section.after-photos")}><PhotoGrid photos={named(d.after)} onOpen={setSel} /></Sec>
          <Band />
          <Sec title={T("section.video")}>
            <ul className="s-list"><Row tile="tile-video" testId="video-row" title={slot("video")} aria={T("section.video")} end={<Pill tone="neutral">{T("video-length", { time: d.videoTime })}</Pill>} /></ul>
          </Sec>
        </>
      ) : (
        <>
          <Sec title={T("section.as-before")}><PhotoGrid photos={named(d.asBefore)} onOpen={setSel} /></Sec>
          <Band />
          <Sec title={T("section.as-after")}><PhotoGrid photos={named(d.asAfter)} onOpen={setSel} /></Sec>
          <Band />
          <Sec title={T("section.as-note")}><div className="n-qa"><Text as="p" textStyle="t5Regular">{d.asNote}</Text></div></Sec>
        </>
      )}
      {viewer}
    </Shell>
  );
}
