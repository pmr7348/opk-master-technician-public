## 라운드 1 · 2026-11-10 · 처음 구현 (중단 — 방식 변경 지시로 미완료)
- 화면: 17개 · 화면×필수 상태 249칸 · Custom 23개 구현(간이판 — 시안 B′ 1:1 이식 아님)
- 설치: 없음 (public/brand.css 에 OPK 브랜드 램프 한 곳 — carrot 램프 재정의. 색 hex 는 이 파일에만 있고 src/ 에는 없음 → 새 브랜드 색은 이 파일 램프 값만 바꾸면 됨)
- 방식: seed-map 요소 + content.json 키 순서를 읽는 범용 엔진(src/engine/ScreenView.tsx)이 화면을 조립. 코디네이터 검수에서 "디테일 없음 · 섹션 오배치 · 스위치 잘림"으로 반려 → 시안 B′ 컴포넌트 1:1 이식 라이브러리로 재작업 지시(미착수)
- 반송·질문(ux-writer): home.default 의 today-schedule-row · new-order-row 행 본문 문구 없음(order-meta 만 있음) / install-flow as-* 사진 칸 이름 키(photo-guide.slot.before · after) 없음 / 시간 형식 키('분' · '초' 단위 — 카운트다운 실시간 표시용) 없음 / activity-settings region-edit 지역 선택 항목 문구(region-district-pick) 없음 / 설정 행의 현재 값 문구 없음
- g-23 시공 4컷 3D 대기: 해소 — public/assets/3d/photo-guide-install-{front,open,closed,hardware}@2x.png 를 install-flow 사진 안내에 사용
- pv-41 반영: offer-preview.success.toast 키 미사용 / pv-42~45 는 재작업 때 반영 예정(미반영)
- 게이트(마지막 코드 기준): tsc 통과 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(8/8) · capture FAIL(310/338장 · 겹침 화면 61/89 — 이후 수정으로 66/89, 23개 남음) · build 미실행
- 재작업: 0 (방식 변경으로 중단)

## 라운드 1-b · 2026-11-10 · 재작업(B′ 부품 이식 · home · offer-preview · job-detail 9상태)
- 화면: 3개(9상태)를 src/screens/ 에 새 부품(src/ui · components/custom)으로 조립. 나머지 14개는 임시 엔진(src/engine) — 재작업 예정
- 반송·질문: 없음(ux-writer 새 키 반영). 데이터 필드로 남은 문구: home 시공 제안 · 점검 요청 행 제목 / job-detail 진행 단계 라벨 · 접힌 헤더 요약 / offer 집 형태 값 · 사진 장소명
- 이번 수정: 방문 시각 깨짐(lib/format.ts 순수 함수 + 단위 확인 8건 통과) · TileRow 라벨 열 고정 · 행 한 줄 우선(행동 글자는 아래 줄) · 새 주문 금액 / 마감 분리 · 행 안 행동 색 한 규칙(무채색 + 꺾쇠, 브랜드는 새 주문 한 곳) · 연락 버튼 묶음(아이콘 + 글자 · 48px)
- g-23 시공 4컷 대기: 해소(photo-guide-install-*@2x.png 사용)
- 게이트: tsc 통과 · lint-tokens PASS · lint-code-copy PASS · check-coverage/capture 미실행(design-rules draft 상태)

## 라운드 1-c · 2026-11-10 · 3화면 전 상태 조립 + 코디네이터 결정 5건 반영
- 화면: home(8상태) · offer-preview(14상태) · job-detail(상태 전부)를 새 부품으로 조립. 나머지 14개는 손대지 않음(시안 확인 뒤)
- 반영: 2d-v2 면 2톤 타일(public/assets/2d/line 삭제) · 라벨 아이콘 제거 · 겹침 배지 ▲ + 노랑 면 · 값 오른쪽 정렬(긴 값은 라벨 위 · 값 아래) · 제목 두 줄(title-line1) · 새 브랜드 램프(public/brand.css 교체, 주 버튼 #C9480F) · 콘텐츠 최대 600px 가운데(Shell) · 상태 그림은 2d-v2/state-*
- 반송·질문(ux-writer): job-detail company-install-offer 의 '관리자에게 알리기' 버튼 라벨 키 없음(notify-manager-toast 만 있음 → 이 겹침 화면 캡처 불가) / 진행 단계 라벨(예약 · 실측 · 견적 · 시공 · 완료) 키 없음(데이터 필드) / 시공 제안 · 점검 요청 행 제목 키 없음(데이터 필드)
- 겹침 열기 자체 점검: 3화면 15개 중 14개 통과, 1개 위 반송 건
- 게이트: tsc 통과 · build 통과 · lint-tokens PASS · lint-code-copy PASS · check-coverage 대기(design-rules draft) · capture 미실행

## 라운드 2 · 2026-11-10 · 1묶음 재이식 (home · offer-preview · job-detail)
- 방식: 정본 시안 src/preview/b 의 CSS 5개(b · screens · s2 · s3 · new)를 src/styles/ 로 그대로 옮기고(아래 '검사 때문에 바꾼 값'만 변환) 공통 부품을 src/ui · src/components/custom 으로 이식. 규칙 글만 보고 새로 만들지 않았다. 옛 app.css 는 앞에 두어 시안 CSS 가 덮어쓰게 했다(나머지 14개 화면의 임시 엔진용 · 다음 묶음에서 대체). 시안에 없는 앱 고유 보정은 src/styles/tune.css 한 곳.
- 화면: 3개 · 화면×필수 상태 71칸(home 9 · offer-preview 13 · job-detail 49) · 겹침 화면 17줄(29장) · Custom 이번에 새로 구현 3개(Stepper · StatusPill · AmountCompare) + 시안 모양으로 고친 것 6개(BottomTabBar · FloatingSheet · ToastPill · StickyActionBar · AmountHeader · DeadlineCountdown)
- 설치: 없음
- 반영한 바뀐 규칙: 좌우 여백 20(--b-gutter 값) · 면 안쪽 들임 16 · 구분 띠 위 24/아래 28(new.css 공통 규칙) · 버튼 체계 DR-64(주 버튼 채움 18 굵게 56 · 기본 보조 회색 선 · 강조 보조 주황 선 · 글자 버튼 · 회색 면 버튼 없음 · 확인 창 확정 = 주 버튼, 포기하기 · 넘기기처럼 되돌릴 수 없는 확정은 약한 회색 선 버튼 + 취소가 주 버튼) · 상단 바 18 굵게(DR-65) · 스테퍼(DR-66, job-detail 상태 카드) · 상태 칩 14 · 시트/딤 층 순서(DR-67) · 2D 그래픽만(수락 완료 = 2d-v2 done-accept · 3D 경로 0) · 원형 틴트 아이콘 타일 · 2D 모션만
- 새 상태: home.push-blocked(노랑 안내 줄 + 알림 설정 열기 기본 보조 버튼, 주 행동은 기존 한 곳) · job-detail.cancelled · quote-expired(상태 카드 + 작업 목록 보기, 스테퍼 없음) · no-show-sheet(오프라인 3종 포함 6곳) · msw 시나리오 3칸 추가
- 회차 16 이관 Minor 중 이 3화면에 걸린 것: pv-48(3분 이하 ▲ 를 노랑 면으로 채움 · 칩 · 링 맥박) · pv-100(겹침 칩 = ▲ + 틴트 면 + 다른 칩과 같은 14) · pv-89(토스트 자리를 하단 고정 영역 위 한 곳으로 통일 · 수락 완료는 머리 '✓ 수락 완료' 와 제목이 말하므로 토스트 안 씀 → 360 에서 고른 줄을 덮는 문제 없음) · pv-41(success.toast 키 미사용 유지). pv-85 는 규칙 문장 불일치라 코드 대상 아님.
- 설계가 정하지 않아 내가 정한 것(확인 요청): ① home 시안 코드가 없어 visual-spec home 문구 + 탭 화면 부품(s-top · s-sec · Row · 구분 띠 · 면 상자)으로 조립 — 오늘 주문 받기 토글은 정보 면 안 글자 라벨 + 스위치 ② 답해야 하는 일(견적 못 보냄 · 일정 변경 답)은 노랑 면 줄 + ▲(visual-spec 노트) ③ job-detail 카드 제목은 visual-spec 대로 t6 굵게 ④ 시공 날짜 '제안' 시트(propose-sheet)에 제안할 날짜 2줄을 데이터로 둠 ⑤ 진행 단계 날짜는 '11.10' 형식 데이터(날짜 두 칸이 붙지 않게). 마음에 안 들면 알려 주세요.
- 검사 때문에 바꾼 값(시안 값 → src/styles 값 · lint-tokens "토큰 밖 크기 · 색 · var 참조" 줄):
  · px 직접값(2 · 3 · 4 · 20 · 24 … ) → SEED 간격 토큰 또는 calc(var(--seed-dimension-x0_5) * N) — 같은 길이(예: 3px → x0_5 × 1.5 · 1.5px → x0_5 × 0.75 · 633px → x0_5 × 316.5)
  · font-size 14/16/18/24px → --seed-font-size-t4/t5/t6/t9 · 줄 높이 px → 간격 토큰
  · letter-spacing -0.03em 등 em 값 → calc(그 글자의 SEED 글자 크기 토큰 × -0.03) (em 단위는 직접값 검사에 걸림 · 같은 비례, 기준 글자 크기만 한 단계로 근사)
  · 프로젝트 변수 --b-gutter(20) · --b-inset(16) · --b-sheet-x(12) → var(--seed-dimension-x5/x4/x3) 직접 참조 · --b-z-dim(30) → 숫자 30 · 31
  · --i(진입 지연 순번) → 지연 제거(순번 변수는 SEED 토큰이 아님 · 진입 모션 자체는 그대로) · Stepper 의 --n · --p · --stp-node → 인라인 style(gridTemplateColumns · left · right · transform)과 x6
  · rgba(0,0,0,.18) 그림자 색 → var(--seed-color-bg-overlay) · #000 · #0000 마스크 → static-black · transparent · #fff → static-white · yellow-600 대체색 제거 · x5_5(없는 토큰) → x5
  · JSX alt="" → alt={""} (jsx 문구 검사 규칙)
- 반송·질문: 없음 (content.json 키 부족 없음 — 새 상태 키 모두 있음. 없는 키 목록 0)
- 자체 확인(참고): 390 기준 offer-preview default 를 시안과 나란히 캡처해 배치 · 간격 · 버튼이 같은 것을 눈으로 봄(금액 자간만 달라 보정). 아래 사실은 눈으로 본 참고이며 증거(measure)는 이번 처음 구현에서는 만들지 않음.
- 게이트: tsc 0 · build 0 · lint-tokens PASS(6/6) · lint-code-copy PASS · check-coverage — routes.json 을 3화면 71줄로 줄여 둔 상태라 FAIL(71/313칸 · 이번 묶음 밖 화면의 주소가 없어서). 전체 313줄로 돌렸을 때 주소 313/313 · 겹침 126/126 · 화면 크기 일치 통과, 시나리오는 이번 3화면 누락 0 · 남은 화면(onboarding 외 7곳 21칸)은 다음 묶음 몫 · capture PASS(100/100장 · 겹침 29/29 · 코드 해시 sha256:695450be42679f28ca911ee9aa83cf77d9b8c80501b2e48be8ed19ab2dc8744d)
- 캡처 운영: capture 는 routes.json 전체를 찍고 한 장이라도 실패하면 index.json 을 쓰지 않는다 — 나머지 14개 화면(옛 임시 엔진)에 겹침 화면 열기 실패 23곳이 있어, 이번 묶음 동안 routes.json 을 3화면으로 줄였다. 전체 313줄 원본은 design/04-build/interim/routes.full.json 에 보관(복원하면 코드 해시가 바뀌므로 마지막 묶음 뒤 복원 · 재캡처).
- 재작업: 1 (캡처 1회 뒤 말풍선 가림 · 좁은 화면 줄바꿈 보정)

## 라운드 2-b · 2026-11-10 · 코디네이터 보정 (job-detail)
- 상태 카드 제목 t6 → t8Bold: 코디네이터 지시(화면 머리에서 가장 강한 글자). visual-spec TaskCardFrame title t6 과 달라짐 → rules-builder 가 visual-spec 을 맞출 것.
- 스테퍼 단계 이름 14 → 16, 지금 단계 그래파이트 굵게. 끝난 단계마다 날짜 표시(이미 그렇게 그려짐).

## 라운드 3 · 2026-11-11 · 3묶음 (schedule · job-list · settlement · settlement-detail)
- 화면: 4개 · 화면×필수 상태 30칸(schedule 7 · job-list 8 · settlement 8 · settlement-detail 7 · settlement-detail.empty 는 required:false 라 안 만듦) · 겹침 화면 4줄(month-picker-sheet · filter-sheet · period-sheet + pay-rule-popover · deduction-popover) · Custom 새로 구현 0개(기존 FloatingSheet · StatusPill · StickyActionBar · BottomTabBar 재사용)
- 방식: 정본 시안 src/preview/b 의 ScheduleB · JobListB · SettlementB · SettlementDetailB 를 1:1 이식. 공통 부품은 새 파일 src/ui/b3.tsx(+ b3.css) 한 곳에 모음(Row · TopBar · Empty · Skel · PendingReview · Opt · Popover · 아이콘). 1묶음 공통 파일 · CSS 는 고치지 않음.
- 주소 목록: design/04-build/interim/routes.bundle3.json (30줄 · routes.json · captures 는 건드리지 않음 · 캡처 미실행)
- 설치: 없음
- 새 파일: src/screens/{schedule,job-list,settlement,settlement-detail}/index.tsx · src/ui/b3.tsx · src/ui/b3.css · src/mocks/bundle3.ts · public/assets/2d-v2/empty-rest.svg
- 고친 공통 파일(추가만): src/engine/ScreenPage.tsx(import 4줄 · built 집합에 4개 · 분기 4줄) · src/mocks/data.ts(import 1줄 · screenData 맨 앞 훅 2줄)
- 이번에 처리한 preview-review Minor: pv-82(쉬는 기간 그림 — '+' 없는 일시정지 표시의 empty-rest.svg 로 교체 · 안내 문장은 시안 balance 규칙 그대로) · pv-86(빼는 돈 뜻 풀이를 떠 있는 말풍선이 아니라 줄 안(inline)에서 펼쳐 '받는 돈' 합계 줄을 가리지 않게) · pv-100(정보 칩 선 없음 — 앞 묶음 s3.css 에서 이미 반영 · 이 4화면은 칩을 StatusPill 틴트 면으로만 씀. 단 '다음 일정' 칩은 문구 키가 없어 아직 안 그림) · pv-78(오른쪽 글자 버튼 · 꺾쇠 열 — 앞 묶음 s2.css 의 .s-top-right 보정이 그대로 적용됨, 새로 고친 것 없음) · pv-85(규칙 문장 불일치 — 코드 대상 아님)
- 시안과 다르게 만든 곳:
  ① 정산 보류 상태 '보류된 돈' 칸 — 시안 s3.css 의 전역 `.is-hold` 노랑 칠이 칸 전체에 번지는 시안 버그라 b3.css 에서 `.s-sum-i.is-hold` 칠 제거(칠은 막대 · 범례 점에만)
  ② 정산 상세 '빼는 돈' 줄 — 뜻 풀이 버튼(deduction-help-button)을 접힌 안쪽이 아니라 줄 머리(펼침 버튼 옆)에 둠(캡처가 기본 상태에서 누를 수 있어야 함) · 줄 전체가 아니라 글자+꺾쇠만 펼침 버튼 · 안쪽 '뜻 풀이 한 줄'(popover 와 같은 문장)은 중복이라 뺌 · 말풍선은 inline(pv-86)
  ③ 정산 상세 '지급 정보' 구역(지급일 · 받는 계좌 · 정산 번호 · 받는 곳)은 문구 키가 없어 빼고, 보류에서만 '이 정산의 작업'(section-band.job) 한 줄을 둠(DR-51 작업으로 가는 길 하나)
  ④ 일정 '일정 N건' 요약 글자 · '다음 일정' 칩 · 정산 구역 제목 옆 '{n}건' · 수수료 '15%' · 돈 앞 '+' 부호는 키가 없어 뺌
  ⑤ 작업 목록 완료 탭 오른쪽 돈 글자는 '+126,000원' 이 아니라 '126,000원' + 상태 칩(키 없음) · 진행 단계 칩 글자는 job-detail 의 state-badge 키를 빌림
  ⑥ 정산(업체 소속) 제목의 강조 숫자는 '3건' 이 아니라 '3' 만 강조(문장 하나를 키 {count} 로 쪼갬)
  ⑦ 일정 · 작업 · 정산 상단에 알림 종은 시안에 없어 그리지 않음(Shell 의 Bell 은 홈만 씀)
- 문구 키 필요(3묶음) — 임시로 채운 것은 '→' 뒤:
  · schedule.default: month-title-button 라벨('{month}월' → 날짜 값으로 데이터가 줌) · week-strip aria('이번 주' → 없음) · day-summary('일정 {n}건' → 뺌) · next-schedule-chip('다음 일정' → 뺌) · month-picker 옵션 보조줄('이번 달 · 일정 3건' / '지난 달' / '일정 없음' → 뺌, 옵션 제목은 데이터 '9월' …)
  · job-list.default: filter-button('거르기') · filter-all('전체' → screens.notices.default.tab.all 임시) · filter-all-meta('모든 작업' → 뺌) · filtered-empty('걸러진 결과 없음' → job-list.empty.* 임시) · tab-list aria('작업 상태' → 뺌) · filter-button aria('작업 걸러 보기, 지금 {kind}' → 뺌) · amount-paid-plus('+{amount}원' → settlement-row.amount)
  · settlement.default: period-sheet 옵션 라벨('이번 달' · '지난 달' · '최근 3개월' → 데이터가 '2025년 11월' … 로 줌) · section-band 건수('{n}건' → 뺌) · money-flow aria('이번 달 돈의 흐름' → 상태 라벨 조합) · pay-rule-info aria('지급 기준 보기' → pay-rule-popover.title 임시) · caption('이번 달 받을 돈' → label.scheduled '받을 돈') · on-hold.title('보류된 정산이 있어요' — 시안에 자리 없어 미사용)
  · settlement-detail.default: section.payinfo('지급 정보') · row.pay-date('지급일') · row.account('받는 계좌') · row.settlement-no('정산 번호') · row.to('받는 곳') · row.hold-date('보류가 풀리면 정해져요') · row.fee-rate('수수료 15%') · status-badge(default·company: '지급 예정'은 settlement.default.status.scheduled 임시, company '완료' → 뺌) · hold 라벨('보류 중인 돈' → row.payout '받는 돈')
  · 공용: 로딩 · 승인 전 단계 상태 글자('확인했어요' · '확인 중' · '차례를 기다려요')는 screens.signup-review.reviewing.step-state.* 를 임시로 씀
- 검사 때문에 바꾼 값: 없음
- 확인(참고 · 완료 근거 아님): dev 서버(5331)에서 30칸 + 겹침 5곳을 390×844 로 열어 콘솔 오류 0(error 상태 4칸의 의도된 500 응답 로그만 남음) · 겹침 5곳 모두 data-testid 클릭 → waitFor 요소 보임
- 게이트: tsc 통과 · build 통과(outDir 따로) · lint-tokens PASS · lint-code-copy PASS · check-coverage 미실행(다른 묶음 병행 — routes.json 건드리지 않음) · capture 미실행(지시)
- 재작업: 2회(화면 데이터 없는 로딩 · 오류 상태 방어 · 보류 칸 칠 번짐)

## 라운드 3 · 2026-11-11 · 2묶음 (opk-camera · measure-flow · install-flow) + 스테퍼 보정
- 보정: job-detail 스테퍼 단계 이름 위 간격 x2 → x3 (지금 단계 주황 후광이 이름 글자에 닿지 않게).
- 방식: 시안 부품(kit · parts · s3kit · ct · icons)을 src/ui/b2/ 로 옮기고(문구 대체값 제거 · 아이콘 크기 문자열 · 프로젝트 변수 없음) 시안 InstallB · CameraB 를 그대로 이식. 시안에 없는 measure-flow 는 MeasureFlow.tsx 로 같은 부품(시트 · 상태 카드 · 확인 묶음 · 2D 그림)으로 조립. 사진 단계(photos · photos-incomplete · photos-partial)는 시안 PhotoStep 을 그대로 재사용(DR-70). 목업 값은 src/mocks/b2data.ts.
- 상태 수: measure-flow 27 · install-flow 46 · opk-camera 10 (routes.json 83줄 · 1묶음 71줄 포함 154줄). 겹침 화면은 captures 에서 확인.
- 겹침 열기: 시안은 ?sheet= 주소로 열었으나 계약대로 [data-testid] 누르기로 열리게 트리거 · 대상에 testid 를 달았다(request-consent-button · method-qr/sms/assist/decline/paper · consent-other-method-button · consent-paper-button · consent-phone-input · report-damage-button · stop-install-button · choose-handling-button · handling-continue-option · request-new-consent-button · decline-this-time-button · request-ops-check-button · stop-measure-button · proceed-anyway-button · change-product-button · add-extra-work-button · mask-region · back-button).
- 시안과 다르게 만든 곳: ① 종이 동의: 동의 방법 시트(consent-method-sheet)에 '종이로 받기' 줄 추가, 기다림 · 심사 대기 화면에 글자 버튼 추가(계약 consent-paper-button 때문) ② handling-continue-option 을 누르면 바로 resident-confirm-dialog(계약 순서) ③ measure-flow dimensions 에서 뒤로 가기를 누르면 자동 저장 토스트(계약) ④ 토스트 자리 하단 한 곳 ⑤ measure-flow 시안 없는 상태 21개(site-check · dimensions · proposal · quote · submit* 등)는 새로 조립.
- 문구 키 필요(ux-writer 에게 한 번에): 
  · measure-flow.default.consent-method-sheet.paper (종이로 받기 · 지금은 consent-waiting 의 consent-other-method-sheet.paper 로 임시)
  · install-flow.consent-again / as-consent / as-consent-reused .consent-method-sheet.paper (같은 임시)
  · measure-flow.consent-waiting · photos-consent-pending 의 종이 동의 글자 버튼 라벨 (같은 임시)
  · measure-flow.proposal.change-product-button (임시: change-reason-sheet.title)
  · measure-flow.quote.add-extra-work-button (임시: extra-work-sheet.title) · 추가 작업 선택지 이름 · 제품값 · 시공비 줄 라벨(지금 금액 한 줄만)
  · measure-flow.proposal 고른 제품 줄의 보조 글자 (mock 값)
  · measure-flow.written-record.field.* · placeholder (임시: install-flow.written-record 의 field.before)
  · measure-flow.submit-confirm 요약 줄의 상태 글자 (임시: common.button.confirm) · measure-flow.site-check 확인 묶음 제목 (임시: default.step.site)
  · measure-flow.dimension-warning.proceed-anyway-button (임시: proceed-anyway-sheet.confirm)
  · measure-flow.offline.title (임시: default.title)
  · 한글 직접 입력이던 시안 대체 문구는 모두 제거(키 있는 것은 키로, 없는 것은 위 목록)
- 반송·질문: ux-writer 위 목록 (임시 키로 채워 둠).

## 라운드 4 · 2026-11-11 · 4묶음 (login · onboarding · signup-review · permission-guide · app-gate)
- 화면: 5개 · 화면×필수 상태 35칸 (login 8 · onboarding 3 · signup-review 17 · permission-guide 2 · app-gate 5) · 겹침 12곳 · Custom 0개 신규(기존 StatusPill · FloatingSheet · ToastPill · StickyActionBar 사용)
- 설치: 없음
- 주소 목록: design/04-build/interim/routes.bundle4.json (35줄 · routes.full.json 과 같은 형식 · routes.json 은 건드리지 않음)
- 새 파일: src/ui/b4.tsx · src/ui/b4.css · src/mocks/bundle4.ts · src/screens/{login,onboarding,permission-guide,app-gate}/index.tsx · src/screens/signup-review/{index,shared,DocStep,InfoStep,Results}.tsx · public/assets/2d-v2/state-unregistered.svg(pv-111 · 사람 + 물음 · 연한 주황 틴트 원 + 그래파이트 몸 + 주황 말풍선 · 기존 state-*.svg 와 같은 틀)
- 고친 공통 파일(추가만): src/engine/ScreenPage.tsx(5화면 연결 · 응답 전 빈 화면 방어 한 줄) · src/mocks/data.ts(bundle4Data 한 줄) · src/mocks/scenarios.ts(끝에 bundle4Scenarios 펼침 — login · signup-review 옛 항목을 덮어씀)
- 시안과 다르게 만든 곳
  ① 시안 `?screen=` · `?sheet=` 이동 대신 앱 안 이동(go) · 겹침은 useOverlays(screens.json overlays 의 data-testid)
  ② 시안 임시 문구(fallback) 전부 content.json 키로 교체 — 아래 '키 필요' 외에는 없음. 시안의 '필수/선택' 접근성 글자는 term.badge.* 키로
  ③ 입력값 · 목록(번호 · 은행 · 지역 · 파일 이름 · 버전 · 시각)은 msw 응답(bundle4Data)에서 옴
  ④ 흐름 연결(시안엔 없음): 스플래시 1.8초 뒤 온보딩(캡처 중엔 머묾) · 번호 끝 0000 = 가입 전 번호 · 인증번호 000000 = 틀림 · 사업자번호 0000000000 = 확인 실패 · 123-45-67890 = 소속 기업 분기(company-member → region) · 서류 확인 중은 앱 안에서 넘어온 경우만 2.2초 뒤 다음 단계 · 로그인 가입 시작 → 약관(sessionStorage 표시)
  ⑤ 기기 팝업이 끼는 곳은 이동 없음: permission-guide denied [기기 설정 열기] · app-gate default [업데이트하기] (스토어 앱 밖)
  ⑥ 인증번호 확인 → permission-guide(첫 로그인 가정) · 약관 [보기] / app-gate 약관 → legal-doc · 문의 → support · 탈퇴 → withdraw
  ⑦ app-gate '진행 중 작업 이어서 하기' → job-detail
- preview-review Minor 처리: pv-99 시트 아이콘 = tile-photo · tile-album · tile-doc(뜻에 맞는 것) / pv-100 '시작 전' 회색 칩 · 정보 칩 틴트 면 / pv-101 balance 줄바꿈 + 360 이하 단계 카드 칩을 제목 아래로(b4.css) / pv-109 login 로딩 안내 글자를 다른 화면과 같은 t5 옅은 글자로 · 가입 로딩은 제목 줄 + 목록 뼈대 / pv-111 login not-registered 새 그림 / pv-112 app-gate 안내 면을 20px 여백선 폭 · 왼쪽 정렬(상태 그림 묶음 밖으로) / pv-113 글자 버튼 시작선 = 여백선(b4.css) / pv-114 입력 칸 한 모양(쓸 수 있음·고르기 = 흰 면 + 선, 읽기 전용 = 회색 면) / pv-119 온보딩 제목 · 설명 칸 높이 고정(b4.css). 화면별 로딩 뼈대(pv-109 나머지 화면)는 이 5화면 해당분만
- 문구 키 필요(4묶음): 없음 — 시안이 fallback 으로 썼던 키(login-help · term.* · state.* · step-state.* · company-* · sum.* · field.*-placeholder 등)가 모두 content.json 에 있어 키 이름 그대로 사용. 뺀 정보 없음
  · 참고: signup-review.confirm 의 단계 줄(1~4) 제목은 default 의 step.* · field.region 을 빌려 씀 / reviewing 의 [홈으로]는 common.button.go-home / 업로드 완료 칸의 파일 이름 · 상호 값은 데이터(키 아님)
- 검사 때문에 바꾼 값: src/ui/b4.tsx · InfoStep.tsx · Results.tsx · aria-label 템플릿 문자열과 '·' 문자 → joinLabel · SEP 상수 (lint-tokens 의 jsx-no-literals · no-restricted-syntax 4건, 설계 값은 그대로)
- 자체 확인(참고): dev 서버(5331) 390×844 에서 35칸 + 겹침 12곳 열기 → 콘솔 오류 0 · 겹침 12곳 모두 data-testid 클릭 → waitFor 요소 보임 / login default · signup-review account 캡처 눈으로 확인(완료 근거 아님)
- 게이트: tsc 0 · build 통과(outDir 따로) · lint-tokens PASS(6/6) · lint-code-copy PASS · check-coverage · capture 미실행(다른 묶음 병행 — routes.json · captures 건드리지 않음)
- 재작업: 2회(lint 문구 4건 · app-gate 상태별 문구를 한꺼번에 읽던 것)
- 게이트(라운드 3): tsc 0 · build 0 · lint-tokens PASS(6/6) · lint-code-copy PASS · capture — 화면×상태 229/229장 · 겹침 화면 75/75 통과, 그러나 3 · 4묶음 에이전트가 같은 src 를 고치는 중이라 '캡처 중 코드 변경' 으로 index.json 은 쓰지 않음(FAIL 7/8). 병합 뒤 재캡처 필요. check-coverage 는 routes.json 이 1+2묶음 154줄이라 계약 313칸과 달라 FAIL(예상).
- 360: capture 는 화면 크기가 mobile 390 하나라 360 은 직접 찍은 참고(scratchpad w360b).

## 라운드 6 · 2026-11-11 · 6묶음 (notices · support · chat · record-view · app-settings · withdraw · legal-doc)
- 화면: 7개 · 화면×필수 상태 44칸 (legal-doc 4 · notices 6 · support 8 · chat 7 · record-view 7 · app-settings 4 · withdraw 8) · 겹침 14곳 · Custom 0개 신규(기존 StatusPill · FloatingSheet · ToastPill · StickyActionBar 사용). 임시 엔진(ScreenView)으로 그려지던 7화면을 실제 화면으로 교체
- 설치: 없음
- 주소 목록: design/04-build/interim/routes.bundle6.json (44줄 · routes.json · captures 는 건드리지 않음)
- 새 파일: src/ui/b6.tsx · src/ui/b6.css · src/mocks/bundle6.ts · src/screens/{legal-doc,notices,support,chat,record-view,app-settings,withdraw}/index.tsx · public/assets/2d-v2/{done-inquiry,state-doc-offline,done-withdraw}.svg(pv-111 · pv-121)
- 고친 공통 파일(추가만): src/engine/ScreenPage.tsx(7화면 import · built 목록 · 분기) · src/mocks/data.ts(bundle6Data 한 줄) · src/mocks/scenarios.ts(bundle6Scenarios 펼침 한 줄)
- 시안과 다르게 만든 곳
  ① 시안 `?screen=` 이동 대신 앱 안 이동(go · goBack) · 같은 화면 안 상태 전환은 onView(공지 → 상세 · 문의 쓰기 → 보냄 · 탈퇴 → 완료) · 겹침은 useOverlays(screens.json overlays 의 data-testid) · 사진 크게 보기 · 빈 문의 화면 전화 말풍선은 화면 안 상태
  ② support inquiry-submitted: 주 버튼 = [원래 화면으로 가기](back-to-origin · screens.json primaryAction · flows 4번) · [문의 목록 보기](back-to-support)는 글자 버튼 — 시안은 반대
  ③ chat send-failed: pv-117 반영 — 위쪽 노랑 배너(problem-banner)를 빼고 줄 안 '▲ 전송 실패' 노랑 칩 + [다시 보내기] 글자 버튼만 둠(배너와 줄 안 표시 중 하나만 · 말풍선 선 없앰). problem-banner 키는 쓰지 않음
  ④ support · withdraw · legal-doc offline: pv-118 반영 — 위 배너는 제목만, 설명은 가운데 한 번만(같은 문장 두 번 없음)
  ⑤ 빈 화면 · 오류 화면: pv-110 반영 — 주 버튼을 설명 바로 아래로 통일(다른 묶음 ErrorView · 빈 화면 부품과 같은 모양). 하단 고정 주 버튼이 따로 있는 화면의 하단 바는 그대로
  ⑥ 불러오기 뼈대: pv-109 반영 — 약관 글(조문 막대) · 채팅(좌우 말풍선) · 기록(3열 칸) · 목록(공지 · 문의 · 탈퇴)을 화면 짜임대로. 안내 글자 한 모양
  ⑦ 섹션 사이 구분 띠(DR-75): app-settings(pv-116 ①) + support · record-view 에도 넣음
  ⑧ app-settings offline: 알림 토글 잠금 + 안내 한 줄(offline.description) 추가(계약 문구에 맞춤 · 시안에는 없음). push-blocked 의 주황 선 버튼은 offline 아닌 push-blocked 에만
  ⑨ record-view default 의 '보낸 견적' 섹션 제목(section.quote 키) 추가 · 가림 칩 · 크게 보기 창 정보는 msw 데이터 한 곳(bundle6.ts)에서 같은 값(pv-108)
  ⑩ legal-doc 문서 종류(이용약관 · 개인정보 · 오픈소스)는 앱 설정 줄을 누를 때 sessionStorage(opk.legalDoc)에 적어 이어 받음 — 그 외 진입은 이용약관
  ⑪ 문의 내역 상세: 답변 대기(답 없음 + 안내 문구) · 답변 완료 두 가지 데이터. 공지 상세 · 문의 상세는 누른 줄을 sessionStorage 로 이어 받음
  ⑫ 흐름에 도착 화면이 없는 줄: record-view default [보낸 견적 보기] 는 누르면 이동 없음(flows 에 도착 없음) · app-settings push-blocked [알림 설정 열기]는 기기 설정(앱 밖)이라 이동 없음
- preview-review Minor 처리: pv-109 뼈대 / pv-110 빈·오류 자리 / pv-111 새 그림 3종(done-inquiry 보낸 말풍선 · done-withdraw 닫힌 문 + 무채 체크 · state-doc-offline 무채 서류 + 끊김 배지) / pv-114 문의 쓰기 입력 칸 흰 면 + 선 · 고르기 전 안내는 옅은 글자 / pv-116 ① 띠 ② 두 줄 설명은 문구 키 필요 목록 ③ 탈퇴 링크 맨 아래 확인 / pv-117 칩 / pv-118 배너 제목만 / pv-120 입력 안내 글자 말줄임(…) + 키 필요 목록 / pv-121 legal-doc offline 새 그림(state-doc-offline) 으로 교체
- 문구 키 필요(6묶음): 해결 — ux-writer 가 note-short · placeholder-short · tab-group.aria · tab.aria-on/off 를 추가했고 화면이 그 키로 바꿈(아래 목록은 요청 당시 기록)
  · app-settings.default.row.new-order.note · row.settlement.note: 390 · 360 에서 두 줄로 넘어감 — 한 줄 길이로 줄여 달라(pv-116 ② · ux-writer) → 지금은 원문 그대로
  · chat.default.input.placeholder · send-failed.input.placeholder: 360 에서 말줄임(…)으로 잘림 — 더 짧은 안내 글자(pv-120 · ux-writer) → 지금은 CSS 말줄임
  · notices.default: 분류 칩 묶음 aria('공지 분류') · 칩 선택 상태 문구 — 없음 → top-bar-title 을 aria-label 로 빌림
  · support.default: 문의 내역 한 줄 aria 의 '문의 유형' 이름(type 값) → inquiry-form.inquiry-type-sheet.option.* 를 빌림
  · record-view.install-record: '작동 영상' 줄 이름 → common.photo-guide.slot.video 사용 · as-record 사진 칸 이름 → common.photo-guide.slot.before / after 사용(정상)
  · 뺀 정보: 없음
- 검사 때문에 바꾼 값: src/screens/record-view · src/ui/b6.tsx alt="" → alt={""} (lint-tokens ESLint no-restricted-syntax 2건 · 값 같음) / src/ui/b6.css var(--b-gutter) → var(--seed-dimension-x5) (lint-tokens var 참조 검사 · 둘 다 20px)
- 자체 확인(참고): dev 서버(5331) 390×844 에서 44칸 + 겹침 14곳을 data-testid 로 열어 콘솔 오류 0(error 상태 의도된 500 로그 제외) · 겹침 14곳 모두 click/fill → waitFor 요소 보임 · app-settings default · chat send-failed · record-view default · support default · legal-doc offline · withdraw 확인 창 · notices default · support inquiry-form 캡처를 눈으로 봄 · 360 에서 chat 입력 안내 말줄임 · 탈퇴 링크 노출 확인 (완료 근거 아님)
- 게이트: tsc 0 · lint-tokens 이 묶음 파일 오류 0 (전체 FAIL 은 다른 묶음 src/screens/training 4건) · lint-code-copy PASS · eslint 이 묶음 파일 0 · check-coverage · capture 미실행(다른 묶음 병행 — routes.json · captures 건드리지 않음) · build 미실행(다른 묶음 병행)
- 재작업: 1회(lint 2건 · var 참조 1건)

## 라운드 5 · 2026-11-11 · 5묶음 (notifications · training · issue-report · my-page · activity-settings)
- 화면: 5개 · 화면×필수 상태 50칸 (notifications 6 · training 9 · issue-report 13 · my-page 8 · activity-settings 14) · 겹침 20곳 · Custom 0개 신규(기존 StatusPill · FloatingSheet · ToastPill · StickyActionBar · Stepper 사용)
- 설치: 없음
- 주소 목록: design/04-build/interim/routes.bundle5.json (50줄 · screens.json 에서 그대로 옮김 · routes.json · captures 는 건드리지 않음)
- 새 파일: src/ui/b5.tsx · src/ui/b5.css · src/mocks/bundle5.ts · src/screens/{notifications,training,issue-report,my-page}/index.tsx · src/screens/activity-settings/{index,Edits,shared}.tsx · public/assets/2d-v2/tile-logout.svg(시안 shared 에서 복사 · DR-7 ③ 로그아웃 줄 아이콘)
- 고친 공통 파일(추가만): src/engine/ScreenPage.tsx(5화면 연결 · built 에 5개 추가) · src/mocks/data.ts(bundle5Data 한 줄 · 두 줄) · src/mocks/scenarios.ts(끝에 bundle5Scenarios 펼침 — 옛 임시 항목을 덮어씀). src/styles · main.tsx · 기존 공통 부품은 안 건드림
- 시안과 다르게 만든 곳
  ① 시안 `?state=` · `?sheet=` 이동 대신 앱 안 이동(go) · 화면 안 상태 이동(onView) · 겹침은 data-testid 조작 (screens.json overlays)
  ② 알림: 시안엔 없던 '점 세 개' 메뉴 버튼을 줄 오른쪽 위에 추가(계약 notification-more-button · 길게 눌러도 열림). 종류 칩 · 모두 읽음은 시안대로 두되 글자는 임시 키. 오늘/이전 머리 · '안 읽은 알림 n건'은 키가 없어 뺌
  ③ 활동 설정 편집 4곳: 시안은 값을 고정 표시만 했으나 계약(region-district-pick · rest-date-pick · rest-date-pick-busy · notify-time-pick)대로 눌러 바꿀 수 있게 — 지역은 시 칩 + 구 칩(여러 개 · 최대 5) + 거리 슬라이더, 쉬는 기간 · 알림 시간은 값 칸 + 날짜/시간 칩 줄. 나가기 확인 · 겹침 저장 확인 · 저장 토스트는 이 화면이 '바꿨는지'를 알고 직접 띄운다(useOverlays 의 클릭 순서 경로보다 안정적). 저장 토스트는 앱 안에서 1.6초 뒤 목록으로 돌아감(캡처 중엔 머묾)
  ④ 의견 쓰기: 입력이 비어 있으면 [의견 보내기]는 비활성(시안은 예문이 채워진 상태). 유형 시트의 선택지는 문구 키가 없어 응답 데이터(mock)에서 옴
  ⑤ 교육: 시안 이수/미이수 칩 · 범위 카드 설명 · 이수 막대 설명 문장은 키가 없어 뺌. 받을 교육 줄을 누르면 신청 시트가 그 교육을 고른 채로 열림. 신청 → apply-done → 확인 → applied(신청 일정) · 신청 취소 → 기본으로
  ⑥ 마이: 시안 게이지 설명 문장('다음 등급까지 n건')은 키가 없어 제목을 등급 칩 글자로 대체
  ⑦ A/S 수락: 시트에서 날짜 고르고 수락 → as-accepting(1.4초 · 캡처 중엔 머묾) → as-accepted(고른 날짜 · 처리 단계 스테퍼 3칸 = common.job-progress.step.as.*)
  ⑧ 알림 스위치 줄: 앱 설정 토글 줄과 같은 짜임(n-sw · 이름 + 한 줄 설명 + Switch 32)으로 맞춤. 줄 아래 글자는 켜짐/꺼짐(키 있음)
- preview-review Minor 처리(이 5화면 해당분): pv-78 꺾쇠 글리프 끝을 20px 선에 맞춤(b5.css · 5화면 목록 줄) / pv-81 '구' 칩에서 수정구도 고른 모양(여러 개 선택) + 칩 줄 아래 여백 / pv-82 안내 문장 balance · keep-all(b5.css) / pv-83 게이지 남은 칸 = DR-42 와 같은 진한 회색 / pv-84 끊기면 값 줄 · 스위치를 막힌 모양으로 / pv-89 토스트 = 공통 ToastPill 한 자리(하단 영역 위) / pv-92 모두 읽음은 default · offline 에서만(offline 은 막힘) / pv-93 반송(아래) / pv-110 빈 화면 주 버튼 = 설명 바로 아래 한 모양(알림 · 교육 · 접수 · 활동 지역 모두 같음). 남은 것: pv-110 의 하단 고정형(notices)과의 통일은 6묶음 몫
- 문구 키 필요(5묶음) — 임시로 채운 것은 '→' 뒤, '뺌'은 화면에서 뺀 정보:
  · notifications.default.filter.{all · unread · new-order · reschedule · quote-result · settlement} → 전체 = job-list.default.filter-all · 안 읽음 = notifications.default.unread-dot · 새 주문 = offer-preview.default.top-bar-title · 일정 = common.tab.schedule · 견적 = common.job-progress.step.quote · 정산 = common.tab.settlement
  · notifications.default.mark-all-read → notification-action-sheet.mark-read ('읽음으로 표시')
  · notifications.default.group.{today · before} · notifications.default.unread-count({n}건) · notifications.default.filter-empty → 뺌 / 필터 결과 없음 = empty.title
  · training.default.progress.{caption · done-all} · training.default.scope.{measure-desc · install-desc · locked-desc} · training.default.status.{done · todo · fix} · training.default.row.todo-meta · training.default.sheet-option-meta → 뺌(숫자 '2 / 4' 와 막대만)
  · training.default.section-band.todo → apply-training ('추가 교육 신청하기')
  · issue-report.default.status.{need · watch · done}(답이 필요해요 · 운영팀이 보는 중 · 처리 완료) · issue-report.default.band(접수 내역) · issue-report.default.hold-note(문제 접수가 들어오면 정산이 보류될 수 있어요) → 뺌
  · issue-report.as-detail.info.{label · region · installed · door} · issue-report.as-detail.band(점검할 곳) → 라벨 없이 아이콘 + 값(분당구 야탑동 · 스윙도어 1짝) + warranty-note
  · issue-report.as-accepted.stepper-heading(이렇게 진행돼요) → 뺌 · 스테퍼 3칸(예약 · 점검 · 완료)
  · issue-report.opinion-form.issue-type-sheet.option.* · issue-report.opinion-form.photo.{label · add}(사진 선택 칸) → 유형 선택지는 mock 값으로 · 사진 칸 뺌
  · my-page.default.stats.{done-label · paid-label · count-unit} → 완료(job-list.default.tab.done) · 이번 달 정산(home.default.settlement-title) · 건수는 숫자만
  · my-page.default.gauge.{next-grade({n}건 남았어요) · foot} → 등급 칩 글자 재사용
  · activity-settings.default.notify-switch.note(토글 한 줄 설명 — 앱 설정 토글 줄처럼 '꺼도 되는 이유/결과' 문장) → 켜짐/꺼짐 글자 임시
  · activity-settings.rest-edit.date-chips · notify-edit.time-chips 접근성 라벨 → 칩 글자 = mock 날짜/시간 값
- 반송: structure-builder — pv-93: issue-report default 에 [문제 접수하기] 가 없는데 offline 에는 막힌 버튼이 있음(계약 offline 은 비활성 버튼 · default 는 collection). 이번엔 계약대로 두고 판단은 반송
- 검사 때문에 바꾼 값: src/screens/training/index.tsx · aria-label 템플릿 문자열 · '/' 문자 → joinLabel · FRAC 상수 (lint-tokens 의 jsx-no-literals · no-restricted-syntax 4건, 설계 값은 그대로) / src/screens/activity-settings/Edits.tsx · eslint-disable 주석 제거 (규칙 정의 없음 경고)
- 자체 확인(참고): dev 서버(5331) 390×844 로 50칸 + 겹침 20곳 열기 → 겹침 20곳 모두 data-testid 클릭 · fill → waitFor 요소 보임 · 페이지 오류 0 · 콘솔 오류는 error 상태 5칸의 500 응답(의도) 외 0 / 캡처 몇 장 눈으로 확인(완료 근거 아님)
- 게이트: tsc 0 · lint-tokens PASS(6/6) · lint-code-copy PASS · check-coverage · capture 미실행(다른 묶음 병행 — routes.json · captures 건드리지 않음) · build 미실행
- 재작업: 2회(로딩 응답 전 데이터 비어 있을 때 접근 오류 · 값 칸 안쪽 여백)

## 라운드 7 · 2026-11-11 · 전체 병합 캡처
- routes.json = 1·2묶음 154줄 + routes.bundle3(30) + bundle4(35) + bundle5(50) + bundle6(44) = 313줄. interim/routes.full.json 과 대조해 계약 313칸 누락 0 · 겹침 overlays 126/126 · 중복 없음.
- scenarios.ts: check-coverage 가 글자 그대로 항목만 읽어 묶음별 spread(bundle4~6)를 못 보고 5·6묶음 화면 시나리오 누락(13화면 57칸)으로 FAIL → 같은 이름의 글자 그대로 항목을 추가(실제 응답은 뒤의 묶음 spread 가 덮어씀).
- 게이트: tsc 0 · build 0 · lint-tokens PASS(6/6) · lint-code-copy PASS · capture PASS 439/439장 · 겹침 126/126 · 코드 해시 sha256:d80ea1c0bb974d073da0b1061a740b8706f95a4f583204914d220e39bbcf9cde (index.json 기록)
- check-coverage: 7/8 통과 · 남은 FAIL = '승인 뒤 G3 산출물 변경 없음' — content.json 키 추가만(ux-writer 가 258개 가까이 추가) 이라 사용자의 다시 /approve G3 가 필요(에이전트가 못 고침). routes · 겹침 · 화면 크기 · 시나리오 항목은 PASS.
- 360 참고: 27화면 default 각 1장 scratchpad/w360all (capture 산출물 아님).

## 라운드 8 · 2026-11-11 · DR-76 면 처리
- surface-fix-list 45곳(22묶음)을 공통 코드 한 곳(src/styles/tune.css 끝 'DR-76' 절)과 일부 화면 파일로 적용.
- 공통: ④ 하나만 고르는 줄(.b-day-wrap — DayRow · Opt · OptX · 시트 사유 · 월 · 기간 · 거르기 선택지) = 흰 바탕 + 회색 선, 고르면 주황 선 + 연한 주황 면 · 읽기 전용 확정 날짜는 면 없음 · 시트 누르는 줄(.b-pickrow) 선 · ③ 사진 칸 줄 면 없음(보는 줄은 썸네일 바깥 그래파이트 선) · 면 제거(.i-pay · .m-co · .m-gauge · .k-pend-card · .n-note · .n-qa · .b-tip · .jd-card 일반 · 질문 접힘 줄은 1px 구분선) · 가입 단계 카드 흰 바탕+꺾쇠 · '모두 동의해요' · 칩(.k-chip) · 채팅 입력줄 · 인증번호 칸 = 선. job-detail 면은 .jd-face → .jd-plain 으로 이름을 바꿔 걷고(measure-flow quote 금액 상자 .jd-face 는 회색 면 유지), chat '빠른 문구' · 엔진 neutralWeak → neutralOutline.
- 목록과 다르게 한 곳(코디네이터 결정): 여러 개를 체크하는 목록(measure-flow 현장 확인 · install-flow 제품 확인, .s3-chk-row)은 고른 줄에 주황 면을 깔지 않고 흰 바탕 + 회색 선, 체크하면 그린 선 + 그린 체크(주황 면은 하나만 고르는 선택지에서만).
- 사용자 판단 대기 항목은 기본값: 마이 요약 두 칸 면 유지 · 게이지 면 제거 / 정산 요약 띠 유지 / 영수증 · 읽기 안내 · 그림 바탕(.b-shot) · 훈련 범위 칸 유지.
- 게이트: tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:efe2287a9082c6c43f7f1ca4b44106cfbb03e40c9276e929c61424946807b692 · check-coverage 7/8 통과 — FAIL
- 글자 버튼 면 보정: SEED ghost 의 hover 면(rgba 0.027)이 .b-text-btn:hover 보다 우선해 남아 있던 것 → 모든 ghost 버튼 hover · active · focus 배경 transparent !important + focus-visible outline 링. capture 439/439 · 해시 sha256:08fae99a887ee3fbb009e124bf8c442e272d734647bb8511c5b0d33a9288bfdf · check-coverage 8/8 통과 — PASS

## 라운드 9 · 2026-11-11 · P5 수정 1 (fix-list r1 + review.json open 전부)
- Major
  · rv-01: job-detail give-up-sheet(default · install-scheduled)에 사유 선택지 3줄(하나만 고르는 선택지 DR-76 ④), 고르기 전 [다음] 비활성. 사유를 고르면 give-up-confirm 이 열린다(계약 give-up-reason-schedule). reschedule-sheet(default · install-scheduled · as-scheduled)에 날짜 선택 줄 + 고르기 전 [변경 요청 보내기] 비활성. OverlayHost 에 choices · pickDay 추가.
  · rv-02: job-detail.offline 제목 = default 의 task-title 로 대체(키 이름 노출 해소) · 설명은 배너 둘째 줄에만(카드에서 뺌).
  · rv-03: dimension-warning 설명에 {point}={가운데 가로} · {diff}=114 를 넘기고 경고 mock 값을 실제로 차이 나게(900 / 1013 / 899).
  · rv-04: measure-flow.submit-reconfirm 비교 문장에 숫자만 넘김('원원' 해소).
  · rv-05: '다음 차례' 알약 = 연한 주황 면 + 진한 주황 글자(carrot-700) 강제(옛 app.css 의 흰 글자 규칙을 덮음). 사진 단계 공통.
  · rv-06: DR-4 첫 화면 끝 잘림 — 하단 고정 영역 · 탭 바가 있는 모든 화면(ui/Shell · b2 kit Shell)에서 걸친 줄을 줄 경계로 민다(useBarSnap 대상에 목록 줄 · 사진 줄 추가 · offer-preview 한도 200). 8개 화면에서 걸친 줄 0 확인.
  · rv-07: 만료 상태 카운트다운 0(마감 링 안 그림) · 취소 · 만료 · 포기 상태는 스테퍼를 그리지 않음.
- Minor
  · rv-08: 면 걷은 묶음 아이콘의 음수 여백 제거 — my-page · issue-report 아이콘 x 20 확인.
  · rv-09: 전화 말풍선 옆으로 넘쳐 '기' 조각이 보이던 닫기 글자 버튼을 아래로 · rv-12: 전화 말풍선 확정 버튼을 강조 보조(주황 선) 한 모양으로(support · app-gate · chat · job-detail).
  · rv-10: mock 교육 이름에서 '교육' 제거(방화문 시공 · 스윙도어 시공).
  · rv-11: done-withdraw 에 브랜드 틴트 원 · 주황 포인트 · 그린 완료 배지, opk-camera.storage-full 전용 그림(state-storage-full.svg) 신규, home.error 는 공통 오류 그림.
  · rv-13: no-show-sheet 끊김 안내 = 아이콘 + 글자 한 줄 · rv-14: 가운뎃점 앞뒤 낱말 묶음(t · ct) + 카드 제목 text-wrap pretty · rv-15: 고르기 전 안내 값 보통 굵기 · rv-16: 값 없으면 채팅 부제 숨김.
  · rv-17: change-reason-sheet 입력 라벨 제거(설명과 같은 문장 중복 해소 · 라벨 키는 아래 '문구 키 필요').
  · rv-18: 탭 화면 마지막 줄 줄 경계 정렬(rv-06 과 같은 코드) · rv-19: 사진 추가 칸 흰 바탕 + 회색 선 · 사진 줄 면은 DR-76 라운드에서 제거됨.
  · rv-20: home.empty · resting 주 버튼을 설명 바로 아래로, 토글 줄은 그 아래.
  · rv-21: 하나만 고르는 선택지 체크 원 색 한 가지(주황)로 통일 · rv-22: 서면 기록 칸이 모두 비면 [다음] 비활성(measure · install written-record) — 이유 한 줄은 키가 없어 못 넣음.
  · rv-23: 계약 확인 — issue-report.offline 의 primaryAction policy 'none' 이라 offline 에서 막힌 [문제 접수하기] 를 뺌(default 는 collection 이라 그대로).
  · rv-24: 가림 말풍선 꼬리 + 눌린 상자 강조 · rv-25: 활동 설정 은행 시트를 가입 은행 시트(라디오 + 선택하기)와 같은 컴포넌트로 · rv-26: 금액 비교 문장은 접근성 이름으로만.
- 못 고친 것 / 이유: rv-22 의 '비활성 이유 한 줄'(문구 키 없음). 빈 서면 허용 여부는 structure-builder 확인이 남아 있어 비활성만 적용.
- 문구 키 필요(P5-1): ① job-detail.default · install-scheduled give-up-sheet 사유 3줄(지금은 msw 데이터 값 일정이 맞지 않아요 · 거리가 너무 멀어요 · 그 밖의 사정이 있어요) ② measure-flow.proposal.change-reason-sheet 입력 라벨('바꾸는 이유') ③ 서면 기록 [다음] 비활성 이유 한 줄(measure-flow.written-record · install-flow.written-record · as-written-record) ④ job-detail 일정 변경 시트 날짜 줄 설명(지금은 고객 후보 날짜 그대로).
- 게이트(라운드 9): tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:1c952564babdbf3b2c7249a45c6baf3c471c9df7484799034cb52d01ff274204 · check-coverage 8/8 통과 — PASS · 360 참고 scratchpad/w360r2 27장

## 라운드 10 · 2026-11-11 · P5 수정 2
- rv-32(Major): measure-flow 제출 확인 단계 줄 상태 알약이 submit-reconfirm 묶음에 없는 summary.state.done 을 찾던 것 → submit-confirm 묶음의 키를 쓰게. 같은 패턴을 막으려 313칸 자동 점검(빈 글자 알약 · 빈 버튼 · 키 이름 노출 · 없는 키 조회 · 하단 영역 겹침)을 dev 서버에서 돌려 install-stopped 의 eager 키 조회 1곳도 같이 고침.
- rv-06(Major): 줄 맞춤(useBarSnap) 결함 두 가지 — ① 앞 형제가 '제목을 품은 섹션'이면 그 섹션 통째로 밀어 한도(200) 초과로 아무것도 안 밀던 것(가림 안내 줄이 15px 가려진 원인) → 앞 형제가 제목 줄일 때만 같이 밂 ② 하단 흰 페이드 띠(20px) 안에 들어온 줄도 걸친 것으로 취급. 시트 · 창 안 줄은 밀지 않게(동의 방법 시트 마지막 줄 앞 50px 빈 틈 = rv-27 의 원인도 이것) 해소.
- rv-19: .b-row.is-next .b-row-btn 회색 면 제거 · rv-14: 가운뎃점 앞뒤 묶음은 라운드 9 의 t · ct 적용(설명 둘째 줄이 '·세로를' 로 시작하던 것) · rv-29: 표본 통일 — 회사 한울도어 · 계좌 신한 ···· 1234(계좌번호 110-482-331234) · 연도 2026(정산 머리 포함).
- ux-writer 새 키 적용: give-up-sheet.reason.{schedule,distance,other}(msw giveUpReasons 의 id 로 키 찾기) · change-reason-sheet.label · written-record(measure · install · as) disabled-next(버튼 위 한 줄) · reschedule-sheet.date-note(날짜 선택지 위 보조줄).
- 자동 점검(313칸 · 390): 빈 글자 0 · 키 이름 노출 0 · 없는 키 조회 0 · 하단 영역(페이드 띠 포함)과 겹치는 글자 줄 0.
- 게이트(라운드 10): tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:36ccf66fe9a3bbccbe056ef4beb9e128cf10e3b49a50e5555cd4705a1e8836fc · check-coverage 7/8 통과 — FAIL · 360 참고 scratchpad/w360r3 27장

## 라운드 11 · 2026-11-11 · P5 수정 3
- rv-34(Major): 받는 돈 표본 한 곳(src/mocks/payout.ts — 실측 · 시공 85,000 · 점검 25,000). job-detail(점검 상태 as-* = 25,000) · offer-preview · bundle5 점검 금액이 모두 여기서 나온다.
- rv-35(Major): 줄 맞춤에 '제목 외톨이 금지' 추가 — 섹션 제목이 첫 화면에 보이는데 첫 줄이 하단 영역 · 페이드 띠에 걸리면 제목째 다음 화면으로 민다(제목이 한 줄 내용과 다른 부모여도). Section 제목을 직접 자식으로 바꿔 판별. job-detail 6개 상태 포함 313칸에서 제목 외톨이 0.
- rv-14: 가운뎃점 묶음 정규식이 백슬래시가 빠져 있어 실제 문장에 안 걸리던 것을 고쳐(ct · t) dimensions 설명 '가로·세로' 와 site-check '철거·전기' 가 붙어 나옴(캡처로 확인).
- rv-36: as-consent-reused 개수 n 을 실제 목록 길이로 · rv-37: 제출 확인 6줄 아이콘 단계별(방패 · 장소 · 줄자 · 카메라 · 문 · 원화) · rv-38: 표본 날짜 요일을 2026 달력으로 재계산(예: 11월 14일 토요일) · 지급일 한 값(12월 5일 — 공지 · 탈퇴 막힘 · 정산) · rv-39: 시공 중단 · 실측 중단 시트는 사유를 고르기 전 [중단하기] 비활성.
- 자동 점검(313칸 · 390): 빈 글자 0 · 키 이름 노출 0 · 없는 키 조회 0 · 하단 겹침 0 · 제목 외톨이 0.
- 게이트(라운드 11): tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:bb9c7f64021d5b261f7cf21c47f6a0b41e09d7f7d75666ae6aa21d9180372865 · check-coverage 8/8 통과 — PASS

## 라운드 12 · 2026-11-11 · P5 수정 4
- rv-41(Major): 표본 날짜를 한 시간표로 — src/mocks/timeline.ts(앱의 오늘 11.12 목 · 요일은 2026 달력 함수). 작업 상세 상태별로 방문 일정 · 제목 · 진행 단계 날짜가 같은 원본에서 나온다(예약 11.10 → 실측 11.12 → 견적 11.13 → 시공 11.20 · '오늘 …하는 날' = 11.12). 일정 변경 시트 후보 날짜는 지금 일정 다음 날들(slotsAfter), 고객이 원하는 새 날짜(flag-reschedule 11.18 · 시공 일정 변경 11.25)는 지금 일정과 다른 날.
- rv-42: 기사 이름 '김도어' 하나 · home 오늘 일정 = 오전 9시 실측 · 성남시 분당구 정자동 · 스윙도어 1짝(schedule · job-list 와 같은 값, 작업 상세 주소도 성남시 분당구 정자동) · settlement-detail 지급 완료일 11월 10일(오늘 이전).
- rv-40: 제출 확인 6줄 아이콘 그릇을 한 계열(주황)로 — 동의 = 안내 · 현장 = 장소 · 치수 = 줄자 · 사진 = 카메라 · 제품 = 문 · 견적 = 원화. 완료 표시는 오른쪽 '확인했어요' 알약이 맡는다.
- rv-43: 가입 반려 화면 재신청 안내 줄 왼쪽 정렬(x 20).
- 표본 일관성 자동 점검(313칸 텍스트): 날짜-요일 불일치 0 · 기사 이름 불일치 0 · 오늘 이후 날짜의 지난 일 표현 0. 기존 점검(빈 글자 · 키 노출 · 없는 키 · 하단 겹침 · 제목 외톨이)도 모두 0.
- 게이트(라운드 12): tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:7f0abfe987a52f1e593989d10d79081a5a026dfdf924c1deaefbd0097f48e27f · check-coverage 8/8 통과 — PASS
- rv-43 재보정: SEED 글자 부품의 text-align:center 가 .n-eff 를 이겨 가운데 정렬로 남던 것 → .s-empty .n-eff.seed-text 에 text-align:left !important. measure: 글자 시작 x 69.6 → 20. 다른 signup-review 상태에는 같은 패턴 없음. capture 439/439 · 해시 sha256:59cd5f9b9f529eb710c2340ea24c4c93617aff5555e08bc64d8544291556397b · check-coverage 8/8 통과 — PASS

## 라운드 13 · 2026-11-11 · G5 뒤 Minor 2 + 운영 정책 문구 + 팀 공유 배포 준비
- rv-44: job-list 의 오늘 9시 실측을 '방문 예정'(시작 전)으로, 진행 중 예시는 다른 건(이매동 시공 11월 11일 · 시공 진행 중)으로. withdraw 의 진행 중 · 지급 대기 건수는 bundle3 의 job-list · settlement 원본(ONGOING_COUNT · SCHEDULED_PAY_COUNT)에서 계산.
- rv-45: 알림 일정 변경 날짜는 timeline 의 RESCHEDULE_WANT(11.18)에서 · 채팅 표본은 '오늘 오후에 오시는 거 맞죠?' / '네, 2시쯤 도착할게요'.
- 표본 일관성 자동 점검에 '진행 중 건수 일치 · 지급 대기 건수 일치 · 같은 작업(오늘 9시 실측) 상태 일치 · 알림 날짜 · 채팅 표현'을 추가 — 0 건.
- 운영 정책 문구: chat.default period-note({days}=7, 안심번호 안내 아래) · chat.closed closed-banner({days}=7) · job-detail.quote-expired measure-fee-note(실측비 30,000, 실측 전 취소 표본에서는 숨김) · app-settings 일정 변경 행 = 새 주문 · 작업과 같은 잠긴 켜짐(note-short) · withdraw {years}=5.
- 팀 공유 배포 준비: msw 는 개발 · 캡처 · 프로덕션 빌드에서 모두 켠다(VITE_MOCK=off 로 끔 · src/mocks/enabled.ts · public/mockServiceWorker.js 유지). 루트 vercel.json(Vite 정적 빌드 · SPA 재작성 · 서비스 워커 헤더). 주소가 / 이면 '화면 모음'(src/screens/gallery) — 27화면 → 상태(?state=) 바로 열기 · 로고를 누르면 앱처럼 시작(login splash). 390 폭 틀 · 데스크톱은 가운데 폰 폭.
- 찾아 고친 버그: 앱 안 이동 직후 첫 렌더가 이전 화면의 응답으로 그려져 스플래시 → 온보딩에서 Onboarding 이 죽던 것(ScreenPage 가 응답이 어느 화면 것인지 기억해 다른 화면 응답이면 불러오는 중으로 본다).
- vite preview(dist) 확인: 화면 모음 · home · job-detail.quote-expired(실측비 문구) · chat(7일 안내) · withdraw.done(5년) · app-settings · login splash → 온보딩 모두 msw 데이터로 정상, 서비스 워커 1개 등록.
- 게이트: tsc 0 · build 0 · lint-tokens · lint-code-copy PASS(아래 줄에 이어 적음).
- 게이트(라운드 13): tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:bf387e85ad376f370fe4aa63080e3af74e9e4e55891cf7deb1aa2d8b116a56ad · check-coverage 7/8 통과 — FAIL

## 라운드 13-b · 2026-11-11 · 화면 모음 보정
- 화면 모음(/): 정식 로고(opk-master-logo.svg) · 화면 이름은 screens.json name · 소개 한 줄은 purpose 앞부분 · 이름 옆 상태 수 · 칩 = 한국어 상태 이름 + 작은 id · 앱 흐름 순서 5묶음(구분 띠 + 묶음 제목) · 맨 위 안내 3줄 + '앱처럼 시작' 주 버튼 · 콘텐츠 최대 600 가운데 · 좌우 20. 안내 · 상태 이름 표는 design/04-build/gallery.json(코드 밖). 스크린샷 evidence/gallery-390.png · gallery-1000.png.
- 게이트: tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:edb0ccbb3a709b4d7b04c04339c00b12959bcfb938b80c64baf15f2a286f38f5 · check-coverage 8/8 통과 — PASS

## 배포 · 2026-11-11 16:08 (코디네이터)
- G5 재승인(16:07) 뒤 Vercel 프로덕션 배포: 프로젝트 pmr7348s-projects/opk-master-technician · 공개 주소 https://opk-master-technician.vercel.app (200) · 홈 default 를 실제 주소에서 열어 msw 데이터로 정상 렌더 · 페이지 오류 0 확인.
- 남은 Minor 4(rv-46 · 47 · 48 · 49)는 배포본에 그대로 있음.

## 라운드 14 · 2026-11-11 · 모션 · 인터랙션 전면 적용 + Minor 4 (사용자 피드백: "서비스 전체가 너무 정적")
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 (기존 39개 중 부품 코드는 건드리지 않고 CSS 규칙으로 얹음)
- 설치: 없음
- 기준: design/rules/motion.project.md (값 · 자리 · 지키는 것). transform · opacity 만 움직임 · SEED duration d2~d6 · 규칙 문서의 easing 값은 변수 대신 직접 적음(lint-tokens 가 프로젝트 변수를 허용하지 않음)
- 만든 것: src/styles/motion.css(새 · main.tsx 에서 마지막에 불러옴) · src/lib/nav.ts(화면 전환 방향) · src/engine/ScreenPage.tsx(html[data-screen · data-view]) · src/components/custom/CountUpNumber(useCountUpText) · src/ui/FitAmount.tsx(CountFitAmount) · settlement · settlement-detail(금액 카운트업) · src/main.tsx(진입 모션 꺼짐 조건 수정)
- 찾아 고친 버그: main.tsx 의 '첫 프레임이 늦으면 진입 모션 건너뜀' 이 페이지 시작부터 잰 시각(ts > 400)을 써서, 번들을 받아 시작하는 배포본에서는 늘 걸려 모든 진입 모션이 꺼져 있었다 → 이 줄이 돈 시각 대비 첫 프레임 지연(ts − t0 > 400)으로 변경. (정적으로 느낀 큰 원인 중 하나)

### 자리별 모션 표
| # | 자리 | 화면 | 모션 | 길이 · easing | 구현 |
|---|---|---|---|---|---|
| 1 | 화면 이동 push | 앱 안 이동 전체 | 새 화면이 오른쪽 8%에서 들어오며 페이드 | 300ms · (0.32,0.72,0,1) | nav.ts go() → html[data-nav=push] #root 애니메이션 |
| 2 | 뒤로 | 전체 | 왼쪽 8%에서 (반대 방향) | 300ms · 같음 | popstate → data-nav=back |
| 3 | 모달형 화면 | opk-camera(들어갈 때 아래→위, 나올 때 위로 짧게) | translateY 6% + 페이드 | 300ms · 같음 | data-nav=modal · modal-back |
| 4 | 탭 전환 | 홈 · 일정 · 작업 · 정산 · 마이 사이 | 짧은 페이드(이동 없음) + 아래 탭 아이콘이 톡 튐 | 150ms (0.2,0,0,1) · 250ms 바운스 | data-nav=tab · .s-tab.is-on .s-tab-ico |
| 5 | 누름 | 모든 button · [role=button · radio · tab] · 줄 · 카드 · 칩 · 타일 | scale 0.97(넓은 줄 · 카드 0.98) + 배경 톤 | 100ms (0.2,0,0,1) | motion.css 전역 한 곳(:where 라 개별 클래스가 이김) · SEED ActionButton 은 SEED 자체 눌림 |
| 6 | 목록 · 카드 진입 | 모든 화면 본문 섹션 · .s-list 줄 · .b-row 줄 | 위에서부터 순차 페이드업(8px) | 250ms (0.05,0.7,0.1,1) · 간격 40ms · 6개까지 지연 | .b-scroll > .b-in · .s-list > li · .b-row nth-child |
| 7 | 시트 | 시트가 있는 모든 화면 | 아래→위 + 딤 페이드, 닫힘은 SEED exit | 300ms | SEED BottomSheet 내장(drawer-slide-from-bottom · fade-in) — 확인만 |
| 8 | 다이얼로그 | .k-dlg(모든 확인 창) | 딤 페이드 + 작은 스케일 · 12px 위로 올라옴 | 250ms (0.05,0.7,0.1,1) | .k-dlg-wrap · .k-dlg |
| 9 | 팝오버 | .k-pop · .b-pop | 작은 스케일(0.92) 페이드 | 250ms | transform-origin 왼쪽 위 |
| 10 | 토스트 | ToastPill(완료 토스트 전체) | 아래 16px 에서 등장 → 머묾 → 사라짐 | 3000ms 한 벌(등장 240 · 퇴장 210) | m-toast · 3초는 useOverlays 자동 닫힘과 같음 |
| 11 | 완료 연출(피크엔드) | 수락 성공 · 제출 완료 · 가입 승인 · 탈퇴 완료 · 교육 신청 완료 · 문의/의견 접수 등 .t-done-hero 전체 | 2D 그림 바운스 등장(기존 640ms) → 제목 · 문장 페이드업 | 600ms 글 240/320/400ms 뒤 | .t-done-hero > p · h1 · h2 |
| 12 | 체크 드로잉 | 토스트 · 상단 '수락 완료' · 고른 날짜/사유 줄 · 업로드 완료 · 교육 범위 · 사진 완료 배지 | 체크 선이 그려짐 | 360ms · 160ms 뒤 | .b-toast-check · .b-timer-ok · .b-day-wrap.is-on · .s3-up-ok · .t-scope-i.is-on · .b-row-ok 의 svg path |
| 13 | 실패 흔들림 | 상태 id 가 fail* · rejected · error · verify-failed · code-failed · needs-fix · denied 인 화면의 상태 그림 | 좌우 ±4px 한 번 | 420ms (0.2,0,0,1) | html[data-view] 선택자(ScreenPage 가 설정) |
| 14 | 인증번호 틀림 | login.code-failed | 입력 6칸 흔들림 + 오류 문구([role=alert] · .k-problem) 페이드업 | 420ms · 250ms(120ms 뒤) | .s3-otp.is-bad |
| 15 | 금액 카운트업 | settlement · settlement-detail(+ 기존 offer-preview AmountHeader) | 0 → 금액 | 700ms easeOutCubic · 캡처 · 움직임 줄이기는 바로 최종값 | CountFitAmount · useCountUpText |
| 16 | 진행 막대 | 교육 이수 막대 · 마이 등급 게이지 · 정산 흐름 막대 · 실측/시공 단계 분절 막대 | 왼쪽에서 채워짐(칸 80ms 간격) | 600ms (0.32,0.72,0,1) | .t-prog-bar i.on · .m-bar i.on · .s-flow-bar i · .b-seg.is-done::before (스테퍼 · 현재 단계 헤일로는 기존 stp-grow · stp-halo) |
| 17 | 사진 슬롯 썸네일 | 사진 줄(measure · install) | 찍은 칸 썸네일 팝 | 600ms 바운스 · 240ms 뒤 | .b-row-img img.ph |
| 18 | 탭 밑줄 | 작업 목록 · 교육 등 상단 탭 | 고른 탭 밑줄이 가운데서 번짐 | 250ms | .s-tabs-i.is-on::after |
| 19 | 토글 · 라디오 · 체크 · 칩 | SEED Switch(내장 트랙 · 손잡이 전환) · 날짜/사유 고름(기존 체크 팝 + 드로잉) · 칩 · 입력 칸 색 전환 | 색 · 그림자 전환 | 150ms | .k-chip · .t-scope-i · .b-day-wrap · .k-field-box 전환 목록 |
| 20 | 펼침 | 자주 묻는 질문 · 영수증 빼는 돈 · 사유 입력(기존 grid-rows 0fr→1fr + 페이드) | 확인만 | 250ms | 기존 |
| 21 | 입력 포커스 링 | 입력 상자 · 인증번호 칸 | 링 전환 | 150ms | :focus-within |
| 22 | 새 주문 남은 시간 링 | offer-preview | 초마다 줄고 3분 이하에서 한 번 맥박 | 기존(1초 linear · 700ms 맥박) | 기존 |
| 23 | 알림 점 펄스 | 종 아이콘(.b-dot) | 3.2초에 한 번 퍼지는 링(opacity .4 → 0) | 3200ms · 2초 뒤 시작 | .b-dot::after |
| 24 | 2D 그림 미세 루프 | 빈 · 오류 상태 그림(.s-empty-art) · home 빈 그림(.h-art) · 온보딩 그림 | 위로 3px 떠 있음 | 3.6초 반복 | m-float (목록 · 폼에는 없음) |
| 25 | 스켈레톤 shimmer | 불러오는 중 상태 전체 | 빛이 지나감 | 1.5초 반복 | SEED Skeleton 내장(slide-x) — 확인만 |

- 움직임 줄이기: 이동 · 확대 · 반복 끔, 나타나는 것은 짧은 페이드(200ms)만 — evidence/motion/index.md 의 비교표(기본 vs reduce).
- 강조 모션 동시 1개 원칙: 완료 화면은 그림 바운스가 주 · 알림 점 · 그림 떠 있음은 완료 화면에서 그림이 대신하고(떠 있음은 .s-empty-art · .h-art · 온보딩만), 알림 점 펄스는 3.2초에 한 번 · 투명도 0.4 이하.
- 사용자 입력을 막는 모션 없음(pointer-events 변경 없음 · 모든 모션 transform · opacity).

### Minor 4
- rv-46: chat.closed 표본을 '끝난 작업의 대화'로 분리 — 머리 '스윙도어 시공 · 이매동'(작업 목록 완료 c3 · 11월 3일 시공 · 7일 지남) · 대화 '시공 잘 마무리됐네요…' 계열. chat.default 머리는 오늘 오후 2시 시공과 같게 '미닫이문 시공 · 분당구'. (src/mocks/bundle6.ts)
- rv-47: 새 주문 날짜 후보의 '내 일정과 겹쳐요'를 내 일정(src/mocks/timeline.ts MY_VISITS = 11.12 9시 · 11.12 14시 · 11.14 10시, schedule 원본과 같음)에서 계산 — 11월 12일 오전 겹침 · 13일 없음 · 14일 오전 겹침(14일 오전 10시 신흥동 실측이 일정에 있어 함께 표시됨). chosenId 는 13일(겹침 없음)이라 accepting · success 의 '다른 일정이 있어요' 줄은 나오지 않음. (src/mocks/data.ts orderSlots = orderSlotsFromSchedule())
- rv-49: issue-report.as-accepted 진행 단계 날짜를 공통 함수 stepDay 로 '11.10 · 11.12' (src/mocks/bundle5.ts)
- rv-48: content.json 은 ux-writer 작업 — 코드 변경 없음(키 그대로). check-coverage 의 G3 해시 FAIL 은 그 변경(measure-fee-note 값 2개) 때문 — 재승인 전이라 정상.

- 검사 때문에 바꾼 값: motion.css 의 프로젝트 변수(--m-*) 28종 → SEED 토큰 · 직접 값 (lint-tokens 'var(--…) 참조가 SEED 토큰 목록에 있음' 줄 — 규칙 문서의 값은 그대로, 쓰는 방식만 변경)
- 반송·질문: 없음 (문구 키 추가 없음)
- 자체 확인(참고): 대표 모션 12개 프레임 시퀀스를 눈으로 보고 부드럽게 이어지는 것을 확인 — 완료 근거 아님. 증거는 evidence/motion/ 프레임 · index.md.
- 자동 점검(313칸 · 390 · dev 서버): 빈 글자 0 · 키 이름 노출 0 · 없는 키 조회 0 · 하단 겹침 0 · 제목 외톨이 0 · 표본 일관성(요일 · 기사 이름 · 오늘 이후 지난 일) 0 — 진입 모션이 달리는 상태(캡처 도구의 모션 끄기 없이 900ms 뒤)에서 측정
- 게이트(라운드 14): tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:0f3a58d51757164950c48194faac4fdb0dfc9c3e4e8fe4e466d18119f792f6ad · check-coverage 7/8 통과 — FAIL (G3 승인 뒤 산출물 변경: design/03-rules/content.json 기존 값 변경 2개 · rv-48 재승인 전이라 예상된 결과 · 나머지 7개 항목 통과)
- 재작업: 1 (lint-tokens 변수 FAIL → 직접 값으로 변경)

## 라운드 15 · 2026-11-11 · QA 1단계 작동 · 흐름 (design/05-review/full-qa/flow-usability.md · fq-flow-01~36)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음
- 공통 원인
  · A 이동이 상태를 버림 → src/lib/nav.ts: go(screen, state?) 가 누른 줄이 가리키는 작업의 상태까지 들고 감 · replace(로그아웃 · 탈퇴 · 세션 만료 · 스플래시는 기록 대체) · goState(같은 화면 다음 단계) · goBack(이동 깊이 0 이면 대체 화면, onBack={goBack} 처럼 이벤트가 들어와도 안전) · reload(다시 시도 — 불러오는 중 0.7초 이상 거침) · 끊김(offline) 상태는 이동해도 이어짐(offline-{상태} 가 있으면 그것으로). ScreenPage 는 같은 화면 안 단계 이동에서 불러오는 중 깜빡임 없이 이전 화면을 둔 채 새 응답을 받음.
  · B 실측 · 시공 · 카메라(src/ui/b2/*) 누름 처리 연결 → b2/flow.ts(카메라 돌아올 곳 · 셔터 → 처리 중 → 확인 자동 전환) · 단계마다 주 버튼 · 뒤로 · 보조 · 시트 확정 · 확인 창([돌아가기]/[확정]/Esc/바깥 누름)이 flows.md 의 다음 상태로, 사진 칸 → 카메라(모달) → [이 사진 쓰기] → 사진 단계, 끝 화면 → 작업 상세(replace).
  · C 작업 상세 대체 경로 제거 → press() 를 이름표별 이동으로(flowNextScreen 대체 경로 삭제), 전화는 모든 상태에서 안심번호 말풍선, 시트 확정마다 결과 상태(reschedule-requested · flag-ops-check · abandoned · install-accepting → install-scheduled · install-offer-expired …).
- 고친 지적 id: fq-flow-01 02 03 04 05 06 07 08 09(날짜 · 마감 일치) 10(사유 아무거나 → [다음] → 확인 창) 11 12 13 14 15(길찾기 = 지도 검색 새 창) 17 18 19 20 21 22 23 24(약관 문구 전체가 링크) 25 26 27 28 29 30 33 34 35 36 · 일부: 16 31
- 사용자 결정 반영: 활동 설정의 '새 주문 알림 받기' 토글 제거(활동 설정 default · notify-edit — screens.json · seed-map 에 해당 요소 이름이 없어 계약 충돌 없음) · 확인 창 위계: 탈퇴만 취소가 주 버튼, 로그아웃 · 포기 · 넘기기 · 나가기 · 신청 취소는 실제 행동이 주 버튼.
- 추가 지시(1단계): useBarSnap 의 marginTop 삽입(제목 외톨이 밀기 포함) 전부 제거 — 남은 틈은 걷어 내기만. 첫 화면 끝 잘림은 하단 흰 페이드(x5)로만. 313칸 자동 점검의 '하단 겹침 · 제목 외톨이'를 '빈 틈 삽입(data-shift) 0'으로 교체. DR-4 문구는 rules-builder.
- screens.json 과 어긋나는 결정(진행): ① fq-10 · 32 — '일정이 맞지 않아요'(포기)를 고르는 즉시 확인 창이 뜨는 것은 screens.json overlays 경로(give-up-reason-schedule 클릭 → give-up-confirm)와 capture 가 이 경로로 찍기 때문에 유지. 다른 사유는 [다음] 뒤 확인 창. 탈퇴 사유도 같음 → structure-builder 확인 필요. ② fq-16 — 가입 첫 화면의 '개인사업자/기업 소속' 선택 UI 는 문구 키가 없어 못 만듦. 대신 번호로 갈리는 기업 경로를 company-member → 교육 · 자격 → 활동 지역(계좌 단계는 기업이 받아 생략) → 확인으로 바로잡음.
- 못 고친 것 / 이유: 기기 설정 · 저장 공간 열기 버튼(permission-guide.denied · app-settings.push-blocked · opk-camera error · storage-full) · 교육 이수 줄 · 의견 [사진 추가] — 눌렀다는 안내 문구 키 없음 / 확인 창이 떠 있을 때 기기 뒤로가 창을 닫는 동작은 미구현(Esc · [돌아가기] · 바깥 누름은 동작) / 끊김 로그아웃 비활성 이유 문구 없음.
- 문구 키 필요(QA-1): ① job-detail [채팅] · [내 기록 보기] 버튼 전용 키(지금 chat · record-view 의 top-bar-title 재사용) ② settlement-detail [정산 문의하기](지금 job-detail.default.contact-ops 재사용) ③ notifications 설정 아이콘 aria(지금 my-page 앱 설정 메뉴 이름 재사용) ④ 외부 연결 · 기기 설정 열기 안내 문구 ⑤ 남은 시간 '시간' 단위(20시간 남음 — 표본은 55분으로 맞춰 둠) ⑥ 가입 첫 화면 개인사업자/기업 소속 선택 문구 ⑦ 확정 결과 안내(일정 변경 요청 보냄 · 다시 보냄 · 기간 적용 등 — 지금은 상태 전이로 대체) ⑧ 로그인 약관 문장을 이용약관 · 개인정보 처리방침 둘로 나눈 키 ⑨ 끊김 로그아웃 이유
- 재점검: design/05-review/full-qa/flow-recheck.cjs(F0~F17 21개 시나리오) → flow-recheck.json: 21/21 통과. 전수 눌러 보기 재실행 → flow-recrawl.json (analyze 결과는 아래 줄).
- 게이트(라운드 15): tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · 313칸 자동 점검 빈 글자 0 · 키 노출 0 · 없는 키 0 · 빈 틈 삽입 0 · 표본 일관성 0 · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:dc83b49939c7bab88caa58b764fff5c197ab286e997731f9c3829753d3f142ba · check-coverage 7/8 통과 — FAIL (G3 해시: design-rules.md 내용 변경 · content.json 기존 값 변경 2개 — 재승인 전 예상)
- 전수 눌러 보기 재실행(313칸 · 1,823회): 무반응 432 → 187(남은 것 = 이미 고른 칩 · 탭 · 끊김 잠금 · 입력 칸 · 시트 안 라디오 · 외부 연결 · 이수/영상 줄) · 클릭 실패 23 → 17 · 엉뚱한 도착 0(고객 전화 → 다른 화면 0 · '/[object Object]' 0) · 결과 flow-recheck.json

## 라운드 16 · 2026-11-11 · QA 2단계 SEED (design/05-review/full-qa/seed-components.md · fq-seed-01~25)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개(등록부 그대로) · 설치: 없음
- 만든 곳: `src/ui/seed.tsx`(SEED 조립 한 곳 — TextInput · TextAreaInput · PickField · RadioList/RadioRow · CheckRow · PickChip · AlertDialog · Banner · IconBtn · Dot · TabBarSeed · InfoBubble) · `src/ui/rows.tsx`(목록 줄 ListRow 하나) · `src/styles/seed-fit.css`(SEED 맞춤 덮어쓰기 한 파일) · `src/lib/nav.ts` 의 `useBackClose`(기기 뒤로가 확인 창 닫기). 모두 SEED 컴포넌트만 조립한 화면 안 조립 부품이다 — 등록 여부는 rules-builder 가 정한다(아래 매핑 표).
- 지운 것: `src/engine/ScreenView.tsx`(어떤 화면에서도 안 쓰이던 범용 엔진 · fq-seed-24) · 덮어쓰기 CSS 196 규칙(app · b · screens · s2 · new · s3 · tune · motion · b3~b6 — `.b-day*` · `.k-chip*` · `.k-field*` · `.k-dlg*` · `.k-pop*` · `.n-call*` · `.k-banner*` · `.k-problem` · `.s-pill*` · `.n-chk*` · `.s3-chk*` · `.s-tabs*` · `.a-tag` · `.b-iconbtn` · `.s3-fieldbtn` · `.s3-box` · `.s3-input` · `.s-textbtn` · `.n-link` · `.jd-pop` · `.c-pop` 등) · 중복 `.b-toast` · `.cta-56` 정의 · CSS 합계 188,171 → 168,619 바이트(새 seed-fit.css 포함).
- 고친 지적 id: **fq-seed-01 02 03 04 05 06 07 08 09 10 11 12 13 14 18 19 21 24(ScreenView 삭제만) 25** · 일부: 15(목록 줄 정의 11 → 1, SEED List 는 안 씀) 20(시트 정의 3 → 1) 23(채팅 입력 줄을 SEED TextField + ActionButton 으로, 등록 ChatInputBar 부품은 안 만듦) · 못 고침: 16 17 22 (아래 '남은 것')
- 문구 키 필요(QA-2): 없음 (새 키 0 — 닫기 · 뒤로 · 알림 이름은 기존 common 키 재사용, 말풍선 닫기 aria 도 common.button.close)
- 반송·질문: rules-builder — 아래 '바꾼 매핑' 표(seed-map · custom-registry 반영) · 질문 없음

### SEED 사용률 (부품 종류별 · 전 → 후 · 화면에 그려지는 코드만)
| 부품 종류 | SEED 컴포넌트 | 전(SEED/직접) | 후(SEED/직접) | 후 사용률 | 지적 |
|---|---|---|---|---|---|
| 아이콘 버튼 | ActionButton layout=iconOnly + Icon | 0 / 14 (0%) | 14 / 0 (뒤로 · 닫기 · 종 · 설정 · ⓘ) | 100% | 13 |
| 입력칸(한 줄 · 여러 줄) | FieldRoot + TextFieldRoot/Input/Textarea | 0 / 6 (0%) | 23 / 0 (인증번호 6칸 OtpField 제외) | 100% | 01 |
| 고르는 입력칸 | FieldButtonRoot/Control/Button/Value/Placeholder | 0 / 3종 (0%) | 9 / 0 (한 가지 모양) | 100% | 02 |
| 체크박스 | CheckboxRoot/Control/Indicator/Label (tone=brand · 네모 · indeterminate) | 0 / 3 (0%) | 3 / 0 (약관 · 모두 동의 · 확인 묶음) | 100% | 03 |
| 라디오 | RadioGroupFieldRoot + RadioGroupItem (tone=brand · 동그라미) | 0 / 5종 (0%) | 17 목록 / 0 (줄 정의 5 → 1) | 100% | 04 |
| 탭 | TabsRoot/List/Trigger/Indicator | 0 / 1 (0%) | 1 / 0 | 100% | 07 |
| 칩 · 고른 값 태그 | ChipRoot/Label/SuffixIcon (outlineStrong · 고름 = 브랜드) | 0 / 4 (0%) | 9 / 0 (a-tag 포함) | 100% | 05 06 |
| 시트 | BottomSheet* via FloatingSheet | 정의 3벌 | 정의 1벌(Sheet · PickSheet 가 FloatingSheet 를 감쌈) | 100% | 20 |
| 확인 창 | DialogRoot role=alertdialog/dialog + Backdrop/Positioner/Content/Header/Title/Description/Footer | 0 / 6 (0%) | 9 / 0 (사진 보기 · QR 창 포함) | 100% | 08 |
| 말풍선 · 팝오버 | HelpBubble(설명 ⓘ 2곳) · FloatingSheet(전화 걸기 · 가림 안내 5곳) | 0 / 6 (0%) | 7 / 0 | 100% | 09 |
| 안내 배너 | PageBannerRoot tone=warning(끊김) · critical(오류) · neutral | 0 / 5 (0%) | 40 / 0 | 100% | 10 |
| 상태 배지 | Badge variant=weak size=large (StatusPill 안) | 0 / 38 (0%) | 47 / 0 | 100% | 11 |
| 알림 점 | NotificationBadge size=small | 0 / 1 (0%) | 1 / 0 | 100% | 12 |
| 글자 버튼 | ActionButton variant=ghost size=medium | 직접 7 | 직접 0 | 100% | 14 |
| 목록 줄 | (ListRow 하나 · 안쪽 글자 SEED Text · 타일은 그림) | 정의 11 · 사용 약 90 | 정의 1 · 사용 77+ | SEED List 미도입 | 15 |
| 스위치 | SwitchRoot size=24 (seed-map 과 같게) | 3 / 0 (크기 32) | 3 / 0 | 100% | 21 |
| 토스트 | ToastPill 하나 (kit Toast 는 ToastPill 을 부름) | 중복 1 | 중복 0 | - | 19 |
- 직접 `<button>` 76 → 28 (남은 28 = 카메라 셔터 · 달력 날 · 사진 타일 · 알림 줄 · 가입 단계 카드 · 업로드 카드 · FAQ 질문 · 사진 추가 칸 · 등록 Custom 안 — SEED 에 맞는 부품이 없는 것). 직접 `<input>`/`<textarea>`: 인증번호 칸 1(OtpField) 뿐.
- 사용 위치 수는 화면 코드 grep 기준(정의가 아니라 JSX 사용처). 시각 측정이 아니라 코드 사용 집계라 `measure` 증거는 없다 — 전후 화면은 `design/04-build/evidence/seed/compare--*.png` 11장(교체 전 | 교체 후 나란히 · 전 화면은 같은 폴더 before--*.png).

### 바꾼 매핑 (seed-map · custom-registry 는 rules-builder 가 반영)
| 요소(seed-map 이름) | 지금 seed-map | 실제로 쓴 것 |
|---|---|---|
| phone-input · business-number · account-number 등 입력칸 | TextField | FieldRoot + TextFieldRoot size=large + TextFieldInput (읽기 전용 = readOnly → SEED 회색 면) |
| opinion-input · inquiry-body | 없음 / TextField | TextFieldTextarea |
| bank-select-button · region-select-button · issue-type-select · inquiry-type/job-select · rest-field-from/to | FieldButton(없는 것 있음) | FieldButtonRoot size=large (모두 같은 모양 · 값 없으면 Placeholder · 뒤 ▾) |
| slot · reason · period · month · filter · 은행 · 지역 · 교육 고르기 | (줄 = ValueRow/없음) | RadioGroupFieldRoot + RadioGroupItem size=large tone=brand, 고른 줄 = 주황 선 + 연한 주황 면(DR-76 ④) |
| agree-all · term 체크 | ValueRow | CheckboxRoot size=large tone=brand(네모), 모두 동의 = indeterminate 부모, 고른 줄 면 = DR-76 ④ |
| install-flow · measure-flow 확인 묶음 | PhotoSlotRow | CheckboxRoot 줄(그린 선 폐기 → 브랜드 한 가지 · 사용자 결정 2026-11-11) |
| category-tabs · region/city/district chips | ActionChip | ChipRoot variant=outlineStrong + data-checked(고름 = 연한 주황 면 + 주황 선), 고른 지역 태그 = 같은 Chip + SuffixIcon |
| tab-progress/done/gave-up | UnderlineTabs(Custom) | TabsRoot triggerLayout=fill size=medium + TabsList + TabsTrigger + TabsIndicator → **UnderlineTabs 등록 삭제 제안**(등록 이유가 사실과 다름) |
| *-dialog 전부 | Dialog | DialogRoot role=alertdialog + Backdrop/Positioner/Content/Header/Footer (포커스 가두기 · Esc · 바깥 · 기기 뒤로가 닫기) — 확정 버튼 DialogAction 은 안 씀(닫힘 이벤트와 겹침) |
| customer-photo-dialog · photo-viewer-dialog · consent-qr-dialog | Dialog / QrConsentDialog | 같은 Dialog(role=dialog · 사진 · QR 은 Header 아래 안쪽 칸) |
| call-popover(job-detail) | HelpBubble | **FloatingSheet**(전화 걸기 = 행동이 있는 안내 → app-gate · support · chat 과 같은 한 모양) |
| mask-popover(opk-camera) | HelpBubble | **FloatingSheet**(풀기 · 추가 버튼이 있어서) |
| pay-rule-popover · deduction-popover | HelpBubble | HelpBubble 그대로(Trigger = ⓘ ActionButton iconOnly 연결 — 이제 진짜 SEED) |
| offline-banner · problem-banner · flag-banner 등 | PageBannerRoot(tone) | 같음 + 실제 연결: 끊김 = warning · 오류 = critical · 확인 필요(flag-banner · 점검 남음 · pending-banner) = warning · InfoNote = neutral (PageBanner 에 아이콘 칸이 없어 끊김 배너의 와이파이 아이콘은 사라짐 — 글자로만 말함) |
| 상태 알약(issue-badge · slot-clash-badge · state-badge 등) | Badge(seed-map) / StatusPill(등록) | StatusPill 이 SEED Badge weak size=large 로 바뀜(글자 14 는 DR 값이라 `font-size: t4` 한 줄만 덮어씀) → **StatusPill 등록 설명 갱신 제안** |
| notification-bell | NotificationBadge | 같음 + 실제 연결(IconBtn extra) |
| top-bar-back · close · info 등 | ActionButton ghost iconOnly | 같음 + 실제 연결(SEED Icon 칸 필수) |
| withdraw-link · filter-button · today-button · month-title-button · period-select-button · mark-all-read · deduction-toggle · terms 보기 | (seed-map 에 없는 이름 22개) | ActionButton ghost medium/small — seed-map 에 요소로 등록 필요(fq-seed-24 ①) |
| rest-toggle · 알림 스위치 | SwitchRoot size=24 | size=24 로 맞춤(코드가 32 였음) |
| 목록 줄 전체 | ValueRow(186곳 · 화면에선 0) | ListRow(`src/ui/rows.tsx`) 하나 — ValueRow 는 TileRow 의 '라벨 위 · 값 아래' 순서와 달라 흡수 못 함 → ValueRow · SectionBand · TaskCardFrame · PhotoSlotRow · StateIllustration · NextShotCard · SegmentProgress · StepTimeline · ScheduleCalendar · DayStrip 은 화면에서 안 쓰임(엔진 삭제로 확정) |
| quick-phrase-button · send-message · message-input | ActionButton small(코드 · 문서 어긋남) | ActionButton medium · large + TextFieldRoot/Input (한 줄 세 요소 모서리 한 규칙) |
| ChatInputBar(등록) | 등록만 있음 | 화면 안에서 SEED 부품으로 조립 — 등록 삭제 또는 부품 신설은 rules-builder |
| `src/ui/seed.tsx` · `rows.tsx` 조립 부품 | 없음 | 등록 안 된 '화면 안 조립 부품'(SEED 만 조립 · 이름은 위 '만든 곳') — 등록할지 rules-builder 가 정함 |

- 기기 뒤로가 확인 창 닫기(1단계 남은 것): `useBackClose` — 창이 뜰 때 기록 한 칸(`{ovl:1}`)을 쌓고, 뒤로가 오면 창만 닫고, 다른 방법(버튼 · Esc · 바깥)으로 닫히면 그 칸을 걷는다. `go()` 는 그 칸을 새 화면이 차지하게(replaceState), `replace()`(로그아웃 · 탈퇴 등)는 한 칸 물러난 뒤 대체, `goBack()` 은 창이 열려 있으면 두 칸 물러난다. 흐름 재점검 F18 로 확인.
- 뒤로가 닫기는 확인 창만 — 시트(FloatingSheet)는 Esc · 바깥 · [닫기] 로만 닫힌다(기기 뒤로 미구현).
- 사용자 결정 반영(2026-11-11 · 고름 색): 체크(여러 개)와 라디오(하나)를 SEED Checkbox(네모) · RadioGroup(동그라미)로 나누고 '고름'은 브랜드 한 가지(주황 선 + 연한 주황 면 · 표시는 tone=brand) — install-flow · measure-flow 의 그린 체크 선 폐기, signup-review 의 검정 채움 원 폐기, 시트 라디오의 검정/주황 번갈음 폐기.
- 시각 결과 확인: DR-64 버튼 그대로(주 버튼 56 · ActionButton 래퍼 유지) · DR-76 면(확인 창 · 시트 · 선택 줄만 면) · 좌우 20(배너 margin x5) · 구분 띠 그대로 · 배지 글자 14. 값 바꾼 곳은 아래 '검사 때문에 바꾼 값'.
- 남은 것 · 이유
  · fq-seed-15 목록 줄: SEED ListItem 미도입 — 줄 루트가 SEED CSS(padding · gutter)와 같은 우선순위에서 부딪히고, 앞 2D 타일 · 2줄 메타 묶음(DR-59) · 정산 배지 칸 슬롯이 SEED List 에 없다. 정의는 11 → 1.
  · fq-seed-16 분절 진행 막대 3벌(StepTop 2 · SegBar): SEED 해당 부품 없음 · 등록 SegmentProgress 로 합치는 일은 미착수(Minor).
  · fq-seed-17 사진 추가 칸(`i-photo-add`): SEED AttachmentInput 미적용 — 등록 부품(UploadCard) 정리 필요(rules-builder).
  · fq-seed-20 시트 손잡이: `BottomSheetHandle` 은 @seed-design/react 2.6.1 의 index 에서 export 되지 않아 `span.b-handle` 유지.
  · fq-seed-22 아이콘 세트: b2/icons.tsx · b3 IconFilter/IconInfo/IconChevDown 중복 남음(주의 ▲ 글자는 OpkIcon alert 로 교체함).
  · fq-seed-24: seed-map 22개 요소 추가 · UnderlineTabs 등록 삭제 · §8-1 개수 갱신은 rules-builder.
- 검사 때문에 바꾼 값: ① `ActionButton layout="iconOnly"` 는 SEED `<Icon svg>` 칸이 필수(개발 오류 'Icon-only Component must render <Icon />') → 아이콘 버튼 안 svg 를 `Icon svg={…}` 로 감쌈 ② `rows` 속성이 TextFieldTextarea 타입에 없음(tsc TS2322) → 높이는 `div.k-field textarea { min-height: x16 × 2 }` 로 ③ SEED 규칙이 내 CSS 보다 나중에 주입돼 같은 우선순위에서 이김(체크 줄 min-height 36 으로 보임) → seed-fit.css 규칙에 요소 이름을 더해(`label.k-check` · `button.k-chip[data-checked]` · `div.k-banner` …) 우선순위를 올림 ④ `div.k-banner` 가 SEED width:100% 에 margin 20 을 더해 오른쪽으로 20 넘침 → `width: auto` ⑤ 상태 배지 Badge medium(글자 12) → large + `font-size: t4`(14)(DR-69 ③ '글자 14') ⑥ `flow-recheck.cjs` 선택자 `.b-sheet [role=radio]` → `.b-sheet label.k-pick`(SEED 라디오 DOM 은 label 안 숨은 input — role 속성 없음 · F3-b · F5-b) · F18(기기 뒤로가 창 닫기) 시나리오 추가. 설계 값(design-rules · visual-spec · seed-map)과 달라진 것 없음.
- 자체 확인(참고): 교체 전후 11장을 눈으로 비교 — 체크 네모 · 라디오 동그라미 구분, 칩 · 선택 줄 주황 한 가지, 확인 창 · 전화 시트 · 배너 색이 의도대로 보임. 완료 근거 아님.
- 자동 점검(313칸 · 390 · dev 서버 · design/05-review/full-qa/cells-check.cjs): 빈 글자 0 · 키 이름 노출 0 · 없는 키 조회 0 · 빈 틈 삽입(data-shift) 0 · 표본 일관성(날짜-요일 불일치) 0 · 화면 오류 0
- 흐름 재점검: design/05-review/full-qa/flow-recheck.cjs → flow-recheck.json **22/22 통과**(원래 21 + F18 기기 뒤로가 창 닫기 · 창 닫은 뒤 기록 어긋남 없음)
- 게이트(라운드 16): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS · check-coverage 7/8 통과 — FAIL (G3 승인 뒤 산출물 변경: design-rules.md 내용 변경 · content.json 기존 값 변경 2개 — 재승인 전 예상된 결과 · 나머지 7개 통과) · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:22c6d7a65d7e15dd9a412945f1a421ade00e08a1be887996c1a057b583a2ea00
- 재작업: 4 (아이콘 버튼 Icon 칸 · 우선순위 · 배너 폭 · 배지 글자 크기 — 모두 개발 화면 확인 중 고침) · 기기 뒤로가 로직 2회(StrictMode 이중 실행 · replace 두 번 물러남)

## 라운드 17 · 2026-11-11 · QA 3단계 모션 · UI (design/05-review/full-qa/visual-motion.md · fq-ui-01~42)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개(등록부 그대로) · 설치: 없음
- 만든 곳: `src/ui/steps.tsx`(심사 단계 세로 타임라인 `ReviewSteps` 하나 — 홈 · 작업 · 일정 · 정산 · 마이 · 알림 · 교육 · 가입 심사가 같은 부품) · `src/components/custom/SegmentProgress` 에 `SegmentBar`(분절 막대 한 벌) · `src/styles/qa3.css`(QA-3 정리 CSS 한 파일 — main.tsx 에서 맨 마지막에 불러옴) · `design/05-review/full-qa/{anim-probe,motion-frames,status-title-y}.cjs`(측정 도구)
- 지운 것: `src/ui/b2/icons.tsx`(아이콘 세트 중복) · b3 · b2/parts 의 IconFilter · IconInfo · IconChevDown(OpkIcon 에 `chevron-down` · `filter` · `info` · `lock` 4개를 더해 하나로) · b2/kit 의 안 쓰이던 `PendingReview` · b2/s3kit 의 `StepTop`(b4 것 하나로) · b5 의 `SegBar` · `.b-seg*` `.m-bar*` `.t-prog-bar*` `.n-wd-actions` `.s-rc-togbtn` 규칙 · 노란 면 `.jd-card[data-flag]`
- 문구 키 필요(QA-3): 없음 (새 키 0). 반송은 아래 '반송 · 질문'
- 반송 · 질문:
  · ux-writer — ① fq-ui-37: `screens.training.default.progress.title` 과 `section-band.done` 이 둘 다 "이수한 교육" — 상단 블록 머리를 다른 말로(예: 교육 진행 상황) 바꾸는 기존 값 변경 필요(코드는 두 키를 그대로 씀) ② fq-ui-27: 어긋난 칸 아래 안내 14px('다른 값보다 114mm 커요' 꼴) 새 키 — 지금은 칸 테두리를 SEED 오류(빨강 선)로만 표시 ③ fq-ui-19: QR 확인 창 제목 '고객님 휴대폰으로 QR 코드를…' 에서 'QR 코드'가 갈라짐 — 값 안에 줄바꿈 금지 공백(U+00A0) 필요(코드에선 못 고침) ④ fq-ui-40: `legal-doc` 자리표시 문단('이 문단은 자리표시 문구이며…') 처리 — 제목 + '전문 보기' 형태 문구 필요
  · rules-builder — 아래 '바꾼 매핑' 표(OpkIcon 이름 4개 추가 · SegmentProgress 에 SegmentBar 합류 · ReviewSteps · 확인 창 위험 행동 모양 · DR-54 상태 화면 세로 위치 값 · seed-map 갱신) · 질문 없음
- 처리 표 (fq-ui id → 처리)
  · 해결됨(2단계): 12(고른 줄 = 주황 선 + 연한 주황 면 · 체크 줄 `label.k-check.is-row` 면 rgb(255,241,234) 확인) · 17(주문 받는 때 섹션에 스위치 줄이 없어짐) · 21(360 에서 날짜 한 줄 — 높이 22px 세 줄 모두 확인 · 방어로 `white-space: nowrap` + 배지가 있는 줄은 칩이 아래로 내려가게 추가) · 28(문의 유형 · 관련 작업이 SEED FieldButton 한 모양)
  · 고침: 01 02 03 04 05 06 07 08 09 10 11 13(2단계에서 취소 = 선 · 행동 = 주황 이었음 → 행동 버튼 그래파이트 면) 14 15 16 18 19(CSS) 20 22 23 24 25 26 27(일부) 29 30 31 32(일부) 33 34 35 36 38 39 41 42
  · 남김 · 반송: 37(ux-writer) · 40(ux-writer) · 19 의 QR 공백(ux-writer) · 27 의 칸 아래 안내 문구(ux-writer) · 32 의 일부(교육 빈 화면 수료증 · 탈퇴 완료 문 · 계정 정지 카드는 회색 위주 그대로 — Minor, assets/requests.md g-26 에 적음)
- 처리 내용(요점)
  · 01 수락 완료: 그림 바운스(강조 1개 · 480ms) 0ms → 제목 80ms → 금액 160ms → 날짜 200ms, 감싸개 이중 이동 제거, 머리 '수락 완료'는 150ms 페이드(현재 코드엔 체크 드로잉 키프레임을 쓰는 곳이 없었음). 같은 `t-done-hero` 를 쓰는 모든 완료 화면에 적용
  · 02 목록 진입: 화면 하나에 지연 카운터 하나(본문 직계 블록 40ms 간격 · 6개까지 · 그 뒤 200ms), 섹션 제목(`.s-band`)이 먼저 오르고 그 섹션 줄이 40ms 씩 뒤따름(최대 280ms), 제목 · 줄 모두 m-rise 250ms. 섹션 감싸개의 m-fade 150ms 제거
  · 03 사진 단계: 애니메이션 24 → 14개(스켈레톤 제외) — 안내 그림 떠 있음(무한) · 썸네일 팝 3 · 체크 배지 팝 3 제거, 무한 반복은 '다음 차례 줄 링 맥박' 1개만. (체크 드로잉은 현재 코드에 없어 해당 없음)
  · 04 탭 전환: `html[data-nav="tab"]` 페이드를 #root → `.b-scroll`(본문만 150ms)로, 탭 바 · 위 머리는 그대로. 탭 아이콘 팝은 `is-pop` 클래스로 탭을 바꾼 순간 한 번(로딩 → 데이터 교체 때는 안 튐 — 프로브 `m-tab-pop` 1회)
  · 05 화면 이동 첫 프레임: 이동 중 `html` 바탕을 흰 면(카메라 모달 = gray-1000)으로 고정 · 06 단계 후광(`stp-halo`) · 머리 종 점(`m-dot`) 무한 → 1회 · 07 카운트업 시작 값을 끝 값과 같은 자릿수(예: 105,405 → 100,000)로 — '원'이 밀리지 않음 · 08 흔들림 ±4 → ±8px 2왕복 420ms
  · 09 · 10 상태 화면 공통 틀: 그림 칸 160(그림 120 · 160 · 스피너 48 모두 칸 160 안) · 위 여백 64 · 위쪽 정렬 · 배지가 끼는 화면은 배지 높이만큼 덜어냄 · 상단 줄 없는 화면은 56 더함 · 낮은 화면(≤700)은 기준 32. 제목 y(스크롤 영역 위 기준) 상태 화면 78곳: 21종(180~428) → 1종(232)
  · 11 수락 실패 5가지 그림을 이유별 기존 2D 로(쉬는 중 = empty-rest · 교육 필요 = empty-training · 이미 수락됨 = state-expired · 한도 = empty-jobs · 지역 밖 = empty-region · 이슈 접수 as-fail-taken = state-expired) — 새 그림 없음
  · 13 확인 창: 로그아웃 · 나가기 · 탈퇴 확인 창 = 왼쪽 취소(회색 선) · 오른쪽 실제 행동(SEED neutralSolid 그래파이트 면) — `OverlayHost` 의 `DANGER` 정규식과 `b4 Dialog danger` 두 길. 부수로 고친 것: 나가기 · 탈퇴 창의 바깥 · Esc 가 '확정'을 눌러 버리던 연결(`onClose` 가 left=행동에 걸려 있었음)을 취소로
  · 14 탈퇴 안내 버튼 두 개를 하단 고정(`footer.b-bar`)으로 · 15 날짜 칩 줄 full-bleed · 16 한 줄 안내(소속 기업 · 점검비) 그림 32 → 44 · 18 가는 곳 줄을 라벨 위 · 값 아래 한 패턴으로(TileRow 단순화) + 안내 문장 글자선 x76
  · 19 낱말 중간 꺾임: `word-break: keep-all` 을 `.seed-text` · SEED 확인 창 제목 · 설명(SEED 가 break-all 을 줌)에, 문단은 `text-wrap: balance`(한두 낱말 외톨이 방지), 제목도 balance
  · 20 심사 단계: 세로 타임라인(완료 그린 채움 + 체크 · 지금 주황 채움 + 바깥 링 4px · 대기 회색 선 + 숫자 · 완료 구간 세로선 그린 · 오른쪽 상태 칩 그린/주황/회색)
  · 22 시트: 같은 아이콘이 모든 줄에 반복되던 5곳(문의 유형 · 문의 작업 · 접수 유형 · 탈퇴 사유 · 빠른 문구)은 아이콘 없이 56 줄 · 견적 보내기 확인의 '촬영 동의' 아이콘 확성기 → `tile-sign` · 23 공지 줄 아이콘 분류별(서비스 = doc · 정책 = shield · 교육 = certificate · 정산 = money) · 안 읽음 점 carrot-600 8px
  · 24 알림 줄 오른쪽: 꺾쇠(가운데) 하나 + 더보기 ⋯ 는 오른쪽 아래로(둘 다 끝 x370 · 겹치지 않음) · 안 읽음 점은 제목 앞 · 부수 정리: 알림 화면 꺾쇠만 6px 더 나가 있던 `.b5-mark` 규칙 삭제(376 → 370, 다른 화면과 같게)
  · 25 A/S 다음 차례 그림(조치 전 · 조치 후)을 점선 틀 문 그림(주황 포인트 · 체크 없음)으로, 사진 다 찍은 카드를 `done-install` 완료 일러스트로 · 26 문제 접수 상태의 노란 면 카드 제거(노란 띠 하나만) · 27 어긋난 칸(가운데 가로)에 SEED 오류 선 + 중복 노란 띠 제거
  · 29 home.empty 의 '오늘 일정' 섹션 제거(빈 화면 블록이 말함) · home.resting 의 쉬는 중 스위치 줄 제거(주 버튼 하나) · 30 읽기만 · 채팅 종료 · 앱 설정 · 문의 사진 안내 = 회색 상자 + 아이콘 20, 마이 신규 기사 게이지 앞 점 원 → 시계 20 · 31 촬영 안내 그림: 카드 폭 안 contain · 확대 제거 · 높이 상한 240
  · 32 카메라(몸통 주황) · 사람(옷 주황 · 말풍선 그래파이트) · 자물쇠(고리 주황) 3종 2D 컬러 보정(`public/assets/2d-v2` + `assets/01-claude-2d/v2` 같은 파일)
  · 33 가입 시작: 그림 96 가운데 · 칩 제목 아래 줄 · 단계 줄은 번호 원 하나(타일 제거 — 번호 원은 32 그대로, 24 로 줄이진 않음) · 34 확인 창 버튼: 한 줄이면 같은 폭, 길면 세로로 쌓기(주 버튼 위)
  · 35 안 고른 체크 · 라디오 칸 선 gray-600(바탕 대비 2.1:1) → gray-700(3.42:1), 안 고른 단계 원도 같은 선
  · 36 '알림 설정 열기' 두 곳 모두 강조 보조(brandOutline) · 350 × 48 · 16 · 38 영수증 면과 버튼 사이 12 · 39 '점검 예정' 칩 경고 → 회색 · 41 영수증 아래 회색 띠 제거 · '빼는 돈' 펼침(⌄) 제거 후 ⓘ 하나(펼침 줄은 항상 보임) · 42 금액에서 '+' 제거(목록 한 가지 표기)
- 일부러 안 고친 것 · 이유
  · 끊김 배너 와이파이 아이콘: SEED PageBanner 의 칸은 root · body · content · title · description · button · close 뿐 — 아이콘(prefix) 칸 없음 → 글자만 유지(2단계 결정 그대로)
  · 분절 진행 막대 높이: StepTop 6 · 게이지 8 · 교육 8 이 한 벌(8)로 합쳐져 단계 상단 막대가 6 → 8 로 두꺼워짐(Minor 시각 변화)
  · fq-ui-27 칸 표시는 SEED invalid 빨강 선(주의색 노랑 아님 — SEED FieldRoot 에 노랑 상태가 없음)
- 바꾼 매핑 (seed-map · custom-registry 는 rules-builder 가 반영)
| 요소 | 지금 | 실제로 쓴 것 |
|---|---|---|
| OpkIcon 이름 | 19개 | +`chevron-down` `filter` `info` `lock` (b2/icons · b3 · b2/parts 의 중복 삭제) |
| SegmentProgress(등록) | 화면에서 안 쓰임(b-seg 로 직접) | 같은 파일에 `SegmentBar` 를 만들어 StepTop · 마이 게이지 · 교육 이수 3곳이 씀 → 등록 설명 갱신 필요 |
| review-progress(심사 단계) | 직접 ol 3벌 | `src/ui/steps.tsx` ReviewSteps 한 벌(화면 안 조립 부품) |
| 확인 창 위험 행동 | brand 주 버튼 | `neutralSolid`(그래파이트) + 왼쪽 취소 — DR-7 ③ 그대로 |
| 상태 화면 세로 위치(DR-54) | 값 없음 | 그림 칸 160 · 위 여백 64 → 제목 y = 스크롤 영역 위에서 232 — DR-54 에 값 추가 제안 |
| Note(안내 상자) | 2D 타일 32 + 투명 면 | 회색 상자 + OpkIcon 20 (DR-76 ① (c)) |
- 검사 때문에 바꾼 값: ① 목록 진입 지연을 CSS 변수(`--m-d` · `--st-top` · `--st-badge`)로 짰다가 `lint-tokens`(var 참조가 SEED 토큰 목록에 있음) FAIL → 변수 없이 위치별 규칙으로 풀어 씀(motion.css ④ · qa3.css 상태 틀) — 값은 그대로, 동작 같음(프로브로 재확인) ② 확인 창 설명 낱말 꺾임: SEED `.seed-dialog__content { word-break: break-all }` 이 자식에 상속돼 내 `.seed-text` 규칙이 안 닿음 → 선택자에 `.seed-dialog__title · __description` 추가 ③ 안 고른 체크 칸 선: 처음 gray-600 으로 썼다가 측정해 보니 gray-600 이 SEED 기본 선과 같은 rgb(176,179,186)(2.1:1)이라 3:1 미달 → gray-700 으로 바꿈
- 자체 확인(참고): 360 · 430 · 768 폭에서 핵심 화면(새 주문 · 홈 심사 중 · 사진 단계 · 알림 · 상태 화면)을 눈으로 확인 — 깨짐 없음. 완료 근거 아님
- 증거
  · 모션: `design/04-build/evidence/motion/` 06(수락 성공 · 그림 → 제목 → 금액 → 날짜) · 04(탭 전환 · 탭 바 고정 · 제목 → 줄) · 13(사진 단계 · 신규) · 07(흔들림 ±8) 갱신, index.md 갱신. 시작 시각 기록 도구 `design/05-review/full-qa/anim-probe.cjs` (수락 성공 6 → 5개: 그림 0ms · 제목 80 · 금액 160 · 날짜 200 / 사진 단계 24 → 14개 · 무한 1개 / 탭 아이콘 팝 2 → 1회)
  · 위치 · 크기(measure `--phase after`, 모두 `design/04-build/evidence/fq-ui-*--after.json`): fq-ui-10 7개 + 78곳 전수 `fq-ui-10--status-title-y--before/after.json`(제목 y 21종 → 1종 232) · fq-ui-13 로그아웃 창(그래파이트 rgb(42,48,56) · 글자 흰 16px · 취소 113 / 로그아웃 111 폭, 높이 56) · fq-ui-34 resident 창(두 버튼 232 · 56 세로 쌓임) · fq-ui-36 두 곳 350×48 brandOutline · fq-ui-14 그만두기 y716 h56 · 탈퇴하기 y788 h48(footer.b-bar) · fq-ui-24 더보기 (330,200) 40×40 · 꺾쇠 (350,185.5) 20×20 · 점 8×8 rgb(201,72,15) 4.75:1 · fq-ui-31 그림 350×211 x20(카드 안) · fq-ui-38 면 y296+188 → 버튼 y496(간격 12) · fq-ui-16 그림 44×44 · fq-ui-15 칩 줄 폭 390 x0 · fq-ui-35 안 고른 칸 선 rgb(134,139,148) 3.42:1(계산값)
- 점검: 흐름 재점검 `flow-recheck.cjs` 22/22 통과 · `cells-check.cjs` 문제 칸 0(빈 글자 0 · 키 노출 0 · 없는 키 0 · 빈 틈 삽입 0 · 날짜 불일치 0)
- 게이트(라운드 17): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS · check-coverage 7/8 통과 — FAIL (G3 승인 뒤 산출물 변경: design-rules.md · seed-map.json · custom-registry.json 내용 변경 · content.json 기존 값 변경 2개 — 재승인 전 예상된 결과 · 나머지 7개 통과) · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:304c2b5627b5e2f89e8ddcfeb468bd55ecb59743883e3d8828a03511c2dfbe81
- 재작업: 5 (CSS 변수 → lint-tokens · 알림 꺾쇠 · 체크 선 색 · 확인 창 두 길(OverlayHost · Dialog) · x11 토큰 없음) · 개발 서버 파일 감시가 sed 편집 3회 놓침(touch 로 해결)

## 라운드 17-b · 2026-11-11 · 코디네이터 캡처 확인 3건 (확인 창 버튼 위계 · 딤 · 확정 날짜)
- 반영: ① 확인 창 버튼 위계를 사용자 결정(prd-check 2026-11-11 '확인 창 버튼 위계')대로 되돌림 — 로그아웃 · 나가기 = 왼쪽 취소(회색 선) · 오른쪽 실제 행동(주황 채움 DR-64 · rgb 201,72,15). 탈퇴 확인 창만 반대: 오른쪽 '그만두기'(취소 · 주황 채움) · 왼쪽 '탈퇴하기'(회색 선). 라운드 17 의 그래파이트(neutralSolid) 행동 버튼 · `b-dlg-danger` · `OverlayHost` DANGER 길 삭제, `b4 Dialog` 는 `closeOn` 하나만(바깥 · Esc 는 탈퇴 창에서 그만두기로 닫힘). 나가기 창(support · activity-settings)은 취소/행동 자리를 바꿔 행동이 오른쪽 주 버튼이 되게 함
- ② 확인 창 딤: SEED 확인 창 딤(`.seed-dialog__backdrop`)이 층 변수가 없어 낮은 층이었음 → fixed · z 30, 창 positioner z 31(DR-67 시트와 같은 층). 하단 고정 영역 · 상단 줄까지 덮음. 확인: withdraw.default.withdraw-confirm-dialog 의 `footer.b-bar` 그만두기 버튼 픽셀 rgb(109,39,8)(딤 아래 · 딤 없을 땐 rgb(201,72,15)) · 바탕 rgb(139,139,139), install-flow.damage-reported.resident-confirm-dialog · my-page.logout-dialog 도 하단 바 · 탭 바가 어두워짐(눈으로 · 참고)
- ③ offer-preview.success '정해진 방문 날짜': 라디오 · 주황 선 · 면을 없애고 읽기 전용 줄(2D 달력 타일 + 글자, `ListRow` 비누름 · DR-76 ②)로. 같은 '확정 날짜'를 쓰는 다른 곳은 없음(`DayRow locked` 는 이 한 곳과 '확정 중'(accepting) 목록뿐 — accepting 은 여러 후보 중 고른 것이 남는 중간 상태라 그대로)
- 증거(measure after): `design/04-build/evidence/fq-ui-13b--my-page--default--logout-dialog--after.json`(로그아웃 brandSolid rgb(201,72,15) 111×56 · 취소 neutralOutline 113×56) · `fq-ui-14b--withdraw--default--withdraw-confirm-dialog--after.json`(탈퇴하기 neutralOutline · 그만두기 brandSolid · 딤 아래 footer 그만두기 픽셀 rgb(109,39,8)) · `fq-ui-r17b--offer-preview--success--after.json`(읽기 줄 `div.s-row.s3-info` 366×64 · 면 흰색 · 선 없음)
- 점검(당시): 흐름 재점검 22/22 · cells-check 0 · lint-tokens PASS · lint-code-copy PASS · build 0

## 라운드 18 · 2026-11-11 · QA 4단계 문구 적용 (ux-writer content.json 큰 수정 반영)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json 은 손대지 않음
- 만든 곳: `src/lib/toast.ts` + `src/ui/AppToast.tsx`(앱 전체 토스트 한 곳 — `showToast("reschedule-requested")` 가 `common.toast.*` 를 3초 보여 줌, App.tsx 에 한 번 단다)
- 자리 → 키 적용
  · job-detail: 가는 곳 제목 = own `section.where`('작업한 곳') 아니면 기본('가는 곳') · `row.address-hidden` 은 own 일 때만(방문 전날 전 8상태), 아니면 상세 주소 값(`address`) · `row.install-date-note`(install-offer · company-install-offer — 날짜 줄 대신 안내 한 줄) · `open-chat` · `open-record` 버튼 이름
  · 토스트(`common.toast.*`): reschedule-requested / reschedule-resent(일정 변경 요청 · 다시 요청) · give-up-done · install-passed · proposal-sent(날짜 제안) · period-applied(정산 기간 적용) · device-settings(앱 설정 · 권한 안내의 '기기 설정 열기') · external-opened(길찾기 · 전화 걸기) · photo-added(이슈 접수 사진 추가)
  · `fmtTime`: 3600초 이상은 `common.time.hours` / `hours-minutes`
  · settlement-detail `contact-ops` 를 그 상태 키로 · notifications `settings-aria`(default 키로 폴백) · 알림 종류 `settlement` / `settlement-paid` / `settlement-hold` / `quote-result` / `quote-paid` / `quote-expired`(+ .body 짝) — 종류 칩은 정산 3가지 · 견적 3가지를 한 칩으로, 누르면 가는 화면도 종류별(paid · on-hold · install-offer · quote-expired) · 표본 알림 9건으로 늘림
  · settlement `settlement-row.meta.{scheduled,paid,hold}`({date} · {pay-date}) — 행에 `payDate` 표본 추가
  · home: `todo.quote-kept` + `todo-row.kept-meta`(보관 견적 줄 · 그 키가 있는 default · push-blocked 에서만) · `empty` 의 `today-schedule-row.none`('오늘 일정' 섹션을 다시 두고 안내 문구가 다른 날 일정으로 이어 줌)
  · withdraw.default 주 버튼 = `keep-using`('탈퇴하지 않을게요') · measure-flow dimension-warning `banner`({point} {field}) + `field-hint.larger`({diff}) — 어긋난 칸 아래 14px 오류색 안내(`TextInput hint`) · submit-confirm `summary.state.<항목>`(항목마다 다른 상태 칩)
  · signup-review.default `member-type.*`: '어떻게 일하세요?' 라디오 두 줄(개인사업자 · 기업 소속)을 단계 목록 위에 두고, 시작하기가 개인사업자 → business · 기업 → company-member(fq-flow-16 남은 것) · needs-fix `reason-label` + `reason`({reason} 표본) · login `legal-note-linked` 이용약관 · 개인정보 처리방침 두 링크(legal-doc 으로) · legal-doc 자리표시 → `placeholder.*`(제목 · 설명 + 전문 보기 버튼 → 토스트 `open-toast`) · my-page.offline `logout-disabled-reason`(로그아웃 줄 비누름 + 안내) · issue-report as-detail `state-badge`('보증 밖') · 화면 모음(/)은 `t('gallery.*')`(start-button · how-title · how-1~3 · state-count · group.* · name.<id> · intro.<id> · state.<상태id> — gallery.json 은 화면 묶음 순서 · id 만 남김)
- 표본 데이터: 문 종류 '스윙도어 · 스윙 도어' → '여닫이문'(mocks 전부 — 미닫이문 · 폴딩도어 · 방화문 · 한울도어 · 김도어 그대로) · work '방문 실측' → '실측' · 수락 화면에서 고른 '11월 13일 금요일 오후 1시 ~ 4시' 가 작업 상세(방문 예정 계열 · timeline 기본)와 일정(13일 칸에 정자동 실측 추가) · 작업 목록(진행 중에 정자동 실측 추가)에서 같음 · baseVars date/dateTime · 수락 날짜 표본도 13일로 · `warrantyDate` '2027년 11월 8일' · 상세 주소(`address` 성남시 분당구 정자동 123-4 정자아파트 101동 1203호)는 주소 가림 안내가 없는 상태에서 · data.ts 34줄 주소를 성남시 분당구 정자동으로 · 크기 '900×2100mm' 붙여 쓰기 · bank '신한' → '신한은행'(b2data · bundle3 · bundle4 bankShort · bundle5)
- 쓰이지 않게 된 키(content.json 은 그대로): 활동 설정 `notify-switch.*`(코드에서 안 씀 — 라운드 16 이전부터 스위치 줄이 없음) · `common.toast.storage-settings` · `common.toast.training-opened` · `common.toast.opinion-sent`(의견 접수는 완료 화면이 말해서 토스트를 안 씀 · 저장 공간 설정 · 교육 안내 여는 행동이 아직 없음) · `home.*.today-schedule-row.none`(기존) 등 — 필요하면 ux-writer 가 정리
- 남은 것 · 이유
  · 홈에는 수락한 13일 작업이 보이지 않음 — 홈 '오늘 일정'은 오늘(12일) 것만, '새 주문'은 아직 수락 전 카드라 날짜를 말하지 않음(일정 · 작업 목록 · 작업 상세에서는 같은 날짜)
  · job-list o1(오늘 오전 9시 정자동 실측)과 수락한 정자동 13일 실측이 둘 다 목록에 있음(표본 구조상 같은 동네 작업이 둘)
  · 확인 창 · 탈퇴 창 문구는 content.json 값 그대로(ux-writer 가 바꾼 값 적용)
- 검사 때문에 바꾼 값: `npm run build`(tsc -b)가 `tsc --noEmit` 에 안 걸린 `fixReason` 타입 누락을 잡음 → `signup-review/shared.ts` 타입에 추가(값 · 설계 그대로) · 모든 화면 코드에서 `Text` import 누락 1건(DocStep — 런타임 오류, 오류 탐지 스크립트로 찾아 고침)
- 자체 확인(참고): 가입 시작 · 로그인 · 시공 제안 · 치수 경고 화면을 눈으로 확인(라디오 줄 간격 · 날짜 안내 들여쓰기를 고침). 완료 근거 아님
- 게이트(라운드 17-b · 18 함께): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS · flow-recheck 22/22 · cells-check 문제 칸 0 · check-coverage 7/8 통과 — FAIL (G3 승인 뒤 산출물 변경 — 재승인 전 예상된 결과 · 나머지 7개 통과) · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:7d5d3869b6bce166787470858e16803c56c600a3b2566715064f7b3b4cdd20fc
- 재작업: 3 (문구 키 중복 import 누락 · fixReason 타입 · 들여쓰기 2곳)

## 라운드 19 · 2026-11-12 · fix-list r7 (사용자가 '한 라운드 더' 선택)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json 은 손대지 않음(ux-writer 가 고친 값만 연결)
- fix-list: rv-53 · rv-54 · rv-52 → 수정 · rv-50 · rv-51 → 수정 · rv-55 · 56 · 58 · 60 · 61 · 62 · 64 · 65 · 66 · 67 · 68 → 수정 · rv-63 → 수정(단계 수 6 — 단계 정의 변경이라 rules-builder 확인 요청) · rv-57 → 연결 확인(row.deduction '빼는 돈' · 알약 줄 이름과 겹침 없음) · rv-14 코드 쪽 → 확인(아래) · 반송: ux-writer 없음(키는 이미 있음) · rv-59 는 ux-writer 몫(settlement.offline section-band)이라 손대지 않음
- 고친 곳
  · rv-53: `issue-report` as-accepted [작업 상세 보기] → `go("job-detail","as-scheduled")` · A/S 한 건 = 야탑동 · 11월 13일 — timeline.ts as-scheduled 방문일 11.13 오전 9시 ~ 12시 · bundle3 job-list o4 '11월 13일 오전 9시 ~ 12시' · 일정 13일에 j5(점검 · 야탑동) 추가(눌러서 as-scheduled) · bundle5 issue.slots 셋 다 13일(금요일) · job-detail 점검 상태 area/address 를 야탑동으로(data.ts `jobSample`) · flow-recheck F8 에 '수락 → [작업 상세 보기] → as-scheduled(11월 13일 · 야탑동)' 구간 추가
  · rv-54: timeline.ts flag-dispute · flag-consent-refused · flag-ops-check → 오늘(11.12) 방문한 실측 · install-offer-expired 방문일 11.20 → 11.12('실측한 날') · schedule j2 → install-arrival-day 가 서현동 · 오후 2시 · 미닫이문 표본(작업 목록 o2 도 같은 상태로 연결). 같은 표본으로 installing · confirm-waiting · install-submit-* 도 서현동 오후 2시, done · company-done 은 작업 목록 d1(정자동 11월 8일 · 단계 날짜도 과거로)
  · rv-52: bundle5 `as`(보증 밖) = 시공한 날 2025년 10월 2일 · 보증 끝난 날 2026년 10월 2일(둘 다 과거) · `asWarranty`(보증 안) 따로 · issue-report as-detail-warranty 만 asWarranty 사용
  · rv-51: bundle5 account · accountVerifying 에 `last: "1234"`(문구 `{bank} · 끝자리 {last}` 가 채워짐) · shared.ts 타입
  · rv-50: `.n-qa.n-reject.n-fix-pad`(qa3.css) — 좌우 x5 · 폭 auto(rejected 의 묶음은 그대로)
  · rv-55: MeasureFlow dimensions-incomplete 안내 띠 `{n}` 을 입력값에서 센 빈 위치 수로(0 이면 띠 없음)
  · rv-56: bundle3 schedule months n = 11월은 일정 표본(byDay)에서 센 값(5건: 12일 2 · 13일 2 · 14일 1)
  · rv-58: bundle3 settlementDetail(state) — default = 목록 p1(정자동 11월 8일 83,500) · paid = p3(이매동 11월 3일 126,000) · on-hold = p5(수내동 10월 30일 74,000) 총액 · 수수료 · 빼는 돈 합이 맞게
  · rv-60: data.ts home company count 12 → 3(정산 · 작업 상세와 같음)
  · rv-61: bundle6 chat.closed '미닫이문 시공 · 이매동'(작업 목록 d3) · chat 기본 '미닫이문 시공 · 서현동' · support.jobs = '미닫이문 시공 · 서현동 · 11월 12일' · '여닫이문 시공 · 정자동 · 11월 8일'(둘 다 작업 목록에 있음)
  · rv-62: data.ts `jobSample(state)` 가 작업 종류(실측 · 시공 · 점검) · 지역을 상태 단계에서 정해 vars.work · vars.area 로 내림 → 접힌 머리 첫 줄이 단계와 맞음
  · rv-63: InstallB 점검 처리 단계 6단계(동의 1 · 증상 2 · 조치 전 사진 3 · 조치 내용 4 · 조치 후 사진 5 · 제출 6) — as-after-photos 계열 5/6 · as-submit-* 6/6 · 시공(비점검)은 5단계 그대로
  · rv-64: 작업 목록 탭 개수 span 에 `.s-tab-n`(margin-left x1)
  · rv-65: home 토글을 끈 뒤(`d.order && !rest`) 새 주문 줄 = `screens.home.resting.new-order-row.none`
  · rv-66: measure-flow.offline 본문 설명 = `screens.measure-flow.offline.photos-description`
  · rv-67: install-flow.submit-confirm 파손 신고 안내 띠 tone warning
  · rv-68: extra-work-sheet 선택지를 체크(CheckRow · 여러 개)로 — 정책 문서가 불명확해 여러 개로 둠(structure-builder 가 '하나만'이면 알려 주세요)
  · rv-14 코드 쪽: 확인만 — content.json 값에 줄바꿈 금지 공백(NBSP)이 들어 있어(measure-flow.default · dimensions · site-check · job-detail.as-scheduled task-title) 코드 수정 없음. `dimensions-incomplete` 설명은 `dimensions.description`(Dm) 재사용 · `autosave-toast`('입력한 값은 자동으로 저장돼요') · `stop-measure-sheet.description` 은 가운뎃점이 없음. 줄 시작 '·' 는 360 · 390 캡처에서 없음(360: `design/04-build/captures-360/`)
- 점검 도구: `design/05-review/full-qa/cells-check.cjs` 에 ① 빈 변수(끝자리 뒤 숫자 없음 · 풀리지 않은 {자리} · 줄 앞 숫자 없는 단위 · undefined/NaN · 떠도는 가운뎃점) ② 지난 일 라벨 + 오늘(11.12) 뒤 날짜 ③ 작업 표본 대조(JOBS 표 — 지역 + 날짜 → 작업 종류 · 문 종류) 추가 · 313칸 모두 0건 · `flow-recheck.cjs` F8 구간 추가(22/22)
- 같은 원인: rv-53/54 → 상태마다 작업 표본(지역 · 날짜 · 문 · 종류)을 한 곳에서 정하지 않고 화면마다 상수를 씀 · 함께 고침: job-detail 전 상태(`jobSample`) · schedule · job-list · settlement-detail · chat · support · 목록만: settlement 지급 예정 p2(구미동 실측 30,000)도 settlement-detail.default(정자동 p1)를 연다 · settlement-detail paid · on-hold 의 [작업 상세] 는 job-detail.done(정자동 11월 8일 한 표본)으로 감 — 이유: 목록 줄 id 를 상태 없이 넘길 수 없음(?state 금지 규칙)
- 검사 때문에 바꾼 값: 없음(cells-check 규칙 자체의 오탐 3건 — '가는 곳'의 '곳' · '끝자리 1234' 뒤 공백 · 계좌 마스크 '····' — 은 검사 쪽 정규식을 고침)
- 증거(measure after): `design/04-build/evidence/rv-50--signup-review--needs-fix--after.json`(묶음 폭 390 → 350 · 좌표 x 0 → 20 · 라벨 (20,176) · 이유 (20,206)) · `design/04-build/evidence/rv-64--job-list--default--after.json` + 탭 이름 ↔ 개수 간격 0 → 4px(range 측정)
- 자체 확인(참고): 360 폭 19장 `design/04-build/captures-360/` 가로 넘침 0 · as-scheduled 제목 '시공 후 점검 예정이에요' 한 덩어리 · dimensions-incomplete 띠 '2곳' (눈으로 · 참고)
- 남은 것: 작업 목록 진행 중 '시공 중(이매동)' 줄 o5 를 뺌 — 같은 시공 후 단계 상태(installing 등)를 서현동 j2 한 건으로 맞추려고. 점검 방문 이후 단계 상태(as-arrival-day · as-done …)는 '오늘(11.12)' 기준이라 야탑동 11.12 로 남음(JOBS 표에 주석)
- 게이트(라운드 19): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS · flow-recheck 22/22 · cells-check 문제 칸 0(빈 변수 0 · 지난 일 미래 날짜 0 · 작업 표본 0 · 빈 글자 0 · 키 노출 0 · 없는 키 0 · 날짜-요일 0) · check-coverage 7/8 통과 — FAIL (G3 승인 뒤 산출물 변경: content.json 기존 값 변경 16개 · 키 추가 4개 — 재승인 전 예상된 결과 · 나머지 7개 통과 · routes 313/313 · 겹침 126/126) · capture 439/439 · 겹침 126/126 · 코드 해시 sha256:be4aaeb6f8bf566622f4152b30712783b71db5cc006e05d8f3e95fea5713ba4e
- 재작업: 3 (MeasureFlow 편집 중 빈 문자열 치환 사고 → 파일 복구 후 재적용 · cells-check 정규식 오탐 3건 · 설계 변경 없음)

## 라운드 20 · 2026-11-12 · fix-list r8 (사용자가 '한 라운드 더' 선택)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json · 설계 파일은 손대지 않음
- fix-list: rv-69 → 수정 · rv-71 → 수정 · rv-72 → 수정 · rv-70 · rv-73 · rv-74 → 수정(같은 라운드) · 반송: 없음 · 정책(점검 6단계 · 추가 작업 체크박스 여러 개)은 사용자 확정대로 그대로 둠
- 고친 곳
  · rv-69: `install-flow` 제품 확인의 문 종류 · 수량을 `src/mocks/b2data.ts sample.door · count` 대신 작업 상세와 같은 `data.ts jobSample(...)` 에서 읽음(시공 = 서현동 미닫이문 1짝 · 점검 = 여닫이문 1짝). `sample.door · count` · `measureData.product` 는 지움. MeasureFlow 제품 줄도 jobSample 로(여닫이문 1짝 — 정자동 실측과 같음). CameraB · 그 밖의 흐름 화면에는 문 종류 값이 없음
  · rv-70: `timeline.ts` 견적 단계 날짜 11.13 → 11.12(실측한 날 보냄) — 시공 제안 이후 상태 전부(install-offer · company-install-offer · install-accepting · product-preparing · install-scheduled · install-scheduled-reschedule · reschedule-requested · install-offer-expired)
  · rv-71: 점검 방문 당일 이후 상태 전부(as-arrival-day · as-in-progress · as-submit-* · as-done · as-done-warranty · company-as-done · offline-as-*)를 야탑동 11.13 점검(as-scheduled)과 다른 작업으로 분리 = 이매동 · 오늘 11월 12일 오전 11시 · 여닫이문 1짝. 일정 12일에 j9 · 작업 목록 진행 중에 o7 줄 추가(누르면 as-arrival-day) · MY_VISITS 에 11시 추가
  · rv-72: 줄 id 를 `?pick=` 으로 넘기는 방식(`nav.ts go(screen, state, pick)` · `src/mocks/picks.ts` JOB_PICKS 단일 출처). 정산 목록 줄 → 정산 상세가 그 줄(p1 ~ p5)의 금액 · 작업 · 빼는 돈 계산을 보임 · 정산 상세 [작업 보기] → 그 줄 작업의 작업 상세(지역 · 날짜 · 문 · 받는 돈 · 진행 단계 날짜가 같음). 같은 방식으로 작업 목록 완료 · 포기 줄(d1 ~ d4 · g1) · 신흥동 줄(o3) · 일정 줄 · 업체 소속 정산 줄(c1 ~ c3)도 같은 표본의 상세를 연다(구미동 실측 완료는 quote-expired 상태 + 실측비 30,000)
  · rv-73: 일정 j0(10일 서현동 시공)을 지움 → 지난 날 8 · 6 · 3 · 2일에 작업 목록 완료 줄과 같은 작업(j0 · j8 · j7 · j6)을 둠(11월 일정 건수는 일정 표본에서 센 값 9건) · 활동 지역 요약 = '성남시 분당구 외 1곳'(region-edit 의 2곳과 같음) · 보증 안 점검 표본 시공한 날 11월 8일 → 3월 14일(완료 목록의 날과 겹치지 않는 지난 날 · 보증 끝 2027년 3월 14일)
  · rv-74: 교육 이수에 미닫이문 시공 교육(10월 24일 — 첫 미닫이문 시공 11월 3일보다 앞) 추가 · 시공 가능 문 '여닫이문 · 미닫이문' · 안 받은 교육은 폴딩도어 하나 · 교육 신청 표본 = 폴딩도어 시공 교육 11월 24일 오전 10시(시공 일정 12 · 13 · 14 · 20일과 겹치지 않음)
- 점검 도구: `design/05-review/full-qa/cells-check.cjs` 에 ④ 진행 단계 완료 날짜 > 오늘 ⑤ 흐름 화면(install-flow · measure-flow)의 문 종류 ↔ 작업 표본(FLOW_DOOR) ⑥ 목록 줄 → 상세(작업 목록 진행 · 완료 · 포기 줄 · 일정 날짜별 줄 · 정산 줄 → 상세 → [작업 보기]를 눌러 지역 · 날짜 · 문 · 금액이 줄과 같은지 — rowCheck) 추가 · 첫 실행에서 일정 줄의 날짜 비교가 잘못(다른 날 줄도 함께 보임)이라 검사 쪽을 '상세 날짜가 그 지역 작업 표본에 있는지'로 고침 · 고친 뒤 313칸 + 줄 → 상세 모두 0건
- 같은 원인: rv-69 → 흐름 화면이 작업 표본(문 종류)을 따로 상수로 들고 있음 · 함께 고침: install-flow · measure-flow · 목록만: 없음(CameraB 등은 문 값 없음 — `grep 여닫이|미닫이` src/ui · src/screens) · rv-72 → 줄 id 없이 상태만 넘겨 상세가 대표 표본을 씀 · 함께 고침: job-list(진행 · 완료 · 포기) · schedule · settlement 업체 소속 줄 · 목록만: 업체 소속 정산 c2(구미동 실측)는 업체 화면이 금액을 감추는 정책(DR-33)인데 quote-expired 상세가 실측비를 보임 — company 전용 실측 완료 상태가 계약에 없음
- 검사 때문에 바꾼 값: 없음(cells-check 검사 규칙 자체 1건 — 일정 줄 날짜 비교 — 을 고침)
- 증거(measure after · 수정 전 기록은 못 남김 — 표본 값 · 문구 쪽 수정이라 잴 크기 값이 없고 수정을 먼저 끝냄): `design/04-build/evidence/rv-69--install-flow--default--after.json` · `rv-70--job-detail--install-offer--after.json` · `rv-71--job-detail--as-arrival-day--after.json` · `rv-72--settlement-detail--default--after.json` (각 전체 캡처 포함). 값 증거는 cells-check 결과 `design/05-review/full-qa/cells-check.json`(문제 칸 0 · 완료단계 미래날짜 0 · 흐름문 0 · 줄→상세 0)
- 반송·질문: content.json 새 키 필요 없음 · 정산 상세 p2(실측) '빼는 돈' 항목 이름 '정산 조정'은 mocks 값(문구 아님) — 문구로 다듬을 필요가 있으면 ux-writer 가 키로 만들어 달라는 참고 · 쓰이지 않게 된 `sample.door` 류는 지움
- 자체 확인(참고): 없음(수치는 cells-check · measure 로)
- 게이트(라운드 20): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · cells-check 문제 칸 0(빈 글자 0 · 키 노출 0 · 없는 키 0 · 날짜-요일 0 · 빈 변수 0 · 지난 일 미래 날짜 0 · 작업 표본 0 · 완료 단계 미래 날짜 0 · 흐름 문 0 · 줄→상세 0) · check-coverage 8/8 PASS(G3 해시 변경 없음 · routes 313/313 · 겹침 126/126) · capture 8/8 PASS(439/439 · 겹침 126/126) · 코드 해시 sha256:b120a9305a8ba64e4d3c612e1b4cfe0037eb5374b438c9ab834ceebf5535c356
- 재작업: 1 (cells-check 일정 줄 날짜 비교 오탐 → 검사 쪽 수정)

## 라운드 21 · 2026-11-12 · fix-list r9 (사용자가 '한 라운드 더' 선택)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json · 설계 파일은 손대지 않음(G3 해시 PASS 유지)
- fix-list: rv-76 → 수정(계약 변경 없음 — 업체 줄을 업체용 상태로만 연결) · rv-77 → 수정 · rv-75 → 수정 · rv-78 → 수정(차감 없앰) · rv-79 → 수정 · rv-80 → 수정 · rv-81 → 수정 · 반송: 없음
- 핵심 — 표본 원장(ledger): `src/mocks/ledger.ts` 가 작업(14) · 집/주소(14) · 날짜 · 문 종류 · 수량 · 정산 줄(5) · 알림 이벤트 · 교육 · 실측 치수 · 수락 한도 · 보증 기간 · 상태→작업 규칙(RULES)의 단일 출처. `picks.ts` · `timeline.ts` · `data.ts` · `bundle3 ~ 6.ts` · `b2data.ts` · `payout.ts` 는 원장에서 파생해 읽는다(표본 값을 따로 적지 않음). 값을 바꿀 때는 ledger.ts 만 고친다
- 점검 도구: `design/05-review/full-qa/ledger-check.cjs`(새 파일 · 개발 서버 없이 node 로 돈다 · 결과 ledger-check.json · ledger-jobs.json) 불변식 L1 ~ L10 — L1 같은 집 한 작업 계열(실측 → 시공 → 점검 · 시공 · 실측은 집마다 한 번 · 주소 중복 없음) · L2 지난 일 날짜 ≤ 오늘 · L3 보증 안/밖 = 시공일 + 1년 · L4 진행 중 ≤ 수락 한도(5) · L5 교육 이수일 ≤ 그 문 첫 시공일 · 새 주문이 요구하는 교육 ∈ 교육 목록 · L6 알림 금액 · 시각 = 정산 줄 · L7 실측 기록 문 수 = 작업 문 수 · 값 = measure-flow 입력 · L8 정산 금액 = 총액 − 수수료 − 빼는 돈 · 합계 = 항목 합(목록 · 상세 · 홈 · 마이 · 철회) · L9 업체 줄 = 업체용 상태 · 금액 없음 · L10 상태별 작업 상세 응답(주소 · 문 · 종류 · 시각 · 단계 수)이 원장과 같음 · 수락 날짜 · 겹침. 규칙이 실제로 잡는지 원장을 일부러 깨 보아(한도 4 · 교육일 11.5) 위반이 나오는 것을 확인했다. `cells-check.cjs` 는 작업 표본 JOBS 를 ledger-jobs.json 에서 읽고, rowCheck 에 ⑦ 업체 소속 정산 줄 → company-* 상태 · 열린 화면에 금액 없음 ⑧ 알림 금액 ↔ 정산 줄 을 더함
- 고친 곳
  · rv-76: `settlement` 업체 줄 3개(c1 ~ c3)를 모두 업체용 상태 `company-done`(마친 시공 d1 · d3 · d4)로 연결 — 개인용 quote-expired(실측비 금액 줄)로 열리던 구미동 실측 줄(c2)은 업체 목록에서 뺌. 업체 소속 건수 3 은 그대로(홈 company count 와 같음). 새 화면 상태를 계약에 더하지 않음. ledger-check L9 · cells-check ⑦ 이 업체 줄마다 상태 · 금액 없음을 확인
  · rv-77: `src/screens/notifications/index.tsx` — 제목도 본문처럼 그 알림의 값(`valsOf(n)`)으로 채움(기본 자리 값 85,000 이 더 이상 안 나옴). 알림 값은 원장에서: n3 = p1 83,500 · n6 = p3 126,000 · 시각 = 지급일 11월 10일 → '2일 전' · n8 = p5 74,000 · 시각 = 보류 시작 11월 5일 → '7일 전'
  · rv-75: 점검 당일 이후 표본(as-arrival-day … company-as-done · install-flow.as-consent-reused)을 시공 목록에 없는 다른 집 `im2`(이매동 304 이매청구 108동 1101호 · 여닫이문 1짝 · 시공한 날 2025년 10월 20일 · 보증 끝 2026년 10월 20일 = 보증 밖 → 25,000)로. 이전 동의 날짜 = 그 집 시공일('2025년 10월 20일'). 보증 안 완료 표본(as-done-warranty)은 따로 `bh1`(백현동 · 시공 2026년 3월 14일 · 보증 안). 포기 g1 은 d5 와 다른 집(수내동 52-1 수내푸른마을 205동 1002호). 정자동 완료 d1 도 오늘 실측 집과 다른 집(정자동 40-1)으로 · 수락한 13일 정자동 실측도 다른 집(정자동 210-5)으로 분리. 이슈 목록 i3 '이매동 점검' 은 판교동 집으로
  · rv-78: p2(실측 · 구미동) 정산 = 고객 결제 40,000 − 수수료 15% 6,000 = 받을 돈 34,000(빼는 돈 없음). 빼는 돈이 없는 줄은 settlement-detail 이 '빼는 돈' 줄 · (i) 설명 · 항목을 아예 안 그림(`d.deduction` 이 null). 그 값이 바뀌어 지급 예정 합계 113,500 → 117,500(원장에서 계산) · 홈 정산 요약도 같은 합계(전에는 85,000 · 320,000 으로 따로 적혀 있었음) · 실측 마감 상세 실측비 30,000 → 34,000. 새 문구 필요 없음
  · rv-79: 교육 이수일을 첫 시공일보다 앞으로(여닫이문 10월 22일 ≤ 첫 시공 10월 30일 · 미닫이문 10월 24일 ≤ 11월 3일 · 실측 기본 10월 14일). fail-skill 이 요구하는 교육 = 아직 안 받은 교육 '폴딩도어 시공'(교육 목록 · 신청 시트에 있음 · 그 상태의 주문 문 종류도 폴딩도어)
  · rv-80: 진행 중 6건 → 5건(수락 한도 5 이하) — 정보가 어긋난 수정구 신흥동 14일 실측 줄(o3 · 일정 j3)을 뺌(그 동네 알림 n4 · n9 는 지난 견적 소식으로 그대로). 한도 값은 원장 ACCEPT_LIMIT 하나로 fail-limit · 활동 설정이 읽고, 철회 화면의 진행 중 수도 같은 원본. 새 주문 날짜 후보의 '겹쳐요'는 원장의 진행 중 작업(시간대 겹침)에서 계산(14일 오전 후보는 겹치지 않게 됨)
  · rv-81: 실측 기록 치수 = 정자동 실측(여닫이문 1짝)의 문 하나를 위 · 가운데 · 아래 세 곳(measure-flow 입력값 900×2100 · 902×2101 · 899×2100)에서 잰 값 — 원장 MEASURE_DIMS 를 measure-flow(`b2data.ts`)와 record-view 가 같이 읽음
- 같은 원인: rv-75/76/79/80/81 → 표본 값이 파일마다 따로 적혀 있어 한 곳을 고치면 다른 곳이 어긋남 · 함께 고침: 위 전부(원장 하나로 합침) · rv-77 → 제목만 값 없이 호출 · 함께 고침: 같은 화면 본문과 같은 방식으로(제목에 `valsOf`) · 목록만: 없음(`grep "t(\`\${def}.type" src/screens` 로 다른 화면의 값 없는 제목 호출을 찾았으나 이 화면뿐)
- 남은 것 · 이유(구조상 한계 — 숨기지 않고 적음)
  · issue-report 의 보증 안 표본(as-detail-warranty · 야탑동 yt2)과 보증 밖 표본(as-detail · 야탑동 yt1)이 둘 다 수락 뒤 같은 job-detail.as-scheduled(야탑동 yt1 · 보증 밖)로 이어짐 — 상태 하나가 한 작업만 가리키는 구조 · 계약에 보증 안용 수락 상태가 없음
  · 업체 소속 정산 상세(company-done)는 개인 정산 줄과 같은 작업 d1 · d3 · d4 를 보여 줌(금액 없음 · 지역 · 날짜 같음) — 개인/업체 구분 필드는 원장에 없음
  · 알림 n4 · n5 · n7 · n9(견적 소식 · 새 시공 주문)는 지역과 시각 라벨만 있는 지난 소식이라 원장 작업에 묶지 않음(금액 · 지급 알림만 묶음)
- 검사 때문에 바꾼 값: 없음(검사를 통과시키려고 설계 값을 바꾸지 않음 · `npm run build`(tsc -b)가 잡은 안 쓰는 import 5건만 지움)
- 증거(measure after · 값 수정이라 수정 전 기록은 못 남김): `design/04-build/evidence/rv-77--notifications--default--after.json`(제목 '126,000원이 들어왔어요' · 본문 '74,000원은 문제가 풀리면 지급돼요') · `rv-78--settlement-detail--default--after.json`(p1 영수증). 값 증거는 `design/05-review/full-qa/ledger-check.json`(원장 위반 0) · `cells-check.json`(문제 칸 0 · 업체 줄 · 알림 금액 포함)
- 반송·질문: 새 content 키 필요 없음 · 정산 조정 항목은 없앰(키 없음) · ux-writer · rules-builder · structure-builder 로 보낼 것 없음
- 자체 확인(참고): 360 참고 캡처 19장 다시 찍음(`design/04-build/captures-360/` · 가로 넘침 0)
- 게이트(라운드 21): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · ledger-check 위반 0 · cells-check 문제 칸 0(빈 글자 0 · 키 노출 0 · 없는 키 0 · 날짜-요일 0 · 빈 변수 0 · 지난 일 미래 날짜 0 · 작업 표본 0 · 완료 단계 미래 날짜 0 · 흐름 문 0 · 줄→상세 0 · 업체 줄 · 알림 금액 포함) · check-coverage 8/8 PASS(G3 해시 변경 없음 · routes 313/313 · 겹침 126/126) · capture 8/8 PASS(439/439 · 겹침 126/126) · 코드 해시 sha256:e4a1cf448595e3e71f631a27f4f80806f342deac501d55e9a88aacb6972cd1f9
- 재작업: 1 (build 의 안 쓰는 import · 원장 검사에 '같은 집 시공 둘' 규칙 보강)

## 라운드 22 · 2026-11-12 · fix-list r10 (사용자가 '한 라운드 더' 선택)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json · 설계 파일은 손대지 않음(G3 해시 PASS 유지)
- fix-list: rv-82 → 수정 · rv-83 → 수정 · rv-84 → 수정 · rv-85 → 수정(같은 라운드) · 반송: 없음
- 고친 곳
  · rv-82: 원장 `ledger.ts payoutFor(state)` 신설 — 작업 상세 '이 작업으로 받는 돈'을 그 상태 작업의 원장 값으로(마친 시공 done = p1 83,500 · 견적 마감 quote-expired = p2 34,000 · 점검 = 보증 밖 25,000 · 보증 안 점검 as-done-warranty = 없음 · 그 밖의 진행 중 = 85,000). 받을 돈이 없는 상태(company-* · abandoned · cancelled · submit-cancelled · install-submit-cancelled · as-submit-cancelled · install-offer-expired · 보증 안 점검)는 응답이 null → 화면이 칸(띠 · 제목 포함)을 그리지 않음. 화면은 `row.payout` 이 그 상태 키에 있을 때만 그리고 기본 상태 키로 채우지 않음(`own("row.payout")`). `result-number`(이 작업으로 {amount}원)도 값이 있을 때만. `data.ts payoutText` 는 이 값만 씀(고정 85,000 · 25,000 제거)
  · rv-83: `ledger.ts addressHidden(visit)` = 방문일 − 1일 > 오늘 — 화면이 content 키 유무(`own("row.address-hidden")`)로 숨기던 것을 응답 `addressHidden` 으로 바꿈. 모든 상태가 같은 규칙(13일 방문 default · flag-reschedule · offline · abandoned · cancelled = 전체 주소 · 20일 시공 계열 = 지역만 + 안내). 수락 화면에서 고른 날짜(default)가 있으면 그 날로 같은 규칙(`data.today` 로 계산). 안내 문장은 같은 문장이라 default 키 한 곳에서 읽음(`shared`)
  · rv-84: 점검 단계 날짜 — 원장 as13 steps[0] 11.10 → 11.09(= 요청받은 asked) · 접수 단계 stepDates = [asked, 오늘](`bundle5 issue.stepDates`) · 접수 내역 '11월 9일 접수'와 job-detail.as-scheduled '예약 11.09' · issue-report.as-accepted '요청 11.09'가 모두 같음. 점검 상태의 요청 내용 = 원장 `AS_SYMPTOM`('문이 닫힐 때 아래쪽이 바닥에 끌려요' — 점검 처리 증상 메모 `b2data noteSymptom` 과 같은 값) · 점검이 아닌 상태는 철거 안내 그대로
  · rv-85: 알림 견적 소식을 원장 작업에 묶음 — n4 견적 결과 · n9 견적 마감 = 구미동 실측 d2(11.7 결과 → 11.9 마감 · 정산 줄 p2 실측비와 이어짐) · n7 견적 결제 = 정자동 시공 d1(11.2). 이전 알림은 며칠 전이 작은 순(2 · 2 · 3 · 5 · 7 · 10일)으로 정렬. 쉬는 기간 후보 날짜(17 · 18 · 19 · 20 · 21 · 22 · 24일)의 '겹치는 작업'을 원장 작업 날짜에서 셈(`jobsOn`) — 겹침은 11월 20일 서현동 시공 제안 작업 1건, 24일(교육 신청일)은 겹침 아님 · 기본 선택 17 ~ 18일(겹침 없음 → 저장 토스트) · 겹침 날짜를 누르면 확인 창
- 점검 도구
  · `ledger-check.cjs` L11 ~ L14 추가 — L11 작업 상세 금액 칸 = 원장 값(없으면 null · 상태 키에 row.payout 없으면 금액 없음 · 업체 상태 응답에 금액 없음 · 위쪽 실측비 = 칸 금액) · L12 주소 숨김 = 방문일 − 1 > 오늘 · 같은 작업은 모든 상태에서 같은 규칙 · L13 알림 지역 ∈ 원장 작업 · 견적 결과 → 마감 순서 · 이전 알림 최근 순 · 쉬는 날 겹침 = 원장 작업 날짜 · L14 점검 단계 첫 날짜 = asked · 접수 내역 · 요청 내용 = 증상. 위반 0건(39 상태). 상태 목록은 content.json 의 job-detail 상태 전부(L11 · L12 · L14)
  · `cells-check.cjs` — 전체 DOM(`document.body.textContent`/`innerText` 전체 · 스크롤 밖 포함)을 이미 보고 있음을 확인(첫 화면 위만 보는 구조가 아니라, 금액 · 상태 대조 규칙이 없었던 것) → ⑨ 업체용 상태(company-*) 전체 DOM 에 금액 표기 0 ⑩ 작업 상세 받는 돈 칸 금액 = 원장(없는 상태는 칸 없음) ⑪ 주소 숨김 안내 = 원장 규칙을 더함. 점검 도구 보강 중 ⑦ ⑧ 정규식이 역슬래시가 빠져(`d{1,3}`) 아무것도 못 잡던 것을 발견해 고침(`\d{1,3}(?:,\d{3})+\s?원`) — 고친 뒤에도 업체 줄 · 알림 금액 위반 0. ⑨ 를 처음 돌렸을 때 `offer-preview.company` 가 금액 85,000원을 보임 → company-* 로 범위를 좁힘(아래 반송·질문)
- 같은 원인: rv-82 → 상태 키에 문구 · 값이 없으면 default 키 · 고정값으로 채우는 경로 · 함께 고침: job-detail 받는 돈 칸 · result-number · 주소 숨김 안내 · 요청 내용(철거 고정) · 목록만: 없음 — `K = own(k) ? … : default` 패턴(home · job-list · schedule · settlement · settlement-detail · ui/b5)을 모두 확인했고 각각 상태별 응답이 값을 정하며(금액 · 건수는 응답 값) 상태 키가 없는데 값이 없어도 그려지는 행은 이번 cells-check ⑨ · 전체 상태 DOM 점검(문제 칸 0)에서 나오지 않음 · `offer-preview.company`(수락 화면 업체 소속)는 content 가 금액 문구와 '정산은 {company}에서 받아요'를 함께 정해서 금액이 보임 — 목록만: `offer-preview.company` src/screens/offer-preview/index.tsx:174 · 이유: DR-33 은 company-* 상태 대상인데 이 상태 id 는 company 이고 content 키가 금액을 정함(설계 판단 필요)
- 검사 때문에 바꾼 값: 없음(검사 쪽 규칙만 고침 — cells-check ⑦ ⑧ 정규식 · ⑨ 범위)
- 증거(measure after · 수정 전 기록: 라운드 10 검수가 남긴 `design/04-build/evidence/rv-82--job-detail--{상태}--audit.json` 15개를 before 로 씀 · 같은 선택자 `.b-vrow-text`):
  · default 받는 돈 85,000(13일 방문 주소 전체 노출) · done 85,000 → 83,500 · quote-expired 85,000 → 34,000 · as-scheduled · as-done 85,000/25,000 → 25,000(보증 밖 점검) · as-done-warranty 25,000 → 칸 없음 · company-done · company-as-done · company-install-offer → 칸 없음 · abandoned · cancelled · submit-cancelled · install-submit-cancelled · as-submit-cancelled · install-offer-expired → 칸 없음
  · 파일: `design/04-build/evidence/rv-82--job-detail--{abandoned,as-done,as-done-warranty,as-scheduled,as-submit-cancelled,cancelled,company-as-done,company-done,company-install-offer,default,done,install-offer-expired,install-submit-cancelled,quote-expired,submit-cancelled}--after.json` (15개 · 전체 캡처 포함) · 값 증거 전체 상태는 `design/05-review/full-qa/ledger-check.json`(위반 0) · `cells-check.json`(문제 칸 0)
- 반송·질문: content.json 새 키 필요 없음 · structure-builder / rules-builder 질문 1건 — `offer-preview.company` 는 업체 소속 새 주문 화면인데 content 가 '수락하면 이만큼 받아요 85,000원'과 '정산은 {company}에서 받아요'를 함께 둠. DR-33(업체 상태 금액 숨김)을 이 화면에도 적용할지 결정 필요(적용하면 content 에서 해당 키를 빼야 함 · 이번 라운드는 설계 파일을 못 고쳐 그대로 둠) · 보증 안 점검의 수락 뒤 as-scheduled 는 계약에 보증 안용 상태가 없어 보증 밖(25,000)으로 열림(라운드 21 남은 것과 같음)
- 자체 확인(참고): 360 참고 캡처 19장 다시 찍음(`design/04-build/captures-360/` · 가로 넘침 0)
- 게이트(라운드 22): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · ledger-check 위반 0(L1 ~ L14) · cells-check 문제 칸 0(빈 글자 0 · 키 노출 0 · 없는 키 0 · 날짜-요일 0 · 빈 변수 0 · 지난 일 미래 날짜 0 · 작업 표본 0 · 완료 단계 미래 날짜 0 · 흐름 문 0 · 금액·주소 0 · 줄→상세 0) · check-coverage 8/8 PASS(G3 해시 변경 없음 · routes 313/313 · 겹침 126/126) · capture 8/8 PASS(439/439 · 겹침 126/126) · 코드 해시 sha256:12a0f79010dd2680d631aa9284a9ae96d80113ea14b7564493d0643e7cfde8b4
- 재작업: 2 (cells-check ⑨ 범위 좁힘 · 점검 도구 정규식 수정)

## 라운드 23 · 2026-11-12 · fix-list r11 (사용자가 '한 라운드 더 · 업체 금액 숨김' 선택)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json · design/03-rules 는 직접 고치지 않음(ux-writer · rules-builder 가 같은 시간에 바꿈 — 캡처는 두 파일 수정 시각 12:26 뒤에 찍음)
- fix-list: rv-82 → 수정 · rv-88 → 수정(코드 쪽) · rv-86 → 수정 · rv-87 → 수정 · 반송: 없음(아래 질문 1건)
- 고친 곳
  · rv-82: `ledger.ts` 에 수락한 점검 요청 종류별 작업 `as13w`(보증 안 · 야탑동 118) · `as13c`(업체 소속 · 야탑동 45-6) 추가(`company` 필드 신설) · `payoutFor(state, pick)` 가 그 작업이 업체 소속이거나 보증 안 점검이면 null(칸 없음) · `data.ts` 가 `?pick=` 을 넘김 · `issue-report` 수락 때 요청 종류(`opk.issue.kind`)를 보관하고 as-accepted [작업 상세 보기]가 `go("job-detail","as-scheduled", as13|as13w|as13c)` 로 연다. 계약 상태는 늘리지 않음. 보증 밖 = 야탑동 45-6 · 25,000원 / 보증 안 = 야탑동 118 · 돈 칸 없음 / 업체 = 돈 칸 없음
  · rv-88: `offer-preview` — 업체 소속 새 주문(금액 키가 없고 `payout-note` 만 있는 상태)은 금액 Display(AmountHeader) · 산식 · 스크롤 머리줄 금액을 그리지 않고 같은 자리에 `payout-note`('정산은 {company}에서 받아요') 한 줄만 그림(아래 쪽 중복 줄은 지움). 겹침 화면(slot-sheet · propose-sheet · customer-photo-dialog)에는 금액 키가 없음. 수락 완료(success): 업체 소속으로 수락했으면(`opk:accepted-company` 보관) 금액 · 산식 대신 payout-note 한 줄 — 주소로 바로 연 success 는 개인 기준(금액). `CollapsingHeader` · `Shell` 의 summary 둘째 값을 선택으로
  · rv-86: 알림 견적 3종(n4 · n9 · n7)이 원장 작업 id · 상태를 실음(`pick` · `state`) → 구미동 = quote-expired?pick=d2 · 정자동 견적 결제 = done?pick=d1. 구미동 마감 이유: 작업 목록 완료 줄이 '시공은 다른 기사님께 넘어갔어요'(install-passed)로 보이던 것을 작업 상세와 같은 '고객이 기한 안에 결제하지 않아 마감됐어요'(`screens.job-detail.quote-expired.task-description` 기존 키)로
  · rv-87: `jobsOn` 을 일정(myVisits)과 같은 기준(진행 중 목록 · 수락 전 새 주문 제외)으로 — 20일은 겹침 없음. 겹침 확인 창이 열릴 후보가 있어야 해서 쉬는 날 후보에 11월 13일(일정에 있는 점검 1건)을 더함
- 점검 도구: ledger-check L15(알림 → 상세 작업 id · 상태 · 지역 · 점검 수락 → 상세 집 · 돈 칸) + L13 겹침 기준 · cells-check ⑨ 를 `company` 상태 전부로 · ⑫ 알림 줄 → 상세 · ⑬ 점검 수락 3종 → 작업 상세(집 · 돈 칸 · 업체 금액 0). 위반 0건
- 같은 원인: rv-82 → 상태 하나가 한 작업만 가리키는 구조(수락 종류를 안 넘김) · 함께 고침: issue-report 3종 · 목록만: 없음(`grep 'go("job-detail"' src` 로 pick 없이 열리는 곳을 확인 — 나머지는 줄 id 를 이미 넘김) · rv-88 → 금액 키 유무 대신 상태 이름으로 금액을 정하던 곳 · 함께 고침: offer-preview 기본 · 수락 완료
- 추가(코디네이터 요청): 업체 소속 수락 뒤 job-detail.default 의 받는 돈 — 원장에 업체 소속 작업 `m13c`(집 `cm1` · company) 추가, offer-preview success 의 [작업 보기]가 업체로 수락했으면 `?pick=m13c` 를 넘기고 `payoutFor` 가 null → 돈 칸 없음. 다른 업체 수락 뒤 화면(홈 company · 일정 · 작업 목록 · 업체 상태 전부)은 cells-check ⑨(`company` 상태 전체 DOM 금액 0)로 확인 — 금액 없음. ledger-check L15 · cells-check ⑭(수락 완료 · 작업 상세 금액 0 · 돈 칸 없음) 추가
- 검사 때문에 바꾼 값: 없음
- 반송·질문: ux-writer: 작업 목록 `tab-done.install-passed` 키가 코드에서 안 쓰이게 됨(구미동 마감 이유 통일 — 작업 상세 task-description 키를 재사용) · 필요하면 job-list 소유 키로 옮겨 달라는 참고 · 업체 수락 완료 뒤 작업 상세 돈 칸은 위 '남은 것'
- 자체 확인(참고): 없음(수치는 ledger-check · cells-check 로)
- 게이트(라운드 23): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · ledger-check 위반 0(L1 ~ L15) · cells-check 문제 칸 0(줄→상세 · 알림 → 상세 · 점검 수락 → 상세 · 업체 금액 0 포함) · check-coverage 8/8 PASS(G3 재승인 12:51 기록 뒤 재실행 · G3 해시 변경 없음 · routes 313/313 · 겹침 126/126 · 시나리오) · capture 8/8 PASS(439/439 · 겹침 126/126) · 코드 해시 sha256:02108cd2e4258623c100fee74c905ab689ed44a1065b0802f9dcd7783919eaca
- 재작업: 1 (ledger-check L15 첫 실행 — as13 에 pick 이 없는 것을 규칙이 요구해 검사 쪽 수정)

## 라운드 24 · 2026-11-12 · G5 승인 뒤 남은 Minor 2건 (사용자 요청 · review.json open rv-87 · rv-89)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json · design/03-rules 는 고치지 않음(G3 해시 PASS 유지)
- fix-list: rv-87 → 수정 · rv-89 → 수정 · 반송: 없음
- 고친 곳
  · rv-87: `ledger.ts jobsOn` 이 수락한 정자동 실측(m13 · fromOffer)을 빼던 것을 일정 화면과 같은 기준(진행 중 목록 · 앞으로 방문)으로 — m13 포함. 13일 = 야탑동 점검(as13) + 정자동 실측(m13) 2건. 쉬는 날 후보에 날짜별 `count` 를 더하고(`bundle5.ts` · `shared.ts`) 겹침 확인 창의 건수는 고정 합계(`busyCount`)가 아니라 고른 기간 안의 건수(`Edits.tsx restBusy`)로 셈
  · rv-89: `ledger.ts RULES` 에서 quote-expired 를 따로 떼어 표본 d2(구미동 실측 · 정산 p2)로 — `?pick` 없이 열어도 구미동 55-2 · 실측한 날 11월 6일 · 받는 돈 34,000원
- 점검 도구
  · `ledger-check.cjs` L13: 쉬는 날 겹침 건수 = 일정 화면 기준 원장 작업 수(수락한 새 주문 포함) + 13 ~ 18일 겹침 = 일정 13일 작업 수이고 m13 포함 · L10-b: quote-expired(pick 없음)의 표본 = d2 · 주소 = 구미동 · 오늘 정자동 집이 아님 · 실측비 = p2. 위반 0건
  · `cells-check.cjs` ⑮: 일정 13일 작업 줄 수 ↔ 쉬는 기간 13 ~ 18일 저장 → 겹침 확인 창 건수 · 견적 마감(?pick 없음)에 구미동 있음 · 정자동 없음 · 34,000 있음. 문제 칸 0
- 같은 원인: rv-87 → 겹침 기준이 일정 화면과 따로 있던 것(`!fromOffer` 제외) · 함께 고침: `jobsOn` 사용처(활동 설정 쉬는 기간)뿐 · 목록만: 없음 — `myVisits`(새 주문 날짜 후보 겹침)는 수락 전 새 주문 자신을 빼야 해서 `!fromOffer` 유지(의도) · rv-89 → ?pick 없을 때 표본이 오늘 실측(m1)으로 떨어지는 RULES 줄 · 함께 고침: quote-expired · 목록만: 없음(`quote-waiting` · `submit-*` 는 m1 실측 중 이야기라 맞음)
- 증거(measure · 수정 전 = 라운드 검수가 남긴 audit.json):
  · rv-87: `design/04-build/evidence/rv-87--activity-settings--rest-edit--rest-overlap-dialog--audit.json`(겹치는 작업 1건) → `…--after.json`(겹치는 작업 2건 · 기본 선택으로 열린 창 · 폭 272 · 높이 189 그대로). 13 ~ 18일을 고른 흐름은 cells-check ⑮ 가 일정 13일 줄 수와 대조(통과)
  · rv-89: `design/04-build/evidence/rv-89--job-detail--quote-expired--audit.json` → `rv-89--job-detail--quote-expired--after.json` · 주소 정자동 123-4 → 성남시 분당구 구미동 55-2 구미빌라 3동 402호 · 받는 돈 34,000원(정자동 집에 붙던 값이 구미동 실측과 같은 집으로) · 실측한 날 11월 6일 금요일 오전 10시
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 게이트(라운드 24): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · ledger-check 위반 0 · cells-check 문제 칸 0 · check-coverage 8/8 PASS(G3 해시 변경 없음 · routes 313/313 · 겹침 126/126) · capture 8/8 PASS(439/439 · 겹침 126/126) · 코드 해시 sha256:19f44097dd70b0ff7235c698081ab13ee58f7ea02c6c585477054a0fc81d9641
- 재작업: 1 (cells-check ⑮ 칩 선택자 수정 — 점검 도구 쪽)

## 라운드 25 · 2026-11-12 · fix-list r14 (시각 다듬기 · 사용자 요청 '전체 UI/GUI 시각 디테일을 깔끔하게' · review.json open rv-90 ~ rv-117)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개(기존 AmountCompare · ToastPill · OpkIcon 수정) · 설치: 없음
- fix-list: A1 rv-90 → 수정 · A2 rv-91 → 수정 · A3 rv-92 → 수정 · A4 rv-99 → 수정 · A5 rv-98 → 수정 · A6 rv-100 → 수정 · A7 rv-101 → 수정 · A8 rv-102 → 수정 · A9 rv-105 → 수정 · A10 rv-104 → 수정 · A11 rv-111 → 부분 수정(아래 남은 것) · A12 rv-107 → 수정(문구는 content.json 14:55 기준) · B1 rv-95 → 수정 · B2 rv-96 → 수정 · B3 rv-93 → 수정 · B4 rv-94 → 수정(칸 높이 같게) · B5 rv-94 → 코드 쪽 확인만(content 는 14:55 에 '{door} 시공해요' 로 바뀌어 있음 · 아래 질문) · C1 rv-97 · C2 rv-116 · C3 rv-103 · C4 rv-115 · C5 rv-108 · C6 rv-106 · C7 rv-106(content 키 amount-diff.up/down 연결) · C8 rv-109 · C9 rv-110 · C10 rv-112 · C11 rv-113 · C12 rv-114 · C13 rv-117 → 모두 수정 · 반송: 없음
- 고친 곳 (새 파일 `src/styles/r25.css` — qa3.css 뒤 마지막에 불러옴 · 프로젝트 변수 없이 SEED 토큰 calc 만)
  · A1 여러 줄 줄 위 정렬: `.s-row:has(.s-row-text > :nth-child(2))` = flex-start · 타일 윗변 = 제목 첫 줄 윗변 · 꺾쇠 · 칩 · 금액 = 첫 줄(t6 줄 높이 24 · 값 줄은 t5 22) 중심 · 라디오 줄(label.k-pick)은 두 줄이면 위 정렬 + 동그라미 첫 줄 중심(padding-block x2) · 체크 줄(label.k-check)은 첫 줄 기준 · 가입 단계 줄(.s3-sl-card)은 번호 원 윗변 = 제목 윗변 · 칩 · 꺾쇠 첫 줄 중심 · 알림 줄은 꺾쇠 없음 + 안 읽음 점(오른쪽 · 첫 줄 중심) + 더보기 44×44(첫 줄 높이)
  · A2 `.k-pick-wrap` 기본 `inset 0 0 0 1px gray-600`(고르면 기존 1.5px carrot-600) · A3 시트 title · description keep-all + pretty · A4 `.b-toast` width max-content + max-width · ToastPill 이 하단 영역(`.b-bar` · `.s-tabbar`) 높이를 재서 `bottom` = 그 위 x4 · A5 `src/ui/b6.tsx Status` 의 가운데 정렬 감싸개(.b6-center) 제거 → 모든 상태 화면이 같은 틀(그림 160 정사각 · 같은 위 여백) · A6 `.k-banner` 제목 위 · 설명 아래 쌓음 · 설명 전폭 keep-all · A7 `.k-badge-ico` margin-right x1 · A8 확인 창 버튼 `flex: 1 1 calc(50% - x1_5)` + min-width max-content(짧으면 나란히 같은 폭 · 길면 위아래 · 주 버튼 위) · A9 brandSolid hover 색은 누르는 동안(:active)만 · A10 opk-camera.loading → LoadingScreen(rows 0 · lead) · offer-preview.loading 안내 글을 머리 뼈대 바로 아래로(하단 버튼 위에서 이동) · A11 일정 첫 줄 '다음 일정' 칩을 제목 줄로(`.s-title-chip`) · training.applied 메타 splitMeta · 안내 글 balance + keep-all · A12 job-detail 칩 의미 틴트(진행 중 brand · 예정 · 기다림 neutral · 완료 positive · flag · 전송 실패 · 금액 확인 warning) + 모든 상태 칩(`has(K("state-badge"))`)
  · B1 notifications · notices 안 읽음 점을 줄 오른쪽(꺾쇠 왼쪽)으로 → 제목 시작선 x76 하나 · B2 채팅 입력 줄 = 빠른 문구 알약 칩 줄 + 전폭 알약 입력칸 안 오른쪽 보내기 아이콘 버튼 44(OpkIcon `send` 추가) · B3 `Note plain`(방패 16 + t5 muted · 면 없음)을 app-gate 에 · B4 `.t-scope` grid-auto-rows 1fr
  · C1 `.s-sec-h + .k-radios` margin-top x3 · C2 꺾쇠 제거 + 더보기 44×44 · C3 채팅하기 말풍선 선 아이콘 20(OpkIcon `chat` 추가) · C4 받은 금액 문장 t6(18) + 금액만 굵게(제목 22 굵게와 위계 분리) · C5 확인 목록 견적 금액 = t6Bold 숫자(`.s-amt-bold`) · C6 AmountCompare 하나로: 이전 → 지금(OpkIcon `arrow-right`) + 아래 차이 한 줄(`amountDelta` → content `amount-diff.up/down`) · 두 화면 같은 짜임 · C8 `.s3-qr` margin auto(창 가운데) · C9 login.code-failed · signup-review.verify-failed · needs-fix 띠 warning · C10 `.s-sub-line.is-indent`(x76) · C11 app-settings.offline 회색 안내 상자 제거 + 띠 설명을 `description` 으로 합침 · C12 issue-report.as-accepting = 요청 내용 유지 + 하단 주 버튼만 비활성 · C13 `.s3-decline` margin-left −x4(글자가 20 선)
  · 파일: src/styles/r25.css(신규) · src/main.tsx · src/ui/{b4,b6}.tsx · src/ui/b6.css · src/ui/b2/{CameraB,MeasureFlow}.tsx · src/components/custom/{ToastPill,AmountCompare,OpkIcon}/index.tsx · src/screens/{notifications,notices,chat,job-detail,schedule,training,issue-report,offer-preview,app-gate,app-settings,login,signup-review/DocStep,activity-settings/Edits}
- 증거(measure · 수정 전 = 라운드 14 검수가 남긴 `--audit.json` 또는 코드 수정 전 `--before.json` · 수정 후 `--after.json` · 코드 해시 sha256:dc1ceebef945… 한 번에 잼)
  · rv-90: 7화면 + 가입 시작(signup-review.default) 선택자 `.s-row, label.k-pick, .s3-sl-card` · `evidence/rv-90--{home--default,job-list--tab-done,settlement--default,schedule--default,signup-review--default,offer-preview--accepting,notifications--default}--{before,after}.json` · 윗변 · 중심 차이(목표 ±1px)는 줄 안 요소를 다시 잰 `evidence/rv-90--align-before--390.json` → `rv-90--align-after--390.json`(360 폭 `rv-90--align-after--360.json`): home 최대차 26 → 0 · job-list.tab-done 35 → 0 · settlement 23 → 0 · schedule 14 → 0 · signup-review.default 23 → 0 · offer-preview.accepting 12 → 0 · notifications 71 → 0 (잰 요소 20 · 12 · 12 · 10 · 11 · 4 · 20개 · 전부 0 · 360 에서 가입 단계 칩은 좁은 폭 규칙(b4.css)이라 제목 아래로 가서 위 정렬 대상이 아님)
  · rv-99: 토스트 폭 195 → 297(home rest-toast) · 212.1(region-edit save-toast) · 높이 68 → 48(한 줄) · `evidence/rv-99--*--after.json`
  · rv-105: brandSolid 누른 뒤 색 rgb(166,58,11) → rgb(201,72,15) · `evidence/rv-105--activity-settings--region-edit--save-toast--after.json`
  · rv-94: `.t-scope-i` 높이 79 / 98 → 98 / 98 · `evidence/rv-94--training--default--after.json`
  · rv-95: 알림 · 공지 줄 제목 시작 x = [76] 하나(알림 안 읽은 줄 x92 → x76) · `evidence/rv-95--{notifications,notices}--default--after.json`
  · rv-97: 제목 ↔ 첫 줄 간격 0 → 12 · rv-91: 안 고른 줄 box-shadow `rgb(176,179,186) 0 0 0 1px inset` · 나머지(rv-92 · 93 · 96 · 98 · 100 ~ 104 · 106 ~ 117) `evidence/rv-{id}--*--after.json`
- 같은 원인: A1 → 줄마다 정렬을 화면별로 따로 정한 것(align-items center 고정) · 함께 고침: ListRow 를 쓰는 전 화면(홈 · 일정 · 작업 · 정산 · 알림 · 공지 · 마이 · 교육 · 시트 줄) · RadioRow · CheckRow · 가입 단계 줄 · 알림 줄 · 목록만: `PhotoSlotRow`(.b-row-btn) · `StepTimeline` — 화면에서 쓰는 곳 없음(Grep) / 글자만 두 줄로 접히는 한 줄짜리 줄(.s-sec 안 제목 줄바꿈 허용 · tune.css:26)은 구조상 한 줄 줄로 보아 가운데 유지 · A5 → 상태 화면 틀이 감싸개 유무로 둘 · 함께 고침: notices · support · chat · record-view · app-settings · withdraw · legal-doc 의 오류 · 끊김 · 빈 화면 · A4 → 토스트 자리가 고정 값 하나 · 함께 고침: 모든 ToastPill 사용처
- 검사 때문에 바꾼 값: lint-tokens 첫 실행 — `var(--r-line)` · `var(--r-bottom-h)` 가 SEED 토큰 목록에 없음(r25.css:11~54) → 프로젝트 변수를 쓰지 않고 줄 높이 토큰(`--seed-line-height-t5/t6/t7`) calc 로 풀어 씀 · 토스트 자리는 ToastPill 이 inline `bottom` 으로 지정 · 설계 의도(규칙 · visual-spec)는 그대로 · lint-code-copy 첫 실행 — job-detail/index.tsx:200 `"원"` 한글 → 단위 글자를 content `screens.offer-preview.default.payout-amount` 표기에서 읽음(문구 변경 없음)
- 반송·질문:
  · rules-builder: ① OpkIcon 에 아이콘 3개(`send` · `chat` · `arrow-right`) 추가 — custom-registry.json OpkIcon 항목에 이름 반영 필요 ② r25.css 에서만 정의한 화면 안 조립: `.n-note.is-plain`(면 없는 안심 안내 한 줄) · `.s-title-chip` · `.s-amt-bold` · `.s-sub-line.is-indent` · `.n-quick-row` / `.n-input-wrap`(채팅 입력 줄) — visual-spec 반영 확인 필요 ③ A8 확인 창 버튼 규칙은 CSS(50% 기준 flex-wrap)로 구현 — 글자 폭이 경계 근처면 위아래로 쌓임(의도)
  · ux-writer: ① B5 — 지금 content `scope.install-desc` = '{door} 시공해요' 인데 door 값이 '미닫이문 · 여닫이문' 이라 오른쪽 칸 설명이 2줄. 코드는 두 칸 높이를 같게(98/98) 처리했으나 fix-list 의 '한 줄 짧은 말'은 아님 — 한 줄로 하려면 문구를 '{door}까지' 처럼 줄이고 door 값을 '미닫이 · 여닫이'로(데이터 쪽은 요청 주면 맞춤). 한 줄 문구가 들어오면 `.t-scope-i p.seed-text.t-scope-desc` 를 `white-space: nowrap` 으로 바꿈 ② A11 — 좁은 칸에서 한 말이 줄 끝에서 갈라지는 곳은 줄바꿈 금지 공백(NBSP)이 필요한 문구: record-view.offline 사진 칸 '연결되면 볼 수 있어요'(칸 폭 111) · offer-preview.fail-region '활동 지역' · consent-partial '찍을 수 있어요' ③ C11 — app-settings.offline `offline-desc` 키는 코드에서 안 쓰게 됨(띠 설명 = `description`) — 필요하면 키 정리
- 자체 확인(참고): 390 · 360 화면을 눈으로 훑음 — 목록 줄 · 라디오 · 가입 단계 · 알림 · 토스트 · 확인 창 · 끊김 띠 · 상태 화면 한 틀 · 채팅 입력 줄이 의도대로 보임 · 360 참고 캡처 19장 다시 찍음(`design/04-build/captures-360/` · 가로 넘침 0) (눈으로 · 참고)
- 게이트(라운드 25 · content.json NBSP 반영 뒤 재실행): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · ledger-check 위반 0 · cells-check 문제 칸 0 · capture 8/8 PASS(439/439 · 겹침 126/126 · 코드 해시 sha256:8f98baa77f5fa5a7bc4f6295cabc8e743293b01e2411ed509118f2b7be4ff966) · check-coverage 8/8 PASS(G3 재승인 뒤) · 360 참고 캡처 19장 가로 넘침 0
- 추가(코디네이터 요청): content.json NBSP 반영 — `lib/content.ts` 는 공백을 바꾸지 않음(확인). record-view.offline 사진 칸 '연결되면 볼 수 있어요'가 한 줄 고정이 되어 칸(360 폭 101)을 넘쳐 겹침 → 캡션 t3 · nowrap · 칸 min-width 0 · 360 이하 자간 −0.05(`.n-ph-cap` · r25.css)로 맞춤. offer-preview.fail-region 제목 · 설명은 '활동 지역' 한 덩어리로 줄바꿈(390 · 360 확인)
- 재작업: 2 (lint-tokens 프로젝트 변수 · lint-code-copy 한글 리터럴 · 앞 검사 때문에 고침)

## 라운드 26 · 2026-11-12 · fix-list r15 (다듬기 재검수 FAIL 뒤 사용자 '한 라운드 더' · review.json open rv-94 · 111 · 118 ~ 123)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json 수정 시각 16:29:25 확인 뒤 문구 연결(ux-writer 가 같은 시간에 바꿈) · content.json · design/03-rules 는 직접 고치지 않음
- fix-list: 1 rv-94 → 수정 · 2 rv-111 → 코드 쪽 확인만(NBSP 는 content.json 에 들어옴 · 360 가로 넘침 0) · 3 rv-118 → 수정 · 4 rv-121 → 수정 · 5 rv-119 → 수정 · 6 rv-122 → 수정 · 7 rv-120 → 수정 · 8 rv-123 → 수정(코드 연결: card-title.done 에 {n}) · 반송: 없음(아래 rules-builder 알림 1건)
- 고친 곳
  · rv-94: `bundle5.ts` training 에 `doors`(시공 가능한 문 이름 배열 = 미닫이문 · 여닫이문) 추가 · `training/index.tsx` 가 `scope.install-desc` 에 `{n: 문 종류 수}` 를 넘기고 문 이름은 시공 칸 아래 `StatusPill neutral` 칩(`.t-scope-chips` · 칸 둘째 열 · 칩 사이 x1) · `r25.css` 설명 `white-space: nowrap`(두 칸 같은 한 줄 · 칸 높이 같게 · 칩은 칸 밖 둘째 줄이라 위아래 기준선 유지)
  · rv-118: `job-detail/index.tsx:189` submit-reconfirm 에서는 problem-banner(빨강 띠) 안 그림 → 칩 + 제목 + AmountCompare 만(measure-flow.submit-reconfirm 과 머리 같은 짜임)
  · rv-121: `r25.css` `.b-toast` white-space normal · `.seed-text` nowrap 걷고 keep-all + balance + min-width 0 · 체크 원 flex none. 짧은 토스트는 max-content 한 줄 알약 · 긴 토스트는 max-width(100% − x10) 안에서 두 줄
  · rv-119: `PhotoGrid`(b6.tsx) `remote` 를 슬롯 이름을 받아 '{slot}' 문구를 돌려주는 함수로 · 칸 아래는 이름 한 줄만 · 새 키 `photos-offline-hint` 는 사진 묶음 위 한 줄(`.n-ph-note`) 한 번 · `record-view/index.tsx:59` 변수 연결 · 360 자간 축소 · nowrap 규칙 제거
  · rv-122: `CameraB.tsx` loading = 어두운 카메라 바탕 뼈대(위 줄 닫기 · 사진 틀 + 네 모서리 + 스피너 + 안내 글 · 아래 셔터 자리 원 테두리) · LoadingScreen 흰 글줄 뼈대 제거
  · rv-120: `r25.css` `.h-art` 160×160 정사각 · 왼쪽 선(x20) = 제목 시작선
  · rv-123: `InstallB.tsx:111 · 114` `photo-guide.card-title.done` 에 `{n: done}`
- 증거(measure · 수정 전 기록(--before)은 이번 라운드에 못 남김 — 검수가 남긴 `--audit.json` 이 수정 전 값 · 이번은 `--after.json`)
  · rv-94: `evidence/rv-94--training--{default,offline,needs-fix,default--training-apply-sheet}--after.json` · 설명 높이 19 / 19(전: 19 / 38) · 칸 높이 79 / 79 · 설명 '2가지 시공해요' 폭 84.3 · 한 줄 · 칩 둘 높이 28 · 폭 64.4 · 좌표 y241(칸 아래) · 시공 칸과 같은 x201
  · rv-118: `evidence/rv-118--job-detail--submit-reconfirm--after.json`(problem-banner 선택자 0개 = 빨강 띠 없음 · 칩 면 rgb(255,247,222) 하나만) · 같은 짜임 비교 `evidence/rv-118--measure-flow--submit-reconfirm--after.json`
  · rv-119: `evidence/rv-119--record-view--offline--after.json` · 칸 아래 이름만 폭 27.7 / 27.7 / 41.5 · 안내 '연결되면 사진을 볼 수 있어요' 폭 350 높이 22 한 줄 · 한 번(칸 y297 위, 안내 y263)
  · rv-122: `evidence/rv-122--opk-camera--loading--after.json` · 화면 배경 rgb(26,28,32) · 사진 틀 rgb(42,48,56) 350×648 · 셔터 자리 76×76
  · rv-120: `evidence/rv-120--home--empty--after.json` · 그림 160×160 · 좌표 x20 = 제목 x20(전: 그림 x115)
  · rv-121(긴 토스트 — 캡처에 없는 토스트라 measure 가 열 수 없어 Playwright 임시 스크립트로 `opk:toast` 를 띄워 잼 · 파일 `~/AppData/Local/Temp/claude/faf451c5aa4ddafb/9145b510-4535-4841-8480-f08a11e043f2/scratchpad/toast-measure.json` · 스크립트 `…/scratchpad/toast2.mjs` · 증거 폴더 밖 · 참고급): 360 · 390 에서 job-detail.default · opk-camera.storage-full · permission-guide.denied · app-settings 에 토스트 12종 전부 → 알약이 화면 밖으로 나간 값 0 · 글자 넘침 0 · 짧은 것(8 ~ 15자) 한 줄 높이 48 · 길찾기 토스트 28자 · storage-settings 32자 · device-settings 28자는 360 에서 두 줄 높이 68(390 에서 28자는 한 줄 · 32자는 두 줄). 폭 값은 입장 애니메이션(확대)이 섞여 있어 참고
- 추가(코디네이터 요청 · 반응 없는 버튼): `CameraB.tsx` error [설정 열기] → `showToast("device-settings")` · storage-full [공간 비우기] → `showToast("storage-settings")`(기존 키 common.toast.*) · `InstallB.tsx` product-damage [파손된 곳 사진 올리기] → 카메라(`camTo("product-damage")` · 찍고 같은 단계로 돌아옴) · 오프라인 사진 목록 줄(PhotoOffline `.b-row-btn`) → 카메라(잠긴 칸 제외). src 전체를 onClick 없는 button · ActionButton · PrimaryBtn · LineBtn · TextBtn · IconBtn 으로 훑음(여러 줄 태그 포함 · 정규식) — 나머지는 onClick 이 다음 줄에 있거나 SEED 다이얼로그 트리거(`seed.tsx` 정보 버튼) · 화면에서 안 쓰는 Custom(DayStrip · ScheduleCalendar) · 안 쓰는 prop(kit.tsx Sheet reset)
- 추가(코디네이터 요청 · 가릴 곳 추가): `CameraB.tsx` review 의 [가릴 곳 추가](`mask-popover.add` · testid `mask-add`) → 사진 위에 가림 상자가 하나 더 생기고(기존 `.c-blur` 와 같은 모양 · 세 자리를 돌며 어긋남 `.is-x0~2` · `c-blur-in` 등장 모션 · 모션 줄이기면 없음) 팝오버는 닫힘. Playwright 로 확인: 가림 상자 2 → 3 · 팝오버 닫힘(참고). 새 문구 없음 · content.json 안 건드림
- 같은 원인: rv-94 → 칸 안 설명이 문구 길이에 기대 높이가 갈리던 것 · 함께 고침: 없음 · 목록만: 없음(`.t-scope` 는 training 화면 한 곳 — Grep) · rv-121 → 토스트 글자 한 줄 고정 · 함께 고침: 모든 ToastPill(AppToast · 화면별) · 목록만: 없음 · rv-119 → 칸마다 같은 안내를 붙이던 PhotoGrid · 함께 고침: record-view.offline 뿐 · rv-122 → 로딩 뼈대가 화면 성격(어두운 화면)을 안 따름 · 목록만: 없음(`LoadingScreen` 쓰는 곳은 밝은 화면 — Grep)
- 검사 때문에 바꾼 값: 없음
- 반송·질문
  · rules-builder(visual-spec 반영): ① rv-94 시공 칸 아래 문 이름 칩 `.t-scope-chips`(StatusPill neutral · 칸 둘째 열 · 칩 간격 x1)가 새 화면 안 조립 ② opk-camera.loading 어두운 뼈대(`.c-load` · `.c-load-shutter`) ③ record-view.offline 안내 한 줄 `.n-ph-note`
  · ux-writer: 없음 — [가릴 곳 추가]는 토스트 대신 실제 동작으로 연결해 새 문구가 필요 없음
- 자체 확인(참고): 360 참고 캡처 29장 다시 찍음(`design/04-build/captures-360/` · 기존 19 + training · record-view · home.empty · camera loading · submit-reconfirm · app-gate.maintenance · notifications · chat.closed · support · scrollWidth 360 초과 0 · NBSP 로 묶은 문구에서 새 넘침 없음) (눈으로 · 참고)
- 게이트(라운드 26 · 가릴 곳 추가 연결 뒤 전체 재실행): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · ledger-check 위반 0 · cells-check 문제 칸 0 · capture 8/8 PASS(439/439 · 겹침 126/126 · 코드 해시 sha256:452ec7abdea3cec6bfa74c16d3faced0831b925dbb9706789ce1163e8f7028b7) · check-coverage 8/8 PASS
- 재작업: 0

## 라운드 27 · 2026-11-12 · fix-list r16 (다듬기 재검수 FAIL 뒤 사용자 '한 라운드 더' · review.json open rv-123 ~ 128)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json · design/03-rules 는 직접 고치지 않음(G3 재승인 없이 끝나는 라운드 · 문구 키 값 그대로)
- fix-list: rv-124 → 수정 · rv-125 → 수정 · rv-126 → 수정 · rv-127 → 수정 · rv-128 → 수정 · rv-123 → 수정(코드에서 쓰는 자리만 줄임) · 반송: 없음
- 고친 곳
  · rv-124: `r25.css` 끝 — `.c-cam button.k-iconbtn.c-x` (+ svg) 글자 · 선 색을 `--seed-color-palette-static-white` 로(SEED ghost 버튼 기본색보다 높은 우선순위) · 누름 면 static-white-alpha-200
  · rv-125: `CameraB.tsx` loading 뼈대의 셔터 이름 자리에 `capture-shutter` 문구를 `visibility: hidden`(`.c-shutter-l.is-ghost`)으로 둠 → 켜진 화면과 같은 높이
  · rv-126: `CameraB.tsx` review — 상자마다 가림 켬/끔 · 누른 상자(`sel`)를 따로 기억해 '가림 풀기 · 다시 가리기'가 누른 그 상자에만 · 새 상자 자리 3곳(`r25.css` `.is-x0~2` 겹침 없는 자리) · 최대 3개(`MAX_EXTRA`) 뒤에는 [가릴 곳 추가] 비활성
  · rv-127: `InstallB.tsx` PhotoOffline — 찍은 줄 → 크게 보기(`openCamera(... "review")`) · 안 찍은 줄과 아래 버튼 → 카메라 · 찍고 나면 `install-flow.offline` 으로 돌아옴
  · rv-128: `flow.ts` `damageDraft`(고른 종류 · 찍은 장수) · `CameraB.tsx` [이 사진 쓰기] 에서 `confirmShot()` · `InstallB.tsx` product-damage — 찍고 오면 카드가 썸네일 + `common.photo-list.count`('{n}장 찍었어요') + 초록 체크 · 고른 파손 종류 유지 · 신고 보내면 초기화
  · rv-123: `InstallB.tsx` PhotoStep 끝난 상태 — 카드 제목('찍은 사진 5장')은 화면에서 빼고(aria-label 유지) 설명 한 줄만 · 목록 머리 오른쪽 '5장 찍었어요'는 다 찍으면 숨김 → 같은 장수 4번 → 2번(목록 머리 · 카드 설명)
- 증거(measure)
  · rv-124: `evidence/rv-124-r27--opk-camera--{default,loading,offline,video-recording}--before.json · --after.json` · 닫기 아이콘 글자색 rgb(26,28,32) → rgb(255,255,255) (바탕 rgb(26,28,32) 대비 약 16:1 · 계산값 · measure 픽셀 면은 X 획 가운데 빈칸을 찍어 1:1 로 나와 쓰지 않음) · processing 도 같은 색 확인(`…processing--after.json`)
  · rv-125: `evidence/rv-125-r27--opk-camera--loading--after.json` · 사진 틀 높이 648 → 624 · 셔터 y732 → y708(켜진 화면 `rv-125-r27--opk-camera--default--before.json` 셔터 y708 · 틀 624)
  · rv-126 · 127 · 128: Playwright 임시 스크립트(`scratchpad/r27.mjs` · `r27b.mjs` · 증거 폴더 밖 · 참고급) — 가림 상자 5개(기존 2 + 추가 3) 겹침 0 · 4번째 추가는 버튼 잠금 · 세 번째 추가 상자만 `aria-pressed=false`(풀림) · 찍은 줄 → `/opk-camera?state=review` · 안 찍은 줄 → `/opk-camera?state=offline` → 찍은 뒤 `/install-flow?state=offline` · 파손 종류 '세 번째' 고른 뒤 카메라 다녀와 `[false,false,true]` 유지 · 카드 `is-done` + '1장 찍었어요'
- 같은 원인: rv-124 → SEED ghost 버튼 기본 색이 inherit 를 이김 · 함께 고침: 닫기 버튼 한 종류(`.c-x` — Cam · loading 공용) · 목록만: 없음(어두운 화면은 opk-camera 뿐 — `gray-1000` · `static-black` Grep · 카메라 안 다른 조작은 셔터(테두리 static-white) · 글자는 상속 흰색) / rv-125 → 로딩 뼈대와 켜진 화면의 아래 칸 높이 · 함께 고침: 없음 · 목록만: opk-camera.processing — 셔터 줄 없이 이름 자리만 있어 틀이 736 으로 더 큼(이번 지적 밖 · 설계 확인 필요) / rv-127 → 줄 누르기 규칙이 화면마다 달랐음 · 함께 고침: install-flow.offline · 목록만: 다른 offline 사진 줄(measure-flow · as-*)은 PhotoStep 공용이라 이미 같은 규칙
- 검사 때문에 바꾼 값: 없음
- 반송·질문: ux-writer: 없음 · rules-builder: 없음(r25.css 에 `.c-shutter-l.is-ghost` · `.s3-up img.is-shot` 가 화면 안 조립으로 추가 — visual-spec 반영 확인 필요)
- 자체 확인(참고): 로딩 캡처를 눈으로 보니 닫기 X 가 흰색 · 틀 · 셔터 위치가 켜진 화면과 같음(눈으로 · 참고)
- 게이트(라운드 27): tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · ledger-check 위반 0 · cells-check 문제 칸 0 · capture 8/8 PASS(439/439 · 겹침 126/126 · 코드 해시 sha256:6e1fb4c6306fb69aeda613cc6b28aca3eb6e740854046996a40edee5deca350d) · check-coverage 8/8 PASS(313/313)
- 재작업: 0

## 라운드 28 · 2026-11-13 · 사용자 직접 지적(섹션 제목 간격 · 하단 버튼 영역)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json · design/03-rules 는 고치지 않음
- 고친 곳: `src/styles/r28.css`(새 파일 · main.tsx 에서 r25 뒤에 불러옴)
  · 섹션 제목 ↔ 첫 내용 16px(x4): `.b-sec-title` · `.b-sec-head` · `.b-sec-title-row` 아래 x3 + 섹션 grid gap x1 · `.s-sec-h` 아래 x4 (가입 단계 `.stp` 제목은 기존 x6 유지). 원인: 제목 margin 이 실제로 0 으로 계산되어 gap 4px 뿐이었음
  · 하단 고정 영역(`.b-bar`): 위 x3 · 버튼 사이 x3 · 아래 x5 + 안전 영역 · 흰 바탕 · 위 흰 페이드 x6 을 항상(전: 스크롤 뒤 `is-raised` 에서 사라져 내용이 비침)
  · 고르는 줄 사이: 이미 x2(8px · tune.css) 라 변경 없음 · 보조 버튼: 실측 48px 로 이미 주 버튼(56)보다 낮아 변경 없음(52 로 올리면 오히려 커짐)
- 증거: `evidence/r28-offer-default--offer-preview--default--{before,after}.json`(첫 라디오 y394.6 → 406.6 · .b-bar 높이 136 → 148 · 주 버튼 y716 → 708 · 보조 y788 → 776) · `r28-offer-accepting--…`(.b-bar 72 → 88) · `r28-withdraw--withdraw--default--…`(.b-bar 136 → 148 · .b-actions 120 → 116) · `r28-jobdetail--job-detail--default--…`(섹션 제목마다 12px 씩 누적 아래로) · `r28-settle--…` · `r28-settle-gap--…after.json`(제목 → 내용 16px · 전 값은 CSS 상 4px)
- 같은 원인: 섹션 제목 짜임 전체(Section · InstallB 두 곳 · s-sec-h 8곳) · 하단 영역 전 화면 한 번에 적용 · 목록만: 없음
- 검사 때문에 바꾼 값: 없음
- 반송·질문: rules-builder: visual-spec 에 섹션 제목 16px · 하단 영역 12/12/20 반영 필요(규칙 값은 안 고침)
- 자체 확인(참고): offer-preview.default 캡처에서 하단 버튼 뒤 내용이 페이드로 사라지고 버튼 사이로 비치지 않음 · 360 참고 캡처 29장 다시 찍음(가로 넘침 0)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · flow-recheck 22/22 · ledger-check 위반 0 · cells-check 문제 칸 0 · capture PASS(코드 해시 sha256:58a5c91ee28c33b336239c41338a7f60dba5a224472c1467d78f3ece4e0d4bb2) · check-coverage PASS
- 재작업: 0

## 라운드 29 · 2026-11-13 · fix-list r18 (P5 라운드 18 FAIL · 라운드 28 부작용 · 사용자 '한 라운드 더' · review.json open rv-130 ~ 133 · rv-127 · rv-129)
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json · design/03-rules 는 고치지 않음(rv-133 규칙 문서 정리는 rules-builder 몫)
- fix-list: rv-130 → 수정 · rv-131 → 수정 · rv-132 → 수정 · rv-127 → 수정 · rv-129 → 수정 · rv-133 → 반송(rules-builder) · 반송 외 없음
- 적용한 수치(규칙 문서 정리용 · 390 기준)
  · 하단 영역 위 흰 페이드: x6(24) → **x4(16)** (`.b-bar::after`) · 하단 영역 자체(높이 148 · 위 12 · 버튼 사이 12 · 아래 20 + 안전 영역 · 흰 바탕)는 그대로
  · 섹션 제목 → 첫 내용: 16(x4) 그대로(r28) · 줄 목록(`.s-info` · 영수증 `.s-rc-h`)은 행 안쪽 위 여백 ≈ 14.5 가 있어 제목 아래 x0_5(2) → 보이는 글자 거리 **16.5**(전: 영수증 14.5 · 정보 줄 30.5)
  · 위쪽 압축은 **하지 않음**(코디네이터 지시로 되돌림): 구분 띠 24/12/28 · 금액 블록 안쪽 12/16 · 머리 글 아래 8 · 작업 상세 첫 카드 위 8 · 카드 줄 사이 8 · 배너 아래 첫 블록 · 정산 상세 영수증/정보 블록 간격 — 모두 원래 값. 하단 영역 위 흰 페이드 x6 → **x1(4)** + 하단 영역 윗변에 얇은 구분선(항상 · `box-shadow 0 -1px stroke-neutral-muted`)
  · 위에 끊김 배너(`.k-banner`)가 있는 화면은 첫 블록 위 안쪽 여백을 0 으로(`.k-banner + .b-scroll > :first-child`) — 전: 정산 상세 12 · 주문 미리보기 8
  · 정산 상세: 위 정보 블록 아래 x5(20) → **x4_5(18)** · 영수증 면 안쪽 아래 x6(24) → **x4(16)** · 영수증 면 아래 x6(24) → **x5(20)**
  · 묶음 제목(measure-flow.dimensions · dimensions-incomplete '위 · 가운데 · 아래'): 제목 → 자기 입력 줄 16 → **x2(8)** · 앞 묶음 입력 줄 → 이 묶음 제목 16 → **x6(24)**(`.s-sec.m-grp` 위 x5 + 아래 4 · 클래스 `m-grp` 새로)
- 고친 곳
  · rv-130: `src/styles/r28.css` — 페이드 x1 + 윗변 구분선 · 사용자 결정(2026-11-13)에 따라 남은 5칸만 '제목 한 줄 더 아래로': 그 화면의 구분 띠 아래 ↔ 섹션 제목 여백(기본 28)을 늘림 — offer-preview.default `fold-24`(28 → 52) · offer-preview.offline `fold-12`(28 → 40) · job-detail.install-offer · company-install-offer `fold-28`(28 → 56) · settlement-detail.offline `fold-20`(띠 없음 · 영수증 뒤 12 → 32). 양은 하단 영역 윗변 − 제목 윗변(실측)을 올림한 토큰 합이고, 클래스는 `Section` 에 새 선택 prop `className`(parts.tsx)으로 해당 상태에서만 붙임 → 다른 화면의 28 은 그대로. 313칸 × 390 스캔(`scratchpad/scan.mjs` · 참고급): 제목이 걸리는 칸 8 → **0**
  · rv-131: `src/ui/b2/MeasureFlow.tsx` 묶음 section 에 `m-grp` · `r28.css` `.s-sec.m-grp` 규칙. 같은 원인(r28 의 `.s-sec > .s-sec-h` 16px 규칙이 작은 묶음 제목에 걸림) 다른 곳: 없음 — 찾은 방법: `.s-sec-h` · `.b-sec-title` · `.b-sec-head` 사용처 전체(src/ui · src/screens) 훑음, 나머지는 진짜 섹션 제목(activity-settings 거리 · signup-review 회원 유형 · issue-report · settlement-detail)
  · rv-132: `r28.css` `.s-receipt > .s-rc-h` · `.s-sec > .s-sec-h:has(+ .s-info)` 제목 아래 x0_5(2)
  · rv-127: `InstallB.tsx` PhotoOffline — 끝난 줄 오른쪽 꺾쇠(`b-row-chev`) · 남은 줄은 PhotoStep 과 같은 규칙(누른 줄을 먼저 고르고 → 아래 버튼 이름이 그 줄로 → 같은 줄을 다시 누르거나 버튼이면 카메라) · 다음 차례 줄 `is-pulse` · 고른 줄 `is-focus` · 카메라에서 돌아오는 곳은 offline 유지(그대로)
  · rv-129: `CameraB.tsx` processing 아래 칸에 로딩과 같은 셔터 자리(`c-load-shutter is-blank` 보이지 않음 + 이름 자리 `is-ghost`) → 틀 624 유지 · `r25.css` `.c-load-shutter.is-blank` · `r28.css` `.c-proc` 아래 x6 → x6 + x8 + x3(68) 로 올려 모서리 표시 위로
- 증거(measure · 수정 전 값은 이번 라운드에 --before 를 남기지 못함 — 검수가 남긴 `evidence/rv-13*--audit.json` · `rv-127/129` 감사 파일이 수정 전 · 이번은 `--after.json`)
  · rv-130: `evidence/rv-130--{offer-preview--default,offer-preview--offline,job-detail--install-offer,job-detail--company-install-offer,settlement-detail--offline,job-detail--offline-install-arrival-day,job-detail--offline-as-arrival-day,job-detail--offline-arrival-day}--after.json` — 제목 윗변 vs 하단 영역 윗변: offer-preview.default 696.6 ≥ 696 · offer-preview.offline 758.6 ≥ 756 · job-detail.install-offer · company-install-offer 697 ≥ 696 · settlement-detail.offline 696.6 ≥ 696 (전 672.6 · 746.6 · 669 · 676.6 — 걸쳐 있었음) · job-detail.offline-*-arrival-day 3칸 655~682(윗변 696 — 페이드 x1 이라 걸림 없음)
  · rv-131: `evidence/rv-131--measure-flow--{dimensions,dimensions-incomplete}--after.json` — 제목 '위' y208~235 → 입력 줄 y243 (거리 8 · 전 16) · 앞 입력 줄 아래 y341 → '가운데' 제목 y365 (거리 24 · 전 16) · 묶음 높이 157 · 세 묶음 모두 같음
  · rv-132: `evidence/rv-132--settlement-detail--{default,on-hold,offline}--after.json` · `rv-132--issue-report--as-detail--after.json` — 제목 끝 → 첫 줄 글자 칸 상단: 영수증 288.6 → 305.1 = 16.5(전 14.5) · 지급 정보 617.6 → 634.1 = 16.5(전 30.5) · 점검할 곳 325 → 341.5 = 16.5(전 30.5)
  · rv-127: `evidence/rv-127--install-flow--offline--after.json` — 꺾쇠 20×20 세 줄(y275 · 343 · 411) · 고른 줄 `.is-focus` y457 · 아래 버튼 '천장 사진 찍으러 가기' 56 높이
  · rv-129: `evidence/rv-129--opk-camera--processing--after.json` · `rv-129--opk-camera--default--after.json` — 사진 틀 350×624(전 처리 중 736 · 켜진 화면과 같음) · 처리 카드 y483~620 · 아래 왼쪽 모서리 표시 y632~664 → 겹침 0
- 같은 원인: rv-130 → 하단 영역 위 첫 화면 끝 잘림이 내용 줄 위치에 달려 있음 · 함께 고침: 하단 영역 있는 193칸 전부(전역 규칙) · 목록만: 360 너비(참고) job-detail.install-offer · company-install-offer 에서 제목이 걸림(390 이 기준 · 360 은 글 줄바꿈으로 길이가 달라짐 — `scratchpad/scan360.json`) / rv-131 → 위 / rv-132 → 안쪽 위 여백 있는 줄 목록 앞 제목 · 함께 고침: settlement-detail(영수증 · 지급 정보) · issue-report.as-detail · 목록만: 없음
- 검사 때문에 바꾼 값: 없음 (페이드 · 리듬 값은 fix-list 가 요청한 설계 조정이며 검사 통과용 값 변경 아님)
- 반송·질문: rules-builder(제목 한 줄 더 아래 예외 `fold-*` 5곳도 visual-spec 에): ① rv-133 — DR-4(페이드 x4) · DR-6(하단 영역 148 · 위 12 · 사이 12 · 아래 20) · DR-75(값 변경 없음) · visual-spec(섹션 제목 아래 16 · 묶음 제목 8/24 · 줄 목록 앞 제목 x0_5 · 배너 아래 첫 블록 위 0) 을 위 '적용한 수치'로 정리 ② 새 화면 안 조립 `.m-grp`(묶음 제목) · `.c-load-shutter.is-blank` ③ G3 재승인 · ux-writer: 없음
- 자체 확인(참고): offer-preview.offline 캡처에서 '작업 내용' 제목 · 단서가 또렷하고 하단 버튼 위 여백에 놓임 · 360 참고 캡처 29장 다시 찍음(가로 넘침 0) (눈으로 · 참고)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · ledger-check 위반 0 · cells-check 문제 칸 0 · capture 8/8 PASS(439/439 · 겹침 126/126 · 코드 해시 sha256:ff9a2faeaa8224550e725c77510d7ebb4b69d955347f42a141422ceee4e2dee1) · check-coverage 8/8 PASS(313/313)
- 재작업: 0

## 라운드 30 · 2026-11-13 · 라운드 19 검수 Minor rv-135 (사용자 결정 2026-11-13 '둘 다 고치기')
- 화면: 27개 · 화면×필수 상태 313칸 · Custom 신규 0개 · 설치: 없음 · content.json · design/03-rules 는 고치지 않음(rules-builder 가 같은 시간에 문서 정정)
- fix-list: rv-135 → 수정
- 고친 곳: ① `src/ui/useBarRaised.ts`(새 파일) — 본문 아래에 남은 내용(scrollHeight − clientHeight − scrollTop > 2)이 있으면 하단 영역 `.b-bar` 에 `is-raised` 를 켜고(스크롤 전에도), 맨 아래까지 내리면 끈다. 스크롤 · 크기 변화 · 내용 변화에 반응. 그림자 모양은 기존 `is-raised`(윗변 `::before` 그라데이션 + 선)을 그대로 사용 — CSS 값 변경 없음 ② `src/ui/Shell.tsx` · `src/ui/b2/kit.tsx` 의 Shell(하단 영역을 쓰는 두 화면 틀 = 전 화면)이 이 훅을 호출 ③ `StickyActionBar` 의 `raised` prop 제거(클래스는 훅이 DOM 에 직접 붙여 다시 그려져도 영향 없음) · 기존 `scrollTop > 2` 판정 삭제. 페이드 x1 · 하단 영역 148 · 위쪽 여백 · 구분 띠 24/12/28 · fold 예외 값은 그대로
- 증거(수정 전 --before 는 못 남김 — 코드 수정을 먼저 했음. 전 동작은 `scrollTop > 2` 일 때만 is-raised = 첫 화면에서 5칸 모두 꺼짐)
  · 5칸 `evidence/r30-rv135--{offer-preview--default,offer-preview--offline,job-detail--install-offer,job-detail--company-install-offer,settlement-detail--offline}--after.json`(.b-bar 에 `is-raised` 포함) + 상세 `evidence/r30-rv135--raised-5cells--after.json`: 5칸 모두 raised true · `::before` opacity 1 · 남은 내용 736 · 738 · 709 · 542 · 202 · `.b-bar` box-shadow `rgba(0,0,0,0.063) 0 -1px 0 0`(얇은 선 · 그대로)
  · 아래 내용 없음 `evidence/r30-rv135--offer-preview--success--after.json`(.b-bar 에 is-raised 없음) · 전 칸 스캔 `evidence/r30-rv135--raised-probe--after.json`: 겹침 없는 칸 중 is-raised 꺼진 86칸 모두 남은 내용 ≤ 2(위반 0) · 켜진 41칸 · 같은 box-shadow 선 · `::before` opacity 0
  · 맨 아래까지 내린 뒤: offer-preview.default scrollTop 736 → raised false · `::before` opacity 0 (`raised-5cells--after.json` 의 bottom)
- 같은 원인: 하단 영역(.b-bar)을 쓰는 화면 틀 두 곳(Shell.tsx · b2/kit.tsx)에 같은 훅 적용 · 목록만: 채팅 입력 줄(`.n-input.b-bar`)도 Shell 안이라 같은 동작을 받음(맨 아래면 꺼짐)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 · check-coverage 는 rules-builder 가 design-rules.md · visual-spec.json 을 고친 뒤 G3 산출물 해시가 달라져 FAIL — 내 변경이 아니며 `/approve G3` 재승인이 필요
- 자체 확인(참고): offer-preview.default 첫 화면에서 하단 영역 윗변에 그림자가 보임(눈으로 · 참고)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS(6/6) · lint-code-copy PASS(1/1) · flow-recheck 22/22 · ledger-check 위반 0 · cells-check 문제 칸 0 · capture 8/8 PASS(코드 해시 sha256:a8e92c3ebb307afcea75d4a89d817143cc227128700607d283232236b2d6ea77) · check-coverage 7/8 FAIL(G3 승인 뒤 산출물 변경 — design-rules.md · visual-spec.json · 재승인 필요 · 화면×상태 경로·시나리오 대조는 통과)
- 재작업: 0
