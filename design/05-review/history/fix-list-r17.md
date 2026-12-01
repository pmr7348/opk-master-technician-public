해결됨 — 라운드 17 PASS (rv-124 · 125 해결 · rv-127 일부 남음 Minor — review.json 참고)

# fix-list · 라운드 16 (시각 다듬기 재검수)

> **수정 상한(3라운드)을 넘긴 회차** — 사용자 요청 다듬기 라운드가 이어진 것이라 목록은 쓰지만, `/build` 를 배정하기 전에 **사용자 확인이 먼저**다(계속 · 기준 조정 · 여기서 마침).
> 판정: FAIL — 미해결 Major 1(rv-124) · Minor 5(rv-123 · 125 · 126 · 127 · 128). 점수: 위계 5 · 가독성 5 · 밀도 5 · 일관성 4 · 사용성 3 · 라이팅 4. 코드 해시 sha256:452ec7ab… · 캡처 439/439. 지난 목록은 history/fix-list-r15.md (rv-94 · 111 · 118 ~ 123 중 7개 해결 · rv-123 남음).
> 수치 근거는 `design/04-build/evidence/rv-*--audit.json`(이번 회차 measure). 고친 뒤 같은 선택자로 `--phase after` 를 남겨 주세요.
> 이번 목록에는 설계 파일(content.json) 변경이 없다 — rv-123 을 문구로 고치기로 하면 그때 ux-writer · G3 재승인.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-124 | opk-camera.default · loading · processing · offline · video-recording | **Major** | 어두운 카메라 화면의 닫기(X) 아이콘 색이 바탕과 같다(rgb(26,28,32) / rgb(26,28,32) · 대비 1:1 — 측정 rv-124--opk-camera--default--audit.json). `.c-x` 의 `color: inherit` 를 SEED ghost 버튼 기본 글자색이 이긴다 → `.c-cam` 안 닫기 버튼 글자색을 static-white 로 우선 적용. 고친 뒤 default · loading 을 같은 선택자(`.c-x svg`)로 measure | prototype-builder | pyramid-2 · usability:사용자 주도권 · usability:오류회복성 · ui-detail:H |
| 2 | rv-125 | opk-camera.loading | Minor | **rv-122 수정의 부작용** — 불러오는 중 틀 350×648 · 셔터 y732 와 켜진 뒤 350×624 · y708 이 달라, 켜질 때 틀이 줄고 셔터가 24 뛴다. 뼈대의 셔터 이름 자리 · 위 줄 제목 자리를 켜진 화면과 같은 높이로 | prototype-builder | ui-detail:E · usability:예측가능성 · law:도허티 임계 |
| 3 | rv-127 | install-flow.offline | Minor | 이번에 연결한 사진 줄 — 찍은 줄도 바로 카메라(온라인은 크게 보기) · 돌아오는 곳이 before-photos(온라인). PhotoStep 과 같은 규칙(찍은 줄 → 크게 보기 · 남은 줄 → 고르기 → 카메라)으로, 돌아오는 곳은 offline 유지 | prototype-builder | usability:일반화 가능성 · usability:예측가능성 |

- 남은 Minor(rv-123 · 126 · 128)는 review.json 에만 두고 다음 라운드로 넘긴다 — rv-128(파손 사진 올린 뒤 썸네일 · 고른 종류 유지)은 rv-127 과 같은 파일(InstallB.tsx)이라 함께 고쳐도 된다.
- 묶음 순서 제안: 코드(1 · 2 — CameraB.tsx · s3.css/r25.css 한 번에, 3 — InstallB.tsx) → 재캡처 → `/audit final`.
