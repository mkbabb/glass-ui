// Critic, round 3: cells added to the lane's probe. Each opens its own context and page and closes
// both in finally; the browser is the probe's one browser.
export function critic3Cells({ load, box, glide, sleep, DESK }) {
    const steps = (xs) => xs.slice(1).map((x, i) => +(x - xs[i]).toFixed(3));
    return {
        /* Row 156's edge: a site's hover scale in percent (`scale: 105%`, as Tailwind v4 writes
           `hover:scale-105`). The computed `scale` string at rest under the hover, then per frame
           through a 400 ms press and a release. */
        async pctpress(ctxFor, tree) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=button");
                const b = await box(page, "#pctscale");
                await page.mouse.move(b.cx, b.cy + 200);
                await sleep(200);
                await page.mouse.move(b.cx, b.cy);
                await sleep(800);
                const restString = await page.evaluate(() => getComputedStyle(document.querySelector("#pctscale")).scale);
                await page.evaluate(() => window.__start(`() => { const s = getComputedStyle(document.querySelector('#pctscale')).scale; const v = s === 'none' ? 1 : parseFloat(s.split(' ')[0]); return s.includes('%') ? v / 100 : v; }`));
                await sleep(100);
                await page.mouse.down();
                await sleep(200);
                const inlineMid = await page.evaluate(() => document.querySelector("#pctscale").style.scale);
                const wMid = (await box(page, "#pctscale")).w;
                await sleep(200);
                await page.mouse.up();
                await sleep(1000);
                const xs = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
                const st = steps(xs);
                return {
                    restString,
                    inlineMid,
                    widthAtRest: +b.w.toFixed(1),
                    widthMidPress: +wMid.toFixed(1),
                    restBefore: xs[0],
                    lowest: Math.min(...xs),
                    highest: Math.max(...xs),
                    end: xs[xs.length - 1],
                    largestStep: Math.max(...st.map(Math.abs)),
                    stepsOver001: st.filter((d) => Math.abs(d) > 0.01).slice(0, 12),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        },

        /* Row 238 (interrupt)'s edge: a fling toward the third tab, and 40 ms after the release the
           strip's row reflows (a sibling grows by `px`), with no choice made by anyone. The model,
           the commits, and where the pill ends against the tabs. */
        async tabreflow(ctxFor, tree) {
            const out = {};
            for (const px of [24, 2]) {
                const ctx = await ctxFor({ viewport: DESK });
                const page = await ctx.newPage();
                try {
                    await load(page, tree, "c=tabsreflow");
                    const ind = await box(page, "#drag .segmented-indicator");
                    const t3 = await box(page, "#drag .segmented-tab:nth-of-type(3)");
                    await page.mouse.move(ind.cx, ind.cy);
                    await page.mouse.down();
                    await glide(page, { x: ind.cx, y: ind.cy }, { x: t3.cx, y: t3.cy }, 5, 8);
                    await page.mouse.up();
                    await sleep(40);
                    await page.evaluate((n) => window.__m.shift(n), px);
                    await sleep(1600);
                    const pill = await box(page, "#drag .segmented-indicator");
                    const tabs = [];
                    for (let i = 1; i <= 4; i++) tabs.push((await box(page, `#drag .segmented-tab:nth-of-type(${i})`)).cx);
                    const near = tabs.map((c) => Math.abs(c - pill.cx));
                    out[`shift${px}`] = {
                        model: await page.evaluate(() => window.__m.model()),
                        commits: await page.evaluate(() => window.__m.commits()),
                        pillOnTab: near.indexOf(Math.min(...near)) + 1,
                        pillOffTab: +Math.min(...near).toFixed(1),
                    };
                } finally {
                    await page.close();
                    await ctx.close();
                }
            }
            // The same fling with no reflow, for the choice the fling makes on this strip.
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=tabsreflow");
                const ind = await box(page, "#drag .segmented-indicator");
                const t3 = await box(page, "#drag .segmented-tab:nth-of-type(3)");
                await page.mouse.move(ind.cx, ind.cy);
                await page.mouse.down();
                await glide(page, { x: ind.cx, y: ind.cy }, { x: t3.cx, y: t3.cy }, 5, 8);
                await page.mouse.up();
                await sleep(1600);
                out.noShift = { model: await page.evaluate(() => window.__m.model()), commits: await page.evaluate(() => window.__m.commits()) };
            } finally {
                await page.close();
                await ctx.close();
            }
            return out;
        },

        /* Row 173 (glass's half)'s reach: a site's own small loading mark (a line of text) in the
           loading slot. Its centre against the list's centre, and its gap below the rows above. */
        async loadsmall(ctxFor, tree) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=loadsmall");
                const list = await box(page, "#small");
                const rows = await box(page, "#rows");
                const lt = await box(page, "#lt");
                return {
                    offCentre: +(lt.cx - list.cx).toFixed(1),
                    leftInset: +(lt.x - list.x).toFixed(1),
                    gapBelowRows: +(lt.y - rows.b).toFixed(1),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        },
    };
}
