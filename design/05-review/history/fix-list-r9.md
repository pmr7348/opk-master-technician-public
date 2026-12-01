# fix-list · 라운드 9 (최대 3라운드)

> 라운드 상한(3) 초과 회차 — 사용자 판단 필요. 아래 순위는 사용자가 '계속(한 라운드 더)'을 고를 때 쓰는 목록이다. 선택지: 계속 · 기준 조정 · P3 되돌림. `/build` 배정 전에 사용자 확인이 먼저다.
> 라운드 9 재검수(2026-11-12, build-log 라운드 20 뒤 · 코드 해시 sha256:b120a930…): FAIL — 미해결 Major 2(rv-76 · rv-77) · Minor 5(rv-75 · 78 · 79 · 80 · 81). 앞 라운드 open 6개(rv-69 ~ 74)는 모두 해결. 지난 목록은 history/fix-list-r8.md.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-76 | settlement.company → job-detail.quote-expired (?pick=d2) | Major | 업체 소속 정산 목록 '실측 · 구미동' 줄이 개인용 quote-expired 를 열어 '실측비 30,000원은 받아요' 가 보인다(DR-33 금액 숨김 위반). 업체 경로에서 연 실측 마감은 금액 줄을 숨긴다(c2 에 업체 문맥을 실어 measureFee 를 null 로). 업체용 상태가 계약에 필요하다고 보면 structure-builder 로 P2 되돌림 제안 | prototype-builder | prd · usability:정확성 · pyramid-2 |
| 2 | rv-77 | notifications.default | Major | 입금 알림 제목이 알림 값 없이 t(`type.${kind}`) 로 불려 기본 자리 값 85,000 이 나온다(src/screens/notifications/index.tsx 96). 제목에도 그 알림의 amount 를 넘긴다. n6 시각은 지급일(11월 10일)에서, n8 보류 금액은 p5(74,000)에서 가져온다 | prototype-builder | ui-detail:I · usability:정확성 · pyramid-2 |
| 3 | rv-75 | job-detail.as-arrival-day 외 점검 당일 이후 상태 · install-flow.as-consent-reused | Minor | 이매동 점검 집이 작업 목록 완료 d3(미닫이문 2짝 · 11월 3일 시공)와 같은 주소인데 여닫이문 1짝 · 보증 밖 정산 25,000 · 이전 동의 '11월 8일'. 시공 목록에 없는 다른 집으로 두고 보증 안/밖 · 동의 날짜를 그 집 시공일에 맞춘다. 포기 g1 주소도 완료 d5 와 다르게 | prototype-builder | usability:일관성 · usability:정확성 |

- 남은 open 지적(review.json): rv-78 Minor(정산 상세 p2 '정산 조정 −4,000' 이유 없음 + (i) 설명은 '미리 받은 실측비') · rv-79 Minor(여닫이문 교육 11월 3일 이수 ↔ 여닫이문 시공 10월 30일 · 11월 2일 · fail-skill '방화문' 교육이 교육 목록 · 신청 시트에 없음) · rv-80 Minor(진행 중 6건 ↔ fail-limit '한 번에 5건까지') · rv-81 Minor(실측 기록 문 2개 ↔ 정자동 실측 여닫이문 1짝). 모두 src/mocks 표본 값 정리라 순위 1 ~ 3 과 같은 라운드에 함께 고쳐도 된다. rv-78 에서 차감이 정책이면 항목 이름 · 설명 키는 ux-writer 몫.
- 점검 도구 보강 제안(prototype-builder): cells-check 에 '같은 주소 · 다른 문 종류' · '알림 금액 · 시각 ↔ 정산 표본' · '업체 목록에서 연 상세에 금액 노출' · '교육 이수일 ≤ 그 문 첫 시공일' · '진행 중 수 ≤ 수락 한도' 대조를 더한다. ?pick 경로는 캡처 칸이 아니므로 rowCheck 에 업체 목록(c1 ~ c3)과 금액 숨김 여부를 넣는다.
