// Critic, round 2: the cells added to the build seat's probe. Each opens its own context and page
// and closes both in finally; the browser is the probe's one browser.
export function extraCells({ load, box, glide, sleep, DESK }) {
    const steps = (xs) => xs.slice(1).map((x, i) => +(x - xs[i]).toFixed(2));
    return {
        /* Row 156's edge: a site's own `:hover { scale: 1.05 }` on a Button, hovered until it rests at
           1.05, then pressed 400 ms and let go with the pointer still over it. The computed scale per
           frame; the largest one-frame change, and every change over 0.01. */
        async sitepress(ctxFor, tree) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=button");
                const b = await box(page, "#sitescale");
                await page.mouse.move(b.cx, b.cy + 200);
                await sleep(200);
                await page.mouse.move(b.cx, b.cy);
                await sleep(800);
                await page.evaluate(() => window.__start(`() => { const s = getComputedStyle(document.querySelector('#sitescale')).scale; return s === 'none' ? 1 : +s.split(' ')[0]; }`));
                await sleep(100);
                await page.mouse.down();
                await sleep(400);
                await page.mouse.up();
                await sleep(1000);
                const xs = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
                const st = steps(xs);
                return {
                    restBefore: xs[0],
                    lowest: Math.min(...xs),
                    end: xs[xs.length - 1],
                    largestStep: Math.max(...st.map(Math.abs)),
                    stepsOver001: st.filter((d) => Math.abs(d) > 0.01),
                    trace: xs.filter((_, i) => i % 3 === 0).slice(0, 60),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        },

        /* Row 153's edge: an owner that takes the drag's choice 650 ms late, past the seat's 400 ms
           hold. Per frame the pill's left; the largest step, every step over 20 px, and the
           direction changes over 0.5 px. */
        async tabslate(ctxFor, tree) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=tabslate");
                const ind = await box(page, "#late .segmented-indicator");
                const t2 = await box(page, "#late .segmented-tab:nth-of-type(2)");
                await page.mouse.move(ind.cx, ind.cy);
                await page.mouse.down();
                await page.evaluate((s) => window.__start(s), `() => +document.querySelector('#late .segmented-indicator').getBoundingClientRect().left.toFixed(1)`);
                await glide(page, { x: ind.cx, y: ind.cy }, { x: t2.cx, y: t2.cy }, 14, 20);
                await sleep(120);
                await page.mouse.up();
                await sleep(2000);
                const xs = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
                const st = steps(xs).filter((d) => Math.abs(d) > 0.5);
                let turns = 0;
                for (let i = 1; i < st.length; i++) if (Math.sign(st[i]) !== Math.sign(st[i - 1])) turns++;
                return {
                    start: +ind.x.toFixed(1),
                    tab2: +t2.x.toFixed(1),
                    end: xs[xs.length - 1],
                    largestStep: Math.max(...steps(xs).map(Math.abs)),
                    jumps: steps(xs).filter((d) => Math.abs(d) > 20),
                    turns,
                    late: await page.evaluate(() => window.__m.late()),
                    trace: xs.filter((_, i) => i % 3 === 0).slice(0, 60),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        },

        /* Row 153's seat: a refused drag, then a press on the pill where it is drawn 150 ms into the
           hold, held 250 ms with no move and let go. The press must take the pill where it is: no
           step at the press. Largest step and steps over 20 px. */
        async tabreseat(ctxFor, tree) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=tabsedge");
                const ind = await box(page, "#refuse .segmented-indicator");
                const t2 = await box(page, "#refuse .segmented-tab:nth-of-type(2)");
                await page.mouse.move(ind.cx, ind.cy);
                await page.mouse.down();
                await page.evaluate((s) => window.__start(s), `() => +document.querySelector('#refuse .segmented-indicator').getBoundingClientRect().left.toFixed(1)`);
                await glide(page, { x: ind.cx, y: ind.cy }, { x: t2.cx, y: t2.cy }, 14, 20);
                await sleep(120);
                await page.mouse.up();
                await sleep(150);
                const drawn = await box(page, "#refuse .segmented-indicator");
                await page.evaluate(() => (window.__pressAt = performance.now()));
                await page.mouse.move(drawn.cx, drawn.cy);
                await page.mouse.down();
                await sleep(250);
                await page.mouse.up();
                await sleep(1500);
                const frames = await page.evaluate(() => window.__stop());
                const xs = frames.map((f) => f[1]);
                const after = await box(page, "#refuse .segmented-indicator");
                return {
                    start: +ind.x.toFixed(1),
                    drawnAtPress: +drawn.x.toFixed(1),
                    end: +after.x.toFixed(1),
                    largestStep: Math.max(...steps(xs).map(Math.abs)),
                    jumps: steps(xs).filter((d) => Math.abs(d) > 20),
                    asks: await page.evaluate(() => window.__m.asks()),
                    trace: xs.filter((_, i) => i % 3 === 0).slice(0, 70),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        },

        /* Row 174 with a real cancel (Chromium only): a finger drags the pill toward the third tab
           through CDP touch events and the touch is cancelled. The pointercancel's own coordinates,
           the pill per frame, the largest step and the model. */
        async tabtouch(ctxFor, tree) {
            const ctx = await ctxFor({ viewport: DESK, hasTouch: true });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=tabs");
                await page.evaluate(() => {
                    window.__pe = [];
                    for (const t of ["pointerdown", "pointercancel", "pointerup"]) window.addEventListener(t, (e) => window.__pe.push([t, e.pointerType, Math.round(e.clientX), Math.round(e.clientY)]), true);
                });
                const cdp = await ctx.newCDPSession(page);
                const ind = await box(page, "#drag .segmented-indicator");
                const t3 = await box(page, "#drag .segmented-tab:nth-of-type(3)");
                await page.evaluate((s) => window.__start(s), `() => +document.querySelector('#drag .segmented-indicator').getBoundingClientRect().left.toFixed(1)`);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: ind.cx, y: ind.cy, id: 1 }] });
                for (let i = 1; i <= 12; i++) {
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: ind.cx + ((t3.cx - ind.cx) * i) / 12, y: ind.cy, id: 1 }] });
                    await sleep(16);
                }
                await sleep(60);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] });
                await sleep(1300);
                const xs = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
                const after = await box(page, "#drag .segmented-indicator");
                return {
                    startX: +ind.x.toFixed(1),
                    endX: +after.x.toFixed(1),
                    events: await page.evaluate(() => window.__pe),
                    largestStep: Math.max(...steps(xs).map(Math.abs)),
                    jumps: steps(xs).filter((d) => Math.abs(d) > 20),
                    model: await page.evaluate(() => window.__m.model()),
                    commits: await page.evaluate(() => window.__m.commits()),
                    trace: xs.filter((_, i) => i % 2 === 0).slice(0, 70),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        },

        /* Row 153 (dock tap) (Chromium only): a finger's tap on the switcher's third tab through CDP
           touch, against a mouse click on it. The layer and the commits after each. */
        async docktouch(ctxFor, tree) {
            const out = {};
            for (const how of ["finger", "mouse"]) {
                const ctx = await ctxFor({ viewport: DESK, hasTouch: how === "finger" });
                const page = await ctx.newPage();
                try {
                    await load(page, tree, "c=dockswitch");
                    const tabs = await page.$$eval(".dock-layer-tab", (els) => els.map((e) => { const r = e.getBoundingClientRect(); return { cx: r.x + r.width / 2, cy: r.y + r.height / 2 }; }));
                    const t = tabs[2];
                    await page.evaluate(() => {
                        window.__clicks = [];
                        document.addEventListener("click", (e) => window.__clicks.push([e.target.className || e.target.tagName, e.isTrusted]), true);
                    });
                    if (how === "finger") {
                        const cdp = await ctx.newCDPSession(page);
                        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: t.cx, y: t.cy, id: 1 }] });
                        await sleep(60);
                        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                    } else {
                        await page.mouse.click(t.cx, t.cy);
                    }
                    await sleep(900);
                    out[how] = {
                        layer: await page.evaluate(() => window.__m.layer()),
                        commits: await page.evaluate(() => window.__m.commits()),
                        clicks: await page.evaluate(() => window.__clicks),
                        opacity: await page.evaluate(() => getComputedStyle(document.querySelector(".dock-layer-tab-indicator")).opacity),
                    };
                } finally {
                    await page.close();
                    await ctx.close();
                }
            }
            return out;
        },
        /* The right-press row's Mac edge: a ctrl+press (the Mac's secondary click, button 0 with
           ctrlKey) at 85 % of the track, held 300 ms with a move, let go. The value, the
           slider's events, whether a contextmenu fired, and the value after a later move. */
        async slctrl(ctxFor, tree) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=slider");
                await page.evaluate(() => {
                    window.__cm = 0;
                    window.addEventListener("contextmenu", () => window.__cm++, true);
                    window.__pe = [];
                    for (const t of ["pointerdown", "pointerup", "pointercancel", "lostpointercapture"]) window.addEventListener(t, (e) => window.__pe.push([t, e.button, e.ctrlKey]), true);
                });
                const t = await box(page, "#s .slider-track");
                const before = await page.evaluate(() => window.__m.value());
                const at = { x: t.x + t.w * 0.85, y: t.cy };
                await page.mouse.move(at.x, at.y);
                await page.keyboard.down("Control");
                await page.mouse.down();
                await sleep(300);
                const held = await page.evaluate(() => window.__m.value());
                await page.mouse.move(at.x - 60, at.y);
                await sleep(100);
                await page.mouse.up();
                await page.keyboard.up("Control");
                await sleep(300);
                const after = await page.evaluate(() => window.__m.value());
                await page.keyboard.press("Escape");
                await sleep(100);
                // A plain move across the track afterwards, no button down: a slide left running follows it.
                await page.mouse.move(t.x + t.w * 0.3, t.cy);
                await sleep(200);
                const afterMove = await page.evaluate(() => window.__m.value());
                return { before, held, after, afterMove, contextmenus: await page.evaluate(() => window.__cm), events: await page.evaluate(() => window.__pe), log: await page.evaluate(() => window.__m.log()) };
            } finally {
                await page.close();
                await ctx.close();
            }
        },
        /* The press legs' drag, traced: a quick drag (12 moves, 16 ms apart, no hold) from the
           pill to the second tab's centre, let go at once. The pill per frame, the release
           velocity the page's own pointer samples give, and the commit, three times. */
        async tabquick(ctxFor, tree) {
            const out = [];
            for (let k = 0; k < 3; k++) {
                const ctx = await ctxFor({ viewport: DESK });
                const page = await ctx.newPage();
                try {
                    await load(page, tree, "c=tabs");
                    const ind = await box(page, "#drag .segmented-indicator");
                    const t2 = await box(page, "#drag .segmented-tab:nth-of-type(2)");
                    await page.evaluate(() => {
                        window.__mv = [];
                        window.addEventListener("pointermove", (e) => window.__mv.push([e.timeStamp, e.clientX]), true);
                    });
                    await page.evaluate(() => window.__start(`() => +document.querySelector('#drag .segmented-indicator').getBoundingClientRect().left.toFixed(1)`));
                    await page.mouse.move(ind.cx, ind.cy);
                    await page.mouse.down();
                    await glide(page, { x: ind.cx, y: ind.cy }, { x: t2.cx, y: t2.cy }, 12, 16);
                    await page.mouse.up();
                    await sleep(900);
                    const xs = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
                    const mv = await page.evaluate(() => window.__mv);
                    const last = mv[mv.length - 1];
                    const first = mv.find((m) => m[0] >= last[0] - 100) ?? mv[0];
                    out.push({
                        velocity: +(((last[1] - first[1]) / (last[0] - first[0] || 1)) * 1000).toFixed(0),
                        maxLeft: Math.max(...xs),
                        end: xs[xs.length - 1],
                        tab2: +t2.x.toFixed(1),
                        commits: await page.evaluate(() => window.__m.commits()),
                    });
                } finally {
                    await page.close();
                    await ctx.close();
                }
            }
            return { runs: out };
        },
    };
}
