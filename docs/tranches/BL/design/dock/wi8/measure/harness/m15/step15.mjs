// step15.mjs steps <port> <log.json> [--engine chromium|webkit]: the fifteenth pass, H.2 (RU-448), m12/p443.mjs's steps
// reader with nothing of its own written: the seat is pressed with the mouse and its painted fill read on the build's own
// pressed step, so ru214-2pct (the step back at 2 %) and s12-tabclip can show. Floor 1.1 off the hovered fill, as RU-214 has it.
// p443.mjs's header follows.
// p443.mjs crop <port> <out-dir> <log.json> [--engine chromium|webkit]
// p443.mjs steps <port> <log.json> [--engine chromium|webkit]: MEASURE-12 part H.4, the resume (RU-283).
//   crop   `release-11-1-1-reduce.spec.ts:443` read for cause: its own page (reduce-harness.html, and exits-harness for
//          the menu row, from the harness-pages build), Reduce Motion, each control held pressed as the spec holds it
//          (`holdPress`, copied: the pointer rests on the control 300 ms, the rest crop, a 300 ms hold, the held crop):
//          on chromium-phone by a finger through CDP's tap gesture (390 by 844, device scale 3, touch), on
//          chromium-desktop and webkit-desktop by the mouse (1440 by 900). Per control: the spec's `painted` (the share
//          of the crop whose summed RGB moved by over 12 of 765), the fills at rest and held, `:active` frames, and the
//          summed RGB change per pixel as a histogram (0-12, 13-24, 25-48, 49-96, over 96) with its median; the crops
//          are written to <out-dir>. On a phone a press counts as hover, so the rest crop is the seat untouched and the
//          held one hover and press together; on the desktop both carry the hover.
//   steps  RU-214 as folded: the dock's press layer under Reduce Motion at 4, 6 and 8 % (`--_dock-press-step` on the
//          dock), against the hover step: dock-comp's nav and dials on the warm field, light and dark, 1440, the dock
//          open, a resting seat (not current) hovered and then held down by the mouse. Each fill is the modal colour of
//          the seat's content box in a twin shot with its direct glyph hidden (ink9's form); the reading is the held
//          fill against the hovered fill (WCAG ratio). The weakest step that stands 1.1 or more off the hover step on
//          both grounds is printed.
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const a = process.argv.slice(2); const mode = a[0];
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const launch = () => pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
function diff(a, b) {
    const [pa, pb] = [PNG.sync.read(a), PNG.sync.read(b)];
    if (pa.width !== pb.width || pa.height !== pb.height) return { painted: -1 };
    const h = [0, 0, 0, 0, 0]; const ds = []; let moved = 0;
    for (let i = 0; i < pa.data.length; i += 4) {
        const d = Math.abs(pa.data[i] - pb.data[i]) + Math.abs(pa.data[i + 1] - pb.data[i + 1]) + Math.abs(pa.data[i + 2] - pb.data[i + 2]);
        ds.push(d); if (d > 12) moved++;
        h[d <= 12 ? 0 : d <= 24 ? 1 : d <= 48 ? 2 : d <= 96 ? 3 : 4]++;
    }
    ds.sort((x, y) => x - y);
    const n = pa.width * pa.height;
    return { painted: +(moved / n).toFixed(3), hist: h.map((v) => +(v / n).toFixed(3)), median: ds[ds.length >> 1], p90: ds[Math.floor(ds.length * 0.9)], max: ds.at(-1), px: [pa.width, pa.height] };
}
async function holdPress(page, sel, cdp, pseudo, stem) {
    await page.locator(sel).first().scrollIntoViewIfNeeded();
    const box = await page.locator(sel).first().boundingBox();
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    const clip = { x: box.x - 2, y: box.y - 2, width: box.width + 4, height: box.height + 4 };
    if (!cdp) await page.mouse.move(x, y);
    await page.waitForTimeout(300);
    const restShot = await page.screenshot({ clip });
    const fillOf = (el, ps) => { const cs = getComputedStyle(el, ps || null); return `${cs.backgroundColor} ${cs.backgroundImage}`; };
    const restFill = await page.locator(sel).first().evaluate(fillOf, pseudo);
    await page.evaluate((s) => { const el = document.querySelector(s); window.__act = 0; window.__actOn = true; const t = () => { if (el.matches(":active")) window.__act++; if (window.__actOn) requestAnimationFrame(t); }; requestAnimationFrame(t); }, sel);
    const hold = cdp ? cdp.send("Input.synthesizeTapGesture", { x, y, duration: 900, gestureSourceType: "touch" }) : null;
    if (!hold) await page.mouse.down();
    await page.waitForTimeout(300);
    const heldShot = await page.screenshot({ clip });
    const heldFill = await page.locator(sel).first().evaluate(fillOf, pseudo);
    const active = await page.evaluate(() => { window.__actOn = false; return window.__act; });
    if (hold) await hold; else await page.mouse.up();
    await page.waitForTimeout(300);
    if (stem) { mkdirSync(stem.replace(/\/[^/]*$/, ""), { recursive: true }); writeFileSync(`${stem}.rest.png`, restShot); writeFileSync(`${stem}.held.png`, heldShot); }
    const geo = await page.locator(sel).first().evaluate((e, ps) => { const cs = getComputedStyle(e, ps || null); const r = e.getBoundingClientRect(); const n = (k) => parseFloat(cs[k]) || 0; const cw = r.width - n("paddingLeft") - n("paddingRight"), ch = r.height - n("paddingTop") - n("paddingBottom"); return { w: +r.width.toFixed(2), h: +r.height.toFixed(2), clip: cs.backgroundClip, pad: `${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft}`, radius: cs.borderTopLeftRadius, contentShare: +((cs.backgroundClip === "content-box" ? cw * ch : r.width * r.height) / ((r.width + 4) * (r.height + 4))).toFixed(3) }; }, pseudo);
    return { rest: +box.width.toFixed(2), active, fill: [restFill, heldFill], geo, ...diff(restShot, heldShot) };
}
if (mode === "crop") {
    const [, port, outDir, logFile] = a;
    const projects = engine === "webkit" ? ["webkit-desktop"] : ["chromium-phone", "chromium-desktop"];
    const out = { engine, projects: {} };
    const b = await launch();
    try {
        for (const project of projects) {
            const phone = project.endsWith("phone");
            const c = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, reducedMotion: "reduce" } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
            try {
                const page = await c.newPage();
                const cdp = phone ? await c.newCDPSession(page) : null;
                const go = async (path) => { await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto(`http://127.0.0.1:${port}${path}`, { timeout: 20000 }); await page.locator("body[data-ready='1']").waitFor({ state: "attached" }); await page.waitForTimeout(400); };
                const reads = {};
                await go("/tests-visual/release-11-1-1/reduce-harness.html");
                for (const [name, sel] of Object.entries({ Button: '[data-testid="r-button"]', "icon seat": '[data-testid="r-press-icon"]', "tab seat": '[data-testid="r-press-tab"]', "pressable Card": '[data-testid="r-card"]', "SortableList handle": '[data-testid="r-handle"]' })) reads[name] = await holdPress(page, sel, cdp, "", `${outDir}/p443.${project}.${name.replace(/\W+/g, "-")}`);
                await go("/tests-visual/release-11-1-1/exits-harness.html");
                const mb = await page.locator('[data-testid="x-menu"]').first().boundingBox();
                if (phone) await page.touchscreen.tap(mb.x + mb.width / 2, mb.y + mb.height / 2); else await page.mouse.click(mb.x + mb.width / 2, mb.y + mb.height / 2);
                await page.locator('[data-testid="x-menu-content"][data-state="open"]').waitFor({ timeout: 5000 }).catch(() => {});
                await page.waitForTimeout(500);
                try { reads["menu row"] = await holdPress(page, '[data-testid="x-item-Share"]', cdp, "", `${outDir}/p443.${project}.menu-row`); } catch (e) { console.log(`p443 ${project} menu row: not read (${String(e).split("\n")[0].slice(0, 120)})`); }
                await go("/tests-visual/release-11-1-1/reduce-harness.html");
                const db = await page.locator('[data-testid="r-dialog"]').first().boundingBox();
                if (phone) await page.touchscreen.tap(db.x + db.width / 2, db.y + db.height / 2); else await page.mouse.click(db.x + db.width / 2, db.y + db.height / 2);
                await page.locator('[data-testid="r-dialog-content"][data-state="open"]').waitFor({ timeout: 5000 }).catch(() => {});
                await page.waitForTimeout(500);
                try { reads["Dialog close plate"] = await holdPress(page, '[data-testid="r-dialog-content"] [data-slot="dialog-close"]', cdp, "::before", `${outDir}/p443.${project}.dialog-close`); } catch (e) { console.log(`p443 ${project} Dialog close plate: not read (${String(e).split("\n")[0].slice(0, 120)})`); }
                out.projects[project] = reads;
                for (const [name, r] of Object.entries(reads)) console.log(`p443 ${project} ${name}: painted ${r.painted} (the spec asks 0.25), per pixel summed RGB median ${r.median}, 90th ${r.p90}, largest ${r.max}; share by band 0-12/13-24/25-48/49-96/>96 ${r.hist?.join("/")}; the box ${r.geo.w}x${r.geo.h}, background clip ${r.geo.clip}, padding ${r.geo.pad}, radius ${r.geo.radius}, its fill area ${r.geo.contentShare} of the crop; :active on ${r.active} frames; fill rest ${r.fill[0].slice(0, 70)} -> held ${r.fill[1].slice(0, 110)} -> ${r.painted >= 0.25 && r.active > 0 && r.fill[0] !== r.fill[1] ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    } finally { await b.close(); writeFileSync(logFile, JSON.stringify(out, null, 1)); }
} else if (mode === "steps") {
    const [, port, logFile] = a;
    const out = { engine, rows: [] };
    const FILL = async ({ b64, sel }) => {
        const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" }));
        const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0); const img = g.getImageData(0, 0, bm.width, bm.height);
        const el = document.querySelector(sel); const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); const n = (k) => parseFloat(cs[k]) || 0;
        const q = { l: r.left + n("borderLeftWidth") + n("paddingLeft"), r: r.right - n("borderRightWidth") - n("paddingRight"), t: r.top + n("borderTopWidth") + n("paddingTop"), b: r.bottom - n("borderBottomWidth") - n("paddingBottom") };
        const m = new Map();
        for (let y = Math.ceil(q.t); y < Math.floor(q.b); y++) for (let x = Math.ceil(q.l); x < Math.floor(q.r); x++) { const i = (y * img.width + x) * 4; const k = (img.data[i] >> 4) * 256 + (img.data[i + 1] >> 4) * 16 + (img.data[i + 2] >> 4); const e = m.get(k) || [0, 0, 0, 0]; e[0] += img.data[i]; e[1] += img.data[i + 1]; e[2] += img.data[i + 2]; e[3]++; m.set(k, e); }
        let best = null; for (const e of m.values()) if (!best || e[3] > best[3]) best = e;
        return best ? [best[0] / best[3], best[1] / best[3], best[2] / best[3]].map((v) => +v.toFixed(1)) : null;
    };
    const CR = (u, v) => { const l = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); const L = (p) => 0.2126 * l(p[0]) + 0.7152 * l(p[1]) + 0.0722 * l(p[2]); const x = L(u), y = L(v); return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(4); };
    const b = await launch();
    try {
        for (const step of ["build"]) for (const page of ["nav", "dials"]) for (const scheme of ["light", "dark"]) {
            const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: scheme, reducedMotion: "reduce" });
            try {
                const p = await c.newPage();
                await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=${page}&ground=field${scheme === "dark" ? "&scheme=dark" : ""}`);
                await p.waitForFunction(() => window.__animReady === true, null, { timeout: 60000 }).catch(() => {});
                await p.waitForSelector("[data-story-stage] .glass-dock", { timeout: 60000 });
                if (scheme === "dark") await p.evaluate(() => document.documentElement.classList.add("dark"));
                await sleep(2000); await p.mouse.move(2, 2); await sleep(300);
                const bx = await p.evaluate(() => { const r = document.querySelector("[data-story-stage] .glass-dock").getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
                await p.mouse.move(bx.x - 6, bx.y); await p.mouse.move(bx.x, bx.y, { steps: 3 }); await sleep(900);
                if (!(await p.evaluate(() => document.querySelector("[data-story-stage] .glass-dock").classList.contains("expanded")))) { await p.mouse.click(bx.x, bx.y); await sleep(900); }
                const st = await p.evaluate(() => {
                    const d = document.querySelector("[data-story-stage] .glass-dock");
                    const MARK = "[aria-current='page'], [aria-current='true'], [data-active]:not([data-active='false']), [aria-selected='true'], [aria-pressed='true']";
                    const seats = [...d.querySelectorAll(".dock-icon-button, .dock-tab-button")].filter((e) => e.checkVisibility() && e.getBoundingClientRect().width > 8 && !e.matches(MARK) && !e.closest(".dock-layer--summary"));
                    const s = seats[0]; if (!s) return null; s.setAttribute("data-p443", ""); const r = s.getBoundingClientRect();
                    return { x: r.x + r.width / 2, y: r.y + r.height / 2, name: s.getAttribute("aria-label") || s.textContent.trim().slice(0, 12), step: getComputedStyle(d).getPropertyValue("--_dock-press-step").trim() };
                });
                if (!st) { out.rows.push({ step, page, scheme, missing: true }); continue; }
                const twin = async () => { await p.evaluate((on) => { for (const g of document.querySelectorAll("[data-p443] > :is(svg, img, picture)")) g.style.visibility = on ? "hidden" : ""; }, true); await sleep(60); const s64 = (await p.screenshot({ type: "png" })).toString("base64"); await p.evaluate(() => { for (const g of document.querySelectorAll("[data-p443] > :is(svg, img, picture)")) g.style.visibility = ""; }); return s64; };
                await p.mouse.move(st.x, st.y, { steps: 2 }); await sleep(450);
                const hovered = await p.evaluate(FILL, { b64: await twin(), sel: "[data-p443]" });
                await p.mouse.down(); await sleep(350);
                const held = await p.evaluate(FILL, { b64: await twin(), sel: "[data-p443]" });
                const active = await p.evaluate(() => document.querySelector("[data-p443]").matches(":active"));
                await p.mouse.up(); await sleep(200);
                const rec = { step, page, scheme, seat: st.name, tokenRead: st.step, hovered, held, active, heldAgainstHovered: hovered && held ? CR(held, hovered) : null };
                out.rows.push(rec);
                console.log(`step15 ${engine} ${page} ${scheme} (${st.name}, token ${st.step}): hovered ${hovered} held ${held} (:active ${active}) -> held against hovered ${rec.heldAgainstHovered}`);
            } finally { await c.close(); }
        }
    } finally {
        await b.close();
        const by = {}; for (const r of out.rows.filter((r) => r.heldAgainstHovered != null)) (by[r.step] ??= []).push(r.heldAgainstHovered);
        out.weakest = Object.entries(by).map(([s, v]) => ({ step: s, min: Math.min(...v), stands: Math.min(...v) >= 1.1 })).sort((x, y) => x.step - y.step);
        console.log(`step15 ${engine}: ${out.weakest.map((w) => `the build's own step, weakest ${w.min.toFixed(3)} ${w.stands ? "stands 1.1 off" : "under 1.1"}`).join("; ")}`);
        writeFileSync(logFile, JSON.stringify(out, null, 1));
    }
}
