// 시나리오 걷기 — 단계 목록(JSON 파일)을 차례로 실행하고 단계마다 주소 · 상태 · 열린 창 · 보이는 버튼을 적는다
// 단계: {goto:"/x"} {click:"글자"|"#testid"|"css=..."} {type:"1234"} {fill:["css",val]} {wait:ms} {shot:"name"} {back:true}
const path = require("path");
const fs = require("fs");
const ROOT = "~/Downloads/OPK Installation Technician";
const { chromium } = require(path.join(ROOT, "node_modules/playwright"));
const BASE = "http://localhost:5331";
const SHOTS = path.join(ROOT, "design/05-review/full-qa/shots");
fs.mkdirSync(SHOTS, { recursive: true });
const steps = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const quiet = process.argv[3] === "q";

async function info(page) {
  return page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
    const dlg = [...document.querySelectorAll("[role=dialog],[role=alertdialog]")].filter(vis).map((d) => d.getAttribute("data-testid") || d.getAttribute("aria-label") || "?");
    const btns = [...document.querySelectorAll("button,a[href],[role=button],[role=tab],[role=radio],[role=checkbox],[role=switch],input,textarea")].filter(vis)
      .map((e) => `${e.getAttribute("data-testid") || ""}:${(e.innerText || e.getAttribute("aria-label") || e.getAttribute("placeholder") || "").replace(/\s+/g, " ").trim().slice(0, 24)}${e.disabled || e.getAttribute("aria-disabled") === "true" ? "(비활성)" : ""}`);
    const h1 = [...document.querySelectorAll("h1,h2")].filter(vis).map((x) => x.innerText.trim()).slice(0, 3).join(" / ");
    return { url: location.pathname + location.search, view: document.documentElement.dataset.view, screen: document.documentElement.dataset.screen, hist: history.length, dlg, h1, btns };
  });
}

function loc(page, c) {
  if (c.startsWith("#")) return page.locator(`[data-testid="${c.slice(1)}"]`).first();
  if (c.startsWith("css=")) return page.locator(c.slice(4)).first();
  if (c.startsWith("role=")) { const [role, name] = c.slice(5).split("|"); return page.getByRole(role, { name }).first(); }
  return page.getByText(c, { exact: false }).first();
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, locale: "ko-KR" });
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errs.push(`[${m.type()}] ${m.text().slice(0, 240)}`); });
  page.on("pageerror", (e) => errs.push("[pageerror] " + String(e.message).slice(0, 240)));
  for (const [n, s] of steps.entries()) {
    let note = "";
    const t0 = Date.now();
    try {
      if (s.goto) { await page.goto(BASE + s.goto, { waitUntil: "domcontentloaded" }); await page.waitForTimeout(s.w ?? 1200); }
      else if (s.click) { await loc(page, s.click).click({ timeout: s.timeout ?? 3000, force: !!s.force }); await page.waitForTimeout(s.w ?? 900); }
      else if (s.type) { await page.keyboard.type(s.type, { delay: 20 }); await page.waitForTimeout(s.w ?? 400); }
      else if (s.fill) { await loc(page, s.fill[0]).fill(s.fill[1], { timeout: 3000 }); await page.waitForTimeout(s.w ?? 400); }
      else if (s.press) { await page.keyboard.press(s.press); await page.waitForTimeout(s.w ?? 600); }
      else if (s.wait) await page.waitForTimeout(s.wait);
      else if (s.back) { await page.goBack({ timeout: 3000 }).catch(() => {}); await page.waitForTimeout(s.w ?? 900); }
      else if (s.eval) note = JSON.stringify(await page.evaluate(s.eval)).slice(0, 600);
    } catch (e) { note = "실패: " + String(e.message).split("\n")[0].slice(0, 200); }
    const took = Date.now() - t0;
    if (s.shot) await page.screenshot({ path: path.join(SHOTS, `flow-${s.shot}.png`) });
    const i = await info(page).catch((e) => ({ err: String(e) }));
    const e = errs.splice(0);
    console.log(`#${n} ${JSON.stringify(s)} (${took}ms) ${note}\n   → ${i.url} [${i.screen}.${i.view}] h=${i.hist} dlg=${JSON.stringify(i.dlg)} 제목=${i.h1}${(quiet && !s.btns) || i.url === "/" ? "" : "\n   버튼: " + (i.btns || []).join(" , ")}${e.length ? "\n   오류: " + e.join(" ; ") : ""}`);
  }
  await browser.close();
})();
