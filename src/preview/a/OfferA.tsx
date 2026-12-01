// 시안용 임시 문구 — A안 · 주문 미리보기·수락 (offer-preview · default)
import { ActionButton, Badge, Text } from "@seed-design/react";
import { offer, won, minSec } from "../shared/mock";
import { useCountUp, useCountdown, secParam, shortLeft } from "../shared/hooks";
import { FitAmount, STEPS_A, amountParam } from "../shared/FitAmount";
import { IconBack, IconShield, IconClock } from "../shared/icons";
import photoA from "../shared/assets/photo-pair1-before.jpg";
import photoB from "../shared/assets/photo-pair2-before.jpg";

function Row({ i, label, children }: { i: number; label: string; children: React.ReactNode }) {
  return (
    <div className="a-row a-in" style={{ ["--i" as string]: i }}>
      <Text className="a-row-label" textStyle="t5Regular" color="fg.neutralMuted">{label}</Text>
      <div className="a-row-body">{children}</div>
    </div>
  );
}

export function OfferA() {
  const payout = amountParam(offer.payout);
  const pay = payout + offer.fee;
  const amount = useCountUp(payout, 600, 80);
  const sec = useCountdown(secParam(offer.deadlineSec));
  const urgent = sec <= 180;

  return (
    <div className="a-screen">
      <header className="a-top">
        <button className="a-iconbtn press" aria-label="뒤로">
          <IconBack />
        </button>
        <Text className="a-top-title" as="h1" textStyle="t6Bold" color="fg.neutralInverted">새 주문이 왔어요</Text>
        {/* 마감 — 상단 고정 줄 오른쪽 (스크롤해도 보임) */}
        <span className={`a-timer${urgent ? " is-urgent" : ""}`} role="timer" aria-label={`수락 마감까지 ${minSec(sec)} 남음`}>
          <IconClock />
          <Text className="num" textStyle="t5Bold" color="inherit">{minSec(sec)}</Text>
          <Text textStyle="t5Regular" color="inherit">남음</Text>
        </span>
      </header>

      <div className="a-scroll">
        {/* 1순위는 숫자 — 받는 돈 (수수료 뺀 금액) */}
        <section className="a-summary" aria-label="받는 돈">
          <Text textStyle="t5Medium" color="fg.neutralInverted" style={{ opacity: 0.8 }}>수락하면 이만큼 받아요</Text>
          <div className="a-amount">
            <FitAmount color="inherit" steps={STEPS_A} shown={`${won(amount)}원`} finalText={`${won(payout)}원`} label={`${won(payout)}원`} />
          </div>
          <div className="a-deduct">
            <div className="a-deduct-row">
              <Text textStyle="t5Regular" color="fg.neutralInverted">고객이 결제한 금액</Text>
              <Text className="num" textStyle="t5Medium" color="fg.neutralInverted">{won(pay)}원</Text>
            </div>
            <div className="a-deduct-row">
              <Text textStyle="t5Regular" color="fg.neutralInverted">OPK 수수료</Text>
              <Text className="num" textStyle="t5Medium" color="fg.neutralInverted">−{won(offer.fee)}원</Text>
            </div>
          </div>
        </section>

        <section className="a-rows" aria-label="주문 정보">
          <Row i={1} label="할 일">
            <Text textStyle="t5Bold">{offer.work}</Text>
            <Text textStyle="t5Regular" color="fg.neutralMuted">{offer.door} · {offer.size}</Text>
            <Text textStyle="t5Regular" color="fg.neutralMuted">{offer.demolition}</Text>
          </Row>
          <Row i={2} label="가는 곳">
            <Text textStyle="t5Bold">{offer.area} · {offer.housing}</Text>
            <Text className="num" textStyle="t5Regular" color="fg.neutralMuted">지금 위치에서 {offer.distanceKm}km예요</Text>
          </Row>
          <Row i={3} label="고객이 원하는 날">
            <div>
              {offer.slots.map((s) => (
                <div key={s.id} className={`a-slot${s.clash ? " is-clash" : ""}`}>
                  <Text className="a-slot-text num" textStyle="t5Bold" color={s.clash ? "fg.neutralMuted" : "fg.neutral"}>
                    {`${s.day} ${s.time}`}
                  </Text>
                  {s.clash ? <Badge tone="warning" variant="weak" size="large">내 일정과 겹쳐요</Badge> : null}
                </div>
              ))}
            </div>
          </Row>
          <Row i={4} label="고객이 보낸 사진">
            <div className="a-photo-grid">
              <img className="a-photo" src={photoA} alt="현관 앞 문틀 사진" />
              <img className="a-photo" src={photoB} alt="거실 쪽 문틀 사진" />
            </div>
          </Row>
        </section>
        <span className="a-trust a-trust-end">
          <IconShield />
          <Text textStyle="t5Regular" color="fg.neutralMuted">수락하면 고객에게 바로 예약이 확정돼요. 거절해도 불이익은 없어요.</Text>
        </span>
      </div>

      <footer className="a-bar">
        <div className="a-cta-wrap">
          <ActionButton className="cta-56" variant="brandSolid" size="large">{urgent ? `수락하고 방문 날짜 고르기 · ${shortLeft(sec)}` : "수락하고 방문 날짜 고르기"}</ActionButton>
          <ActionButton className="a-secondary" variant="neutralOutline" size="medium">다른 날짜를 제안할게요</ActionButton>
        </div>
      </footer>
    </div>
  );
}
