# fix-list · 라운드 10 (최대 3라운드)

> 라운드 상한(3) 초과 회차 — 사용자 판단 필요. 아래 순위는 사용자가 '계속(한 라운드 더)'을 고를 때 쓰는 목록이다. 선택지: 계속 · 기준 조정 · P3 되돌림. `/build` 배정 전에 사용자 확인이 먼저다.
> 라운드 10 재검수(2026-11-12, build-log 라운드 21 뒤 · 코드 해시 sha256:e4a1cf44…): FAIL — 미해결 Major 1(rv-82) · Minor 3(rv-83 · 84 · 85). 앞 라운드 open 7개(rv-75 ~ 81)는 모두 해결. 지난 목록은 history/fix-list-r9.md.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-82 | job-detail.company-done 외 (company-install-offer · company-as-done · as-done-warranty · quote-expired · abandoned · cancelled · *-submit-cancelled · install-offer-expired · 점검 수락 뒤 as-scheduled) | Major | 첫 화면 아래 '이 작업으로 받는 돈' 칸이 상태와 관계없이 85,000 / 25,000 으로 그려진다(src/screens/job-detail/index.tsx 241 · data.ts 161). content 에 row.payout 이 없는 company-* 는 칸을 그리지 않고(DR-33), 금액은 원장 정산 줄에서(quote-expired 34,000), 받을 돈이 없는 상태(포기 · 취소 · 마감 · 보증 점검)는 칸을 숨기거나 '정산 없음' 류 문구로(새 키면 ux-writer). 보증 안 · 업체 점검 수락 뒤 as-scheduled 는 rv-76 처럼 문맥을 실어 돈 칸을 맞춘다(계약 상태가 필요하면 structure-builder 로 P2 되돌림 제안) | prototype-builder | prd · ui-detail:I · usability:정확성 · pyramid-2 |
| 2 | rv-83 | job-detail.default · flag-reschedule · as-scheduled · offline · abandoned · cancelled | Minor | 13일 방문 작업 주소를 '방문 전날부터 보여요' 로 숨기는데 오늘(12일)이 전날이고, 같은 작업이 offline · abandoned · cancelled 에서는 전체 주소를 보인다. 숨김을 '오늘 < 방문일 − 1일' 로 계산하고 모든 상태에 같은 규칙 | prototype-builder | usability:일관성 · usability:정확성 · prd |
| 3 | rv-84 | issue-report.as-accepted · job-detail.as-* | Minor | 점검 단계 날짜(요청 11.10 · 날짜 확정 11.12)가 고정값이라 접수 내역 '11월 9일 접수' · job-detail.as-scheduled '예약 11.10' 과 다르다 → 원장 as13 에서 읽기. 점검 상태의 '요청 내용 철거가 필요해요'(index.tsx 237 고정)를 점검 증상 값으로 | prototype-builder | ui-detail:I · usability:일관성 |

- 남은 open 지적(review.json): rv-85 Minor(알림 n4 · n9 '수정구 신흥동' 견적 소식이 앱 어디에도 없는 작업 · 정산을 가리킴 · 마감 8일 전 → 결과 1일 전 순서 어긋남 / activity-settings 쉬는 날 '11월 24일 · 겹치는 작업 1건' 이 원장에 없는 작업 — 24일은 교육 신청일). 모두 src/mocks 표본을 원장(ledger.ts)에 묶는 일이라 순위 2 · 3 과 같은 라운드에 함께 고쳐도 된다.
- 점검 도구 보강 제안(prototype-builder): 390 캡처 · cells-check 가 첫 화면(844) 위만 봐서 rv-82 를 놓쳤다. cells-check 에 '전체 높이 글자에서 금액 ↔ 머리 금액 · 상태(업체 · 보증 · 취소)' 대조를 더하고, ledger-check 에 '알림 지역 ∈ 원장 작업' · '쉬는 날 busy = 원장 작업 날짜' · '점검 단계 날짜 = 원장 asked · 수락일' · '주소 숨김 = 방문일 − 1 > 오늘' 을 더한다.
- 빌더 한계 판정: ① 보증 안/밖 · 업체 수락 뒤 같은 as-scheduled → rv-82 에 포함(Major) ② company-done 이 개인 정산 작업과 같은 작업 → 다른 계정이라 지적 없음 ③ 지난 소식 알림 원장 미연결 → rv-85(Minor).
