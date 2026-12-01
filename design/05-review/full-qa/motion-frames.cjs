// 모션 프레임 증거 — 화면을 실제 모션 켠 상태로 열고, 새로 생기는 애니메이션을 만들어지는 즉시 멈춘 뒤 currentTime 을 프레임 ms 로 옮겨 한 장씩 찍어 가로로 이어 붙인다 (개발 서버 5331 필요)
// 사용: node motion-frames.cjs <출력.png> <주소> <프레임ms,쉼표> [탭 이동 후 누를 탭 이름]
const path = require("path");
const ROOT = "~/Downloads/OPK Installation Technician";
const { chromium } = require(path.join(ROOT, "node_modules/playwright"));
const [out, url, framesArg, tabName] = process.argv.slice(2);
const frames = framesArg.split(",").map(Number);
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const page = await ctx.newPage();
  await page.addInitScript(() => {
    window.__hold = false; const seen = new WeakSet();
    const tick = () => { if (window.__hold) for (const a of document.getAnimations()) { if (seen.has(a)) continue; seen.add(a); if (a.effect && a.effect.getTiming().iterations === Infinity) continue; a.pause(); a.currentTime = 0; } requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    const st = window.setTimeout; window.setTimeout = (f, ms, ...r) => (window.__hold && ms === 450 ? 0 : st(f, ms, ...r));
  });
  await page.goto("http://localhost:5331/" + url, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1800);
  if (tabName) { await page.evaluate(() => { window.__hold = true; }); await page.click(`nav.s-tabbar button:has-text("${tabName}")`); }
  else { await page.evaluate(() => { window.__hold = true; }); await page.reload({ waitUntil: "domcontentloaded" }); await page.evaluate(() => { window.__hold = true; }); }
  await page.waitForTimeout(1600);
  const shots = [];
  for (const t of frames) {
    await page.evaluate((t) => { for (const a of document.getAnimations()) { if (a.effect && a.effect.getTiming().iterations === Infinity) continue; if (a.playState === "paused" || a.playState === "finished") a.currentTime = t; } }, t);
    await page.waitForTimeout(120);
    shots.push((await page.screenshot()).toString("base64"));
  }
  const pg = await ctx.newPage(); await pg.setViewportSize({ width: 400 * frames.length, height: 880 });
  await pg.setContent(`<body style="margin:0;display:flex;gap:10px;background:#777;font:700 16px sans-serif;color:#fff">${shots.map((x, i) => `<div style="width:390px"><div style="height:32px;line-height:32px;text-align:center">${frames[i]}ms</div><img src="data:image/png;base64,${x}" style="width:390px;height:844px"></div>`).join("")}</body>`);
  await pg.waitForTimeout(400); await pg.screenshot({ path: out }); await b.close();
})();
