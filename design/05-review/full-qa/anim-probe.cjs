// 모션 프로브 — 화면을 실제 모션 켠 상태로 열어 시작한 애니메이션을 기록한다 (개발 서버 5331 필요)
// 사용: node anim-probe.cjs "offer-preview?state=success" [폭] [탭:다음화면]
const path = require("path");
const ROOT = "~/Downloads/OPK Installation Technician";
const { chromium } = require(path.join(ROOT, "node_modules/playwright"));
const BASE = process.env.BASE || "http://localhost:5331";
const url = process.argv[2]; const w = +(process.argv[3] || 390);
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: w, height: 844 } }); const page = await ctx.newPage();
  await page.addInitScript(() => {
    window.__rec = []; const seen = new WeakSet(); const t0 = performance.now();
    const sel = (e) => { if (!e) return "?"; let s = e.tagName.toLowerCase(); if (e.className && typeof e.className === "string") s += "." + e.className.trim().split(/\s+/).slice(0, 2).join("."); return s; };
    const tick = () => { for (const a of document.getAnimations()) { if (seen.has(a)) continue; seen.add(a); const ef = a.effect; const tm = ef.getTiming(); const el = ef.target;
      if (el && el.closest && el.closest(".seed-skeleton, [class*=skeleton]")) continue;
      window.__rec.push({ at: Math.round(performance.now() - t0), name: a.animationName || a.transitionProperty || "?", sel: sel(el), text: (el.textContent || "").trim().slice(0, 18), delay: tm.delay, dur: tm.duration, it: tm.iterations === Infinity ? "inf" : tm.iterations }); } requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  await page.goto(BASE + "/" + url, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3500);
  const rec = await page.evaluate(() => window.__rec);
  const real = rec.filter((r) => !/^(seed-|transition|background|color|transform|opacity|box-shadow|border)/.test(r.name) && r.name !== "?" );
  console.log(url, "@", w, "총", rec.length, "· 애니메이션(전환 제외)", real.length);
  for (const r of real) console.log(String(r.at).padStart(5), r.name.padEnd(16), "delay", String(r.delay).padStart(5), "dur", String(r.dur).padStart(5), "it", r.it, r.sel, JSON.stringify(r.text));
  await b.close();
})();
