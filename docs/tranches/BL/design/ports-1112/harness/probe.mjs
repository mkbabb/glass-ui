// probe.mjs — the early five's witnesses on the ports page.
//
//   node probe.mjs <engine> <port> <out.json> [cell,cell,...|all]
//
// engine: chromium | webkit. One browser per run, a new context per cell, everything
// closed in finally. Each cell runs at two viewports and in both schemes:
//   1440   a desktop context, 1440x900, mouse
//   390    a phone context, 390x844, isMobile + hasTouch. Taps are touchscreen.tap in
//          both engines. Drags are CDP Input.dispatchTouchEvent in Chromium (real touch
//          input); Playwright WebKit has no touch-move input, so its 390 drag runs in a
//          390x844 context with a mouse ("390-mouse") and says so.
// Cells:
//   range         each thumb's name: the attributes, Playwright's accessible name, and in
//                 Chromium the engine's own AX tree
//   sheet-slider  a thumb drag and a track drag on a range Slider inside a detented Sheet:
//                 the value moves, the sheet does not, and the sheet never drags
//   sheet-option  a tap on a Command option inside a detented Sheet picks it
//   sheet-close   the ✕ of a Sheet with no detents whose header is position: relative:
//                 the share of its face that hit-tests to it, and a press on its left half
//   command-term  an inline Command whose host clears its term on a pick keeps it clear
//
// Run under the guard: guarded [--exclusive webkit] --timeout 20 -- node probe.mjs ...
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
if (!engine || !port || !out) {
    console.error("usage: node probe.mjs <chromium|webkit> <port> <out.json> [cells]");
    process.exit(2);
}
const ALL = ["range", "sheet-slider", "sheet-option", "sheet-close", "command-term"];
const CELLS = !cellArg || cellArg === "all" ? ALL : cellArg.split(",");
const VIEWPORTS = ["1440", "390"];
const SCHEMES = ["light", "dark"];
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function contextOptions(vp, scheme) {
    if (vp === "1440") return { viewport: { width: 1440, height: 900 }, colorScheme: scheme };
    if (vp === "390-mouse") return { viewport: { width: 390, height: 844 }, colorScheme: scheme };
    return {
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
        userAgent: IPHONE_UA,
        colorScheme: scheme,
    };
}

async function open(page, s, extra = "") {
    await page.goto(`http://127.0.0.1:${port}/?pt=1&s=${s}${extra}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
}

async function tap(page, vp, x, y) {
    if (vp === "390") await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
}

// A drag from [x0, y0] to [x1, y1] in 12 steps a frame apart.
async function drag(page, cdp, vp, [x0, y0], [x1, y1]) {
    const steps = 12;
    if (cdp) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x0, y: y0 }] });
        for (let i = 1; i <= steps; i++) {
            await sleep(16);
            await cdp.send("Input.dispatchTouchEvent", {
                type: "touchMove",
                touchPoints: [{ x: x0 + ((x1 - x0) * i) / steps, y: y0 + ((y1 - y0) * i) / steps }],
            });
        }
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        return "touch";
    }
    await page.mouse.move(x0, y0);
    await page.mouse.down();
    for (let i = 1; i <= steps; i++) {
        await sleep(16);
        await page.mouse.move(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps);
    }
    await page.mouse.up();
    return "mouse";
}

const cells = {
    async range(page, { cdp }) {
        await open(page, "range");
        const attrs = await page.evaluate(() =>
            ["byRef", "byStr", "single"].map((k) => {
                const root = document.querySelector(`[data-k="${k}"]`);
                return [...root.querySelectorAll('[role="slider"]')].map((el) => {
                    const by = el.getAttribute("aria-labelledby");
                    const byText = by
                        ? by
                              .split(/\s+/)
                              .map((id) => document.getElementById(id)?.textContent?.trim() ?? `#${id}?`)
                              .join(" ")
                        : null;
                    return { label: el.getAttribute("aria-label"), labelledBy: by, byText };
                });
            }),
        );
        const pw = {};
        for (const k of ["byRef", "byStr", "single"]) {
            const loc = page.locator(`[data-k="${k}"]`).getByRole("slider");
            const n = await loc.count();
            pw[k] = [];
            for (let i = 0; i < n; i++) {
                const snap = await loc.nth(i).ariaSnapshot();
                pw[k].push(snap.trim());
            }
        }
        let ax = null;
        if (cdp) {
            const { nodes } = await cdp.send("Accessibility.getFullAXTree");
            ax = nodes.filter((n) => n.role?.value === "slider" && !n.ignored).map((n) => n.name?.value ?? null);
        }
        const want = {
            byRef: ["Enrollment from", "Enrollment to"],
            byStr: ["Funding years, from", "Funding years, to"],
            single: ["Opacity"],
        };
        const nameOf = (a) => (a.labelledBy ? a.byText : a.label);
        const names = {
            byRef: attrs[0].map(nameOf),
            byStr: attrs[1].map(nameOf),
            single: attrs[2].map(nameOf),
        };
        const green =
            JSON.stringify(names) === JSON.stringify(want) &&
            (!ax || want.byRef.every((n) => ax.includes(n)) && want.byStr.every((n) => ax.includes(n)));
        return { attrs, names, playwright: pw, chromiumAX: ax, verdict: green ? "GREEN" : "RED" };
    },

    async "sheet-slider"(page, { cdp, vp }) {
        await open(page, "sheet-slider");
        await page.waitForSelector('[data-slot="sheet-content"]');
        await sleep(1500);
        const runs = [];
        for (const from of ["thumb", "track"]) {
            const geo = await page.evaluate((from) => {
                const root = document.querySelector('[data-k="inSheet"]');
                const thumbs = [...root.querySelectorAll('[role="slider"]')];
                const track = root.querySelector(".slider-track");
                const tb = thumbs[thumbs.length - 1].getBoundingClientRect();
                const tr = track.getBoundingClientRect();
                const at =
                    from === "thumb"
                        ? [tb.left + tb.width / 2, tb.top + tb.height / 2]
                        : [tr.left + tr.width * 0.9, tr.top + tr.height / 2];
                return {
                    at,
                    thumbs: thumbs.length,
                    trackWidth: tr.width,
                    value: [...window.__pt.values.inSheet],
                };
            }, from);
            await page.evaluate(() => {
                window.__pt.frames = [];
                window.__pt.sampling = true;
            });
            const [x0, y0] = geo.at;
            const input = await drag(page, cdp, vp, [x0, y0], [x0 - 120, y0 + 12]);
            await sleep(700);
            const res = await page.evaluate(() => {
                window.__pt.sampling = false;
                const f = window.__pt.frames;
                const tops = f.map((x) => x.top).filter(Number.isFinite);
                return {
                    frames: f.length,
                    topFirst: tops[0],
                    topMaxDev: tops.length ? Math.max(...tops.map((t) => Math.abs(t - tops[0]))) : null,
                    draggingFrames: f.filter((x) => x.dragging).length,
                    after: [...window.__pt.values.inSheet],
                    open: window.__pt.open,
                };
            });
            // The finger travels 120 px left along a 0..100 track, so the upper end should
            // land about 120 / trackWidth * 100 below where the press put it: its own value
            // for a press on the thumb, 90 for a press at 90 % of the track (which seats
            // the nearer end there first). GREEN: it lands within half that travel of the
            // mark, the sheet holds still, and the sheet never drags.
            const moved = Math.abs(res.after[1] - geo.value[1]);
            const expected = (120 / geo.trackWidth) * 100;
            const target = (from === "thumb" ? geo.value[1] : 90) - expected;
            const miss = Math.abs(res.after[1] - target);
            const green =
                miss <= expected / 2 && res.topMaxDev !== null && res.topMaxDev < 1 && res.draggingFrames === 0;
            runs.push({
                from,
                input,
                before: geo.value,
                ...res,
                moved,
                expected: Math.round(expected * 10) / 10,
                target: Math.round(target * 10) / 10,
                miss: Math.round(miss * 10) / 10,
                verdict: green ? "GREEN" : "RED",
            });
            await sleep(300);
        }
        return { runs, verdict: runs.every((r) => r.verdict === "GREEN") ? "GREEN" : "RED" };
    },

    async "sheet-option"(page, { vp }) {
        await open(page, "sheet-option");
        await page.waitForSelector('[data-slot="sheet-content"]');
        await sleep(1500);
        const input = page.locator('[data-slot="sheet-content"] input');
        const ib = await input.boundingBox();
        await tap(page, vp, ib.x + ib.width / 2, ib.y + ib.height / 2);
        await page.keyboard.type("Wa", { delay: 40 });
        await sleep(400);
        const ob = await page.locator('[role="option"]', { hasText: "Wake" }).boundingBox();
        await tap(page, vp, ob.x + ob.width / 2, ob.y + ob.height / 2);
        await sleep(600);
        const res = await page.evaluate(() => ({
            picks: [...window.__pt.picks],
            open: window.__pt.open,
            dragging: !!document.querySelector('[data-slot="sheet-content"][data-dragging]'),
        }));
        return { ...res, verdict: res.picks.includes("Wake") ? "GREEN" : "RED" };
    },

    async "sheet-close"(page, { vp }) {
        const side = vp === "1440" ? "right" : "bottom";
        await open(page, "sheet-close", `&side=${side}`);
        await page.waitForSelector('[data-slot="sheet-content"] [data-slot="dialog-close"]');
        await sleep(1500);
        const face = await page.evaluate(() => {
            const btn = document.querySelector('[data-slot="sheet-content"] > [data-slot="dialog-close"]');
            const r = btn.getBoundingClientRect();
            // The face is the button's own shape: hit testing follows its border-radius,
            // so the samples are its centre and two rings of 8 inside the inscribed
            // circle (3 px in from its edge), 17 points.
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const R = Math.min(r.width, r.height) / 2 - 3;
            const pts = [[cx, cy]];
            for (const k of [0.5, 1])
                for (let a = 0; a < 8; a++)
                    pts.push([cx + Math.cos((a * Math.PI) / 4) * R * k, cy + Math.sin((a * Math.PI) / 4) * R * k]);
            let inside = 0;
            const total = pts.length;
            const over = {};
            for (const [x, y] of pts) {
                const hit = document.elementFromPoint(x, y);
                if (hit && btn.contains(hit)) inside += 1;
                else {
                    const k = hit?.getAttribute("data-slot") ?? hit?.tagName ?? "none";
                    over[k] = (over[k] ?? 0) + 1;
                }
            }
            return {
                box: [r.left, r.top, r.width, r.height].map((v) => Math.round(v * 10) / 10),
                inside,
                total,
                over,
                zIndex: getComputedStyle(btn).zIndex,
                radius: getComputedStyle(btn).borderRadius,
                at: [r.left + r.width * 0.25, r.top + r.height / 2],
            };
        });
        await tap(page, vp, face.at[0], face.at[1]);
        await sleep(1500);
        const res = await page.evaluate(() => ({
            open: window.__pt.open,
            mounted: !!document.querySelector('[data-slot="sheet-content"]'),
        }));
        const green = face.inside === face.total && res.open === false;
        return { side, face, ...res, verdict: green ? "GREEN" : "RED" };
    },

    async "command-term"(page, { vp }) {
        await open(page, "command-term");
        const input = page.locator("input").first();
        const ib = await input.boundingBox();
        await tap(page, vp, ib.x + ib.width / 2, ib.y + ib.height / 2);
        await page.keyboard.type("2nd", { delay: 40 });
        await sleep(300);
        const ob = await page.locator('[role="option"]', { hasText: "2ndgear" }).boundingBox();
        await tap(page, vp, ob.x + ob.width / 2, ob.y + ob.height / 2);
        await sleep(500);
        const res = await page.evaluate(() => ({
            field: document.querySelector("input").value,
            term: window.__pt.term,
            picks: [...window.__pt.picks],
        }));
        const green = res.field === "" && res.picks.includes("2ndgear");
        return { ...res, verdict: green ? "GREEN" : "RED" };
    },
};

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = [];
try {
    for (const cell of CELLS) {
        for (const vp0 of VIEWPORTS) {
            // Playwright WebKit cannot drive a touch move, so its phone drag is a mouse.
            const vp = engine === "webkit" && vp0 === "390" && cell === "sheet-slider" ? "390-mouse" : vp0;
            for (const scheme of SCHEMES) {
                const ctx = await browser.newContext(contextOptions(vp, scheme));
                const page = await ctx.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e)));
                page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
                let cdp = null;
                const row = { cell, engine, vp, scheme };
                try {
                    if (engine === "chromium") cdp = await ctx.newCDPSession(page);
                    const useTouch = engine === "chromium" && vp === "390";
                    Object.assign(row, await cells[cell](page, { cdp: cell === "range" || useTouch ? cdp : null, vp }));
                } catch (e) {
                    row.verdict = "ERROR";
                    row.error = String(e).slice(0, 400);
                } finally {
                    row.errors = errors.slice(0, 5);
                    await ctx.close();
                }
                results.push(row);
                console.log(`${engine} ${cell} ${vp} ${scheme}: ${row.verdict}${row.error ? " " + row.error : ""}`);
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
