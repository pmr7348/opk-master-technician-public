해결됨 — 라운드 13 PASS
해결됨 — 라운드 12 PASS

# fix-list · 라운드 11 (최대 3라운드)

> 라운드 상한(3) 초과 회차 — 사용자 판단 필요. 아래 순위는 사용자가 '계속(한 라운드 더)'을 고를 때 쓰는 목록이다. 선택지: 계속 · 기준 조정 · P3 되돌림. `/build` 배정 전에 사용자 확인이 먼저다.
> 라운드 11 재검수(2026-11-12, build-log 라운드 22 뒤 · 코드 해시 sha256:12a0f790…): FAIL — 미해결 Major 2(rv-82 남은 경로 · rv-88) · Minor 2(rv-86 · 87). 앞 라운드 open 중 rv-83 · 84 · 85 해결, rv-82 는 15개 상태 중 14개 해결. 지난 목록은 history/fix-list-r10.md.
> 순위 2(rv-88)는 설계 파일(design-rules.md DR-33 · content.json 기존 키 삭제)을 바꾸므로 G3 재승인 대상이다 — 이 라운드의 설계 수정을 모아 재승인 한 번.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-82 | job-detail.as-scheduled (issue-report.as-detail-warranty · company-as-detail 에서 수락한 뒤 [작업 상세 보기]) | Major | 보증 안 · 업체 소속 점검 요청을 수락해도 작업 상세가 보증 밖 표본(야탑동 45-6)과 '받는 돈 25,000원'으로 열린다. as-accepted 가 수락한 요청 종류를 ?pick= 또는 세션 값으로 넘기고(rv-76 · rv-72 방식), as-scheduled 는 그 작업의 원장 값으로 — 보증 안 = 보증 안 집 주소 · 돈 칸 없음, 업체 = 돈 칸 없음. 계약 상태를 늘리는 쪽이면 structure-builder 로 P2 되돌림 제안 | prototype-builder | prd · ui-detail:I · usability:정확성 · pyramid-2 |
| 2 | rv-88 | offer-preview.company (· slot-sheet · propose-sheet · customer-photo-dialog) | Major | 업체 소속 새 주문이 '수락하면 이만큼 받아요 85,000원' + 산식을 보이면서 '정산은 한울도어에서 받아요'를 함께 둔다. 금액 · 산식을 빼고 issue-report.company-as-detail 처럼 '정산은 {company}에서 받아요' 한 줄로. ux-writer: offer-preview.company 의 payout-label · payout-amount · payout-formula(-short) 키 제거 · rules-builder: DR-33 대상을 `company` · `company-*` 업체 소속 상태 전부로 · prototype-builder: 키가 없으면 금액 Display · 산식 · 스크롤 머리줄 금액을 그리지 않음 | ux-writer · rules-builder → prototype-builder | prd · usability:일관성 · usability:정확성 · ui-detail:I |
| 3 | rv-86 | notifications.default → job-detail.quote-expired · install-offer | Minor | 구미동 · 정자동 견적 알림을 누르면 다른 작업(정자동 123-4)이 열린다. 알림 줄이 원장 작업 id 를 ?pick= 으로 넘기고(구미동 → quote-expired?pick=d2 · 정자동 견적 결제 → done?pick=d1), 문맥 없는 quote-expired 표본을 마감된 작업 d2 로. 구미동 마감 이유(작업 목록 '시공은 다른 기사님께 넘어갔어요' ↔ '고객이 결제하지 않아 마감')를 하나로 | prototype-builder | usability:정확성 · usability:일관성 · ui-detail:I |

- 남은 open 지적(review.json): rv-87 Minor(activity-settings.rest-edit.rest-overlap-dialog — 20일 '확정된 작업 1건'이 일정 · 작업 목록에 없는 시공 후보일 작업. jobsOn 을 myVisits 와 같은 기준으로). 원장(ledger.ts) 한 곳을 고치는 일이라 순위 3 과 같은 라운드에 함께 고쳐도 된다.
- 점검 도구 보강 제안(prototype-builder): ledger-check 에 '알림 → 열리는 작업 = 알림 작업' · '수락한 점검 요청 종류 → 작업 상세 돈 칸' · '쉬는 날 겹침 = 일정 화면 작업 날짜' 대조를 더하고, cells-check ⑨(업체 상태 금액 0)의 범위를 `company-*` 에서 업체 소속 상태 전부(`company` 포함)로 넓힌다.
- 빌더 질문 판정: ① offer-preview.company 금액 → 업체 소속 화면 전반의 금액 숨김에 어긋남 → rv-88(Major) ② 보증 안 점검 수락 뒤 as-scheduled 25,000원 → 문맥을 실어 코드로 고칠 수 있음 → rv-82 에 남김(Major).
