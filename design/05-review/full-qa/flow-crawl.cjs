// 모든 화면×상태에서 누르는 요소를 하나씩 눌러 반응을 기록한다 (읽기 전용 점검)
const path = require("path");
const fs = require("fs");
const ROOT = "~/Downloads/OPK Installation Technician";
const { chromium } = require(path.join(ROOT, "node_modules/playwright"));
const BASE = "http://localhost:5331";
const OUT = process.argv[2];
const ONLY = process.argv[3] ? new RegExp(process.argv[3]) : null;
const WORKERS = 10;
const routes = require(path.join(ROOT, "design/04-build/routes.json")).routes.filter((r) => !ONLY || ONLY.test(`${r.screen}.${r.state}`));

// 페이지 안에서 누르는 요소를 차례대로 모은다 (같은 화면이면 같은 순서)
const ENUM = (scope) => {
  const SEL = 'button, a[href], [role=button], [role=tab], [role=radio], [role=checkbox], [role=switch], [role=option], [role=link], [role=menuitem], input, textarea, select, summary, label';
  const root = scope ? document.querySelectorAll(scope) : [document.body];
  const set = new Set();
  for (const r of root) {
    r.querySelectorAll(SEL).forEach((e) => set.add(e));
    r.querySelectorAll("div,span,li,article,section,img,svg").forEach((e) => {
      if (getComputedStyle(e).cursor === "pointer" && !e.closest(SEL) && !(e.parentElement && getComputedStyle(e.parentElement).cursor === "pointer")) set.add(e);
    });
  }
  const out = [];
  for (const e of set) {
    if (e.tagName === "LABEL" && e.querySelector("input,button")) continue;
    if (e.tagName === "INPUT" && (e.type === "hidden")) continue;
    // 숨은 입력(체크박스 · 스위치 내부)은 바깥 라벨을 누른다
    const r = e.getBoundingClientRect();
    const cs = getComputedStyle(e);
    const vis = r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && Number(cs.opacity) > 0.01;
    if (!vis) continue;
    if (e.closest("[inert]") || e.closest("[aria-hidden=true]") && !e.matches("button,a")) continue;
    out.push(e);
  }
  return out;
};

const DESCRIBE = (els) => els.map((e, i) => {
  const r = e.getBoundingClientRect();
  return {
    i, tag: e.tagName.toLowerCase(), type: e.type || "", role: e.getAttribute("role") || "", testid: e.getAttribute("data-testid") || (e.closest("[data-testid]") || {}).getAttribute?.("data-testid") || "",
    aria: e.getAttribute("aria-label") || "", text: (e.innerText || e.value || e.getAttribute("alt") || "").replace(/\s+/g, " ").trim().slice(0, 40),
    disabled: !!(e.disabled || e.getAttribute("aria-disabled") === "true" || e.getAttribute("data-disabled") !== null),
    x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height), inDialog: !!e.closest('[role=dialog],[role=alertdialog]'),
  };
});

async function snap(page) {
  return page.evaluate(() => {
    const dlg = [...document.querySelectorAll('[role=dialog],[role=alertdialog]')].filter((d) => { const r = d.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(d).visibility !== "hidden"; });
    const txt = (document.body.innerText || "").replace(/[0-9]/g, "").replace(/\s+/g, " ");
    let h = 0; for (let k = 0; k < txt.length; k++) h = (h * 31 + txt.charCodeAt(k)) | 0;
    const ae = document.activeElement;
    const sel = [...document.querySelectorAll('[aria-checked=true],[aria-selected=true],[aria-pressed=true],[aria-expanded=true],[data-checked],input:checked,.is-on,.is-sel,.is-active')].map((x) => (x.getAttribute('data-testid')||x.className||x.tagName)).join('|');
    for (let k = 0; k < sel.length; k++) h = (h * 31 + sel.charCodeAt(k)) | 0;
    return { url: location.pathname + location.search, dlg: dlg.length, dlgIds: dlg.map((d) => d.getAttribute("data-testid") || d.getAttribute("aria-label") || "").join("|"), hash: h, len: txt.length, view: document.documentElement.dataset.view || "", focus: ae ? ae.tagName + (ae.getAttribute("data-testid") ? "#" + ae.getAttribute("data-testid") : "") : "" };
  });
}

async function open(page, url) {
  await page.goto(BASE + url, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForTimeout(1100);
}

async function clickAndObserve(page, idx, scope, errs) {
  const before = await snap(page);
  const e0 = errs.length;
  const handle = await page.evaluateHandle(([i, s, ENUMs]) => { const f = eval(ENUMs); return f(s)[i]; }, [idx, scope, `(${ENUM.toString()})`]);
  const el = handle.asElement();
  if (!el) return { kind: "missing" };
  let clickErr = "";
  const isInput = await el.evaluate((e) => ["INPUT", "TEXTAREA"].includes(e.tagName) && !["checkbox", "radio"].includes(e.type));
  const t0 = Date.now();
  try {
    if (isInput) {
      await el.click({ timeout: 2500 });
      await page.keyboard.type("1234", { delay: 10 });
    } else await el.click({ timeout: 2500 });
  } catch (e) {
    clickErr = String(e.message || e).split("\n").slice(0, 3).join(" ").slice(0, 300);
  }
  const waited = Date.now() - t0;
  await page.waitForTimeout(800);
  let after;
  try { after = await snap(page); } catch (e) { after = { url: "?", dlg: -1, hash: 0 }; }
  let inputVal = null;
  if (isInput) { try { inputVal = await el.evaluate((e) => e.value); } catch { inputVal = "?"; } }
  const errors = errs.slice(e0);
  let kind;
  if (clickErr) kind = "click-failed";
  else if (after.url !== before.url) kind = "navigate";
  else if (after.dlg > before.dlg) kind = "overlay-open";
  else if (after.dlg < before.dlg) kind = "overlay-close";
  else if (after.hash !== before.hash || after.view !== before.view) kind = "dom-change";
  else if (isInput) kind = inputVal && inputVal.length ? "input-ok" : "input-none";
  else kind = "none";
  return { kind, before: { url: before.url, dlg: before.dlg, view: before.view }, after: { url: after.url, dlg: after.dlg, dlgIds: after.dlgIds, view: after.view }, waited, clickErr, errors, inputVal };
}

async function crawlRoute(ctx, r) {
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text().slice(0, 200)); });
  page.on("pageerror", (e) => errs.push("pageerror: " + String(e.message).slice(0, 200)));
  const res = { key: `${r.screen}.${r.state}`, url: r.url, items: [], loadErrors: [] };
  try {
    await open(page, r.url);
    res.loadErrors = errs.slice();
    const desc = await page.evaluate(([a, b]) => { const f = eval(a); const d = eval(b); return d(f(null)); }, [`(${ENUM.toString()})`, `(${DESCRIBE.toString()})`]);
    res.clickables = desc;
    for (const d of desc) {
      if (d.disabled) { res.items.push({ ...d, result: { kind: "disabled" } }); continue; }
      await open(page, r.url);
      // 같은 요소인지 확인
      const now = await page.evaluate(([a, b, i]) => { const f = eval(a); const dd = eval(b); const x = dd(f(null)); return x[i]; }, [`(${ENUM.toString()})`, `(${DESCRIBE.toString()})`, d.i]);
      if (!now || now.text !== d.text || now.testid !== d.testid) { res.items.push({ ...d, result: { kind: "unstable" } }); continue; }
      const result = await clickAndObserve(page, d.i, null, errs);
      const item = { ...d, result };
      // 겹침 화면이 열렸으면 그 안의 누르는 요소도 하나씩
      if (result.kind === "overlay-open") {
        const inner = await page.evaluate(([a, b]) => { const f = eval(a); const dd = eval(b); return dd(f('[role=dialog],[role=alertdialog]')); }, [`(${ENUM.toString()})`, `(${DESCRIBE.toString()})`]);
        item.inner = [];
        for (const k of inner.slice(0, 12)) {
          if (k.disabled) { item.inner.push({ ...k, result: { kind: "disabled" } }); continue; }
          await open(page, r.url);
          const again = await clickAndObserve(page, d.i, null, errs);
          if (again.kind !== "overlay-open") { item.inner.push({ ...k, result: { kind: "reopen-failed" } }); continue; }
          const ir = await clickAndObserve(page, k.i, '[role=dialog],[role=alertdialog]', errs);
          item.inner.push({ ...k, result: ir });
        }
      }
      res.items.push(item);
    }
  } catch (e) {
    res.fatal = String(e.message || e).slice(0, 300);
  }
  await page.close();
  return res;
}

(async () => {
  const browser = await chromium.launch();
  const queue = routes.slice();
  const results = [];
  let done = 0;
  async function worker() {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, locale: "ko-KR" });
    while (queue.length) {
      const r = queue.shift();
      const res = await crawlRoute(ctx, r);
      results.push(res);
      done++;
      if (done % 10 === 0) console.log(`${done}/${routes.length}`);
      fs.writeFileSync(OUT, JSON.stringify(results));
    }
    await ctx.close();
  }
  await Promise.all(Array.from({ length: WORKERS }, worker));
  fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
  await browser.close();
  console.log("done", results.length);
})();
