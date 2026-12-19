// tail13.mjs <port> <tag> [--engine chromium|webkit]: MEASURE-13 part H.3, RU-373. `release-10-1-5.spec.ts:683` (e3)
// fails on the tip at "the tail seat owns its own edge": at 390 px its tail seat lies at 431 to 475 px and a hit there
// finds nothing. Its page (the harness pages build, hdist-tip: /tests-visual/release-10-1-5/harness.html, scene=seats,
// fit=0, maxw=360, persistent=1, twelve icon seats) read at 390 by 844, fine and coarse, the run scrolled to its start,
// middle and end as the test scrolls it: the viewport, the host's room (`maxw`), the dock's root, its plate (the glass),
// the run's port, the lead and tail persistent seats, the root's inline padding and the shed it writes, and the hit at
// the tail seat's centre. The cause is where the tail seat's box goes past the viewport: the root (the room) or the plate.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine, tag, reads: [] };
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const coarse of [false, true]) {
        const c = await b.newContext({ viewport: { width: 390, height: 844 }, ...(coarse ? { hasTouch: true, ...(engine === "chromium" ? { isMobile: true } : {}) } : {}) });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/tests-visual/release-10-1-5/harness.html?scene=seats&fit=0&maxw=360&persistent=1&kinds=${Array(12).fill("icon").join(",")}`);
            await p.waitForFunction(() => window.__ready, null, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.mouse.move(2, 2); await sleep(900);
            for (const at of ["start", "mid", "end"]) {
                const r = await p.evaluate(async (at) => {
                    const run = document.querySelector(".dock-run"); const range = run.scrollWidth - run.clientWidth;
                    run.scrollLeft = at === "start" ? 0 : at === "mid" ? range / 2 : range; await new Promise((res) => setTimeout(res, 500));
                    const B = (e) => { if (!e) return null; const q = e.getBoundingClientRect(); return [+q.left.toFixed(2), +q.right.toFixed(2)]; };
                    const d = run.closest(".glass-dock"); const cs = getComputedStyle(d);
                    const tail = document.querySelector('[data-witness="tail"]'); const tb = tail.getBoundingClientRect();
                    const hit = document.elementFromPoint(tb.left + tb.width / 2, tb.top + tb.height / 2);
                    let host = d.parentElement; const hostB = B(host);
                    return { at, vw: innerWidth, root: B(d), plate: B(d.querySelector(":scope > .dock-plate")), port: B(run), lead: B(document.querySelector('[data-witness="lead"]')), tail: B(tail), host: hostB, hostMax: getComputedStyle(host).maxWidth, padInline: [cs.paddingInlineStart, cs.paddingInlineEnd], shed: cs.getPropertyValue("--_dock-shed").trim() || null, ghost: cs.getPropertyValue("--_dock-ghost").trim() || null, whole: run.hasAttribute("data-run-whole"), hit: hit ? (hit.closest("[data-witness]")?.getAttribute("data-witness") ?? `${hit.tagName.toLowerCase()}.${String(hit.className).split(" ")[0]}`) : null };
                }, at);
                out.reads.push({ coarse, ...r });
                console.log(`tail13 ${engine} 390 ${coarse ? "coarse" : "fine"} ${at}: viewport ${r.vw}; host ${r.host?.join("..")} (max ${r.hostMax}); root ${r.root.join("..")}; plate ${r.plate?.join("..")}; port ${r.port.join("..")}; lead ${r.lead?.join("..")}; tail ${r.tail.join("..")}; pad ${r.padInline.join("/")}; shed ${r.shed}; ghost ${r.ghost}; whole-seat window ${r.whole}; the hit at the tail's centre: ${r.hit}`);
            }
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(new URL(`../../logs/m13-tail-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1)); }
