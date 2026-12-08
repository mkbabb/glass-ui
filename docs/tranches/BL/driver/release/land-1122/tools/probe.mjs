// probe.mjs <chromium|webkit> <scenario> <label,...> <out.json> [cells: key=value,...|key=value,...]
// The 11.2.2 landing's witness cells, on the witness page (tools/page) built over each label's
// src (trees/t/wdist-<label>), served from disk through the context's routes (no server). One
// browser per run, a new context per cell, each closed in a finally.
//
// Scenarios:
//   theme  the theme toggle in an open dock (row 4): the pointer goes to day and night, and is
//          pressed `delay` ms after the dock is open, light to dark; then pressed again, dark to
//          light. The dock's posture, the theme and the boundary events are read through both.
//   focus  a capsule seat's focus as the dock folds (row 2): Tab into the dock, the arrows to
//          the song, then Escape or the page's collapse(); the focused element, read through
//          shadow roots, after the fold.
//   fade   the capsule as a dock opens under Reduce Motion (row 3): the pointer opens the
//          folded dock; each frame, each capsule seat's strength (opacity times its filter's
//          opacity()) and the capsule plate's.
//   fade-fold  the same as the open dock folds (the page's collapse()): the capsule seats'
//          strength on the way out and the folded face's on the way in.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { chromium, webkit } from "playwright";

const [, , engineName, scenario, labels, out, cellArg] = process.argv;
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122/trees/t";
const engine = engineName === "webkit" ? webkit : chromium;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

function cellsOf() {
    const list = [];
    if (scenario === "theme") {
        for (const width of [1440, 390])
            for (const motion of ["full", "reduce"])
                for (const delay of [200, 800, 1500])
                    for (const form of ["open", "closed"]) list.push({ width, motion, delay, form, turn: "site", toggle: "capsule", shadow: 0, scheme: "light" });
    } else if (scenario === "theme-x") {
        // A page that starts a view transition whatever the motion setting, the toggle in the run,
        // and a shadow root.
        for (const width of [1440, 390])
            for (const motion of ["full", "reduce"]) {
                list.push({ width, motion, delay: 400, form: "open", turn: "vt", toggle: "capsule", shadow: 0, scheme: "light" });
                list.push({ width, motion, delay: 400, form: "open", turn: "vt", toggle: "run", shadow: 0, scheme: "light" });
                list.push({ width, motion, delay: 400, form: "open", turn: "vt", toggle: "capsule", shadow: 1, scheme: "light" });
            }
    } else if (scenario === "focus") {
        for (const shadow of [1, 0])
            for (const width of [1440, 390])
                for (const scheme of ["light", "dark"])
                    for (const motion of ["full", "reduce"])
                        for (const how of ["escape", "collapse"]) list.push({ width, scheme, motion, shadow, how });
    } else if (scenario === "fade") {
        for (const shadow of [1, 0])
            for (const width of [1440, 390])
                for (const scheme of ["light", "dark"])
                    for (const motion of ["reduce", "full"]) list.push({ width, scheme, motion, shadow, props: 1, how: "hover" });
    } else if (scenario === "fade-fold") {
        for (const shadow of [1, 0])
            for (const width of [1440, 390])
                for (const scheme of ["light", "dark"])
                    for (const motion of ["reduce", "full"]) list.push({ width, scheme, motion, shadow, props: 1, how: "fold" });
    } else if (scenario === "fade-x") {
        // A host that does not hoist the `@property` rules, and an open by the page's expand().
        for (const width of [1440, 390])
            for (const how of ["hover", "expand"]) {
                list.push({ width, scheme: "light", motion: "reduce", shadow: 1, props: 0, how });
                list.push({ width, scheme: "light", motion: "reduce", shadow: 1, props: 1, how });
            }
    }
    if (!cellArg) return list;
    // `a=1,b=2|a=3`: a cell is kept when every pair of one alternative matches it.
    const alts = cellArg.split("|").map((alt) => alt.split(",").map((kv) => kv.split("=")));
    return list.filter((c) => alts.some((pairs) => pairs.every(([k, v]) => String(c[k]) === v)));
}

async function onPage(browser, label, cell, query, body) {
    const dist = join(T, `wdist-${label}`);
    if (!existsSync(dist)) throw new Error(`no ${dist}`);
    const context = await browser.newContext({
        viewport: { width: cell.width, height: 800 },
        reducedMotion: cell.motion === "reduce" ? "reduce" : "no-preference",
        colorScheme: cell.scheme === "dark" ? "dark" : "light",
    });
    try {
        await context.route("http://w.test/**", (route) => {
            const path = new URL(route.request().url()).pathname.replace(/^\//, "") || "index.html";
            const file = join(dist, path);
            if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) });
        });
        const page = await context.newPage();
        await page.goto(`http://w.test/index.html?${query}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await page.waitForTimeout(400);
        return await body(page);
    } finally {
        await context.close();
    }
}

/** An element inside the witness's root (the shadow root or the document), by test id: its box. */
function boxOf(page, testid) {
    return page.evaluate((id) => {
        const el = window.__root.querySelector(`[data-testid="${id}"]`);
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return { x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width, h: b.height };
    }, testid);
}

const state = (page) =>
    page.evaluate(() => {
        const root = window.__root.querySelector(".glass-dock");
        const toggle = window.__root.querySelector('[data-testid="theme"]');
        return {
            t: performance.now(),
            collapsed: root.classList.contains("collapsed"),
            dark: document.documentElement.classList.contains("dark"),
            hover: root.matches(":hover"),
            capsuleInert: !!window.__root.querySelector(".dock-capsule")?.hasAttribute("inert"),
            toggleVisible: !!toggle && toggle.getBoundingClientRect().width > 0 && getComputedStyle(toggle).visibility !== "hidden",
        };
    });

async function watch(page, ms) {
    const seen = [];
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
        seen.push(await state(page));
        await page.waitForTimeout(50);
    }
    return seen;
}

async function themeCell(browser, label, cell) {
    // With day and night in the run, three pages, so the run fits at 390 and the toggle shows.
    const query = `n=${cell.toggle === "run" ? 3 : 6}&cur=2&mount=${cell.form}&turn=${cell.turn}&toggle=${cell.toggle}${cell.shadow ? "&shadow=1" : ""}${cell.scheme === "dark" ? "&scheme=dark" : ""}`;
    return onPage(browser, label, cell, query, async (page) => {
        await page.mouse.move(5, 5);
        await page.waitForTimeout(200);
        const toggle0 = await boxOf(page, "theme");
        const dockBox = await boxOf(page, "dock");
        let openedAt;
        if (cell.form === "closed") {
            // Hover the folded face to open the dock, then go to the toggle once it is open.
            const face = await boxOf(page, "dock");
            await page.mouse.move(face.x, face.y, { steps: 4 });
            await page.waitForFunction(() => !window.__root.querySelector(".glass-dock").classList.contains("collapsed"), null, { timeout: 4000 });
            openedAt = await page.evaluate(() => performance.now());
            await page.waitForTimeout(cell.motion === "reduce" ? 200 : 700);
        } else {
            openedAt = await page.evaluate(() => performance.now());
        }
        const toggle = await boxOf(page, "theme");
        if (!toggle || toggle.w === 0) return { error: "no toggle", toggle0, dockBox };
        await page.mouse.move(toggle.x, toggle.y, { steps: 4 });
        const arrived = await page.evaluate(() => performance.now());
        const wait = Math.max(0, cell.delay - (cell.form === "closed" ? arrived - openedAt : 0));
        await page.waitForTimeout(wait);
        const s0 = await state(page);
        await page.mouse.down();
        await page.waitForTimeout(70);
        await page.mouse.up();
        const after1 = await watch(page, 2200);
        // The second press: dark to light, where the toggle now stands (or where it stood).
        const toggle2 = await boxOf(page, "theme");
        await page.mouse.down();
        await page.waitForTimeout(70);
        await page.mouse.up();
        const after2 = await watch(page, 2200);
        const log = await page.evaluate(() => window.__log.map((e) => ({ ...e, t: Math.round(e.t) })));
        const dockAfter = await boxOf(page, "dock");
        const folded1 = after1.some((s) => s.collapsed);
        const folded2 = after2.some((s) => s.collapsed);
        const dark1 = after1.at(-1).dark;
        const dark2 = after2.at(-1).dark;
        const errors = await page.evaluate(() => window.__errors);
        return {
            s0,
            pressedAfterOpenMs: Math.round(s0.t - openedAt),
            folded1,
            foldAt1: folded1 ? Math.round(after1.find((s) => s.collapsed).t - s0.t) : null,
            folded2,
            dark1,
            dark2,
            green: !folded1 && !folded2 && dark1 === true && dark2 === false,
            dockBox,
            dockAfter,
            toggle,
            toggle2,
            log,
            errors,
        };
    });
}

async function focusCell(browser, label, cell) {
    const query = `n=6&cur=2&mount=open${cell.shadow ? "&shadow=1" : ""}${cell.scheme === "dark" ? "&scheme=dark" : ""}`;
    return onPage(browser, label, cell, query, async (page) => {
        await page.mouse.move(5, 5);
        const deep = () =>
            page.evaluate(() => {
                let at = document.activeElement;
                while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;
                return {
                    tag: at?.tagName.toLowerCase() ?? null,
                    testid: at?.getAttribute?.("data-testid") ?? null,
                    cls: (at?.className && typeof at.className === "string" ? at.className : "").slice(0, 60),
                    summary: !!at?.matches?.(".dock-layer--summary"),
                    inDock: !!window.__root.querySelector(".glass-dock")?.contains(at),
                };
            });
        await page.focus('[data-testid="before"]');
        // Tab past Home (#persistent) to the run's one stop, then the arrows.
        await page.keyboard.press("Tab");
        let first = await deep();
        if (first.testid === "home") {
            await page.keyboard.press("Tab");
            first = await deep();
        }
        // The arrows to the song, the capsule's last seat.
        for (let i = 0; i < 12; i++) {
            const d = await deep();
            if (d.testid === "song") break;
            await page.keyboard.press("ArrowRight");
        }
        const onSong = await deep();
        if (cell.how === "escape") await page.keyboard.press("Escape");
        else await page.evaluate(() => window.__dock.collapse());
        await page.waitForTimeout(900);
        const after = await deep();
        const collapsed = await page.evaluate(() => window.__root.querySelector(".glass-dock").classList.contains("collapsed"));
        return { first, onSong, after, collapsed, green: onSong.testid === "song" && collapsed && after.summary };
    });
}

async function fadeCell(browser, label, cell) {
    const query = `n=6&cur=2&mount=${cell.how === "fold" ? "open" : "closed"}${cell.shadow ? "&shadow=1" : ""}${cell.props === 0 ? "&props=0" : ""}${cell.scheme === "dark" ? "&scheme=dark" : ""}`;
    return onPage(browser, label, cell, query, async (page) => {
        await page.mouse.move(5, 5);
        await page.waitForTimeout(200);
        await page.evaluate(() => {
            const w = window;
            w.__frames = [];
            const root = w.__root.querySelector(".glass-dock");
            const strength = (el) => {
                let k = 1;
                for (let at = el; at && at !== root.parentElement; at = at.parentElement) {
                    const s = getComputedStyle(at);
                    k *= Number(s.opacity);
                    const f = /opacity\(([^)]+)\)/.exec(s.filter)?.[1];
                    if (f) k *= Number.parseFloat(f) / (f.endsWith("%") ? 100 : 1);
                    if (s.visibility === "hidden" && at === el) k = 0;
                }
                return Math.round(k * 1000) / 1000;
            };
            const t0 = performance.now();
            const tick = () => {
                const seats = [...root.querySelectorAll(".dock-capsule:not([data-copy]) [data-testid]")];
                const plate = root.querySelector(".dock-capsule-plate:not([data-copy])");
                // The fade's copies of the plate at the capsule's box (they are the plate's clones).
                const cap = root.querySelector(".dock-capsule:not([data-copy])")?.getBoundingClientRect();
                const plateCopies = [...root.querySelectorAll(".dock-plate[data-copy]")].filter((el) => {
                    const b = el.getBoundingClientRect();
                    return cap && b.width > 0 && Math.abs(b.right - cap.right) < 2 && b.width < cap.width + 2;
                });
                w.__frames.push({
                    t: Math.round(performance.now() - t0),
                    collapsed: root.classList.contains("collapsed"),
                    fading: root.hasAttribute("data-fading"),
                    morphing: root.hasAttribute("data-morphing"),
                    seats: seats.map(strength),
                    copySeats: [...root.querySelectorAll('[data-copy] [data-testid="song"], [data-copy] [data-testid="theme"]')].map(strength),
                    face: root.querySelector('[data-testid="face"]') ? strength(root.querySelector('[data-testid="face"]')) : null,
                    plate: plate ? strength(plate) : null,
                    plateCopies: plateCopies.map((el) => [el.getAttribute("data-copy"), strength(el)]),
                    regionOpacity: Number(getComputedStyle(root.querySelector(".dock-capsule:not([data-copy])")).opacity),
                    copies: root.querySelectorAll("[data-copy]").length,
                });
                if (performance.now() - t0 < 900) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
        if (cell.how === "expand") await page.evaluate(() => window.__dock.expand());
        else if (cell.how === "fold") await page.evaluate(() => window.__dock.collapse());
        else {
            const face = await boxOf(page, "dock");
            await page.mouse.move(face.x, face.y, { steps: 3 });
        }
        await page.waitForTimeout(1100);
        const frames = await page.evaluate(() => window.__frames);
        if (cell.how === "fold") {
            // The seats, or the fade's copies of them, from their strength before the fold; the
            // face to its strength at rest.
            const seatOf = (f) => Math.max(0, ...f.seats, ...f.copySeats);
            const from = seatOf(frames[0]);
            const rest = frames.at(-1).face ?? 0;
            const seatsBetween = frames.filter((f) => seatOf(f) > 0.02 * from && seatOf(f) < 0.98 * from).length;
            const faceBetween = frames.filter((f) => f.face !== null && f.face > 0.02 * rest && f.face < 0.98 * rest).length;
            const errors = await page.evaluate(() => window.__errors);
            return {
                folded: frames.at(-1).collapsed,
                seatsFrom: from,
                faceRest: rest,
                seatsBetween,
                faceBetween,
                green: frames.at(-1).collapsed && seatsBetween >= 2 && faceBetween >= 2,
                seen: frames.slice(0, 16).map((f) => ({ t: f.t, collapsed: f.collapsed, seat: seatOf(f), copies: f.copySeats.length, face: f.face })),
                errors,
            };
        }
        // From the frame the dock opens: the seats' strengths, frame by frame.
        const open = frames.findIndex((f) => !f.collapsed);
        const seen = open < 0 ? [] : frames.slice(open);
        const seat = (f) => (f.seats.length ? Math.min(...f.seats) : null);
        // Against the seats' strength at rest (the last frame read): a seat may rest below 1.
        const rest = seen.length ? seat(seen.at(-1)) : 1;
        const firstFull = seen.findIndex((f) => seat(f) >= 0.999 * rest);
        const between = seen.filter((f) => seat(f) > 0.02 * rest && seat(f) < 0.98 * rest).length;
        const errors = await page.evaluate(() => window.__errors);
        const warnings = [];
        return {
            opened: open >= 0,
            framesToFull: firstFull,
            framesBetween: between,
            msToFull: firstFull >= 0 ? seen[firstFull].t - seen[0].t : null,
            rest,
            green: open >= 0 && between >= 2,
            seen: seen.slice(0, 16),
            errors,
            warnings,
        };
    });
}

const browser = await engine.launch();
const results = [];
try {
    for (const label of labels.split(",")) {
        for (const cell of cellsOf()) {
            const t0 = Date.now();
            let r;
            try {
                if (scenario.startsWith("theme")) r = await themeCell(browser, label, cell);
                else if (scenario === "focus") r = await focusCell(browser, label, cell);
                else if (scenario.startsWith("fade")) r = await fadeCell(browser, label, cell);
            } catch (e) {
                r = { error: String(e).slice(0, 300) };
            }
            results.push({ engine: engineName, label, cell, ms: Date.now() - t0, ...r });
            const tag = r.error ? `ERROR ${r.error.slice(0, 80)}` : r.green ? "GREEN" : "RED";
            console.log(`${engineName} ${label} ${JSON.stringify(cell)} ${tag}`);
            writeFileSync(out, JSON.stringify(results, null, 1));
        }
    }
} finally {
    await browser.close();
}
