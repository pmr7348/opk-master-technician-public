// 흐름 재점검 (QA 1단계) — F0~F17 을 앱처럼 시작한 화면에서 실제 클릭 · 입력으로 끝까지 걷고, 단계마다 도착 화면(screen.state)을 확인한다.
// 사용: node design/05-review/full-qa/flow-recheck.cjs [결과.json] [흐름 id 정규식]
const path = require("path");
const fs = require("fs");
const ROOT = "~/Downloads/OPK Installation Technician";
const { chromium } = require(path.join(ROOT, "node_modules/playwright"));
const BASE = process.env.BASE || "http://localhost:5331";
const OUT = process.argv[2] || path.join(ROOT, "design/05-review/full-qa/flow-recheck.json");
const ONLY = process.argv[3] ? new RegExp(process.argv[3]) : null;

const PRIMARY = "footer.b-bar button.b-cta, footer.b-bar .cta-56.seed-action-button >> nth=0";
const SHEET_OK = '[data-testid="sheet-confirm"]';

// 단계: {goto} {click} {fill:[sel,val]} {type} {press} {back} {wait} {expect:"screen.state 정규식"} {url:"주소 정규식"} {text:"화면에 있어야 할 글자"} {note}
const U = (s) => ({ expect: s });
const flows = {
  F0: [
    { goto: "/login?state=splash", w: 600 }, { wait: 2600 }, U("^onboarding\\."),
    { click: "#next-onboarding" }, { click: "#next-onboarding" }, { click: "#go-login" }, U("^login\\.default"),
    { fill: ['[data-testid="phone-input"]', "01012345678"] }, { click: "#send-code" }, U("^login\\.code-sent"),
    { type: "111111" }, { click: "#verify-code" }, U("^permission-guide\\."),
    { click: "#allow-permissions" }, U("^home\\."),
    { back: 1 }, { urlNot: "^/login$" },
  ],
  F1: [
    { goto: "/home?state=default" }, { click: "#new-order-row" }, U("^offer-preview\\.(default|loading)?"), { wait: 600 }, U("^offer-preview\\.default"),
    { click: "#accept-button" }, { click: "css=.b-sheet [data-testid=slot-s3]" }, { click: SHEET_OK }, U("^offer-preview\\.success"), { text: "14일" },
    { click: "#open-job-detail" }, U("^job-detail\\.default"), { text: "14일" },
  ],
  "F1-b": [
    { goto: "/offer-preview?state=fail-resting" }, { click: "#turn-on-receiving" }, U("^offer-preview\\.default"),
  ],
  F2: [
    { goto: "/home?state=default" }, { click: "#today-schedule-row" }, U("^job-detail\\.arrival-day"), { click: "#arrive" }, U("^measure-flow\\.default"),
  ],
  F3: [
    { goto: "/job-detail?state=arrival-day" }, { click: "#arrive" }, U("^measure-flow\\.default"),
    { click: "#request-consent-button" }, { click: "#method-sms" }, { click: "#consent-sms-sheet-confirm" }, U("^measure-flow\\.consent-waiting"),
    { click: "#continue-without-photos" }, U("^measure-flow\\.site-check"),
    { click: PRIMARY }, U("^measure-flow\\.dimensions"),
    { click: PRIMARY }, U("^measure-flow\\.photos-incomplete"),
    { click: "#capture-remaining" }, U("^opk-camera\\.default"),
    { click: "#capture-shutter" }, U("^opk-camera\\.processing"), { wait: 1900 }, U("^opk-camera\\.review"),
    { click: "#confirm-photo" }, U("^measure-flow\\.photos"),
    { click: "#next-step" }, U("^measure-flow\\.proposal"),
    { click: PRIMARY }, U("^measure-flow\\.quote"),
    { click: PRIMARY }, U("^measure-flow\\.submit-confirm"),
    { click: "#submit-quote" }, U("^measure-flow\\.submitted"),
    { click: "#open-job-detail" }, U("^job-detail\\.quote-waiting"),
  ],
  "F3-b": [ // 뒤로 · 닫기 · 확인 창
    { goto: "/measure-flow?state=site-check" }, { click: "#back-button" }, U("^job-detail\\."),
    { goto: "/opk-camera?state=default" }, { click: "#close-camera" }, U("^measure-flow\\."),
    { goto: "/measure-flow?state=consent-waiting" }, { click: "#consent-paper-button" }, { press: "Escape" }, { expectNoDialog: 1 },
    { click: "#consent-paper-button" }, { click: "#consent-paper-dialog-no" }, { expectNoDialog: 1 },
    { click: "#consent-paper-button" }, { click: "#consent-paper-dialog-yes" }, U("^measure-flow\\.consent-agreed"),
    { goto: "/measure-flow?state=site-check" }, { click: "#stop-measure-button" }, { click: "css=.b-sheet label.k-pick >> nth=0" }, { click: "#stop-measure-sheet-confirm" }, U("^measure-flow\\.measure-stopped"),
  ],
  F4: [
    { goto: "/job-detail?state=install-offer" }, { click: "#install-accept-button" }, { click: "css=.b-sheet [data-testid=slot-s2]" }, { click: SHEET_OK }, U("^job-detail\\.install-accepting"),
    { wait: 2200 }, U("^job-detail\\.install-scheduled"),
    { goto: "/job-detail?state=company-install-offer" }, { click: PRIMARY }, { click: "css=.b-sheet [data-testid=slot-s2]" }, { click: SHEET_OK }, U("^job-detail\\.install-accepting"),
    { goto: "/job-detail?state=install-offer" }, { click: "#install-pass-button" }, { click: "#pass-confirm-yes" }, U("^job-detail\\.install-offer-expired"),
  ],
  F5: [
    { goto: "/job-detail?state=install-arrival-day" }, { click: "#arrive-install" }, U("^install-flow\\.default"),
    { click: "#next-step" }, U("^install-flow\\.before-photos-incomplete"),
    { click: "#capture-remaining" }, U("^opk-camera\\.default"), { click: "#capture-shutter" }, { wait: 1900 }, { click: "#confirm-photo" }, U("^install-flow\\.before-photos"),
    { click: "#next-step" }, U("^install-flow\\.after-photos-incomplete"),
    { click: "#capture-remaining" }, { click: "#capture-shutter" }, { wait: 1900 }, { click: "#confirm-photo" }, U("^install-flow\\.after-photos"),
    { click: "#next-step" }, U("^install-flow\\.video"),
    { click: "#next-step" }, U("^install-flow\\.submit-confirm"),
    { click: "#submit-install" }, U("^install-flow\\.submitted"),
    { click: "#open-job-detail" }, U("^job-detail\\.confirm-waiting"),
  ],
  "F5-b": [
    { goto: "/install-flow?state=default" }, { click: "#report-damage-button" }, { click: "css=.b-sheet label.k-pick >> nth=0" }, { click: "#damage-report-sheet-confirm" }, U("^install-flow\\.damage-reported"),
    { click: "#choose-handling-button" }, { click: "#visit-handling-sheet-confirm" }, U("^install-flow\\.damage-hold"),
    { click: "#open-job-detail" }, U("^job-detail\\."),
    { goto: "/install-flow?state=default" }, { click: "#stop-install-button" }, { click: "css=.b-sheet label.k-pick >> nth=0" }, { click: "#stop-install-sheet-confirm" }, U("^install-flow\\.install-stopped"),
  ],
  F6: [
    { goto: "/signup-review?state=terms" }, { click: "#agree-all" }, { click: "css=.n-term-v >> nth=0" }, U("^legal-doc\\."), { click: "#back-button" }, U("^signup-review\\.terms"),
    { click: "#agree-terms-and-continue" }, U("^signup-review\\.default"), { click: "#next-step" }, U("^signup-review\\.business"),
    { click: "#upload-business-doc-button" }, { click: "text=사진첩" }, { fill: ['[data-testid="business-number"]', "9876543210"] }, { click: "#next-step" }, U("^signup-review\\.verifying"),
    { wait: 2800 }, U("^signup-review\\.training"), { click: "#upload-training-doc-button" }, { click: "text=사진첩" }, { click: "#next-step" }, U("^signup-review\\.account"),
    { click: "#next-step" }, U("^signup-review\\.region"), { click: "#next-step" }, U("^signup-review\\.confirm"),
    { click: "#submit-review" }, U("^signup-review\\.reviewing"), { click: "#go-home" }, U("^home\\.pre-approval"),
  ],
  F7: [
    { goto: "/settlement?state=on-hold" }, { click: "css=[data-testid=settlement-row]:has(.s-hold-txt)" }, U("^settlement-detail\\.on-hold"),
    { click: "#write-opinion" }, U("^issue-report\\.opinion-form"),
    { goto: "/settlement?state=default" }, { click: "#period-select-button" }, { click: "text=지난 달" }, { click: "#period-confirm" }, { text: "2026년 10월" },
    { goto: "/settlement-detail?state=default" }, { click: "#contact-settlement" }, U("^support\\.inquiry-form"),
  ],
  F8: [
    { goto: "/home?state=default" }, { click: "#open-as-request" }, U("^issue-report\\.as-detail"),
    // rv-53 · 수락 → [작업 상세 보기] → job-detail.as-scheduled — 날짜(13일) · 지역(야탑동)이 이어진다
    { click: "#as-accept-button" }, { click: "css=.b-sheet [data-testid=slot-s1]" }, { click: SHEET_OK }, U("^issue-report\.as-accepting"),
    { wait: 2600 }, U("^issue-report\.as-accepted"), { text: "11월 13일" },
    { click: "#open-job-detail" }, U("^job-detail\.as-scheduled"), { text: "11월 13일" }, { text: "야탑동" },
    { goto: "/job-detail?state=as-arrival-day" }, { click: "#arrive-as" }, U("^install-flow\\.as-consent"),
    { click: "#request-consent-button" }, { click: "#method-paper" }, { click: "#consent-paper-dialog-yes" }, U("^install-flow\\.as-before-photos"),
    { click: "#next-step" }, U("^install-flow\\.as-note"), { click: "#next-step" }, U("^install-flow\\.as-after-photos"),
    { click: "#next-step" }, U("^install-flow\\.as-submit-confirm"), { click: "#submit-install" }, U("^install-flow\\.as-submitted"),
    { click: "#open-job-detail" }, U("^job-detail\\.as-done"),
    { goto: "/install-flow?state=as-consent-reused" }, { click: "#request-new-consent-button" }, { click: "#method-paper" }, { click: "#consent-paper-dialog-yes" }, U("^install-flow\\.as-before-photos"),
  ],
  F9: [
    { goto: "/my-page?state=default" }, { click: "#menu-settings" }, U("^activity-settings\\.default"),
    { click: "#open-setting-item" }, U("^activity-settings\\.region-edit"),
    { click: "#region-district-pick" }, { click: "#save-button" }, { wait: 500 }, { back: 0 },
  ],
  F10: [
    { goto: "/home?state=default" }, { click: "css=.s-tab >> nth=1" }, U("^schedule\\."), { click: "#month-title-button" }, { click: "text=10월" }, { click: "#month-confirm" }, { text: "10월" },
        { goto: "/job-list?state=default" }, { click: "css=[data-testid=job-row] >> nth=0" }, U("^job-detail\\.arrival-day"),
  ],
  F11: [
    { goto: "/job-detail?state=install-scheduled" }, { click: "#give-up-button" }, { click: "#give-up-reason-distance" }, { click: "css=[data-testid=sheet-confirm]" }, { expectDialog: 1 },
    { press: "Escape" }, { expectNoDialog: 1 },
    { goto: "/job-detail?state=install-scheduled" }, { click: "#give-up-button" }, { click: "#give-up-reason-schedule" }, { expectDialog: 1 },
    { click: "#give-up-confirm-yes" }, U("^job-detail\\.abandoned"),
  ],
  F12: [
    { goto: "/job-detail?state=install-scheduled" }, { click: "#reschedule-request-button" }, { click: "css=.b-sheet [data-testid=slot-s1]" }, { click: SHEET_OK }, U("^job-detail\\.reschedule-requested"),
    { click: "#cancel-reschedule-button" }, { click: "#reschedule-cancel-dialog-yes" }, U("^job-detail\\.install-scheduled"),
    { goto: "/job-detail?state=flag-reschedule" }, { click: "#reply-reschedule-button" }, { click: "text=가능해요" }, U("^job-detail\\.default"),
  ],
  F13: [
    { goto: "/job-detail?state=flag-dispute" }, { click: "#write-opinion" }, U("^issue-report\\.opinion-form"),
    { goto: "/job-detail?state=flag-ops-check" }, { click: "#contact-ops" }, U("^support\\.inquiry-form"),
  ],
  F14: [
    { goto: "/app-settings?state=default" }, { click: "css=li.a-sw >> nth=2" }, { wait: 300 },
    { click: "#withdraw-link" }, U("^withdraw\\.default"),
    { goto: "/my-page?state=company" }, { click: "#logout-button" }, { expectDialog: 1 }, { click: "[data-testid=logout-dialog] button:last-child" }, U("^login\\.default"),
    { back: 1 }, { urlNot: "my-page" },
  ],
  F15: [
    { goto: "/my-page?state=default" }, { click: "#menu-notices" }, U("^notices\\."), { goto: "/notifications?state=default" }, { click: "#open-notification-settings" }, U("^app-settings\\."),
    { goto: "/my-page?state=default" }, { click: "#menu-contact" }, U("^support\\."),
  ],
  F16: [
    { goto: "/job-detail?state=measuring" }, { click: "#open-chat" }, U("^chat\\.default"), { back: 1 }, U("^job-detail\\."), { click: "#open-record" }, U("^record-view\\."),
  ],
  F17: [
    { goto: "/job-detail?state=arrival-day" }, { click: "#no-show-button" }, { click: "#sheet-confirm" }, U("^job-detail\\.flag-ops-check"),
    { goto: "/home?state=offline" }, { click: "#new-order-row" }, U("^offer-preview\\.offline"),
  ],
  F18: [ // QA 2단계 — 확인 창이 열려 있으면 기기 뒤로가 창만 닫는다 · 창을 다른 방법으로 닫아도 기록이 어긋나지 않는다
    { goto: "/home?state=default" }, { click: "css=.s-tab >> nth=4" }, U("^my-page\."),
    { click: "#logout-button" }, { expectDialog: 1 }, { back: 1 }, { expectNoDialog: 1 }, U("^my-page\."),
    { back: 1 }, U("^home\."),
    { click: "css=.s-tab >> nth=4" }, U("^my-page\."), { click: "#logout-button" }, { click: "#logout-dialog-no" }, { expectNoDialog: 1 },
    { back: 1 }, U("^home\."),
  ],
};

async function info(page) {
  return page.evaluate(() => ({ url: location.pathname + location.search, key: `${document.documentElement.dataset.screen}.${document.documentElement.dataset.view}`, dlg: [...document.querySelectorAll("[role=dialog],[role=alertdialog]")].filter((d) => { const r = d.getBoundingClientRect(); return r.width > 0 && r.height > 0; }).length, text: document.body.innerText }));
}
function loc(page, c) {
  if (c.startsWith("#")) return page.locator(`[data-testid="${c.slice(1)}"]`).first();
  if (c.startsWith("text=")) return page.getByText(c.slice(5), { exact: false }).first();
  if (c.startsWith("css=")) return page.locator(c.slice(4)).first();
  return page.locator(c).first();
}

(async () => {
  const browser = await chromium.launch();
  const result = { base: BASE, flows: {}, summary: {} };
  for (const [id, steps] of Object.entries(flows)) {
    if (ONLY && !ONLY.test(id)) continue;
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, locale: "ko-KR" });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e.message).slice(0, 160)));
    const log = []; let ok = true;
    for (const [n, s] of steps.entries()) {
      let r = "ok";
      try {
        if (s.goto) { await page.goto(BASE + s.goto, { waitUntil: "domcontentloaded" }); await page.waitForTimeout(s.w ?? 1100); }
        else if (s.click) { await loc(page, s.click).click({ timeout: 3500 }); await page.waitForTimeout(700); }
        else if (s.fill) { await loc(page, s.fill[0]).fill(s.fill[1], { timeout: 3000 }); await page.waitForTimeout(300); }
        else if (s.type) { await page.keyboard.type(s.type, { delay: 20 }); await page.waitForTimeout(300); }
        else if (s.press) { await page.keyboard.press(s.press); await page.waitForTimeout(500); }
        else if (s.wait) await page.waitForTimeout(s.wait);
        else if (s.back !== undefined) { await page.goBack({ timeout: 3000 }).catch(() => {}); await page.waitForTimeout(900); }
        else if (s.expect) { const i = await info(page); if (!new RegExp(s.expect).test(i.key)) { r = `FAIL 기대 ${s.expect} · 실제 ${i.key} (${i.url})`; } }
        else if (s.urlNot) { const i = await info(page); if (new RegExp(s.urlNot).test(i.url)) r = `FAIL 주소가 ${s.urlNot} 로 되돌아감 (${i.url})`; }
        else if (s.url) { const i = await info(page); if (!new RegExp(s.url).test(i.url)) r = `FAIL 주소 기대 ${s.url} · 실제 ${i.url}`; }
        else if (s.text) { const i = await info(page); if (!i.text.includes(s.text)) r = `FAIL 글자 '${s.text}' 없음 (${i.key})`; }
        else if (s.expectDialog) { const i = await info(page); if (!i.dlg) r = "FAIL 확인 창이 안 열림"; }
        else if (s.expectNoDialog) { const i = await info(page); if (i.dlg) r = "FAIL 확인 창이 안 닫힘"; }
      } catch (e) { r = "FAIL 무반응/오류 " + String(e.message).split("\n")[0].slice(0, 120); }
      log.push(`#${n} ${JSON.stringify(s).slice(0, 80)} → ${r}`);
      if (r !== "ok") { ok = false; if (/click|fill/.test(Object.keys(s)[0]) || s.goto) break; }
    }
    const i = await info(page).catch(() => ({ key: "?" }));
    result.flows[id] = { pass: ok && errs.length === 0, end: i.key, pageErrors: errs, log: log.filter((l) => !l.endsWith("→ ok")) };
    console.log(`${id}: ${ok && errs.length === 0 ? "PASS" : "FAIL"} (끝 ${i.key})${result.flows[id].log.length ? "\n   " + result.flows[id].log.join("\n   ") : ""}${errs.length ? "\n   pageerror " + errs[0] : ""}`);
    await ctx.close();
  }
  const ids = Object.keys(result.flows);
  result.summary = { total: ids.length, pass: ids.filter((k) => result.flows[k].pass).length, fail: ids.filter((k) => !result.flows[k].pass) };
  fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
  console.log(JSON.stringify(result.summary));
  await browser.close();
})();
