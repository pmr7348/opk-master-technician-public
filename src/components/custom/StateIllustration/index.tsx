/** 상태 그림 — 연회색 면 안의 2D SVG 또는 3D PNG. 장식이라 대체 텍스트는 비운다 */
export function StateIllustration({ src, alt = "", kind }: { src: string; alt?: string; kind?: string }) {
  return (
    <div className="b-state" data-testid={kind ? `${kind}-illust` : undefined}>
      <img className="b-state-img" src={src} alt={alt} />
    </div>
  );
}
