// 시안용 임시 문구 — A안 · 실측 진행 (measure-flow · photos-incomplete)
import { ActionButton, Text } from "@seed-design/react";
import { measure } from "../shared/mock";
import { IconBack, IconCamera, IconCheck, IconShield } from "../shared/icons";
import front from "../../../assets/01-claude-2d/icons/photo-slot-front.svg";
import left from "../../../assets/01-claude-2d/icons/photo-slot-left.svg";
import right from "../../../assets/01-claude-2d/icons/photo-slot-right.svg";
import ceiling from "../../../assets/01-claude-2d/icons/photo-slot-ceiling.svg";
import floor from "../../../assets/01-claude-2d/icons/photo-slot-floor.svg";
import p1 from "../shared/assets/photo-pair1-before.jpg";
import p2 from "../shared/assets/photo-pair2-before.jpg";

const icon: Record<string, string> = { front, left, right, ceiling, floor };
// 시안용: 실제 앵글별 사진이 없어 서로 다른 두 사진을 좌·우로 잘라 쓴다 (정식은 assets/requests.md 의 앵글 실사 요청)
const photo: Record<string, { src: string; cls: string }> = {
  front: { src: p1, cls: "" },
  left: { src: p2, cls: "ph-l" },
  right: { src: p2, cls: "ph-r" },
};

const guide = (id: string) => `/assets/3d/photo-guide-${id}@2x.png`; // Blender 3D 렌더(g-23)
const tipA: Record<string, string> = { ceiling: "문틀 윗부분이 보이게, 올려다보고 찍어 주세요", floor: "문턱이 보이게, 내려다보고 찍어 주세요" };

export function MeasureA() {
  const done = measure.slots.filter((s) => s.done).length;
  const left_ = measure.slots.length - done;
  const next = measure.slots.find((x) => !x.done)!;
  

  return (
    <div className="a-screen">
      <header className="a-top">
        <button className="a-iconbtn press" aria-label="뒤로">
          <IconBack />
        </button>
        <Text className="a-top-title" as="h1" textStyle="t6Bold" color="fg.neutralInverted">문틀 사진 찍기</Text>
        <span className="a-top-step">
          <Text className="num" textStyle="t6Bold" color="fg.neutralInverted">{measure.step}</Text>
          <Text className="num" textStyle="t5Regular" color="fg.neutralInverted" style={{ opacity: 0.8 }}>/ {measure.steps} 단계</Text>
        </span>
      </header>

      <div className="a-scroll">
      <section className="a-prog a-in" aria-label="사진 진행">
        <div className="a-prog-head">
          <Text textStyle="t5Medium" color="fg.neutralMuted">문틀 5곳 중 찍은 사진</Text>
          <span className="a-prog-count">
            <Text className="num" textStyle="t13Bold" color="fg.brand">{done}</Text>
            <Text className="num" textStyle="t7Bold" color="fg.neutralMuted">/ {measure.slots.length}장</Text>
          </span>
        </div>
        <div className="a-ticks" role="progressbar" aria-valuemin={0} aria-valuemax={5} aria-valuenow={done} aria-label="찍은 사진 수">
          {measure.slots.map((s, i) => (
            <span key={s.id} className={`a-tick${s.done ? " is-done" : ""}`} style={{ ["--i" as string]: i }} />
          ))}
        </div>
      </section>

      <section className="a-slotlist" aria-label="사진 칸">
        {measure.slots.map((s, i) => (
          <div key={s.id} className={`a-slotrow a-in${s.done ? " is-done" : ""}`} style={{ ["--i" as string]: i + 1 }}>
            <div className="a-thumb-wrap">
              {s.done ? (
                <>
                  <span className="a-thumb-crop"><img className={`a-thumb ${photo[s.id].cls}`} src={photo[s.id].src} alt={`${s.name} 사진`} /></span>
                  <span className="a-thumb-ok" aria-hidden="true"><IconCheck /></span>
                </>
              ) : (
                <span className="a-thumb-empty"><img src={icon[s.id]} alt="" /></span>
              )}
            </div>
            <div>
              <Text as="p" textStyle="t5Bold" >{s.name}</Text>
              {s.done ? (
                <span className="a-masked">
                  <IconCheck />
                  <Text textStyle="t5Medium" color="fg.neutralMuted">얼굴과 서류는 가려졌어요</Text>
                </span>
              ) : (
                <>
                  <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">아직 안 찍었어요</Text>
                  <Text as="p" textStyle="t5Medium">{tipA[s.id]}</Text>
                </>
              )}
            </div>
            {!s.done && s.id === next.id ? (
              <div className="a-guide">
                <div className="a-guide-frame"><img className="a-guide-img" src={guide(s.id)} alt={`바닥의 원 안에 서서 폰을 ${s.name} 쪽으로 향해 문틀을 찍는 모습`} /></div>
                <p className="a-guide-cap"><Text textStyle="t5Regular" color="fg.neutralMuted">바닥의 원 안에 서서 이렇게 들고 찍어요</Text></p>
              </div>
            ) : null}
            {s.done ? <span /> : (
              <button className="a-shoot press" aria-label={`${s.name} 사진 찍기`}>
                <IconCamera />
                <Text textStyle="t5Bold" color="fg.brand">찍기</Text>
              </button>
            )}
          </div>
        ))}
      </section>

      <p className="a-note">
        <IconShield />
        <Text textStyle="t5Regular" color="fg.neutralMuted">OPK 카메라로 찍으면 얼굴과 서류는 알아서 가려져요. 5장을 다 찍으면 다음 단계로 넘어갈 수 있어요.</Text>
      </p>
      </div>

      <footer className="a-bar">
        <ActionButton className="cta-56" variant="brandSolid" size="large">
          사진 {left_}장 더 찍기
        </ActionButton>
      </footer>
    </div>
  );
}
