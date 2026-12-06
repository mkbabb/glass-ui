// critic-r8 probe.mjs: the build's round-8 probe (tools/r8/probe.mjs, below), unchanged in its
// cells, with two more on the first dock, each a menu opened by a mouse click and closed by a
// key with the pointer on its trigger, then the leave, timed from the leave: menuarrowesc
// (Sections: ArrowDown moves focus to the first item, then Escape) and menutype (Views: the
// letter l moves focus to List by typeahead, then Enter picks it). Each gives where focus
// stood after the key and after the close, and a press outside if the dock is open 12 s on.
// r8 probe.mjs: the round-7 critic's probe (below), unchanged in its cells, with one more,
// esctab (the second dock, whose folded face is its persistent seat, Home): Tab from After
// onto Home opens it; 1 s; Escape. Gives the fold from the Escape, where focus stood and
// whether the dock opened again within 500 ms; then a hover through the plate's lower edge,
// 1 s on One, and a leave, timed from the leave. Playwright's WebKit moves Tab to fields
// only, so where the Tab leaves Home without focus, the Tab's keydown stands and Home is
// focused by script (tabScript), as a key that moves focus would.
// critic-r7 probe.mjs: the build's round-7 probe (tools/r7/probe.mjs, below), unchanged in its
// cells, with five more, each a mouse-opened overlay of the first dock closed by Escape, the
// key that hands focus back to its trigger in the dock: menuesc (Sections, a held menu),
// viewsesc (Views, a menu that takes no hold), rateesc (Rate, a Select that takes no hold) and
// shareesc (Share, a keep-dock-open Popover): hover open, 1 s, click the trigger, the pointer
// leaves the dock for the page below while the overlay is open, 500 ms, Escape; the fold is
// timed from the Escape. menuescin: the same on Sections with the Escape pressed while the
// pointer is still on its trigger, then the leave; timed from the leave. viewsescin, rateescin
// and shareescin do the same on Views, Rate and Share.
// r7 probe.mjs: the round-6 critic's probe (below), unchanged in its cells, with fifteen more:
// k1-<key> on the first dock (a #collapsed face): hover it open, click Bold, press <key>, leave;
// k2-<key> on the second dock (its folded face is its persistent seat, Home): hover it open
// through the plate's lower edge, click One, press <key>, leave. <key> is Space, Enter,
// PageDown, ArrowRight, k, Tab or Escape. Each gives where focus stood after the key, the fold
// from the leave (or from Escape, then whether the hand-off opened the dock again, and a second
// hover, 1 s on the dock and a leave), and a press outside if the dock is still open 12 s on.
// refocus (the first dock): hover it open, click Bold, PageDown, then an app switch played by
// script (the window's blur, then a focusin on Bold, which the engine sends when the window gets
// focus back), and leave. A tree may be given as <tree>@<dist> to serve <tree>/<dist> in place of
// <tree>/slim-dist.
// critic-r6 probe.mjs: the build's round-6 probe (tools/r6/probe.mjs, below) with five more
// cells for focus the dock itself parks on its folded face, where the last press was a key:
// escpers (dock2: click One, Escape folds it and hands focus to Home; hover it open again
// through the plate's lower edge, rest on One 1 s, leave), escsum (dock1: click Bold, Escape;
// hover it open again, rest 1 s, leave), keypers (dock2: click One, leave, the fold hands focus
// to Home; PageDown; hover it open again, rest 1 s, leave), tabpers (dock2: Tab from After onto
// Home; hover it open, rest 1 s, leave), scrollkey (dock1: click Bold, leave, PageDown 150 ms
// after the leave, as modkey) and persseat (dock2: a mouse click on Home, PageDown; hover it open
// through the plate's lower edge, rest on One 1 s, leave). The cells on dock2 also give whether
// the fold's hand-off opened the dock again, and its open and fold marks.
// r6 probe.mjs: the round-5 critic's probe (below) on the round-6 page (tools/r6/slim), with two
// more cells: tipstay (rest on Tip until its hint shows, move up onto the hint and stay there) and
// persface (the second dock, whose folded face is its one persistent seat, Home, with a hint:
// hover it open through the plate's lower edge, under Home, click One, leave; the fold from inside
// hands focus to Home and its hint opens; then hover it open again the same way, rest on One 1 s
// and leave). The pointer never crosses Home. foldAfter takes the fold's mark.
// critic-r5 probe.mjs: the build's round-5 probe (tools/r5/probe.mjs) with four more cells on the
// round-5 critic page, each an overlay whose trigger sits in a glass Tooltip: infodone (Info, a
// keep-dock-open Popover, closed by a mouse click on its Done), surfpick (Surf, a held menu, picked
// by the mouse), ratepick and ratepass (Rate, a no-hold Select, picked by the mouse; ratepass then
// passes over the dock at Bold, away from Rate, and leaves). Each reads whether the hint is open
// after the close, and the fold.
// r5 probe.mjs: the round-4 critic's probe (tools/critic-r4/probe.mjs), unchanged but for these two
// lines, run over the critic's page (copied to tools/r5/slim) on round 5's trees.
// critic-r4 probe.mjs: the build's round-4 probe over the critic's page (tools/critic-r4/slim),
// with five more cells, menunohold (round 3's), modkey and cmdkey (a mouse click on Bold, the leave, then Shift or
// Meta alone 150 ms after it), tipexit (rest on Tip until its hint shows, then leave the dock
// straight up through the hint) and tipleave (the same, leaving downward, away from it); and
// dogleg also gives the time from the pick to the fold.
// Below, the build's own header.
// r4 probe.mjs <chromium|webkit> <out.json> <treeDir,...> <cell,...> <scheme,...> <motion,...>
// The round-3 critic's probe, with one more cell (dogleg24: Layouts, a no-hold DropdownMenu
// 24 px off the dock), over the round-4 page (tools/r4/slim): one browser per run, one
// context per cell, each closed in a finally; the build served from <treeDir>/slim-dist
// through page.route (no server). Times are the page's own performance.now() from the
// event to the class change that starts the fold. `anims` is the most animations running
// in the dock's subtree in any frame of the fold's first 1.2 s (the reduced fade's read).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engine, out, treesArg, cellsArg, schemesArg, motionsArg] = process.argv.slice(2);
const trees = treesArg.split(",");
const cells = cellsArg.split(",");
const schemes = schemesArg.split(",");
const motions = motionsArg.split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function cell(browser, treeSpec, name, scheme, motion) {
    const [tree, distName] = treeSpec.split("@");
    const dist = join(tree, distName ?? "slim-dist");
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
        const box0 = await dock.boundingBox();
        const cx = box0.x + box0.width / 2, cy = box0.y + box0.height / 2;
        const isOpen = () => dock.evaluate((el) => el.classList.contains("expanded"));
        const where = () => page.evaluate(() => window.__where());
        const ring = () => page.evaluate(() => !!document.activeElement?.matches(":focus-visible"));
        const waitOpen = () => page.waitForFunction(() => document.querySelector("[data-testid=dock]").classList.contains("expanded"), null, { timeout: 3000 });
        const visible = async (id) => (await page.getByTestId(id).count()) > 0 && (await page.getByTestId(id).first().isVisible());
        await page.mouse.move(5, 5);
        const hoverOpen = async () => { await page.mouse.move(cx, cy, { steps: 4 }); await waitOpen(); };
        const leave = async () => { const b = await dock.boundingBox(); await page.mouse.move(cx, b.y + b.height + 160, { steps: 2 }); };
        const marks = () => page.evaluate(() => window.__log.marks);
        const foldAfter = async (kind, cap, fk = "fold") => {
            const t0 = Date.now();
            while (Date.now() - t0 < cap) {
                const m = await marks();
                const a = [...m].reverse().find((x) => x.kind === kind);
                const f = a && m.find((x) => x.kind === fk && x.t >= a.t);
                if (f) return { ms: +(f.t - a.t).toFixed(1), foldWhere: f.where, foldRing: f.ring };
                await sleep(50);
            }
            return { ms: null, note: `open ${cap} ms after ${kind}` };
        };
        const morph = async () => {
            await sleep(1300);
            const { widths: w, anims } = await page.evaluate(() => window.__log);
            if (!w.length) return null;
            const from = w[0], to = w[w.length - 1];
            return { frames: w.length, between: w.filter((x) => Math.abs(x - from) > 0.5 && Math.abs(x - to) > 0.5).length, anims: Math.max(0, ...anims) };
        };
        const outsidePress = async () => { await page.mouse.move(1240, 600, { steps: 2 }); await page.mouse.down(); await page.mouse.up(); };
        /** Off the dock onto the page beside the overlay, then into it: a path that leaves the
         *  dock where the overlay does not cover its edge. */
        const dogleg = async (contentId, itemId) => {
            const mb = await page.getByTestId(contentId).boundingBox();
            const db = await dock.boundingBox();
            const below = mb.y >= db.y + db.height / 2;
            let xe = mb.x - 30;
            if (xe < db.x + 12) xe = Math.min(mb.x + mb.width + 30, db.x + db.width - 12);
            await page.mouse.move(xe, db.y + db.height / 2, { steps: 6 });
            await page.mouse.move(xe, below ? db.y + db.height + 24 : db.y - 24, { steps: 4 });
            const ib = await page.getByTestId(itemId).boundingBox();
            await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2, { steps: 6 });
            return { below, menu: mb, dock: db };
        };
        const r = { tree: basename(tree) + (distName ? "@" + distName : ""), cell: name, scheme, motion };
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
            r.morph = await morph();
        } else if (name === "escape") {
            await page.focus("#before"); await page.keyboard.press("Tab"); await waitOpen();
            await sleep(1000); await page.keyboard.press("Escape");
            Object.assign(r, await foldAfter("escape", 9000)); r.morph = await morph();
        } else if (name === "outside") {
            await hoverOpen(); await sleep(1000); await leave(); await sleep(100);
            await page.mouse.down(); await page.mouse.up();
            Object.assign(r, await foldAfter("outside", 9000)); r.morph = await morph();
        } else if (name === "dogleg" || name === "dogleg24" || name === "seldogleg") {
            // A no-hold overlay (Views, a DropdownMenu at glass's default 4 px offset; Layouts,
            // one 24 px off the dock; Speed, a Select), reached along a path that leaves the
            // dock for the page beside it.
            const [trigger, content, item] = name === "dogleg" ? ["Views", "views", "view-two"] : name === "dogleg24" ? ["Layouts", "layouts", "layout-two"] : ["Speed", "speed", "speed-two"];
            await hoverOpen(); await sleep(1000);
            await page.getByRole(name === "seldogleg" ? "combobox" : "button", { name: trigger }).click();
            await page.getByTestId(content).waitFor({ state: "visible", timeout: 3000 });
            await sleep(200);
            r.geometry = await dogleg(content, item);
            const lv = (await marks()).filter((m) => m.kind === "leave");
            r.leaves = lv.map((m) => m.to);
            await sleep(1500);
            r.menuOpenAfterRest = await visible(content);
            r.dockOpenAfterRest = await isOpen();
            const f = await foldAfter("leave", 50);
            r.foldMsAfterLeave = f.ms;
            if (r.menuOpenAfterRest) {
                const ib = await page.getByTestId(item).boundingBox();
                await page.mouse.click(ib.x + ib.width / 2, ib.y + ib.height / 2);
                await sleep(150);
                r.picked = (await marks()).some((m) => m.kind === "pick") || (name === "seldogleg" && (await page.getByRole("combobox", { name: trigger }).innerText()).includes("2"));
            } else r.picked = false;
            await page.mouse.move(1200, 600, { steps: 3 });
            await sleep(6500);
            r.dockOpenAt8s = await isOpen();
            if (r.picked) r.foldMsAfterPick = (await foldAfter("pick", 50)).ms;
        } else if (name === "selpick" || name === "selheld") {
            // selpick: Speed, a glass Select that takes no hold; selheld: Scene, one that holds
            // the dock while open (keyframes' recipe). Reached straight from the trigger, rested
            // on, picked by the mouse; then the pointer wanders the page off the dock.
            const [trigger, content, item] = name === "selpick" ? ["Speed", "speed", "speed-two"] : ["Scene", "scene", "scene-b"];
            await hoverOpen(); await sleep(1000);
            await page.getByRole("combobox", { name: trigger }).click();
            await page.getByTestId(content).waitFor({ state: "visible", timeout: 3000 });
            await sleep(200);
            r.inMenu = await where(); r.ringInMenu = await ring();
            const ib = await page.getByTestId(item).boundingBox();
            await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2, { steps: 8 });
            r.leaves = (await marks()).filter((m) => m.kind === "leave").map((m) => m.to);
            await sleep(1500);
            r.menuOpenAfterRest = await visible(content);
            await page.mouse.click(ib.x + ib.width / 2, ib.y + ib.height / 2);
            await page.evaluate(() => window.__log.marks.push({ kind: "pick", t: performance.now() }));
            await sleep(150);
            r.afterPick = await where(); r.ringAfterPick = await ring();
            await page.mouse.move(40, 40, { steps: 3 }); await sleep(500); await page.mouse.move(1200, 600, { steps: 3 });
            Object.assign(r, await foldAfter("pick", 10000));
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; }
        } else if (name === "selpass" || name === "selheldpass") {
            // A mouse picks from a glass Select (Speed, no hold; Scene, held), then the pointer
            // passes over the dock and leaves it. Focus stays where the Select returned it.
            const [trigger, content, item] = name === "selpass" ? ["Speed", "speed", "speed-two"] : ["Scene", "scene", "scene-b"];
            await hoverOpen(); await sleep(1000);
            await page.getByRole("combobox", { name: trigger }).click();
            await page.getByTestId(content).waitFor({ state: "visible", timeout: 3000 });
            await sleep(200);
            const ib = await page.getByTestId(item).boundingBox();
            await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2, { steps: 8 });
            await sleep(1500);
            await page.mouse.click(ib.x + ib.width / 2, ib.y + ib.height / 2);
            await sleep(300);
            r.afterPick = await where(); r.ringAfterPick = await ring();
            await page.mouse.move(cx, cy, { steps: 4 });
            await sleep(1500);
            r.openOnPass = await isOpen();
            await leave();
            Object.assign(r, await foldAfter("leave", 12000));
            r.atEnd = await where(); r.ringAtEnd = await ring();
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; }
        } else if (name === "kbreturn") {
            // The build's B1 witness: Tab in, arrow to Share, Enter, focus to Back, 3 s, Enter on
            // Back (atlas's close order); Escape if still open 9 s later.
            await page.focus("#before"); await page.keyboard.press("Tab"); await waitOpen();
            for (let i = 0; i < 10 && (await where()) !== "dock:Share"; i++) await page.keyboard.press("ArrowRight");
            r.onShare = await where();
            await page.keyboard.press("Enter");
            await page.getByTestId("panel").waitFor({ state: "visible", timeout: 3000 });
            await page.focus("#back");
            await sleep(3000);
            await page.keyboard.press("Enter");
            await sleep(150);
            r.afterBack = await where(); r.ringAfterBack = await ring();
            Object.assign(r, await foldAfter("done", 9000));
            if (r.ms === null) { await page.keyboard.press("Escape"); const e = await foldAfter("escape", 3000); r.escapeMs = e.ms; }
        } else if (name === "clickleave") {
            await hoverOpen(); await sleep(300);
            const b = await page.getByRole("button", { name: "Bold" }).boundingBox();
            await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
            await sleep(100);
            r.afterClick = await where(); r.ringAfterClick = await ring();
            await leave();
            Object.assign(r, await foldAfter("leave", 9000));
        } else if (name === "menupick") {
            // The build's B3 witness: the held DropdownMenu, picked by the mouse off the dock.
            await hoverOpen(); await sleep(500);
            await page.getByRole("button", { name: "Sections" }).click();
            await page.getByTestId("menu").waitFor({ state: "visible", timeout: 3000 });
            const ib = await page.getByTestId("item-two").boundingBox();
            await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2, { steps: 3 });
            await sleep(2000);
            await page.mouse.click(ib.x + ib.width / 2, ib.y + ib.height / 2);
            await sleep(150);
            r.afterPick = await where(); r.ringAfterPick = await ring();
            await page.mouse.move(40, 40, { steps: 3 }); await sleep(500); await page.mouse.move(1200, 600, { steps: 3 });
            Object.assign(r, await foldAfter("pick", 15000));
        } else if (name === "field") {
            // A mouse click into a text field in the dock, a few keys, then the pointer leaves.
            await hoverOpen(); await sleep(500);
            await page.click("#field"); await page.keyboard.type("abc");
            r.inField = await where(); r.ringInField = await ring();
            await leave();
            Object.assign(r, await foldAfter("leave", 12000));
            r.atEnd = await where();
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; r.morph = await morph(); }
        } else if (name === "menunohold") {
            // Round 3's cell: Views (no hold), reached from its trigger along a continuous path,
            // rested on 2 s and picked by the mouse; then the pointer wanders off the dock.
            await hoverOpen(); await sleep(500);
            const vb = await page.getByRole("button", { name: "Views" }).boundingBox();
            await page.mouse.move(vb.x + vb.width / 2, vb.y + vb.height / 2, { steps: 4 });
            await page.mouse.down(); await page.mouse.up();
            await page.getByTestId("views").waitFor({ state: "visible", timeout: 3000 });
            const ib = await page.getByTestId("view-two").boundingBox();
            await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2, { steps: 30 });
            r.leaves = (await marks()).filter((m) => m.kind === "leave").map((m) => m.to);
            await sleep(2000);
            r.menuBeforePick = await visible("views");
            if (r.menuBeforePick) {
                await page.mouse.click(ib.x + ib.width / 2, ib.y + ib.height / 2);
                await sleep(150);
                r.afterPick = await where(); r.ringAfterPick = await ring();
                await page.mouse.move(40, 40, { steps: 3 }); await sleep(500); await page.mouse.move(1200, 600, { steps: 3 });
                Object.assign(r, await foldAfter("pick", 15000));
                if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; }
            }
        } else if (name === "modkey" || name === "cmdkey") {
            // A mouse reader clicks Bold, leaves, and presses a modifier alone (Shift; Meta, as
            // the first key of a shortcut or an app switch) 150 ms after the leave.
            await hoverOpen(); await sleep(300);
            const b = await page.getByRole("button", { name: "Bold" }).boundingBox();
            await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
            await sleep(100);
            r.afterClick = await where(); r.ringAfterClick = await ring();
            await leave();
            await sleep(150);
            await page.keyboard.press(name === "modkey" ? "Shift" : "Meta");
            await sleep(50);
            r.afterKey = await where(); r.ringAfterKey = await ring();
            Object.assign(r, await foldAfter("leave", 12000));
            r.atEnd = await where(); r.ringAtEnd = await ring();
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; }
        } else if (name === "tipexit" || name === "tipleave" || name === "tipstay") {
            // Rest on Tip until its hint shows, then leave: up through the hint (tipexit), down,
            // away from it (tipleave), or up onto the hint, staying there (tipstay).
            await hoverOpen(); await sleep(300);
            const tb = await page.getByRole("button", { name: "Tip" }).boundingBox();
            const tx = tb.x + tb.width / 2, ty = tb.y + tb.height / 2;
            await page.mouse.move(tx, ty, { steps: 4 });
            await sleep(1200);
            r.tipShown = await visible("tip");
            r.stampsWithTip = await page.evaluate(() => window.__stamps());
            const db = await dock.boundingBox();
            if (name !== "tipleave" && r.tipShown) {
                const hb = await page.getByTestId("tip").boundingBox();
                r.geometry = { hint: hb, dock: db };
                await page.mouse.move(tx, hb.y + hb.height / 2, { steps: 6 });
                await sleep(200);
                r.onHint = await visible("tip");
                if (name === "tipexit") await page.mouse.move(tx, hb.y - 80, { steps: 4 });
            } else {
                await page.mouse.move(tx, db.y + db.height + 160, { steps: 4 });
            }
            r.leaves = (await marks()).filter((m) => m.kind === "leave").map((m) => m.to);
            Object.assign(r, await foldAfter("leave", 12000));
            r.stampsAtEnd = await page.evaluate(() => window.__stamps());
            if (name === "tipstay") { r.hintAtEnd = await visible("tip"); await sleep(1000); r.hintAfter1s = await visible("tip"); r.stampsAfter1s = await page.evaluate(() => window.__stamps()); }
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; }
        } else if (name === "persface") {
            const d2 = page.getByTestId("dock2");
            const where2 = () => page.evaluate(() => window.__where2());
            const waitOpen2 = () => page.waitForFunction(() => document.querySelector("[data-testid=dock2]").classList.contains("expanded"), null, { timeout: 3000 });
            const one = page.getByRole("button", { name: "One" });
            // Into the plate's lower edge under Home, and along that edge to below One, so the
            // pointer never crosses Home and its hint takes no pointer event.
            const edge = async () => { const b = await d2.boundingBox(); return b.y + b.height - 3; };
            const viaEdge = async () => {
                const h = await page.getByRole("button", { name: "Home" }).boundingBox();
                const x = h.x + h.width / 2, y = await edge();
                await page.mouse.move(x, y + 60, { steps: 2 });
                await page.mouse.move(x, y, { steps: 3 });
                await waitOpen2();
                await sleep(700);
            };
            const toOne = async () => {
                const b = await one.boundingBox();
                await page.mouse.move(b.x + b.width / 2, await edge(), { steps: 4 });
                await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 2 });
                return b;
            };
            const leave2 = async (ob) => { const b = await d2.boundingBox(); await page.mouse.move(ob.x + ob.width / 2, b.y + b.height + 100, { steps: 2 }); };
            await viaEdge();
            const ob = await toOne();
            await page.mouse.down(); await page.mouse.up();
            await sleep(100);
            r.afterClick = await where2();
            await leave2(ob);
            r.firstFoldMs = (await foldAfter("leave2", 9000, "fold2")).ms;
            await sleep(400);
            r.afterFold = await where2(); r.ringAfterFold = await ring();
            r.hintAfterFold = await visible("hometip");
            r.stampsAfterFold = await page.evaluate(() => window.__stamps());
            await page.mouse.move(1240, 80, { steps: 3 }); await sleep(300);
            await viaEdge();
            const ob2 = await toOne();
            await sleep(1000);
            r.hintOnReopen = await visible("hometip");
            await leave2(ob2);
            Object.assign(r, await foldAfter("leave2", 12000, "fold2"));
            r.atEnd = await where2();
            r.hintAtEnd = await visible("hometip");
            r.stampsAtEnd = await page.evaluate(() => window.__stamps());
            await sleep(1000); r.hintAfter1s = await visible("hometip");
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000, "fold2"); r.outsideMs = o.ms; }
        } else if (name === "infodone" || name === "surfpick" || name === "ratepick" || name === "ratepass") {
            const [trigger, role, content, item, tip] = {
                infodone: ["Info", "button", "infopanel", null, "infotip"],
                surfpick: ["Surf", "button", "surf", "surf-two", "surftip"],
                ratepick: ["Rate", "combobox", "rate", "rate-two", "ratetip"],
                ratepass: ["Rate", "combobox", "rate", "rate-two", "ratetip"],
            }[name];
            await hoverOpen(); await sleep(1000);
            const tb = await page.getByRole(role, { name: trigger }).boundingBox();
            await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2, { steps: 4 });
            await page.mouse.down(); await page.mouse.up();
            await page.getByTestId(content).waitFor({ state: "visible", timeout: 3000 });
            await sleep(200);
            const target = item ? page.getByTestId(item) : page.locator("#infodone");
            const ib = await target.boundingBox();
            await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2, { steps: 8 });
            r.leaves = (await marks()).filter((m) => m.kind === "leave").map((m) => m.to);
            await sleep(name === "infodone" ? 2000 : 1500);
            r.openBeforeClose = await visible(content);
            await page.mouse.click(ib.x + ib.width / 2, ib.y + ib.height / 2);
            if (name !== "infodone" && name !== "surfpick") await page.evaluate(() => window.__log.marks.push({ kind: "pick", t: performance.now() }));
            await sleep(300);
            r.afterClose = await where(); r.ringAfterClose = await ring();
            r.hintAfterClose = await visible(tip);
            r.stampsAfterClose = await page.evaluate(() => window.__stamps());
            const ev = name === "infodone" ? "done" : name === "ratepass" ? "leave" : "pick";
            if (name === "ratepass") {
                const bb = await page.getByRole("button", { name: "Bold" }).boundingBox();
                const bx = bb.x + bb.width / 2, by = bb.y + bb.height / 2;
                await page.mouse.move(bx, ib.y + ib.height / 2, { steps: 6 });
                await page.mouse.move(bx, by, { steps: 4 });
                await sleep(1500);
                r.openOnPass = await isOpen();
                r.hintOnPass = await visible(tip);
                await page.mouse.move(bx, by + 200, { steps: 2 });
            } else {
                await page.mouse.move(40, 40, { steps: 3 }); await sleep(500); await page.mouse.move(1200, 600, { steps: 3 });
            }
            Object.assign(r, await foldAfter(ev, name === "ratepass" ? 12000 : 15000));
            r.atEnd = await where(); r.ringAtEnd = await ring();
            r.hintAtEnd = await visible(tip);
            r.stampsAtEnd = await page.evaluate(() => window.__stamps());
            // Round 7: ratepass keeps its marks, to read when the dock folded between the pick and the pass.
            if (name === "ratepass") r.marks = (await marks()).map((m) => ({ k: m.kind, t: Math.round(m.t), w: m.where, ...(m.to ? { to: m.to } : {}) }));
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; r.hintAfterOutside = await visible(tip); }
        } else if (name === "scrollkey") {
            await hoverOpen(); await sleep(300);
            const b = await page.getByRole("button", { name: "Bold" }).boundingBox();
            await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
            await sleep(100);
            r.afterClick = await where(); r.ringAfterClick = await ring();
            await leave();
            await sleep(150);
            await page.keyboard.press("PageDown");
            await sleep(50);
            r.afterKey = await where(); r.ringAfterKey = await ring();
            Object.assign(r, await foldAfter("leave", 12000));
            r.atEnd = await where(); r.ringAtEnd = await ring();
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; }
        } else if (name === "escpers" || name === "keypers" || name === "tabpers" || name === "escsum" || name === "persseat" || name === "esctab") {
            const d2 = page.getByTestId("dock2");
            const where2 = () => page.evaluate(() => window.__where2());
            const inertFocus = () => page.evaluate(() => !!document.activeElement?.closest("[inert]"));
            const waitOpen2 = () => page.waitForFunction(() => document.querySelector("[data-testid=dock2]").classList.contains("expanded"), null, { timeout: 3000 });
            const one = page.getByRole("button", { name: "One" });
            const edge = async () => { const b = await d2.boundingBox(); return b.y + b.height - 3; };
            const viaEdge = async () => {
                const h = await page.getByRole("button", { name: "Home" }).boundingBox();
                const x = h.x + h.width / 2, y = await edge();
                await page.mouse.move(x, y + 60, { steps: 2 });
                await page.mouse.move(x, y, { steps: 3 });
                await waitOpen2();
                await sleep(700);
            };
            const toOne = async () => {
                const b = await one.boundingBox();
                await page.mouse.move(b.x + b.width / 2, await edge(), { steps: 4 });
                await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 2 });
                return b;
            };
            const leave2 = async (ob) => { const b = await d2.boundingBox(); await page.mouse.move(ob.x + ob.width / 2, b.y + b.height + 100, { steps: 2 }); };
            if (name === "escsum") {
                await hoverOpen(); await sleep(500);
                const b = await page.getByRole("button", { name: "Bold" }).boundingBox();
                await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
                await sleep(300);
                r.afterClick = await where();
                await page.keyboard.press("Escape");
                r.escFold = (await foldAfter("escape", 3000)).ms;
                await sleep(400);
                r.afterFold = await where(); r.ringAfterFold = await ring();
                await page.mouse.move(5, 5, { steps: 3 }); await sleep(500);
                await hoverOpen(); await sleep(1000);
                r.onReopen = await where(); r.inertOnReopen = await inertFocus();
                await leave();
                Object.assign(r, await foldAfter("leave", 12000));
                r.atEnd = await where();
                if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; }
                return r;
            }
            if (name === "esctab") {
                await page.focus("#after"); await page.keyboard.press("Tab");
                await sleep(300);
                r.afterTab = await where2();
                if (r.afterTab !== "dock2:Home") {
                    r.tabScript = true;
                    await page.evaluate(() => document.querySelector("[data-testid=dock2] [aria-label=Home]").focus());
                    await sleep(300);
                    r.afterTab = await where2();
                }
                r.openAfterTab = await d2.evaluate((el) => el.classList.contains("expanded"));
                await sleep(1000);
                await page.keyboard.press("Escape");
                r.escFold = (await foldAfter("escape", 3000, "fold2")).ms;
                await sleep(500);
                const m = await marks();
                const f = [...m].reverse().find((x) => x.kind === "fold2");
                r.reopened = !!(f && m.some((x) => x.kind === "open2" && x.t > f.t));
                r.afterFold = await where2(); r.ringAfterFold = await ring();
                r.openAfterFold = await d2.evaluate((el) => el.classList.contains("expanded"));
            } else if (name === "persseat") {
                const hb = await page.getByRole("button", { name: "Home" }).boundingBox();
                await page.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2, { steps: 3 });
                await page.mouse.down(); await page.mouse.up();
                await sleep(200);
                r.afterClick = await where2();
                r.openAfterClick = await d2.evaluate((el) => el.classList.contains("expanded"));
                await page.mouse.move(1240, 80, { steps: 3 }); await sleep(200);
                await page.keyboard.press("PageDown"); await sleep(200);
                r.afterKey = await where2();
            } else if (name === "tabpers") {
                await page.focus("#after"); await page.keyboard.press("Tab");
                await sleep(300);
                r.afterTab = await where2(); r.ringAfterTab = await ring();
                r.openAfterTab = await d2.evaluate((el) => el.classList.contains("expanded"));
            } else {
                await viaEdge();
                const ob0 = await toOne();
                await page.mouse.down(); await page.mouse.up();
                await sleep(300);
                r.afterClick = await where2();
                if (name === "escpers") {
                    await page.keyboard.press("Escape");
                    r.escFold = (await foldAfter("escape", 3000, "fold2")).ms;
                } else {
                    await leave2(ob0);
                    r.firstFoldMs = (await foldAfter("leave2", 9000, "fold2")).ms;
                }
                await sleep(400);
                r.afterFold = await where2(); r.ringAfterFold = await ring();
                r.openAfterFold = await d2.evaluate((el) => el.classList.contains("expanded"));
                if (name === "keypers") { await page.keyboard.press("PageDown"); await sleep(200); r.afterKey = await where2(); }
            }
            await page.mouse.move(1240, 80, { steps: 3 }); await sleep(300);
            await viaEdge();
            const ob = await toOne();
            await sleep(1000);
            r.onReopen = await where2();
            await leave2(ob);
            Object.assign(r, await foldAfter("leave2", 12000, "fold2"));
            r.atEnd = await where2(); r.ringAtEnd = await ring();
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000, "fold2"); r.outsideMs = o.ms; }
            const m2 = (await marks()).filter((m) => /2$/.test(m.kind) || m.kind === "escape");
            const t0 = m2.length ? m2[0].t : 0;
            r.marks2 = m2.map((m) => `${m.kind}@${Math.round(m.t - t0)}`).join(" ");
        } else if (/^(menu|views|rate|share)esc(in)?$/.test(name)) {
            const [trigger, role, content] = {
                menu: ["Sections", "button", "menu"],
                views: ["Views", "button", "views"],
                rate: ["Rate", "combobox", "rate"],
                share: ["Share", "button", "panel"],
            }[name.replace(/esc(in)?$/, "")];
            const inside = name.endsWith("in");
            await hoverOpen(); await sleep(1000);
            const tb = await page.getByRole(role, { name: trigger }).boundingBox();
            await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2, { steps: 4 });
            await page.mouse.down(); await page.mouse.up();
            await page.getByTestId(content).waitFor({ state: "visible", timeout: 3000 });
            await sleep(300);
            r.inOverlay = await where(); r.ringInOverlay = await ring();
            if (!inside) { await leave(); await sleep(500); }
            await page.keyboard.press("Escape");
            await sleep(200);
            r.overlayAfterEsc = await visible(content);
            r.afterEsc = await where(); r.ringAfterEsc = await ring();
            r.openAfterEsc = await isOpen();
            if (inside) { await sleep(300); await leave(); }
            Object.assign(r, await foldAfter(inside ? "leave" : "escape", 12000));
            r.atEnd = await where(); r.ringAtEnd = await ring();
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; }
        } else if (/^k[12]-/.test(name) || name === "refocus") {
            const two = name.startsWith("k2-");
            const key = name === "refocus" ? "PageDown" : name.slice(3);
            const d2 = page.getByTestId("dock2");
            const where2 = () => page.evaluate(() => window.__where2());
            const isOpen2 = () => d2.evaluate((el) => el.classList.contains("expanded"));
            const waitOpen2 = () => page.waitForFunction(() => document.querySelector("[data-testid=dock2]").classList.contains("expanded"), null, { timeout: 3000 });
            const edge = async () => { const b = await d2.boundingBox(); return b.y + b.height - 3; };
            const open2 = async () => {
                const h = await page.getByRole("button", { name: "Home" }).boundingBox();
                const x = h.x + h.width / 2, y = await edge();
                await page.mouse.move(x, y + 60, { steps: 2 });
                await page.mouse.move(x, y, { steps: 3 });
                await waitOpen2();
                await sleep(300);
                const b = await page.getByRole("button", { name: "One" }).boundingBox();
                await page.mouse.move(b.x + b.width / 2, await edge(), { steps: 4 });
                await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 2 });
                return b;
            };
            const leave2 = async (ob) => { const b = await d2.boundingBox(); await page.mouse.move(ob.x + ob.width / 2, b.y + b.height + 100, { steps: 2 }); };
            const [lv, fd] = two ? ["leave2", "fold2"] : ["leave", "fold"];
            const W = two ? where2 : where;
            let ob;
            if (two) { ob = await open2(); }
            else {
                await hoverOpen(); await sleep(300);
                ob = await page.getByRole("button", { name: "Bold" }).boundingBox();
                await page.mouse.move(ob.x + ob.width / 2, ob.y + ob.height / 2, { steps: 3 });
            }
            await page.mouse.down(); await page.mouse.up();
            await sleep(150);
            r.afterClick = await W(); r.ringAfterClick = await ring();
            await page.keyboard.press(key);
            await sleep(150);
            r.afterKey = await W(); r.ringAfterKey = await ring();
            if (name === "refocus") {
                await page.evaluate(() => {
                    const el = document.activeElement;
                    window.dispatchEvent(new FocusEvent("blur"));
                    el?.dispatchEvent(new FocusEvent("focusin", { bubbles: true, composed: true }));
                });
                r.afterRefocus = await W();
            }
            if (key === "Escape") {
                Object.assign(r, await foldAfter("escape", 3000, fd));
                await sleep(500);
                const m = await marks();
                const f = [...m].reverse().find((x) => x.kind === fd);
                r.reopened = !!(f && m.some((x) => x.kind === (two ? "open2" : "open") && x.t > f.t));
                r.afterFold = await W(); r.ringAfterFold = await ring();
                r.openAfterFold = two ? await isOpen2() : await isOpen();
                await page.mouse.move(two ? 1240 : 5, two ? 80 : 5, { steps: 3 }); await sleep(300);
                if (two) ob = await open2();
                else { await hoverOpen(); }
                await sleep(1000);
                r.onReopen = await W();
                if (two) await leave2(ob); else await leave();
                const s2 = await foldAfter(lv, 12000, fd);
                r.secondMs = s2.ms;
                if (s2.ms === null) { await outsidePress(); r.outsideMs = (await foldAfter("outside", 3000, fd)).ms; }
            } else {
                if (two) await leave2(ob); else await leave();
                Object.assign(r, await foldAfter(lv, 12000, fd));
                r.atEnd = await W(); r.ringAtEnd = await ring();
                if (r.ms === null) { await outsidePress(); r.outsideMs = (await foldAfter("outside", 3000, fd)).ms; }
            }
        } else if (name === "menuarrowesc" || name === "menutype") {
            const arrow = name === "menuarrowesc";
            const [trigger, content, key, close] = arrow ? ["Sections", "menu", "ArrowDown", "Escape"] : ["Views", "views", "l", "Enter"];
            await hoverOpen(); await sleep(1000);
            const tb = await page.getByRole("button", { name: trigger }).boundingBox();
            await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2, { steps: 4 });
            await page.mouse.down(); await page.mouse.up();
            await page.getByTestId(content).waitFor({ state: "visible", timeout: 3000 });
            await sleep(300);
            r.inOverlay = await where();
            await page.keyboard.press(key);
            await sleep(150);
            r.afterKey = await where();
            await page.keyboard.press(close);
            await sleep(200);
            r.overlayAfter = await visible(content);
            r.picked = (await marks()).some((m) => m.kind === "pick");
            r.afterClose = await where(); r.ringAfterClose = await ring();
            r.openAfterClose = await isOpen();
            await sleep(300); await leave();
            Object.assign(r, await foldAfter("leave", 12000));
            r.atEnd = await where();
            if (r.ms === null) { await outsidePress(); const o = await foldAfter("outside", 3000); r.outsideMs = o.ms; }
        } else throw new Error(`no cell ${name}`);
        return r;
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = [];
try {
    for (const scheme of schemes) for (const motion of motions) for (const spec of trees) for (const name of cells) {
        const [tree, only] = spec.split("#");
        if (only && !only.split("+").includes(name)) continue;
        let r;
        try { r = await cell(browser, tree, name, scheme, motion); } catch (e) { r = { tree: basename(tree), cell: name, scheme, motion, error: String(e).slice(0, 300) }; }
        results.push(r);
        console.log(JSON.stringify(r));
        writeFileSync(out, JSON.stringify({ engine, version: browser.version(), results }, null, 1));
    }
} finally {
    await browser.close();
}
