해결됨 — 라운드 6 PASS

> 라운드 6 재검수(2026-11-11, G5 승인 뒤 변경분): rv-44 · rv-45 해결. 미해결 Critical · Major 0, 모든 차원 4점 이상 — PASS. 새 Minor 4(rv-46 · 47 · 48 · 49)는 review.json 에만 둔다.
> 라운드 5 재검수(2026-11-11, 사용자 '한 라운드 더' 다시 선택): 라운드 4 open 지적 4개(rv-40 · 41 · 42 · 43) 모두 해결. 미해결 Critical · Major 0, 모든 차원 4점 이상 — PASS. 남은 Minor 2(rv-44 · rv-45)는 review.json 에만 둔다.
> 라운드 4 재검수(2026-11-11, 사용자 '한 라운드 더' 선택): 라운드 3 open 지적 7개(rv-14 · 34 · 35 · 36 · 37 · 38 · 39) 모두 해결. 라운드 4 FAIL(rv-41 Major — 작업 상세 날짜 모순) — 상한(3)을 넘긴 회차라 새 fix-list 를 쓰지 않는다. 사용자 판단 필요(/build 로 넘기지 않음). 남은 지적은 review.json.
> 라운드 3 재검수(2026-11-11): 아래 r2 항목 rv-32 · rv-06 · rv-19 해결됨. 라운드 3 FAIL(rv-34 · rv-35 Major) — 라운드 상한(3) 도달로 새 fix-list 를 쓰지 않는다. 사용자 판단 필요(/build 로 넘기지 않음). 남은 지적은 review.json.

# fix-list · 라운드 2 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-32 | measure-flow.submit-reconfirm | Major | 단계 목록 6줄 오른쪽 상태 알약이 빈 조각(폭 20 높이 8)이다. 제출 화면 상태 알약이 submit-reconfirm 묶음에 없는 summary.state.done 키를 찾는다 — submit-confirm 의 같은 키를 쓰거나 값 없는 키를 빈 알약으로 그리지 않게 | prototype-builder | writing:원칙8 · ui-detail:H · usability:정확성 |
| 2 | rv-06 | install-flow.after-photos-partial · job-detail.submit-failed 외 | Major | DR-4 첫 화면 끝: ① 가림 안내 줄이 하단 영역에 15px 잘림 ② 실패 · offline 상태의 섹션 제목 '고객이 요청한 내용' 이 페이드 띠 안에서 흐려짐(submit-failed · install-submit-failed · as-submit-failed · offline-measuring · offline-installing · offline-as-in-progress). 줄 맞춤 대상에 안내 줄 · 섹션 제목 포함 | prototype-builder | ui-detail:M · ui-detail:G · usability:이해가능성 |
| 3 | rv-19 | install-flow.offline (사진 단계 공통) | Minor | '다음 차례' 줄 버튼의 회색 면(rgb(243, 244, 245)) 제거 — app.css `.b-row.is-next .b-row-btn` 공통 규칙(DR-41 · DR-76 · §6) | prototype-builder | usability:일관성 · ui-detail:H |

- 남은 open 지적(rv-14 · rv-22 · rv-27 · rv-29 · rv-31 · rv-33, 모두 Minor)은 review.json 에 두고 다음 라운드로 넘긴다.
- ux-writer 몫(같이 진행 가능): rv-22 서면 기록 비활성 이유 키 · rv-31 알림 시트 제목 · rv-33 시행일 안내 해요체 · build-log '문구 키 필요(P5-1)' ① ② ④.
