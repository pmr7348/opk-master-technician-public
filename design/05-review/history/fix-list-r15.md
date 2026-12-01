# fix-list · 라운드 15 (시각 다듬기 재검수)

> **수정 상한(3라운드)을 넘긴 회차** — 사용자 요청 다듬기 라운드의 이어짐이라 목록은 쓰되, `/build` · `/write-copy` 배정 전에 **사용자 확인이 먼저**다(계속 · 기준 조정 · 여기서 마침).
> 판정: FAIL — 미해결 Major 1(rv-94) · Minor 7. 점수: 위계 4 · 가독성 4 · 밀도 4 · 일관성 3 · 사용성 4 · 라이팅 4. 코드 해시 sha256:8f98baa7… · 캡처 439/439. 지난 목록은 history/fix-list-r14.md (rv-90 ~ 117 중 26개 해결).
> 수치 근거는 `design/04-build/evidence/rv-*--audit.json`(이번 회차 measure). 고친 뒤 같은 선택자로 `--phase after` 를 남겨 주세요.
> **설계 파일 변경이 있는 행**(1 · 2 · 8 — content.json 기존 값 변경)은 모아서 G3 재승인 한 번으로 받는다.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-94 | training.default · offline · needs-fix · default.training-apply-sheet | **Major** | 두 칸 높이(98/98)는 맞았지만 설명이 19 / 38 로 다르고 '미닫이문 ·' 가운뎃점이 줄 끝에 홀로 남는다(DR-61 설명 한 줄 · nowrap). **시공 가능 설명을 한 줄 짧은 말로**(예: '{door}까지' + door 값 '미닫이 · 여닫이') → 문구가 들어오면 `.t-scope-desc` white-space: nowrap(빌더 메모대로). 360 · 390 에서 두 설명 높이 같게 | ux-writer → prototype-builder | ui-detail:D · ui-detail:G · usability:일반화 가능성 |
| 2 | rv-111 | app-gate.maintenance · notifications.default · chat.closed · opk-camera.review.mask-popover · support.default | Minor | '쓸 / 수 없어요' · '볼 / 수 있어요' · '할 / 수' · '가릴 / 수' · '지급 / 예정일' 말 덩어리 갈라짐 — record-view 와 같은 방식으로 줄바꿈 금지 공백(NBSP)으로 묶기. support 자주 묻는 질문 답은 balance → pretty | ux-writer (support 줄바꿈 방식은 prototype-builder) | ui-detail:G · usability:이해가능성 |
| 3 | rv-118 | job-detail.submit-reconfirm | Minor | 빨강 띠(critical) + 노랑 칩 한 사정 두 의미색 → 빨강 띠 빼기(또는 노랑). measure-flow.submit-reconfirm 과 머리 짜임 같게 | prototype-builder | usability:일반화 가능성 · usability:오류감지성 · law:유사의 법칙 |
| 4 | rv-121 | job-detail.default(길찾기 토스트) · permission-guide.denied · app-settings · opk-camera.storage-full | Minor | **이번 수정 부작용** — `.b-toast .seed-text { white-space: nowrap }`(r25.css 60줄) 때문에 25~32자 토스트가 알약 밖으로 넘칠 위험. nowrap 걷고 keep-all + balance(넘칠 때만 두 줄). 길찾기 토스트 360 · 390 확인 | prototype-builder | ui-detail:G · usability:반응성 |
| 5 | rv-119 | record-view.offline | Minor | **이번 수정 부작용** — 캡션 한 줄 고정으로 같은 말 세 개가 간격 8.4 로 붙어 한 줄처럼 읽힘 · 360 자간 축소. 칸 아래는 이름만, '연결되면 사진을 볼 수 있어요'는 세 칸 아래 한 번 | prototype-builder (문구 키는 ux-writer) | law:근접의 법칙 · ui-detail:B · ui-detail:G |
| 6 | rv-122 | opk-camera.loading | Minor | **이번 수정 부작용** — 흰 글줄 뼈대 → 어두운 카메라 화면 번쩍임. 어두운 바탕 + 사진 틀 · 셔터 자리 뼈대로 | prototype-builder | ui-detail:E · usability:예측가능성 · llm-inferred |
| 7 | rv-120 | home.empty | Minor | 그림 가운데(x115) · 제목 왼쪽(x20) 기준선 둘 → 한쪽으로 통일, 그림 그릇 160 정사각 | prototype-builder | ui-detail:D · usability:일반화 가능성 |
| 8 | rv-123 | measure-flow.photos | Minor | 제목과 카드 제목이 같은 '사진을 다 찍었어요' — 끝난 상태 카드 제목(photo-guide.card-title.done)을 다른 정보로 | ux-writer | writing:원칙5 · law:인지 부하 |

- 묶음 순서 제안: 문구(1 · 2 · 8 — ux-writer 한 번에, G3 재승인) → 코드(1 nowrap · 3 · 4 · 5 · 6 · 7 — prototype-builder 한 번에) → 재캡처 → `/audit final`.
- 우선 확인할 것: 4 · 5 · 6 은 라운드 25 수정이 만든 부작용이라 같은 파일(src/styles/r25.css · LoadingScreen)에서 되돌리거나 다듬으면 된다.
