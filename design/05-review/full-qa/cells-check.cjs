// 313칸 자동 점검 — routes.json 의 화면×필수 상태 주소를 390 폭으로 열어 빈 글자 · 키 이름 노출 · 없는 키 조회 · 빈 틈 삽입(data-shift) · 표본 일관성(날짜-요일) · 화면 오류를 센다.
// 라운드 19 추가: ① 빈 변수(자리 뒤 빈 글자 · '끝자리' 뒤 숫자 없음 · 풀리지 않은 {자리}) ② 지난 일 라벨(…한 날 · …끝난 날 · …에 지급됐어요)에 오늘(11.12) 뒤 날짜 ③ 같은 작업(지역 + 날짜)의 작업 종류 · 문 종류가 화면마다 같은지(JOBS 표 = 작업 목록 · 일정 · 정산 · 이슈 표본의 원본).
// 라운드 20 추가: ④ 진행 단계 완료(초록 체크) 날짜 > 오늘 ⑤ 흐름 화면(install-flow · measure-flow)의 문 종류 ↔ 그 작업 표본(FLOW_DOOR) ⑥ 목록 줄 → 상세(작업 목록 · 일정 · 정산 줄을 눌러 열린 화면의 지역 · 날짜 · 금액 · 문이 줄과 같은지 — rowCheck).
// 라운드 21: 작업 표본 JOBS 를 원장에서 읽음 · ⑦ 업체 소속 정산 줄 → 업체용 상태 · 금액 없음 ⑧ 알림 금액 ↔ 정산 줄. (먼저 ledger-check.cjs 를 돌려 ledger-jobs.json 을 만든다)
// 사용: node design/05-review/full-qa/cells-check.cjs [결과.json]   (개발 서버 5331 필요)
const path = require("path");
const fs = require("fs");
const ROOT = "~/Downloads/OPK Installation Technician";
const { chromium } = require(path.join(ROOT, "node_modules/playwright"));
const BASE = process.env.BASE || "http://localhost:5331";
const OUT = process.argv[2] || path.join(ROOT, "design/05-review/full-qa/cells-check.json");
const routes = JSON.parse(fs.readFileSync(path.join(ROOT, "design/04-build/routes.json"), "utf8")).routes;
const WD = ["일", "월", "화", "수", "목", "금", "토"];
const TODAY = [2026, 11, 12];
// 작업 표본 원본 — [지역, 월, 일, 작업 종류, 문(없으면 null)]. 원장(src/mocks/ledger.ts)에서 ledger-check.cjs 가 만든 ledger-jobs.json 을 읽는다(손으로 적지 않는다)
const LEDGER = JSON.parse(fs.readFileSync(path.join(__dirname, "ledger-jobs.json"), "utf8"));
const JOBS = LEDGER.jobs;
// 흐름 화면이 말하는 문 — 흐름이 이어지는 작업 상세(jobSample)와 같아야 한다. [화면, 상태 정규식, 문 이름]
const FLOW_DOOR = [["install-flow", /^as-/, "여닫이문"], ["install-flow", /.*/, "미닫이문"], ["measure-flow", /.*/, "여닫이문"]];
const AREAS = [...new Set(JOBS.map((j) => j[0]))];
// 라운드 22: ⑨ 업체 상태 화면 전체(스크롤 밖 포함 — document.body.innerText 전체)에 금액 표기 0 ⑩ 작업 상세 '이 작업으로 받는 돈' 칸 = 원장 값(없으면 칸 없음) ⑪ 주소 숨김 안내 = 원장 규칙(방문일 − 1일 > 오늘). 전체 DOM(스크롤 영역 포함)을 본다 — 첫 화면(844) 위만 보지 않는다.
const CJ = JSON.parse(fs.readFileSync(path.join(ROOT, "design/03-rules/content.json"), "utf8")).screens["job-detail"];
const MONEY_TITLE = CJ.default["section.money"], HIDDEN_NOTE = CJ.default["row.address-hidden"];

async function check(page, r) {
  const errs = [];
  const onErr = (e) => errs.push("pageerror " + String(e.message).slice(0, 120));
  const onCons = (m) => { if (m.type() === "error") errs.push(m.text().slice(0, 140)); };
  page.on("pageerror", onErr); page.on("console", onCons);
  await page.goto(BASE + r.url, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1500);
  const res = await page.evaluate(({ WD, JOBS, AREAS, scr, st, FLOW_DOOR, EXP }) => {
    const vis = (e) => { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); return b.width > 0 && b.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
    const empty = [];
    for (const e of document.querySelectorAll("button, h1, h2, h3, label")) {
      if (!vis(e)) continue;
      if (e.closest("[aria-hidden=true]")) continue;
      const txt = (e.innerText || "").trim();
      const named = e.getAttribute("aria-label") || e.querySelector("img[alt]:not([alt=''])") || e.querySelector("input,textarea,svg,img");
      if (!txt && !named) empty.push(e.tagName.toLowerCase() + "." + String(e.className).split(" ").slice(0, 2).join("."));
    }
    const body = document.body.innerText;
    const keys = [...body.matchAll(/\b(?:screens|common)\.[a-z0-9-]+(?:\.[a-z0-9-]+)+/g)].map((m) => m[0]);
    const shifts = document.querySelectorAll("[data-shift]").length;
    const dates = [...body.matchAll(/(\d{1,2})월 (\d{1,2})일\s?\(?(월|화|수|목|금|토|일)요일/g)];
    const badDates = dates.filter((m) => WD[new Date(2026, Number(m[1]) - 1, Number(m[2])).getDay()] !== m[3]).map((m) => m[0]);
    // ① 빈 변수
    const blank = [];
    for (const m of body.matchAll(/끝자리(?!\s*[0-9])/g)) blank.push("끝자리 뒤 숫자 없음");
    for (const m of body.matchAll(/\{[A-Za-z][A-Za-z0-9-]*\}/g)) blank.push("풀리지 않은 " + m[0]);
    for (const m of body.matchAll(/(?:^|[:·(]\s*)(곳|건|장|짝|단계)(?:을|를|이|가|에|\s|$)/gm)) { if (!/^\s*$/.test(m[0])) blank.push("숫자 없는 단위 '" + m[0].trim() + "'"); }
    for (const m of body.matchAll(/(?:undefined|NaN|\bnull\b|Invalid Date)/g)) blank.push(m[0]);
    for (const m of body.matchAll(/(?:^|\n)\s*[·,]\s|[·]\s*(?:\n|$)|·[ \t]+·/g)) blank.push("떠도는 가운뎃점");
    // ② 지난 일 라벨 + 오늘 뒤 날짜
    const future = [];
    const past = /((?:방문|실측|시공|점검|마친|완료|끝난|지급된|보증 끝난|실측한|시공한)(?:한|된)? ?날|끝난 날|마친 날|한 날)\s*[:\n]?\s*(?:(\d{4})년 )?(\d{1,2})월 (\d{1,2})일/g;
    for (const m of body.matchAll(past)) { const dt = new Date(Number(m[2] || 2026), Number(m[3]) - 1, Number(m[4])); if (dt > new Date(2026, 10, 12)) future.push(m[0].replace(/\s+/g, " ")); }
    for (const m of body.matchAll(/(?:(\d{4})년 )?(\d{1,2})월 (\d{1,2})일에 (?:지급됐|지급되었|받았|끝났)/g)) { const dt = new Date(Number(m[1] || 2026), Number(m[2]) - 1, Number(m[3])); if (dt > new Date(2026, 10, 12)) future.push(m[0]); }
    // ③ 같은 작업의 종류 · 문 — 한 요소 안에 지역 1개 + 날짜 1개가 있으면 JOBS 표와 맞춰 본다(가장 안쪽 요소만)
    const jobBad = [];
    const hasBoth = (el) => { const x = (el.innerText || ""); return AREAS.filter((a) => x.includes(a)).length === 1 && (x.match(/\d{1,2}월 \d{1,2}일/g) || []).length === 1; };
    const cand = [...document.body.querySelectorAll("li, button, a, tr, p, div, dd, section")].filter((el) => vis(el) && !el.closest("[aria-hidden=true]") && hasBoth(el));
    for (const el of cand) {
      if ([...el.children].some((c) => cand.includes(c))) continue;
      const x = el.innerText.replace(/\s+/g, " ");
      if (x.length > 160) continue;
      const area = AREAS.find((a) => x.includes(a));
      const [, mm, dd] = x.match(/(\d{1,2})월 (\d{1,2})일/);
      const hit = JOBS.filter((j) => j[0] === area && j[1] === Number(mm) && j[2] === Number(dd));
      if (!hit.length) { jobBad.push(`표본 없는 작업 '${area} ${mm}월 ${dd}일'`); continue; }
      const kinds = ["실측", "시공", "점검"].filter((k) => x.includes(k));
      const only = x.replace(/시공 후 점검/g, "");
      const kinds2 = ["실측", "시공", "점검"].filter((k) => only.includes(k));
      if (kinds2.length === 1 && !hit.some((j) => j[3] === kinds2[0])) jobBad.push(`작업 종류 '${kinds2[0]}' ≠ 표본 '${hit[0][3]}' (${area} ${mm}월 ${dd}일)`);
      const door = ["여닫이문", "미닫이문", "폴딩도어", "방화문"].find((d) => x.includes(d));
      if (door && !hit.some((j) => j[4] === door)) jobBad.push(`문 '${door}' ≠ 표본 '${hit[0][4]}' (${area} ${mm}월 ${dd}일)`);
    }
    // ④ 완료 단계 날짜 > 오늘
    const stepFuture = [...document.querySelectorAll(".stp-i.is-done .stp-d")].map((e) => (e.textContent || "").trim()).filter((x) => /^\d{1,2}\.\d{2}$/.test(x)).filter((x) => { const [m, d] = x.split(".").map(Number); return (m === 11 && d > 12) || m === 12; }).map((x) => "완료 단계 날짜 " + x);
    // ⑤ 흐름 화면 문 종류
    const doorBad = [];
    const fl = FLOW_DOOR.find((f) => f[0] === scr && new RegExp(f[1]).test(st));
    if (fl) { const found = ["여닫이문", "미닫이문", "폴딩도어", "방화문"].filter((d) => body.includes(d)); for (const d of found) if (d !== fl[2]) doorBad.push(`흐름 문 '${d}' ≠ 작업 표본 '${fl[2]}'`); }
    // ⑨ 업체 상태 — 화면 전체에 금액 표기 0 (보이지 않는 칸 · 스크롤 밖 포함 전체 DOM 글자)
    const moneyBad = [];
    const full = document.body.textContent || "";
    // 업체 소속 상태 전부(company · company-*) — 라운드 23: offer-preview.company 도 포함(금액 없이 '정산은 {company}에서 받아요' 한 줄)
    if (/^company(-|$)/.test(st)) { for (const m of full.matchAll(/\d{1,3}(?:,\d{3})+\s*원|\d+\s*만\s*원|₩\s*\d/g)) moneyBad.push("업체 상태 금액 표기 '" + m[0] + "'"); }
    // ⑩ ⑪ 작업 상세 금액 칸 · 주소 숨김
    if (scr === "job-detail" && EXP && st in EXP.pay) {
      const at = body.indexOf(EXP.title);
      const want = EXP.pay[st];
      if (want === null && at >= 0) moneyBad.push("받을 돈이 없는 상태인데 '" + EXP.title + "' 칸이 있음");
      if (want !== null && at < 0) moneyBad.push("받는 돈 칸이 없음(원장 " + want + ")");
      if (want !== null && at >= 0 && !body.slice(at, at + 80).includes(want + "원")) moneyBad.push("받는 돈 칸 금액 ≠ 원장 " + want + " · '" + body.slice(at, at + 60).replace(/\s+/g, " ") + "'");
      const hid = body.includes(EXP.note);
      if (hid !== EXP.hidden[st]) moneyBad.push("주소 숨김 안내 " + hid + " ≠ 원장 규칙 " + EXP.hidden[st]);
    }
    return { empty, keys, shifts, badDates, blank, future, jobBad, stepFuture, doorBad, moneyBad, textLen: body.length };
  }, { WD, JOBS, AREAS, scr: r.screen, st: r.state, FLOW_DOOR: FLOW_DOOR.map((f) => [f[0], f[1].source, f[2]]), EXP: { pay: LEDGER.payouts, hidden: LEDGER.hidden, title: MONEY_TITLE, note: HIDDEN_NOTE } });
  page.off("pageerror", onErr); page.off("console", onCons);
  const missing = errs.filter((e) => e.includes("없는 키")).length;
  const other = errs.filter((e) => !e.includes("없는 키") && !/Failed to load resource|favicon/.test(e));
  return { ...res, missing, other };
}

/** 줄을 눌러 열린 화면이 그 줄과 같은 작업 표본인지 센다 */
async function rowCheck(page) {
  const bad = [];
  const day = (t) => (t.match(/(\d{1,2})월 (\d{1,2})일/) || [])[0];
  const area = (t) => AREAS.find((a) => t.includes(a));
  const money = (t) => (t.match(/\d{1,3}(?:,\d{3})+/) || [])[0];
  async function open(url, pre) { await page.goto(BASE + url, { waitUntil: "domcontentloaded" }); await page.waitForTimeout(900); if (pre) await pre(); }
  async function rowsOf(url, pre, sel) { await open(url, pre); return page.locator(sel).evaluateAll((els) => els.map((e) => e.innerText.replace(/\s+/g, " "))); }
  async function clickNth(url, pre, sel, i) { await open(url, pre); await page.locator(sel).nth(i).click(); await page.waitForTimeout(1100); return page.evaluate(() => ({ body: document.body.innerText.replace(/\s+/g, " "), url: location.pathname + location.search })); }
  const same = (id, rowText, body, what) => {
    const a = area(rowText), d = day(rowText), dr = ["여닫이문", "미닫이문"].find((x) => rowText.includes(x));
    if (a && !body.includes(a)) bad.push({ id, msg: `줄 '${rowText.slice(0, 40)}' → 지역 ${a} 없음` });
    if (d && !body.includes(d)) bad.push({ id, msg: `줄 '${rowText.slice(0, 40)}' → 날짜 ${d} 없음` });
    if (dr && what !== "settle" && !body.includes(dr)) bad.push({ id, msg: `줄 '${rowText.slice(0, 40)}' → 문 ${dr} 없음` });
  };
  const doneTab = async () => { await page.locator('[data-testid="tab-done"]').click(); await page.waitForTimeout(500); };
  const gaveTab = async () => { await page.locator('[data-testid="tab-gave-up"]').click(); await page.waitForTimeout(500); };
  const ROW = '[data-testid="job-row"], [data-testid="open-as-request"]';
  for (const [tag, pre] of [["진행", null], ["완료", doneTab], ["포기", gaveTab]]) {
    const rows = await rowsOf("/job-list?state=default", pre, ROW);
    for (let i = 0; i < rows.length; i++) { const r = await clickNth("/job-list?state=default", pre, ROW, i); same(`job-list.${tag}#${i + 1}`, rows[i], r.body, "job"); }
  }
  // 일정 — 주간 띠의 날마다 (줄에는 날짜가 없어 고른 날짜를 붙여 비교한다)
  for (const dayNo of [8, 10, 11, 12, 13, 14]) {
    const pre = async () => { const cells = page.locator('[data-testid="day-cell"]'); const n = await cells.count(); for (let k = 0; k < n; k++) { const t = (await cells.nth(k).innerText()).replace(/\s+/g, " "); if (new RegExp("(^|\\D)" + dayNo + "(\\D|$)").test(t)) { await cells.nth(k).click(); break; } } await page.waitForTimeout(400); };
    const rows = await rowsOf("/schedule?state=default", pre, '[data-testid="day-job-row"]');
    for (let i = 0; i < rows.length; i++) { const r = await clickNth("/schedule?state=default", pre, '[data-testid="day-job-row"]', i); same(`schedule.${dayNo}일#${i + 1}`, rows[i], r.body, "job");
      // 줄에는 날짜가 없다(다른 날 줄도 함께 보인다) — 열린 상세의 날짜가 그 지역의 작업 표본(JOBS)에 있는지 본다
      const a2 = area(rows[i]), dm = r.body.match(/(\d{1,2})월 (\d{1,2})일 [월화수목금토일]요일/);
      if (a2 && dm && !JOBS.some((j) => j[0] === a2 && j[1] === Number(dm[1]) && j[2] === Number(dm[2]))) bad.push({ id: `schedule.${dayNo}일#${i + 1}`, msg: `줄 '${rows[i].slice(0, 30)}' → 상세 날짜 ${dm[0]} 는 ${a2} 작업 표본에 없음` });
    }
  }
  // 정산 — 줄 → 상세(지역 · 금액) → [작업 보기](지역 · 상세의 날짜)
  const SROW = '[data-testid="settlement-row"]';
  const srows = await rowsOf("/settlement?state=default", null, SROW);
  for (let i = 0; i < srows.length; i++) {
    const r = await clickNth("/settlement?state=default", null, SROW, i);
    const a = area(srows[i]), m = money(srows[i]);
    if (a && !r.body.includes(a)) bad.push({ id: `settlement#${i + 1}`, msg: `줄 '${srows[i].slice(0, 40)}' → 상세에 지역 ${a} 없음` });
    if (m && !r.body.includes(m)) bad.push({ id: `settlement#${i + 1}`, msg: `줄 '${srows[i].slice(0, 40)}' → 상세에 금액 ${m} 없음` });
    const d0 = day(r.body);
    const btn = page.locator('[data-testid="open-job-detail"]').first();
    if (await btn.count()) {
      await btn.click(); await page.waitForTimeout(1100);
      const jb = await page.evaluate(() => document.body.innerText.replace(/\s+/g, " "));
      if (a && !jb.includes(a)) bad.push({ id: `settlement#${i + 1}→작업`, msg: `상세 '${a}' → 작업 상세에 지역 없음` });
      if (d0 && !jb.includes(d0)) bad.push({ id: `settlement#${i + 1}→작업`, msg: `상세 날짜 ${d0} → 작업 상세에 날짜 없음` });
    }
  }
  // ⑦ 업체 소속 정산 — 줄 → 업체용 상태(company-*) · 열린 화면에 돈(원) 표시 없음 (DR-33)
  const crows = await rowsOf("/settlement?state=company", null, SROW);
  if (crows.length !== LEDGER.companyDone.length) bad.push({ id: "settlement.company", msg: `업체 줄 ${crows.length}개 ≠ 원장 ${LEDGER.companyDone.length}개` });
  for (let i = 0; i < crows.length; i++) {
    const r = await clickNth("/settlement?state=company", null, SROW, i);
    if (!/state=company-/.test(r.url)) bad.push({ id: `settlement.company#${i + 1}`, msg: `업체 줄이 업체용 상태가 아닌 ${r.url} 로 열림` });
    const mm = r.body.match(/\d{1,3}(?:,\d{3})+\s?원/);
    if (mm) bad.push({ id: `settlement.company#${i + 1}`, msg: `업체 문맥 상세에 금액 ${mm[0]} 이 보임` });
    const a2 = area(crows[i]);
    if (a2 && !r.body.includes(a2)) bad.push({ id: `settlement.company#${i + 1}`, msg: `줄 ${crows[i].slice(0, 30)} → 지역 ${a2} 없음` });
  }
  // ⑧ 알림 금액 ↔ 정산 줄 (입금 = 받은 돈 · 예정 = 지급 예정 · 보류 = 보류)
  const nrows = await rowsOf("/notifications?state=default", null, '[data-testid="open-notification-target"], [data-testid="notification-row"]');
  const netsOf = (st) => LEDGER.pays.filter((p) => p.status === st).map((p) => p.net);
  for (const [re, st] of [[/(\d{1,3}(?:,\d{3})+)원이 들어왔어요/, "paid"], [/(\d{1,3}(?:,\d{3})+)원을 받을 예정이에요/, "scheduled"], [/(\d{1,3}(?:,\d{3})+)원은 문제가 풀리면/, "hold"]]) {
    for (const t of nrows) { const m = t.match(re); if (m && !netsOf(st).includes(m[1])) bad.push({ id: "notifications.default", msg: `알림 ${m[0]} 금액이 정산(${st}) 줄 ${netsOf(st).join(", ")} 에 없음` }); }
  }
  // ⑫ 알림 줄 → 상세 — 견적 알림은 그 알림 지역의 원장 작업(?pick=)이 열린다(지역 · pick 일치 · 상태 일치)
  const nrows2 = await rowsOf("/notifications?state=default", null, '[data-testid="open-notification-target"], [data-testid="notification-row"]');
  for (let i = 0; i < nrows2.length; i++) {
    if (!/견적/.test(nrows2[i])) continue;
    const r = await clickNth("/notifications?state=default", null, '[data-testid="open-notification-target"], [data-testid="notification-row"]', i);
    const a = area(nrows2[i]);
    if (!/job-detail/.test(r.url) || !/pick=/.test(r.url)) bad.push({ id: `notifications#${i + 1}→상세`, msg: `견적 알림이 작업 id(pick) 없이 ${r.url} 로 열림` });
    if (a && !r.body.includes(a)) bad.push({ id: `notifications#${i + 1}→상세`, msg: `알림 '${nrows2[i].slice(0, 40)}' → 상세에 지역 ${a} 없음 (${r.url})` });
  }
  // ⑬ 점검 수락 → 작업 상세 — 수락한 요청 종류의 원장 값(보증 안 = 보증 안 집 · 돈 칸 없음 / 업체 = 돈 칸 없음 · 금액 없음 / 보증 밖 = 25,000원)
  for (const [st, addr, money] of [["as-detail", "야탑동 45-6", "25,000원"], ["as-detail-warranty", "야탑동 118", null], ["company-as-detail", "야탑동 45-6", null]]) {
    await open(`/issue-report?state=${st}`, null);
    await page.locator("#as-accept-button, [data-testid=as-accept-button]").first().click(); await page.waitForTimeout(700);
    await page.locator(".b-sheet [data-testid=slot-s1]").first().click(); await page.locator('[data-testid="sheet-confirm"]').click();
    await page.waitForSelector('[data-testid="open-job-detail"]', { timeout: 6000 }).catch(() => {});
    await page.locator('[data-testid="open-job-detail"]').click(); await page.waitForTimeout(1200);
    const body = await page.evaluate(() => document.body.innerText.replace(/\s+/g, " "));
    const id = `issue-report.${st}→job-detail`;
    if (!body.includes(addr)) bad.push({ id, msg: `수락 뒤 작업 상세에 집 주소 ${addr} 없음` });
    const at = body.indexOf(MONEY_TITLE);
    if (money === null && at >= 0) bad.push({ id, msg: `돈 칸 '${MONEY_TITLE}' 이 있음 · ${body.slice(at, at + 40)}` });
    if (money !== null && !(at >= 0 && body.slice(at, at + 80).includes(money))) bad.push({ id, msg: `돈 칸이 ${money} 가 아님` });
    if (st === "company-as-detail" && /\d{1,3}(?:,\d{3})+\s?원/.test(body)) bad.push({ id, msg: "업체 소속 수락 뒤 금액 표기가 보임" });
  }
  // ⑭ 업체 소속 새 주문 수락 → 수락 완료(success) → [작업 보기] — 두 화면 모두 금액 표기 0 · 작업 상세에 돈 칸 없음
  {
    await open("/offer-preview?state=company", null);
    await page.locator("#accept-button, [data-testid=accept-button]").first().click(); await page.waitForTimeout(700);
    await page.locator(".b-sheet [data-testid=slot-s3]").first().click(); await page.locator('[data-testid="sheet-confirm"]').click();
    await page.waitForSelector('[data-testid="open-job-detail"]', { timeout: 6000 }).catch(() => {});
    const sb = await page.evaluate(() => document.body.textContent.replace(/\s+/g, " "));
    const mm1 = sb.match(/\d{1,3}(?:,\d{3})+\s?원/);
    if (mm1) bad.push({ id: "offer-preview.company→success", msg: `업체 수락 완료 화면에 금액 ${mm1[0]}` });
    await page.locator('[data-testid="open-job-detail"]').click(); await page.waitForTimeout(1200);
    const jb2 = await page.evaluate(() => document.body.textContent.replace(/\s+/g, " "));
    const id2 = "offer-preview.company→job-detail";
    if (jb2.includes(MONEY_TITLE)) bad.push({ id: id2, msg: `돈 칸 '${MONEY_TITLE}' 이 있음` });
    const mm2 = jb2.match(/\d{1,3}(?:,\d{3})+\s?원/);
    if (mm2) bad.push({ id: id2, msg: `업체 수락 뒤 작업 상세에 금액 ${mm2[0]}` });
  }
  // ⑮ 쉬는 기간 13 ~ 18일 → 겹침 확인 창의 건수 = 일정 화면 13일의 작업 줄 수 · 견적 마감(?pick 없음) = 구미동 실측 · 실측비 34,000원 (rv-87 · rv-89)
  {
    await open("/schedule?state=default", null);
    const cells = page.locator('[data-testid="day-cell"]'); const nc = await cells.count();
    for (let k = 0; k < nc; k++) { const t = (await cells.nth(k).innerText()).replace(/\s+/g, " "); if (/(^|\D)13(\D|$)/.test(t)) { await cells.nth(k).click(); break; } }
    await page.waitForTimeout(400);
    const rows13 = await page.locator('[data-testid="day-job-row"]').count();
    await open("/activity-settings?state=rest-edit", null);
    await page.locator('[data-testid="rest-date-pick-busy"]').first().click(); await page.waitForTimeout(300);
    await page.locator(".a-pick-chips").getByText("11월 18일").first().click(); await page.waitForTimeout(300);
    await page.locator('[data-testid="save-button"]').click(); await page.waitForTimeout(600);
    const dlg = await page.locator('[data-testid="rest-overlap-dialog"]').innerText().catch(() => "");
    const nn = (dlg.match(/겹치는 작업 (\d+)건/) || [])[1];
    if (!dlg) bad.push({ id: "rest-edit.13~18", msg: "13 ~ 18일 저장에 겹침 확인 창이 안 뜸" });
    else if (Number(nn) !== rows13) bad.push({ id: "rest-edit.13~18", msg: `겹침 확인 창 ${nn}건 ≠ 일정 화면 13일 작업 줄 ${rows13}건` });
    await open("/job-detail?state=quote-expired", null);
    const qb = await page.evaluate(() => document.body.textContent.replace(/\s+/g, " "));
    if (!qb.includes("구미동")) bad.push({ id: "job-detail.quote-expired", msg: "?pick 없는 견적 마감에 구미동이 없음" });
    if (qb.includes("정자동")) bad.push({ id: "job-detail.quote-expired", msg: "?pick 없는 견적 마감에 정자동(오늘 실측 집)이 섞임" });
    if (!qb.includes("34,000")) bad.push({ id: "job-detail.quote-expired", msg: "견적 마감 실측비 34,000원이 없음" });
  }
  return bad;
}

(async () => {
  const browser = await chromium.launch();
  const out = { total: routes.length, bad: [], counts: { empty: 0, keys: 0, missing: 0, shifts: 0, badDates: 0, blank: 0, future: 0, jobBad: 0, stepFuture: 0, doorBad: 0, moneyBad: 0, rowBad: 0, other: 0 } };
  const queue = routes.slice();
  const worker = async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "ko-KR" });
    const page = await ctx.newPage();
    for (let r; (r = queue.shift()); ) {
      try {
        const x = await check(page, r);
        const id = `${r.screen}.${r.state}`;
        const flags = [];
        if (x.empty.length) { out.counts.empty += x.empty.length; flags.push("빈글자 " + x.empty.slice(0, 3).join(",")); }
        if (x.keys.length) { out.counts.keys += x.keys.length; flags.push("키노출 " + x.keys.slice(0, 2).join(",")); }
        if (x.missing) { out.counts.missing += x.missing; flags.push("없는키 " + x.missing); }
        if (x.shifts) { out.counts.shifts += x.shifts; flags.push("data-shift " + x.shifts); }
        if (x.badDates.length) { out.counts.badDates += x.badDates.length; flags.push("날짜-요일 " + x.badDates.slice(0, 2).join(",")); }
        if (x.blank.length) { out.counts.blank += x.blank.length; flags.push("빈변수 " + [...new Set(x.blank)].slice(0, 3).join(",")); }
        if (x.future.length) { out.counts.future += x.future.length; flags.push("지난일에 미래날짜 " + x.future.slice(0, 2).join(",")); }
        if (x.jobBad.length) { out.counts.jobBad += x.jobBad.length; flags.push("작업표본 " + [...new Set(x.jobBad)].slice(0, 2).join(",")); }
        if (x.stepFuture.length) { out.counts.stepFuture += x.stepFuture.length; flags.push("완료단계 미래날짜 " + x.stepFuture.slice(0, 2).join(",")); }
        if (x.doorBad.length) { out.counts.doorBad += x.doorBad.length; flags.push("흐름문 " + x.doorBad[0]); }
        if (x.moneyBad.length) { out.counts.moneyBad += x.moneyBad.length; flags.push("금액·주소 " + x.moneyBad.slice(0, 2).join(",")); }
        if (x.other.length) { out.counts.other += x.other.length; flags.push("오류 " + x.other[0]); }
        if (flags.length) out.bad.push({ id, flags });
      } catch (e) { out.bad.push({ id: `${r.screen}.${r.state}`, flags: ["점검 실패 " + String(e.message).slice(0, 80)] }); }
    }
    await ctx.close();
  };
  await Promise.all([worker(), worker(), worker()]);
  // ⑥ 목록 줄 → 상세
  const rc = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "ko-KR" });
  const rp = await rc.newPage();
  for (const x of await rowCheck(rp)) { out.counts.rowBad += 1; out.bad.push({ id: x.id, flags: ["줄→상세 " + x.msg] }); }
  await rc.close();
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out.counts), "문제 칸", out.bad.length);
  for (const b of out.bad.slice(0, 40)) console.log(" ", b.id, "→", b.flags.join(" · "));
  await browser.close();
})();
