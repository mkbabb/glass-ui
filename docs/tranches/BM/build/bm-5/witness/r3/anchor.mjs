import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
const eng = process.argv[2] === "webkit" ? webkit : chromium;
const browser = await eng.launch({ headless: true });
try {
  const ctx = await browser.newContext({ viewport: { width: 800, height: 700 } });
  const page = await ctx.newPage();
  await page.goto("file://" + new URL("./anchor.html", import.meta.url).pathname);
  const r = await page.evaluate(() => {
    const out = { ua: navigator.userAgent.slice(-60), anchor: CSS.supports("anchor-name: --a"), size: CSS.supports("width: anchor-size(width)"), noclip: CSS.supports("mask-clip: no-clip"), comp: CSS.supports("mask-composite: intersect") };
    const sr = document.getElementById("host").shadowRoot;
    for (const i of [1,2,3,4]) {
      const root = (i===4?sr:document).getElementById("r"+i), body=(i===4?sr:document).getElementById("b"+i);
      body.showPopover();
      const a=root.getBoundingClientRect(), b=body.getBoundingClientRect();
      out["f"+i]={rx:a.x,ry:a.y,rw:a.width,bx:b.x,by:b.y,bw:b.width,bh:b.height};
    }
    const sc=document.getElementById("sc"); sc.scrollTop=30;
    const a=document.getElementById("r1").getBoundingClientRect(), b=document.getElementById("b1").getBoundingClientRect();
    out.afterScroll={ry:a.y,by:b.y};
    // pointer-events none + capture
    const b2=document.getElementById("b2"); b2.style.pointerEvents="none";
    return out;
  });
  console.log(JSON.stringify(r, null, 1));
  await ctx.close();
} finally { await browser.close(); }
