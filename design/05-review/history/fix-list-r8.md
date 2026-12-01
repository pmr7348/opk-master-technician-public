# fix-list · 라운드 8 (최대 3라운드)

> 라운드 상한(3) 초과 회차 — 사용자 판단 필요. 아래 순위는 사용자가 '계속(한 라운드 더)'을 고를 때 쓰는 목록이다. 선택지: 계속 · 기준 조정 · P3 되돌림. `/build` 배정 전에 사용자 확인이 먼저다.
> 라운드 8 재검수(2026-11-12, build-log 라운드 19 뒤 · 코드 해시 sha256:be4aaeb6…): FAIL — 미해결 Major 1(rv-69) · Minor 5(rv-70 ~ 74). 앞 라운드 open 20개(rv-14 · rv-50 ~ 68)는 모두 해결. 지난 목록은 history/fix-list-r7.md.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-69 | install-flow.default (· damage-report-sheet · stop-install-sheet) | Major | 시공 제품 확인 줄 '여닫이문 1짝 · 손잡이 세트 1개' → 오늘 시공 작업 표본(서현동 · 미닫이문 1짝)과 같게. install-flow 가 src/mocks/b2data.ts sample.door 대신 data.ts jobSample(시공 상태)을 쓰게 하고, cells-check 작업 표본 대조에 install-flow 를 넣는다 | prototype-builder | prd · usability:정확성 · pyramid-2 |
| 2 | rv-71 | job-detail.as-arrival-day 외 점검 당일 이후 상태 | Minor | 점검 예정(as-scheduled 13일)과 점검 당일 이후(12일 · 같은 야탑동 주소)가 역행 · 오늘 9시 실측과 같은 시각 → 당일 이후 상태를 다른 점검 작업(오늘 일정에 있는 시각 · schedule 12일 · job-list 에 그 줄)으로 나누거나 날짜를 맞춘다 | prototype-builder | usability:일관성 · usability:정확성 |
| 3 | rv-72 | settlement.default → settlement-detail | Minor | 목록 줄(구미동 · 서현동)이 다른 작업 상세를 열고, 상세 paid · on-hold 의 [작업 보기]가 정자동 작업을 연다 → ?state 없이 고른 줄 id 를 넘겨(location state 등) 상세 · [작업 보기]가 그 줄 표본을 쓰게. 어렵다면 목록 표본 줄 수를 상세 상태 수에 맞춘다 | prototype-builder | usability:정확성 · usability:예측가능성 |

- 남은 open 지적(review.json): rv-70 Minor(진행 단계 '견적 11.13' — 오늘 11.12 뒤, 시공 제안 이후 상태 전부) · rv-73 Minor(10일 일정 표본 j0 · 활동 지역 요약 '정자동 외 2곳' ↔ region-edit 2곳 · 보증 점검 시공일 야탑동 11월 8일) · rv-74 Minor(미닫이문 교육 미이수 ↔ 미닫이문 시공 작업 · 교육 11월 20일 오전 10시 ↔ 시공 같은 시각). 모두 src/mocks 표본 값 정리라 순위 1 ~ 3 과 같은 라운드에 함께 고쳐도 된다.
- 점검 도구 보강 제안(prototype-builder): cells-check 에 '완료 진행 단계 날짜 > 오늘' · install-flow 를 포함한 작업 표본 대조 · 목록 줄 → 상세 머리 값 대조를 더한다.
- 사용자 확인이 남은 정책 가정(이번 판정은 화면 일관성만): rv-63 점검 처리 6단계(동의 · 증상 · 조치 전 사진 · 조치 내용 · 조치 후 사진 · 제출) · rv-68 추가 작업 여러 개 고르기.
