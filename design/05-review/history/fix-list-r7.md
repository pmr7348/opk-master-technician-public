# fix-list · 라운드 7 (최대 3라운드)

> 라운드 상한(3) 초과 회차 — 사용자 판단 필요. 아래 순위는 사용자가 '계속(한 라운드 더)'을 고를 때 쓰는 목록이다. 선택지: 계속 · 기준 조정 · P3 되돌림. `/build` 배정 전에 사용자 확인이 먼저다.
> 라운드 7 재검수(2026-11-12, 전체 QA 4단계 뒤 · 코드 해시 sha256:7d5d3869…): FAIL — 미해결 Major 5(rv-50 ~ 54) · Minor 15(rv-14 회귀 · rv-55 ~ 68). 앞 라운드 open 4개(rv-46 ~ 49)는 해결. 지난 목록은 history/fix-list-r6.md.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-53 | issue-report.as-accepted → job-detail.as-scheduled | Major | A/S 수락 결과의 [작업 상세 보기]가 상태 없이 job-detail(default · 실측 작업)을 연다 → `go("job-detail", "as-scheduled")`(flows F8-4). as-accepted '11월 13일' · as-scheduled '정자동 · 11월 14일 오전 10시' · job-list A/S 줄 '야탑동 · 11월 15일 오전 11시' 를 한 표본(야탑동 · 13일)으로. flow-recheck F8 에 이 클릭 구간 추가 | prototype-builder | prd · usability:예측가능성 · usability:정확성 · pyramid-2 |
| 2 | rv-54 | job-detail.flag-dispute · flag-consent-refused · install-offer-expired · (schedule j2 → install-arrival-day) | Major | src/mocks/timeline.ts: flag-* 상태가 기본값(11.13)에 걸려 '방문한 날 11월 13일'(내일) · 실측 진행 중인데 방문일 내일 → 실측한 작업(11.12)으로. install-offer-expired '실측한 날 11월 20일' → 11.12. 일정 '오후 2시 시공 · 서현동 · 미닫이문' 줄이 '정자동 · 오전 9시' 시공 상세를 여는 것을 맞춘다 | prototype-builder | usability:정확성 · pyramid-2 · prd |
| 3 | rv-52 | issue-report.as-detail · company-as-detail | Major | '보증 밖 · 점검하면 25,000원' 인데 '보증 끝난 날 2027년 11월 8일'(미래). 보증 밖 표본을 보증이 이미 끝난 작업(시공한 날 · 보증 끝난 날 모두 과거)으로 as-detail-warranty 와 나눈다(src/mocks/bundle5.ts as) | prototype-builder | usability:정확성 · pyramid-2 · prd |

- 남은 open 지적(review.json): rv-50 Major(signup-review.needs-fix 보완 이유 묶음 x 0 — 측정: design/04-build/evidence/rv-50--signup-review--needs-fix--audit.json) · rv-51 Major(activity-settings 계좌 '신한은행 · 끝자리' 숫자 빠짐 — 표본 `masked` ↔ 문구 `{last}`) · Minor rv-14 · rv-55 ~ 68. rv-50 · rv-51 은 한 줄짜리 수정이라 순위 1 ~ 3 과 같은 라운드에 함께 고쳐도 된다.
- ux-writer 몫(같이 진행 가능): rv-57 영수증 '미리 받은 실측비' 두 번 · rv-59 settlement.offline 섹션 이름 · rv-14 의 줄바꿈 금지 공백(가운뎃점 묶음 · '시공 후 점검') · rv-66 사진 단계 끊김 설명 키(없으면).
- 점검 도구 보강 제안(prototype-builder): cells-check 에 '빈 변수(자리 뒤가 빈 글자)' · '지난 일 라벨(…한 날 · …끝난 날) + 오늘 뒤 날짜' · '같은 작업 id 의 날짜 · 지역 · 문 종류가 화면마다 같은가' 검사.
