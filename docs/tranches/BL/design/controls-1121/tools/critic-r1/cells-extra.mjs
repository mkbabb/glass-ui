    /* Critic, row 154: a drop from the left list into the right list near its second row.
       Per frame from the release: each right-list row's top and the line under the list.
       "past" is how far a frame paints a box beyond where it ends (down the page). */
    async crossdrop(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=crossdrop");
            const h = await box(page, '[data-row="a1"] .m-handle');
            const b2 = await box(page, '[data-row="b2"]');
            await page.mouse.move(h.cx, h.cy);
            await page.mouse.down();
            await glide(page, { x: h.cx, y: h.cy }, { x: b2.x + 40, y: b2.y + 6 }, 24, 20);
            await sleep(600);
            const SRC = "() => { const o = ['b1','b2','b3','b4'].map((id) => { const e = document.querySelector('[data-row=\"' + id + '\"]'); return e ? +e.getBoundingClientRect().top.toFixed(1) : null; }); o.push(+document.getElementById('below').getBoundingClientRect().top.toFixed(1)); return o; }";
            await page.evaluate((s) => window.__start(s), SRC);
            await page.mouse.up();
            await sleep(1100);
            const frames = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
            const final = frames[frames.length - 1];
            const past = final.map((fv, k) => +Math.max(0, ...frames.map((f) => (f[k] ?? fv) - fv)).toFixed(1));
            const short = final.map((fv, k) => +Math.max(0, ...frames.map((f) => fv - (f[k] ?? fv))).toFixed(1));
            const moving = final.map((_, k) => new Set(frames.map((f) => f[k])).size);
            return {
                a: await page.evaluate(() => window.__m.a()),
                b: await page.evaluate(() => window.__m.b()),
                labels: ["b1", "b2", "b3", "b4", "below"],
                final,
                pastFinalPx: past,
                shortOfFinalPx: short,
                distinctTops: moving,
                frames: frames.slice(0, 8),
            };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Critic, rows 153 and 174 on the dock's layer switcher (useDragMorph's second consumer):
       a drag of the indicator to the second tab; a press on the third tab; a drag toward the
       third tab ended by pointercancel. Per frame: the indicator's position on its axis, its
       opacity, the active layer. */
    async dockswitch(ctxFor, tree) {
        const out = {};
        for (const kind of ["drag", "tap", "cancel"]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=dockswitch");
                await sleep(500);
                const ind = await box(page, ".dock-layer-tab-indicator");
                const tabs = await page.evaluate(() => [...document.querySelectorAll(".dock-layer-tab")].map((t) => { const r = t.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2 }; }));
                if (!ind || tabs.length < 3) { out[kind] = { missing: true, ind, tabs: tabs.length }; continue; }
                const vertical = Math.abs(tabs[1].cy - tabs[0].cy) > Math.abs(tabs[1].cx - tabs[0].cx);
                const pos = vertical ? "top" : "left";
                await page.evaluate(() => {
                    const l = document.querySelector(".dock-layer-tab")?.parentElement;
                    l?.addEventListener("pointerdown", (e) => (window.__pid = e.pointerId), true);
                    window.addEventListener("pointermove", (e) => { window.__px = e.clientX; window.__py = e.clientY; }, true);
                });
                const SRC = `() => { const e = document.querySelector('.dock-layer-tab-indicator'); const i = e.getBoundingClientRect(); return [+i.${pos}.toFixed(1), +(+getComputedStyle(e).opacity).toFixed(2), window.__m.layer()]; }`;
                const at = (t) => ({ x: t.cx, y: t.cy });
                await page.mouse.move(ind.cx, ind.cy);
                await page.evaluate((s) => window.__start(s), SRC);
                if (kind === "drag") {
                    await page.mouse.down();
                    await glide(page, { x: ind.cx, y: ind.cy }, at(tabs[1]), 14, 20);
                    await sleep(120);
                    await page.mouse.up();
                } else if (kind === "tap") {
                    await page.mouse.click(tabs[2].cx, tabs[2].cy);
                } else {
                    await page.mouse.down();
                    await glide(page, { x: ind.cx, y: ind.cy }, at(tabs[2]), 12, 16);
                    await sleep(60);
                    await page.evaluate(() => {
                        const l = document.querySelector(".dock-layer-tab")?.parentElement;
                        l?.dispatchEvent(new PointerEvent("pointercancel", { bubbles: true, pointerId: window.__pid ?? 1, pointerType: "mouse", clientX: window.__px, clientY: window.__py }));
                    });
                    await sleep(1200);
                    await page.mouse.up();
                }
                await sleep(1300);
                const frames = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
                const xs = frames.map((f) => f[0]);
                const dir = Math.sign((kind === "drag" ? tabs[1] : tabs[2])[vertical ? "cy" : "cx"] - (vertical ? ind.cy : ind.cx));
                let rev = 0, maxRev = 0, maxStep = 0;
                for (let i = 1; i < xs.length; i++) {
                    const d = (xs[i] - xs[i - 1]) * dir;
                    maxStep = Math.max(maxStep, Math.abs(xs[i] - xs[i - 1]));
                    if (d < -0.5) { rev++; maxRev = Math.max(maxRev, -d); }
                }
                out[kind] = {
                    axis: pos,
                    start: +(vertical ? ind.y : ind.x).toFixed(1),
                    tabStarts: tabs.map((t) => +(vertical ? t.y : t.x).toFixed(1)),
                    end: xs[xs.length - 1],
                    layer: await page.evaluate(() => window.__m.layer()),
                    commits: await page.evaluate(() => window.__m.commits()),
                    reversals: rev,
                    largestReversal: +maxRev.toFixed(1),
                    largestStep: +maxStep.toFixed(1),
                    minOpacity: Math.min(...frames.map((f) => f[1])),
                    trace: xs.filter((_, i) => i % 3 === 0).slice(0, 50),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },

    /* Critic, row 153's seat: drag each strip's pill to the second tab and let go. "refuse":
       the owner never takes the choice; "late": it takes it 150 ms later. Per frame the
       pill's left; the largest one-frame step and every step over 20 px. */
    async tabsedge(ctxFor, tree) {
        const out = {};
        for (const id of ["refuse", "late"]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=tabsedge");
                const ind = await box(page, `#${id} .segmented-indicator`);
                const t2 = await box(page, `#${id} .segmented-tab:nth-of-type(2)`);
                await page.mouse.move(ind.cx, ind.cy);
                await page.mouse.down();
                await page.evaluate((s) => window.__start(s), `() => +document.querySelector('#${id} .segmented-indicator').getBoundingClientRect().left.toFixed(1)`);
                await glide(page, { x: ind.cx, y: ind.cy }, { x: t2.cx, y: t2.cy }, 14, 20);
                await sleep(120);
                await page.evaluate(() => (window.__upAt = performance.now()));
                await page.mouse.up();
                await sleep(1400);
                const frames = await page.evaluate(() => window.__stop());
                const xs = frames.map((f) => f[1]);
                const steps = xs.slice(1).map((x, i) => +(x - xs[i]).toFixed(1));
                out[id] = {
                    start: +ind.x.toFixed(1),
                    tab2: +t2.x.toFixed(1),
                    end: xs[xs.length - 1],
                    largestStep: Math.max(...steps.map(Math.abs)),
                    jumps: steps.filter((d) => Math.abs(d) > 20),
                    asks: await page.evaluate(() => window.__m.asks()),
                    trace: xs.filter((_, i) => i % 2 === 0).slice(0, 70),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },

    /* Critic, the right press: a secondary press on a point of the slider whose target is
       the slider's root itself (not its track or thumb), held, moved and let go. */
    async slroot(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=slider");
            const pt = await page.evaluate(() => {
                const root = document.querySelector("#s");
                const r = root.getBoundingClientRect();
                let best = null;
                for (let y = r.top + 0.5; y < r.bottom; y += 1) {
                    for (let x = r.left + 0.5; x < r.right; x += 2) {
                        if (document.elementFromPoint(x, y) === root && (!best || x > best.x)) best = { x, y };
                    }
                }
                const t = document.querySelector("#s .slider-track").getBoundingClientRect();
                return { pt: best, root: [r.left, r.top, r.width, r.height].map((v) => +v.toFixed(1)), track: [t.left, t.top, t.width, t.height].map((v) => +v.toFixed(1)) };
            });
            if (!pt.pt) return { noRootPoint: true, ...pt };
            const before = await page.evaluate(() => window.__m.value());
            await page.mouse.move(pt.pt.x, pt.pt.y);
            await page.mouse.down({ button: "right" });
            await sleep(300);
            const held = await page.evaluate(() => window.__m.value());
            await page.mouse.move(pt.pt.x - 80, pt.pt.y);
            await sleep(100);
            const moved = await page.evaluate(() => window.__m.value());
            await page.mouse.up({ button: "right" });
            await sleep(300);
            await page.keyboard.press("Escape");
            await sleep(100);
            return { ...pt, before, held, moved, after: await page.evaluate(() => window.__m.value()), log: await page.evaluate(() => window.__m.log()) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
