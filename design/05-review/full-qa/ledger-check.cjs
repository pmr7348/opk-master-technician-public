// 표본 원장(src/mocks/ledger.ts) 불변식 검사 + 원장에서 만든 화면 응답이 원장과 같은지 대조.
// 개발 서버 없이 돈다 (node 24 가 .ts 를 직접 읽는다).   사용: node design/05-review/full-qa/ledger-check.cjs
// 결과: design/05-review/full-qa/ledger-check.json · ledger-jobs.json(cells-check 의 작업 표본 JOBS 원본)
// 불변식
//  L1 같은 집 주소는 한 작업 계열만(실측 → 시공 → 점검 · 문 종류 · 수량은 집에 붙음 · 시공일 ≤ 점검일) · 주소 중복 없음
//  L2 지난 일 날짜 ≤ 오늘(11.12) · 앞으로 일은 ≥ 오늘
//  L3 점검 보증 안/밖 = 시공일 + 보증 기간과 방문일 비교 · 화면 응답의 보증 날짜도 같다
//  L4 진행 중 건수 ≤ 수락 한도 · 한도 값이 화면(max · 활동 설정 limit)과 같다 · 철회 화면의 진행 중 수와 같다
//  L5 교육 이수일 ≤ 그 문 종류 첫 시공일 · 시공한 문 종류마다 이수 교육 있음 · 새 주문이 요구하는 교육은 교육 목록 · 신청 표본에 있음
//  L6 알림 금액 · 시각 = 해당 정산 줄 (입금 · 예정 · 보류)
//  L7 실측 기록 문 수 = 그 작업의 문 수 · 값 = measure-flow 입력값
//  L8 정산: 금액 = 총액 − 수수료 − 빼는 돈 · 목록 · 상세 · 완료 줄 · pick 금액 · 합계 · 홈 · 마이 합계가 항목 합과 같다
//  L9 업체 소속 정산 줄은 업체용 상태로만 열리고 금액을 보이지 않는다(DR-33)
//  L10 상태 → 작업 상세 응답(주소 · 문 · 작업 종류 · 방문일 · 단계)이 원장 작업과 같다 · 새 주문 · 수락 날짜 · 겹침이 원장과 같다
//  L11 작업 상세 '이 작업으로 받는 돈' = 원장 값(받을 돈이 없는 상태 · 업체 상태는 null = 칸 없음) · 상태 키에 row.payout 이 없으면 칸 없음 · 같은 값이 위쪽 정산 표시와 같다
//  L12 주소 숨김 = 방문일 − 1일 > 오늘 · 같은 작업은 모든 상태에서 같은 규칙
//  L13 알림 · 쉬는 기간의 작업 참조가 원장에 있음(알림 지역 ∈ 원장 작업 · 견적 소식 날짜 순서 · 이전 알림은 최근 순 · 쉬는 날 겹침 = 원장 작업 날짜)
//  L15 알림 줄 → 상세(작업 id · 상태 · 지역) · 점검 수락 → 상세(보증 안 · 업체 · 보증 밖의 집 · 돈 칸)
//  L14 점검 단계 날짜 = 원장 asked · 접수 내역 날짜 · 점검 상태의 요청 내용 = 점검 증상(원장)
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const ROOT = "~/Downloads/OPK Installation Technician";
const imp = (f) => import(pathToFileURL(path.join(process.env.MOCKS || path.join(ROOT, "src/mocks"), f)).href);

(async () => {
  const L = await imp("ledger.ts");
  const D = await imp("data.ts");
  const B2 = await imp("b2data.ts");
  const bad = [];
  const fail = (id, msg) => bad.push(`${id} · ${msg}`);
  const J = L.JOBS, H = L.HOUSES;
  const num = (s) => Number(String(s).replace(/[^0-9-]/g, ""));
  const key = ([m, d]) => m * 100 + d;
  const todayK = key(L.TODAY);
  const ymdK = ([y, m, d]) => y * 10000 + m * 100 + d;
  const todayY = 2026 * 10000 + todayK;
  const set = (k, v) => { globalThis.location = { search: v ? `?${k}=${v}` : "" }; };
  set("pick", "");

  // L1 같은 집
  const addr = {};
  for (const [id, h] of Object.entries(H)) { if (addr[h.address]) fail("L1", `주소 중복 ${h.address} (${addr[h.address]} · ${id})`); addr[h.address] = id; }
  const order = { 실측: 0, 시공: 1, 점검: 2 };
  const byHouse = {};
  for (const [id, j] of Object.entries(J)) (byHouse[j.house] ??= []).push([id, j]);
  for (const [hid, list] of Object.entries(byHouse)) {
    list.sort(([, a], [, b]) => key(a.visit) - key(b.visit));
    for (let i = 1; i < list.length; i++) {
      const [ia, a] = list[i - 1], [ib, b] = list[i];
      if (order[b.work] < order[a.work]) fail("L1", `${hid}: ${ia}(${a.work} ${a.visit}) 다음 ${ib}(${b.work} ${b.visit}) — 작업 계열 순서가 거꾸로`);
    }
    for (const w of ["실측", "시공"]) if (list.filter(([, x]) => x.work === w).length > 1) fail("L1", `${hid}: 같은 집에 ${w} 작업이 둘 이상 (${list.filter(([, x]) => x.work === w).map(([i]) => i)}) — 한 집은 한 작업 계열`);
    // 점검은 그 집의 시공이 끝난 뒤(집의 시공일 또는 같은 집 시공 작업)
    for (const [id, j] of list) if (j.work === "점검") {
      const h = H[hid];
      const inst = list.find(([, x]) => x.work === "시공" && key(x.visit) <= key(j.visit));
      if (!h.installed && !inst) fail("L1", `${id}: 점검인데 ${hid} 에 시공 기록이 없음`);
      if (h.installed && ymdK(h.installed) > ymdK([2026, ...j.visit])) fail("L1", `${id}: 점검일 ${j.visit} < 시공일 ${h.installed}`);
    }
    // 시공 작업이 있는 집에 집의 installed 가 따로 있으면 모순(한 번만 시공)
    if (H[hid].installed && list.some(([, x]) => x.work === "시공")) fail("L1", `${hid}: installed(${H[hid].installed}) 와 시공 작업이 둘 다 있음`);
  }

  // L2 날짜
  for (const [id, j] of Object.entries(J)) {
    const past = j.list === "done" || j.list === "gave-up" || id === "d5" || id === "asIn" || id === "asPast";
    if (past && key(j.visit) > todayK) fail("L2", `${id}: 지난 일인데 방문일 ${j.visit} > 오늘`);
    if (j.list === "ongoing" && key(j.visit) < todayK) fail("L2", `${id}: 진행 중인데 방문일 ${j.visit} < 오늘`);
    if (j.list === "done" || id === "d5") for (const s of j.steps) if (key(s) > todayK) fail("L2", `${id}: 완료 단계 날짜 ${s} > 오늘`);
    if (j.asked && key(j.asked) > todayK) fail("L2", `${id}: 접수일 ${j.asked} > 오늘`);
    if (j.steps.some((s, i) => i && key(s) < key(j.steps[i - 1]))) fail("L2", `${id}: 단계 날짜 순서가 거꾸로 ${JSON.stringify(j.steps)}`);
    if (key(j.steps[0]) > key(j.visit) && j.work !== "시공") fail("L2", `${id}: 예약일 > 방문일`);
  }
  for (const [id, h] of Object.entries(H)) if (h.installed && ymdK(h.installed) > todayY) fail("L2", `${id}: 시공한 날 ${h.installed} > 오늘`);
  for (const [id, p] of Object.entries(L.PAYS)) {
    if (p.paidDate && key(p.paidDate) > todayK) fail("L2", `${id}: 지급일 ${p.paidDate} > 오늘`);
    if (p.status === "scheduled" && p.payDate && key(p.payDate) <= todayK && p.payDate[0] === 11) fail("L2", `${id}: 지급 예정일 ${p.payDate} 이 오늘 이전`);
    if (key(J[p.job].visit) > todayK) fail("L2", `${id}: 정산인데 작업 ${p.job} 이 오늘 뒤`);
  }
  for (const c of L.COURSES) if (c.done && key(c.done) > todayK) fail("L2", `${c.id}: 이수일 ${c.done} > 오늘`);
  if (key(L.TRAINING_APPLIED.day) <= todayK) fail("L2", `교육 신청일이 오늘 이전`);

  // L3 보증
  const end = (h) => ymdK([h.installed[0] + L.WARRANTY_YEARS, h.installed[1], h.installed[2]]);
  for (const [id, j] of Object.entries(J)) if (j.work === "점검") {
    const h = H[j.house];
    const inWar = ymdK([2026, ...j.visit]) <= end(h);
    if (j.warranty !== (inWar ? "in" : "out")) fail("L3", `${id}: 보증 ${j.warranty} ≠ 시공일 ${h.installed} + ${L.WARRANTY_YEARS}년 기준 ${inWar ? "in" : "out"}`);
    const st = j.state;
    if (/warranty/.test(st) !== (j.warranty === "in") && /^as-done/.test(st)) fail("L3", `${id}: 상태 ${st} ↔ 보증 ${j.warranty}`);
  }
  // 상태 as-done(보증 밖) → asNow(out) · as-done-warranty → asIn(in)
  if (J[L.ruleFor("as-done").sample].warranty !== "out") fail("L3", "as-done 상태가 보증 밖 작업을 가리키지 않음");
  if (J[L.ruleFor("as-done-warranty").sample].warranty !== "in") fail("L3", "as-done-warranty 상태가 보증 안 작업을 가리키지 않음");
  const iss = D.screenView("issue-report", "as-detail").data;
  const issW = D.screenView("issue-report", "as-detail-warranty").data;
  const lab = (s) => { const m = String(s).match(/(\d{4})년 (\d{1,2})월 (\d{1,2})일/); return m ? ymdK([+m[1], +m[2], +m[3]]) : 0; };
  if (!(lab(iss.as.warrantyDate) < todayY)) fail("L3", `issue-report.as-detail 보증 끝난 날 ${iss.as.warrantyDate} 가 오늘 뒤`);
  if (!(lab(issW.asWarranty.warrantyDate) > todayY)) fail("L3", `issue-report.as-detail-warranty 보증 끝날 ${issW.asWarranty.warrantyDate} 가 오늘 이전`);
  if (lab(iss.as.installed) !== ymdK(H[J.as13.house].installed)) fail("L3", `as-detail 시공한 날 ${iss.as.installed} ≠ 집 ${H[J.as13.house].installed}`);
  if (iss.as.door !== L.doorOf(J.as13)) fail("L1", `as-detail 문 ${iss.as.door} ≠ ${L.doorOf(J.as13)}`);

  // L4 한도
  const jl = D.screenView("job-list", "default").data;
  if (jl.ongoing.length > L.ACCEPT_LIMIT) fail("L4", `진행 중 ${jl.ongoing.length}건 > 수락 한도 ${L.ACCEPT_LIMIT}`);
  if (jl.ongoing.length !== L.ONGOING_JOBS.length) fail("L4", "작업 목록 진행 중 수 ≠ 원장");
  const sv = D.screenView("offer-preview", "fail-limit");
  if (sv.vars.max !== L.ACCEPT_LIMIT) fail("L4", `fail-limit 한도 ${sv.vars.max} ≠ ${L.ACCEPT_LIMIT}`);
  if (D.screenView("activity-settings", "default").data.limit !== L.ACCEPT_LIMIT) fail("L4", "활동 설정의 수락 한도 ≠ 원장");
  const wd = D.screenView("withdraw", "blocked").data;
  if (wd.jobs !== jl.ongoing.length) fail("L4", `철회 화면 진행 중 ${wd.jobs} ≠ 목록 ${jl.ongoing.length}`);
  const sch = D.screenView("schedule", "default").data;
  const schedIds = Object.values(sch.byDay).flat().map((x) => x.id).sort();
  const expectIds = Object.entries(J).filter(([, j]) => j.list === "ongoing" || j.list === "done").map(([id]) => id).sort();
  if (JSON.stringify(schedIds) !== JSON.stringify(expectIds)) fail("L4", `일정 줄 ${schedIds} ≠ 원장 진행 · 완료 ${expectIds}`);

  // L5 교육
  const firstInstall = {};
  for (const j of Object.values(J)) if (j.work === "시공") { const d = H[j.house].door; if (!firstInstall[d] || key(j.visit) < key(firstInstall[d])) firstInstall[d] = j.visit; }
  const firstMeasure = Math.min(...Object.values(J).filter((j) => j.work === "실측" || j.steps.length > 1).map((j) => key(j.work === "실측" ? j.visit : j.steps[1])));
  for (const c of L.COURSES) {
    if (c.done && c.door && firstInstall[c.door] && key(c.done) > key(firstInstall[c.door])) fail("L5", `${c.name} 이수일 ${c.done} > 첫 ${c.door} 시공일 ${firstInstall[c.door]}`);
    if (c.done && !c.door && key(c.done) > firstMeasure) fail("L5", `${c.name} 이수일 ${c.done} > 첫 실측일 ${firstMeasure}`);
  }
  for (const d of Object.keys(firstInstall)) if (!L.COURSES.some((c) => c.door === d && c.done)) fail("L5", `${d} 시공을 했는데 이수한 교육이 없음`);
  const tr = D.screenView("training", "default").data;
  const need = L.requiredTraining();
  if (!tr.todo.some((c) => c.name === `${need} 교육`)) fail("L5", `새 주문이 요구하는 교육 '${need} 교육' 이 교육 목록(아직 안 받은)에 없음`);
  if (tr.applied.course !== `${need} 교육` && !tr.todo.some((c) => c.name === tr.applied.course)) fail("L5", "교육 신청 표본이 아직 안 받은 교육이 아님");
  const need2 = D.screenView("offer-preview", "fail-skill");
  if (need2.vars.training !== need) fail("L5", `fail-skill 교육 '${need2.vars.training}' ≠ '${need}'`);
  if (!need2.data.door.startsWith(L.trainingTodo()[0].door)) fail("L5", `fail-skill 주문 문 ${need2.data.door} ≠ 요구 교육의 문 ${L.trainingTodo()[0].door}`);
  if (L.myVisits().some((v) => key(v.day) === key(L.TRAINING_APPLIED.day))) fail("L5", "교육 신청일이 시공 일정과 겹침");
  if (Object.values(J).some((j) => key(j.visit) === key(L.TRAINING_APPLIED.day))) fail("L5", "교육 신청일에 작업이 있음");
  if (tr.door !== L.COURSES.filter((c) => c.done && c.door).map((c) => c.door).join(" · ")) fail("L5", "시공 가능 문 ≠ 이수 교육");

  // L6 알림
  const ns = D.screenView("notifications", "default").data.items;
  const byKind = (k) => ns.find((n) => n.kind === k);
  for (const [k, ev] of [["settlement", "scheduled"], ["settlement-paid", "paid"], ["settlement-hold", "hold"]]) {
    const n = byKind(k), p = L.PAYS[L.NOTIF_EVENTS[ev].pay];
    if (!n) { fail("L6", `알림 ${k} 없음`); continue; }
    if (n.amount !== L.netText(L.NOTIF_EVENTS[ev].pay)) fail("L6", `알림 ${k} 금액 ${n.amount} ≠ 정산 ${L.netText(L.NOTIF_EVENTS[ev].pay)}`);
    const st = { scheduled: "scheduled", paid: "paid", hold: "hold" }[ev];
    if (p.status !== st) fail("L6", `알림 ${k} ↔ 정산 상태 ${p.status}`);
    if (k === "settlement-paid" && n.time !== `${L.daysAgo(p.paidDate)}일`) fail("L6", `입금 알림 시각 ${n.time} ≠ 지급일 ${p.paidDate} (${L.daysAgo(p.paidDate)}일 전)`);
    if (k === "settlement-hold" && n.time !== `${L.daysAgo(p.holdSince)}일`) fail("L6", `보류 알림 시각 ${n.time} ≠ 보류 시작 ${p.holdSince}`);
  }
  // 정산 화면에 같은 금액이 있다
  const sl = D.screenView("settlement", "default").data.list;
  for (const k of ["settlement", "settlement-paid"]) { const n = byKind(k); if (n && !sl.some((p) => p.amount === n.amount)) fail("L6", `알림 ${k} 금액 ${n.amount} 이 정산 목록에 없음`); }

  // L7 실측 기록
  const rec = D.screenView("record-view", "default").data;
  const job = J[L.MEASURE_RECORD_JOB], h = H[job.house];
  if (rec.dimensions.length !== 3 * h.count) fail("L7", `실측 기록 치수 ${rec.dimensions.length}줄 ≠ 문 ${h.count}짝 × 3 위치`);
  rec.dimensions.forEach((x, i) => { const k = ["top", "middle", "bottom"][i % 3]; if (String(x.width) !== B2.measureData.dims[`${k}-width`] || String(x.height) !== B2.measureData.dims[`${k}-height`]) fail("L7", `실측 기록 ${x.point} ${x.width}×${x.height} ≠ measure-flow 입력값`); });
  if (job.work !== "실측") fail("L7", "실측 기록의 작업이 실측이 아님");
  if (L.doorOf(job) !== D.screenView("job-detail", "measuring").data.door) fail("L7", "실측 기록 작업의 문 ≠ job-detail.measuring 문");

  // L8 정산
  let sumS = 0, sumP = 0, sumH = 0;
  for (const [id, p] of Object.entries(L.PAYS)) {
    const net = p.gross - L.feeOf(p) - p.deduction;
    if (net !== L.netOf(p)) fail("L8", `${id}: 계산 불일치`);
    if (p.deduction && !p.item) fail("L8", `${id}: 빼는 돈이 있는데 항목 이름이 없음`);
    if (!p.deduction && p.item) fail("L8", `${id}: 빼는 돈이 0 인데 항목이 있음`);
    if (p.status === "scheduled") sumS += net; else if (p.status === "paid") sumP += net; else sumH += net;
    const row = sl.find((x) => x.id === id);
    if (!row || num(row.amount) !== net) fail("L8", `${id}: 정산 목록 금액 ${row && row.amount} ≠ ${net}`);
    const st = { scheduled: "default", paid: "paid", hold: "on-hold" }[p.status];
    set("pick", id);
    const det = D.screenView("settlement-detail", st).data;
    set("pick", "");
    const g = num(det.gross), f = num(det.fee), dd = det.deduction ? num(det.deduction) : 0;
    if (g + f + dd !== net) fail("L8", `${id}: 상세 총액 ${det.gross} + 수수료 ${det.fee} + 빼는 돈 ${det.deduction} ≠ 받을 돈 ${net}`);
    if (num(det.amount) !== net) fail("L8", `${id}: 상세 금액 ${det.amount} ≠ ${net}`);
    if (Math.abs(f) !== Math.round(g * 0.15)) fail("L8", `${id}: 수수료가 ${L.FEE_RATE}% 가 아님`);
    if (det.jobPick !== p.job) fail("L8", `${id}: 상세의 작업 ${det.jobPick} ≠ 정산 작업 ${p.job}`);
    if ((det.deduction === null) !== (det.deductionItem === null)) fail("L8", `${id}: 빼는 돈 금액 · 항목이 함께 없거나 있어야 함`);
    const jr = [...jl.done, ...jl.gaveUp].find((x) => x.id === p.job);
    if (jr && num(jr.amount) !== net) fail("L8", `${id}: 작업 목록 완료 줄 금액 ${jr.amount} ≠ ${net}`);
    const pk = D.screenView("job-detail", J[p.job].state);
    if (J[p.job].pick) { set("pick", p.job); const d2 = D.screenView("job-detail", J[p.job].state).data; set("pick", ""); if (J[p.job].state === "done" && num(d2.payoutText) !== net) fail("L8", `${id}: 작업 상세 받는 돈 ${d2.payoutText} ≠ ${net}`); if (J[p.job].state === "quote-expired" && num(d2.measureFee) !== net) fail("L8", `${id}: 실측비 ${d2.measureFee} ≠ ${net}`); }
    void pk;
  }
  const sd = D.screenView("settlement", "default").data;
  if (num(sd.sum.scheduled) !== sumS || num(sd.sum.paid) !== sumP) fail("L8", `정산 합계 ${sd.sum.scheduled}/${sd.sum.paid} ≠ 항목 합 ${sumS}/${sumP}`);
  if (sd.flow.scheduled !== sumS || sd.flow.paid !== sumP) fail("L8", "정산 그래프 값 ≠ 항목 합");
  if (num(D.screenView("settlement", "on-hold").data.sum.hold) !== sumH) fail("L8", "보류 합계 ≠ 항목");
  const home = D.screenView("home", "default").data.settlement;
  if (num(home.scheduled) !== sumS || num(home.paid) !== sumP) fail("L8", `홈 정산 ${home.scheduled}/${home.paid} ≠ ${sumS}/${sumP}`);
  const my = D.screenView("my-page", "default").data.stats;
  if (num(my.paid) !== sumP || num(my.done) !== L.listOf("done").length) fail("L8", `마이 통계 ${my.done}건 ${my.paid} ≠ ${L.listOf("done").length}건 ${sumP}`);
  if (D.screenView("withdraw", "blocked").data.payments !== Object.values(L.PAYS).filter((p) => p.status === "scheduled").length) fail("L8", "철회 화면 지급 대기 정산 수 ≠ 원장");
  for (const [id, j] of L.listOf("done")) if (!j.pay || L.PAYS[j.pay].job !== id) fail("L8", `${id}: 완료 작업의 정산 줄 연결이 없거나 다름`);

  // L9 업체 소속 정산
  const comp = D.screenView("settlement", "company").data.doneJobs;
  if (comp.length !== D.screenView("home", "company").data.settlement.count) fail("L9", "업체 정산 건수 ≠ 홈 company count");
  for (const c of comp) {
    if (!/^company-/.test(c.state)) fail("L9", `${c.id}: 업체 줄이 업체용 상태가 아닌 '${c.state}' 로 열림`);
    set("pick", c.pick);
    const dd = D.screenView("job-detail", c.state).data;
    set("pick", "");
    if (dd.measureFee) fail("L9", `${c.id}: 업체 문맥인데 실측비 ${dd.measureFee} 가 응답에 있음`);
    if (!L.COMPANY_DONE.includes(c.pick)) fail("L9", `${c.id}: 원장 COMPANY_DONE 에 없음`);
  }

  // L10 상태 → 작업 상세 응답
  const ST = ["default", "arrival-day", "measuring", "quote-waiting", "quote-expired", "submit-pending", "install-offer", "install-offer-expired", "company-install-offer", "install-accepting", "product-preparing", "install-scheduled", "install-arrival-day", "install-scheduled-reschedule", "reschedule-requested", "installing", "confirm-waiting", "install-submit-pending", "done", "company-done", "as-scheduled", "as-arrival-day", "as-in-progress", "as-submit-pending", "as-done", "as-done-warranty", "company-as-done", "flag-reschedule", "flag-dispute", "flag-ops-check", "flag-consent-refused", "abandoned", "cancelled", "offline-arrival-day", "offline-measuring", "offline-install-arrival-day", "offline-installing", "offline-as-arrival-day", "offline-as-in-progress"];
  for (const st of ST) {
    const r = L.ruleFor(st), s = J[r.sample], t = J[r.tl];
    const v = D.screenView("job-detail", st);
    const dd = v.data;
    if (dd.address !== H[s.house].address) fail("L10", `${st}: 주소 ${dd.address} ≠ 원장 ${H[s.house].address}`);
    if (dd.door !== L.doorOf(s)) fail("L10", `${st}: 문 ${dd.door} ≠ ${L.doorOf(s)}`);
    if (v.vars.work !== s.work) fail("L10", `${st}: 작업 종류 ${v.vars.work} ≠ ${s.work}`);
    if (dd.stepDates.length !== r.n) fail("L10", `${st}: 단계 날짜 수 ${dd.stepDates.length} ≠ ${r.n}`);
    if (dd.time !== t.time) fail("L10", `${st}: 시각 ${dd.time} ≠ ${t.time}`);
    if (dd.flow === "as" && s.work !== "점검") fail("L10", `${st}: 점검 흐름인데 작업이 ${s.work}`);
    if (dd.flow !== "as" && s.work === "점검") fail("L10", `${st}: 작업 흐름인데 표본이 점검`);
    if (/^(done|company-done|as-done|as-done-warranty|company-as-done)$/.test(st) && key(t.visit) > todayK) fail("L10", `${st}: 완료 상태인데 방문일 ${t.visit} > 오늘`);
    if (/arrival-day|installing|in-progress|measuring/.test(st) && !/^install-offer|^company/.test(st) && key(t.visit) !== todayK) fail("L10", `${st}: '오늘 …하는 날' 상태인데 방문일 ${t.visit} ≠ 오늘`);
  }
  // 새 주문 → 수락 날짜 → 작업
  const op = D.screenView("offer-preview", "default").data;
  const acc = J[L.ORDER.accepted], chosen = op.slots.find((x) => x.id === op.chosenId);
  if (chosen.day !== L.md(acc.visit) || chosen.time !== acc.time) fail("L10", `수락 날짜 ${chosen.day} ${chosen.time} ≠ 작업 ${L.md(acc.visit)} ${acc.time}`);
  if (chosen.clash) fail("L10", "수락한 날짜가 내 일정과 겹침");
  if (op.door !== L.doorOf(acc) || op.dong !== H[acc.house].area || op.payoutText !== L.ORDER.amount) fail("L10", "새 주문 문 · 동 · 금액 ≠ 수락 작업");
  for (const sl2 of op.slots) {
    const dayN = Number(sl2.day.match(/월 (\d+)일/)[1]);
    const exp = L.myVisits().some((v) => v.day[1] === dayN && ((a, b) => v.range[0] < b && a < v.range[1])(...({ "오전 9시 ~ 12시": [9, 12], "오후 1시 ~ 4시": [13, 16] }[sl2.time])));
    if (exp !== sl2.clash) fail("L10", `날짜 후보 ${sl2.day} ${sl2.time} 겹침 ${sl2.clash} ≠ 내 일정 ${exp}`);
  }
  const hm = D.screenView("home", "default").data;
  if (hm.order.door !== L.doorOf(acc) || hm.today[0].area !== L.areaOf(J.m1) || hm.installOffer.area !== H[J.m1i.house].area) fail("L10", "홈의 주문 · 오늘 일정 · 시공 제안이 원장과 다름");
  if (J.m1i.house !== J.m1.house) fail("L10", "시공 제안(m1i)이 오늘 실측(m1)과 다른 집");
  // 점검 때 다시 쓰는 동의 날짜 = 그 집 시공일
  if (B2.sample.dateShort !== L.ymdLabel(H[J.asNow.house].installed)) fail("L10", `동의 날짜 ${B2.sample.dateShort} ≠ 시공일`);
  // 지원 · 채팅 표본은 원장의 작업
  const sup = D.screenView("support", "default").data.jobs;
  for (const s of sup) if (!Object.values(J).some((j) => `${H[j.house].door} 시공` === s.work && H[j.house].area === s.area && L.md(j.visit) === s.date)) fail("L10", `문의 작업 ${JSON.stringify(s)} 이 원장에 없음`);
  const ch = [D.screenView("chat", "default").data, D.screenView("chat", "closed").data];
  for (const c of ch) if (!Object.values(J).some((j) => `${H[j.house].door} 시공` === c.work && H[j.house].area === c.area)) fail("L10", `채팅 작업 ${c.work} ${c.area} 이 원장에 없음`);

  // L11 ~ L12 작업 상세 금액 칸 · 주소 숨김 — content.json 의 job-detail 상태 전부
  const CJ = JSON.parse(fs.readFileSync(path.join(ROOT, "design/03-rules/content.json"), "utf8")).screens["job-detail"];
  const payouts = {}, hidden = {}, hiddenBy = {};
  for (const st of Object.keys(CJ)) {
    if (st === "loading" || st === "error") continue;
    const dd = D.screenView("job-detail", st).data;
    const r = L.ruleFor(st), s = J[r.sample], t = J[r.tl];
    const exp = L.payoutFor(st);
    payouts[st] = dd.payoutText;
    if (dd.payoutText !== exp) fail("L11", `${st}: 받는 돈 ${dd.payoutText} ≠ 원장 ${exp}`);
    if (/^company-/.test(st) && dd.payoutText !== null) fail("L11", `${st}: 업체 상태인데 금액 ${dd.payoutText} 가 응답에 있음(DR-33)`);
    if (/^company-/.test(st) && CJ[st]["row.payout"]) fail("L11", `${st}: 업체 상태 문구에 row.payout 이 있음`);
    const hasKey = !!CJ[st]["row.payout"];
    if (dd.payoutText !== null && !hasKey) fail("L11", `${st}: 금액이 있는데 상태 키에 row.payout 이 없음(기본 키로 채우면 안 됨)`);
    if (/cancelled$|^abandoned$|^install-offer-expired$/.test(st) && dd.payoutText !== null) fail("L11", `${st}: 받을 돈이 없는 상태인데 금액 ${dd.payoutText}`);
    if (st === "quote-expired" && dd.measureFee !== dd.payoutText) fail("L11", `${st}: 위쪽 실측비 ${dd.measureFee} ≠ 받는 돈 ${dd.payoutText}`);
    if (s.work === "점검" && s.warranty === "in" && dd.payoutText !== null) fail("L11", `${st}: 보증 안 점검인데 금액 ${dd.payoutText}`);
    // L12
    const exH = key(t.visit) - todayK > 1 ? true : false;
    const days = Math.round((new Date(2026, t.visit[0] - 1, t.visit[1]) - new Date(2026, L.TODAY[0] - 1, L.TODAY[1])) / 86400000);
    hidden[st] = days > 1;
    if (dd.addressHidden !== (days > 1)) fail("L12", `${st}: 주소 숨김 ${dd.addressHidden} ≠ (방문일 ${t.visit} − 1일 > 오늘 = ${days > 1})`);
    (hiddenBy[r.tl] ??= new Set()).add(dd.addressHidden);
    void exH;
  }
  for (const [jid, v] of Object.entries(hiddenBy)) if (v.size > 1) fail("L12", `작업 ${jid}: 상태마다 주소 숨김이 다름`);

  // L13 알림 · 쉬는 기간
  const nt = D.screenView("notifications", "default").data.items;
  const areaSet = new Set(Object.values(J).map((j) => `${H[j.house].gu} ${H[j.house].area}`));
  for (const n of nt) {
    if (n.area && !areaSet.has(n.area) && !["new-order"].includes(n.kind)) fail("L13", `알림 ${n.id}(${n.kind}) 지역 '${n.area}' 이 원장 작업에 없음`);
    if (n.area && n.kind === "new-order" && !Object.values(H).some((h) => `${h.gu} ${h.area}` === n.area)) fail("L13", `알림 ${n.id} 새 주문 지역 '${n.area}' 이 원장에 없음`);
  }
  const before = nt.filter((n) => n.group === "before").map((n) => num(n.time));
  for (let i = 1; i < before.length; i++) if (before[i] < before[i - 1]) fail("L13", `이전 알림 순서가 최근 순이 아님: ${before.join(" → ")}일`);
  const ev = L.NOTIF_EVENTS;
  if (key(ev.quoteResult.day) < key(J[ev.quoteResult.job].visit)) fail("L13", "견적 결과가 실측일보다 앞");
  if (key(ev.quoteExpired.day) < key(ev.quoteResult.day)) fail("L13", "견적 결제 기한 마감이 견적 결과보다 앞(결과 → 마감 순서)");
  if (ev.quoteResult.job !== ev.quoteExpired.job) fail("L13", "견적 결과 · 마감 알림이 서로 다른 작업");
  if (!L.PAYS || !Object.values(L.PAYS).some((p) => p.job === ev.quoteExpired.job)) fail("L13", "견적 마감 알림 작업이 정산 줄에 없음(실측비 정산)");
  const rd = D.screenView("activity-settings", "rest-edit").data;
  for (const x of rd.restDates) {
    const dn = Number(x.label.match(/월 (\d+)일/)[1]);
    const cnt = Object.values(J).filter((j) => j.list === "ongoing" && j.visit[0] === 11 && j.visit[1] === dn && L.daysUntil(j.visit) >= 0).length;
    if (x.count !== cnt) fail("L13", `쉬는 날 ${x.label} 겹침 건수 ${x.count} ≠ 일정 화면 기준 원장 작업 ${cnt}건(수락한 새 주문 포함)`);
    if (x.busy !== (cnt > 0)) fail("L13", `쉬는 날 ${x.label} 겹침 ${x.busy} ≠ 원장 작업 ${cnt}건`);
  }
  if (!rd.restDates.some((x) => x.busy)) fail("L13", "쉬는 날 후보에 겹치는 작업이 없음(겹침 안내 표본 필요)");
  // 13 ~ 18일을 고르면 겹침은 일정 화면(진행 중 + 앞으로)의 13일 작업 전부 — 수락한 정자동 실측(m13)을 빼면 안 됨
  const sched13 = Object.entries(J).filter(([, j]) => j.list === "ongoing" && j.visit[0] === 11 && j.visit[1] === 13).map(([id]) => id);
  const r1318 = rd.restDates.filter((x) => { const dn = Number(x.label.match(/월 (\d+)일/)[1]); return dn >= 13 && dn <= 18; }).reduce((n, x) => n + x.count, 0);
  if (r1318 !== sched13.length || !sched13.includes("m13")) fail("L13", `쉬는 기간 13 ~ 18일 겹침 ${r1318}건 ≠ 일정 13일 작업 ${sched13.length}건(${sched13.join(",")} · m13 포함해야 함)`);

  // L10-b 견적 마감(quote-expired)은 ?pick 없이 열어도 구미동 실측(d2 · p2)의 값 — 오늘 정자동 실측(m1)에 붙이지 않는다 (rv-89)
  {
    set("pick", "");
    const qv = D.screenView("job-detail", "quote-expired"), qd = qv.data;
    if (L.ruleFor("quote-expired").sample !== "d2" || L.ruleFor("quote-expired").tl !== "d2") fail("L10", "quote-expired 표본이 d2(구미동 실측)가 아님");
    if (qd.address !== H[J.d2.house].address) fail("L10", `quote-expired(pick 없음) 주소 ${qd.address} ≠ 구미동 d2 ${H[J.d2.house].address}`);
    if (qd.address === H[J.m1.house].address) fail("L10", "quote-expired(pick 없음)가 오늘 정자동 실측 집에 붙음");
    if (num(qd.measureFee) !== num(L.netText("p2"))) fail("L10", `quote-expired 실측비 ${qd.measureFee} ≠ p2 ${L.netText("p2")}`);
  }
  // L15 알림 줄 → 상세 · 점검 수락 → 상세 — 알림의 작업 id · 상태가 원장 작업과 같다 · 수락한 점검 요청 종류의 작업(as13 · as13w · as13c)이 돈 칸 · 집 · 업체 규칙과 맞다
  for (const n of D.screenView("notifications", "default").data.items) if (n.pick) {
    const j = J[n.pick];
    if (!j) { fail("L15", `알림 ${n.id} 작업 id ${n.pick} 가 원장에 없음`); continue; }
    if (n.state !== j.state) fail("L15", `알림 ${n.id} 상태 ${n.state} ≠ 원장 ${n.pick} 상태 ${j.state}`);
    if (`${H[j.house].gu} ${H[j.house].area}` !== n.area) fail("L15", `알림 ${n.id} 지역 ${n.area} ≠ 원장 ${n.pick} 지역`);
  }
  for (const k of ["quote-result", "quote-expired", "quote-paid"]) if (!D.screenView("notifications", "default").data.items.some((n) => n.kind === k && n.pick)) fail("L15", `${k} 알림에 작업 id 가 없음`);
  const accepted = { as13: { house: "yt1", pay: L.PAYOUT.as }, as13w: { house: "yt2", pay: null }, as13c: { house: "yt1", pay: null } };
  for (const [id, ex] of Object.entries(accepted)) {
    const j = J[id];
    if (!j || (id !== "as13" && !j.pick) || j.state !== "as-scheduled" || j.house !== ex.house) { fail("L15", `${id}: 수락한 점검 작업 표본이 규칙과 다름`); continue; }
    if (L.payoutFor("as-scheduled", id) !== ex.pay) fail("L15", `${id}: 수락 뒤 돈 칸 ${L.payoutFor("as-scheduled", id)} ≠ ${ex.pay}`);
    set("pick", id);
    const dd = D.screenView("job-detail", "as-scheduled").data;
    set("pick", "");
    if (dd.payoutText !== ex.pay) fail("L15", `${id}: 작업 상세 응답 돈 ${dd.payoutText} ≠ ${ex.pay}`);
    if (dd.address !== H[ex.house].address) fail("L15", `${id}: 작업 상세 주소 ${dd.address} ≠ 원장 집 주소`);
  }
  // 업체 소속 새 주문 수락 → 작업 상세(default, pick m13c) 돈 칸 없음
  if (!J.m13c || !J.m13c.company || J.m13c.state !== "default") fail("L15", "m13c: 업체 소속 수락 작업 표본이 없음");
  else {
    if (L.payoutFor("default", "m13c") !== null) fail("L15", "m13c: 업체 소속 수락 뒤 돈 칸이 null 이 아님");
    set("pick", "m13c"); const dc = D.screenView("job-detail", "default").data; set("pick", "");
    if (dc.payoutText !== null) fail("L15", `m13c: 작업 상세 응답 돈 ${dc.payoutText} (업체는 없음)`);
    if (L.payoutFor("default", null) === null) fail("L15", "개인 기본 상태의 돈 칸이 사라짐");
  }
  if (J.as13w.warranty !== "in" || J.as13c.company !== true) fail("L15", "수락한 점검 작업의 보증 · 업체 표시가 원장과 다름");

  // L14 점검 단계 날짜 · 접수 내역 · 요청 내용
  const ir = D.screenView("issue-report", "as-accepted").data;
  const md2 = ([m, d]) => `${m}.${String(d).padStart(2, "0")}`;
  for (const [id, j] of Object.entries(J)) if (j.work === "점검" && j.asked && key(j.steps[0]) !== key(j.asked)) fail("L14", `${id}: 단계 첫 날짜 ${j.steps[0]} ≠ 요청 받은 날 ${j.asked}`);
  if (ir.stepDates[0] !== md2(J.as13.asked)) fail("L14", `접수 단계 요청 날짜 ${ir.stepDates[0]} ≠ 원장 ${md2(J.as13.asked)}`);
  if (ir.stepDates[1] !== md2(L.TODAY)) fail("L14", `날짜 확정 ${ir.stepDates[1]} ≠ 오늘`);
  const i1 = D.screenView("issue-report", "default").data.issues.find((x) => x.id === "i1");
  if (i1.date !== L.md(J.as13.asked)) fail("L14", `접수 내역 ${i1.date} ≠ 원장 ${L.md(J.as13.asked)}`);
  const schJd = D.screenView("job-detail", "as-scheduled").data;
  if (schJd.stepDates[0] !== ir.stepDates[0]) fail("L14", `as-scheduled 예약 ${schJd.stepDates[0]} ≠ 접수 단계 ${ir.stepDates[0]}`);
  for (const st of Object.keys(CJ)) {
    if (st === "loading" || st === "error") continue;
    const dd = D.screenView("job-detail", st).data;
    if (dd.flow === "as" && dd.request !== L.AS_SYMPTOM) fail("L14", `${st}: 점검 요청 내용 '${dd.request}' ≠ 증상 '${L.AS_SYMPTOM}'`);
    if (dd.flow !== "as" && dd.request !== null) fail("L14", `${st}: 점검이 아닌데 요청 내용 값이 있음`);
  }

  // cells-check 용 작업 표본 JOBS = [지역, 월, 일, 작업 종류, 문]
  const rows = [];
  const add = (area, [m, d], work, door) => { if (!rows.some((r) => r[0] === area && r[1] === m && r[2] === d && r[3] === work)) rows.push([area, m, d, work, door]); };
  for (const j of Object.values(J)) { const hh = H[j.house]; add(hh.area, j.visit, j.work, hh.door); if (j.want) add(hh.area, j.want, j.work, hh.door); if (j.asked) add(hh.area, j.asked, "점검", hh.door); for (const s of j.steps) add(hh.area, s, j.work, hh.door); }
  for (const hh of Object.values(H)) if (hh.installed) add(hh.area, [hh.installed[1], hh.installed[2]], "시공", hh.door);
  for (const p of Object.values(L.PAYS)) if (p.holdSince) add(H[J[p.job].house].area, p.holdSince, "시공", H[J[p.job].house].door);
  add("서현동", [11, 10], "시공", null); // 알림: 서현동 새 시공 주문(2일 전)
  const pays = Object.entries(L.PAYS).map(([id, p]) => ({ id, status: p.status, net: L.netText(id), job: p.job }));
  fs.writeFileSync(path.join(ROOT, "design/05-review/full-qa/ledger-jobs.json"), JSON.stringify({ jobs: rows, pays, payouts, hidden, companyStates: Object.keys(CJ).filter((x) => /^company-/.test(x)), companyDone: L.COMPANY_DONE.map((id) => ({ id, area: H[J[id].house].area })), ongoingLimit: L.ACCEPT_LIMIT, today: L.TODAY }, null, 1));
  const out = { checkedAt: new Date().toISOString(), jobs: Object.keys(J).length, houses: Object.keys(H).length, pays: Object.keys(L.PAYS).length, states: ST.length, bad };
  fs.writeFileSync(path.join(ROOT, "design/05-review/full-qa/ledger-check.json"), JSON.stringify(out, null, 1));
  console.log(`원장 불변식 위반 ${bad.length}건 (작업 ${out.jobs} · 집 ${out.houses} · 정산 ${out.pays} · 작업 상세 상태 ${ST.length})`);
  for (const b of bad) console.log("  ", b);
  process.exit(bad.length ? 1 : 0);
})();
