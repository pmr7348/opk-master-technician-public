import { Text } from "@seed-design/react";

type Props = { images: { id: string; src: string; alt: string }[]; current: string; title: string; tip: string };

/** 다음 차례 카드 — 3D 렌더 겹쳐 두고 보는 각도만 보임 · 제목 + 촬영 요령 한 줄 */
export function NextShotCard({ images, current, title, tip }: Props) {
  return (
    <section className="b-shot" data-testid="next-shot-card">
      <div className="b-shot-media">
        <div className="b-guide-float">
          {images.map((im) => <img key={im.id} className={`b-guide-img${im.id === current ? " is-on" : ""}`} src={im.src} alt={im.id === current ? im.alt : ""} />)}
        </div>
      </div>
      <div className="b-shot-body">
        <Text as="p" textStyle="t6Bold">{title}</Text>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{tip}</Text>
      </div>
    </section>
  );
}
