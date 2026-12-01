import { LineBtn } from "./btn";
// 시안용 임시 문구 — B′안 · 실측 진행 (measure-flow · photos-incomplete) · 사진 단계 = B′ 비주얼 + 세로 목록 구조
import { useState } from "react";
import {
  ActionButton, BottomSheetBackdrop, BottomSheetBody, BottomSheetContent, BottomSheetDescription, BottomSheetFooter,
  BottomSheetHeader, BottomSheetPositioner, BottomSheetRoot, BottomSheetTitle, Text,
} from "@seed-design/react";
import { measure } from "../shared/mock";
import { IconBack, IconCheck, IconChevronRight } from "../shared/icons";
const tShield = "/assets/2d-v2/tile-shield.svg";
import p1 from "../shared/assets/photo-pair1-before.jpg";
import p2 from "../shared/assets/photo-pair2-before.jpg";

const icon = (id: string) => `/assets/2d-v2/photo-slot-${id}.svg`; // 2d-v2 사진 칸 일러스트(면 2톤)
// 촬영 안내 = Blender 3D 렌더(g-23) — 같은 방 장면에서 휴대폰 위치 · 기울기 + 녹색 시야 + 바닥 '서는 위치' 원
const guide = (id: string) => `/assets/2d-v2/guide-${id}.svg`;
// 시안용: 앵글별 실사가 없어 서로 다른 두 사진을 좌·우로 잘라 쓴다 (정식은 앵글 실사 요청)
const photo: Record<string, { src: string; cls: string }> = {
  front: { src: p1, cls: "" },
  left: { src: p2, cls: "ph-l" },
  right: { src: p2, cls: "ph-r" },
};
const ids = ["front", "left", "right", "ceiling", "floor"];
const tip: Record<string, string> = {
  front: "문이 가운데 오게 정면에서 찍어요",
  left: "문틀 왼쪽이 보이게 비스듬히 찍어요",
  right: "문틀 오른쪽이 보이게 비스듬히 찍어요",
  ceiling: "문틀 위가 가운데 오게 올려다봐요",
  floor: "문턱이 가운데 오게 내려다봐요",
};

export function MeasureB() {
  const done = measure.slots.filter((s) => s.done).length;
  const total = measure.slots.length;
  const rest = total - done;
  const next = measure.slots.find((s) => !s.done)!;
  const [focus, setFocus] = useState(next.id); // 안 찍은 칸을 눌러 보는 안내 (처음은 다음 칸) — 찍은 칸은 여기 영향을 주지 않는다
  const [preview, setPreview] = useState<string | null>(null); // 찍은 칸을 누르면 그 사진 미리보기 시트
  const cur = measure.slots.find((x) => x.id === focus)!;
  const prev = measure.slots.find((x) => x.id === preview);

  return (
    <div className="b-screen">
      <header className="b-top">
        <button className="b-iconbtn press" aria-label="뒤로"><IconBack /></button>
        <div className="b-top-center">
          <Text className="b-top-title is-on" as="h1" textStyle="t5Medium">
            <span>실측 · <span className="num">{measure.steps}</span>단계 중 <span className="num">{measure.step}</span>단계예요</span>
          </Text>
        </div>
      </header>
      {/* 분절 진행 막대 — 칸 = 단계. 지난 칸 그래파이트 · 현재 칸은 왼쪽에서 채움 · 남은 칸은 진한 연회색 (6단계 이하만, 8 이상은 연속 막대) */}
      <div className="b-steps" role="progressbar" aria-valuemin={0} aria-valuemax={measure.steps} aria-valuenow={measure.step}
        aria-valuetext={`${measure.steps}단계 중 ${measure.step}단계`} aria-label="실측 단계">
        {Array.from({ length: measure.steps }, (_, i) => (
          <span key={i} className={`b-seg${i < measure.step ? " is-done" : ""}${i === measure.step - 1 ? " is-cur" : ""}`} />
        ))}
      </div>

      <main className="b-scroll b-scroll-col">
        {/* 1) 문장형 제목 — 녹색은 숫자 하나 */}
        <section className="b-lead b-in" style={{ ["--i" as string]: 0 }}>
          <Text as="p" className="b-lead-h b-lead-h-lg" textStyle="t10Bold">사진 <span className="b-em num">{rest}장</span>만<br />더 찍어 주세요</Text>
        </section>

        {/* 2) 다음 차례 카드 — 큰 3D 촬영 안내 + 한 줄 요령. 안 찍은 칸을 누르면 그 칸으로 크로스페이드 */}
        <section className="b-shot b-in" style={{ ["--i" as string]: 1 }} aria-label={`${cur.name} 촬영 안내`}>
          <div className="b-shot-media">
            <div className="b-guide-float">
              {ids.map((id) => (
                <img key={id} className={`b-guide-img${id === focus ? " is-on" : ""}`} src={guide(id)} alt={id === focus ? `바닥의 원 안에 서서 폰을 ${cur.name} 쪽으로 향해 문틀을 찍는 모습` : ""} aria-hidden={id !== focus} />
              ))}
            </div>
          </div>
          <div key={focus} className={focus === next.id ? "b-shot-body" : "b-shot-body b-lead-swap"} aria-live="polite">
            <Text as="p" textStyle="t6Bold">{focus === next.id ? `다음 차례 · ${cur.name}` : `${cur.name} · 미리 보기`}</Text>
            <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{tip[focus]}</Text>
          </div>
        </section>

        {/* 3) 찍을 사진 5장 — 세로 목록. 줄 전체가 누름 영역(줄 안 보조 버튼 없음) */}
        <section className="b-sec b-in" style={{ ["--i" as string]: 2 }} aria-label="찍을 사진 5장">
          <div className="b-sec-head">
            <Text as="h2" className="b-sec-title" textStyle="t7Bold">찍을 사진 <span className="num">{total}</span>장</Text>
            <Text className="num" textStyle="t5Medium" color="fg.neutralMuted">{`${done}장 찍었어요`}</Text>
          </div>
          <ul className="b-rows">
            {measure.slots.map((s, i) => {
              const isNext = s.id === next.id;
              const status = s.done ? "찍었어요" : isNext ? "다음 차례" : "남았어요";
              return (
                <li key={s.id} className={`b-row${s.done ? " is-done" : ""}${isNext ? " is-next is-pulse" : ""}${!s.done && s.id === focus ? " is-focus" : ""}`} style={{ ["--i" as string]: i }}>
                  <button type="button" className="b-row-btn press" {...(s.done ? { "aria-haspopup": "dialog" as const } : { "aria-pressed": s.id === focus })}
                    aria-label={s.done ? `${s.name}, 찍었어요. 사진 크게 보기` : `${s.name}, ${status}. 촬영 안내 보기`} onClick={() => (s.done ? setPreview(s.id) : setFocus(s.id))}>
                    <span className="b-row-thumb">
                      <span className="b-row-img">
                        {s.done ? (
                          <>
                            <img className={`ph ${photo[s.id].cls}`} src={photo[s.id].src} alt="" />
                            <span className="b-row-ok" aria-hidden="true"><IconCheck /></span>
                          </>
                        ) : (
                          <img className="ic" src={icon(s.id)} alt="" />
                        )}
                      </span>
                    </span>
                    <span className="b-row-text">
                      <Text as="span" textStyle="t6Bold" color="fg.neutral">{s.name}</Text>
                      {isNext ? (
                        <Text as="span" className="b-row-pill" textStyle="t5Bold" color="inherit">{status}</Text>
                      ) : (
                        <Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{status}</Text>
                      )}
                    </span>
                    {s.done ? <IconChevronRight className="b-row-chev" /> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 4) 가림 안내 — 한 번만 */}
        <p className="b-tip b-in" style={{ ["--i" as string]: 3 }}>
          <img className="b-tile-ico" src={tShield} alt="" />
          <Text textStyle="t5Regular" color="fg.neutral">OPK 카메라로 찍으면 얼굴과 서류는 알아서 가려져요. 마음 놓고 찍어 주세요.</Text>
        </p>
        <div className="b-scroll-end" />
      </main>

      <footer className="b-bar">
        <ActionButton className="cta-56 b-cta" variant="brandSolid" size="large"><span key={focus} className="b-cta-label">{cur.name} 사진 찍으러 가기</span></ActionButton>
      </footer>

      {/* 찍은 칸을 누르면 그 사진 미리보기 — 본문 주 버튼과 3D 안내는 그대로, 다시 찍기는 시트 안에서만 */}
      <BottomSheetRoot open={!!prev} onOpenChange={(o) => { if (!o) setPreview(null); }}>
        <BottomSheetBackdrop className="b-backdrop" />
        <BottomSheetPositioner>
          <BottomSheetContent className="b-sheet">
            <span className="b-handle" aria-hidden="true" />
            <BottomSheetHeader className="b-sheet-head">
              <BottomSheetTitle>{prev ? `${prev.name} 사진` : ""}</BottomSheetTitle>
              <BottomSheetDescription>얼굴과 서류는 가려진 사진이에요. 마음에 안 들면 다시 찍을 수 있어요.</BottomSheetDescription>
            </BottomSheetHeader>
            <BottomSheetBody>
              {prev ? (
                <div className="b-preview-photo">
                  <img className={`ph ${photo[prev.id].cls}`} src={photo[prev.id].src} alt={`${prev.name}에서 찍은 문틀 사진`} />
                </div>
              ) : null}
            </BottomSheetBody>
            <BottomSheetFooter className="b-sheet-foot">
              <LineBtn kind="gray" className="cta-56" onClick={() => setPreview(null)}>{prev ? `${prev.name} 사진 다시 찍기` : "다시 찍기"}</LineBtn>
              <ActionButton className="b-text-btn" variant="ghost" size="medium" onClick={() => setPreview(null)}>닫기</ActionButton>
            </BottomSheetFooter>
          </BottomSheetContent>
        </BottomSheetPositioner>
      </BottomSheetRoot>
    </div>
  );
}
