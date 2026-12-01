# 전면 점검 ③ UX 라이팅

- 점검일 2026-11-11 · 점검자 ux-auditor · 기준 화면 mobile 390×844
- 기준: 플러그인 `guides/ux-writing.md` · `design/rules/ux-writing.project.md` (용어 사전 §2 · 말투 예외 §4 · 사례 §5) · 사용자 톤 피드백(고객 관점 친절 · 요즘 대화체 · 딱딱한 라벨 나열 금지 · 40대 기사 · 다음 일을 말해 주기)
- 대상
  - 화면 문구 전체: `design/03-rules/content.json` 3,456줄을 기계 검사(말투 · 금지 용어 · 기호 · 길이 · 같은 상태 안 중복 · 변형 표기)
  - 캡처: `design/04-build/captures/` 439장 중 flows.md 순서(F0 → F1 → F2 → F3 → F4 → F5 → F7 → F9 → F10 → F11 → F13 → F14 → F15) 대표 45장을 직접 열어 읽음 — onboarding · login · permission-guide · home(default · empty · resting · offline · error · pre-approval) · offer-preview(default · slot-sheet · success · fail-taken · fail-resting · fail-skill) · job-detail(default · arrival-day · quote-waiting · install-offer · install-slot-sheet · submit-pending · flag-dispute · done · give-up-sheet) · measure-flow(default · consent-waiting · site-check-incomplete · dimension-warning · photos-incomplete · quote · submit-confirm · submitted · offline-submit) · install-flow(default · video · submit-confirm · submitted) · settlement(default · on-hold) · settlement-detail · job-list · schedule · notifications · my-page · activity-settings · app-settings · app-gate(maintenance · terms-decline-dialog) · signup-review needs-fix · issue-report as-detail · withdraw · chat · opk-camera review · training · support
  - 화면 모음(`/`): `src/screens/gallery/index.tsx` 가 읽는 `design/04-build/gallery.json` · `design/02-structure/screens.json` 의 name · purpose (캡처 없음 — 데이터로 읽음)
  - 표본 데이터: `src/mocks/data.ts` · `src/mocks/timeline.ts` (화면에 보이는 값의 출처)
- 360 폭: 캡처가 390 한 크기뿐이라 360 은 직접 보지 못했다. 390 에서 이미 줄이 꽉 차거나 낱말 중간에서 끊기는 곳만 적었다 (수치 없음).
- 문구 파일 · 코드 · 계약은 고치지 않았다 (읽기 전용).

## 요약

| 심각도 | 건수 |
|---|---|
| Critical | 0 |
| Major | 20 |
| Minor | 15 |

기계 검사에서 깨끗했던 것: 하십시오체는 로그인 약관 안내 한 줄(`login.default.legal-note`, 규칙 §4 허용)뿐 · 반말 · 설계 문서 말투('~한다 · ~준다') 0 · 끝 마침표 0 · 빗금 0 · 느낌표 0 · 용어 사전 금지어 0 (content.json 안). **문제는 content.json 밖(표본 데이터 · 화면 모음 · 코드의 키 재사용)과 화면 사이 이어짐에 몰려 있다.**

| id | 화면.상태 | 심각도 | 한 줄 요약 | 담당 |
|---|---|---|---|---|
| fq-copy-01 | offer-preview.default · home.default · job-list · notifications | Major | 작업 종류가 '방문 실측' · '실측 후 시공' · '실측' 으로 갈림 — 한 화면 안에서 범위가 모순 | prototype-builder(표본) · ux-writer |
| fq-copy-02 | home · job-detail · install-flow · job-list · schedule · training | Major | 같은 문을 '스윙 도어' · '스윙도어' 로, 다른 문은 '미닫이문' 으로 — 사전의 '문' 과도 어긋남 | prototype-builder(표본) · ux-writer |
| fq-copy-03 | job-detail.arrival-day · quote-waiting · install-offer · flag-dispute · done | Major | 방문 당일 · 방문 뒤 · 완료 뒤에도 '자세한 주소는 방문 전날부터 보여요' | prototype-builder · ux-writer |
| fq-copy-04 | offer-preview.success → job-detail.default · home · schedule · job-list | Major | 방금 수락한 방문 날짜와 작업 상세의 날짜 · 시간이 다름 | prototype-builder(표본) |
| fq-copy-05 | job-detail.install-offer | Major | 시공 날짜를 고르기 전인데 '방문 날짜 11월 20일' 이 먼저 보임 | prototype-builder · ux-writer |
| fq-copy-06 | home.empty · home.resting · home.company · home.push-blocked | Major | 섹션 제목 '새 주문이 왔어요' 아래 '새로 온 주문이 없어요' — 제목과 본문 모순 | ux-writer |
| fq-copy-07 | home.default · home.resting · offer-preview.fail-resting | Major | 쉬는 설정이 '오늘 주문 받는 중 / 오늘은 쉬는 중 / 쉬는 설정 / 주문 다시 받기' 네 이름 | ux-writer |
| fq-copy-08 | settlement.default · on-hold · settlement-detail.default · measure-flow.quote · offer-preview | Major | 같은 돈을 '받을 돈 = 지급 예정', '받은 돈 = 지급 완료', '받는 돈' 으로 섞어 부름 · 행 날짜가 지급일로 읽힘 | ux-writer |
| fq-copy-09 | activity-settings.default ↔ app-settings.default | Major | 새 주문 알림을 한쪽은 끌 수 있고 한쪽은 '끌 수 없어요' · 같은 설정이 '알림 받는 시간' / '알림 시간대' | ux-writer · structure-builder |
| fq-copy-10 | measure-flow.offline-submit · job-detail.submit-pending · home · app-gate.maintenance · my-page.pending-submit | Major | 연결 끊겨 보관한 제출을 '보관됨 · 보낼 준비가 됐어요 · 아직 보내지 못했어요 · 보내지 못한 제출 · 올려요' 로 다르게 말함 | ux-writer |
| fq-copy-11 | measure-flow ↔ install-flow | Major | 견적은 '보내기', 시공 · 점검은 '제출' — 같은 행동이 두 말 · 버튼 '시공 완료 제출' 은 명사형 | ux-writer |
| fq-copy-12 | measure-flow.dimension-warning · offline-submit · job-detail.flag-dispute · training.default | Major | 제목 · 배너 · 설명이 같은 말을 되풀이 (규칙 §5 '같은 말 반복 피하기') | ux-writer · prototype-builder |
| fq-copy-13 | withdraw.default | Major | 탈퇴 화면 주 버튼 '그만두기' — 탈퇴를 그만두는지 일을 그만두는지 모름 | ux-writer · prototype-builder |
| fq-copy-14 | offer-preview.fail-skill | Major | '교육을 신청하면 다음 주문부터 받을 수 있어요' — 신청만으로는 못 받음 | ux-writer |
| fq-copy-15 | signup-review.needs-fix | Major | 무엇을 왜 고쳐야 하는지 없이 '표시된 항목을 고쳐서 다시 제출해 주세요' | ux-writer |
| fq-copy-16 | notifications.default | Major | '정산 소식이 있어요 / 83,500원 정산 소식이에요' — 같은 말, 무슨 소식인지 없음 | ux-writer |
| fq-copy-17 | training.default | Major | 상태 알약 '이수 · 미이수' 한자어 라벨 · '받으면 범위가 넓어져요' 모호 | ux-writer |
| fq-copy-18 | job-detail.default · install-scheduled (give-up-sheet) | Major | '다음 주문에는 영향이 없어요' 와 '방문 전날부터는 기록이 남아요' 가 부딪힘 · '왜 포기하시나요?' | ux-writer |
| fq-copy-19 | issue-report.as-detail | Major | 보증 기간이 남았는데 '점검하면 25,000원을 받아요' · '보증 기간' 값이 날짜 하나 | prototype-builder(표본) · ux-writer |
| fq-copy-20 | 화면 모음(`/`) | Major | 화면 소개가 설계 문서 말투('~알려 준다 · ~본다') 그대로 · 사전 금지어(도어 · A/S · 일시 · 휴무 · 세션) · 끝 마침표 | prototype-builder(gallery.json) · structure-builder |
| fq-copy-21 | 오류 상태 24곳 | Minor | 버튼 '다시 시도' 명사형 · 오류 설명이 세 가지로 갈림 | ux-writer |
| fq-copy-22 | login · app-gate · measure-flow · offer-preview | Minor | 무엇이 일어날지 모르는 버튼 이름 묶음 | ux-writer |
| fq-copy-23 | measure-flow.submit-confirm · site-check-incomplete | Minor | 상태 알약 6개가 모두 '확인했어요' · 질문 목록 속 라벨 한 줄 | ux-writer |
| fq-copy-24 | 여러 화면 | Minor | 띄어쓰기 · 가운뎃점 · 단위 표기 흔들림 | ux-writer · prototype-builder |
| fq-copy-25 | install-flow.video · home.offline · permission-guide · support · offline-submit | Minor | 설명이 낱말 사이('찍어 / 주세요')에서 끊김 — 360 에서 더 나빠질 자리 | prototype-builder · ux-writer |
| fq-copy-26 | 접근성 이름(aria) | Minor | '작업 보기 / 작업 상세 보기' 혼용 · 값만 있는 이름 · '열어서 처리하기' 모호 | ux-writer |
| fq-copy-27 | offer-preview.slot-sheet · success | Minor | '고르면 바로 확정돼요' — 고르기만으로는 확정 안 됨 · '수락한 주문 / 이 작업 / 작업 상세' | ux-writer |
| fq-copy-28 | job-detail.quote-waiting · done | Minor | 지난 작업에도 '가는 곳' · 무엇의 '방문 날짜' 인지 모름 | ux-writer |
| fq-copy-29 | job-detail.install-offer · login.code-sent · issue-report.as-detail | Minor | 남은 시간 · '입력해 주세요' · '시공 후 점검' 이 한 화면에 두 번 | ux-writer |
| fq-copy-30 | measure-flow.default | Minor | '요청은 고객님 휴대폰으로 가요' — 종이 · QR · 도움 방법과 어긋남 | ux-writer |
| fq-copy-31 | measure-flow.offline-submit | Minor | 보관 화면 그림이 초록 체크(성공) — 문구 '보관해 둘까요?' 와 어긋남 | prototype-builder |
| fq-copy-32 | job-detail.flag-ops-check · measure/install stopped · issue-report | Minor | 같은 상태가 '운영팀이 보는 중 · 운영팀 확인 중 · 운영팀이 확인하고 있어요' | ux-writer |
| fq-copy-33 | job-list · opk-camera.review · settlement-detail | Minor | '거르기' · '켜고 끌 수 있어요' · '빼는 돈' — 뜻이 바로 안 잡히는 낱말 | ux-writer |
| fq-copy-34 | app-gate.maintenance | Minor | '서비스를 점검하고 있어요' 의 '점검' 이 '시공 후 점검' 과 같은 낱말 | ux-writer |
| fq-copy-35 | activity-settings.default | Minor | 계좌 값 '신한 ···· 1234' — 규칙 사례 '{bank} · 끝자리 {last}' 와 다름 | ux-writer |

---

## 지적

### fq-copy-01 · Major · 작업 종류 표기가 셋으로 갈림
- 화면.상태: offer-preview.default(제목 둘째 줄 · 메타 줄) · home.default(새 주문 행 · 해야 할 일 행) · job-list.default · notifications.default · job-detail.*(접힌 헤더)
- 지금: 한 화면에 '방문 실측 주문이 왔어요' 와 메타 '실측 후 시공 · 아파트' 가 같이 있다. 홈은 '방문 실측 · 성남시 분당구 정자동', 해야 할 일은 '정자동 · 방문 실측', 작업 목록 · 알림함 · 정산은 '실측 · 정자동'.
- 제안: 작업 단계 이름은 '실측' · '시공' · '점검' 셋으로 고정하고, 주문 범위는 메타 줄(사전 `common.work-kind.*` '실측만 · 실측 후 시공 · 시공만')에서만 말한다 → 제목 '실측 주문이 왔어요' + 메타 '실측 후 시공 · 아파트'. 표본 `work: "방문 실측"` 을 '실측' 으로.
- 이유: '방문 실측' 이 '실측만' 처럼 읽혀 같은 화면의 '실측 후 시공' 과 범위가 부딪힌다. 기사가 수락 판단에 쓰는 정보다.
- 근거: writing:원칙6 · usability:일반화 가능성 · prd
- 키 · 출처: `src/mocks/data.ts` 24 · 88줄 `work: "방문 실측"` · `common.work-kind.*`

### fq-copy-02 · Major · 문 이름이 '스윙 도어' · '스윙도어' · '미닫이문' 으로 흔들림
- 화면.상태: home.default(오늘 일정 '스윙도어 1짝' ↔ 새 주문 '스윙 도어 1짝' — 한 화면) · job-detail.*('스윙 도어 1짝') → install-flow.default('스윙도어 1짝 · 손잡이 세트 1개') · job-list('스윙도어' · '미닫이문') · schedule · issue-report.as-detail · training('스윙도어 시공 교육' · '미닫이문 시공 교육' · '폴딩도어 시공 교육')
- 지금: 같은 문을 띄어 쓰기도 붙여 쓰기도 하고, 종류마다 '도어' 와 '문' 이 섞인다.
- 제안: 문 종류 이름표를 하나로 정해 용어 사전에 올린다(예: '여닫이문 · 미닫이문 · 접이문' 처럼 '문' 으로 통일하거나, 제품명 '스윙도어 · 폴딩도어' 를 쓸 거면 사전 '문 | 도어' 줄에 '제품 종류 이름은 예외' 를 적는다). 표본 데이터 띄어쓰기도 하나로.
- 이유: 사전은 '도어' 를 쓰지 않는다고 정했고, 한 화면에서 같은 대상이 두 표기로 보인다.
- 근거: writing:원칙6 · usability:일반화 가능성
- 키 · 출처: `src/mocks/data.ts` 32 · 88 · 94 · 95 · 105 · 138줄 · 결정은 사용자 · ux-writer

### fq-copy-03 · Major · 방문 당일 · 방문 뒤에도 '자세한 주소는 방문 전날부터 보여요'
- 화면.상태: job-detail.arrival-day · quote-waiting · submit-pending · install-offer · flag-dispute · done (본 캡처 전부)
- 지금: '가는 곳 · 주소 성남시 분당구 정자동' 아래 '자세한 주소는 방문 전날부터 보여요'. 오늘 방문하는 날(arrival-day)에도, 이미 다녀온 뒤와 완료 뒤에도 같다.
- 제안: 이 줄은 방문 전날 전에만 보인다. 전날부터는 상세 주소를 값으로 보이고 줄을 뺀다. 지난 작업(완료 등)은 섹션 이름을 '작업한 곳' 으로.
- 이유: 현장에 가야 하는 날에 주소를 못 본다고 말하면 기사가 길을 못 찾는다고 받아들인다. 사실과도 다르다.
- 근거: usability:정확성 · writing:원칙8 · pyramid-2
- 키 · 출처: `screens.job-detail.default.row.address-hidden` 을 `src/screens/job-detail/index.tsx` 159줄이 모든 상태에 공용으로 씀 (`shared("row.address-hidden")`)

### fq-copy-04 · Major · 수락한 날짜와 작업 상세 날짜가 다름
- 화면.상태: offer-preview.success → job-detail.default · home.default · schedule.default · job-list.default
- 지금: 수락 완료 '11월 13일 금요일 방문으로 수락했어요 · 오후 1시 ~ 4시' → 이어진 작업 상세 '11월 14일 토요일 방문 예정이에요 · 방문 날짜 11월 14일 토요일 오전 10시'. 홈 · 작업 목록의 정자동 실측은 '11월 12일 오전 9시', 일정의 14일 오전 10시는 '수정구 신흥동'.
- 제안: 표본 한 작업은 한 일정으로 맞춘다. 방문 날짜 값은 수락 때 고른 시간대 그대로 '11월 13일 금요일 오후 1시 ~ 4시' (시간대를 한 시각으로 바꾸지 않는다).
- 이유: 흐름을 따라 넘기면 '내가 고른 날짜가 바뀌었나' 로 읽힌다. 날짜는 이 앱의 신뢰 정보다.
- 근거: usability:정확성 · writing:원칙8 · pyramid-2
- 키 · 출처: `src/mocks/timeline.ts` · `src/mocks/data.ts`

### fq-copy-05 · Major · 시공 날짜를 고르기 전에 '방문 날짜' 가 먼저 있음
- 화면.상태: job-detail.install-offer (+ install-slot-sheet)
- 지금: '시공도 맡아 주실래요?' 화면의 방문 일정 '방문 날짜 11월 20일 금요일 오전 10시'. 버튼을 누르면 시트가 '11월 22일 · 23일 · 24일' 중에서 고르라고 한다.
- 제안: 시공 날짜를 고르기 전에는 방문 일정 칸에 '시공 날짜는 수락할 때 골라요' 한 줄, 또는 지난 실측 날짜를 '실측한 날 11월 12일' 로 이름을 바꿔 보인다.
- 이유: 이미 정해진 날짜가 있는 것처럼 보여 시트의 선택지와 부딪힌다.
- 근거: usability:정확성 · writing:원칙8
- 키 · 출처: job-detail 공용 방문 일정 행 (`row.date`) · 표본 `timeline.ts`

### fq-copy-06 · Major · '새 주문이 왔어요' 아래 '새로 온 주문이 없어요'
- 화면.상태: home.empty · home.resting · home.company · home.push-blocked (섹션 제목은 home.*.order-title)
- 지금: 섹션 제목 '새 주문이 왔어요' + 본문 '새로 온 주문이 없어요'(empty) · '쉬는 동안에는 새 주문이 오지 않아요'(resting). empty 는 히어로 '오늘은 잡힌 일정이 없어요' 와 섹션 '오늘 잡힌 일정이 없어요' 도 겹친다.
- 제안: 섹션 이름은 명사형 '새 주문'(규칙 §4 — 섹션 이름은 명사형 허용) 또는 개수에 따라 '새 주문이 왔어요' / '아직 새 주문이 없어요' 로 바꾼다. empty 의 오늘 일정 섹션은 히어로가 이미 말했으니 빼거나 '다른 날 일정은 일정 탭에서 볼 수 있어요' 로.
- 이유: 제목이 사실과 반대를 말한다. 줄만 보고 넘기는 사용자는 주문이 왔다고 착각한다.
- 근거: writing:원칙8 · usability:정확성 · ux-writing.project §5(같은 말 반복 피하기)
- 키: `screens.home.*.order-title` · `screens.home.*.new-order-row.none` · `screens.home.empty.title` · `screens.home.empty.today-schedule-row.none`

### fq-copy-07 · Major · 쉬는 설정의 이름이 넷
- 화면.상태: home.default ↔ home.resting ↔ offer-preview.fail-resting
- 지금: 같은 스위치가 켜지면 '오늘 주문 받는 중', 꺼지면 '오늘은 쉬는 중'. 쉬는 중 홈의 버튼은 '주문 다시 받기', 수락 실패 화면은 '쉬는 설정을 꺼 주세요' + 버튼 '주문 다시 받기'.
- 제안: 스위치 이름을 '오늘 주문 받기' 하나로 고정(켜짐 · 꺼짐은 스위치가 말함). 버튼은 '오늘 주문 받기 켜기'. fail-resting 설명은 '켜면 이 주문을 바로 수락할 수 있어요'.
- 이유: 이름이 상태 따라 바뀌어 '꺼진 쉬는 중' 처럼 반대로 읽힌다. '주문 다시 받기' 는 주문을 다시 불러오는 동작으로도 읽힌다. 흐름(F1-b 3단계)은 '[주문 받기 켜기]' 로 적었다.
- 근거: usability:예측가능성 · writing:원칙6
- 키: `screens.home.*.rest-toggle.on/off` · `screens.home.resting.turn-on-receiving` · `screens.offer-preview.fail-resting.*`

### fq-copy-08 · Major · 정산 금액 용어가 섞이고 행 날짜가 지급일로 읽힘
- 화면.상태: settlement.default · settlement.on-hold · settlement-detail.default · measure-flow.quote · offer-preview.default
- 지금
  - 정산: 큰 숫자 '이번 달 받을 돈' + 범례 '받은 돈 · 지급 예정 · 보류' + 요약 '받은 돈 · 보류된 돈' + 목록 섹션 '지급 예정 · 지급 완료 · 보류' + 행 '11월 8일 · 지급 예정'. 위에는 '다음 지급일은 12월 5일이에요'.
  - 정산 상세: 위 '받을 돈 83,500원' ↔ 아래 합계 '받는 돈 83,500원'.
  - 고객이 낸 돈: '고객 결제 100,000원'(주문) · '고객이 내는 금액'(견적) · '고객이 결제한 금액'(정산 상세).
- 제안: 금액 자리는 '받을 돈 · 받은 돈 · 보류된 돈' 셋으로 고정해 범례 · 섹션 이름도 같은 말로 ('받을 돈 2건' · '받은 돈 2건' · '보류된 돈 1건'). 정산 상세 합계도 '받을 돈'. 행 메타는 무엇의 날짜인지 붙인다 → '11월 8일 시공 · 12월 5일에 들어와요'. 고객 금액은 '고객이 낸 돈' 하나로.
- 이유: 같은 돈이 두 이름이면 다른 돈으로 읽힌다. '11월 8일 · 지급 예정' 은 지급일이 11월 8일인 것처럼 읽혀 바로 위 '다음 지급일 12월 5일' 과 부딪힌다.
- 근거: writing:원칙6 · usability:정확성 · ux-writing.project §2(받는 돈 — 금액 자리는 받을 돈 · 받은 돈)
- 키: `screens.settlement.default.status.*` · `section-band.*` · `settlement-row.meta` · `screens.settlement-detail.*.row.payout` · `row.gross` · `screens.measure-flow.quote.total-label`

### fq-copy-09 · Major · 새 주문 알림을 끌 수 있는지 두 화면이 반대로 말함
- 화면.상태: activity-settings.default ↔ app-settings.default
- 지금: 내 활동 설정 '새 주문 알림 받기' 스위치(켜고 끌 수 있음) · '알림 받는 시간 오전 8시 ~ 오후 8시'. 앱 설정 '새 주문 · 작업 — 업무에 꼭 필요해서 끌 수 없어요'(꺼진 스위치) · '알림 시간대 오전 8시 ~ 오후 8시'.
- 제안: 끌 수 있는지 하나로 정한다(정책은 사용자 · structure-builder). 끌 수 없으면 활동 설정의 스위치를 '쉬는 기간' 안내로 바꾸고, 끌 수 있으면 앱 설정 문구를 '끄면 새 주문을 못 받아요' 로. 시간 설정 이름은 '알림 받는 시간' 하나로.
- 이유: 같은 설정이 두 곳에서 다른 규칙 · 다른 이름이라 어느 쪽을 믿어야 할지 모른다.
- 근거: usability:정확성 · writing:원칙6 · usability:일반화 가능성
- 키: `screens.activity-settings.*.notify-switch.label` · `row.notify` ↔ `screens.app-settings.*.row.new-order.note-short` · `row.notify-time`

### fq-copy-10 · Major · 보관한 제출을 다섯 가지로 말함
- 화면.상태: measure-flow.offline-submit → job-detail.submit-pending → home.default(해야 할 일) · app-gate.maintenance · my-page.pending-submit · measure-flow.offline · install-flow.offline
- 지금: '견적을 보관해 둘까요?'(끊김 제출) → 작업 상세 알약 '보관됨' + 제목 '견적을 보낼 준비가 됐어요' → 홈 '견적을 아직 보내지 못했어요'(경고) → 점검 · 로그아웃 '보내지 못한 제출 · 보내지 않은 제출' → 끊김 안내 '연결되면 자동으로 올려요'.
- 제안: 규칙 §5 사례대로 한 줄로 맞춘다 → 상태 이름 '보관됨', 제목 '견적을 보관했어요', 설명 '연결되면 자동으로 보내요', 홈 할 일 '보관한 견적 1건 · 연결되면 자동으로 보내요', 점검 · 로그아웃 '보관한 견적 · 기록'. '올려요' → '보내요'.
- 이유: '보낼 준비가 됐어요' 는 기사가 직접 보내야 하는 것처럼 읽히는데 보낼 버튼이 없다. 홈은 같은 건을 실패처럼 말한다.
- 근거: writing:원칙6 · usability:정확성 · ux-writing.project §2(보관됨) · §5(제출 대기)
- 키: `screens.job-detail.submit-pending.task-title` · `screens.measure-flow.offline-submit.title` · `screens.measure-flow.offline.description` · `screens.install-flow.offline.description` · home 해야 할 일 행 · app-gate.maintenance.kept-note

### fq-copy-11 · Major · 견적은 '보내기', 시공 · 점검은 '제출'
- 화면.상태: measure-flow.submit-confirm · submitted ↔ install-flow.submit-confirm · submitted · as-submit-confirm
- 지금: 견적 '견적을 보낼까요? · 견적 보내기 · 견적을 보냈어요'. 시공 '시공 완료를 제출할까요? · 시공 완료 제출 · 시공을 제출했어요'. 점검 '점검 완료 제출 · 점검을 제출했어요'.
- 제안: '보내기' 로 통일 → '시공 기록을 보낼까요?' · 버튼 '시공 기록 보내기' · 완료 '시공 기록을 보냈어요'. 점검도 같은 틀.
- 이유: 같은 행동(기록을 고객 · 운영팀에 넘김)이 두 낱말이다. '시공 완료 제출' 은 규칙 §4(버튼은 행동으로 끝나는 말)에도 어긋난다. '시공을 제출했어요' 는 시공 자체를 낸 것처럼 어색하다.
- 근거: writing:원칙6 · writing:원칙3 · ux-writing.project §4
- 키: `screens.install-flow.submit-confirm.submit-install` · `screens.install-flow.submitted.title` · 점검 같은 자리

### fq-copy-12 · Major · 제목 · 배너 · 설명이 같은 말
- 화면.상태와 지금
  - measure-flow.dimension-warning: 제목 '잰 값이 서로 많이 달라요' = 바로 아래 배너 '잰 값이 서로 많이 달라요' (같은 키 재사용)
  - measure-flow.offline-submit: 위 끊김 배너 '연결되면 자동으로 보내요. 보내기 전까지 작업 상세에 표시돼요' = 가운데 설명 같은 문장
  - job-detail.flag-dispute: 배너 '문제가 접수된 작업이에요' + 바로 아래 제목 '이 작업에 문제 접수가 들어왔어요'
  - training.default: 진행 막대 제목 '이수한 교육' + 목록 섹션 '이수한 교육'
- 제안: 배너는 다른 정보로 바꾸거나 뺀다 → 치수 경고 배너 '가운데 가로가 위 · 아래보다 114mm 길어요' 처럼 어느 값이 튀는지 · 끊김 배너는 '인터넷이 끊겼어요' 한 줄만 · 분쟁 배너는 '이 작업의 정산만 잠시 보류돼요' · 교육 진행 막대 제목 '교육 진행'.
- 이유: 같은 말이 두 번이면 새 정보가 없고 화면만 길어진다.
- 근거: ux-writing.project §5(같은 말 반복 피하기) · writing:원칙5
- 키: `screens.measure-flow.dimension-warning.title`(배너가 재사용) · `screens.measure-flow.offline-submit.*` · `screens.job-detail.flag-dispute.flag-banner` · `screens.training.*.progress.title` · `section-band.done`

### fq-copy-13 · Major · 탈퇴 화면 주 버튼 '그만두기'
- 화면.상태: withdraw.default (+ withdraw-confirm-dialog)
- 지금: 큰 주 버튼 '그만두기' · 보조 버튼 '탈퇴하기'. 탈퇴 사유 시트에는 '일을 그만둬요'.
- 제안: 화면 주 버튼 '탈퇴하지 않을게요', 다이얼로그 취소 '계속 쓸게요'.
- 이유: '그만두기' 는 탈퇴(앱을 그만두기)로도 읽혀, 되돌릴 수 없는 화면에서 무엇이 일어날지 모른다. 화면 버튼이 다이얼로그 취소 키를 재사용해 생긴 문제다.
- 근거: usability:예측가능성 · writing:원칙8 · usability:사전방지성
- 키: `screens.withdraw.default.withdraw-confirm-dialog.cancel` (`src/screens/withdraw/index.tsx` 75줄이 화면 주 버튼에 재사용)

### fq-copy-14 · Major · 교육을 '신청하면' 받을 수 있다는 틀린 안내
- 화면.상태: offer-preview.fail-skill
- 지금: '이 작업은 방화문 시공 교육을 이수해야 수락할 수 있어요 / 교육을 신청하면 다음 주문부터 받을 수 있어요'
- 제안: '방화문 시공 교육을 마쳐야 이 주문을 받을 수 있어요 / 교육을 마치면 다음 방화문 주문부터 받을 수 있어요'
- 이유: 신청만 해도 된다고 오해한다. '이수' 는 한자어라 '마치다' 로 푼다.
- 근거: usability:정확성 · writing:원칙8 · writing:원칙3
- 키: `screens.offer-preview.fail-skill.title` · `.description`

### fq-copy-15 · Major · 보완 요청이 무엇을 고칠지 안 알려 줌
- 화면.상태: signup-review.needs-fix
- 지금: 제목 '보완할 서류가 있어요' + 배너 '표시된 항목을 고쳐서 다시 제출해 주세요' + 행 '교육·자격 확인 · 보완 필요' + 버튼 '다시 제출하기'. 이유가 없다.
- 제안: 행 아래 운영팀 사유 한 줄('수료증 사진이 흐려서 글자가 안 보여요' 같은 {reason}) + 버튼 '교육 · 자격 서류 다시 올리기'. 배너는 '1개만 다시 올리면 심사를 이어 가요'.
- 이유: 오류 안내는 이유와 다음 행동을 함께 말해야 한다. 지금은 무엇을 다시 찍어야 하는지 모른다.
- 근거: writing:원칙8 · usability:오류회복성
- 키: `screens.signup-review.needs-fix.problem-banner` · `state.*`

### fq-copy-16 · Major · 알림 '정산 소식' 이 아무것도 말하지 않음
- 화면.상태: notifications.default · offline
- 지금: 제목 '정산 소식이 있어요' + 본문 '83,500원 정산 소식이에요'. '견적 결과가 나왔어요 / 수정구 신흥동 견적 결과를 확인해 주세요'.
- 제안: '83,500원이 들어왔어요' 또는 '12월 5일에 83,500원을 받아요'(상태별). 견적은 '신흥동 고객이 견적을 결제했어요' / '신흥동 견적 기한이 지났어요'.
- 이유: 제목과 본문이 같은 말이고, 들어왔는지 · 보류인지 알 수 없어 눌러 봐야 한다.
- 근거: writing:원칙9 · ux-writing.project §5(같은 말 반복 피하기)
- 키: `screens.notifications.*.type.settlement` · `.body` · `type.quote-result` · `.body`

### fq-copy-17 · Major · 교육 화면의 한자어 라벨
- 화면.상태: training.default (offline · needs-fix 같은 자리)
- 지금: 행 끝 알약 '이수' · '미이수', 설명 '받으면 범위가 넓어져요', 카드 '시공 가능 · 스윙도어까지'.
- 제안: 알약 '마쳤어요' · '아직이에요'. 설명 '마치면 미닫이문도 시공할 수 있어요'. 카드 '스윙도어 시공 가능'.
- 이유: 규칙 §5 '상태 알약은 해요체 짧게'. '미이수' 는 행정 용어다. '범위가 넓어져요' 는 무엇이 되는지 안 말한다. '스윙도어까지' 는 그 아래 종류도 된다는 뜻으로 읽힌다.
- 근거: writing:원칙3 · ux-writing.project §5(상태 알약) · writing:원칙8
- 키: `screens.training.*.status.todo` · 이수 알약 · 행 설명 · 카드 설명

### fq-copy-18 · Major · 포기 시트의 안심 문구와 기록 문구가 부딪힘
- 화면.상태: job-detail.default · install-scheduled (give-up-sheet → give-up-confirm)
- 지금: 시트 '왜 포기하시나요? / 이유를 골라 주세요. 다음 주문에는 영향이 없어요'. 다른 자리 '포기하면 주문은 다른 기사님을 찾아요. 방문 전날부터는 기록이 남아요'.
- 제안: 제목 '포기하는 이유를 골라 주세요'. 설명은 조건을 그대로 '방문 전날 전에 포기하면 기록이 남지 않아요. 그 뒤에는 기록이 남아요'.
- 이유: '영향 없어요' 와 '기록이 남아요' 가 같은 흐름에 있어 불이익이 있는지 모른다. '왜 …하시나요?' 는 따지는 느낌이다.
- 근거: writing:원칙8 · writing:원칙4
- 키: `screens.job-detail.*.give-up-sheet.title` · `.description` · 포기 확인 문구

### fq-copy-19 · Major · 보증 안인데 돈을 받는다고 함
- 화면.상태: issue-report.as-detail
- 지금: 칩 '시공 후 점검' · '점검하면 25,000원을 받아요' · 행 '보증 기간 · 내년 11월 8일'.
- 제안: 보증 밖 표본이면 보증 끝난 날을 과거로 '보증 끝난 날 · 2026년 11월 1일'. 값 이름은 '보증 끝나는 날', 연도는 '내년' 대신 숫자로.
- 이유: 사전 '보증 안이면 보증 점검 · 정산 없음' 과 부딪힌다. '기간' 이라면서 날짜 하나다.
- 근거: usability:정확성 · writing:원칙8 · ux-writing.project §2(시공 후 점검)
- 키 · 출처: 보증 행 라벨 · 표본 데이터

### fq-copy-20 · Major · 화면 모음(/) 안내 문구가 설계 문서 말투
- 화면.상태: 화면 모음 `/` (gallery — 캡처 없음, 데이터로 읽음)
- 지금
  - 화면 소개 = `screens.json` purpose 첫 문장 그대로: '…앱이 하는 일을 짧게 알려 준다(건너뛰기는 항상 보임)' · '…심사 진행 상황을 본다' · '…수락하면서 일시를 골라 예약을 확정한다' · '이수한 도어 종류 · 작업 범위를 확인하고…' · '시공 후 A/S 요청을 받아 일시를 정하고…' · '활동 지역 · 휴무 기간 · 알림 시간대 · 정산 계좌를 바꾸고 저장한다' · '서버가 앱 사용을 막거나…(…세션…)' · '안심번호 기반 메시지를 주고받는다'.
  - 화면 이름: '온보딩 (처음 열 때 3장)' · 'A/S · 문제 접수'(앱 상단 바는 '점검·문제 접수') · '일정(캘린더)'.
  - 안내 줄(`howLines`) 끝 마침표 3줄. 상태 칩 '휴무 바꾸기'(앱은 '쉬는 기간').
- 제안: 화면 모음 전용 소개를 `gallery.json` 에 해요체로 따로 둔다(screens.json 은 설계 문서로 둠). 예: 홈 '오늘 할 일과 새 주문을 한눈에 봐요' · 주문 미리보기 '받을 돈 · 거리 · 날짜를 보고 수락해요' · 교육 · 자격 '마친 교육과 시공할 수 있는 문을 확인해요' · 점검 · 문제 접수 '시공 후 점검 요청을 받고 방문 날짜를 정해요'. 화면 이름도 앱 상단 바 이름과 같게. 안내 줄 끝 마침표는 뺀다. '휴무 바꾸기' → '쉬는 기간 바꾸기'.
- 이유: 팀이 보는 첫 화면인데 설계 문서 반말과 사전 금지어(도어 · A/S · 일시 · 휴무 · 세션)가 그대로 보인다. 앱 안 이름과 달라 같은 화면인지 헷갈린다.
- 근거: writing:원칙2 · writing:원칙6 · ux-writing.project §2 · §4 · 마침표 예외(core §4.4)
- 키 · 출처: `design/04-build/gallery.json`(howLines · states) · `design/02-structure/screens.json`(name · purpose) · `src/lib/spec.ts` `screenPurpose`

---

### fq-copy-21 · Minor · '다시 시도' 와 오류 설명 세 가지
- 화면.상태: home.error 등 오류 상태 24곳
- 지금: 버튼 '다시 시도'(명사형 24곳 — 다른 다시 버튼은 '다시 보내기 · 다시 제출하기 · 다시 입력하기'). 설명은 '연결이 불안정할 수 있어요. 잠시 뒤 다시 시도해 주세요'(11) · '연결이 불안정해요. …'(1) · '인터넷 연결을 확인하고 다시 시도해 주세요'(1, 규칙 §5 사례).
- 제안: 버튼 '다시 불러오기'. 설명은 규칙 사례 하나로 '인터넷 연결을 확인하고 다시 불러와 주세요'.
- 근거: writing:원칙6 · ux-writing.project §4(버튼) · §5(오류)
- 키: `screens.*.error.retry` · `screens.*.error.description`

### fq-copy-22 · Minor · 무엇이 일어날지 모르는 버튼 이름
- login.code-sent '확인' → '로그인하기' · app-gate.maintenance '다시 확인하기' → '점검 끝났는지 확인하기' · app-gate.terms-decline-dialog '로그아웃'(옆 '회원 탈퇴하기' 와 꼴이 다름) → '로그아웃하기' · measure-flow.consent-waiting '다른 방법으로 받기' · '종이로 받기' → '다른 방법으로 동의 받기' · '종이로 동의 받기', '먼저 현장부터 확인하기' → '현장부터 확인하기' · measure-flow.dimension-warning '다시 재 보기' → '다시 재기' · offer-preview.success · measure/install submitted '작업 보러 가기' → '작업 상세 보기'(설명이 '작업 상세에서 확인할 수 있어요').
- 근거: writing:원칙5 · usability:예측가능성 · ux-writing.project §4

### fq-copy-23 · Minor · 기계적 상태 알약
- measure-flow.submit-confirm: 촬영 동의 · 현장 확인 · 치수 · 사진 · 제품 제안 · 견적 여섯 줄이 모두 '확인했어요' → 촬영 동의 '동의받았어요' · 사진 '5장 찍었어요' · 견적 '1,285,000원' 처럼 줄마다 결과를 말한다 (규칙 §5 '동의했어요 · 확인했어요 · 올렸어요').
- measure-flow.site-check-incomplete: 질문 넷('천장 보강이 필요한가요?' …) 사이에 첫 줄만 라벨 '벽 종류' → '벽은 어떤 종류인가요?'.
- 근거: ux-writing.project §5(상태 알약) · writing:원칙6

### fq-copy-24 · Minor · 띄어쓰기 · 기호 · 단위 흔들림
- '제안드려요'(job-detail.install-offer.task-description) ↔ '제안해 드려요' · '알려 드려요' 등 142곳 띄어 씀 → '제안해 드려요'
- 'QR 코드 보여주기'(11곳) · '물어보세요'(2곳) 붙여 씀 ↔ 나머지 보조용언 띄어 씀 → 한쪽으로
- 가운뎃점 붙임 '교육·자격'(마이 메뉴 · 교육 상단 바 · 홈 심사 목록 · 가입 보완) · '점검·문제 접수'(상단 바) ↔ 나머지 ' · ' 띄움 → ' · '
- 크기 '약 900×2100 mm'(작업 상세, 단위 앞 띄움) · '900 × 2100mm'(표본) ↔ '114mm예요'(치수 경고) → 단위는 붙여 씀
- 계좌 끝자리 · 거리: aria '{distance}킬로미터' ↔ '{distance}km' (fq-copy-26)
- 근거: core §4.2 · §4.4 · writing:원칙6

### fq-copy-25 · Minor · 설명이 낱말 사이에서 끊김
- install-flow.video '문을 열고 닫는 모습을 찍어 / 주세요. 소리는 녹음되지 않아요' · home.offline '…새 주문은 연결되면 알려 / 드려요' · support.default FAQ '…받는 돈을 볼 / 수 있어요' · measure-flow.offline-submit '…보내기 / 전까지…' · permission-guide.default '…주문을 놓치지 / 않고…' · measure-flow.quote '…자동으로 / 계산돼요'.
- 390 에서 이미 보조용언 · 의존명사 앞에서 끊긴다. 360 에서는 줄이 더 늘어날 자리다 (360 캡처 없음 — 직접 보지 못함).
- 제안: 두 문장 설명은 문장마다 한 줄로 끊고(`<br>` 대신 짧은 문장 둘), 한 문장은 짧게. 예: '문을 열고 닫는 모습을 찍어 주세요' / '소리는 녹음되지 않아요'.
- 근거: ui-detail:G · writing:원칙7

### fq-copy-26 · Minor · 접근성 이름(aria)
- 같은 행 종류가 '{time} {work}, {area}, {door}. 작업 보기' ↔ '…작업 상세 보기' → '작업 상세 보기' 하나로
- 값만 있는 이름 '{date}' · '{time}' → '11월 13일 금요일, 고르기' 처럼 누르면 일어날 일까지
- 모호한 끝말 '열어서 처리하기'(home 해야 할 일) · '{company} 대신 정하기' → '견적 보내러 가기' · '{company} 대신 수락할지 정하기'
- '{city} {district}, 아직 안 골랐어요. 누르면 추가돼요' ↔ '골랐어요. 누르면 빼요' → '누르면 골라요'
- 라벨형 '전체 {total}과정 중 {done}과정 이수' → '교육 {total}개 중 {done}개를 마쳤어요'
- '{area}, {distance}킬로미터' ↔ '주문 받을 거리, {distance}km' → 낭독은 '킬로미터' 로 통일
- 근거: ux-writing.project §5(행 접근성 이름) · writing:원칙6

### fq-copy-27 · Minor · '고르면 바로 확정돼요' · 주문 → 작업 이름 바뀜
- offer-preview.*.slot-sheet · job-detail.install-offer.install-slot-sheet · issue-report.*.as-slot-sheet: '고르면 고객에게 바로 예약이 확정돼요' — 실제로는 아래 버튼을 눌러야 확정된다 → '수락하면 고객에게 바로 예약이 확정돼요'. (규칙 §5 '고르면 … (고르는 시트)' 사례 자체를 다시 보자는 제안 — ux-writer 판단)
- offer-preview.success: 상단 '수락한 주문' · 본문 '이 작업으로' · 설명 '작업 상세에서' · 버튼 '작업 보러 가기' → 상단도 '수락한 작업' 또는 버튼 '작업 상세 보기'.
- 근거: writing:원칙8 · writing:원칙6

### fq-copy-28 · Minor · 지난 작업의 '가는 곳' · '방문 날짜'
- job-detail.quote-waiting · submit-pending · done: 이미 다녀왔는데 섹션 '가는 곳' + 버튼 '길찾기', 방문 일정 '방문 날짜 11월 12일' 이 실측 방문인지 시공 방문인지 없다.
- 제안: 지난 단계는 '실측한 날 11월 12일' · '시공한 날 11월 12일', 섹션 '작업한 곳'.
- 근거: writing:원칙8 · usability:이해가능성

### fq-copy-29 · Minor · 한 화면 두 번
- job-detail.install-offer: 상단 '14분 32초 남음' + 설명 아래 '14분 32초 안에 정해 주세요' → 아래 줄은 '시간이 지나면 다른 기사님께 넘어가요' 같은 결과로
- login.code-sent: 제목 '…인증번호를 입력해 주세요' + 타이머 '2분 41초 안에 입력해 주세요' → '2분 41초 남았어요'
- issue-report.as-detail: 칩 '시공 후 점검' + 제목 '시공 후 점검 요청이 왔어요' → 칩은 '보증 밖' 처럼 다른 정보로
- measure-flow.consent-waiting: 칩 '동의 확인 중' + 제목 '고객님이 확인하고 있어요'
- install-flow.video: 칩 '소리 녹음 꺼짐' + 설명 '소리는 녹음되지 않아요'
- 근거: ux-writing.project §5(같은 말 반복 피하기) · writing:원칙5

### fq-copy-30 · Minor · 동의 요청이 늘 '휴대폰으로 간다' 고 함
- measure-flow.default: '동의를 받아야 사진을 찍을 수 있어요. 요청은 고객님 휴대폰으로 가요' — 방법은 문자 · QR · 도움 · 종이 넷.
- 제안: '동의를 받아야 사진을 찍을 수 있어요. 문자 · QR · 종이 중 편한 방법으로 받아요'.
- 근거: writing:원칙8
- 키: `screens.measure-flow.default.description`

### fq-copy-31 · Minor · 보관 화면 그림이 성공 표시
- measure-flow.offline-submit: 제목 '견적을 보관해 둘까요?' 인데 그림은 초록 체크(견적 보냄 완료 그림과 같음).
- 제안: 보관 · 대기 그림(시계 · 상자)으로. 규칙 §5 '제출 대기 (성공 연출 없음)'.
- 근거: ux-writing.project §5 · usability:정확성 · llm-inferred

### fq-copy-32 · Minor · '운영팀 확인' 상태 표현 셋
- job-detail.flag-ops-check '운영팀이 확인하고 있어요' · 접힌 헤더 '운영팀 확인 중' · measure-flow/install-flow.*-stopped 알약 '운영팀 확인 중' · issue-report.default '운영팀이 보는 중'.
- 제안: 알약은 '운영팀 확인 중', 문장은 '운영팀이 확인하고 있어요' 로 두 꼴만.
- 근거: writing:원칙6
- 키: `screens.issue-report.*.status.watch`

### fq-copy-33 · Minor · 뜻이 바로 안 잡히는 낱말
- job-list.default 필터 버튼 '거르기' → '골라 보기'
- opk-camera.review '가려진 곳을 누르면 켜고 끌 수 있어요' → '가린 곳을 누르면 가림을 풀거나 다시 가려요'
- settlement-detail.default '빼는 돈' (설명 팝오버를 열어야 '미리 받은 실측비' 임을 앎) → '미리 받은 실측비' 처럼 무엇인지 이름으로
- 근거: writing:원칙3 · llm-inferred
- 키: `screens.job-list.default.filter-button` · `screens.opk-camera.review.description` · `screens.settlement-detail.*.row.deduction`

### fq-copy-34 · Minor · '서비스 점검' 과 '시공 후 점검'
- app-gate.maintenance '서비스를 점검하고 있어요 · …에 점검해요' — 앱 안에서 '점검' 은 시공 후 점검(사전 확정 용어)이다. 작업 목록 · 알림에서 '점검' 이 줄여 쓰인다.
- 제안: '앱을 고치는 중이에요 · 오늘 오후 11시 ~ 내일 오전 2시 동안 쓸 수 없어요' 처럼 '점검' 을 피한다 (판단은 ux-writer).
- 근거: writing:원칙6 · llm-inferred

### fq-copy-35 · Minor · 계좌 표기
- activity-settings.default '정산 계좌 · 신한 ···· 1234' — 규칙 §5 사례는 '{bank} · 끝자리 {last}'.
- 제안: '신한은행 · 끝자리 1234'.
- 근거: ux-writing.project §5

---

## 담당별 묶음 (참고)

- ux-writer (content.json): fq-copy-06 · 07 · 08 · 09(문구) · 10 · 11 · 12 · 14 · 15 · 16 · 17 · 18 · 21 · 22 · 23 · 24 · 26 · 27 · 28 · 29 · 30 · 32 · 33 · 34 · 35 — 사용자 결정이 먼저 필요한 것: 02(문 이름) · 09(새 주문 알림을 끌 수 있나)
- prototype-builder: 01 · 02 · 04 · 19(표본 데이터 `src/mocks/`) · 03(주소 안내 공용 키 · 상태별 표시) · 12 · 13(키 재사용) · 25(줄바꿈) · 31(그림) · 20(gallery.json)
- structure-builder: 20(screens.json name · purpose — 화면 모음이 그대로 읽음) · 09(정책)
