# 전면 점검 ① 작동 · UX 흐름 · 사용성

- 점검일 2026-11-11 · 검수: ux-auditor · 대상: 로컬 dev 서버 http://localhost:5331 (코드 해시 sha256:0f3a58d51757… — measure 기록과 같음) · 화면 390×844 (터치 켜짐)
- 방법
  1. **전수 눌러 보기(크롤)** — `design/04-build/routes.json` 의 313칸을 하나씩 열고, 보이는 누르는 요소(버튼 · 줄 · 칩 · 탭 · 입력 · 하단 탭 · 뒤로) 1,335개를 **매번 새로 연 화면에서 하나씩** 눌러 반응(이동 · 시트/창 열림 · 닫힘 · 화면 바뀜 · 반응 없음 · 콘솔 오류)을 적었다. 시트 · 창이 열리면 그 안의 요소 355개도 하나씩 눌렀다. 원본 기록: `design/05-review/full-qa/flow-click-crawl.json`
  2. **시나리오 걷기** — `flows.md` F0~F17 을 "앱처럼 시작"(스플래시)부터 실제 클릭 · 입력으로 이어 갔다. 막힌 곳은 그 다음 상태를 `?state=` 로 직접 열어 뒤쪽도 확인했다. 단계 화면: `design/05-review/full-qa/shots/flow-*.png`
  3. **수치** — 터치 영역 · 겹침은 `measure` 로 쟀다 (`design/04-build/evidence/fq-flow-*--audit.json`). 크롤 표의 크기(폭×높이)는 참고값.
- 한계: "반응 없음" 판정은 누른 뒤 0.8초 안에 주소 · 열린 창 · 글자 · 선택 표시가 그대로인 경우다. 시트 안 라디오(은행 · 기간 등)는 선택 표시가 같은 클래스라 크롤이 "반응 없음"으로 잘못 적어, 해당 칸은 손으로 다시 확인한 것만 지적에 올렸다. 외부 앱 연결(전화 · 스토어 · 기기 설정)은 프로토타입이라 실제 연결을 요구하지 않고 "누른 표시가 있는가"만 봤다.

---

## 요약

| 심각도 | 수 |
|---|---|
| Critical | 7 |
| Major | 16 |
| Minor | 13 |
| 합계 | 36 |

### 작동 안 되는 기능 목록 (눌러도 안 되는 것)

| 기능 | 어디 | 증상 | 지적 |
|---|---|---|---|
| 실측 진행 전체 (동의 → 현장 확인 → 치수 → 사진 → 제안 → 견적 → 보내기) | measure-flow 27칸 | 주 버튼 · [뒤로] 전부 반응 없음. 1단계에서 못 나아가고 못 나감 | fq-flow-01 |
| 시공 진행 · A/S 처리 전체 (수량 확인 → 사진 → 영상 → 완료 제출) | install-flow 46칸 | 주 버튼 · [뒤로] 전부 반응 없음 | fq-flow-02 |
| OPK 카메라 (셔터 · 닫기 · 다시 찍기 · 이 사진 쓰기 · 녹화 끝내기) + 카메라로 가는 길 | opk-camera 10칸 · 사진 단계 | 전부 반응 없음. 앱 어디서도 카메라가 안 열림 | fq-flow-03 |
| 오늘 일정 → [도착했어요] · 할 일 카드 · 알림 → 해당 상태 | home · notifications · settlement · job-list → job-detail 등 | 앱 안 이동이 상태를 버려 항상 '방문 예정(11월 14일)' 기본 화면으로 감. [도착했어요]에 닿을 길 없음 | fq-flow-04 |
| 고객에게 전화 | job-detail 41칸 | 실측 시작 · 정산 · 알림함 · 작업 목록 등 엉뚱한 화면으로 이동하거나 반응 없음 | fq-flow-05 |
| 시공 제안 수락 · 기업 대신 수락 | job-detail install-offer · company-install-offer | 날짜 고르고 확정해도 시트만 닫히고 그대로 / 대신 수락 버튼 반응 없음 | fq-flow-06 |
| 종이 동의 · 촬영 거부 · 서면 기록 확인 창 | measure-flow · install-flow 10칸 | [돌아가기] · [확정] · Esc 모두 안 닫힘 — 창에 갇힘 | fq-flow-07 |
| 새 주문 날짜 '11월 13일' 칸 | offer-preview (화면 · 시트) | 칸 가운데 · 윗부분을 누르면 선택 안 됨 | fq-flow-08 |
| 작업 포기 (사유 2개) | job-detail | '거리가 너무 멀어요' · '그 밖의 사정' → [다음] 누르면 시트만 닫히고 포기 안 됨 | fq-flow-10 |
| 확정 버튼이 결과 없이 닫히기만 함 | 일정 변경 요청 · 답변 · 고객 부재 접수 · 시공 넘기기 · 다른 날짜 제안 · 파손 신고 · 이번 방문 처리 · 실측/시공 중단 · 보증 밖 확인 요청 · 기간/월/거르기 적용 | 상태 변화 · 결과 안내 없음 | fq-flow-11 |
| 제출 실패 [다시 보내기] | job-detail 제출 실패 3종 | 작업 목록으로 튕김, 다시 보냈다는 표시 없음 | fq-flow-12 |
| 길찾기 | job-detail 49칸 전부 | 반응 없음 | fq-flow-15 |
| 고객 채팅 · 내 기록 보기 진입 | job-detail | 버튼 자체가 없음 → chat · record-view 도달 불가 | fq-flow-14 |
| 로그아웃 | my-page company · new-master · offline | 반응 없음 | fq-flow-19 |
| 앱 설정 알림 스위치 (줄 누름) | app-settings | 줄을 눌러도 안 바뀜, 52×32 스위치만 반응 | fq-flow-21 |

### 시나리오별 진행 결과

| 흐름 | 결과 | 막힌 곳 |
|---|---|---|
| F0 앱 시작 · 온보딩 · 로그인 | 끝까지 감 (스플래시 → 온보딩 → 로그인 → 인증 → 권한 → 홈) | 로그인 화면 약관 링크 안 열림(fq-flow-24) · 온보딩 뒤로 시 처음부터(fq-flow-27) |
| F1 새 주문 수락 | 끝까지 감 | 13일 칸 선택 안 됨(fq-flow-08) · 완료 화면 날짜 틀림(fq-flow-09) · fail-resting [주문 다시 받기] → 홈(보던 주문으로 안 돌아옴, fq-flow-35) |
| F2 방문 날 도착 | **막힘** | 오늘 일정 → '방문 예정' 화면, [도착했어요] 없음(fq-flow-04) · 길찾기 무반응(fq-flow-15) |
| F3 실측 · 견적 보내기 | **막힘** | 실측 1단계에서 진행 불가(fq-flow-01) · 카메라 못 엶(fq-flow-03) · 동의 창 갇힘(fq-flow-07) |
| F4 시공 제안 수락 | **막힘** | 확정해도 그대로(fq-flow-06) · 넘기기 결과 없음(fq-flow-11) |
| F5 시공 · 완료 제출 | **막힘** | install-flow 진행 불가(fq-flow-02) |
| F6 가입 · 심사 | 끝까지 가지만 길이 틀림 | 개인사업자가 '소속 기업' 단계로 · 교육/계좌 건너뜀(fq-flow-16) · 약관 우회(fq-flow-17) · 심사 중인데 승인된 홈(fq-flow-18) |
| F7 정산 확인 | 부분 | 보류 건 → 보류 사유 없는 기본 상세(fq-flow-04) · [의견 쓰기] → 목록(fq-flow-13) · [정산 문의하기] 없음(fq-flow-26) · 기간 선택 적용 안 됨(fq-flow-11) |
| F8 A/S 접수 · 처리 | 수락까지 감, 처리 **막힘** | as-detail → 날짜 → 수락 완료 → 작업 상세는 됨. 이후 install-flow 막힘(fq-flow-02) |
| F9 활동 설정 · 교육 | 끝까지 감 | 지역 저장 · 나가기 확인 · 은행 선택 · 교육 신청 동작. 저장 뒤 요약 숫자 안 바뀜(fq-flow-33) |
| F10 일정 · 작업 찾기 | 부분 | 이동은 되나 상태 없음(fq-flow-04) · 월 선택 적용 안 됨(fq-flow-11) |
| F11 작업 포기 | **막힘(사유 3개 중 2개)** | fq-flow-10 |
| F12 일정 변경 | **결과 없음** | 보내기 · 답변 모두 닫히기만(fq-flow-11) |
| F13 분쟁 · 운영팀 문의 | 부분 | [의견 쓰기] · [운영팀에 문의하기] → 점검·문제 접수 목록(fq-flow-13). 의견 폼을 직접 열면 제출은 됨 |
| F14 앱 설정 · 탈퇴 | 끝까지 감 | 스위치 줄 누름 무반응(fq-flow-21) · 탈퇴 뒤 뒤로 가면 탈퇴 화면 다시 열림(fq-flow-20) |
| F15 운영팀 문의 · 공지 | 끝까지 감 | 알림함 설정 아이콘 없음(fq-flow-25) |
| F16 고객 채팅 · 내 기록 | **진입 불가** | fq-flow-14 (직접 열면 채팅 보내기 · 빠른 문구 · 사진 크게 보기는 동작) |
| F17 부재 · 중단 · 취소 | **결과 없음** | 부재 접수 · 실측 중단 · 시공 중단 모두 닫히기만(fq-flow-11) |

### 문제 없이 확인된 것
- 모션 도중 입력 막힘 없음 — 화면 이동 50ms · 150ms · 300ms 뒤, 탭 전환 80ms 뒤 바로 눌러도 시트가 열림. 크롤 1,646회 누름 중 대기 중앙값 75ms · 최대 776ms (`flow-click-crawl.json` 의 waited).
- 하단 탭 5개 · 상단 종(알림) · 마이 메뉴 7줄 · 앱 설정 줄 · 공지 · 운영팀 문의(쓰기 → 보냄) · 교육 신청 · 활동 지역/쉬는 기간/알림 시간/계좌 편집 · 나가기 확인 창 · 저장 토스트 · 로그아웃 확인 창(개인 기본 상태) · 탈퇴(사유 → 확인 → 완료 → 로그인) · 권한 안내 · 앱 사용 안내 5종 버튼은 정상 이동.
- 페이지 오류(pageerror) 0건. 콘솔 오류는 `?state=error` 칸의 의도된 500 응답과 문구 키 누락(fq-flow-29)뿐.

### 공통 원인 (prototype-builder 참고 — 고칠 방향은 각 지적에)
- **A. 앱 안 이동이 상태를 버린다** — `src/lib/nav.ts` 의 `go(screen)` 이 `?state=` 없이 `/{screen}` 만 연다(주석: "정상 흐름은 기본 시나리오"). 그래서 어떤 카드 · 알림 · 줄을 눌러도 도착 화면은 늘 default. → fq-flow-04 · 09 · 13 · 22
- **B. 시안 부품(b2)으로 만든 실측 · 시공 · 카메라 화면에 누름 처리가 없다** — `src/ui/b2/MeasureFlow.tsx` 의 `bar(t("next-step"))` 처럼 onClick 없이 그린 주 버튼, `TopBar back` 의 onClick 없는 뒤로, `StepTop onBack` 이 토스트만 띄움, `Dlg` 확인 창 버튼 무처리. → fq-flow-01 · 02 · 03 · 07
- **C. job-detail 의 누름 처리 대체 경로** — `press()` 가 이름표에 없는 행동을 `flowNextScreen` 으로 보내 '고객에게 전화'가 그 상태의 다음 화면(실측 · 정산 등)으로 간다. 시트 확정은 `onConfirm` 이 give-up-confirm 하나만 처리한다. → fq-flow-05 · 06 · 10 · 11 · 12

---

## 지적

> 형식: id · 화면.상태 · 심각도 · 근거 태그 · 문제 · 재현 순서 · 증거 · 고칠 방향 · 담당

### Critical

#### fq-flow-01 · measure-flow 전 상태 · Critical
- 근거: `prd`(핵심 과업 3 실측 · 견적) · `pyramid-1` · `usability:반응성` · `usability:오류회복성`
- 문제: 실측 진행 화면의 주 버튼이 모두 반응 없음 — [현장 확인하러 가기] · [먼저 현장부터 확인하기] · [다음] · [남은 크기 입력하기] · [다시 재 보기] · [사진 찍으러 가기] · [견적 보내기] · [새 금액으로 보내기] · [보관해 두기] · [작업 보러 가기] · [작업 상세 보기] · [다시 시도]. 상단 [뒤로]도 반응 없음(치수 단계는 '저장됐어요' 토스트만 뜨고 머묾). 동의 요청에서 문자 보내기를 마쳐도 `consent-waiting` 으로 넘어가지 않고 1단계 그대로. 실측을 시작하면 **앞으로도 뒤로도 못 간다**(기기 뒤로만 가능).
- 재현: 1) `/job-detail?state=arrival-day` 2) [도착했어요] → measure-flow 1단계 3) [촬영 동의 요청하기] → [문자로 보내기] → 번호 입력 → [문자 보내기] → 1단계 그대로 4) `/measure-flow?state=site-check` 에서 [다음] → 그대로 5) `/measure-flow?state=submit-confirm` 에서 [견적 보내기] → 그대로 6) 아무 단계에서 상단 [뒤로] → 그대로
- 증거: `shots/flow-f3-05-sms-sent.png` · `flow-f3-10-sitecheck-after-next.png` · `flow-f3-12-after-send-quote.png` · `flow-f3-13-dimensions-back.png` · `flow-click-crawl.json` (measure-flow.* 27칸: 주 버튼 kind=none)
- 고칠 방향: 단계마다 주 버튼이 `flows.md` F3 · F3-b~d 의 다음 상태로 바뀌게 연결(동의 결과 → site-check → dimensions → photos → proposal → quote → submit-confirm → submitted → job-detail). 상단 [뒤로]는 이전 단계(첫 단계면 작업 상세)로, 입력이 있으면 저장 안내 후 이동. 사진 칸 · [사진 찍으러 가기]는 opk-camera 로.
- 담당: prototype-builder

#### fq-flow-02 · install-flow 전 상태(시공 · A/S) · Critical
- 근거: `prd`(핵심 과업 5 시공 완료 제출 · A/S 처리) · `pyramid-1` · `usability:반응성`
- 문제: 시공 · A/S 처리 화면의 주 버튼이 모두 반응 없음 — [제품 확인하러 가기] · [이상 없어요, 다음] · [다음] · [사진 찍으러 가기] · [시공 완료 제출] · [점검 완료 제출] · [이 동의로 촬영하기] · [먼저 증상부터 확인하기] · [파손 신고하기] · [작업 상세로 가기] · [작업 보러 가기] · [보관해 두기]. 상단 [뒤로]도 46칸 모두 반응 없음. 사진 줄('정면 찍었어요' 등)도 눌러도 카메라가 안 열림.
- 재현: 1) `/job-detail?state=install-arrival-day` → [도착했어요] → install-flow 1단계 2) [이상 없어요, 다음] → 그대로 3) `/install-flow?state=submit-confirm` → [시공 완료 제출] → 그대로 4) `/install-flow?state=as-note` → [다음] → 그대로
- 증거: `shots/flow-f5-02-after-submit.png` · `flow-click-crawl.json` (install-flow.* 46칸)
- 고칠 방향: fq-flow-01 과 같은 방식으로 F5 · F5-b~d · F8 · F8-b 의 다음 상태 연결. 뒤로 · 사진 줄 · 카메라 연결 포함.
- 담당: prototype-builder

#### fq-flow-03 · opk-camera 전 상태 + 사진 단계 진입 · Critical
- 근거: `prd`(실측 · 시공 촬영) · `pyramid-1` · `usability:오류회복성`(닫기 불가)
- 문제: 카메라 화면의 [사진 찍기](셔터) · [닫기] · [다시 찍기] · [이 사진 쓰기] · [녹화 끝내기] · [설정 열기] · [기기 저장 공간 열기] · [돌아가기] 모두 반응 없음. **닫기도 안 되어 카메라 화면에서 나갈 수 없다.** 또 앱의 어떤 버튼도 opk-camera 로 이동하지 않는다(크롤 이동 목적지에 opk-camera 0건).
- 재현: 1) `/opk-camera` 2) [사진 찍기] → 그대로 3) 왼쪽 위 [닫기] → 그대로 4) `/measure-flow?state=photos-incomplete` 에서 [천장 사진 찍으러 가기] → 카메라 안 열림
- 증거: `shots/flow-f3-14-camera-shutter.png` · `flow-f3-15-camera-close.png` · `flow-f3-11-photos-after-camera-btn.png` · `flow-click-crawl.json`
- 고칠 방향: 사진 단계 → 카메라(모달 전환) → 처리 중 → 확인(review) → [이 사진 쓰기]로 사진 칸 채우고 돌아오기. [닫기]는 항상 원래 단계로.
- 담당: prototype-builder

#### fq-flow-04 · home.* · notifications.default · settlement.on-hold · job-list.* → 도착 화면 · Critical
- 근거: `prd`(핵심 과업 2 방문 날 도착) · `pyramid-1` · `usability:정확성` · `usability:예측가능성`
- 문제: 앱 안 이동이 항상 도착 화면의 기본 상태를 연다. 그래서
  - 홈 '오늘 일정 · 오전 9시 실측 · 2시간 뒤 시작' → 작업 상세 '11월 14일 토요일 방문 예정이에요'(누를 행동 없음). **[도착했어요]가 있는 화면에 클릭으로 닿을 길이 없다** → F2 → F3 → F5 전부 시작 불가.
  - 할 일 '일정 변경 요청에 답해 주세요' · '견적을 아직 보내지 못했어요' → 같은 '방문 예정' 화면(답변 · 다시 보내기 버튼 없음). '서류를 보완해 주세요' → 가입 첫 화면(보완 화면 아님).
  - 알림 '일정 변경 요청이 왔어요' · '견적 결과가 나왔어요' → 같은 '방문 예정' 화면.
  - 정산 '보류' 건 → 보류 사유 · [의견 쓰기]가 없는 기본 정산 상세.
  - 작업 목록의 어떤 줄(진행 중 · 완료 · 포기)도 같은 '방문 예정' 화면.
- 재현: 1) "앱처럼 시작" → 로그인 → 홈 2) '오늘 일정' 줄 → 작업 상세 3) [도착했어요] 없음 확인 / 홈 할 일 2번째 줄 · `/settlement?state=on-hold` 보류 줄도 같은 방식
- 증거: `shots/flow-f2-01-today-to-jd.png` · `flow-f12-03-todo-reschedule-to-jd.png` · `flow-f7-02-hold-row.png` · `flow-click-crawl.json` (home.default todo-row → /job-detail, 상태 없음)
- 고칠 방향: 누른 카드 · 알림 · 줄이 가리키는 작업의 상태를 들고 이동(예: 오늘 일정 → arrival-day, 일정 변경 할 일 → flag-reschedule, 제출 실패 할 일 → submit-failed, 보류 줄 → settlement-detail on-hold, 서류 보완 → signup-review needs-fix). 공통 원인 A.
- 담당: prototype-builder

#### fq-flow-05 · job-detail 41칸 '고객에게 전화' · Critical
- 근거: `pyramid-1` · `pyramid-2` · `usability:예측가능성` · `prd`(현장 고객 연락)
- 문제: '고객에게 전화' 버튼이 전화 창을 여는 곳은 default · install-scheduled · as-scheduled 3칸뿐. 나머지는 **엉뚱한 화면으로 이동**한다 — arrival-day → 실측 시작(measure-flow), install-arrival-day · as-arrival-day → 시공/A/S 처리 시작, done · as-done → 정산, submit-pending → 알림함, cancelled · quote-expired · abandoned · install-offer-expired → 작업 목록, measuring → 내 기록, flag-ops-check → 운영팀 문의, flag-dispute → 문제 접수. 그 밖의 칸은 반응 없음. 도착 날 고객에게 연락하려다 실측이 시작되는 오작동.
- 재현: 1) `/job-detail?state=arrival-day` 2) [고객에게 전화] → measure-flow 로 이동
- 증거: `shots/flow-f2-03-arrival-before-call.png` → `flow-f2-04-after-call-button.png` · `flow-click-crawl.json` (job-detail.* call-button)
- 고칠 방향: 전화 버튼은 모든 상태에서 call-popover(안심번호)만 연다. 끊긴 상태면 이유와 함께 비활성. 공통 원인 C.
- 담당: prototype-builder

#### fq-flow-06 · job-detail.install-offer · company-install-offer · Critical
- 근거: `prd`(핵심 과업 4 시공 제안 수락) · `pyramid-1` · `usability:반응성`
- 문제: [시공 수락하고 날짜 고르기] → 날짜 고름 → [확정]을 눌러도 시트만 닫히고 제안 화면 그대로(install-accepting · install-scheduled 로 안 감, 안내도 없음). 기업 소속 [대신 수락하고 날짜 고르기]는 누르면 시트도 안 열린다.
- 재현: 1) `/job-detail?state=install-offer` 2) [시공 수락하고 날짜 고르기] 3) 11월 23일 고름 4) 확정 → 그대로 / `/job-detail?state=company-install-offer` 에서 [대신 수락하고 날짜 고르기] → 반응 없음
- 증거: `shots/flow-f4-01-install-accept-after.png` · `flow-f4-02-install-accept-after2.png` · `flow-f4-04-company-accept.png`
- 고칠 방향: 확정 → install-accepting(버튼 안 진행 표시) → install-scheduled. 기업 소속도 같은 시트(대신 수락 문구). 공통 원인 C(onConfirm).
- 담당: prototype-builder

#### fq-flow-07 · measure-flow · install-flow 확인 창 10칸 · Critical
- 근거: `usability:오류회복성` · `pyramid-1` · `law:피츠`
- 문제: 종이 동의 확인 창(consent-paper-dialog)의 [돌아가기] · [종이로 받기], 촬영 거부 창(consent-decline-dialog)의 [돌아가기] · [서면으로 기록하기]가 모두 반응 없고 Esc · 바깥 누름으로도 닫히지 않는다. **창이 뜨면 새로 고침 말고는 빠져나갈 수 없다.** 해당: measure-flow consent-waiting · photos-consent-pending · offline-consent, install-flow consent-waiting · photos-consent-pending · offline-consent · as-consent-waiting · as-photos-consent-pending · as-consent-reused (그리고 같은 창을 쓰는 default 의 방법 시트 경로).
- 재현: 1) `/measure-flow?state=consent-waiting` 2) [종이로 받기] → 창 열림 3) [돌아가기] → 그대로 4) Esc → 그대로
- 증거: `shots/flow-f3-07-paper-dialog.png` · `flow-f3-08-paper-dialog-after-back.png` · `flow-click-crawl.json` (consent-paper-dialog 안쪽 kind=none)
- 고칠 방향: [돌아가기]는 창 닫기, 확정은 다음 상태(종이 동의 기록 · written-record)로. 모든 확인 창은 Esc · 기기 뒤로로 닫힘.
- 담당: prototype-builder

### Major

#### fq-flow-08 · offer-preview.default · company (화면 · 날짜 시트) · Major
- 근거: `prd`(핵심 과업 1) · `law:피츠` · `usability:행동유도성` · `ui-detail:H`
- 문제: 고객 희망 날짜 3칸 중 **겹치는 일정이 없는 유일한 날 '11월 13일'** 칸의 가운데와 윗부분을 누르면 선택되지 않는다. 바로 위 '11월 12일' 칸의 숨은 겹침 안내 글(높이 0 · 투명)이 아래로 넘쳐 13일 칸을 덮고 누름을 가로챈다. 13일 칸은 아래 끝 몇 px 만 반응한다. 화면 · 수락 시트 둘 다 같다. 기사는 겹치는 날을 고르게 되거나 수락을 못 한다고 느낀다.
- 재현: 1) 홈 → 새 주문 2) [수락하고 방문 날짜 고르기] 3) 시트에서 '11월 13일 금요일' 칸 가운데를 누름 → 선택 안 됨, 확정 버튼 '날짜를 골라 주세요' 비활성 그대로
- 증거: `design/05-review/full-qa/probe-slot-hit.json` (13일 칸 가운데 · 위 → insideButton=false · 맞은 요소는 12일 칸 안 글자, 화면 · 시트 둘 다) · 측정: `design/04-build/evidence/fq-flow-slot--offer-preview--default--audit.json` (13일 칸 y 458.6 · 높이 56 / 12일 겹침 안내 상자 y 446.6 · 높이 0 · 불투명도 0) · `shots/flow-f1-02b-slot-picked.png` · `flow-f1-02d-sheet-s2-hit.png`
- 고칠 방향: 접힌 안내 글은 넘치지 않게 가리고(overflow 숨김) 접힌 동안 누름을 받지 않게. 안내는 그 날을 골랐을 때만 펼침.
- 담당: prototype-builder

#### fq-flow-09 · offer-preview.success · job-detail.default · Major
- 근거: `usability:정확성` · `pyramid-2`
- 문제: 날짜가 화면마다 다르다. 시트에서 '11월 14일'을 골라 수락했는데 완료 화면은 '11월 13일 금요일 방문으로 수락했어요', 이어진 작업 상세는 '11월 14일 토요일 방문 예정'. 홈 '오늘 일정 · 오전 9시 실측(12일)'을 눌러도 작업 상세는 '11월 14일'. 시공 제안 남은 시간도 홈은 '1200분 남음', 작업 상세는 '14분 28초 남음'(24시간 제안).
- 재현: 1) 홈 → 새 주문 → 시트에서 14일 → 확정 → 완료 화면 날짜 확인 2) [작업 보러 가기] → 날짜 확인 / 홈 '정자동 시공 제안이 왔어요 · 1200분 남음' → 상세 오른쪽 위 남은 시간 확인
- 증거: `shots/flow-f1-02c-sheet-picked.png` · `flow-f1-04-success.png` · `flow-f1-05-job-detail.png` · `flow-f2-01-today-to-jd.png` · `flow-f4-01-install-accept-after.png`
- 고칠 방향: 고른 날짜를 완료 화면 · 작업 상세까지 들고 간다. 표본 데이터의 같은 작업은 같은 날짜 · 같은 마감을 쓴다. '1200분'은 '20시간'으로(문구 형식은 ux-writer 확인).
- 담당: prototype-builder (남은 시간 표기 형식은 ux-writer)

#### fq-flow-10 · job-detail.default · install-scheduled (give-up-sheet) · Major
- 근거: `usability:반응성` · `usability:사전방지성` · `prd`(F11 작업 포기)
- 문제: 포기 사유 3개 중 '거리가 너무 멀어요' · '그 밖의 사정이 있어요'를 고르고 [다음]을 누르면 시트만 닫히고 확인 창 없이 끝 — 포기되지 않고 아무 안내도 없다. 반대로 '일정이 맞지 않아요'는 고르는 순간 [다음]을 누르기도 전에 되돌릴 수 없는 확인 창이 뜬다(선택을 다시 볼 틈이 없음).
- 재현: 1) `/job-detail` → [이 작업 포기하기] 2) '거리가 너무 멀어요' → [다음] → 시트 닫힘 · 변화 없음 3) 다시 열어 '일정이 맞지 않아요' 누름 → 곧바로 확인 창
- 증거: `shots/flow-f11-01-giveup-distance.png` · `flow-f11-02-giveup-next.png` · `flow-click-crawl.json` (give-up-reason-schedule → give-up-confirm-dialog)
- 고칠 방향: 사유는 고르기만 하고, [다음]을 눌렀을 때 어떤 사유든 give-up-confirm 창 → 확정하면 abandoned. 공통 원인 C.
- 담당: prototype-builder

#### fq-flow-11 · 여러 화면 확정 버튼 · Major
- 근거: `usability:반응성` · `usability:변화제시성` · `prd`(F4-b · F12 · F17 · F5-b · F8-b)
- 문제: 아래 확정 버튼은 누르면 시트 · 창만 닫히고 상태도 안 바뀌고 결과 안내(토스트 · 다음 화면)도 없다. 기사는 보냈는지 알 수 없다.
  - job-detail: 일정 변경 [변경 요청 보내기](reschedule-sheet) · 답변 [가능해요] · [어려워요](reschedule-reply-sheet) · 고객 부재 [운영팀에 알리기](no-show-sheet) · 시공 [넘기기](pass-confirm-dialog) · 요청 취소 [요청 취소](reschedule-cancel-dialog)
  - offer-preview: 다른 날짜 [제안하고 수락하기](propose-sheet)
  - measure-flow: 실측 중단 [중단하기](stop-measure-sheet) / install-flow: 시공 중단 [중단하기](stop-install-sheet) · 파손 [신고하기](damage-report-sheet) · 이번 방문 처리 [선택하기](visit-handling-sheet) · 보증 밖 [선택하기](ops-check-handling-sheet)
  - settlement 기간 [이 기간 보기] · schedule 월 [이 달 보기] · job-list [적용하기] — 고른 기간 · 달 · 거르기가 화면에 반영되지 않음(제목 '2026년 11월' · '11월' 그대로)
- 재현: 예) `/job-detail` → [일정 변경 요청] → 17일 → [변경 요청 보내기] → 시트 닫힘, 화면 그대로 / `/settlement` → [2026년 11월] → 지난 달 → [이 기간 보기] → 제목 그대로
- 증거: `shots/flow-f12-01-after-reschedule-send.png` · `flow-f12-02-after-reply.png` · `flow-f17-01-after-noshow.png` · `flow-f4-03-after-pass.png` · `flow-f1-07-after-propose.png` · `flow-f17-02-after-stop-measure.png` · `flow-f17-03-after-stop-install.png` · `flow-f5-01-after-damage-report.png` · `flow-f7-01-period-after.png` · `flow-f10-03-month-after.png`
- 고칠 방향: 확정마다 flows 의 다음 상태로(reschedule-requested · 답변 뒤 진행 카드 · flag-ops-check · install-offer-expired · measure-stopped · install-stopped · damage-reported · damage-hold · as-hold), 머무는 화면이면 결과 토스트. 기간 · 달 · 거르기는 제목과 목록에 반영.
- 담당: prototype-builder

#### fq-flow-12 · job-detail.submit-failed · install-submit-failed · as-submit-failed · Major
- 근거: `usability:오류회복성` · `usability:반응성` · `prd`(pc-43 그 자리에서 다시 올림)
- 문제: 제출 실패의 주 행동 [다시 보내기]를 누르면 작업 목록으로 이동한다. 다시 보냈다는 진행 표시 · 결과가 없고, 실패한 작업 화면도 떠난다.
- 재현: 1) `/job-detail?state=submit-failed` 2) [다시 보내기] → /job-list
- 증거: `flow-click-crawl.json` (job-detail.submit-failed resend-submit → /job-list)
- 고칠 방향: 그 자리에서 버튼 안 진행 표시 → submit-pending(또는 성공 시 quote-waiting · confirm-waiting) 으로 바뀌고 결과를 알린다.
- 담당: prototype-builder

#### fq-flow-13 · job-detail.default · flag-ops-check · flag-dispute · settlement-detail.on-hold · Major
- 근거: `usability:예측가능성` · `prd`(F13 · F15-6 · F7-b)
- 문제: [운영팀에 문의하기]가 운영팀 문의(support)가 아니라 '점검·문제 접수' 목록(issue-report default)으로 간다. [의견 쓰기](분쟁 · 정산 보류)도 의견 쓰는 폼(opinion-form)이 아니라 같은 목록으로 가서, 어디서 의견을 쓰는지 찾을 수 없다. 문의 유형 · 작업이 미리 채워지지도 않는다.
- 재현: 1) `/job-detail?state=flag-dispute` → [의견 쓰기] → 문제 접수 목록 2) `/job-detail` → [운영팀에 문의하기] → 같은 목록
- 증거: `flow-click-crawl.json` (contact-ops · write-opinion → /issue-report)
- 고칠 방향: 운영팀 문의 → support inquiry-form(유형 · 작업 미리 채움), 의견 쓰기 → issue-report opinion-form.
- 담당: prototype-builder

#### fq-flow-14 · job-detail 전 상태 → chat · record-view · Major
- 근거: `prd`(작업 상세 · F16) · `usability:대체성`
- 문제: 작업 상세에 [채팅] 버튼과 '내 기록' 줄의 [내 기록 보기]가 없다('내가 남긴 기록 · 아직 남긴 기록이 없어요'만 모든 상태에 고정). 앱 어디서도 고객 채팅 · 내 기록 보기로 가는 길이 없다(크롤 이동 목적지에 chat 0건 · record-view 는 잘못된 전화 버튼 1건뿐). 채팅 화면 자체(보내기 · 빠른 문구)는 직접 열면 동작한다.
- 재현: `/job-detail?state=measuring` 등 아무 상태 → 채팅 · 내 기록 보기 버튼 없음
- 증거: `shots/flow-f12-01-after-reschedule-send.png`(작업 상세 아래쪽 '내가 남긴 기록') · `flow-f16-02-chat-sent.png` · `flow-click-crawl.json`
- 고칠 방향: 고객 · 주소 영역에 [채팅](끊김이면 비활성 + 이유), 기록이 있는 상태(실측 중 · 견적 대기 · 시공 · 완료 · A/S)에 '내 기록' 줄 → record-view.
- 담당: prototype-builder (문구 키가 없으면 ux-writer)

#### fq-flow-15 · job-detail 49칸 '길찾기' · Major
- 근거: `prd`(핵심 과업 2 이동) · `usability:반응성`
- 문제: [길찾기]가 모든 상태에서 반응 없음(누른 표시 · 안내 없음).
- 재현: `/job-detail?state=arrival-day` → [길찾기] → 변화 없음
- 증거: `flow-click-crawl.json` (directions-button kind=none 49칸)
- 고칠 방향: 지도 앱 선택 시트나 '지도 앱을 열어요' 안내 등 누른 결과를 보인다(프로토타입은 안내 토스트로도 충분).
- 담당: prototype-builder

#### fq-flow-16 · signup-review.default → business → company-member · Major
- 근거: `prd`(가입 · 입점 심사) · `usability:정확성`
- 문제: 가입 첫 화면에 '개인사업자 / 기업 소속' 고르는 곳이 없다. 사업자 서류를 올려 확인이 끝나면 개인사업자인데도 '소속 기업을 확인해요 · 정산은 기업이 받아서 계좌를 알려 주지 않아도 돼요'(5단계 중 3단계)로 건너뛴다 — 교육 · 자격(2단계)과 정산 계좌 단계가 빠진 채 지역 → 제출 확인으로 간다. 계좌 없이 심사 신청이 된다.
- 재현: 1) 로그인에서 01000000000 → 인증번호 받기 → [가입 시작하기] 2) [모두 동의해요] → [동의하고 계속하기] → [시작하기] 3) 사업자등록증 [카메라로 찍기] · 번호 입력 → [다음] 4) 확인 중 뒤 '소속 기업을 확인해요' 5) [다음] → 활동 지역 → 제출 확인
- 증거: `shots/flow-f6-04-default.png` · `flow-f6-07-after-business.png` · `flow-f6-08-step-after-verify.png` · `flow-f6-09.png` · `flow-f6-10.png`
- 고칠 방향: default 에서 유형 선택 → 개인사업자: business → verifying → training → account → region → confirm / 기업 소속: company-member → training → region → confirm.
- 담당: prototype-builder

#### fq-flow-17 · signup-review.terms → legal-doc → 뒤로 · Major
- 근거: `prd`(필수 약관 동의) · `usability:기억성`
- 문제: 약관 단계에서 [보기]로 약관 전문을 열고 뒤로 오면 약관 단계가 아니라 가입 첫 화면(default)으로 돌아온다. **필수 약관에 동의하지 않고 가입을 계속할 수 있다.**
- 재현: 1) 가입 약관 단계 2) 첫 [보기] → 약관 전문 3) 상단 [뒤로] → '가입' 첫 화면, [시작하기] 활성
- 증거: `shots/flow-f6-01-terms.png` · `flow-f6-02-legal.png` · `flow-f6-03-back-from-legal.png`
- 고칠 방향: 약관 전문에서 돌아오면 약관 단계와 체크 상태를 그대로 복원(공통 원인 A 와 같은 곳).
- 담당: prototype-builder

#### fq-flow-18 · signup-review.reviewing → home · Major
- 근거: `usability:정확성` · `prd`(승인 전 주문 알림 없음)
- 문제: 심사 요청 뒤 [홈으로]를 누르면 승인 전 홈(심사 카드 · [남은 할 일])이 아니라 **승인된 기사의 홈**(새 주문 · 수락 가능, 정산 금액)이 열린다. 승인 결과의 [홈으로 가기]와 구분되지 않는다.
- 재현: `/signup-review?state=confirm` → [심사 요청하기] → [홈으로] → 홈 '새 주문이 왔어요'
- 증거: `shots/flow-f6-14-after-submit.png` · `flow-f6-15-next.png` (비교: `flow-f6-16-home-pre.png`)
- 고칠 방향: 심사 중 → home pre-approval, 승인 → home default.
- 담당: prototype-builder

#### fq-flow-19 · my-page.company · new-master · offline · Major
- 근거: `pyramid-1` · `usability:반응성` · `prd`(로그아웃)
- 문제: 기업 소속 · 신규 기사 · 끊김 상태의 마이에서 [로그아웃] 줄이 반응 없다(확인 창도 안 뜸). 기본 · 보내지 못한 제출 상태에서만 동작.
- 재현: `/my-page?state=company` → [로그아웃] → 변화 없음
- 증거: `shots/flow-f0-20-company-logout.png` · `flow-click-crawl.json` (logout-button kind=none 3칸)
- 고칠 방향: 모든 상태에서 logout-dialog(보내지 못한 제출이 있으면 logout-pending-dialog). 끊김이면 '연결되면 로그아웃' 등 이유를 보인다.
- 담당: prototype-builder

#### fq-flow-20 · 로그아웃 · 탈퇴 뒤 기기 뒤로 · Major
- 근거: `usability:예측가능성` · `pyramid-2`(신뢰 · 보안)
- 문제: 로그아웃 → 로그인 화면에서 기기 뒤로를 누르면 **로그인된 마이 화면**이 다시 열린다. 탈퇴 완료 → [처음으로 가기] → 로그인 화면에서 뒤로를 누르면 탈퇴 화면이 다시 열린다.
- 재현: 1) 홈 → 마이 → [로그아웃] → [로그아웃] 2) 로그인 화면에서 기기 뒤로 → /my-page
- 증거: `shots/flow-f0-21-after-logout.png` · `flow-f0-22-back-after-logout.png` · `flow-f14-07-after-done.png` · `flow-f14-08-back-after-withdraw.png`
- 고칠 방향: 로그아웃 · 탈퇴 · 세션 만료로 로그인에 갈 때는 이동 기록을 바꿔(replace) 뒤로 가도 앞 화면이 안 열리게.
- 담당: prototype-builder

#### fq-flow-21 · app-settings.default · home.* (오늘 주문 받기) · Major
- 근거: `law:피츠` · `usability:행동유도성` · `prd`(현장 장갑 · 한 손)
- 문제: 알림 스위치 줄(제목 · 설명 포함 350×72)을 눌러도 바뀌지 않고, 오른쪽 스위치 52×32 만 반응한다. 홈 '오늘 주문 받기'도 스위치 52×32 만 누름 영역. 높이 32 는 44 에 못 미쳐 장갑 낀 손으로 맞히기 어렵다.
- 재현: `/app-settings` → '정산' 줄 글자 부분 누름 → 스위치 그대로 / 스위치 자체 누름 → 바뀜
- 증거: 측정: `design/04-build/evidence/fq-flow-touch-switch--app-settings--default--audit.json` (줄 350×72 · 스위치 52×32) · `design/04-build/evidence/fq-flow-touch-rest--home--default--audit.json` (52×32) · `shots/flow-f14-10-switch.png` · `flow-f14-12-switch-thumb.png`
- 고칠 방향: 줄 전체를 스위치의 누름 영역으로(줄 누름 = 토글), 홈 토글도 문구 포함 줄 전체 또는 44 이상.
- 담당: prototype-builder

#### fq-flow-22 · home.offline 등 끊김 화면 → 다음 화면 · Major
- 근거: `prd`(데이터 끊김 현장 · pc-01 · pc-02) · `usability:정확성`
- 문제: 끊김 상태 화면에서 카드를 누르면 도착 화면이 연결된 상태로 열린다. 예: 홈(끊김) → 새 주문 → [수락하고 방문 날짜 고르기]가 활성(끊김이면 '연결되면 수락할 수 있어요' 비활성이어야 함). 끊김 → 작업 상세도 끊김 배너 없이 열린다. 기사는 수락 · 제출이 된 줄 안다.
- 재현: `/home?state=offline` → 새 주문 줄 → offer-preview 기본(수락 버튼 활성)
- 증거: `shots/flow-f2-10-home-offline.png` · `flow-f2-11-offline-to-offer.png`
- 고칠 방향: 연결 상태는 화면 이동과 무관하게 유지(앱 전체 상태). 공통 원인 A.
- 담당: prototype-builder

#### fq-flow-23 · install-flow.as-consent-reused · Major
- 근거: `prd`(pc-49 이전 동의 재사용) · `usability:반응성`
- 문제: 주 행동 [이 동의로 촬영하기]가 반응 없고, 보조 [새로 동의 받기] → 방법 시트에서 '종이로 받기' · '고객님이 휴대폰을 쓰기 어려워요'를 누르면 시트만 닫히고 아무 일도 없다(다른 상태에서는 확인 창이 열림). [이번엔 사진 없이] 창은 fq-flow-07 처럼 갇힌다.
- 재현: `/install-flow?state=as-consent-reused` → [새로 동의 받기] → [종이로 받기] → 시트 닫힘, 변화 없음
- 증거: `flow-click-crawl.json` (install-flow.as-consent-reused)
- 고칠 방향: 다른 동의 화면과 같은 겹침 화면을 열고, [이 동의로 촬영하기]는 as-before-photos 로.
- 담당: prototype-builder

### Minor

#### fq-flow-24 · login.default · Minor
- 근거: `prd`(F0-5b) · `usability:행동유도성`
- 문제: 하단 '이용약관 · 개인정보 처리방침' 안내가 글자만 있고 눌러도 약관이 열리지 않는다.
- 재현: `/login` → 하단 약관 문구 누름 → 변화 없음 (크롤 누름 요소 목록에도 없음)
- 증거: `shots/flow-f0-08-login.png` · `flow-click-crawl.json` (login.default 누름 요소 3개)
- 고칠 방향: 두 문서 이름을 링크로 → legal-doc, 돌아오면 입력 유지.
- 담당: prototype-builder

#### fq-flow-25 · notifications.default · Minor
- 근거: `prd`(F15-12) · `usability:단축성`
- 문제: 알림함 상단에 설정 아이콘이 없어 알림 설정(app-settings)으로 바로 갈 수 없다.
- 재현: `/notifications` → 상단에 [뒤로] · [모두 읽음]만
- 증거: `shots/flow-f10-01-notifications.png`
- 고칠 방향: 상단 오른쪽 설정 아이콘(44 이상) → app-settings.
- 담당: prototype-builder

#### fq-flow-26 · settlement-detail.default · Minor
- 근거: `prd`(F7-b 5단계) · `usability:대체성`
- 문제: 금액이 예상과 다를 때 쓰는 보조 [정산 문의하기]가 없다(누름 요소: 빼는 돈 · 도움말 · 작업 보기뿐).
- 재현: `/settlement-detail` → 하단까지 스크롤
- 증거: `flow-click-crawl.json` (settlement-detail.default)
- 고칠 방향: 보조 [정산 문의하기] → support inquiry-form(유형 · 정산 건 미리 채움).
- 담당: prototype-builder (문구 키가 없으면 ux-writer)

#### fq-flow-27 · onboarding · login.splash · Minor
- 근거: `usability:기억성` · `prd`(온보딩은 기기에서 한 번만)
- 문제: 온보딩 3장에서 기기 뒤로 → 스플래시가 다시 돌고 온보딩 1장부터. 뒤로를 계속 눌러도 스플래시 ↔ 온보딩을 돌아 앱을 못 나간다. 또 "앱처럼 시작"할 때마다 온보딩이 다시 뜬다(본 표시를 남기지 않음).
- 재현: "앱처럼 시작" → [다음] 2번 → 기기 뒤로 → 스플래시 → 온보딩 1장
- 증거: `shots/flow-f0-05-onb3.png` · `flow-f0-07-onb-back.png`
- 고칠 방향: 장 넘김은 화면 안 상태로, 스플래시는 이동 기록에 남기지 않음(replace). 본 표시 저장.
- 담당: prototype-builder

#### fq-flow-28 · login.code-sent · Minor
- 근거: `usability:단축성` · `prd`(한 손 · 장갑)
- 문제: 인증번호를 보낸 뒤 인증번호 칸에 포커스가 가지 않아 칸을 한 번 더 눌러야 입력된다(문자 자동 채움 속성 one-time-code 는 있음).
- 재현: 로그인 → 번호 입력 → [인증번호 받기] → 바로 숫자 입력 → 칸 비어 있음
- 증거: `shots/flow-f0-10-code-sent.png` (walk 기록: 넘어간 뒤 포커스 BODY)
- 고칠 방향: code-sent 진입 시 인증번호 칸에 자동 포커스.
- 담당: prototype-builder

#### fq-flow-29 · job-detail 45칸 · Minor
- 근거: `usability:일반화 가능성` · `llm-inferred`
- 문제: 작업 상세를 열 때마다 콘솔 오류 `[content] 없는 키: screens.job-detail.{상태}.give-up-sheet.reason.schedule · distance · other` 가 3~12번 찍힌다(포기 시트가 없는 상태에서도 사유 이름을 미리 계산). 화면에는 안 보이지만 실제 문구 누락을 가려 찾기 어렵게 한다.
- 재현: `/job-detail?state=arrival-day` 열고 콘솔 확인
- 증거: `flow-click-crawl.json` (loadErrors)
- 고칠 방향: 포기 시트가 있는 상태에서만 사유 문구를 읽거나 default 키로 대체.
- 담당: prototype-builder

#### fq-flow-30 · 터치 영역 44 미만 · Minor
- 근거: `law:피츠` · `prd`(현장 장갑) · `ui-detail:H`
- 문제: 아래 누름 영역이 44 에 못 미친다.
  - chat: [보내기] 64.3×36 · [빠른 문구] 81.6×36 · 입력 칸 168×21 — 측정: `design/04-build/evidence/fq-flow-touch-chat--chat--default--audit.json`
  - notifications 알림별 더보기 40×40 · 필터 칩 높이 40 — 측정: `design/04-build/evidence/fq-flow-touch-noti--notifications--default--audit.json`
  - settlement [지급 기준 보기] 40×40 — 측정: `design/04-build/evidence/fq-flow-touch-info--settlement--default--audit.json` / settlement-detail [빼는 돈이 뭐예요?] 40×40 — 측정: `design/04-build/evidence/fq-flow-touch-help--settlement-detail--default--audit.json`
  - notices 분류 칩 59.7×40 — 측정: `design/04-build/evidence/fq-flow-touch-tabs--notices--default--audit.json`
  - activity-settings 지역 칩 73.5×40 · 고른 지역 140.7×40 · 알림 시간 칩 87.4×40 — 측정: `design/04-build/evidence/fq-flow-touch-chips--activity-settings--region-edit--audit.json` · `fq-flow-touch-time--activity-settings--notify-edit--audit.json` (쉬는 날 칩도 높이 40 — 크롤 기록)
- 재현: 각 화면에서 해당 요소
- 고칠 방향: 보이는 크기는 두고 누름 영역(패딩 · 가상 영역)을 44 이상으로. 채팅 보내기 · 빠른 문구는 현장 사용이 잦아 우선.
- 담당: prototype-builder

#### fq-flow-31 · 외부 연결 · 보기 버튼 무반응 · Minor
- 근거: `usability:반응성`
- 문제: 누른 표시가 없는 버튼 — app-gate [업데이트하기] · permission-guide.denied · app-settings.push-blocked [기기 설정 열기] · opk-camera [설정 열기] · [기기 저장 공간 열기] · record-view [보낸 견적 보기] · 작동 영상 줄 · issue-report 의견 [사진 추가] · training 이수 줄. 프로토타입이라 실제 연결은 없어도 되지만 눌렀는지 알 수 없다.
- 재현: `/app-gate` → [업데이트하기] → 변화 없음
- 증거: `flow-click-crawl.json`
- 고칠 방향: '스토어를 열어요' 같은 안내 토스트나 해당 겹침 화면을 연다. 보기 줄은 꺾쇠를 없애거나 상세를 연다.
- 담당: prototype-builder

#### fq-flow-32 · withdraw.default (withdraw-reason-sheet) · Minor
- 근거: `usability:사전방지성` · `law:힉스`
- 문제: 탈퇴 사유를 누르는 즉시 '되돌릴 수 없어요' 확인 창이 뜬다. 시트의 [다음](sheet-confirm)은 비활성인 채 쓰이지 않는다. 장갑으로 잘못 누른 사유도 바로 확정 단계로 간다(확인 창이 있어 실제 탈퇴는 막힘).
- 재현: `/withdraw` → [탈퇴하기] → '주문이 적어요' 누름 → 확인 창
- 증거: `shots/flow-f14-04b-reason-few.png`
- 고칠 방향: 사유 고름 → [다음] → 확인 창(포기 시트와 같은 규칙으로 통일 — fq-flow-10).
- 담당: prototype-builder

#### fq-flow-33 · activity-settings.region-edit → default · Minor
- 근거: `usability:변화제시성`
- 문제: 지역을 하나 더 골라 저장('활동 지역을 저장했어요' 토스트)한 뒤 설정 화면 요약이 '분당구 정자동 외 2곳' 그대로다(3곳 저장).
- 재현: `/activity-settings` → 활동 지역 → 중원구 → [저장하기] → 돌아온 요약 확인
- 증거: `shots/flow-f9-03-region-save.png`
- 고칠 방향: 저장한 값으로 요약 갱신.
- 담당: prototype-builder

#### fq-flow-34 · home.default (오늘 주문 받기 끔) · Minor
- 근거: `usability:변화제시성` · `usability:정확성`
- 문제: '오늘 주문 받기'를 끄면 토스트('오늘은 쉬어요. 새 주문 알림은 멈춰요')는 뜨지만 홈에 '새 주문이 왔어요' 카드가 그대로 남아 눌러 수락 화면까지 간다. 토스트가 할 일 카드를 가린다.
- 재현: `/home` → 오른쪽 위 토글 누름
- 증거: `shots/flow-f1-10-rest-toggle.png`
- 고칠 방향: 끄면 home resting 모양(새 주문 영역을 쉬는 중 안내로)으로 바꾸고 [다시 받기] 되돌리기를 둔다.
- 담당: prototype-builder

#### fq-flow-35 · offer-preview.fail-resting · Minor
- 근거: `prd`(F1-b 3단계) · `usability:기억성`
- 문제: '쉬는 중이라 못 받음'에서 [주문 다시 받기]를 누르면 보던 주문으로 돌아가지 않고 홈으로 간다. 주문을 다시 찾아야 한다.
- 재현: `/offer-preview?state=fail-resting` → [주문 다시 받기] → /home
- 증거: `flow-click-crawl.json`
- 고칠 방향: 주문 받기를 켠 뒤 같은 주문(offer-preview default, 마감 지났으면 expired)으로.
- 담당: prototype-builder

#### fq-flow-36 · 오류 상태 [다시 시도] · Minor
- 근거: `usability:반응성` · `usability:오류감지성`
- 문제: home · schedule · settlement · settlement-detail · notices · chat · record-view · withdraw · measure-flow · install-flow 의 error 상태에서 [다시 시도]를 누르면 진행 표시 없이 그대로다. 프로토타입 시나리오상 다시 실패하는 것은 맞지만, 다시 시도했는지 알 수 없다(다른 화면은 다시 불러오며 화면이 바뀜).
- 재현: `/settlement?state=error` → [다시 시도] → 변화 없음
- 증거: `flow-click-crawl.json` (retry kind=none)
- 고칠 방향: 누르면 불러오는 중(버튼 안 진행 표시)을 거쳐 다시 오류 · 성공을 보인다. 실측 · 시공 오류는 B(fq-flow-01 · 02)와 함께.
- 담당: prototype-builder

---

## 증거 파일
- 전수 크롤 원본: `design/05-review/full-qa/flow-click-crawl.json` (313칸 · 요소별 kind · 이동 주소 · 열린 창 · 콘솔 오류 · 크기)
- 날짜 칸 누름 판정: `design/05-review/full-qa/probe-slot-hit.json`
- 측정(measure): `design/04-build/evidence/fq-flow-slot--offer-preview--default--audit.json` · `fq-flow-touch-*--audit.json` 8개 (+ 같은 이름 .png)
- 단계 화면: `design/05-review/full-qa/shots/flow-f{흐름}-{순서}-*.png` 119장
- 점검 스크립트(다시 돌릴 때): `design/05-review/full-qa/flow-crawl.cjs`(전수 누름 · 인자: 결과 파일 경로) · `flow-walk.cjs`(시나리오 걷기 · 인자: 단계 JSON) — 코드 · 계약은 건드리지 않음
