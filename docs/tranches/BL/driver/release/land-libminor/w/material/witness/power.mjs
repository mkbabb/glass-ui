// power.mjs <dist> <label>: first paint of `/` under a phone's network, and the low-power mark with GPU compositing off.
import fs from "node:fs"; import path from "node:path"; import { HERE, chromium, hex, mean, read, serve } from "./lib.mjs";
const [dist, label] = process.argv.slice(2); const s = await serve(path.resolve(dist));
const out = path.join(HERE, "../readings", `power-${label}`); fs.mkdirSync(out, { recursive: true });
const GPU = ["--enable-unsafe-webgpu", "--ignore-gpu-blocklist", "--use-angle=metal"], SOFT = ["--disable-gpu", "--disable-gpu-compositing", "--disable-software-rasterizer"];
const say = (o) => { console.log(JSON.stringify(o)); };
try {
  for (const [arm, args] of [["gpu", GPU], ["software", SOFT]]) {
    const b = await chromium.launch({ args });
    try {
      if (arm === "gpu") for (let run = 0; run < 2; run++) {
        const c = await b.newContext({ viewport: { width: 390, height: 844 } });
        try {
          const p = await c.newPage(); const cdp = await c.newCDPSession(p);
          await cdp.send("Network.enable"); await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 }); await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
          const html = await (await fetch(s.base + "/")).text();
          const nav = p.goto(s.base + "/", { waitUntil: "load" });
          if (run === 0) { await p.waitForTimeout(1300); await p.screenshot({ timeout: 60000 }); fs.writeFileSync(path.join(out, "boot-1300ms.png"), await p.screenshot({ timeout: 60000 })); }
          await nav; await p.waitForTimeout(1500);
          const r = await p.evaluate(() => ({ fcp: Math.round(performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? -1), load: Math.round(performance.getEntriesByType("navigation")[0].loadEventEnd), shift: +performance.getEntriesByType("layout-shift").reduce((n, e) => n + e.value, 0).toFixed(3), bootGone: !document.querySelector(".boot"), app: !!document.querySelector(".demo-app-shell") }));
          say({ gate: "boot", label, run, ...r, firstHtml: /<div id="app">\s*<\/div>/.test(html) ? 0 : html.length, pass: r.fcp > 0 && r.fcp <= 1000 && r.app });
        } finally { await c.close(); }
      }
      if (!process.env.BOOT) for (const [width, height] of [[1440, 900], [390, 844]]) for (const scheme of ["light", "dark"]) for (const route of ["/dock/nav", "/forms/select", "/containers/dialog"]) {
        const c = await b.newContext({ viewport: { width, height }, colorScheme: scheme });
        try {
          const p = await c.newPage(); await p.goto(s.base + route, { waitUntil: "networkidle" }); await p.waitForTimeout(1200);
          fs.writeFileSync(path.join(out, `${arm}-${scheme}-${width}${route.replaceAll("/", "-")}.png`), await p.screenshot());
          const r = await p.evaluate(async () => { const gl = document.createElement("canvas").getContext("webgl2"); const ext = gl?.getExtension("WEBGL_debug_renderer_info"); const on = [...document.querySelectorAll("*")].filter((e) => { const f = getComputedStyle(e).backdropFilter; const b = e.getBoundingClientRect(); return f !== "none" && !/blur\(0px\)/.test(f) && b.width && b.height; }); const plate = document.querySelector(".dock-plate"); return { mark: document.documentElement.getAttribute("data-glass-power"), renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : null, adapter: !!(await navigator.gpu?.requestAdapter().catch(() => null)), blurred: on.length, names: on.slice(0, 4).map((e) => String(e.className).slice(0, 40)), plate: plate && getComputedStyle(plate).backdropFilter, plateBg: plate && getComputedStyle(plate).backgroundColor }; });
          say({ gate: "power", label, arm, scheme, width, route, ...r, pass: arm === "software" ? r.mark === "low" && r.blurred === 0 : r.mark === null && r.blurred > 0 });
        } finally { await c.close(); }
      }
    } finally { await b.close(); }
  }
} finally { s.close(); }
