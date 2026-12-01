# 모션 증거 (라운드 14 · 라운드 17 에서 04 · 06 · 13 갱신)

촬영 방법(라운드 17 갱신분 04 · 06 · 13 은 `design/05-review/full-qa/motion-frames.cjs` — 화면을 모션 켠 채로 열고 새로 생기는 애니메이션을 만들어지는 즉시 멈춘 뒤 currentTime 을 프레임 ms 로 옮겨 찍음. 시작 시각은 `anim-probe.cjs` 가 기록): Playwright(390×844)로 화면을 연 뒤 모션을 시작시키고, 페이지의 모든 애니메이션을 멈춰 `currentTime` 을 아래 ms 로 옮겨 찍었다(타이밍이 결정적). 카운트업 · 누름 · 토글은 JS · 입력이 만드는 값이라 실제 시간 순서로 찍고 프레임 아래에 잰 시각을 적었다. 모든 파일은 가로로 이어 붙인 1장이다.
정지 캡처(`?state=` 주소 · 캡처 도구의 모션 끄기)에서는 길이 0 이 되어 끝 상태로 보이는 것을 capture 전체 439장으로 확인했다.

| 파일 | 무엇이 | 프레임(ms) | 길이 · easing |
|---|---|---|---|
| 01-screen-push-frames.png | 화면 이동 push — 새 화면이 오른쪽에서 8%(약 31px) 들어오며 페이드, 본문 섹션은 40ms 간격으로 이어서 올라옴 | 0 · 80 · 160 · 240 · 320 | 300ms · cubic-bezier(0.32, 0.72, 0, 1) |
| 02-screen-back-frames.png | 뒤로 — push 와 반대 방향(왼쪽에서 8%) | 0 · 80 · 160 · 240 · 320 | 300ms · 같은 easing |
| 03-screen-modal-frames.png | 모달형 화면(카메라) — 아래에서 6%(약 23px) 올라오며 페이드 | 0 · 80 · 160 · 240 · 320 | 300ms · 같은 easing |
| 04-tab-fade-list-enter-frames.png | (r17) 탭 전환 — 위 머리 · 아래 탭 바는 그대로, 본문만 150ms 페이드. 섹션 제목이 먼저 오르고 그 섹션 줄들이 40ms 씩 뒤따름(화면 하나에 지연 카운터 하나 · 6개까지, 이후 200ms 고정 · 줄 최대 280ms). 탭 아이콘 팝은 탭을 바꾼 순간 한 번 | 0 · 40 · 120 · 200 · 320 · 480 | 본문 페이드 150ms (0.2, 0, 0, 1) · 제목 · 줄 모두 250ms (0.05, 0.7, 0.1, 1) |
| 05-sheet-open-frames.png | 시트 아래→위 + 딤 페이드, 고른 줄의 체크가 그려짐 | 0 · 80 · 160 · 240 · 320 | SEED BottomSheet(drawer-slide-from-bottom · fade-in) 300ms · 체크 360ms |
| 06-accept-success-frames.png | (r17) 수락 성공 — 그림 바운스(강조 1개) 0ms → 제목 80ms → 금액 160ms → 날짜 200ms. 머리 '수락 완료'는 150ms 페이드(드로잉 없음) | 0 · 160 · 320 · 480 · 760 · 1000 | 그림 480ms (0.34, 1.56, 0.64, 1) · 제목 · 금액 · 날짜 250ms (0.05, 0.7, 0.1, 1) |
| 07-otp-fail-shake-frames.png | (프레임은 라운드 14 · 값은 r17 로 ±8px · 2왕복으로 바뀜 — 프레임 재촬영 안 함) 인증번호 틀림 — 입력 칸 좌우 흔들림(±4px) 한 번 · 오류 문구는 120ms 뒤 페이드인 | 0 · 60 · 120 · 200 · 300 · 420 | 420ms · (0.2, 0, 0, 1) |
| 08-progress-bars-frames.png | 교육 이수 막대 — 칸이 왼쪽에서 차례로 채워짐(칸 간격 80ms) | 0 · 120 · 240 · 400 · 600 · 800 | 600ms · (0.32, 0.72, 0, 1) |
| 09-toggle-frames.png | 토글(SEED Switch) — 트랙 색 · 손잡이 이동 | 누른 뒤 실측 149 · 215 · 282 · 350 · 416 | SEED 값(150ms 안팎) |
| 10-press-frames.png | 누름 피드백 — scale 0.98(`matrix(0.98,0,0,0.98,0,0)`) + 배경 톤, 뗄 때 되돌아옴 | 누름 100ms 뒤 · 뗌 250ms 뒤 | 100ms · (0.2, 0, 0, 1) |
| 11-countup-frames.png | 정산 금액 카운트업 | 실측 81 · 147 · 215 · 280 · 347 · 413 · 481 | 700ms · easeOutCubic |
| 12-toast-frames.png | 토스트 — 아래에서 짧게 등장 → 머묾 → 사라짐(자동으로 닫히는 3초에 맞춤), 체크 드로잉 | 0 · 100 · 240 · 1500 · 2850 · 2950 | 3000ms 한 벌 (등장 ≈240ms · 퇴장 ≈210ms) |
| 13-photo-step-frames.png | (r17 신규) 사진 단계 install-flow.before-photos-incomplete — 애니메이션 24 → 14개(스켈레톤 제외). 안내 그림 떠 있음 · 썸네일 팝 3 · 체크 배지 팝 3 제거, 무한 반복은 '다음 차례 줄 링 맥박' 1개만(2.5초 뒤 시작 · 정지 프레임에는 안 보임) | 0 · 120 · 240 · 400 · 700 · 1200 | 줄 250ms · 막대 600ms |

## 움직임 줄이기(prefers-reduced-motion: reduce) 확인

Playwright `reducedMotion: "reduce"` 와 기본값을 같은 주소로 비교한 값이다.

| 항목 | 기본 | 줄이기 |
|---|---|---|
| 화면 이동 `#root` (이동 60ms 뒤) | `m-push` 300ms · transform `matrix(1,0,0,1,8.7,0)` · opacity 0.72 | `m-fade` 200ms · transform `none` · opacity 0.41 |
| 화면 진입 섹션(`.b-scroll > .b-in`) | `m-rise` 250ms · `translateY(8px)` | `m-fade` 200ms · transform `none` |
| 누름(`.s-list button` 누른 채 200ms) | `matrix(0.98, 0, 0, 0.98, 0, 0)` | `none` |
| 2D 그림 떠 있음(`m-float`) | 1개 | 0개 |

→ 이동 · 확대 · 반복은 꺼지고 나타나는 것만 짧은 페이드로 남는다.

## 정지 상태(?state=) 보증

- 캡처 도구가 애니메이션 길이를 0 으로 만든다(config `capture.freezeMotion`). 모든 새 규칙은 끝 모양이 보통 모양이 되게 짰다 — 채움 방식은 `backwards`(시작 전에만 적용), 무한 반복 키프레임은 0% · 100% 가 보통 모양.
- 화면 전환(`html[data-nav]`)은 앱 안 이동에서만 달린다. 주소 직접 진입 · `__HARNESS_CAPTURE__` 에서는 달리지 않는다(`src/lib/nav.ts`).
- 카운트업은 `__HARNESS_CAPTURE__` · 움직임 줄이기에서 바로 최종값(`useCountUp`).
