// Untracked diagnostic for the two published tests booked for 11.4.1. Prints readings;
// asserts nothing but its own set-up.
import { expect, test, type Page } from "@playwright/test";

type Box = { left: number; right: number; top: number; bottom: number };
const rect = async (page: Page, sel: string): Promise<Box> => {
    const b = (await page.locator(sel).boundingBox())!;
    return { left: b.x, right: b.x + b.width, top: b.y, bottom: b.y + b.height };
};
const mid = (b: Box) => ({ x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 });
const EDIT = '[data-witness="Edit contour"]';

async function openEdge(page: Page): Promise<void> {
    await page.goto(`/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=right&seat=anchored`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator(EDIT).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(4, 700);
    await page.waitForTimeout(300);
    await expect(page.locator(".glass-dock")).toHaveClass(/collapsed/);
}

// ── :545's set-up ────────────────────────────────────────────────────────────
for (const arm of ["as-is", "pan-x"] as const) {
    test.describe(`diag545 · 390 touch · ${arm}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
        test(`diag545 · the swipe's events (${arm})`, async ({ page, browserName }) => {
            test.skip(browserName !== "chromium", "a CDP touch swipe");
            await openEdge(page);
            const dock = page.locator(".glass-dock");
            const s = mid(await rect(page, '[data-witness="summary"]'));
            await page.touchscreen.tap(s.x, s.y);
            await page.waitForTimeout(1300);
            await expect(dock).toHaveClass(/expanded/);
            const state = await page.evaluate((arm) => {
                const d = document.querySelector<HTMLElement>(".glass-dock")!;
                const run = d.querySelector<HTMLElement>(".dock-run.is-active") ?? d.querySelector<HTMLElement>(".dock-run")!;
                const eq = document.querySelector<HTMLElement>('[data-witness="Equation"]')!;
                if (arm === "pan-x") run.style.setProperty("touch-action", "pan-x", "important");
                const w = window as unknown as { __ev: string[] };
                w.__ev = [];
                for (const type of ["pointerdown", "pointerup", "pointercancel", "click", "touchcancel"])
                    document.addEventListener(type, () => w.__ev.push(type), true);
                const doc = document.scrollingElement!;
                return {
                    runFits: d.hasAttribute("data-run-fits"),
                    runAttr: d.getAttribute("data-run"),
                    runTouch: getComputedStyle(run).touchAction,
                    runClient: run.clientWidth,
                    runScroll: run.scrollWidth,
                    eqInRun: run.contains(eq),
                    eqTouch: getComputedStyle(eq).touchAction,
                    docScroll: [doc.scrollHeight, doc.clientHeight, doc.scrollTop],
                    dockClass: d.className,
                };
            }, arm);
            const cdp = await page.context().newCDPSession(page);
            const q = mid(await rect(page, '[data-witness="Equation"]'));
            const at = (dy: number) => [{ x: q.x, y: q.y + dy, id: 1 }];
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: at(0) });
            for (let i = 1; i <= 8; i++) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: at(i * 8) });
                await page.waitForTimeout(16);
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await page.waitForTimeout(400);
            const ev = await page.evaluate(() => (window as unknown as { __ev: string[] }).__ev);
            const docTop = await page.evaluate(() => document.scrollingElement!.scrollTop);
            console.log(`DIAG545 ${arm} ${JSON.stringify({ ...state, events: ev, docTopAfter: docTop })}`);
        });
    });
}

// ── :591's offset ────────────────────────────────────────────────────────────
for (const [width, n] of [
    [390, 20],
    [1440, 60],
] as const) {
    for (const arm of ["as-is", "no-snap"] as const) {
        test(`diag591 · ${width} · ${arm}`, async ({ page, browserName }) => {
            await page.setViewportSize({ width, height: 844 });
            await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}`);
            await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
            await page.locator('[data-witness="seat-0"]').waitFor();
            await page.waitForTimeout(600);
            const run = page.locator(".dock-run");
            if (arm === "no-snap") await run.evaluate((el) => el.style.setProperty("scroll-snap-type", "none", "important"));
            await run.evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
            await page.waitForTimeout(400);
            const geom = () =>
                run.evaluate((el) => {
                    const seats = [...el.children].filter((c) => c.hasAttribute("data-witness")) as HTMLElement[];
                    const port = el.getBoundingClientRect();
                    const cs = getComputedStyle(el);
                    const pl = parseFloat(cs.scrollPaddingLeft) || 0;
                    const pr = parseFloat(cs.scrollPaddingRight) || 0;
                    const centre = port.left + pl + (port.width - pl - pr) / 2;
                    let best = -1;
                    let bestD = Infinity;
                    seats.forEach((s, i) => {
                        const r = s.getBoundingClientRect();
                        const d = Math.abs((r.left + r.right) / 2 - centre);
                        if (d < bestD) [best, bestD] = [i, d];
                    });
                    const w = seats.slice(0, 5).map((s) => +s.getBoundingClientRect().width.toFixed(2));
                    const pitch = +(seats[4].getBoundingClientRect().left - seats[3].getBoundingClientRect().left).toFixed(2);
                    return {
                        offset: el.scrollLeft,
                        max: el.scrollWidth - el.clientWidth,
                        centred: best,
                        off: +bestD.toFixed(2),
                        widths: w,
                        pitch,
                        snap: cs.scrollSnapType,
                        inlineSnap: el.style.getPropertyValue("scroll-snap-type"),
                        current: el.querySelector("[aria-current]")?.getAttribute("data-witness") ?? null,
                    };
                });
            const g0 = await geom();
            await page.evaluate(() => (window as unknown as { __tick: () => void }).__tick());
            await page.waitForTimeout(400);
            const g1 = await geom();
            // Every frame's offset for 600 ms after the grow, with the writes the library makes.
            await run.evaluate((el) => {
                const w = window as unknown as { __trail: string[] };
                w.__trail = [];
                const desc = Object.getOwnPropertyDescriptor(Element.prototype, "scrollLeft")!;
                Object.defineProperty(el, "scrollLeft", {
                    configurable: true,
                    get() { return desc.get!.call(this); },
                    set(v: number) { w.__trail.push(`write ${v.toFixed(2)} from ${desc.get!.call(this)}`); desc.set!.call(this, v); },
                });
                const st = el.scrollTo.bind(el);
                el.scrollTo = ((...a: unknown[]) => { w.__trail.push(`scrollTo ${JSON.stringify(a)}`); (st as (...x: unknown[]) => void)(...a); }) as typeof el.scrollTo;
                el.addEventListener("scroll", () => w.__trail.push(`scroll ${desc.get!.call(el)}`));
                const t0 = performance.now();
                const tick = () => {
                    w.__trail.push(`f ${(performance.now() - t0).toFixed(0)} ${desc.get!.call(el)}`);
                    if (performance.now() - t0 < 600) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
            await page.evaluate(() => (window as unknown as { __grow: () => void }).__grow());
            await page.waitForTimeout(700);
            const g2 = await geom();
            const trail = await page.evaluate(() => (window as unknown as { __trail: string[] }).__trail);
            const dedup = trail.filter((l, i) => !l.startsWith("f ") || l.split(" ")[2] !== trail[i - 1]?.split(" ").pop());
            console.log(`DIAG591 ${browserName} ${width} ${arm} ${JSON.stringify({ g0, g1, g2 })}`);
            console.log(`DIAG591T ${browserName} ${width} ${arm} ${dedup.slice(0, 30).join(" | ")}`);
        });
    }
}

// ── :591 without glass: a bare mandatory snap scroller, seat 2 widened ──────────
for (const align of ["start", "center"] as const) {
    test(`diag591bare · ${align}`, async ({ page, browserName }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.setContent(`<!doctype html><style>
            body{margin:0} #run{display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;inline-size:300px;
            scroll-snap-type:x mandatory;scroll-padding-inline:4px;padding:4px}
            #run>b{flex:0 0 auto;inline-size:40px;block-size:40px;background:#888;scroll-snap-align:${align}}
            #run>b.wide{min-inline-size:80px}</style>
            <div id="run">${Array.from({ length: 20 }, () => "<b></b>").join("")}</div>`);
        const run = page.locator("#run");
        await run.evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
        await page.waitForTimeout(400);
        const read = () =>
            run.evaluate((el, align) => {
                const port = el.getBoundingClientRect();
                const at = align === "start" ? port.left + 4 : port.left + port.width / 2;
                const kids = [...el.children] as HTMLElement[];
                const i = kids.findIndex((k) => {
                    const r = k.getBoundingClientRect();
                    return Math.abs((align === "start" ? r.left : (r.left + r.right) / 2) - at) < 1;
                });
                return { offset: el.scrollLeft, aligned: i };
            }, align);
        const before = await read();
        await run.evaluate((el) => (el.children[2] as HTMLElement).classList.add("wide"));
        await page.waitForTimeout(400);
        const after = await read();
        console.log(`DIAG591BARE ${browserName} ${align} ${JSON.stringify({ before, after })}`);
    });
}

// ── :545's hover clause, split ──────────────────────────────────────────────
for (const arm of ["hover-only-seats4", "seq-seats0-panx", "seq-seats4"] as const) {
    test.describe(`diag545h · ${arm}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
        test(`diag545h · ${arm}`, async ({ page, browserName }) => {
            test.skip(browserName !== "chromium", "a CDP touch swipe");
            const seats = arm.includes("seats4") ? "&seats=4" : "";
            await page.goto(`/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=right&seat=anchored${seats}`);
            await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
            await page.locator(EDIT).waitFor();
            await page.evaluate(() => document.fonts.ready);
            await page.mouse.move(4, 700);
            await page.waitForTimeout(300);
            const dock = page.locator(".glass-dock");
            await expect(dock).toHaveClass(/collapsed/);
            await page.evaluate(() => {
                const w = window as unknown as { __log: string[] };
                w.__log = [];
                const d = document.querySelector<HTMLElement>(".glass-dock")!;
                const t0 = performance.now();
                const at = () => (performance.now() - t0).toFixed(0);
                for (const type of ["pointerenter", "pointerleave", "mouseenter", "mouseleave", "pointerdown", "pointerup", "pointercancel", "click", "focusin", "focusout"])
                    d.addEventListener(type, (e) => w.__log.push(`${at()} ${type}${(e as PointerEvent).pointerType ? ":" + (e as PointerEvent).pointerType : ""}`), true);
                new MutationObserver(() => w.__log.push(`${at()} class ${d.className.match(/collapsed|expanded|pinned|hover/g)}`)).observe(d, { attributes: true, attributeFilter: ["class"] });
            });
            if (arm !== "hover-only-seats4") {
                const s = mid(await rect(page, '[data-witness="summary"]'));
                await page.touchscreen.tap(s.x, s.y);
                await page.waitForTimeout(1300);
                await expect(dock).toHaveClass(/expanded/);
                if (arm === "seq-seats0-panx")
                    await dock.locator(".dock-run.is-active").evaluate((el) => el.style.setProperty("touch-action", "pan-x", "important"));
                const cdp = await page.context().newCDPSession(page);
                const q = mid(await rect(page, '[data-witness="Equation"]'));
                const at = (dy: number) => [{ x: q.x, y: q.y + dy, id: 1 }];
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: at(0) });
                for (let i = 1; i <= 8; i++) {
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: at(i * 8) });
                    await page.waitForTimeout(16);
                }
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                await page.waitForTimeout(400);
                await page.locator('[data-witness="Equation"]').focus();
                await page.keyboard.press("Escape");
                await page.waitForTimeout(1300);
                await expect(dock).toHaveClass(/collapsed/);
            }
            await page.evaluate(() => (window as unknown as { __log: string[] }).__log.push("-- hover"));
            await page.mouse.move(4, 700);
            const s = mid(await rect(page, '[data-witness="summary"]'));
            const hit = await page.evaluate(({ x, y }) => {
                const el = document.elementFromPoint(x, y);
                return `${el?.tagName}.${(el as HTMLElement)?.className?.toString?.().slice(0, 40)} persistent=${!!el?.closest(".dock-persistent")}`;
            }, s);
            await page.mouse.move(s.x, s.y, { steps: 3 });
            await page.waitForTimeout(1000);
            const cls = await dock.getAttribute("class");
            const log = await page.evaluate(() => (window as unknown as { __log: string[] }).__log);
            const tail = log.slice(log.indexOf("-- hover"));
            const media = await page.evaluate(() => `hover:${matchMedia("(hover: hover)").matches} anyhover:${matchMedia("(any-hover: hover)").matches} coarse:${matchMedia("(pointer: coarse)").matches}`);
            console.log(`DIAG545H ${arm} summary=${JSON.stringify(s)} hit=${hit} class=${cls} ${media}`);
            console.log(`DIAG545H ${arm} log ${tail.join(" | ")}`);
            console.log(`DIAG545H ${arm} before ${log.slice(0, log.indexOf("-- hover")).join(" | ")}`);
        });
    });
}

// ── :591 in glass's run, bisected: what makes 2287 lose the seat ───────────────
const ARMS: Record<string, string> = {
    "as-is": "",
    "snap-pinned": ".glass-dock .dock-run { scroll-snap-type: x mandatory !important; }",
    "no-timeline": ".glass-dock .dock-run { scroll-timeline: none !important; } .glass-dock { timeline-scope: none !important; }",
    "no-animation": ".glass-dock, .glass-dock *, .glass-dock *::before, .glass-dock *::after { animation: none !important; transition: none !important; }",
    "no-scroll-padding": ".glass-dock .dock-run { scroll-padding-inline: 0 !important; }",
    "no-spacers": ".glass-dock .dock-run::before, .glass-dock .dock-run::after { content: none !important; display: none !important; }",
    "no-mark": ".glass-dock .dock-run-mark { display: none !important; }",
    "no-seat-transform": ".glass-dock .dock-run > * { transform: none !important; translate: none !important; scale: none !important; rotate: none !important; }",
};
ARMS["all-off"] = Object.values(ARMS).join(" ") + " .glass-dock .dock-run > * { transform: none !important; }";
for (const [arm, css] of Object.entries(ARMS)) {
    for (const width of arm === "as-is" ? [390, 1440] : [390]) {
        test(`diag591w · ${width} · ${arm}`, async ({ page, browserName }) => {
            const n = width === 390 ? 20 : 60;
            await page.setViewportSize({ width, height: 844 });
            await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}`);
            await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
            await page.locator('[data-witness="seat-0"]').waitFor();
            if (css) await page.addStyleTag({ content: css });
            await page.waitForTimeout(600);
            const run = page.locator(".dock-run");
            await run.evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
            await page.waitForTimeout(400);
            const out = await page.evaluate(async () => {
                const run = document.querySelector<HTMLElement>(".dock-run")!;
                const root = run.closest<HTMLElement>(".glass-dock")!;
                const log: string[] = [];
                const t0 = performance.now();
                const at = () => (performance.now() - t0).toFixed(1);
                const name = (el: Element) =>
                    el === run ? "run" : el === root ? "root" : el.getAttribute("data-witness") ?? el.className.toString().slice(0, 30);
                const mo = new MutationObserver((recs) => {
                    for (const r of recs)
                        log.push(`${at()} mut ${name(r.target as Element)} ${r.attributeName ?? r.type}=${((r.target as Element).getAttribute?.(r.attributeName ?? "") ?? "").slice(0, 160)}`);
                });
                mo.observe(root, { attributes: true, subtree: true, childList: true });
                run.addEventListener("scroll", () => log.push(`${at()} scroll ${run.scrollLeft}`));
                const P = Element.prototype as unknown as Record<string, (...a: unknown[]) => unknown>;
                for (const m of ["scrollIntoView", "scroll", "scrollBy", "scrollTo"]) {
                    const orig = P[m];
                    P[m] = function (this: Element, ...a: unknown[]) {
                        log.push(`${at()} ${m} on ${name(this)} ${JSON.stringify(a)}`);
                        return orig.apply(this, a);
                    };
                }
                const d = Object.getOwnPropertyDescriptor(Element.prototype, "scrollLeft")!;
                Object.defineProperty(Element.prototype, "scrollLeft", {
                    configurable: true,
                    get() { return d.get!.call(this); },
                    set(v: number) { log.push(`${at()} set scrollLeft ${v} on ${name(this as Element)}`); d.set!.call(this, v); },
                });
                const cs = getComputedStyle(run);
                const style = `snap=${cs.scrollSnapType} sp=${cs.scrollPaddingLeft}/${cs.scrollPaddingRight} pad=${cs.paddingLeft}/${cs.paddingRight} tl=${(cs as unknown as Record<string, string>).scrollTimelineName ?? "?"} contain=${cs.contain} ct=${(cs as unknown as Record<string, string>).containerType ?? "?"} wc=${cs.willChange} after=${getComputedStyle(run, "::after").width}`;
                const before = run.scrollLeft;
                (window as unknown as { __grow: () => void }).__grow();
                for (let i = 0; i < 4; i++) await Promise.resolve();
                const seat2 = document.querySelector<HTMLElement>('[data-witness="seat-2"]')!.getBoundingClientRect().width;
                const sync = run.scrollLeft;
                log.push(`${at()} sync read ${sync} (seat 2 ${seat2})`);
                const frames: number[] = [];
                for (let i = 0; i < 6; i++) {
                    await new Promise((r) => requestAnimationFrame(r));
                    frames.push(run.scrollLeft);
                }
                await new Promise((r) => setTimeout(r, 400));
                mo.disconnect();
                return { style, before, sync, frames, after: run.scrollLeft, log: log.slice(0, 40) };
            });
            console.log(`DIAG591W ${browserName} ${width} ${arm} ${out.style} | before ${out.before} sync ${out.sync} frames ${out.frames.join(",")} after ${out.after}`);
            console.log(`DIAG591WLOG ${browserName} ${width} ${arm} ${out.log.join(" | ")}`);
        });
    }
}

// The bare scroller again, built inside the glass page (its cascade and scripts loaded).
test(`diag591w · bare-in-glass-page`, async ({ page, browserName }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=20`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.waitForTimeout(600);
    const out = await page.evaluate(async () => {
        const run = document.createElement("div");
        run.style.cssText = "position:fixed;top:20px;left:20px;display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;inline-size:300px;scroll-snap-type:x mandatory;scroll-padding-inline:4px;padding:4px";
        for (let i = 0; i < 20; i++) {
            const b = document.createElement("b");
            b.style.cssText = "flex:0 0 auto;inline-size:40px;block-size:40px;background:#888;scroll-snap-align:center";
            run.append(b);
        }
        document.body.append(run);
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        run.scrollTo({ left: 300, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 400));
        const before = run.scrollLeft;
        (run.children[2] as HTMLElement).style.minInlineSize = "80px";
        const sync = run.scrollLeft;
        await new Promise((r) => setTimeout(r, 400));
        return { before, sync, after: run.scrollLeft };
    });
    console.log(`DIAG591W ${browserName} 390 bare-in-glass-page | ${JSON.stringify(out)}`);
});

// The bare scroller at two port widths. At 374 px (a 382 px client, as the dock's run at 390)
// seat 3's centred position lies just below 0, so the leading seats 0 to 3 share the clamped
// offset 0, and widening seat 2 by 40 px lifts seat 3 above 0. At 300 px no seat crosses.
for (const align of ["start", "center"] as const) {
    for (const size of [300, 374]) {
        test(`diag591bare2 · ${align} · ${size}`, async ({ page, browserName }) => {
            await page.setViewportSize({ width: 390, height: 844 });
            await page.setContent(`<!doctype html><style>
                body{margin:0} #run{display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;inline-size:${size}px;
                scroll-snap-type:x mandatory;scroll-padding-inline:4px;padding:4px}
                #run>b{flex:0 0 auto;inline-size:40px;block-size:40px;background:#888;scroll-snap-align:${align}}
                #run>b.wide{min-inline-size:80px}</style>
                <div id="run">${Array.from({ length: 20 }, () => "<b></b>").join("")}</div>`);
            const run = page.locator("#run");
            await run.evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
            await page.waitForTimeout(400);
            const read = () =>
                run.evaluate((el, align) => {
                    const port = el.getBoundingClientRect();
                    const at = align === "start" ? port.left + 4 + 4 : port.left + port.width / 2;
                    const kids = [...el.children] as HTMLElement[];
                    let best = -1;
                    let bestD = Infinity;
                    kids.forEach((k, i) => {
                        const r = k.getBoundingClientRect();
                        const d = Math.abs((align === "start" ? r.left : (r.left + r.right) / 2) - at);
                        if (d < bestD) [best, bestD] = [i, d];
                    });
                    return { offset: el.scrollLeft, client: el.clientWidth, aligned: best, off: +bestD.toFixed(1) };
                }, align);
            const before = await read();
            await run.evaluate((el) => (el.children[2] as HTMLElement).classList.add("wide"));
            await page.waitForTimeout(400);
            const after = await read();
            console.log(`DIAG591BARE2 ${browserName} ${align} ${size} ${JSON.stringify({ before, after })}`);
        });
    }
}
