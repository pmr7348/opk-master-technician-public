# 전면 점검 ④ UI/GUI 시각 디테일 · 모션

- 점검일 2026-11-11 · 점검자 ux-auditor · 읽기 전용(코드 수정 없음)
- 대상
  - 캡처 `design/04-build/captures/*.png` 439장 전부 (코드 해시 `sha256:0f3a58d5…` · 390×844). 10장씩 모은 화면 모음 44장을 한 장씩 열어 봤다
  - 모션 증거 `design/04-build/evidence/motion/*-frames.png` 12장
  - 로컬 `http://localhost:5331` 직접 확인: ① 6개 화면(offer-preview.success · settlement.default · home.default · training.default · job-detail.default · install-flow.before-photos-incomplete)에서 실제로 돈 애니메이션의 시작 순서 · 길이 · 반복을 브라우저에서 기록 ② 대표 16개 화면을 360×640 · 430×932 · 768×1024 로 열어 깨짐 확인
- 기준: 플러그인 `guides/ui-detail.md` · `design/rules/quality.project.md` · `graphics.project.md` · `motion.project.md` · `design/03-rules/design-rules.md`(DR-7 · DR-44 · DR-46 · DR-64 · DR-65 · DR-75 · DR-76) · 브랜드 컬러(주황 #F57231 · 그린 #51B95E · 버튼 #C9480F · 1:2:7)
- 수치는 모두 `measure` 결과(`design/04-build/evidence/fq-ui-*--audit.json`)에서 옮겼다. 360 · 430 · 768 폭은 `measure` 가 390(mobile)만 재므로 수치 없이 관찰로만 적었다.

---

## 요약

| 구분 | Critical | Major | Minor | 합계 |
|---|---|---|---|---|
| 모션 | 0 | 4 | 4 | 8 |
| 레이아웃 · 정렬 · 간격 · 빈 공간 | 0 | 4 | 6 | 10 |
| 부품 일관성 · 위계 | 0 | 9 | 6 | 15 |
| 그래픽 · 아이콘 · 색 | 0 | 6 | 1 | 7 |
| 줄바꿈 · 해상도(360 · 430 · 600+) | 0 | 2 | 0 | 2 |
| **합계** | **0** | **25** | **17** | **42** |

- 전체 인상: 브랜드 색 · 버튼 체계(DR-64) · 하단 고정 버튼 · 스켈레톤 · 2D 그림 문법은 대부분 화면에서 잘 지켜졌다. '덜 다듬어진' 느낌은 주로 **① 모션 순서(내용이 제목보다 먼저 뜸) ② 상태 화면의 세로 위치 · 빈 공간이 화면마다 다름 ③ 같은 부품이 화면마다 다른 모양(고른 줄 색 · 확인 버튼 색 · 선택 칸 · 아이콘 크기) ④ 단계 표시가 라디오 버튼처럼 보임** 네 군데에서 온다.
- 360 · 430 · 768: 큰 깨짐은 없다. 600 이상에서 가운데 600 폭 정렬도 지켜진다. 다만 360 의 주문 날짜 줄 꺾임(fq-ui-21)과 사진 안내 그림이 넘쳐 한쪽으로 치우치는 것(fq-ui-31)이 보인다.

## 가장 먼저 고치면 체감이 큰 10개

| 순위 | id | 한 줄 | 왜 먼저 |
|---|---|---|---|
| 1 | fq-ui-01 | 수락 완료 화면: 금액 줄 · 날짜 줄이 제목보다 먼저 뜨고, 강조 모션 4개가 한꺼번에 돈다 | 앱에서 가장 중요한 '감정 순간'(피크엔드). 위계가 뒤집혀 보인다 |
| 2 | fq-ui-02 | 홈 · 정산 · 교육 등 탭 화면: 목록 줄이 그 섹션 제목보다 먼저 떠오른다 | 매일 여는 화면 전부에서 반복된다 |
| 3 | fq-ui-04 | 탭을 바꿀 때 아래 탭 바까지 사라졌다 나타난다 | 고정 내비가 깜빡이면 앱 전체가 불안정해 보인다 |
| 4 | fq-ui-10 | 상태 화면(오류 · 대기 · 막힘 · 완료)의 제목 높이가 184 · 240 · 298 · 424 네 가지 | 60장 넘는 상태 화면이 서로 다른 앱처럼 보인다 |
| 5 | fq-ui-12 | '고른 줄'이 어떤 화면은 그린 선, 어떤 화면은 주황 선+면 | 같은 동작이 다른 색 — 확정 규칙 DR-76 ④ 위반 |
| 6 | fq-ui-13 | 로그아웃 · 나가기 · 탈퇴 확인 창에서 '취소'가 주황 주 버튼, 실제 행동은 흰 선 버튼 | 확정 규칙 DR-7 ③ 위반 · 실수 유도 |
| 7 | fq-ui-35 | 약관 동의 체크 원이 바탕과 1.1:1 — 안 고른 칸이 거의 안 보인다 | 가입 첫 관문 |
| 8 | fq-ui-20 | '심사가 진행 중이에요' 단계가 라디오 버튼 3개처럼 보인다(홈 · 작업 · 일정 · 마이 · 알림 · 교육 6곳) | 승인 전 사용자가 보는 모든 탭의 첫 화면 |
| 9 | fq-ui-03 | 사진 단계 화면에서 13개 이상 모션이 겹치고 무한 반복이 2개 | 현장에서 가장 오래 머무는 작업 화면 |
| 10 | fq-ui-21 | 360 폭 새 주문 화면에서 '11월 12일 / 목요일'이 칩에 밀려 두 줄로 꺾인다 | 주문 수락 결정 화면 · 최소 지원 폭(DR-40) |

---

## 지적

형식: id · 화면.상태 · 심각도 · 근거 태그 · 문제 · 증거 · 고칠 방향(값 포함) · 담당

### A. 모션

#### fq-ui-01 · offer-preview.success · Major
- 근거 태그: `law:피크엔드 법칙` · `ui-detail:A` · `law:선택적 주의`
- 문제: 수락 완료 화면에서 **금액 줄('이 작업으로 85,000원을 받아요')과 '정해진 방문 날짜' 섹션이 제목('11월 13일 금요일 방문으로 수락했어요')보다 먼저 보인다.** 160ms 프레임에서 금액 · 날짜 줄은 다 보이는데 제목은 아직 없다. 또 그림 바운스 · 제목 상승 · 머리 '수락 완료' 체크 드로잉 · 날짜 줄 체크 드로잉 4개 강조가 동시에 돌아 '한 화면 강조 1개' 원칙을 넘는다.
- 증거: `design/04-build/evidence/motion/06-accept-success-frames.png`(0 · 160 · 320ms 프레임). 로컬 직접 기록 — 화면이 뜬 뒤 금액 섹션 `section.b-amount` 시작 40ms · 250ms(→290ms 끝), 날짜 섹션 120ms · 250ms, 그림 `b-done-pop` 120ms · 600ms, 체크 드로잉 2개 160ms · 360ms, 제목 `h1` 240ms · 600ms(→840ms 끝). 제목이 가장 늦게 끝난다.
- 고칠 방향: 순서를 그림 → 제목 → 금액 → 날짜로. 그림 `b-done-pop` 0ms 시작(600 → 480ms), 제목 h1 지연 240 → 80ms · 길이 600 → 250ms(등장 easing `cubic-bezier(0.05, 0.7, 0.1, 1)`), 금액 섹션 지연 40 → 160ms, 날짜 섹션 120 → 200ms. 강조는 그림 바운스 하나만 남기고, 머리 '수락 완료'와 날짜 줄 체크는 드로잉 없이 150ms 페이드.
- 담당: prototype-builder

#### fq-ui-02 · home.default · settlement.default · training.default (탭 · 목록 화면 공통) · Major
- 근거 태그: `ui-detail:A` · `law:근접의 법칙` · `usability:이해가능성`
- 문제: 목록 줄(`li.s-li`)과 섹션 제목(`section.s-sec`)의 순차 지연이 따로 계산돼, **줄이 자기 섹션 제목보다 먼저 떠오른다.** 화면 아래쪽 섹션의 줄이 위쪽 섹션 제목보다 먼저 보이기도 한다('위에서부터 순차' 규칙 위반).
- 증거: 로컬 직접 기록 — home.default: '해야 할 일' 섹션 제목 지연 200ms(페이드 150ms)인데 그 첫 줄 '견적을 아직 보내지 못했어요'는 40ms. '이번 달 정산' 섹션의 줄 '받을 돈 85,000원' 40ms vs 섹션 제목 200ms. settlement.default: '지급 완료' 줄 '시공 · 이매동' 40ms(화면 아래쪽) vs 위쪽 숫자 요약 `s-sum` 80ms vs '지급 예정' 섹션 제목 120ms · '지급 완료' 섹션 제목 160ms. training.default: 목록 줄 40 · 80ms vs '이수한 교육' 제목 120ms · '아직 안 받은 교육' 제목 200ms. 정지 프레임 `motion/04-tab-fade-list-enter-frames.png` 에서도 섹션 머리 없이 줄만 먼저 보인다.
- 고칠 방향: 화면 하나에 지연 카운터 하나. 문서 순서(위 → 아래)대로 섹션 제목 → 그 섹션 줄들 순으로 40ms씩, 최대 6개까지만 지연(그 뒤는 240ms 고정). 섹션 제목은 줄과 같은 `m-rise` 250ms 로 맞춘다(지금은 제목만 `m-fade` 150ms).
- 담당: prototype-builder

#### fq-ui-03 · install-flow.before-photos-incomplete (measure-flow · install-flow 사진 단계 공통) · Major
- 근거 태그: `law:선택적 주의` · `law:인지 부하` · `ui-detail:F`
- 문제: 화면 하나에 애니메이션 24개가 돈다(스켈레톤 제외). 단계 막대 채움 · 섹션 상승 · 줄 상승 · 체크 드로잉 3개 · 썸네일 팝 3개 · 체크 배지 팝 3개 · 안내 그림 떠 있음(무한) · 다음 차례 링 맥박(무한). 체크 드로잉(160ms 시작)이 그 체크를 담은 배지가 나타나기(520ms) 전에 끝나 드로잉이 보이지 않는다. 작업 화면에 무한 반복 2개가 동시에 돈다.
- 증거: 로컬 직접 기록 — `m-draw` path 3개 160ms · 360ms, `m-pop` 썸네일 3개 240ms · 600ms, `b-badge-pop` 3개 520ms · 480ms, `b-float` 0ms · 4000ms 무한, `b-ring-beat` 2500ms · 2400ms 무한.
- 고칠 방향: 이 화면의 강조는 '다음 차례 줄 링 맥박' 하나만. 안내 그림 `b-float` 무한 반복 끄기(진입 때 250ms 페이드만). 찍은 줄은 썸네일 페이드 250ms + 배지 팝 480ms 하나로 줄이고, 체크 드로잉은 배지 팝 안에 넣거나(배지 팝 끝 = 드로잉 시작, 지연 ≥ 1000ms) 없앤다. 썸네일 `m-pop` 600 → 250ms 페이드.
- 담당: prototype-builder

#### fq-ui-04 · 하단 탭 화면 전체(home · schedule · job-list · settlement · my-page) · Major
- 근거 태그: `usability:예측가능성` · `law:도허티 임계`
- 문제: 탭을 바꿀 때 **화면 전체가 빈 화면에서 페이드되면서 아래 탭 바까지 사라졌다가 나타난다.** 고정 내비는 바뀌지 않아야 한다. 또 탭 아이콘 팝(`m-tab-pop`)이 로딩 화면에서 한 번, 데이터가 들어온 뒤 한 번 더 — 두 번 튄다.
- 증거: `motion/04-tab-fade-list-enter-frames.png` 0ms 프레임 = 탭 바 포함 전체 빈 화면, 40ms 프레임 = 탭 바가 흐리게. 로컬 직접 기록 — settlement.default `m-tab-pop` 1191ms · 1390ms 두 번, home.default 908ms · 1009ms 두 번.
- 고칠 방향: 탭 전환 페이드 대상에서 `nav.s-tabbar` 를 빼고 본문(`.b-scroll`)만 150ms 페이드. `m-tab-pop` 은 탭을 실제로 바꾼 순간 1번만(로딩 → 데이터 교체 때 다시 돌리지 않기).
- 담당: prototype-builder

#### fq-ui-05 · 화면 이동 push · 모달(카메라) · Minor
- 근거 태그: `usability:예측가능성` · `llm-inferred`
- 문제: push 의 첫 프레임이 연회색 빈 화면, 카메라 모달은 연회색 → 어두운 화면으로 바뀌어 짧은 '번쩍임'이 보인다.
- 증거: `motion/01-screen-push-frames.png` · `motion/03-screen-modal-frames.png` 0ms 프레임.
- 고칠 방향: 전환 0 프레임에 이전 화면을 그대로 두고 새 화면만 opacity 0 → 1(이전 화면 위). 카메라 모달은 시작 바탕을 `--seed-color-palette-gray-1000` 으로.
- 담당: prototype-builder

#### fq-ui-06 · job-detail.* · home.* · Minor
- 근거 태그: `law:선택적 주의`
- 문제: 정보 화면에 무한 반복이 남아 있다 — 작업 상세 단계 점 후광 `stp-halo`(2400ms 무한), 머리 종 알림 점 `m-dot`(3200ms 무한, 홈 진입 2초 뒤부터). 모션 규칙은 반복을 핵심 순간에만 둔다.
- 증거: 로컬 직접 기록 — job-detail.default `stp-halo` 0ms · 2400ms · 무한, home.default `m-dot` 2000ms 지연 · 3200ms · 무한.
- 고칠 방향: 두 반복 모두 1회 재생 후 정지(지금 단계 점은 정지 링 4px 로 충분). 무한 반복은 사진 단계 '다음 차례' 맥박 하나만 남긴다.
- 담당: prototype-builder

#### fq-ui-07 · settlement.default (카운트업) · Minor
- 근거 태그: `ui-detail:I` · `llm-inferred`
- 문제: 금액 카운트업 중 자릿수가 5 → 6자리로 늘며 '원'이 오른쪽으로 밀린다(왼쪽 정렬). DR-39 '카운트업 중 크기가 튀지 않게'의 취지와 어긋난다.
- 증거: `motion/11-countup-frames.png`(33,255원 → 105,405원 사이 폭 변화).
- 고칠 방향: 금액 상자 최소 폭 = 최종 값 너비(최종 문자열로 미리 잰 폭 또는 `min-width: {최종 자릿수}ch` + `font-variant-numeric: tabular-nums`). 시작 값을 0 대신 최종 값의 같은 자릿수(예: 100,000)부터.
- 담당: prototype-builder

#### fq-ui-08 · login.code-failed (인증번호 흔들림) · Minor
- 근거 태그: `usability:오류감지성` · `llm-inferred`
- 문제: 흔들림이 ±4px 한 번이라 프레임에서 위치 차이가 거의 안 보인다. 오류 알아채기에 약하다.
- 증거: `motion/07-otp-fail-shake-frames.png`(0 · 60 · 120 · 200ms 프레임 사이 이동이 육안으로 구분되지 않음).
- 고칠 방향: ±8px · 2왕복 · 420ms 유지(`cubic-bezier(0.2, 0, 0, 1)`), 칸 테두리 색 전환을 흔들림 시작과 같은 0ms 에.
- 담당: prototype-builder

### B. 레이아웃 · 정렬 · 간격 · 빈 공간

#### fq-ui-09 · app-gate.* · install-flow.consent-* · install-flow.damage-* · measure-flow.consent-* · signup-review.approved · withdraw.done 등 상태 화면 · Major
- 근거 태그: `ui-detail:M` · `ui-detail:A`
- 문제: 그림 · 제목 · 설명이 화면 위쪽에 몰리고 그 아래가 하단 버튼까지 통째로 빈다. 앱 업데이트 화면은 제목이 위 184 에 있고 버튼은 780 — 그 사이 대부분이 빈 면이다.
- 증거: `design/04-build/evidence/fq-ui-10--app-gate--default--audit.json`(제목 y 184 · 업데이트 버튼 y 780). 캡처 `app-gate--default.png` · `install-flow--consent-refused.png` · `install-flow--damage-hold.png` · `withdraw--done.png`.
- 고칠 방향: 상태 화면 공통 틀(DR-54)에서 내용 묶음(그림 + 제목 + 설명)을 '상단 바 아래 ~ 하단 버튼 위' 사이 세로 중앙보다 조금 위(묶음 중심 = 가용 높이의 42%)에 둔다. 390×844 기준 제목이 대략 y 400 근처에 오도록.
- 담당: prototype-builder

#### fq-ui-10 · 상태 화면 전체(오류 · 대기 · 막힘 · 거절 · 완료) · Major
- 근거 태그: `usability:일반화 가능성` · `ui-detail:D`
- 문제: 같은 종류의 상태 화면인데 제목 세로 위치가 화면마다 다르다 — 앱 막힘 184 · 카메라 오류 240 · 촬영 거부 298 · 주문 실패 428 · 설정 오류 424. 넘겨 보면 화면이 위아래로 튄다.
- 증거: `fq-ui-10--app-gate--default--audit.json`(184) · `fq-ui-10--opk-camera--error--audit.json`(240) · `fq-ui-10--opk-camera--storage-full--audit.json`(240) · `fq-ui-10--install-flow--consent-refused--audit.json`(298) · `fq-ui-10--offer-preview--fail-resting--audit.json`(428) · `fq-ui-10--activity-settings--error--audit.json`(424).
- 고칠 방향: 상태 화면 컴포넌트 하나로 통일하고 세로 위치 규칙 하나(fq-ui-09 값). 단계 표시(StepTop)가 있는 화면도 단계 막대 아래 같은 기준으로.
- 담당: prototype-builder (규칙 문서화는 rules-builder — DR-54 에 세로 위치 값 추가)

#### fq-ui-14 · withdraw.default · Major
- 근거 태그: `ui-detail:F` · `usability:일반화 가능성`
- 문제: 탈퇴 안내 화면의 '그만두기'(주황) · '탈퇴하기'(선) 버튼이 하단 고정이 아니라 본문 가운데에 붙어 있다. 다른 모든 화면은 주 버튼이 하단 고정(DR-64 ①).
- 증거: `fq-ui-14--withdraw--default--audit.json`(그만두기 y 370 · 탈퇴하기 y 434). 비교: 하단 고정 버튼 `fq-ui-10--app-gate--default--audit.json`(y 780).
- 고칠 방향: 두 버튼을 하단 고정 영역(`footer.b-bar`)으로 — 주 버튼 y 780 위치, 보조는 그 위가 아니라 DR-64 대로 주 버튼 아래 · 높이 48.
- 담당: prototype-builder

#### fq-ui-15 · activity-settings.rest-edit (빠른 날짜 칩) · Minor
- 근거 태그: `ui-detail:D`
- 문제: 가로로 넘기는 날짜 칩 줄이 화면 끝까지 이어지지 않고 오른쪽 20px 여백선에서 잘린다. 세 번째 칩이 '11월 2'처럼 칼로 자른 듯 끊겨 깨진 것처럼 보인다(360 · 390 · 430 · 768 모두).
- 증거: `fq-ui-15--activity-settings--rest-edit--audit.json`(칩 줄 상자 x 20 · 폭 350 → 오른쪽 끝 370, 세 번째 칩 x 317.8 · 폭 142.7). 캡처 `activity-settings--rest-edit.png`.
- 고칠 방향: 칩 줄을 full-bleed 로 — 상자 `margin-inline: -20px` · `padding-inline: 20px` · `scroll-padding-inline: 20px`. 첫 칩은 x 20 그대로, 오른쪽은 화면 끝(390)까지 이어져 '넘길 수 있음'이 보이게. 알림 화면 필터 칩(이미 화면 끝까지 이어짐)과 같은 방식.
- 담당: prototype-builder

#### fq-ui-17 · activity-settings.default (주문 받는 때 섹션) · Minor
- 근거 태그: `ui-detail:D`
- 문제: 같은 섹션 안에서 '쉬는 기간' · '알림 받는 시간' 줄의 글자는 아이콘 타일 옆 x 76 에서 시작하는데, 바로 아래 '새 주문 알림 받기'(스위치 줄)는 아이콘 없이 x 20 에서 시작한다. 한 묶음 안 시작선이 두 개다.
- 증거: `fq-ui-17--activity-settings--default--audit.json`('활동 지역' x 76 · '새 주문 알림 받기' x 20 · 아이콘 타일 44×44 x 20).
- 고칠 방향: 스위치 줄에도 44 타일(`tile-bell` 계열 · 무채) + 간격 12 를 둬 글자 x 76 으로 맞추거나, 스위치 줄을 구분 띠 아래 별도 섹션으로 뗀다.
- 담당: prototype-builder

#### fq-ui-18 · job-detail.* '가는 곳' · Minor
- 근거 태그: `ui-detail:D` · `ui-detail:K`
- 문제: '주소' 줄은 라벨이 아이콘 옆 x 76, 값 '성남시 분당구 정자동'은 오른쪽 끝 정렬(x 115.7 ~ 370), 그 아래 안내 '자세한 주소는 방문 전날부터 보여요'는 x 20 — 한 묶음에 시작선이 셋이다. 바로 아래 '방문 날짜' 줄은 라벨 위 · 값 아래 세로 쌓기라 같은 화면 안 패턴도 다르다.
- 증거: `fq-ui-18--job-detail--default--audit.json`('주소' x 76 · 값 x 115.7 폭 254.3 · 안내 x 20).
- 고칠 방향: '주소'도 '방문 날짜'와 같은 세로 쌓기(라벨 14 위 · 값 16 굵게 아래, 둘 다 x 76), 안내 문장도 x 76 에서 시작.
- 담당: prototype-builder

#### fq-ui-31 · install-flow.before-photos-* · measure-flow.photos-* (촬영 안내 그림) · Major
- 근거 태그: `ui-detail:D` · `ui-detail:M`
- 문제: '다음 차례' 카드 안 안내 그림 상자가 카드보다 넓다. 카드는 폭 350(x 20 ~ 370)인데 그림 상자는 폭 375.1(오른쪽 끝 395 — 화면 밖), 그림은 폭 420.1 · x -2.5 에서 시작한다. 잘려서 보이기 때문에 390 에서도 문이 가운데보다 오른쪽에 있고, 430 · 768 에서는 더 치우치며 768 에서는 그림이 매우 커져(크기 상한 없음 — DR-44 ④) 목록이 첫 화면 밖으로 밀린다.
- 증거: `fq-ui-31--install-flow--before-photos-incomplete--audit.json`(`.b-shot` 폭 350 · `.b-shot-media` 폭 375.1 · `img.b-guide-img` 폭 420.1 x -2.5). 430 · 768 은 로컬 직접 확인(수치 없음).
- 고칠 방향: `.b-shot-media` 폭 100%(=카드 폭) · 그림 `object-fit: contain` · 가운데 정렬 · 최대 높이 240px(600 이상 폭에서도 상한 유지).
- 담당: prototype-builder

#### fq-ui-38 · measure-flow.quote · Minor
- 근거 태그: `ui-detail:B` · `law:근접의 법칙`
- 문제: 금액 영수증 면 바로 아래에 '추가 작업 넣기' 버튼이 틈 없이 붙어 면과 버튼이 한 덩어리로 보인다.
- 증거: `fq-ui-38--measure-flow--quote--audit.json`(영수증 면 `.jd-face` y 294 · 높이 188 → 아래 끝 482, 버튼 y 482 → 간격 0).
- 고칠 방향: 영수증 면과 버튼 사이 `--seed-dimension-x3`(12px).
- 담당: prototype-builder

#### fq-ui-41 · settlement-detail.default · paid · offline · Minor
- 근거 태그: `ui-detail:H`
- 문제: 회색 영수증 면이 끝나자마자 회색 구분 띠가 또 이어져 회색 면이 두 겹으로 보인다. '빼는 돈' 라벨에는 펼침(⌄)과 정보(ⓘ) 두 가지 눌림 표시가 함께 붙어 있다.
- 증거: 캡처 `settlement-detail--default.png` · `settlement-detail--default--deduction-popover.png`.
- 고칠 방향: 영수증 면 아래 띠를 빼고 24px 여백 후 다음 섹션(DR-75 24 규칙). '빼는 돈'은 ⓘ 하나만(눌러서 설명 팝오버).
- 담당: prototype-builder

#### fq-ui-34 · install-flow.damage-reported.resident-confirm-dialog · Minor
- 근거 태그: `ui-detail:B` · `llm-inferred`
- 문제: 다른 확인 창은 두 버튼 폭이 같은데, 이 창만 '돌아가기'가 좁고 '확인했어요, 계속하기'가 넓다.
- 증거: 캡처 `install-flow--damage-reported--resident-confirm-dialog.png`.
- 고칠 방향: 두 버튼 같은 폭(창 안 폭을 8px 간격으로 반씩). 문구가 길어 한 줄에 안 들어가면 세로로 쌓기(주 버튼 위).
- 담당: prototype-builder (문구 줄이기는 ux-writer)

### C. 부품 일관성 · 위계

#### fq-ui-12 · install-flow.default · measure-flow.site-check · site-check-incomplete · Major
- 근거 태그: `usability:일반화 가능성` · `law:유사의 법칙`
- 문제: '고른 줄'이 화면마다 다르다. 시트의 고른 줄(은행 · 사유 · 기간 · 교육 등)은 주황 선 + 연한 주황 면(DR-76 ④)인데, 시공 제품 확인 · 실측 현장 확인의 체크 줄은 그린 선 + 그린 체크, 면 없음.
- 증거: `fq-ui-12--install-flow--default--audit.json`(고른 줄 `.s3-chk-row.is-on` 면 흰색 rgb(255, 255, 255) — 연한 주황 면 없음). 캡처 `install-flow--default.png` · `measure-flow--site-check.png` vs `activity-settings--account-edit--bank-sheet.png`.
- 고칠 방향: DR-76 ④ 그대로 — 고른 줄 선 1.5px `--seed-color-palette-carrot-600` + 면 `--seed-color-palette-carrot-100`. 체크 원 색은 기존 유지. 여러 줄을 한꺼번에 고르는 화면의 주황 면 과다는 design-rules §10-9 ③ 사용자 확인 사항이므로 바꾸기 전 사용자 확인.
- 담당: prototype-builder (예외로 둘 거면 rules-builder 가 DR-76 에 명시)

#### fq-ui-13 · my-page.default.logout-dialog · *.leave-dialog · withdraw.default.withdraw-confirm-dialog · Major
- 근거 태그: `usability:사전방지성` · `law:폰 레스토르프 효과`
- 문제: '로그아웃할까요?' 창에서 실제 행동 '로그아웃'은 흰 선 버튼, '취소'가 주황 채움 주 버튼이다. 확정 규칙 DR-7 ③은 로그아웃 · 나가기 · 삭제처럼 되돌리기 어려운 행동의 확인 버튼을 그래파이트 면으로 정했다. 저장 안 하고 나가기 · 탈퇴 확인 창도 같은 모양이다.
- 증거: `fq-ui-13--my-page--default--logout-dialog--audit.json`('로그아웃' neutralOutline · 배경 투명 · 글자 16px / '취소' brandSolid · 배경 rgb(201, 72, 15) · 글자 18px).
- 고칠 방향: 오른쪽 = 실제 행동(로그아웃 · 나가기 · 탈퇴하기) 그래파이트 면 `--seed-color-palette-gray-900` + 흰 글자 16 semibold, 왼쪽 = 취소 · 계속(회색 선 `neutralOutline`). 주황은 이 창에서 쓰지 않는다.
- 담당: prototype-builder

#### fq-ui-20 · home.pre-approval · job-list.pre-approval · schedule.pre-approval · my-page.pre-approval · notifications.pre-approval · training.pre-approval · signup-review.reviewing · Major
- 근거 태그: `ui-detail:H` · `ui-detail:L` · `usability:이해가능성`
- 문제: '심사가 진행 중이에요' 3단계가 그린 체크 · 주황 빈 원 · 회색 빈 원 — 라디오 버튼 목록처럼 보인다(누를 수 있어 보임). 상태 말('확인했어요' · '확인 중' · '차례를 기다려요')은 14px 로 이름 옆에 작게 붙어 있다. quality.project.md '정보 시각 요소를 기본 모양 그대로 두지 않는다'에 걸린다.
- 증거: `fq-ui-20--job-list--pre-approval--audit.json`('확인했어요' 14px · '차례를 기다려요' 14px · 단계 이름 '정산 계좌 확인' 18px 회색 rgb(85, 93, 109)). 캡처 `home--pre-approval.png` 등 7장.
- 고칠 방향: 세로 타임라인 — 완료 = 그린 채움 원 24 + 흰 체크, 지금 = 주황 채움 원 24 + 바깥 링 4px(`carrot-100`), 대기 = 회색 선 원 24 + 숫자. 원 사이 세로선 2px(완료 구간 그린 `#3FA650`). 상태 말은 오른쪽 작은 칩(완료 그린 · 지금 주황 · 대기 회색).
- 담당: prototype-builder

#### fq-ui-16 · home.company · my-page.company · activity-settings.company · settlement.company · issue-report.as-detail(점검하면 25,000원) · Major
- 근거 태그: `usability:일반화 가능성` · `law:유사의 법칙`
- 문제: 한 줄 안내 앞 아이콘이 32 로 작아, 같은 화면 목록 줄의 44 타일과 크기가 섞인다(그래픽 §2-1 '두 단계를 섞지 않는다'). 작은 아이콘이 글자 첫 줄과도 어긋나 보인다.
- 증거: `fq-ui-16--home--company--audit.json`(`.m-co img` 32×32 vs `img.s-tile` 44×44).
- 고칠 방향: 같은 화면에선 44 하나로 — 한 줄 안내도 44 타일 + 간격 12(글자 x 76), 또는 아이콘 없이 글자만.
- 담당: prototype-builder

#### fq-ui-24 · notifications.default · offline · Major
- 근거 태그: `ui-detail:H` · `law:피츠의 법칙` · `usability:행동유도성`
- 문제: 알림 줄 오른쪽 40×55 영역에 더보기(…) 버튼 · 안 읽음 점 · 꺾쇠(›)가 겹쳐 있다. 줄 누르기와 더보기 누르기 영역이 붙어 잘못 누르기 쉽고, 꺾쇠 · 더보기의 오른쪽 끝이 20px 여백선을 넘는다. 안 읽음 점 색은 바탕 대비 2.86:1 로 표시 요소 기준 3:1 에 못 미친다.
- 증거: `fq-ui-24--notifications--default--audit.json`(더보기 x 340 · y 155 · 40×40 → 오른쪽 끝 380 / 점 x 338 · y 194.5 · 10×10 · rgb(245, 114, 49) · 대비 2.86:1 / 꺾쇠 x 356 · y 189.5 · 20×20 → 오른쪽 끝 376).
- 고칠 방향: 오른쪽에는 꺾쇠 하나만(끝 = x 370). 더보기는 머리 오른쪽 '편집' 또는 길게 누르기로. 안 읽음 점은 제목 앞 8px 원 `--seed-color-palette-carrot-600`(#C9480F, 흰 바탕 4.75:1).
- 담당: prototype-builder

#### fq-ui-26 · job-detail.flag-dispute · flag-ops-check · flag-reschedule · flag-consent-refused · Major
- 근거 태그: `ui-detail:H` · `usability:이해가능성`
- 문제: 위에 노란 경고 띠('문제가 접수된 작업이에요')가 있고 바로 아래 또 노란 면 카드('이 작업에 문제 접수가 들어왔어요' + 단계 표시)가 이어져 같은 말을 노란 면 두 개로 두 번 강조한다. DR-76 ② '그 밖의 정보 = 면 없이 흰 바탕'과도 어긋난다.
- 증거: 캡처 `job-detail--flag-dispute.png` · `job-detail--flag-ops-check.png` · `job-detail--flag-reschedule.png` · `job-detail--flag-consent-refused.png`.
- 고칠 방향: 노란 띠 하나만 남기고(▲ + 한 줄), 제목 · 설명 · 단계 표시는 다른 작업 상세처럼 흰 바탕 위에.
- 담당: prototype-builder

#### fq-ui-27 · measure-flow.dimension-warning · Major
- 근거 태그: `usability:오류감지성` · `ui-detail:H`
- 문제: 제목 '잰 값이 서로 많이 달라요'와 노란 띠 '잰 값이 서로 많이 달라요'가 같은 말을 두 번 한다. 정작 어긋난 칸(가운데 가로 1013)은 다른 칸과 똑같이 보여 어느 값이 문제인지 화면에서 안 보인다.
- 증거: 캡처 `measure-flow--dimension-warning.png` · `measure-flow--dimension-warning--proceed-anyway-sheet.png`.
- 고칠 방향: 노란 띠를 빼고, 어긋난 칸에 주의색 선 2px + 칸 아래 14px 안내('다른 값보다 114mm 커요'). 오류 문구는 150ms 페이드인(모션 규칙 '입력 · 검증').
- 담당: prototype-builder (문구는 ux-writer)

#### fq-ui-28 · support.inquiry-form · Major
- 근거 태그: `usability:일반화 가능성` · `ui-detail:H`
- 문제: '문의 유형' · '관련 작업' 고르기가 선 없는 글자 줄 + 꺾쇠(›)다. 다른 화면의 고르기(은행 · 시간 · 쉬는 날 · 활동 지역)는 모두 흰 바탕 + 회색 선 + 아래 화살표(⌄) 칸이다. 같은 일을 하는 부품이 두 모양이다.
- 증거: 캡처 `support--inquiry-form.png` vs `activity-settings--account-edit.png` · `activity-settings--notify-edit.png`.
- 고칠 방향: DR-76 ⑤ 입력칸과 같은 select — 흰 바탕 · `--seed-color-palette-gray-600` 1px · `--seed-radius-r4` · 높이 56 · 오른쪽 ⌄ 20.
- 담당: prototype-builder

#### fq-ui-36 · home.push-blocked · app-settings.push-blocked · Major
- 근거 태그: `usability:일반화 가능성` · `ui-detail:F`
- 문제: 같은 '알림 설정 열기' 버튼이 홈에서는 회색 선 · 글자 폭만큼(124.6×48), 앱 설정에서는 주황 선 · 전체 폭 · 높이 56(350×56)이다. DR-64 의 보조 버튼 높이는 48.
- 증거: `fq-ui-36--home--push-blocked--audit.json`(neutralOutline 124.6×48) · `fq-ui-36--app-settings--push-blocked--audit.json`(brandOutline 350×56).
- 고칠 방향: 두 곳 모두 강조 보조(brandOutline) · 전체 폭 350 · 높이 48 · 모서리 `r3` · 16 semibold.
- 담당: prototype-builder

#### fq-ui-29 · home.empty · home.resting · Minor
- 근거 태그: `ui-detail:H`
- 문제: home.empty 는 큰 빈 화면 '오늘은 잡힌 일정이 없어요' 바로 아래 '오늘 일정' 섹션에 또 '오늘 잡힌 일정이 없어요'가 나온다. home.resting 은 주황 '주문 다시 받기' 버튼과 바로 아래 '오늘은 쉬는 중' 스위치 — 같은 일을 하는 조작 두 개가 붙어 있다.
- 증거: 캡처 `home--empty.png` · `home--resting.png`.
- 고칠 방향: empty 에서 '오늘 일정' 섹션 빼기(빈 화면 블록이 대신 말함). resting 은 버튼 하나만 남기고 스위치 줄 숨기기(또는 반대).
- 담당: prototype-builder (구조 변경이면 structure-builder 확인)

#### fq-ui-30 · record-view.* · chat.closed · my-page.new-master · Minor
- 근거 태그: `ui-detail:H` · `usability:이해가능성`
- 문제: DR-76 ① (c)는 기록 보기 '읽기만 할 수 있어요'를 회색 제약 안내 상자로 정했는데, 지금은 면 없는 아이콘 + 글자다. 채팅 종료 안내와 마이 신규 기사 안내 앞에는 회색 점 원이 있어 라디오 버튼처럼 보인다.
- 증거: 캡처 `record-view--default.png` · `chat--closed.png` · `my-page--new-master.png`.
- 고칠 방향: 기록 보기 · 채팅 종료 안내 = 회색 상자 1개(`--seed-color-bg-neutral-weak` · `--seed-radius-r5` · 안쪽 16) + 자물쇠 아이콘 20. 회색 점 원은 정보 아이콘(ⓘ 20) 또는 아이콘 없이.
- 담당: prototype-builder

#### fq-ui-33 · signup-review.default · Minor
- 근거 태그: `ui-detail:A` · `ui-detail:H`
- 문제: 단계 목록 줄마다 앞에 검은 번호 원 + 아이콘 타일이 둘 다 있어 시작 표시가 두 개다. 맨 위는 56 정도의 작은 그림이 왼쪽, 주황 칩이 오른쪽 끝에 떨어져 있어 구성이 어색하다.
- 증거: 캡처 `signup-review--default.png`.
- 고칠 방향: 번호 원(24) 하나만 남기고 아이콘 타일 빼기(또는 그 반대). 맨 위 그림은 96 일러스트 단계로 키워 가운데, 칩은 제목 아래 줄.
- 담당: prototype-builder

#### fq-ui-37 · training.default · needs-fix · offline · Minor
- 근거 태그: `ui-detail:H`
- 문제: 맨 위 진행 블록 머리 '이수한 교육 2 / 4과정'과 바로 아래 목록 머리 '이수한 교육'이 같은 제목으로 두 번 나온다.
- 증거: 캡처 `training--default.png`.
- 고칠 방향: 위 블록 머리를 다른 말로 바꾸거나(문구는 ux-writer), 목록 머리를 뺀다.
- 담당: ux-writer · prototype-builder

#### fq-ui-39 · job-list.default · offline (점검 요청 줄) · Minor
- 근거 태그: `law:유사의 법칙` · `usability:이해가능성`
- 문제: 다른 줄의 예정 칩('방문 예정' · '시공 예정')은 회색인데 '점검 예정'만 ▲ 노란 경고 칩이다. 예정일 뿐인데 문제가 있는 것처럼 보인다.
- 증거: 캡처 `job-list--default.png` · `job-list--offline.png`.
- 고칠 방향: '점검 예정' = 회색 칩. ▲ 노랑은 할 일이 있는 상태('답이 필요해요' 등)에만.
- 담당: prototype-builder

#### fq-ui-42 · job-list.tab-done · settlement.* · Minor
- 근거 태그: `ui-detail:I`
- 문제: 같은 목록 안 금액 표기가 '83,500원'(부호 없음)과 '+126,000원'(부호 있음)으로 섞여 있다.
- 증거: 캡처 `job-list--tab-done.png` · `settlement--default.png`.
- 고칠 방향: 한 가지로 — 부호 없이 금액만 두고 상태는 칩(지급 예정 · 받았어요)이 말하게.
- 담당: prototype-builder

### D. 그래픽 · 아이콘 · 색

#### fq-ui-11 · offer-preview.fail-resting · fail-skill · fail-taken · fail-limit · fail-region · issue-report.as-fail-taken · Major
- 근거 태그: `ui-detail:M` · `usability:이해가능성`
- 문제: 이유가 다른 실패 5가지(쉬는 중 · 교육 필요 · 이미 수락됨 · 한도 초과 · 지역 밖)가 모두 같은 '문 + 빨간 X' 그림이다. 그림이 이유를 말해 주지 못한다.
- 증거: 캡처 `offer-preview--fail-resting.png` · `--fail-skill.png` · `--fail-taken.png` · `--fail-limit.png` · `--fail-region.png`.
- 고칠 방향: 이유별 그림 — 쉬는 중 = 달이 있는 달력(`schedule--rest-day` 그림 재사용) · 교육 필요 = 수료증 + 자물쇠 · 이미 수락 = 모래시계(`state-expired`) · 한도 = 겹친 클립보드 · 지역 밖 = 지도 핀 + X(`activity-settings--empty` 그림 계열). 빨강은 오류일 때만.
- 담당: prototype-builder (새 그림은 `assets/requests.md` 먼저)

#### fq-ui-22 · measure-flow.submit-confirm · submit-reconfirm · notices.* · issue-report.opinion-form.issue-type-sheet · support.inquiry-form.inquiry-type-sheet · withdraw.default.withdraw-reason-sheet · chat.*.quick-phrase-sheet · Major
- 근거 태그: `usability:일반화 가능성` · `law:유사의 법칙`
- 문제: ① 견적 보내기 확인 목록의 '촬영 동의' 아이콘이 확성기 — 마이 · 공지사항의 '공지' 아이콘과 같다(DR-46 '아이콘은 뜻이 하나'). ② 사유 · 유형 시트(문의 유형 5줄 · 접수 유형 4줄 · 탈퇴 사유 5줄 · 빠른 문구 5줄)는 줄마다 같은 아이콘이 반복돼 정보 없이 무게만 더한다.
- 증거: 캡처 `measure-flow--submit-confirm.png` · `my-page--default.png` · `support--inquiry-form--inquiry-type-sheet.png` · `withdraw--default--withdraw-reason-sheet.png` · `chat--default--quick-phrase-sheet.png`.
- 고칠 방향: ① '촬영 동의' = 카메라 타일(주황) 또는 방패(그린). ② 같은 아이콘이 모든 줄에 반복되는 시트는 아이콘을 빼고 글자 줄(높이 56)로.
- 담당: prototype-builder

#### fq-ui-23 · notices.default · offline · Major
- 근거 태그: `law:폰 레스토르프 효과` · `ui-detail:H`
- 문제: 공지 5줄 모두 주황 확성기 타일 + 안 읽음 주황 점 + 주황 '중요' 칩 + 주황 선택 필터 칩 — 화면 주황 비중이 1:2:7 을 크게 넘어 정작 '중요' 1건이 묻힌다. 분류(정산 · 교육 · 서비스 · 정책)가 있는데 아이콘은 하나다.
- 증거: 캡처 `notices--default.png` · `notices--offline.png`.
- 고칠 방향: 행 아이콘을 분류별로(정산 `tile-money` · 교육 `tile-certificate` · 서비스 `tile-work` · 정책 `tile-shield`), 그릇 색은 무채/그린. 주황은 '중요' 칩 하나와 선택 필터만. 안 읽음 점은 fq-ui-24 와 같은 값.
- 담당: prototype-builder

#### fq-ui-25 · install-flow.as-photos-incomplete · as-after-photos · after-photos · before-photos · measure-flow.photos · photos-partial · Major
- 근거 태그: `usability:이해가능성` · `law:유사의 법칙` · `pyramid-5`
- 문제: ① A/S '다음 차례 · 조치 후' 카드 그림이 그린 그릇 + 그린 체크 — 그린 체크는 앱 전체에서 '끝남'인데 '다음에 찍을 것'에 쓰였다. ② 사진을 다 찍은 상태의 큰 카드는 연회색 면에 그린 원 + 카메라 아이콘(아이콘 단계)만 있어, 같은 자리의 촬영 안내 일러스트(방 · 문 · 바닥 그림)에 비해 임시 그림처럼 보인다.
- 증거: 캡처 `install-flow--as-photos-incomplete.png` · `install-flow--after-photos.png` · `measure-flow--photos.png` vs `install-flow--before-photos-guide.png`.
- 고칠 방향: ① 다음 차례 그림은 무채 + 주황 포인트(그래픽 §2-1 아이콘 단계 규칙), 체크 없음. ② 다 찍은 카드 = 완료 일러스트 단계(96 · `done-install` 계열: 물체 + 오른쪽 아래 그린 체크 배지) 가운데.
- 담당: prototype-builder (새 그림은 `assets/requests.md`)

#### fq-ui-32 · install-flow.*consent* · measure-flow.*consent* · opk-camera.error · login.not-registered · training.empty · withdraw.done · app-gate.account-suspended · Major
- 근거 태그: `pyramid-5` · `ui-detail:M`
- 문제: graphics.project.md '흑백만으로 된 그래픽은 쓰지 않는다 · 몸통 일부를 주황/그린으로'와 달리, 동의 화면 카메라(검은 몸통) · 자물쇠(검은 몸통) · 미가입 사람(검은 실루엣)이 화면에서 가장 어두운 덩어리다. 교육 빈 화면 수료증 · 탈퇴 완료 문 · 계정 정지 카드는 거의 회색만이다. 같은 앱의 달력 · 지갑 · 문서 · 알림 그림(주황/그린 몸통)과 무게 · 색감이 다르다.
- 증거: 캡처 `install-flow--consent-again.png` · `measure-flow--default.png` · `login--not-registered.png` · `training--empty.png` · `withdraw--done.png` · `app-gate--account-suspended.png` vs `job-list--empty.png` · `settlement--empty.png` · `notifications--empty.png`.
- 고칠 방향: 카메라 몸통 = 주황 그라데이션(#F57231 → #C9480F) + 그래파이트 렌즈 테두리, 자물쇠 몸통 = 그래파이트 유지하되 고리 · 열쇠 구멍 주황 + 뒤 틴트 원 #FFEEE4, 사람 = 그래파이트 #3D4143 → 주황 옷 + 연회색 얼굴, 수료증 = 그린 리본 #3FA650 + 바탕 #E5F5E7, 탈퇴 완료 문 = 주황 손잡이 + 그린 체크 배지.
- 담당: prototype-builder (그림 제작은 `assets/requests.md` → 2D 담당 Claude)

#### fq-ui-35 · signup-review.terms · Major
- 근거 태그: `ui-detail:L` · `usability:행동유도성`
- 문제: 약관 동의 체크 원 중 안 고른 칸의 원이 바탕과 거의 구분되지 않는다. '모두 동의해요' 원도 같다. 고른 칸(그래파이트)만 보이고 나머지는 비활성처럼 보인다.
- 증거: `fq-ui-35--signup-review--terms--audit.json`(안 고른 원 `.n-chk-c` 24×24 · 면 rgb(238, 239, 241) · 바탕 대비 1.1:1 / 고른 원 rgb(42, 48, 56) · 대비 4.99:1).
- 고칠 방향: 안 고른 원 = 흰 바탕 + `--seed-color-palette-gray-600` 1.5px 선(바탕 대비 3:1 이상), 고른 원 = 그래파이트 채움 + 흰 체크(지금 그대로).
- 담당: prototype-builder

#### fq-ui-40 · legal-doc.default · Minor
- 근거 태그: `usability:정확성` · `llm-inferred`
- 문제: 약관 본문에 '이 문단은 자리표시 문구이며 실제 약관 본문이 아닙니다'가 그대로 보인다. 출시 수준 기준에서 '미완성' 신호.
- 증거: 캡처 `legal-doc--default.png`.
- 고칠 방향: 실제 본문 연결 전까지는 제목 + '전문 보기' 링크 형태로 두거나 자리표시 문단을 숨긴다.
- 담당: ux-writer · prototype-builder

### E. 줄바꿈 · 해상도

#### fq-ui-19 · 여러 화면 · Major
- 근거 태그: `ui-detail:G`
- 문제: 마지막 한두 낱말만 다음 줄로 넘어가는 문장(390 기준).
  - home.offline 설명 '…새 주문은 연결되면 알려 / 드려요'
  - install-flow.after-photos-partial · as-photos-partial · measure-flow.photos-partial 카드 '…잠긴 1칸은 서면으로 / 남겨요'
  - measure-flow.dimension-warning.proceed-anyway-sheet '…운영팀이 한 번 더 확인 / 해요'
  - offer-preview.offline '…연결되면 다시 눌러 / 주세요'
  - support.default 답변 '…받는 돈을 볼 / 수 있어요'
  - QR 확인 창 제목 '고객님 휴대폰으로 QR / 코드를 찍어 주세요'(낱말 'QR 코드'가 갈라짐)
  - job-detail.submit-failed · as-submit-failed 띠 '연결이 불안정했어요. 찍은 / 사진과 기록은…'(띠 폭의 60% 정도에서 일찍 꺾임)
  - (430) signup-review.default '…1분이면 / 돼요'
- 증거: 캡처 `home--offline.png` · `install-flow--after-photos-partial.png` · `measure-flow--dimension-warning--proceed-anyway-sheet.png` · `offer-preview--offline.png` · `support--default.png` · `install-flow--as-consent--consent-qr-dialog.png` · `job-detail--submit-failed.png`. 430 은 로컬 직접 확인.
- 고칠 방향: 본문 · 설명 문장에 `text-wrap: pretty`(제목은 `balance`) + `word-break: keep-all`. 'QR 코드'는 붙임표 없는 줄바꿈 금지 공백(U+00A0). 띠 안 글자 상자 `max-width` 제한 해제. 그래도 남으면 문구 줄이기(ux-writer).
- 담당: prototype-builder · ux-writer

#### fq-ui-21 · offer-preview.default · company (360×640) · Major
- 근거 태그: `ui-detail:G` · `ui-detail:F`
- 문제: 360 폭에서 '고객이 원하는 방문 날짜' 줄의 날짜가 '11월 12일 / 목요일'로 두 줄 꺾이고, 오른쪽 '▲ 내 일정과 겹쳐요' 칩이 날짜를 밀어낸다. 주문 수락 결정에 쓰는 날짜가 깨져 보인다(DR-40 최소 지원 폭).
- 증거: 로컬 360×640 직접 확인(measure 는 390 만 재므로 수치 없음).
- 고칠 방향: 날짜 한 줄 고정(`white-space: nowrap`), 폭이 모자라면(줄 안쪽 폭 < 300) 칩을 날짜 · 시간 아래 줄로 내린다. 칩 글자는 14 유지.
- 담당: prototype-builder

### F. 화면 · 모션 공통 메모 (지적 아님)

- 측정해 보니 문제없음: 행 라벨 '활동 지역' 16px · 대비 6.62:1(`fq-ui-17--activity-settings--default--audit.json`) · 탭 바 글자 13px · 대비 6.62:1(`fq-ui-46--home--default--audit.json`) · 정산 보류 회색 금액 48px · 대비 6.52:1(`fq-ui-48--settlement-detail--on-hold--audit.json`) · 주 버튼 #C9480F 흰 글자 4.75:1 · 주 버튼 높이 56(DR-64 ①) · 하단 버튼 좌우 20(x 20 · 폭 350).
- 잘 된 점: 주 버튼 · 보조 버튼 체계와 하단 고정, 스켈레톤 모양, 시트 겹침 순서(딤 → 시트), 시트 · 토스트 모션 길이(300ms · 3초), 600 이상 폭의 가운데 600 정렬, 360 에서 큰 금액 단계 축소(113,500원 · 85,000원 한 줄 유지), 2D 빈 화면 그림(달력 · 지갑 · 클립보드 · 알림 종)의 색감.
- 내가 직접 띄운 화면(360 · 430 · 768 16장 · 애니메이션 기록)은 저장소에 남기지 않았다(이 파일 하나만 쓰라는 지시). 재현은 같은 주소를 같은 폭으로 열면 된다.
