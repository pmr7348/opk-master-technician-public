# fix-list · 라운드 14 (시각 디테일 다듬기 라운드)

> **사용자 요청 회차** — "전체적으로 UI · GUI 시각 디테일을 검수하고 다듬고 싶다, 깔끔하게 보이고 싶다". 수정 상한(3라운드)을 넘긴 회차라 이 목록은 사용자 요청대로 **순위 제한 없이 전부**를 묶음으로 적었다. `/build` 배정 전에 사용자 확인이 먼저다.
> 판정: FAIL — 미해결 Major 6(rv-91 · 92 · 93 · 94 · 95 · 96) · Minor 22. 점수: 위계 4 · 가독성 3 · 밀도 4 · 일관성 2 · 사용성 3 · 라이팅 4. 코드 해시 sha256:19f44097… · 캡처 439/439. 지난 목록은 history/fix-list-r13.md.
> 수치 근거는 모두 `design/04-build/evidence/rv-9x~rv-117--*--audit.json` (measure --phase audit). 고친 뒤에는 같은 선택자로 `--phase after` 를 남겨 주세요.
> **설계 파일 변경이 있는 행**(A1 design-rules 규칙 추가 · B5 content.json 기존 값 변경 · C7 content.json 키 추가)은 이 라운드 설계 수정을 모아 **G3 재승인 한 번**으로 받는다.

## A. 규칙 · 공통 컴포넌트 · 토큰 — 한 곳을 고치면 여러 화면이 같이 고쳐지는 것 (먼저)

| 순위 | 지적 id | 화면.상태 (대표) | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| A1 | rv-90 | signup-review.default 외 목록 줄 · 고르는 줄 · 단계 줄 · 알림 줄 · 확인 목록 전부 | Minor (사용자 지적) | **여러 줄 줄의 앞 · 뒤 요소를 제목 첫 줄 기준 위 정렬.** ① rules-builder: design-rules 에 규칙 추가 — '두 줄 이상인 줄의 앞 요소(번호 · 라디오 · 체크 · 아이콘 타일)와 뒤 요소(칩 · 금액 · 꺾쇠)는 세로 중심 = 제목 첫 줄 중심(align-items: flex-start + (첫 줄 높이 − 요소 높이)/2 위 여백), 한 줄짜리 줄은 가운데' ② prototype-builder: ListRow(.s-row) · RadioRow(label.k-pick) · CheckRow · 가입 단계 줄(.s3-sl-card) · 알림 줄(.n-row) · 확인 목록 줄에 한 번에 적용. 지금은 꺾쇠 · 라디오 · 타일이 제목보다 12~23 아래, job-list 완료 탭은 한 줄 안에서 금액(위) · 타일(가운데)이 섞이고 알림 줄만 위 정렬이다 | rules-builder → prototype-builder | ui-detail:D · usability:일반화 가능성 · law:근접의 법칙 |
| A2 | rv-91 | offer-preview.default 외 라디오 고르는 줄 전부(시트 17종 · 회원 종류 · 파손 종류) | **Major** | **안 고른 라디오 줄에도 회색 선 1px.** `.k-pick-wrap` 기본에 `box-shadow: inset 0 0 0 1px var(--seed-color-palette-gray-600)`(체크 줄 `label.k-check.is-row` 와 같은 값), 고르면 지금처럼 1.5px carrot-600 + carrot-100. DR-76 ④ · surface-fix-list '선으로' | prototype-builder | ui-detail:H · usability:일반화 가능성 · law:공통 영역의 법칙 |
| A3 | rv-92 | offer-preview.default.propose-sheet 외 시트 설명 전부 | **Major** | **시트 설명 단어 줄바꿈.** `src/styles/qa3.css:45` keep-all 목록에 `.seed-bottom-sheet__description` · `__title` 추가(+ text-wrap: pretty). '동 / 의하면' · '다 / 음' · '있 / 어요' · '일정이 / 에요' · '확인 / 해요' 가 없어지는지 360 · 390 재캡처로 확인 | prototype-builder | ui-detail:G · usability:이해가능성 |
| A4 | rv-99 | home.default.rest-toast 외 토스트 전부 | Minor | **토스트 한 줄 알약.** `.b-toast` 에 `width: max-content; max-width: calc(100% - var(--seed-dimension-x5) * 2)` — 지금 폭 195 에 묶여 '활동 지역을 / 저장했어요'처럼 두 줄. 세로 자리(is-low)도 하단 버튼 · 탭 바 위 x4 로 통일 | prototype-builder | ui-detail:G · usability:반응성 |
| A5 | rv-98 | notices.error 외 빈 화면 · 오류 · 끊김 · 완료 · 실패 화면 | Minor | **상태 화면 틀 하나로.** Empty(.s-empty) · Status 가 같은 그림 크기(160 정사각)와 같은 세로 자리를 쓰게 — 지금 160×160 · y120 과 160×120 · y300~366 두 틀이 섞이고, y120 틀은 아래 큰 빈 면 | prototype-builder | ui-detail:M · usability:일반화 가능성 · law:유사의 법칙 |
| A6 | rv-100 | job-detail.offline 외 끊김 띠 전부 | Minor | **끊김 띠 하나로.** OfflineBanner 를 '제목 위 · 설명 아래' 두 줄 쌓음 기본(설명 없으면 제목만)으로, 좌우 나눔 변형 제거 · 설명 전폭 keep-all(measure-flow.offline-submit 일찍 꺾임 포함) | prototype-builder | usability:일반화 가능성 · law:유사의 법칙 |
| A7 | rv-101 | offer-preview.default 외 ▲ 주의 칩 전부 | Minor | **▲ 아이콘 뒤 띄움.** `.k-badge-ico` 에 `margin-right: var(--seed-dimension-x1)` — '⚠내 일정과 겹쳐요' · '⚠보류' 등이 붙어 읽힘 | prototype-builder | ui-detail:B · usability:일반화 가능성 |
| A8 | rv-102 | measure-flow.default.consent-paper-dialog 외 확인 창 전부 | Minor | **확인 창 버튼 규칙 하나.** 두 버튼 글자가 모두 짧으면 나란히 같은 폭(1fr 1fr), 길면 위아래 전폭(주 버튼 위) — 지금 글자 폭(82.8 / 141.2) · 같은 폭(113 / 111) · 위아래(232) 세 가지 | prototype-builder | usability:일반화 가능성 · law:유사의 법칙 |
| A9 | rv-105 | activity-settings.region-edit.save-toast 외 누른 뒤 남는 주 버튼 | Minor | **눌림 색이 남지 않게.** brandSolid hover 색은 `@media (hover: hover)` 안에서만, focus 는 `:focus-visible` 링만 — 지금 누른 뒤 rgb(166,58,11) 로 남음(평소 rgb(201,72,15)) | prototype-builder | usability:예측가능성 · ui-detail:L |
| A10 | rv-104 | offer-preview.loading 외 불러오는 중 화면 | Minor | **불러오는 중 안내 자리 하나로.** LoadingScreen — 안내 글은 머리 뼈대 바로 아래 t5 muted 한 줄. offer-preview(하단 버튼 위) · opk-camera(굵은 큰 글자)도 같은 컴포넌트로 | prototype-builder | usability:일반화 가능성 · usability:반응성 |
| A11 | rv-111 | record-view.offline 외 좁은 열 안내 · 메타 | Minor | **좁은 열 외톨이 꺾임.** 짧은 안내 · 메타에 text-wrap: balance + keep-all, 가운뎃점이 줄 끝에 홀로 남지 않게, 띠 · 칸 설명 max-width 제한 걷기, schedule 첫 줄 '다음 일정' 칩을 제목 줄로 올려 메타 한 줄 유지 | prototype-builder | ui-detail:G · usability:이해가능성 |
| A12 | rv-107 | job-detail.measuring 외 작업 상세 머리 칩 | Minor | **작업 상세 상태 칩 의미 틴트 + 모든 상태에 칩.** 진행 중 = brand · 예정 · 기다림 = neutral · 완료 = positive · 보류 · 주의 = warning(DR-69 ③). arrival-day · install-offer · install-accepting · install-arrival-day · as-arrival-day 등 칩 없는 상태에도 칩(문구 키는 ux-writer) | prototype-builder (문구 ux-writer) | ui-detail:A · usability:일반화 가능성 |

## B. 화면별 — 규칙 위반(Major)

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| B1 | rv-95 | notifications.default · notices.default · notices.offline | **Major** | **안 읽음 점을 제목 앞에서 오른쪽으로.** 지금 안 읽은 줄 제목 x92 · 읽은 줄 x76 — 점을 꺾쇠 왼쪽(제목 첫 줄 높이)으로 옮겨 제목 시작선을 x76 하나로(DR-55) | prototype-builder | ui-detail:D · usability:일반화 가능성 |
| B2 | rv-96 | chat.default · empty · send-failed · closed · offline | **Major** | **채팅 입력 줄 DR-74 대로.** 빠른 문구 칩 줄(알약) + 전폭 알약 입력칸 안 오른쪽 보내기 아이콘 버튼 44. 지금 높이 40 · 52 · 52, 입력칸 폭 161.7, 보내기는 밖에 회색 면 | prototype-builder | ui-detail:D · usability:일반화 가능성 · law:피츠의 법칙 |
| B3 | rv-93 | app-gate.maintenance · session-expired | **Major** | **안심 안내 회색 면 걷기.** `.n-note.is-gate` 를 면 없는 줄(방패 아이콘 16 + t5 muted, 흰 바탕)로 — DR-72 → DR-76 | prototype-builder | ui-detail:H · usability:일반화 가능성 · law:폰 레스토르프 효과 |
| B4 | rv-94 | training.default · offline · needs-fix · default.training-apply-sheet | **Major** | **교육 범위 두 칸 높이 같게.** `.t-scope` grid-auto-rows: 1fr · `.t-scope-desc` nowrap — 지금 79 / 98 (DR-61) | prototype-builder (B5 와 함께) | ui-detail:D · ui-detail:G · usability:일반화 가능성 |
| B5 | rv-94 | training.* 시공 범위 설명 | **Major** | **설명을 한 줄 짧은 말로** — '미닫이문 · 여닫이문 시공 교육을 마쳤어요' → 예: '미닫이 · 여닫이까지'(content.json 기존 값 변경 · G3 재승인 대상) | ux-writer | ui-detail:G · usability:일반화 가능성 |

## C. 화면별 — 다듬기(Minor)

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| C1 | rv-97 | signup-review.default | Minor | '어떻게 일하세요?' 제목 ↔ 첫 고르는 줄 간격 0 → `margin-top: var(--seed-dimension-x3)`(DR-75 12~16) | prototype-builder | ui-detail:C · law:근접의 법칙 |
| C2 | rv-116 | notifications.default · offline | Minor | 줄 오른쪽 꺾쇠(y186-206)와 더보기(40×40 · y200-240) 겹침 · 44 미만 → 더보기 하나를 제목 첫 줄 높이 44×44 로, 꺾쇠 제거(rules-builder 확인) | prototype-builder | law:피츠의 법칙 · ui-detail:H |
| C3 | rv-103 | job-detail 연락 묶음이 있는 모든 상태 | Minor | '채팅하기'에 말풍선 선 아이콘 20 — 위 '고객에게 전화 · 길찾기'와 같은 모양(DR-64) | prototype-builder | ui-detail:H · usability:일반화 가능성 |
| C4 | rv-115 | job-detail.done · as-done | Minor | 제목과 '이 작업으로 83,500원을 받아요'가 둘 다 22px 굵게 → 금액 문장을 2순위(18 · 금액만 굵게) 또는 '받을 돈' 라벨 + 숫자 묶음으로 | prototype-builder | ui-detail:A |
| C5 | rv-108 | measure-flow.submit-confirm · submit-reconfirm | Minor | 확인 목록 '견적' 줄 금액을 초록 칩 → 굵은 숫자(t6Bold · tabular · 오른쪽 20 선) | prototype-builder | ui-detail:H · ui-detail:I |
| C6 | rv-106 | job-detail.submit-reconfirm · measure-flow.submit-reconfirm | Minor | 금액 바뀜 표시를 AmountCompare 하나로 — '›' 꺾쇠 → '→', 차이 줄에 단위, 두 화면 같은 짜임 | prototype-builder | ui-detail:I · ui-detail:H · usability:일반화 가능성 |
| C7 | rv-106 | 위 두 화면 차이 문구 | Minor | 차이 문장 키 추가(예: '{diff}원 늘었어요' · '{diff}원 줄었어요') — content.json 키 추가 | ux-writer | ui-detail:I |
| C8 | rv-109 | measure-flow · install-flow 의 consent-qr-dialog 전부 | Minor | QR 칸(192)이 창 왼쪽(x59)에 붙고 오른쪽 80 빔 → 창 가운데 정렬 | prototype-builder | ui-detail:D · law:프래그난츠 법칙 |
| C9 | rv-110 | login.code-failed · signup-review.verify-failed | Minor | 한 오류에 빨강 띠 + 노랑 칸/칩 → '고치면 되는 주의'는 띠도 노랑(▲)으로, 빨강은 되돌릴 수 없는 실패에만 | prototype-builder | usability:일반화 가능성 · usability:오류감지성 |
| C10 | rv-112 | activity-settings.account-verifying | Minor | '계좌 확인 중' 칩이 x20, 줄 글은 x76 → 칩을 줄 글 열(x76)에 | prototype-builder | ui-detail:D · law:근접의 법칙 |
| C11 | rv-113 | app-settings.offline | Minor | 끊김 띠 + 회색 상자 같은 안내 두 번 → 띠 설명 하나로 합치고 회색 상자 제거(띠 문구는 ux-writer 확인) | prototype-builder | ui-detail:H · law:인지 부하 |
| C12 | rv-114 | issue-report.as-accepting | Minor | 빈 화면 + 스피너 → offer-preview.accepting 처럼 요청 내용 유지 + 하단 주 버튼만 비활성 '수락하고 있어요'(DR-63) | prototype-builder | usability:일반화 가능성 · usability:반응성 |
| C13 | rv-117 | install-flow.as-consent-reused | Minor | 글자 버튼 '이번엔 사진 없이'의 보이는 글자가 20 선 안쪽 → 음수 margin-left 로 글자를 20 선에 맞추거나 하단 기본 보조 버튼으로(DR-1) | prototype-builder | ui-detail:D |

- 묶음 순서 제안: A1(규칙 먼저 확정) → A2 · A3 · A4 · A7 · A9(CSS 한 줄 수준) → A5 · A6 · A8 · A10 · A11 · A12(공통 컴포넌트) → B1 ~ B5 → C1 ~ C13. A1 · B5 · C7 · A12 문구는 설계 파일 변경이라 이 라운드에서 모아 G3 재승인.
- 고친 뒤 확인: 같은 선택자로 measure `--phase after`(rv-90 은 home · job-list.tab-done · settlement · schedule · signup-review · offer-preview.accepting · notifications 7화면), 시트 · 토스트 · 상태 화면은 360 · 390 재캡처.
