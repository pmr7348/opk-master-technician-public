# 면 처리 수정 목록 (surface-fix-list) — prototype-builder 적용용

> 근거: design-rules.md **DR-76 '면 처리 기준'**(§9-5, 사용자 결정 2026-11-11). 작성: rules-builder · 2026-11-11 · `src/` 는 이 에이전트가 고치지 않았다.
> 기준 캡처: `design/04-build/captures/*.png`(390 기준) + 코드(`src/styles` · `src/ui` · `src/screens`)로 확인. 캡처에 없는 상태는 같은 컴포넌트를 쓰는 곳을 `코드 위치` 로 적었다.
> 처리 말뜻 — **제거** = 회색 면을 걷고 흰 바탕 위 글자 · 아이콘 · 간격으로 묶는다 · **선으로** = 흰 바탕 + 회색 선 1px(`--seed-color-palette-gray-600`), 고르면 주황 선 1.5px(`--seed-color-palette-carrot-600`) + 연한 주황 면(`--seed-color-palette-carrot-100`) · **흰 바탕+꺾쇠** = 누르는 줄(면 없음, 오른쪽 `chevron-right` 20px, 누르는 동안만 `bg-neutral-weak-pressed`) · **유지** = 예외 · 의미색 · 이미 면 없음.
> 선택지 공통 모양: 모서리 `--seed-radius-r4` · 높이 `--seed-dimension-x14` 이상 · 줄 사이 `--seed-dimension-x2` · 비활성은 흰 바탕 + `--seed-color-stroke-neutral-weak` 선 + `fg-neutral-muted` 글자. 체크 · 라디오 원 색은 지금 그대로.
> 공통 코드 한 곳을 고치면 여러 화면이 같이 바뀐다 — 아래 '한 번에 고치는 공통 코드' 참고.

## 요약 (화면별 바꿀 곳 = 처리가 '유지'가 아닌 행)
| 화면 | 바꿀 곳 | 유지 | 제거 | 선으로 | 흰 바탕+꺾쇠 |
|---|---|---|---|---|---|
| home | 3 | 1 | 3 | 0 | 0 |
| signup-review | 4 | 1 | 1 | 2 | 1 |
| support | 2 | 1 | 1 | 0 | 1 |
| training | 1 | 1 | 0 | 1 | 0 |
| issue-report | 2 | 2 | 1 | 1 | 0 |
| offer-preview | 3 | 1 | 1 | 2 | 0 |
| job-detail | 7 | 1 | 6 | 1 | 0 |
| install-flow | 4 | 2 | 1 | 2 | 1 |
| measure-flow | 4 | 3 | 1 | 2 | 1 |
| my-page | 2 | 2 | 2 | 0 | 0 |
| settlement | 1 | 2 | 0 | 1 | 0 |
| settlement-detail | 0 | 3 | 0 | 0 | 0 |
| activity-settings | 2 | 1 | 1 | 1 | 0 |
| record-view | 1 | 2 | 1 | 0 | 0 |
| app-gate | 1 | 1 | 1 | 0 | 0 |
| chat | 2 | 1 | 0 | 2 | 0 |
| login | 1 | 1 | 0 | 1 | 0 |
| job-list | 1 | 1 | 0 | 1 | 0 |
| schedule | 1 | 1 | 0 | 1 | 0 |
| notices | 1 | 0 | 0 | 1 | 0 |
| notifications | 1 | 0 | 0 | 1 | 0 |
| 공통 엔진 (ScreenPage · ScreenView) | 1 | 0 | 0 | 1 | 0 |
| **합계** | **45** | 28 | 20 | 21 | 4 |

## 한 번에 고치는 공통 코드 (권장 순서)
1. **`.b-day-wrap` · `.b-row-btn` · `.b-pickrow` 전역 덮어쓰기**(`styles/b.css:279-283`)에서 `background: layer-basement` 를 걷고 위 ④ 모양(선택지)과 ③ 모양(누르는 줄)으로 나눈다 — DayRow · Opt · OptX · 사진 줄이 한 번에 바뀐다. `styles/app.css:151` · `b.css:214` 의 `.b-day-wrap.is-on` 회색 면도 같이 교체.
2. **`.jd-face`(job-detail 쪽) · `.jd-card`(기본) · `.m-gauge` · `.m-co` · `.i-pay` · `.k-pend-card` · `.n-note` · `.n-qa` · `.b-tip` · `.n-faq li`**: 배경만 `transparent`(또는 규칙 삭제), 안쪽 `padding` 은 좌우 `--b-inset` 을 빼고 20px 여백선에 글자가 닿게 맞춘다. 면이 사라지는데 안쪽 들임을 그대로 두면 글자가 20px 선보다 안쪽으로 들어가 줄이 어긋난다.
3. **유지할 면 클래스는 건드리지 않는다**: `.m-stat` · `.s-sum` · `.s-receipt`(+ measure-flow quote 의 `.jd-face`) · record-view 읽기 안내 · `.b-shot` · `.t-scope-i` · `.k-field-box.is-locked` · `.n-bubble` · `.s-pill` · 구분 띠 `.b-band` · `.s-gap.is-band`. `.jd-face` 는 measure-flow quote 에서 쓰므로 클래스를 지우지 말고 job-detail 쪽만 새 이름(예: `.jd-plain`)으로 바꿔 면을 걷는다.
4. **`ActionButton variant="neutralWeak"`**(chat '빠른 문구' · 엔진)를 `neutralOutline` 으로. 선 색은 DR-64 ③ 과 같은 `palette-gray-600` 덮어쓰기.
5. **`.n-input-row` · `.s3-otp-c`**: 입력칸 규칙(흰 바탕 + 회색 선, 포커스 `stroke-neutral-contrast` 2px).
6. 적용 뒤 캡처로 **한 화면 한 묶음** 한도(DR-76 ①)를 확인한다 — 한 화면에 회색 면이 둘 이상 남으면 규칙 위반이다. design-rules.md 의 status 는 사용자 재승인 대상이라 건드리지 않는다.

## 화면별 표
### home
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default · resting · push-blocked · offline 등 토글 줄이 있는 모든 상태 | '오늘 주문 받는 중' 토글 카드 (`.i-pay.h-rest`, data-testid rest-toggle-row) | 회색 라운드 카드(r5) 안 라벨 + 스위치 | 면 없는 줄: 흰 바탕에 라벨 + 스위치. 좌우 20px 선 · 높이 `x14` 유지, 아래 기존 구분 띠가 경계 | **제거** | screens/home/index.tsx:114 · styles/s2.css:110 |
| 2 | company | 회사 소속 요약 (`.m-co.b-in`, data-testid company-note) | 회색 카드 안 건물 타일 + 글자 두 줄 | 면 없이 건물 아이콘 타일 + 글자 두 줄(굵은 줄 + muted 줄), 흰 바탕 | **제거** | screens/home/index.tsx:122 · styles/s2.css:149 |
| 3 | pre-approval | 심사 진행 카드 (`.k-pend-card`, data-testid review-progress) | 회색 카드 안 제목 + 3단계 체크 목록 | 면 없이 제목 + 3단계 목록(체크 원 · 글자), 흰 바탕. 아래 주 버튼 간격 `x6` 유지 | **제거** | screens/home/index.tsx:69 · styles/s2.css:41 · ui/b3.tsx:129 · ui/b2/kit.tsx:110 |
| 4 | default · company 등 | 해야 할 일 노랑 카드 · 알림 점 · 아이콘 타일 | 의미색(노랑) 면 · 장식 | 그대로 | **유지** | — |

### signup-review
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default (시작 전 단계 목록) | 단계 카드 3개 (`.s3-sl-card`) | 회색 카드(r4) 3장 + 안쪽 꺾쇠 | 흰 바탕 + 꺾쇠. 번호 원 · 세로 연결선 · 타일 · 시작 전 글자 유지, 카드 사이 간격 `x2` | **흰 바탕+꺾쇠** | screens/signup-review/Results.tsx:65 · styles/s3.css:205 |
| 2 | terms | '모두 동의해요' 줄 (`.n-chk.is-all`) | 회색 면 줄 | 선택지(DR-76 ④): 흰 바탕 + 회색 선 1px, 켜면 주황 선 1.5px + 연한 주황 면. 개별 약관 줄은 면 없음 그대로 | **선으로** | screens/signup-review/Results.tsx:28 · styles/new.css:108 |
| 3 | rejected | '이유' 상자 (`.n-qa.n-reject`) | 회색 면 상자 | 면 없이 '이유' 라벨(muted) + 굵은 이유 글, 흰 바탕 | **제거** | screens/signup-review/Results.tsx:127 · styles/new.css:57 |
| 4 | account · region (은행 · 지역 시트) | bank-sheet · region-sheet 선택지 (`Opt`) | 회색 라운드 줄 + 라디오 원 | 선택지(④): 흰 바탕 + 회색 선, 고른 줄 주황 선 + 연한 주황 면 | **선으로** | ui/b3.tsx:147 · ui/b2/kit.tsx:128 · screens/signup-review/InfoStep.tsx:17 · styles/b.css:279-283 |
| 5 | business · training · needs-fix · verify-failed | upload-source-sheet · 읽어 온 값 칸(`is-locked`) · 단계 목록 · 확인했어요 칩 | 이미 흰 바탕 + 꺾쇠 · 읽기 전용 회색 · 칩 | 그대로 | **유지** | — |

### support
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default | 자주 묻는 질문 3줄 (`.n-faq li`, `Faq`) | 회색 라운드 상자 줄, 펼치면 답이 상자 안 | 면 없는 접힘 줄: 흰 바탕 + 오른쪽 꺾쇠(⌃/⌄), 줄 사이 1px 구분선(`stroke-neutral-weak`, DR-76 ③ 예외), 답 글자는 줄 아래 muted | **흰 바탕+꺾쇠** | ui/b6.tsx:196 · styles/new.css:52 |
| 2 | inquiry-detail | 문의 내용 상자 · 답변 상자 (`.n-qa`, `.n-qa.is-answer`) | 회색 면 상자 2개 | 면 없이 라벨('문의 내용' · '답변') + 글. 두 블록 사이 구분 띠(DR-75) | **제거** | screens/support/index.tsx:117 · :122 · styles/new.css:57 |
| 3 | default · inquiry-form | 전화하기 회색 선 버튼 · 답변 칩 · 시트 PickRow · 입력칸 | 이미 DR-64 / 흰 바탕 | 그대로 | **유지** | — |

### training
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default · needs-fix · offline 등 | 범위 두 칸 '실측 가능 · 시공 가능' (`.t-scope-i`) | 연한 그린 면(의미색 · 회색 아님) | 그대로 — 회색 면 규칙 대상 밖, 화면의 유일한 면 (사용자 확인 사항 §10-9) | **유지** | styles/s2.css:95 |
| 2 | default · empty (training-apply-sheet) | 교육 고르기 선택지 (`Opt`) | 회색 라운드 줄 + 라디오 원 | 선택지(④) | **선으로** | screens/training/index.tsx:70 · ui/b3.tsx:147 |

### issue-report
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | as-detail · as-detail-warranty · company-as-detail · default | '점검하면 25,000원을 받아요' 줄 (`.i-pay.b-in`) | 회색 카드 안 원화 타일 + 굵은 한 줄 | 면 없이 원화 타일 + 굵은 한 줄, 흰 바탕 | **제거** | screens/issue-report/index.tsx:73 · styles/s2.css:110 |
| 2 | as-detail · as-detail-warranty | '점검할 곳' 라벨-값 줄 | 이미 면 없음 | 그대로 | **유지** | — |
| 3 | as-detail · as-detail-warranty · company-as-detail (as-slot-sheet) | 점검 날짜 선택지 (`DayRow`) | 회색 라운드 줄 + 라디오 원 | 선택지(④) | **선으로** | ui/OverlayHost.tsx:82 · ui/parts.tsx:63 · styles/b.css:279-283 |
| 4 | opinion-form (issue-type-sheet) | PickRow · 입력칸 · 문제 접수 버튼 | 이미 흰 바탕 + 꺾쇠 · 흰 바탕 + 선 | 그대로 | **유지** | — |

### offer-preview
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default · company 등 날짜 고르는 상태 | '고객이 원하는 방문 날짜' 3줄 (`DayRow`, `.b-day-wrap`) | 회색 라운드 줄 + 라디오 원 + '내 일정과 겹쳐요' 칩 | 선택지(④). 겹침 칩은 노랑 의미색 그대로 | **선으로** | screens/offer-preview/index.tsx:32 · :170 · ui/parts.tsx:63 · styles/b.css:279-283 |
| 2 | accepting · success | 고른 날짜 한 줄 (locked) | 회색 면(고른 줄) | 면 없이 체크 원 + 글자 한 줄(읽기 전용 확정 정보) | **제거** | screens/offer-preview/index.tsx:124 · styles/b.css:214 · :280 |
| 3 | default · company (slot-sheet · propose-sheet) | 시트 안 날짜 선택지 | 회색 라운드 줄 | 선택지(④) | **선으로** | ui/OverlayHost.tsx:82 |
| 4 | default · company | 작업 내용 줄 · 사진 · 안내 글 · 주 버튼 · 회색 선 버튼 | 이미 면 없음 / DR-64 | 그대로 | **유지** | — |

### job-detail
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | 모든 일반 상태 (flag 의미색 상태 제외) | 상태 요약 카드 (`.jd-card`, data-testid task-card) | 회색 카드 안 칩 + 제목 + 설명 + 스테퍼 | 면 없이 흰 바탕: 칩 · 제목 · 설명 · 스테퍼 (위아래 구분 띠 유지). `data-flag` 있는 노랑 · 주황 의미색 카드는 그대로 | **제거** | screens/job-detail/index.tsx:132 · styles/tune.css:38 |
| 2 | 모든 상태 | '가는 곳' 주소 면 (`.jd-face` + 주소 안내 글) | 회색 라운드 면 | 면 없이 주소 타일 + 라벨-값 + 안내 글(muted) | **제거** | screens/job-detail/index.tsx:153 · styles/tune.css:10 |
| 3 | 모든 상태 | '방문 일정' 면 (`.jd-face`) | 회색 라운드 면 | 면 없이 일정 타일 + 라벨-값 | **제거** | screens/job-detail/index.tsx:176 |
| 4 | 모든 상태 | '고객이 요청한 내용' 면 (`.jd-face`, 문 · 크기 · 철거) | 회색 라운드 면 | 면 없이 라벨-값 3줄(타일 유지) | **제거** | screens/job-detail/index.tsx:180 |
| 5 | 금액을 보이는 상태 | '받는 돈' 면 (`.jd-face`) | 회색 라운드 면 | 면 없이 라벨-값 한 줄 | **제거** | screens/job-detail/index.tsx:190 부근 |
| 6 | no-show-sheet | 시트 안 기록 면 (`.jd-face`, data-testid no-show-record) | 회색 라운드 면 | 면 없이 라벨-값 2줄 | **제거** | screens/job-detail/index.tsx:120 |
| 7 | reschedule-sheet · reschedule-reply-sheet · install-slot-sheet · give-up-sheet | 시트 안 날짜 · 사유 선택지 | 회색 라운드 줄 + 라디오 원 | 선택지(④) | **선으로** | ui/OverlayHost.tsx:82 · :96 |
| 8 | 모든 상태 | 고객에게 전화 · 길찾기 회색 선 버튼 · 스테퍼 | DR-64 / 장식 | 그대로 | **유지** | — |

### install-flow
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default 등 체크 목록을 쓰는 모든 상태 | 체크 항목 줄 (`.s3-chk-row`, '수량이 맞나요?' · '파손된 곳이 있나요?') | 회색 라운드 줄 + 체크 원 | 선택지(④): 흰 바탕 + 회색 선, 체크하면 주황 선 + 연한 주황 면, 체크 원 색 그대로 | **선으로** | ui/b2/InstallB.tsx:509 · styles/s3.css:217 |
| 2 | after-photos · after-photos-partial · after-photos-incomplete · as-before-photos · as-after-photos · as-photos-incomplete · as-photos-partial · as-photos-consent-pending | 사진 칸 줄 (`PhotoSlotRow`, `.b-row-btn`) | 회색 라운드 줄 전체 | 흰 바탕: 찍은 줄 = 꺾쇠 › 있는 누르는 줄, 안 찍은 · 잠긴 줄 = 면 없음. 줄 사이 간격 `x1`. 보는 줄(`.is-focus`)은 연회색 면 대신 썸네일 바깥 그래파이트 1.5px 선 + 굵은 이름 | **흰 바탕+꺾쇠** | components/custom/PhotoSlotRow · styles/b.css:129-132 · :279-283 |
| 3 | 위 사진 상태 전부 | 가림 안내 (`.b-tip`, '얼굴과 서류는 알아서 가려져요') | 회색 카드 안 방패 타일 + 글자 | 면 없이 방패 아이콘 + 글자 한 줄, 목록 아래 한 번(DR-41 ④) | **제거** | ui/b2/InstallB.tsx:173 · styles/b.css:156 |
| 4 | 위 사진 상태 전부 | '다음 차례' 카드 (`.b-shot`) | 회색 큰 카드 + 2D 안내 그림 | 그대로 — 그림 바탕 면(DR-76 ⑥), 화면당 1개 | **유지** | styles/b.css:110 |
| 5 | default (stop-install-sheet · damage-report-sheet) · as-out-of-warranty (ops-check-handling-sheet) · visit-handling-sheet | 시트 안 사유 · 종류 · 처리 선택지 (`OptX`) | 회색 라운드 줄 + 라디오/체크 원 | 선택지(④) | **선으로** | ui/b2/InstallB.tsx:297 · :302 · :314 · :336 · :436 |
| 6 | 모든 상태 | consent-* 시트 PickRow · 다이얼로그 · 입력칸 · 회색 선 버튼 | 이미 흰 바탕 | 그대로 | **유지** | — |

### measure-flow
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | site-check · site-check-incomplete | 현장 확인 항목 줄 5개 (체크 목록) | 회색 라운드 줄 + 체크 원 | 선택지(④) — install-flow 체크 목록과 같은 컴포넌트 | **선으로** | ui/b2/InstallB.tsx:509 · styles/s3.css:217 |
| 2 | photos · photos-partial · photos-incomplete · photos-consent-pending | 사진 칸 줄 (`PhotoSlotRow`) | 회색 라운드 줄 전체 | install-flow 와 같음: 흰 바탕 + 꺾쇠(찍은 줄) · 면 없음(안 찍은 · 잠긴 줄) · 간격 `x1` | **흰 바탕+꺾쇠** | components/custom/PhotoSlotRow · styles/b.css:279-283 |
| 3 | 위 사진 상태 전부 | 가림 안내 (`.b-tip`) | 회색 카드 | 면 없이 아이콘 + 글자 한 줄 | **제거** | ui/b2/InstallB.tsx:173 |
| 4 | photos 계열 | '다음 차례' 카드 (`.b-shot`) | 회색 큰 카드 + 그림 | 그대로 (그림 바탕 면) | **유지** | styles/b.css:110 |
| 5 | quote | 금액 상자 '제품값 · 시공비 · 추가 작업' (`.jd-face`) | 회색 라운드 면(계산 영수증) | 그대로 — 계산 영수증(DR-76 ①). 아래 '추가 작업 넣기' 버튼과 붙어 있으니 면과 버튼 사이 간격 `x3` 추가 | **유지** | ui/b2/MeasureFlow.tsx:196 |
| 6 | proposal · quote (change-reason-sheet · extra-work-sheet · stop-measure-sheet) | 시트 안 사유 · 추가 작업 선택지 (`OptX`) | 회색 라운드 줄 + 라디오 원 | 선택지(④) | **선으로** | ui/b2/MeasureFlow.tsx:120 · :205 |
| 7 | dimensions · default · consent-* | 입력칸 · 안내 · 시트 PickRow | 이미 흰 바탕 + 선 | 그대로 | **유지** | — |

### my-page
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default · pending-submit · new-master 등 | 이번 달 요약 두 칸 (`.m-stat`) | 회색 라운드 카드 2칸 | 그대로 — 이 화면의 숫자 요약 한 묶음(DR-76 ①) | **유지** | styles/s2.css:137 |
| 2 | default · pending-submit · new-master | '다음 등급까지 2건 남았어요' 게이지 카드 (`.m-gauge`) | 회색 라운드 카드 안 타일 + 제목 + 6칸 막대 + 등급 라벨 | 면 없이 흰 바탕: 타일 + 제목 + 막대 + 등급 라벨. 요약 두 칸과 간격 `x6` | **제거** | screens/my-page/index.tsx (m-gauge) · styles/s2.css:138 |
| 3 | company | 회사 소속 안내 (`.m-co.b-in`) | 회색 카드 | 면 없이 아이콘 타일 + 글자 | **제거** | screens/my-page/index.tsx:64 · styles/s2.css:149 |
| 4 | 모든 상태 | 등급 칩 · 아바타 · 메뉴 줄(꺾쇠) | 상태 칩 · 장식 · 이미 흰 바탕 | 그대로 | **유지** | — |

### settlement
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default · on-hold · paid 등 금액이 있는 상태 | '받은 돈 · 보류된 돈' 전폭 띠 (`.s-sum`) | 회색 전폭 띠 2칸 | 그대로 — 숫자 요약 한 묶음(DR-76 ①). 보류 0원이면 띠를 줄이는 안은 사용자 확인 사항 §10-9 | **유지** | styles/screens.css:91 |
| 2 | default (period-sheet) | 기간 선택지 (`Opt`) | 회색 라운드 줄 + 라디오 원 | 선택지(④) | **선으로** | screens/settlement/index.tsx:66 · ui/b3.tsx:147 |
| 3 | 모든 상태 | 지급 상태 칩 · 진행 막대 · 정산 줄(꺾쇠) | 상태 칩 · 막대 · 이미 흰 바탕 | 그대로 | **유지** | — |

### settlement-detail
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default · paid · on-hold | '이렇게 계산했어요' 영수증 (`.s-receipt`) | 회색 전폭 면 | 그대로 — 계산 영수증(DR-76 ①, DR-50 흡수) | **유지** | styles/screens.css:107 · styles/s2.css:169 |
| 2 | default · paid · on-hold · company | 하단 '작업 보기' 버튼 | 이미 회색 선 버튼(DR-64 ③) | 그대로 — DR-51 의 neutralWeak 표기는 폐기 | **유지** | — |
| 3 | 모든 상태 | 지급 정보 라벨-값 줄 · 상태 칩 | 이미 면 없음 | 그대로 | **유지** | — |

### activity-settings
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | company | 회사 소속 안내 (`.m-co`) | 회색 카드 | 면 없이 아이콘 타일 + 글자 | **제거** | screens/activity-settings/index.tsx:60 · styles/s2.css:149 |
| 2 | rest-edit · region-edit · notify-edit | 선택 칩 (`Chips` · `.k-chip`) | 회색 알약 칩 | 선택지(④) 작은 모양: 흰 바탕 + 회색 선, 고르면 주황 선 + 연한 주황 면, 알약 `radius-full` · 높이 `x10` | **선으로** | screens/activity-settings/Edits.tsx · ui/b5.tsx:34 · styles/s2.css:73 |
| 3 | default · account-edit 등 | 스위치 줄 · 꺾쇠 줄 · 값 줄 · 읽기 전용 입력칸(`is-locked`) | 이미 면 없음 · 읽기 전용 회색 | 그대로 | **유지** | — |

### record-view
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default · install-record · as-record | '읽기만 할 수 있어요' 안내 상자 | 회색 라운드 상자 + 방패 타일 | 그대로 — 읽어야 하는 제약 안내(DR-76 ①), 화면당 1개 | **유지** | screens/record-view/index.tsx |
| 2 | written-only · as-record | 작성한 글 · 접수 메모 상자 (`.n-qa`) | 회색 면 상자 | 면 없이 글만(제목 아래 흰 바탕) | **제거** | screens/record-view/index.tsx:52 · :96 · styles/new.css:57 |
| 3 | 모든 상태 | 사진 썸네일 · 가림 칩 | 빈 바탕 · 칩 | 그대로 | **유지** | — |

### app-gate
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | maintenance · session-expired | '기기에 그대로 남아 있어요' 안내 (`.n-note.is-gate`) | 회색 라운드 면 + 방패 타일 | 면 없이 방패 아이콘 + 글자 두 줄, 흰 바탕. 문구 · 위치(주 버튼 위) 그대로 (DR-72 일부 대체) | **제거** | ui/b4.tsx:163 · screens/app-gate/index.tsx · styles/new.css:21 |
| 2 | 모든 상태 | 회색 선 버튼 · 팝오버 · 다이얼로그 | DR-64 / 흰 바탕 | 그대로 | **유지** | — |

### chat
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default · empty · offline · send-failed · closed | '빠른 문구' 버튼 (`ActionButton neutralWeak small`) | 회색 면 버튼 | 회색 선 버튼(`neutralOutline` small, DR-64 ③) | **선으로** | screens/chat/index.tsx:50 |
| 2 | default · empty · send-failed | 메시지 입력줄 알약 (`.n-input-row`) | 회색 면 알약 | 흰 바탕 + 회색 선 알약(입력칸 규칙). 비활성(`is-off`) 은 옅게 그대로 | **선으로** | styles/new.css:80 |
| 3 | 모든 상태 | 고객 말풍선 · 내 말풍선 · 시트 PickRow | 예외 ⑥ · 의미색 · 흰 바탕 | 그대로 | **유지** | — |

### login
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | code-sent · code-failed | 인증번호 6칸 (`.s3-otp-c`, `Otp`) | 회색 면 칸 6개 (포커스 칸만 선) | 흰 바탕 + 회색 선 1px 칸, 포커스 칸 그래파이트 2px 그대로, 실패는 `critical` 선 | **선으로** | ui/b4.tsx:147 · styles/s3.css:79 |
| 2 | code-sent 등 | 비활성 '확인' 버튼 | 회색 비활성(DR-16) | 그대로 | **유지** | — |

### job-list
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default (filter-sheet) | 거르기 선택지 (`Opt`) | 회색 라운드 줄 + 라디오 원 | 선택지(④) | **선으로** | screens/job-list/index.tsx:94 |
| 2 | 모든 상태 | 탭 · 작업 줄(꺾쇠) · 상태 칩 | 이미 흰 바탕 · 칩 | 그대로 | **유지** | — |

### schedule
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default (month-picker-sheet) | 월 선택지 (`Opt`) | 회색 라운드 줄 + 라디오 원 | 선택지(④) | **선으로** | screens/schedule/index.tsx:109 |
| 2 | 모든 상태 | 날짜 띠(선택일 진한 면) · 일정 줄 · 칩 | 선택일 표시 · 흰 바탕 · 칩 | 그대로 | **유지** | — |

### notices
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default 등 | 카테고리 칩 (`ChipRow` · `.k-chip`) | 회색 알약 칩 | 선택지(④) 작은 모양 | **선으로** | ui/b6.tsx:61-66 · styles/s2.css:73 |

### notifications
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | default 등 | 필터 칩 (`Chips` · `.k-chip`) | 회색 알약 칩 | 선택지(④) 작은 모양 | **선으로** | screens/notifications/index.tsx:71 · ui/b5.tsx:34 |

### 공통 엔진 (ScreenPage · ScreenView)
| # | 상태 | 요소 | 지금 | 바꿀 모양 | 처리 | 코드 위치 |
|---|---|---|---|---|---|---|
| 1 | 엔진으로 그리는 화면 전부 | `ActionButton variant="neutralWeak"` (보조 · 닫기 · 칩 버튼 · 탭 안 고른 칸 · 고른 줄 인라인 면) | 회색 면 버튼 · 인라인 `bg-neutral-weak` | 버튼은 `neutralOutline`, 고른 줄은 선택지(④) 모양 | **선으로** | engine/ScreenView.tsx:126 · :326 · :364 · :374 · :421 · :461 · :541 |

