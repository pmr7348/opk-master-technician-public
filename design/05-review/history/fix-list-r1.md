# fix-list · 라운드 1 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-01 | job-detail.default.give-up-sheet | Major | 포기 사유 시트 · 일정 변경 시트(default · install-scheduled · as-scheduled)에 고를 사유 · 날짜 줄을 넣고, 고르기 전에는 확정 버튼 비활성(F11 · F12). 사유 문구 키가 없으면 ux-writer 에 요청 | prototype-builder | prd · usability:사전방지성 · pyramid-2 |
| 2 | rv-02 · rv-03 · rv-04 | job-detail.offline · measure-flow.dimension-warning · measure-flow.submit-reconfirm | Major | 화면에 날것 문구가 보이는 3곳: ① job-detail.offline 제목 키 이름 노출 ② dimension-warning 설명의 {point} · {diff} 미치환(경고 mock 값도 실제로 차이 나게) ③ submit-reconfirm '원원' — 숫자만 넘기기 | prototype-builder | writing:원칙8 · ui-detail:I · usability:정확성 |
| 3 | rv-05 | install-flow.before-photos-guide | Major | '다음 차례' 알약을 읽히게(흰 글자 · 연살구 면 → 연한 주황 면 + 진한 주황 글자 또는 주황 채움 + 흰 글자). 사진 단계 모든 화면 공통 부품(PhotoSlotRow) | prototype-builder | ui-detail:A · usability:이해가능성 |

- 남은 open 지적(rv-06 · rv-07 Major, rv-08 ~ rv-26 Minor)은 review.json 에 두고 다음 라운드로 넘긴다. rv-06(첫 화면 끝 잘림) · rv-07(만료 상태 카운트다운)은 다음 라운드 우선순위 1 · 2.
