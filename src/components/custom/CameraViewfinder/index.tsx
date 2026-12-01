import type { ReactNode } from "react";

type Props = { guide: string; children?: ReactNode; bottom: ReactNode };

/** 카메라 면 — 어두운 면은 이 화면 한정. 도어 윤곽 SVG 가이드 + 하단 셔터 영역 */
export function CameraViewfinder({ guide, children, bottom }: Props) {
  return (
    <>
      <div className="b-cam" data-testid="camera-viewfinder">
        <img className="b-cam-guide" src={guide} alt={""} />
        {children}
      </div>
      <div className="b-cam-bar">{bottom}</div>
    </>
  );
}

export function Shutter({ label, onClick }: { label: string; onClick?: () => void }) {
  return <button type="button" className="b-shutter press" aria-label={label} onClick={onClick} data-testid="shutter" />;
}
