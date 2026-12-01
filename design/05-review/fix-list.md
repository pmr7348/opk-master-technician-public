해결됨 — 라운드 20 PASS
해결됨 — 라운드 19 PASS

# fix-list · 라운드 18 (사용자 직접 지적 반영 재검수)

> **수정 상한(3라운드)을 넘긴 회차** — G5 승인 뒤 사용자 요청 다듬기 라운드라 목록은 쓰지만, `/build` 를 배정하기 전에 **사용자 확인이 먼저**다(계속 · 기준 조정 · 여기서 마침).
> 판정: FAIL — 미해결 Major 2(rv-130 · 131) · Minor 4(rv-127 · 129 · 132 · 133). 점수: 위계 5 · 가독성 3 · 밀도 3 · 일관성 4 · 사용성 4 · 라이팅 5. 코드 해시 sha256:58a5c91e… · 캡처 439/439. 지난 목록은 history/fix-list-r17.md.
> 사용자 지적 두 가지(제목 ↔ 내용 16 · 하단 버튼 영역)는 화면에 반영됐다. 아래 1 · 2 는 그 수정(r28.css)이 다른 곳에 만든 부작용이다.
> 수치 근거는 `design/04-build/evidence/rv-13*--audit.json`(이번 회차 measure). 고친 뒤 같은 선택자로 `--phase after` 를 남겨 주세요.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-130 | offer-preview.default · offline · job-detail.install-offer · company-install-offer · settlement-detail.offline (+ job-detail.offline-*-arrival-day 3칸) | **Major** | 하단 영역이 12 커지고(윗변 y708 → 696) 제목 아래가 12 늘어, 첫 화면 끝 잘림 선이 **섹션 머리 위**에 떨어진다 — offer-preview.default '작업 내용' 제목(y672.6~699.6)과 스크롤 단서 '철거 · 고객 사진도 있어요' 가 페이드 안에서 흐려지고, offline 은 제목이 영역 윗변에 반쯤 잘린다. 빈 틈을 끼우지 않고(DR-4) 잘림 선이 내용 줄에 오게: 페이드 x6 → DR-4 값 x5 · 위쪽 기존 여백(금액 블록 아래 · 띠 안쪽)을 줄여 머리 + 단서 줄이 페이드 위로 — offer-preview.company 모양이 기준 | prototype-builder | ui-detail:A · ui-detail:G · usability:이해가능성 · usability:예측가능성 |
| 2 | rv-131 | measure-flow.dimensions · dimensions-incomplete | **Major** | 묶음 제목 '위 · 가운데 · 아래' → 자기 입력 줄 16 = 앞 묶음 → 제목 16 — 어느 묶음 이름인지 근접으로 안 읽힌다. 섹션 제목과 묶음 제목을 나눠, 묶음 제목은 자기 입력 줄에 x2 안팎으로 붙이고 묶음 사이는 그보다 넓게 | prototype-builder | law:근접의 법칙 · ui-detail:C · usability:정확성 · pyramid-2 |
| 3 | rv-132 | settlement-detail.default · on-hold · offline · issue-report.as-detail | Minor | 제목 → 첫 줄 글자 거리가 영수증 머리 14.5 · 정보 줄 머리 30.5 로 같은 화면에서 두 배 차이. '제목 → 보이는 첫 내용' 16 기준으로, 안쪽 위 여백이 있는 줄 목록(.s-info) 앞은 그만큼 빼고 .s-rc-h 도 같은 기준에 | prototype-builder | ui-detail:C · usability:일반화 가능성 · law:유사의 법칙 |

- 남은 Minor(rv-127 · 129 · 133)는 review.json 에만 두고 다음 라운드로 넘긴다.
- **rv-133(rules-builder)**: DR-4(페이드 x5) · DR-6(하단 영역 136 · 버튼 사이 x4) · visual-spec(섹션 제목 아래) 문서 값이 화면과 다르다. 1 · 2 의 결정이 나온 뒤 rules-builder 가 한 번에 고치고 **G3 재승인**(수정 라운드 묶음 재승인 한 번).
- 묶음 순서 제안: 코드(1 · 2 · 3 — r28.css 한 파일 + 필요하면 OfferPreview · JobDetail · SettlementDetail 위쪽 여백) → 재캡처 → `/audit final` → rules-builder 문서 정리(rv-133) → G3 · G5 재승인.
