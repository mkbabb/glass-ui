// r3 probe.mjs <chromium|webkit> <out.json> <treeDir,...> [cell,...] [scheme,...] [motion,...]
// The round-2 critic's probe (tools/critic-r2/probe.mjs) over the round-3 page (tools/r3/slim),
// which holds every seat in one dock, with one more cell: menunohold (a glass DropdownMenu
// that takes no hold, reached by a continuous mouse path and picked off the dock).
// The round-2 witness, from the round-1 critic's probe, with two more cells: clickleave (a
// mouse press on a control, then the leave) and an Escape after kbreturn. One browser per
// run, one context per cell, each closed in a finally; the build served from
// <treeDir>/slim-dist through page.route (no server). Times are the page's own
// performance.now() from the event to the class change that starts the fold.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engine, out, treesArg, cellsArg, schemesArg, motionsArg] = process.argv.slice(2);
// A tree may name its own cells: <treeDir>#cellA+cellB.
const trees = treesArg.split(",").map((t) => t.split("#")[0]);
const ownCells = Object.fromEntries(treesArg.split(",").filter((t) => t.includes("#")).map((t) => [t.split("#")[0], t.split("#")[1].split("+")]));
const cells = (cellsArg || "sweep,d4800,rest,focus,escape,outside,kbreturn,clickleave").split(",");
const schemes = (schemesArg || "light,dark").split(",");
const motions = (motionsArg || "full,reduce").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function cell(browser, tree, name, scheme, motion) {
    const dist = join(tree, process.env.DIST || "slim-dist");
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 640 }, colorScheme: scheme, reducedMotion: motion === "reduce" ? "reduce" : "no-preference" });
    try {
        const page = await ctx.newPage();
        await page.route("http://slim.local/**", (route) => {
            const p = new URL(route.request().url()).pathname.replace(/^\/slim\//, "") || "index.html";
            const file = join(dist, p);
            if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) });
        });
        await page.goto(`http://slim.local/slim/index.html${scheme === "dark" ? "?scheme=dark" : ""}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        const err = await page.evaluate(() => window.__error ?? null);
        if (err) throw new Error(err);
        const dock = page.getByTestId("dock");
        const box = await dock.boundingBox();
        const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
        const isOpen = () => dock.evaluate((el) => el.classList.contains("expanded"));
        const where = () => page.evaluate(() => window.__where());
        const waitOpen = () => page.waitForFunction(() => document.querySelector("[data-testid=dock]").classList.contains("expanded"), null, { timeout: 3000 });
        await page.mouse.move(5, 5);
        const hoverOpen = async () => { await page.mouse.move(cx, cy, { steps: 4 }); await waitOpen(); };
        const leave = async () => page.mouse.move(cx, box.y + box.height + 160, { steps: 2 });
        const foldAfter = async (kind, cap) => {
            const t0 = Date.now();
            while (Date.now() - t0 < cap) {
                const m = await page.evaluate(() => window.__log.marks);
                const a = [...m].reverse().find((x) => x.kind === kind);
                const f = a && m.find((x) => x.kind === "fold" && x.t >= a.t);
                if (f) return { ms: +(f.t - a.t).toFixed(1), foldWhere: f.where, foldRing: f.ring };
                await sleep(50);
            }
            return { ms: null, note: `open ${cap} ms after ${kind}` };
        };
        const morph = async () => {
            await sleep(1300);
            const w = await page.evaluate(() => window.__log.widths);
            if (!w.length) return null;
            const from = w[0], to = w[w.length - 1];
            return { frames: w.length, between: w.filter((x) => Math.abs(x - from) > 0.5 && Math.abs(x - to) > 0.5).length };
        };
        const r = { tree: basename(tree), cell: name, scheme, motion };
        if (name === "sweep" || /^d\d+$/.test(name)) {
            await hoverOpen();
            if (name !== "sweep") await sleep(Number(name.slice(1)));
            await leave();
            Object.assign(r, await foldAfter("leave", 9000));
            r.morph = await morph();
        } else if (name === "rest") {
            await hoverOpen(); await sleep(8000); r.openAfter8s = await isOpen();
        } else if (name === "focus") {
            await page.focus("#before"); await page.keyboard.press("Tab"); await waitOpen();
            await sleep(3000); await page.keyboard.press("Shift+Tab");
            r.focusOut = await where();
            Object.assign(r, await foldAfter("focusout", 9000));
        } else if (name === "escape") {
            await page.focus("#before"); await page.keyboard.press("Tab"); await waitOpen();
            await sleep(1000); await page.keyboard.press("Escape");
            Object.assign(r, await foldAfter("escape", 9000)); r.morph = await morph();
        } else if (name === "outside") {
            await hoverOpen(); await sleep(1000); await leave(); await sleep(100);
            await page.mouse.down(); await page.mouse.up();
            Object.assign(r, await foldAfter("outside", 9000)); r.morph = await morph();
        } else if (name === "panel") {
            await hoverOpen(); await sleep(500);
            await page.getByRole("button", { name: "Share" }).click();
            await page.getByTestId("panel").waitFor({ state: "visible", timeout: 3000 });
            await sleep(200);
            r.afterShareClick = await where();
            const pb = await page.getByTestId("panel").boundingBox();
            await page.mouse.move(pb.x + pb.width / 2, pb.y + 8, { steps: 3 });
            await sleep(6000);
            r.openBeforeDone = await isOpen();
            await page.click("#done");
            await sleep(150);
            r.afterDone = await where();
            Object.assign(r, await foldAfter("done", 9000));
        } else if (name === "kbreturn") {
            await page.focus("#before"); await page.keyboard.press("Tab"); await waitOpen();
            for (let i = 0; i < 8 && (await where()) !== "dock:Share"; i++) await page.keyboard.press("ArrowRight");
            r.onShare = await where();
            await page.keyboard.press("Enter");
            await page.getByTestId("panel").waitFor({ state: "visible", timeout: 3000 });
            // WebKit's default Tab skips buttons: move focus inside the panel by script.
            await page.focus("#back");
            r.onBack = await where();
            await sleep(3000);
            await page.keyboard.press("Enter");
            await sleep(150);
            r.afterBack = await where();
            r.ringAfterBack = await page.evaluate(() => !!document.activeElement?.matches(":focus-visible"));
            Object.assign(r, await foldAfter("done", 9000));
            if (r.ms === null) {
                // atlas expects the tray's next Escape to fold it.
                await page.keyboard.press("Escape");
                const e = await foldAfter("escape", 3000);
                r.escapeMs = e.ms;
                r.escapeFoldWhere = e.foldWhere;
            }
        } else if (name === "clickleave") {
            await hoverOpen(); await sleep(300);
            const b = await page.getByRole("button", { name: "Bold" }).boundingBox();
            await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
            await sleep(100);
            r.afterClick = await where();
            r.ringAfterClick = await page.evaluate(() => !!document.activeElement?.matches(":focus-visible"));
            await leave();
            Object.assign(r, await foldAfter("leave", 9000));
        } else if (name === "eschover") {
            // Escape folds the dock and glass hands focus to the summary; then a hover opens it
            // and the pointer leaves. Does keyboard focus left on the summary hold the dock?
            await page.focus("#before"); await page.keyboard.press("Tab"); await waitOpen();
            await sleep(500); await page.keyboard.press("Escape");
            await sleep(1200);
            const info = () => page.evaluate(() => { const a = document.activeElement; return { where: window.__where(), ring: !!a?.matches(":focus-visible"), inert: !!a?.closest?.("[inert]"), open: document.querySelector("[data-testid=dock]").classList.contains("expanded") }; });
            r.afterEsc = await info();
            await hoverOpen(); await sleep(300);
            r.afterHover = await info();
            await sleep(700);
            await leave();
            r.afterLeave = await info();
            Object.assign(r, await foldAfter("leave", 9000));
            r.atEnd = await info();
        } else if (name === "panellong") {
            // A mouse closes the glass Popover with the pointer off the dock: how long does the
            // unheld dock stay open?
            await hoverOpen(); await sleep(500);
            await page.getByRole("button", { name: "Share" }).click();
            await page.getByTestId("panel").waitFor({ state: "visible", timeout: 3000 });
            await sleep(200);
            const pb = await page.getByTestId("panel").boundingBox();
            await page.mouse.move(pb.x + pb.width / 2, pb.y + 8, { steps: 3 });
            await sleep(2000);
            await page.click("#done");
            await sleep(150);
            r.afterDone = await where();
            r.ringAfterDone = await page.evaluate(() => !!document.activeElement?.matches(":focus-visible"));
            // The pointer wanders the page, never over the dock.
            await page.mouse.move(40, 40, { steps: 3 }); await sleep(500); await page.mouse.move(1200, 600, { steps: 3 });
            Object.assign(r, await foldAfter("done", 15000));
        } else if (name === "kbtabout") {
            // B1's return, then focus leaves the dock for the page: the linger by focus dwell.
            await page.focus("#before"); await page.keyboard.press("Tab"); await waitOpen();
            for (let i = 0; i < 8 && (await where()) !== "dock:Share"; i++) await page.keyboard.press("ArrowRight");
            await page.keyboard.press("Enter");
            await page.getByTestId("panel").waitFor({ state: "visible", timeout: 3000 });
            await page.focus("#back");
            await sleep(1500);
            await page.keyboard.press("Enter");
            await sleep(1000);
            r.afterBack = await where();
            r.openBeforeOut = await isOpen();
            await page.evaluate(() => document.querySelector("#after").focus());
            r.out = await where();
            Object.assign(r, await foldAfter("focusout", 9000));
        } else if (name === "menupick") {
            // The menu page (DIST=slim-menu-dist): a DropdownMenu that holds the dock while open;
            // a mouse picks an item with the pointer off the dock. How long does the dock stay?
            await hoverOpen(); await sleep(500);
            await page.getByRole("button", { name: "Sections" }).click();
            await page.getByTestId("menu").waitFor({ state: "visible", timeout: 3000 });
            const ib = await page.getByTestId("item-two").boundingBox();
            await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2, { steps: 3 });
            await sleep(2000);
            r.openBeforePick = await isOpen();
            await page.mouse.click(ib.x + ib.width / 2, ib.y + ib.height / 2);
            await sleep(150);
            r.afterPick = await where();
            r.ringAfterPick = await page.evaluate(() => !!document.activeElement?.matches(":focus-visible"));
            r.menuGone = (await page.getByTestId("menu").count()) === 0;
            await page.mouse.move(40, 40, { steps: 3 }); await sleep(500); await page.mouse.move(1200, 600, { steps: 3 });
            Object.assign(r, await foldAfter("pick", 15000));
        } else if (name === "menunohold") {
            // Views, a glass DropdownMenu that takes no hold: hover open, click Views, move to an
            // item along a continuous path (a real mouse crosses any gap), rest 2 s, pick it.
            await hoverOpen(); await sleep(500);
            const vb = await page.getByRole("button", { name: "Views" }).boundingBox();
            await page.mouse.move(vb.x + vb.width / 2, vb.y + vb.height / 2, { steps: 4 });
            await page.mouse.down(); await page.mouse.up();
            await page.getByTestId("views").waitFor({ state: "visible", timeout: 3000 });
            const t0 = await page.evaluate(() => performance.now());
            const ib = await page.getByTestId("view-two").boundingBox();
            await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2, { steps: 30 });
            await sleep(2000);
            r.leaves = await page.evaluate((t0) => window.__log.marks.filter((m) => m.kind === "leave" && m.t >= t0).map((m) => m.to), t0);
            r.openBeforePick = await isOpen();
            r.menuBeforePick = (await page.getByTestId("views").count()) > 0 && (await page.getByTestId("views").isVisible());
            const fb = await page.evaluate((t0) => { const m = window.__log.marks; const l = m.find((x) => x.kind === "leave" && x.t >= t0); const f = m.find((x) => x.kind === "fold" && x.t >= t0); return l && f ? +(f.t - l.t).toFixed(1) : null; }, t0);
            r.foldAfterLeaveBeforePick = fb;
            if (!r.menuBeforePick) return r;
            await page.mouse.click(ib.x + ib.width / 2, ib.y + ib.height / 2);
            await sleep(150);
            r.afterPick = await where();
            r.ringAfterPick = await page.evaluate(() => !!document.activeElement?.matches(":focus-visible"));
            await page.mouse.move(40, 40, { steps: 3 }); await sleep(500); await page.mouse.move(1200, 600, { steps: 3 });
            Object.assign(r, await foldAfter("pick", 15000));
            if (r.ms === null) {
                await page.mouse.down(); await page.mouse.up();
                r.outsideMs = (await foldAfter("outside", 3000)).ms;
            }
        } else if (name === "railsim") {
            // The menu page: atlas's rail over the dock. Its own half-dwell linger (400 to 2,400 ms)
            // holds the dock through keepOpen from the enter and lets go when that linger lapses.
            await page.evaluate(() => {
                const root = document.querySelector("[data-testid=dock]");
                let enteredAt = null, timer = null, held = false;
                root.addEventListener("pointerenter", () => {
                    clearTimeout(timer); timer = null; enteredAt ??= performance.now();
                    if (!held) { held = true; window.__dockApi.keepOpen(); }
                });
                root.addEventListener("pointerleave", () => {
                    const dwell = performance.now() - enteredAt; enteredAt = null;
                    timer = setTimeout(() => {
                        held = false; window.__dockApi.release();
                        window.__log.marks.push({ kind: "railrelease", t: performance.now() });
                    }, Math.min(2400, Math.max(400, dwell / 2)));
                });
            });
            await hoverOpen(); await sleep(4000); await leave();
            Object.assign(r, await foldAfter("leave", 12000));
            r.railRelease = await page.evaluate(() => {
                const m = window.__log.marks;
                const a = [...m].reverse().find((x) => x.kind === "leave");
                const b = m.find((x) => x.kind === "railrelease");
                return a && b ? +(b.t - a.t).toFixed(1) : null;
            });
        } else if (name === "kbpanel") {
            await page.focus("#before"); await page.keyboard.press("Tab"); await waitOpen();
            const trail = [await where()];
            for (let i = 0; i < 8 && (await where()) !== "dock:Share"; i++) { await page.keyboard.press("ArrowRight"); trail.push(await where()); }
            r.tabTrail = trail;
            r.onShare = await where();
            r.trail = [];
            await page.keyboard.press("Enter");
            await sleep(300);
            r.afterEnterRaw = await where();
            r.panelCount = await page.getByTestId("panel").count();
            if (!r.panelCount) return r;
            await sleep(200);
            r.afterEnter = await where();
            for (let i = 0; i < 4 && !(await where()).startsWith("portal:Done"); i++) await page.keyboard.press("Tab");
            r.onDone = await where();
            await sleep(3000);
            await page.keyboard.press("Enter");
            await sleep(150);
            r.afterDone = await where();
            Object.assign(r, await foldAfter("done", 9000));
        }
        return r;
    } finally {
        await ctx.close();
    }
}

const launcher = engine === "webkit" ? webkit : chromium;
const browser = await launcher.launch({ headless: true });
const version = browser.version();
const rows = [];
try {
    for (const tree of trees) for (const scheme of schemes) for (const motion of motions) for (const name of ownCells[tree] ?? cells) {
        try { const r = await cell(browser, tree, name, scheme, motion); rows.push(r); console.log(JSON.stringify(r)); }
        catch (e) { const r = { tree: basename(tree), cell: name, scheme, motion, error: String(e).slice(0, 160), partial: e.partial }; rows.push(r); console.log(JSON.stringify(r)); }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, version, when: new Date().toISOString(), rows }, null, 1));
