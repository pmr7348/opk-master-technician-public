// 상태 화면(그림 + 제목 + 설명) 제목의 세로 위치(y)를 모든 주소에서 잰다 — fq-ui-10 (개발 서버 5331 필요)
// titleY = 스크롤 영역 위쪽 기준 제목 거리
// 사용: node status-title-y.cjs [결과.json] [폭]
const path = require("path"), fs = require("fs");
const ROOT = "~/Downloads/OPK Installation Technician";
const { chromium } = require(path.join(ROOT, "node_modules/playwright"));
const routes = JSON.parse(fs.readFileSync(path.join(ROOT, "design/04-build/routes.json"), "utf8")).routes.filter((r) => !r.overlays);
const OUT = process.argv[2] || path.join(ROOT, "design/05-review/full-qa/status-title-y.json");
const W = +(process.argv[3] || 390);
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: W, height: 844 } }); const out = [];
  const page = await ctx.newPage();
  for (const r of routes) {
    await page.goto("http://localhost:5331" + r.url, { waitUntil: "domcontentloaded" }); await page.waitForTimeout(900);
    const m = await page.evaluate(() => {
      const sc = document.querySelector(".b-scroll"); if (!sc) return null;
      const box = [...sc.children].find((c) => c.matches(".s-empty, .k-pend, .i-wait, .a-ok, .t-done-hero, .s-status, .s3-status"));
      if (!box) return null;
      const h = box.querySelector("h1, h2, .s-empty-h, p"); const img = box.querySelector("img, svg");
      const bb = box.getBoundingClientRect(); const hb = h && h.getBoundingClientRect(); const ib = img && img.getBoundingClientRect();
      const top = document.querySelector(".b-top, header"); const bar = document.querySelector(".b-bar, footer");
      return { cls: box.className.split(" ").slice(0, 2).join("."), boxY: Math.round(bb.top), boxH: Math.round(bb.height), titleY: hb ? Math.round(hb.top - sc.getBoundingClientRect().top) : null, titleAbs: hb ? Math.round(hb.top) : null, titleBottom: hb ? Math.round(hb.bottom) : null, imgY: ib ? Math.round(ib.top) : null, imgH: ib ? Math.round(ib.height) : null, scTop: Math.round(sc.getBoundingClientRect().top), scBottom: Math.round(sc.getBoundingClientRect().bottom), barY: bar ? Math.round(bar.getBoundingClientRect().top) : null };
    });
    if (m) out.push({ route: r.screen + "." + r.state, ...m });
  }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  const byY = {}; for (const o of out) (byY[o.titleY] = byY[o.titleY] || []).push(o.route);
  console.log("상태 화면", out.length, "곳 · 제목 y 종류", Object.keys(byY).length);
  for (const k of Object.keys(byY).sort((a, b) => a - b)) console.log(k, byY[k].length, byY[k].slice(0, 6).join(" "));
  await b.close();
})();
