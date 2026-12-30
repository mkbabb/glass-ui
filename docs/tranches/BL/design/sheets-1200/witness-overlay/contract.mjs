// The overlay contract, cell by cell. node contract.mjs [chromium|webkit] [--build=<name>] [--only=<text>]
import { open, wait } from "./lib.mjs";
const { cell, done } = await open();
const PAINT = [["light 1440", {}], ["dark 1440", { dark: true }], ["light 390", { w: 390, h: 844 }], ["dark 390", { w: 390, h: 844, dark: true }]];
const DO = [PAINT[0], PAINT[2]];
const set = async (f, ...ks) => { for (const k of ks) { await f.evaluate((k) => w.set(k, true), k); await wait(f.page?.() ?? f, 700); } };
const read = (f, fn, a) => f.evaluate(fn, a);
const show = async (page, ...ks) => { for (const k of ks) { await page.evaluate((k) => w.set(k, true), k); await wait(page, 650); } };
const esc = async (page) => { await page.keyboard.press("Escape"); await wait(page, 450); };
const pressAt = (page, w, x, y) => (w === 390 ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
const mid = async (f, p) => { const b = await f.evaluate((p) => w.box(p), p); return [(b.l + b.r) / 2, (b.t + b.b) / 2]; };

// Z: a surface opened from inside another stands above it, whatever holds it.
for (const [at, c] of PAINT) {
    for (const p of ["sel", "pop", "menu", "tip"]) {
        await cell(`z · ${p} in a Dialog · ${at}`, { scene: "dialog", opts: { inner: p }, ...c }, async (page) => { await show(page, "dlg", p); const hit = await read(page, (p) => w.hit(p), p); return { pass: hit === p, hit, z: await read(page, (p) => w.z(p), p) }; });
        await cell(`z · ${p} in a Sheet the page keeps live · ${at}`, { scene: "sheet", opts: { inner: p, modal: false }, ...c }, async (page) => { await show(page, "sheet", p); const hit = await read(page, (p) => w.hit(p), p); return { pass: hit === p, hit, z: await read(page, (p) => w.z(p), p) }; });
    }
}
await cell("z · a site's own z class on the content wins", { scene: "dialog", opts: { cls: "mine" }, site: ".mine{z-index:40}" }, async (page) => { await show(page, "dlg"); const z = await read(page, () => w.css("dlg", "z-index")); return { pass: z === "40", z }; });

// THE HOST. Inside a native modal dialog, and inside an enlarged ExpandableContainer.
for (const [at, c] of DO) {
    for (const [scene, k, p] of [["parts", "sel", "sel"], ["parts", "pop", "pop"], ["parts", "menu", "menu"], ["parts", "tip", "tip"], ["dialog", "dlg", "dlg"], ["sheet", "sheet", "sheet"]])
        await cell(`host · ${p} in a native modal dialog · ${at}`, { scene, opts: { native: true }, ...c }, async (page) => { await show(page, k); const r = await read(page, (p) => ({ inHost: w.inside("native", p), hit: w.hit(p) }), p); return { pass: r.inHost && r.hit === p, ...r }; });
    for (const p of ["sel", "pop", "menu", "tip"])
        await cell(`host · ${p} in an ExpandableContainer · ${at}`, { scene: "ec", opts: { inner: p }, ...c }, async (page) => { await show(page, "ec", p); const r = await read(page, (p) => ({ inHost: w.inside("ec", p), hit: w.hit(p) }), p); return { pass: r.inHost && r.hit === p, ...r }; });
    await cell(`host · an ExpandableContainer enlarged in a Dialog · ${at}`, { scene: "ecdialog", ...c }, async (page) => { await show(page, "dlg", "ec"); const hit = await read(page, () => w.hit("ec")); await show(page); await page.evaluate(() => w.set("ec", false)); await wait(page, 900); return { pass: hit === "ec" && (await read(page, () => w.inside("dlg", "ec"))), hit }; });
}
await cell("host · a dragged row in a Dialog is drawn over it", { scene: "sortable" }, async (page) => {
    await show(page, "dlg"); const [x, y] = await page.evaluate(() => { const e = document.querySelector(".sortable-handle"); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }); await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 2, y + 12, { steps: 4 }); await page.mouse.move(x + 6, y + 30, { steps: 6 }); await wait(page, 200);
    const r = await read(page, () => { const g = document.querySelector(".sortable-ghost"); if (!g) return { ghost: false }; g.style.pointerEvents = "auto"; g.querySelectorAll("*").forEach((e) => (e.style.pointerEvents = "auto")); const b = g.getBoundingClientRect(); const at = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2); return { ghost: true, over: g.contains(at) }; });
    await page.mouse.up(); return { pass: !!r.over, ...r };
});

// THE TOP LAYER: above a site's bar at any z, inside two shadow roots in a box that scales and clips.
for (const [at, c] of PAINT)
    for (const p of ["dlg", "sheet"]) for (const shadow of [false, true])
        await cell(`top · ${p}${shadow ? " in two shadow roots" : ""} over a site's bar · ${at}`, { scene: p === "dlg" ? "dialog" : "sheet", opts: { bar: true, shadow, side: "bottom", inner: "sel" }, ...c }, async (page) => {
            await show(page, p); const vw = await read(page, () => ({ width: innerWidth, height: innerHeight }));
            const r = await read(page, ([p, W, H]) => { const scrim = (w.q(p).getRootNode()).querySelector('[data-slot="modal-scrim"]').getBoundingClientRect(); return { hit: w.hit(p), bar: w.hit([W / 2, 10]), scrim: [scrim.left, scrim.top, scrim.width, scrim.height].map(Math.round), focus: w.named(), box: w.box(p) }; }, [p, vw.width, vw.height]);
            await show(page, "sel"); const sel = await read(page, () => w.hit("sel")); await esc(page); const kept = await read(page, (p) => w.state()[p], p); await esc(page); await wait(page, 500);
            const back = await read(page, (p) => ({ focus: w.named(), open: w.state()[p] }), p);
            const whole = r.scrim[0] === 0 && r.scrim[1] === 0 && r.scrim[2] === vw.width && r.scrim[3] === vw.height;
            return { pass: r.hit === p && r.bar !== "bar" && whole && [p, `${p}in`].includes(r.focus.replace("dialog-close", p)) && sel === "sel" && kept && !back.open, ...r, sel, kept, back };
        });
await cell("top · a toast stands over a Dialog that opened after it", { scene: "toast" }, async (page) => {
    await page.evaluate(() => w.toast({ title: "Saved", duration: 1e9 })); await wait(page, 500); await show(page, "dlg");
    const r = await read(page, () => { const t = document.querySelector('[data-slot="toast"]'); const b = t.getBoundingClientRect(); const at = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2); return { over: t.contains(at), hidden: !!t.closest('[aria-hidden="true"], [inert]') }; });
    await page.locator('[data-slot="toast"] button').first().click(); await wait(page, 700); const gone = (await page.locator('[data-slot="toast"]').count()) === 0; return { pass: r.over && !r.hidden && gone && (await read(page, () => w.state().dlg)), ...r, gone };
});
await cell("top · a toast raised while a Dialog is open stands over it", { scene: "toast" }, async (page) => { await show(page, "dlg"); await page.evaluate(() => w.toast({ title: "Saved", duration: 1e9 })); await wait(page, 500); const over = await read(page, () => { const t = document.querySelector('[data-slot="toast"]'); const b = t.getBoundingClientRect(); return t.contains(document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2)); }); return { pass: over, over }; });
await cell("top · a Dialog opens over a Sheet the page keeps live", { scene: "sheetdialog" }, async (page) => { await show(page, "sheet", "dlg"); const r = await read(page, () => { const b = w.box("sheet"); return { dlg: w.hit("dlg"), sheet: w.hit([(b.l + b.r) / 2, (b.t + b.b) / 2]) }; }); return { pass: r.dlg === "dlg" && r.sheet === "modal-scrim", ...r }; });
await cell("top · a Sheet that isn't modal, opened by a Dialog's button, stands over it", { scene: "dialogsheet" }, async (page) => { await show(page, "dlg"); await page.click('[data-p="opens"]'); await wait(page, 800); const r = await read(page, () => ({ hit: w.hit("sheet"), state: w.state().sheet })); return { pass: r.hit === "sheet" && r.state, ...r }; });
await cell("top · the second Dialog stands over the first, wherever it was declared", { scene: "two" }, async (page) => { await show(page, "dlg"); await page.click('[data-p="open2"]'); await wait(page, 800); const hit = await read(page, () => w.hit("dlg2")); await esc(page); await wait(page, 300); const st = await read(page, () => w.state()); return { pass: hit === "dlg2" && st.dlg && !st.dlg2, hit, dlg: st.dlg, dlg2: st.dlg2 }; });
await cell("top · one Dialog closes as the next opens", { scene: "two" }, async (page) => { await show(page, "dlg"); await page.click('[data-p="swap"]'); await wait(page, 1000); const r = await read(page, () => ({ hit: w.hit("dlg2"), first: !!w.q("dlg") })); return { pass: r.hit === "dlg2" && !r.first, ...r }; });

// FOCUS AND INERTNESS on a page in the light DOM: each reading as 11.4.0 gives it.
for (const [p, scene] of [["dlg", "dialog"], ["sheet", "sheet"]])
    await cell(`focus · ${p} takes the focus, hides the page, goes round on Tab and gives it back`, { scene }, async (page) => {
        await page.click(`[data-p="${p}t"]`); await wait(page, 700);
        const open = await read(page, () => ({ focus: w.named(), hidden: w.hidden(), body: getComputedStyle(document.body).pointerEvents, root: document.documentElement.style.overflow }));
        const trail = []; for (let i = 0; i < 4; i++) { await page.keyboard.press("Tab"); trail.push(await read(page, () => w.named())); }
        await esc(page); await wait(page, 500); const shut = await read(page, () => ({ focus: w.named(), hidden: w.hidden(), body: document.body.style.pointerEvents, root: document.documentElement.style.overflow }));
        const pass = open.hidden.includes("app") && open.hidden.includes("beside") && open.body === "none" && open.root === "hidden" && !trail.includes("besidebtn") && !trail.includes(`${p}t`) && shut.focus === `${p}t` && shut.hidden.length === 0 && shut.body === "" && shut.root === "";
        return { pass, open, trail, shut };
    });

// AN AUTOFOCUS FIELD: raising the box leaves the focus where it is, so it goes back to what opened it.
for (const [p, scene] of [["dlg", "dialog"], ["sheet", "sheet"]]) for (const shadow of [false, true])
    await cell(`focus · ${p} with an autofocus field gives the focus back${shadow ? " in two shadow roots" : ""}`, { scene, opts: { auto: true, shadow } }, async (page) => {
        await page.evaluate((p) => w.q(`${p}t`).focus(), p); await page.keyboard.press("Enter"); await wait(page, 800);
        const inside = await read(page, () => ({ focus: w.named(), marked: w.q("field").hasAttribute("autofocus") })); await esc(page); await wait(page, 500); const back = await read(page, () => w.named());
        return { pass: back === `${p}t` && inside.marked && [p, `${p}in`, "field", `${p}-close`, `${scene}-close`].includes(inside.focus), ...inside, back };
    });
for (const [from, scene, host] of [["a Dialog", "dialog", "dlg"], ["an enlarged figure", "ec", "ec"]])
    await cell(`focus · a live Sheet opened from ${from} gives the focus back to its button on Escape`, { scene, opts: { inner: "live" } }, async (page) => { await show(page, host); await page.click('[data-p="sheett"]'); await wait(page, 900); const inside = await read(page, () => w.named()); await esc(page); await wait(page, 500); const r = await read(page, () => ({ back: w.named(), ...w.state() })); return { pass: !r.sheet && r[host] && r.back === "sheett", inside, back: r.back, sheet: r.sheet }; });
await cell("focus · a toast that holds an autofocus button takes no focus as a Dialog opens", { scene: "toast" }, async (page) => {
    await page.evaluate(() => w.toastWithField()); await wait(page, 400); await page.evaluate(() => w.q("dlgt").focus()); await page.keyboard.press("Enter"); await wait(page, 800);
    const inside = await read(page, () => w.named()); await esc(page); await wait(page, 500); const back = await read(page, () => w.named()); return { pass: inside !== "toastbtn" && inside !== "toast" && back === "dlgt", inside, back };
});

// ESCAPE: the layer takes it, the site's shortcut stays quiet, and a second one is the site's.
for (const [at, c] of DO)
    for (const [k, scene, extra] of [["sel", "parts"], ["pop", "parts"], ["menu", "parts"], ["tip", "parts"], ["dlg", "dialog"], ["dlg", "dialog", { modal: false }], ["sheet", "sheet"], ["sheet", "sheet", { modal: false }], ["sheet", "sheet", { side: "bottom", detents: [0.4, 0.9] }], ["ec", "ec"], ["cmd", "command"]])
        await cell(`escape · ${k}${extra ? ` ${JSON.stringify(extra)}` : ""} · ${at}`, { scene, opts: extra, ...c }, async (page) => {
            await show(page, k); await esc(page); const one = await read(page, (k) => ({ ...w.counts(), open: w.state()[k] }), k); await wait(page, 500); await esc(page); const two = await read(page, () => w.counts());
            return { pass: !one.open && one.esc === 0 && one.raw.every(Boolean) && two.esc === 1, one, two: two.esc };
        });
for (const [host, scene] of [["dlg", "dialog"], ["sheet", "sheet"], ["ec", "ec"]])
    for (const p of ["sel", "pop", "menu", "tip"])
        await cell(`escape · ${p} in ${host} closes alone`, { scene, opts: { inner: p } }, async (page) => { await show(page, host, p); await esc(page); const a = await read(page, () => ({ ...w.state(), esc: w.counts().esc })); await wait(page, 400); await esc(page); const b = await read(page, () => ({ ...w.state(), esc: w.counts().esc })); return { pass: !a[p] && a[host] && a.esc === 0 && !b[host] && b.esc === 0, a: [a[p], a[host], a.esc], b: [b[host], b.esc] }; });
await cell("escape · a locked Dialog keeps the key and stays", { scene: "dialog", opts: { dismiss: "locked" } }, async (page) => { await show(page, "dlg"); await esc(page); await page.mouse.click(5, 5); await wait(page, 300); const r = await read(page, () => ({ open: w.state().dlg, ...w.counts() })); return { pass: r.open && r.esc === 0 && r.raw.every(Boolean), ...r }; });
await cell("keys · a site's own shortcut rests under a modal and wakes after it", { scene: "dialog" }, async (page) => { await page.keyboard.press("k"); await show(page, "dlg"); await page.keyboard.press("k"); const a = await read(page, () => w.counts().key); await esc(page); await wait(page, 400); await page.keyboard.press("k"); const b = await read(page, () => w.counts().key); return { pass: a === 1 && b === 2, a, b }; });

// WHO HEARS ESCAPE FIRST: the element, then every document listener, then the overlay, then the window.
for (const when of ["before", "after"])
    await cell(`escape · a panel that answers on document, added ${when} the open, closes first`, { scene: "dialog" }, async (page) => {
        const panel = () => page.evaluate(() => { window.panel = true; window.told = []; document.addEventListener("keydown", (e) => { if (e.key !== "Escape") return; window.told.push(e.defaultPrevented); if (window.panel && !e.defaultPrevented) { e.preventDefault(); window.panel = false; } }); });
        if (when === "before") await panel(); await show(page, "dlg"); if (when === "after") await panel();
        await esc(page); const a = await read(page, () => ({ panel: window.panel, open: w.state().dlg })); await esc(page); const b = await read(page, () => ({ open: w.state().dlg, told: window.told, raw: w.counts().raw })); return { pass: !a.panel && a.open && !b.open && !b.told.some(Boolean) && b.raw.every(Boolean), a, b };
    });
for (const at of ["beside", "inside"])
    await cell(`escape · a live Sheet that keeps itself open, the key pressed ${at} it`, { scene: "sheet", opts: { modal: false, keep: true } }, async (page) => {
        await show(page, "sheet"); await page.focus(`[data-p="${at === "beside" ? "besidebtn" : "sheetin"}"]`); await esc(page); const r = await read(page, () => ({ ...w.counts(), open: w.state().sheet }));
        return { pass: r.open && r.asked === 1 && r.esc === (at === "beside" ? 1 : 0) && r.raw[0] === (at === "inside"), ...r };
    });

// THE WHOLE PAGE, OR A BOX OF IT, SHOWN FULL SCREEN; A NATIVE POPOVER.
const fill = async (page, sel) => { await page.evaluate((sel) => addEventListener("click", () => (sel ? document.querySelector(sel) : document.documentElement).requestFullscreen(), { once: true, capture: true }), sel); await page.mouse.click(700, 880); await wait(page, 700); };
for (const [scene, k] of [["parts", "sel"], ["parts", "pop"], ["parts", "menu"], ["parts", "tip"], ["dialog", "dlg"], ["sheet", "sheet"]])
    await cell(`host · ${k} with the whole page full screen stays in body`, { scene }, async (page) => { await fill(page); await show(page, k); const r = await read(page, (k) => ({ full: document.fullscreenElement?.tagName, body: document.body.contains(w.q(k)), hit: w.hit(k) }), k); return { pass: r.full === "HTML" && r.body && r.hit === k, ...r }; });
await cell("host · with the whole page full screen a press on it closes a live Sheet", { scene: "sheet", opts: { modal: false } }, async (page) => { await fill(page); await show(page, "sheet"); await page.mouse.click(20, 700); await wait(page, 500); const open = await read(page, () => w.state().sheet); return { pass: !open, open }; });
for (const box of ["full screen", "a native popover"])
    for (const [scene, k, opts] of [["parts", "sel"], ["parts", "pop"], ["parts", "menu"], ["parts", "tip"], ["dialog", "dlg", {}], ["sheet", "sheet", {}], ["dialog", "dlg", { modal: false }], ["sheet", "sheet", { modal: false }]])
        await cell(`host · ${k}${opts?.modal === false ? " that isn't modal" : ""} from a box ${box === "full screen" ? "shown full screen" : "that is a native popover"} is seen`, { scene, opts }, async (page) => {
            if (box === "full screen") await fill(page, '[data-p="app"]'); else await page.evaluate(() => { const a = w.q("app"); a.setAttribute("popover", "manual"); a.style.cssText = "inset:0;width:auto;height:auto;margin:0"; a.showPopover(); });
            if (k === "tip") await show(page, k); else { await page.click(`[data-p="${k}t"]`); await wait(page, 800); }
            const r = await read(page, (k) => ({ hit: w.hit(k), open: w.state()[k], inside: w.inside("app", k) }), k); return { pass: r.hit === k && r.open && r.inside === (scene === "parts" || box === "full screen"), ...r };
        });

// A SMALL NATIVE BOX THAT IS FROSTED, MOVED OR CONTAINED: what opens in it is seen whole, by its trigger.
const BOXES = [["plain", ""], ["frosted", "backdrop-filter:blur(8px)"], ["moved", "transform:translate(12px,20px)"], ["contained", "contain:paint"]];
for (const [at, c] of DO) for (const as of ["manual", "auto", "dialog"]) for (const [how, boxStyle] of BOXES) {
    if (as === "auto" && how !== "frosted") continue;
    for (const p of ["sel", "pop", "menu", "tip"])
        await cell(`box · ${p} in a ${how} native ${as === "dialog" ? "dialog" : `popover (${as})`} · ${at}`, { scene: "parts", opts: { box: as, boxStyle, pad: "0px" }, ...c }, async (page) => {
            await show(page, p); const r = await read(page, (p) => { const a = w.box(`${p}t`), b = w.box(p); return { hit: w.hit(p), inside: w.inside("box", p), gap: Math.max(b.t - a.b, a.t - b.b), layers: w.layers() }; }, p);
            await esc(page); await wait(page, 700); const after = await read(page, (p) => ({ open: w.state()[p], layers: w.layers(), up: w.q("box").matches(":popover-open, :modal") }), p);
            return { pass: r.hit === p && r.inside && Math.abs(r.gap - (p === "tip" ? 8 : 4)) < 1 && !after.open && after.layers === 0 && after.up, ...r, after };
        });
}
for (const [scene, k] of [["dialog", "dlg"], ["sheet", "sheet"], ["ec", "ec"]]) for (const as of ["manual", "dialog"])
    await cell(`box · ${k} from a frosted native ${as === "dialog" ? "dialog" : "popover"} is whole`, { scene, opts: { box: as, boxStyle: "backdrop-filter:blur(8px)" } }, async (page) => {
        await show(page, k); const r = await read(page, (k) => ({ hit: w.hit(k), b: w.box(k) }), k); await esc(page); await wait(page, 900); const after = await read(page, (k) => ({ open: w.state()[k], layers: w.layers(), home: w.inside("box", k) }), k);
        return { pass: r.hit === k && (k !== "ec" || (r.b.w === 1440 && r.b.h === 900 && after.home)) && !after.open && after.layers === 0, ...r, after };
    });
for (const p of ["sel", "menu"])
    await cell(`box · ${p} in a frosted popover in two shadow roots`, { scene: "parts", opts: { box: "manual", boxStyle: "backdrop-filter:blur(8px)", shadow: true, pad: "0px" } }, async (page) => { await show(page, p); const r = await read(page, (p) => { const a = w.box(`${p}t`), b = w.box(p); return { hit: w.hit(p), gap: Math.max(b.t - a.b, a.t - b.b), styled: w.css(p, "border-top-left-radius") }; }, p); return { pass: r.hit === p && Math.abs(r.gap - 4) < 1 && r.styled !== "0px", ...r }; });
await cell("box · a submenu and its menu in a frosted popover", { scene: "parts", opts: { box: "manual", boxStyle: "backdrop-filter:blur(8px)", sub: true, pad: "0px" } }, async (page) => { await show(page, "menu"); const r = await read(page, () => ({ menu: w.hit("menu"), sub: w.hit("sub"), layers: w.layers(), gap: w.box("sub").l - w.box("subt").r })); return { pass: r.menu === "menu" && r.sub === "sub" && r.layers === 1 && Math.abs(r.gap - 4) < 0.6, ...r }; });
await cell("box · a menu reopened as it leaves keeps its layer and is seen", { scene: "parts", opts: { box: "manual", boxStyle: "backdrop-filter:blur(8px)", pad: "0px" } }, async (page) => { await show(page, "menu"); await page.evaluate(() => { w.set("menu", false); setTimeout(() => w.set("menu", true), 40); }); await wait(page, 900); const r = await read(page, () => ({ hit: w.hit("menu"), layers: w.layers(), open: w.state().menu })); return { pass: r.hit === "menu" && r.layers === 1 && r.open, ...r }; });
for (const [at, c] of DO)
    await cell(`box · a press on the page beside the box closes its menu, and the menu's trigger opens it again · ${at}`, { scene: "parts", opts: { box: "manual", boxStyle: "backdrop-filter:blur(8px)", pad: "0px" }, ...c }, async (page) => { const W = c.w ?? 1440; await show(page, "menu"); await pressAt(page, W, W - 20, 700); await wait(page, 700); const shut = await read(page, () => ({ open: w.state().menu, layers: w.layers() })); await pressAt(page, W, ...(await mid(page, "menut"))); await wait(page, 700); const again = await read(page, () => ({ open: w.state().menu, hit: w.hit("menu") })); return { pass: !shut.open && shut.layers === 0 && again.open && again.hit === "menu", shut, again }; });

// A LAYER OF THE SITE'S OWN OVER A MODAL, by the recipe in MIGRATION.
const RESET = ":where([popover].layer){inset:auto;width:auto;height:auto;margin:0;padding:0;border:0;overflow:visible;background:none;color:inherit}";
const GHOSTS = ".layer{position:fixed;inset:0;z-index:calc(var(--z-modal,140) + 1);pointer-events:none;overflow:hidden}.ghost{position:absolute;left:0;top:0;width:200px;height:100px;background:rgb(255,0,0);transform:translate(620px,400px)}";
const PANEL = ".layer{position:fixed;bottom:8px;left:8px;z-index:9999;width:280px;max-height:35dvh;display:flex;flex-direction:column;background:rgba(0,0,0,.92);color:rgb(224,224,224);border:1px solid rgba(255,255,255,.15);pointer-events:none}.ghost{pointer-events:auto;height:30px}";
for (const [at, c] of DO) for (const [what, css] of [["a full layer of ghosts", GHOSTS], ["a corner panel", PANEL]])
    await cell(`site layer · ${what} is where it was, and over a Dialog · ${at}`, { scene: "dialog", site: RESET + css, ...c }, async (page) => {
        const r = await page.evaluate(async () => {
            const l = document.createElement("div"); l.className = "layer"; l.innerHTML = '<div class="ghost">x</div>'; document.body.append(l);
            const look = () => { const b = l.getBoundingClientRect(), g = l.firstChild.getBoundingClientRect(), c = getComputedStyle(l); return JSON.stringify([b.left, b.top, b.width, b.height, g.left, g.top, g.width, g.height, c.backgroundColor, c.color, c.borderTopWidth, c.padding, c.overflow]); };
            const was = look(); l.popover = "manual"; l.showPopover(); return { same: look() === was, was, now: look() };
        });
        await show(page, "dlg"); const under = await read(page, () => { const g = document.querySelector(".ghost"); const l = g.parentElement; l.hidePopover(); l.showPopover(); g.style.pointerEvents = "auto"; const b = g.getBoundingClientRect(); return { over: document.elementFromPoint(Math.min(innerWidth - 2, b.left + 10), b.top + 10) === g, x: b.left }; });
        return { pass: r.same && (c.w === 390 && what.startsWith("a full") ? true : under.over), ...r, under };
    });

// OUTSIDE.
for (const [at, c] of DO) {
    const W = c.w ?? 1440;
    await cell(`outside · a press on the dock beside an open Select closes it; a tap presses nothing · ${at}`, { scene: "dock", ...c }, async (page) => { await show(page, "sel"); await pressAt(page, W, ...(await mid(page, "dc"))); await wait(page, 400); const r = await read(page, () => ({ clicks: w.counts().clicks, open: w.state().sel })); return { pass: r.clicks === (W === 390 ? 0 : 1) && !r.open, ...r }; });
    await cell(`outside · a press on the dock acts and a live Sheet stays · ${at}`, { scene: "dock", opts: { of: "sheet" }, ...c }, async (page) => { await show(page, "sheet"); await page.evaluate(() => { w.q("sheet").style.maxWidth = "40vw"; }); await pressAt(page, W, ...(await mid(page, "dc"))); await wait(page, 500); const r = await read(page, () => ({ clicks: w.counts().clicks, open: w.state().sheet })); return { pass: r.clicks === 1 && r.open, ...r }; });
    await cell(`outside · a press on the page closes a live Sheet · ${at}`, { scene: "sheet", opts: { modal: false }, ...c }, async (page) => { await show(page, "sheet"); await pressAt(page, W, 20, 700); await wait(page, 500); const open = await read(page, () => w.state().sheet); return { pass: !open, open }; });
    await cell(`outside · a press on the scrim closes a Dialog once · ${at}`, { scene: "dialog", ...c }, async (page) => { await show(page, "dlg"); await pressAt(page, W, 10, 200); await wait(page, 600); const open = await read(page, () => w.state().dlg); return { pass: !open, open }; });
    await cell(`outside · a site's native popover over a Dialog is live, and the Dialog stays · ${at}`, { scene: "dialog", ...c }, async (page) => { await show(page, "dlg"); await page.evaluate(() => w.q("npop").showPopover()); await wait(page, 100); await pressAt(page, W, ...(await mid(page, "npopb"))); await wait(page, 500); const r = await read(page, () => ({ clicks: w.counts().clicks, open: w.state().dlg })); return { pass: r.clicks === 1 && r.open, ...r }; });
}
// A LIVE SHEET, AND THE BOX IT WAS OPENED FROM: a press there is beside it. One raised after it is over it.
for (const [from, scene, opts, host, spot] of [["a Dialog", "dialog", { inner: "live" }, "dlg", "dlghead"], ["an enlarged figure", "ec", { inner: "live" }, "ec", "fig"], ["a native popover", "sheet", { modal: false, box: "manual" }, null, "box"], ["a native dialog", "sheet", { modal: false, box: "dialog" }, null, "box"]])
    await cell(`outside · a live Sheet opened from ${from} closes on a press in it`, { scene, opts }, async (page) => {
        if (host) await show(page, host); await page.click('[data-p="sheett"]'); await wait(page, 900); const open = await read(page, () => w.state().sheet);
        const [x, y] = await read(page, (s) => { const b = w.box(s); return [b.l + 8, b.b - 2]; }, spot); const hit = await read(page, ([x, y]) => w.hit([x, y]), [x, y]); await page.mouse.click(x, y); await wait(page, 700);
        const r = await read(page, () => w.state()); return { pass: open && !r.sheet && (!host || r[host]), open, hit, sheet: r.sheet, host: host && r[host] };
    });
await cell("outside · a live Sheet a Dialog's button opened by state closes on a press in the Dialog", { scene: "dialogsheet", opts: { after: true } }, async (page) => { await show(page, "dlg"); await page.click('[data-p="opens"]'); await wait(page, 900); const open = await read(page, () => w.state().sheet); const b = await read(page, () => w.box("dlg")); await page.mouse.click(b.l + 12, b.b - 8); await wait(page, 700); const r = await read(page, () => w.state()); return { pass: open && !r.sheet && r.dlg, open, sheet: r.sheet, dlg: r.dlg }; });
await cell("outside · a live Sheet stays when the press is in a native popover raised after it", { scene: "sheet", opts: { modal: false } }, async (page) => { await show(page, "sheet"); await page.evaluate(() => w.q("npop").showPopover()); await page.mouse.click(...(await mid(page, "npopb"))); await wait(page, 500); const r = await read(page, () => ({ clicks: w.counts().clicks, open: w.state().sheet })); return { pass: r.clicks === 1 && r.open, ...r }; });
await cell("outside · a Dialog stays when the press is in a native popover the page raised again over it", { scene: "dialog" }, async (page) => { await page.evaluate(() => w.q("npop").showPopover()); await show(page, "dlg"); await page.evaluate(() => { w.q("npop").hidePopover(); w.q("npop").showPopover(); }); await page.mouse.click(...(await mid(page, "npopb"))); await wait(page, 500); const r = await read(page, () => ({ clicks: w.counts().clicks, open: w.state().dlg })); return { pass: r.clicks === 1 && r.open, ...r }; });
await cell("outside · a menu beside its Dialog: the press closes the menu and nothing under it", { scene: "dialog", opts: { inner: "menu" }, w: 390, h: 844 }, async (page) => { await show(page, "dlg", "menu"); await pressAt(page, 390, ...(await mid(page, "dlghead"))); await wait(page, 500); const r = await read(page, () => w.state()); return { pass: !r.menu && r.dlg, menu: r.menu, dlg: r.dlg }; });
for (const k of ["pop", "menu", "sel"])
    await cell(`outside · a framed page's ${k} closes on a press in the page round it`, { scene: "parts", frame: true, w: 1000, h: 700 }, async (f, page) => { await f.evaluate((k) => w.set(k, true), k); await wait(page, 700); await f.evaluate((k) => w.q(k)?.focus?.(), k); const [x, y] = await mid(f, k); await page.mouse.move(8 + x, 70 + y); const before = await f.evaluate((k) => w.state()[k], k); await page.click("#outside"); await wait(page, 500); const after = await f.evaluate((k) => w.state()[k], k); return { pass: before && !after, before, after }; });

for (const hold of [false, true]) {
    await cell(`outside · a press in a frame ${hold ? "asks a Popover the site holds, which stays" : "closes a Popover"}`, { scene: "parts", opts: { embed: true, hold } }, async (page) => { await show(page, "pop"); await page.mouse.click(60, 840); await wait(page, 500); const r = await read(page, () => ({ open: w.state().pop, asked: w.counts().asked })); return { pass: r.open === hold && r.asked === (hold ? 1 : 0), ...r }; });
    await cell(`outside · a framed page's Popover ${hold ? "the site holds stays" : "closes"} on a press round it`, { scene: "parts", opts: { hold }, frame: true, w: 1000, h: 700 }, async (f, page) => { await f.evaluate(() => w.set("pop", true)); await wait(page, 700); const [x, y] = await mid(f, "popin"); await page.mouse.click(8 + x, 70 + y); await page.click("#outside"); await wait(page, 500); const r = await f.evaluate(() => ({ open: w.state().pop, asked: w.counts().asked })); return { pass: r.open === hold && r.asked === (hold ? 1 : 0), ...r }; });
}

// CEILINGS AND THE EDGE.
for (const [at, c] of [["844×390", { w: 844, h: 390 }], ["390×844", { w: 390, h: 844 }], ["1440×900", {}]]) {
    const [W, H] = [c.w ?? 1440, c.h ?? 900];
    for (const p of ["sel", "pop", "menu", "tip"])
        await cell(`ceiling · a tall ${p} · ${at}`, { scene: "parts", opts: { tall: true, pad: "8px" }, ...c }, async (page) => { await show(page, p); const r = await read(page, (p) => ({ b: w.box(p), scrolls: w.scrolls(p) }), p); return { pass: r.b.t >= 0 && r.b.b <= H + 0.5 && r.b.l >= 0 && r.b.r <= W + 0.5 && r.scrolls.length === 1, ...r }; });
    await cell(`ceiling · a tall Dialog scrolls its body · ${at}`, { scene: "dialog", opts: { tall: true }, ...c }, async (page) => { await show(page, "dlg"); const r = await read(page, () => ({ b: w.box("dlg"), scrolls: w.scrolls("dlg"), head: w.box("dlghead") })); await page.evaluate(() => w.q("dlgin").scrollIntoView({ block: "end" })); await wait(page, 150); const foot = await read(page, () => ({ b: w.box("dlgin"), hit: w.hit("dlgin") })); return { pass: r.b.t >= 8 && r.b.b <= H - 8 && r.scrolls.length === 1 && r.head.t >= r.b.t && foot.b.b <= r.b.b && foot.hit === "dlgin", ...r, foot }; });
    await cell(`ceiling · a tall palette · ${at}`, { scene: "command", opts: { tall: true }, ...c }, async (page) => { await show(page, "cmd"); const r = await read(page, () => { const e = document.querySelector('[data-slot="dialog-content"]'); const b = e.getBoundingClientRect(); return { t: b.top, b: b.bottom, scrolls: [e, ...e.querySelectorAll("*")].filter((x) => x.scrollHeight > x.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(x).overflowY)).length }; }); return { pass: r.t >= 0 && r.b <= H && r.scrolls === 1, ...r }; });
}
await cell("ceiling · a short Dialog has no scroll of its own", { scene: "dialog" }, async (page) => { await show(page, "dlg"); const r = await read(page, () => { const e = w.q("dlg"); return { sh: e.scrollHeight, ch: e.clientHeight, sw: e.scrollWidth, cw: e.clientWidth }; }); return { pass: r.sh <= r.ch && r.sw <= r.cw, ...r }; });
for (const p of ["sel", "pop", "menu", "tip"]) for (const align of ["start", "end"])
    await cell(`edge · ${p} from a trigger at the ${align} · 390`, { scene: "parts", opts: { pad: "0px", align }, w: 390, h: 844 }, async (page) => { await show(page, p); const b = await read(page, (p) => w.box(p), p); return { pass: b.l >= 15.5 && b.r <= 374.5, l: b.l, r: b.r }; });

// THE GAP: one token, one more for the hint; a site's token and a site's prop.
for (const [p, gap] of [["sel", 4], ["pop", 4], ["menu", 4], ["tip", 8]]) {
    const at = (page) => read(page, (p) => { const a = w.box(`${p}t`), b = w.box(p); return Math.round(Math.max(b.t - a.b, a.t - b.b) * 10) / 10; }, p);
    await cell(`gap · ${p} stands ${gap}px off its trigger`, { scene: "parts" }, async (page) => { await show(page, p); const g = await at(page); return { pass: Math.abs(g - gap) < 0.6, g }; });
    await cell(`gap · ${p} takes the site's token`, { scene: "parts", site: ":root{--overlay-side-offset:0.75rem;--overlay-side-offset-hint:1.25rem}" }, async (page) => { await show(page, p); const g = await at(page); return { pass: Math.abs(g - (p === "tip" ? 20 : 12)) < 0.6, g }; });
}
for (const p of ["sel", "pop"]) await cell(`gap · ${p}'s own sideOffset wins`, { scene: "parts", opts: { gap: 20 } }, async (page) => { await show(page, p); const g = await read(page, (p) => { const a = w.box(`${p}t`), b = w.box(p); return Math.max(b.t - a.b, a.t - b.b); }, p); return { pass: Math.abs(g - 20) < 0.6, g }; });
await cell("gap · a submenu stands 4px off its row", { scene: "parts", opts: { sub: true } }, async (page) => { await show(page, "menu"); const r = await read(page, () => ({ a: w.box("subt"), b: w.box("sub") })); const gap = r.b.l - r.a.r; return { pass: Math.abs(gap - 4) < 0.6, gap }; });
await cell("fit · a Popover is as wide as its words", { scene: "parts", opts: { short: true } }, async (page) => { await show(page, "pop"); const r = await read(page, () => { const e = w.q("pop"); const c = getComputedStyle(e); const g = document.createRange(); g.selectNodeContents(e); return { w: e.getBoundingClientRect().width, text: g.getBoundingClientRect().width, pad: parseFloat(c.paddingLeft) + parseFloat(c.paddingRight) }; }); return { pass: r.w <= r.text + r.pad + 4, ...r }; });
await cell("fit · a Popover with a sentence keeps its measure", { scene: "parts" }, async (page) => { await show(page, "pop"); const b = await read(page, () => w.box("pop")); return { pass: Math.abs(b.w - 336) < 1, w: b.w }; });

// ONE CAST, read off each open surface.
for (const [at, c] of PAINT)
    for (const [k, scene] of [["sel", "parts"], ["pop", "parts"], ["menu", "parts"], ["tip", "parts"], ["dlg", "dialog"], ["sheet", "sheet"]])
        await cell(`cast · ${k} · ${at}`, { scene, ...c }, async (page) => { await show(page, k); const r = await read(page, (k) => w.casts(k), k); return { pass: r.outer === 1, ...r }; });

// THE REGISTER'S NAME: a site's own rule on [data-reveal] meets none of glass's surfaces.
for (const [k, scene] of [["sel", "parts"], ["pop", "parts"], ["menu", "parts"], ["tip", "parts"]])
    await cell(`name · a site's [data-reveal] rule passes ${k} by`, { scene, site: "[data-reveal]{opacity:0!important;visibility:hidden!important}" }, async (page) => { await show(page, k); const r = await read(page, (k) => ({ opacity: w.css(k, "opacity"), hit: w.hit(k), bare: document.querySelectorAll("[data-reveal]").length, named: w.q(k).getAttribute("data-glass-reveal"), spring: w.css(k, "--reveal-spring").slice(0, 24) }), k); return { pass: r.opacity === "1" && r.hit === k && r.bare === 0 && !!r.named, ...r }; });
await done("contract");
