// A copy of the centring lane's round-4 critic's probe (design/run-centre-1121/tools/critic-r4/critic4.mjs), its tree the landing's scratch tree.
// critic4.mjs <chromium|webkit> <out.json> [context,...]: the round-4 critic's edge cells on the
// round-3 critic's page (tools/critic-r3/page) built over each ref in trees/k2
// (k3page-dist-<ref>: base-br is 11.2.1, row4 is round 4's row). One browser per run, one context
// per cell, each closed in a finally. Served through route; no server.
// Scenes (SCENES, comma list):
//   tab       the last page current; the run scrolled to its start (the reader moved it); Home
//             focused, then Tab onto the run's stop (the current seat, cut);
//   tabback   the same, from the song in the capsule, Shift+Tab;
//   prog      page 1 current; a mouse click on the button before the dock, then a script's
//             focus() on the first seat the port cuts at its far end (no preventScroll);
//   progps    the same with focus({ preventScroll: true });
//   progfresh a script's focus() on that seat with no interaction before it;
//   drag      a mouse press on that seat that moves 40 px toward the port's middle in 6 steps,
//             then lifts;
//   wiggle    a press on that seat that moves 3 px toward the seat's own middle and lifts (a
//             press a hand makes);
//   long      (Chromium, coarse) a finger held 700 ms on that seat through CDP, then lifted,
//             beside a 60 ms tap through the same path;
//   centred   a press held 120 ms on the current, centred seat; then one on its whole
//             neighbour (at 1440);
//   pressglide a press on a seat after the current one, then 150 or 300 ms later a press held
//             120 ms on the seat before it, aimed where that seat shows at the down, while the
//             run glides to the first (on 11.2.1 it stands);
//   capsule   presses held 120 ms on the song and on day and night, the capsule's rects at
//             rest, and keys across the run and the capsule (ArrowRight off the last page,
//             ArrowLeft back from a strayed run).
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122/trees/t";
const TREES = (process.env.TREES ?? "base-br,row4").split(",");
const SCENES = (process.env.SCENES ?? "tab,tabback,prog,progps,progfresh,drag,wiggle,long,centred,pressglide,capsule").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const contexts = (only ?? "light-390-fine-full,dark-1440-fine-full").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        coarse,
        reduce: motion === "reduce",
        ctx: {
            viewport: { width: Number(width), height: Number(width) < 1000 ? 844 : 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: engine === "chromium" } : {}),
        },
    };
}

const READER = () => {
    const R = () => window.__root ?? document;
    window.__read = () => {
        const d = R().querySelector('[data-testid="dock"]');
        const run = d.querySelector(".dock-run");
        const rb = run.getBoundingClientRect();
        const portC = rb.left + rb.width / 2;
        const seats = [...run.querySelectorAll("[data-page]")];
        const active = R().activeElement;
        const cap = d.querySelector(".dock-capsule, #capsule, [data-dock-region='capsule']");
        const box = (el) => {
            const b = el.getBoundingClientRect();
            return [+b.left.toFixed(2), +b.top.toFixed(2), +b.width.toFixed(2), +b.height.toFixed(2)];
        };
        return {
            t: +performance.now().toFixed(1),
            pos: +run.scrollLeft.toFixed(2),
            max: run.scrollWidth - run.clientWidth,
            portLeft: rb.left,
            portRight: rb.right,
            portMidY: rb.top + rb.height / 2,
            rects: seats.map((s) => {
                const b = s.getBoundingClientRect();
                return [b.left, b.right];
            }),
            off: seats.map((s) => {
                const b = s.getBoundingClientRect();
                return +(b.left + b.width / 2 - portC).toFixed(2);
            }),
            cur: seats.findIndex((s) => s.getAttribute("aria-current") === "true"),
            focused: seats.findIndex((s) => s === active || s.contains(active)),
            activeId: active?.getAttribute?.("data-testid") ?? active?.getAttribute?.("data-page") ?? active?.tagName ?? null,
            visible: !!active && active.matches?.(":focus-visible"),
            snap: run.style.scrollSnapType || "",
            home: box(R().querySelector('[data-testid="home"]')),
            theme: box(R().querySelector('[data-testid="theme"]')),
            song: box(R().querySelector('[data-testid="song"]')),
            capsule: cap ? box(cap) : null,
            dock: box(d),
            playing: R().querySelector('[data-testid="song"]').getAttribute("aria-pressed"),
            dark: document.documentElement.classList.contains("dark"),
        };
    };
    window.__rec = (ms) =>
        new Promise((resolve) => {
            const frames = [];
            const t0 = performance.now();
            const step = (now) => {
                const r = window.__read();
                frames.push({ t: +now.toFixed(1), pos: r.pos });
                if (performance.now() - t0 < ms) requestAnimationFrame(step);
                else resolve(frames);
            };
            requestAnimationFrame(step);
        });
    window.__log = { clicks: [], drags: 0, menus: 0, focusins: [] };
    // What the engine says about the focus at the focusin's own dispatch, as the run reads it.
    R().addEventListener(
        "focusin",
        (e) => {
            const t = e.composedPath()[0];
            window.__log.focusins.push([t?.getAttribute?.("data-page") ?? t?.getAttribute?.("data-testid") ?? t?.tagName, t?.matches?.(":focus-visible") === true]);
        },
        true,
    );
    const tag = (e) => e.composedPath()[0]?.closest?.("[data-page]")?.getAttribute("data-page") ?? e.composedPath()[0]?.getAttribute?.("data-testid") ?? (e.composedPath()[0]?.className || "?");
    R().addEventListener("click", (e) => window.__log.clicks.push(tag(e)), true);
    R().addEventListener("dragstart", () => window.__log.drags++, true);
    R().addEventListener("contextmenu", () => window.__log.menus++, true);
};

async function load(browser, tree, name, query) {
    const o = optionsOf(name);
    const dist = join(TREE, `k3page-dist-${tree}`);
    const ctx = await browser.newContext(o.ctx);
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?scheme=${o.scheme}&${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    await page.evaluate(() => window.__dock.keepOpen());
    await page.evaluate(READER);
    return { ctx, page, o };
}

function motion(frames) {
    let big = 0;
    let moving = 0;
    let first = -1;
    let last = -1;
    for (let i = 1; i < frames.length; i++) {
        const d = Math.abs(frames[i].pos - frames[i - 1].pos);
        if (d > 0.5) {
            moving++;
            if (first < 0) first = i;
            last = i;
        }
        big = Math.max(big, d);
    }
    const travel = Math.abs(frames.at(-1).pos - frames[0].pos);
    // Direction changes: a frame that moves against the travel's net direction (a fight).
    const sign = Math.sign(frames.at(-1).pos - frames[0].pos);
    let against = 0;
    for (let i = 1; i < frames.length; i++) {
        const d = frames[i].pos - frames[i - 1].pos;
        if (Math.abs(d) > 0.5 && Math.sign(d) === -sign) against++;
    }
    return {
        travel: +travel.toFixed(2),
        bigStep: +big.toFixed(2),
        bigShare: travel > 0 ? +(big / travel).toFixed(3) : null,
        moving,
        against,
        ms: first > 0 ? +(frames[last].t - frames[first - 1].t).toFixed(1) : 0,
        path: frames.filter((f, i) => i === 0 || Math.abs(f.pos - frames[i - 1].pos) > 0.5).map((f) => f.pos).slice(0, 60),
    };
}

const N = (name) => (name.includes("-1440-") ? 12 : 10);
const firstCut = (r, from) => r.rects.findIndex(([l, rt], k) => k > from && rt > r.portRight + 0.5 && l < r.portRight - 4);

async function scene(browser, tree, name, s, rows) {
    const n = N(name);
    const run = async (query, body) => {
        const { ctx, page, o } = await load(browser, tree, name, `n=${n}&${query}`);
        try {
            await body(page, o);
            const errors = await page.evaluate(() => window.__errors);
            if (errors.length) rows.push({ tree, cell: `${s}-errors`, errors });
        } finally {
            await ctx.close();
        }
    };
    const read = (page) => page.evaluate(() => window.__read());
    const log = (page) => page.evaluate(() => window.__log);
    // The landing reads the press-glide scene in a shadow root too.
    const mounts = s === "tab" || s === "prog" || s === "pressglide" ? [0, 1] : [0];
    for (const shadow of mounts) {
        const cell = (k) => `${k}-shadow${shadow}`;
        if (s === "tab" || s === "tabback") {
            await run(`cell=site&mount=open&cur=${n}&shadow=${shadow}`, async (page) => {
                await sleep(1200);
                // The reader moves the run to its start (a wheel), so the current seat is cut.
                const box = await page.evaluate(() => {
                    const run = (window.__root ?? document).querySelector(".dock-run");
                    const b = run.getBoundingClientRect();
                    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
                });
                await page.mouse.move(box.x, box.y);
                for (let i = 0; i < 8; i++) {
                    await page.mouse.wheel(-400, 0);
                    await sleep(40);
                }
                await sleep(900);
                if (s === "tab") await page.focus('[data-testid="home"]');
                else await page.focus('[data-testid="song"]');
                await sleep(300);
                const r0 = await read(page);
                const rec = page.evaluate(() => window.__rec(1000));
                await sleep(60);
                await page.keyboard.press(s === "tab" ? "Tab" : "Shift+Tab");
                const frames = await rec;
                await sleep(300);
                const r = await read(page);
                const fi = (await log(page)).focusins.slice(-2);
                rows.push({ tree, cell: cell(s), focusins: fi, startPos: r0.pos, curStartDelta: r0.off[r0.cur], focused: r.focused + 1, active: r.activeId, visible: r.visible, endDelta: r.focused >= 0 ? r.off[r.focused] : null, snap: r.snap, ...motion(frames) });
            });
        }
        if (s === "prog" || s === "progps" || s === "progfresh") {
            await run(`cell=site&mount=open&cur=1&shadow=${shadow}`, async (page) => {
                await sleep(1200);
                const r0 = await read(page);
                const i = firstCut(r0, r0.cur);
                if (i < 0) {
                    rows.push({ tree, cell: cell(s), na: "no cut seat" });
                    return;
                }
                if (s !== "progfresh") {
                    await page.click('[data-testid="before"]');
                    await sleep(200);
                }
                const r1 = await read(page);
                const rec = page.evaluate(() => window.__rec(900));
                await sleep(60);
                const focusVisible = await page.evaluate(
                    ([i, ps]) => {
                        const seat = (window.__root ?? document).querySelector(`[data-page="${i}"]`);
                        seat.focus(ps ? { preventScroll: true } : undefined);
                        return seat.matches(":focus-visible");
                    },
                    [i + 1, s === "progps"],
                );
                const frames = await rec;
                await sleep(400);
                const r = await read(page);
                const [l, rt] = r.rects[i];
                const shown = Math.max(0, Math.min(rt, r.portRight) - Math.max(l, r.portLeft));
                const fi = (await log(page)).focusins.slice(-1);
                rows.push({ tree, cell: cell(s), focusins: fi, seat: i + 1, focusVisible, focused: r.focused + 1, movedBeforeFocus: +(r1.pos - r0.pos).toFixed(1), endDelta: r.off[i], shownPx: +shown.toFixed(1), seatPx: +(rt - l).toFixed(1), cur: r.cur + 1, snap: r.snap, ...motion(frames) });
            });
        }
        if (s === "drag" || s === "wiggle") {
            await run(`cell=site&mount=open&cur=1&shadow=${shadow}`, async (page) => {
                await sleep(1200);
                const r0 = await read(page);
                const i = firstCut(r0, r0.cur);
                if (i < 0) {
                    rows.push({ tree, cell: cell(s), na: "no cut seat" });
                    return;
                }
                const x = (Math.max(r0.rects[i][0], r0.portLeft) + r0.portRight) / 2;
                const rec = page.evaluate(() => window.__rec(1300));
                await sleep(60);
                await page.mouse.move(x, r0.portMidY);
                await page.mouse.down();
                const seatMid = (r0.rects[i][0] + r0.rects[i][1]) / 2;
                const dx = s === "drag" ? -40 : 3 * Math.sign(seatMid - x);
                for (let k = 1; k <= 6; k++) {
                    await page.mouse.move(x + (dx * k) / 6, r0.portMidY);
                    await sleep(16);
                }
                const mid = await read(page);
                await page.mouse.up();
                const frames = await rec;
                await sleep(300);
                const r = await read(page);
                const l = await log(page);
                const sel = await page.evaluate(() => String(getSelection()));
                rows.push({ tree, cell: cell(s), pressed: i + 1, movedByUp: +(mid.pos - r0.pos).toFixed(1), clicks: l.clicks, drags: l.drags, selection: sel, cur: r.cur + 1, focused: r.focused + 1, endDeltaPressed: r.off[i], endDeltaCur: r.off[r.cur], ...motion(frames) });
            });
        }
        if (s === "long" && engine === "chromium") {
            for (const hold of [60, 700]) {
                await run(`cell=site&mount=open&cur=1&shadow=${shadow}`, async (page) => {
                    await sleep(1200);
                    const r0 = await read(page);
                    const i = firstCut(r0, r0.cur);
                    if (i < 0) {
                        rows.push({ tree, cell: cell(`long${hold}`), na: "no cut seat" });
                        return;
                    }
                    const x = (Math.max(r0.rects[i][0], r0.portLeft) + r0.portRight) / 2;
                    const cdp = await page.context().newCDPSession(page);
                    const rec = page.evaluate(() => window.__rec(1500));
                    await sleep(60);
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: r0.portMidY }] });
                    await sleep(hold);
                    const mid = await read(page);
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                    const frames = await rec;
                    await sleep(300);
                    const r = await read(page);
                    const l = await log(page);
                    rows.push({ tree, cell: cell(`long${hold}`), pressed: i + 1, movedByLift: +(mid.pos - r0.pos).toFixed(1), clicks: l.clicks, menus: l.menus, cur: r.cur + 1, focused: r.focused + 1, active: r.activeId, endDeltaPressed: r.off[i], shownAfter: +Math.max(0, Math.min(r.rects[i][1], r.portRight) - Math.max(r.rects[i][0], r.portLeft)).toFixed(1), ...motion(frames) });
                });
            }
        }
        if (s === "centred") {
            const mid = Math.ceil(n / 2);
            for (const which of ["current", "neighbour"]) {
                await run(`cell=site&mount=open&cur=${mid}&shadow=${shadow}`, async (page) => {
                    await sleep(1200);
                    const r0 = await read(page);
                    const i = which === "current" ? r0.cur : r0.cur + 1;
                    const [l, rt] = r0.rects[i];
                    const whole = l >= r0.portLeft - 0.5 && rt <= r0.portRight + 0.5;
                    if (which === "neighbour" && !whole) {
                        rows.push({ tree, cell: cell(`centred-${which}`), na: "neighbour cut" });
                        return;
                    }
                    const x = (Math.max(l, r0.portLeft) + Math.min(rt, r0.portRight)) / 2;
                    const rec = page.evaluate(() => window.__rec(1300));
                    await sleep(60);
                    await page.mouse.move(x, r0.portMidY);
                    await page.mouse.down();
                    await sleep(120);
                    const m = await read(page);
                    await page.mouse.up();
                    const frames = await rec;
                    await sleep(300);
                    const r = await read(page);
                    const lg = await log(page);
                    rows.push({ tree, cell: cell(`centred-${which}`), pressed: i + 1, startDelta: r0.off[i], movedByUp: +(m.pos - r0.pos).toFixed(1), clicks: lg.clicks, cur: r.cur + 1, endDelta: r.off[i], snap: r.snap, ...motion(frames) });
                });
            }
        }
        if (s === "pressglide") {
            // A press on seat A (two along from the current seat at 1440, the next one at 390),
            // (PG_A along at 1440, 2 by default), then, WAIT ms later, while the run glides to A (on 11.2.1 it stands), a press held
            // 120 ms on seat B (the seat before the current one), aimed at the middle of the
            // part of B that shows when the button goes down. Does B get chosen?
            const mid = Math.ceil(n / 2);
            // PG_WAITS: the waits, in ms; PG_HOW: `click` presses A, `cur` moves aria-current to A
            // from the page's own code (its carousel).
            const how = process.env.PG_HOW ?? "click";
            for (const wait of (process.env.PG_WAITS ?? "150,300").split(",").map(Number)) {
                await run(`cell=site&mount=open&cur=${mid}&shadow=${shadow}`, async (page) => {
                    await sleep(1200);
                    const r0 = await read(page);
                    const a = name.includes("-1440-") ? r0.cur + Number(process.env.PG_A ?? 2) : r0.cur + 1;
                    const b = r0.cur - 1;
                    const shows = (r, k) => Math.min(r.rects[k][1], r.portRight) - Math.max(r.rects[k][0], r.portLeft);
                    if (shows(r0, a) < 4) {
                        rows.push({ tree, cell: cell(`pressglide${wait}`), na: `seat ${a + 1} shows ${shows(r0, a).toFixed(1)} px` });
                        return;
                    }
                    const centre = (r, k) => (Math.max(r.rects[k][0], r.portLeft) + Math.min(r.rects[k][1], r.portRight)) / 2;
                    const rec = page.evaluate(() => window.__rec(1600));
                    await sleep(60);
                    if (how === "cur") await page.evaluate((i) => window.__setCur(i), a + 1);
                    else await page.mouse.click(centre(r0, a), r0.portMidY);
                    await sleep(wait);
                    const atDown = await read(page);
                    if (shows(atDown, b) < 4) {
                        await rec;
                        rows.push({ tree, cell: cell(`pressglide${wait}`), na: `seat ${b + 1} shows ${shows(atDown, b).toFixed(1)} px at the down` });
                        return;
                    }
                    const bx = centre(atDown, b);
                    await page.mouse.move(bx, r0.portMidY);
                    await page.mouse.down();
                    await sleep(120);
                    const atUp = await read(page);
                    await page.mouse.up();
                    const frames = await rec;
                    await sleep(400);
                    const r = await read(page);
                    const lg = await log(page);
                    rows.push({ tree, cell: cell(`pressglide-${how}${wait}`), a: a + 1, b: b + 1, bShowsAtDown: +shows(atDown, b).toFixed(1), gliding: atDown.snap === "none", movedDuringHold: +(atUp.pos - atDown.pos).toFixed(1), underAtUp: atUp.rects.findIndex(([l, rt]) => l <= bx && bx <= rt) + 1, clicks: lg.clicks, cur: r.cur + 1, chose: r.cur === b, endDelta: r.off[r.cur], ...motion(frames) });
                });
            }
        }
        if (s === "capsule") {
            await run(`cell=site&mount=open&cur=${n}&shadow=${shadow}`, async (page) => {
                await sleep(1200);
                const r0 = await read(page);
                rows.push({ tree, cell: cell("capsule-rest"), home: r0.home, theme: r0.theme, song: r0.song, capsule: r0.capsule, dock: r0.dock, curDelta: r0.off[r0.cur] });
                // Presses held on the song and on day and night: the run stays still.
                for (const id of ["song", "theme"]) {
                    const b = id === "song" ? r0.song : r0.theme;
                    const before = await read(page);
                    const rec = page.evaluate(() => window.__rec(900));
                    await sleep(60);
                    await page.mouse.move(b[0] + b[2] / 2, b[1] + b[3] / 2);
                    await page.mouse.down();
                    await sleep(120);
                    await page.mouse.up();
                    const frames = await rec;
                    await sleep(500);
                    const after = await read(page);
                    rows.push({ tree, cell: cell(`capsule-press-${id}`), playing: after.playing, dark: after.dark, curDeltaAfter: after.off[after.cur], runMoved: +(after.pos - before.pos).toFixed(2), ...motion(frames) });
                }
                // Keys: from the last page (current, centred), ArrowRight into the capsule.
                await page.focus(`[data-page="${n}"]`);
                await page.keyboard.press("Shift+Tab");
                await page.keyboard.press("Tab");
                await sleep(1200);
                const k0 = await read(page);
                const rec1 = page.evaluate(() => window.__rec(900));
                await sleep(60);
                await page.keyboard.press("ArrowRight");
                const f1 = await rec1;
                await sleep(300);
                const k1 = await read(page);
                rows.push({ tree, cell: cell("capsule-key-in"), from: k0.activeId, to: k1.activeId, runMoved: +(k1.pos - k0.pos).toFixed(2), ...motion(f1) });
                // The reader wheels the run to its start; then ArrowLeft from the capsule back
                // onto the last page, which the run cuts.
                const box = { x: (r0.portLeft + r0.portRight) / 2, y: r0.portMidY };
                await page.mouse.move(box.x, box.y);
                for (let i = 0; i < 8; i++) {
                    await page.mouse.wheel(-400, 0);
                    await sleep(40);
                }
                await sleep(900);
                await page.focus('[data-testid="theme"]');
                const k2 = await read(page);
                const rec2 = page.evaluate(() => window.__rec(1000));
                await sleep(60);
                await page.keyboard.press("ArrowLeft");
                const f2 = await rec2;
                await sleep(300);
                const k3 = await read(page);
                rows.push({ tree, cell: cell("capsule-key-back"), from: k2.activeId, to: k3.activeId, startPos: k2.pos, endDelta: k3.focused >= 0 ? k3.off[k3.focused] : null, ...motion(f2) });
            });
        }
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, version: browser.version(), cells: {} };
try {
    for (const name of contexts) {
        for (const s of SCENES) {
            if (s === "long" && (engine !== "chromium" || !name.includes("coarse"))) continue;
            if (s !== "long" && name.includes("coarse")) continue;
            const rows = [];
            for (const tree of TREES) {
                try {
                    await scene(browser, tree, name, s, rows);
                } catch (e) {
                    rows.push({ tree, cell: `${s}-error`, error: String(e).slice(0, 400) });
                }
            }
            result.cells[`${name}|${s}`] = rows;
            process.stdout.write(`${name}|${s} done\n`);
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 1));
