// MEASURE-10 part H2 (RU-124, RU-168). Laid into .m10-tip's tests-visual by m10/g14/sync10.sh; never in the branch's suite.
//
// 1. RU-124: O-288's fold test as it stood before W-I.8 H4 restated it (`5f160a92c^`, release-11-0-2.spec.ts:1499-1528),
//    run once. Each frame also reads the restated test's cut (every `inset()` clip from the item up to the dock), so each
//    item the unrestated test fails is printed with whether it lies inside an ancestor's clip: `out` past the plate by the
//    dock's and the run's overflow alone (the old test), `cut` past it after the ancestors' inset clips (the restated one).
// 2. RU-168: `:727`'s steps (the idle fold of an untouched `collapse="open"` dock while the page scrolls every frame,
//    layouts counted over CDP from 5.4 s to 7.9 s after mount) on a copy of its page whose dock holds one glyph in
//    #collapsed (tests-visual/m10/fold-harness-faced.html), in chromium-headless-new and coarse-touch.
import { expect, test, type Page } from "@playwright/test";

type Item = { id: string; o: number; out: number; cut: number };
type F = { morphing: boolean; t: number; window: number; items: Item[] };

async function foldFrames(page: Page, dir: "expand" | "collapse"): Promise<F[]> {
    await page.evaluate(() => {
        const w = window as unknown as { __frames: F[] };
        w.__frames = [];
        const items = [...document.querySelectorAll<HTMLElement>(
            ".fc-dock .dock-layer--full :is([aria-label='Home'],[aria-label='Search'],[aria-label='Settings'],.fc-slider,.fc-inside)",
        )];
        const dock = document.querySelector<HTMLElement>(".fc-dock")!;
        const plate = dock.querySelector(".dock-plate")!;
        const tick = () => {
            const p = plate.getBoundingClientRect();
            const cs = getComputedStyle(dock);
            const d = dock.getBoundingClientRect();
            const raw = cs.getPropertyValue("--dock-expand-t").trim();
            const n = parseFloat(raw.replace(/^calc\(1 - /, ""));
            const ramp = parseFloat(cs.getPropertyValue("--dock-stagger-window-size")) || 0.55;
            const f: F = { morphing: dock.hasAttribute("data-morphing"), t: raw.startsWith("calc(1 - ") ? 1 - n : n, window: ramp, items: [] };
            for (const el of items) {
                let o = getComputedStyle(el).visibility === "hidden" ? 0 : 1;
                for (let e: HTMLElement | null = el; e && e !== document.body; e = e.parentElement) o *= +getComputedStyle(e).opacity;
                const r = el.getBoundingClientRect();
                let [l, t, rr, b] = [r.left, r.top, r.right, r.bottom];
                if (cs.overflowX !== "visible") [l, rr] = [Math.max(l, d.left), Math.min(rr, d.right)];
                if (cs.overflowY !== "visible") [t, b] = [Math.max(t, d.top), Math.min(b, d.bottom)];
                const run = el.closest(".dock-run");
                if (run) {
                    const rs = getComputedStyle(run);
                    const rb = run.getBoundingClientRect();
                    if (rs.overflowX !== "visible") [l, rr] = [Math.max(l, rb.left), Math.min(rr, rb.right)];
                    if (rs.overflowY !== "visible") [t, b] = [Math.max(t, rb.top), Math.min(b, rb.bottom)];
                }
                const out = rr > l && b > t ? Math.max(p.left - l, rr - p.right, p.top - t, b - p.bottom, 0) : 0;
                // the restated test's cut (release-11-0-2.spec.ts, W-I.8 RU-90)
                let [cl, ct, cr2, cb2] = [l, t, rr, b];
                for (let e: HTMLElement | null = el; e; e = e === dock ? null : e.parentElement) {
                    const m = getComputedStyle(e).clipPath.match(/^inset\(([^)]*?)(?:\s+round\s[^)]*)?\)$/);
                    if (!m) continue;
                    const eb = e.getBoundingClientRect();
                    const v = m[1]!.trim().split(/\s+/);
                    const side = [v[0]!, v[1] ?? v[0]!, v[2] ?? v[0]!, v[3] ?? v[1] ?? v[0]!];
                    const at = (k: number, along: number) => (side[k]!.endsWith("%") ? (parseFloat(side[k]!) / 100) * along : parseFloat(side[k]!));
                    const [it, ir, ib, il] = [at(0, eb.height), at(1, eb.width), at(2, eb.height), at(3, eb.width)];
                    [cl, cr2] = [Math.max(cl, eb.left + il), Math.min(cr2, eb.right - ir)];
                    [ct, cb2] = [Math.max(ct, eb.top + it), Math.min(cb2, eb.bottom - ib)];
                }
                const cut = cr2 > cl && cb2 > ct ? Math.max(p.left - cl, cr2 - p.right, p.top - ct, cb2 - p.bottom, 0) : 0;
                f.items.push({ id: el.getAttribute("aria-label") ?? el.className, o, out, cut });
            }
            w.__frames.push(f);
            if (w.__frames.length < 120) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
    await page.evaluate((dir) => (window as unknown as Record<string, () => void>)[`__${dir}`]!(), dir);
    await page.waitForTimeout(2400);
    return page.evaluate(() => (window as unknown as { __frames: F[] }).__frames);
}

for (const orientation of ["horizontal", "vertical"])
    for (const width of [1440, 390]) {
        test(`m10 unrestated · a ${orientation} dock's content stays inside the plate and fades by steps through the fold and unfold at ${width}`, async ({ page }, info) => {
            await page.setViewportSize({ width, height: 900 });
            const fails: string[] = [];
            const items: { at: string; id: string; out: number; cut: number; insideClip: boolean; o: number }[] = [];
            for (const theme of ["light", "dark"]) {
                await page.goto(`/tests-visual/release-11-0-2/fold-content-harness.html?orientation=${orientation}&theme=${theme}`);
                await page.locator(".fc-dock .dock-plate").waitFor();
                await page.waitForTimeout(600);
                for (const dir of ["expand", "collapse"] as const) {
                    const frames = await foldFrames(page, dir);
                    expect(frames.some((f) => f.morphing), `${theme} ${dir} morphs`).toBe(true);
                    frames.forEach((f, i) =>
                        f.items.forEach((it, k) => {
                            const step = i > 0 ? Math.abs(it.o - frames[i - 1]!.items[k]!.o) : 0;
                            const dt = i > 0 ? Math.abs(f.t - frames[i - 1]!.t) : 0;
                            const allowed = i > 0 ? dt / Math.min(1, f.window) + 0.05 : 1;
                            if (it.o > 0.02 && it.out > 0.5) {
                                fails.push(`${theme} ${dir} frame ${i}: ${it.id} ${it.out.toFixed(1)} px outside at opacity ${it.o.toFixed(2)}`);
                                items.push({ at: `${theme} ${dir} frame ${i}`, id: it.id, out: +it.out.toFixed(2), cut: +it.cut.toFixed(2), insideClip: it.cut <= 0.5, o: +it.o.toFixed(2) });
                            }
                            if (step > allowed) fails.push(`${theme} ${dir} frame ${i}: ${it.id} opacity moved ${step.toFixed(2)} while t moved ${dt.toFixed(2)}`);
                        }),
                    );
                }
            }
            const byItem: Record<string, { frames: number; insideClip: number; outsideClip: number; worstOut: number; worstCut: number }> = {};
            for (const x of items) {
                const s = (byItem[x.id] ??= { frames: 0, insideClip: 0, outsideClip: 0, worstOut: 0, worstCut: 0 });
                s.frames++;
                if (x.insideClip) s.insideClip++;
                else s.outsideClip++;
                s.worstOut = Math.max(s.worstOut, x.out);
                s.worstCut = Math.max(s.worstCut, x.cut);
            }
            info.annotations.push({ type: "unrestated", description: JSON.stringify({ fails: fails.length, byItem, first: items.slice(0, 12) }) });
            expect(fails).toEqual([]);
        });
    }

test("m10 faced · :727's idle fold on a dock with one glyph in #collapsed lays out once per morph frame on a scrolling page", async ({ page }, info) => {
    test.skip(info.project.name.startsWith("webkit"), "layouts are counted over CDP");
    await page.setViewportSize({ width: 1440, height: 900 });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Performance.enable");
    const layouts = async () => (await cdp.send("Performance.getMetrics")).metrics.find((m) => m.name === "LayoutCount")!.value;
    await page.goto("/tests-visual/m10/fold-harness-faced.html");
    await page.locator("body[data-ready='1'] .fold-dock").waitFor();
    const atMount = await page.evaluate(() => ({ cls: document.querySelector(".glass-dock")!.className, hover: matchMedia("(hover: hover)").matches }));
    await page.waitForTimeout(5400);
    const before = await layouts();
    const r = await page.evaluate(async () => {
        const root = document.querySelector<HTMLElement>(".glass-dock")!;
        let frames = 0;
        let morphFrames = 0;
        let last = root.style.getPropertyValue("--dock-morph-t");
        const end = performance.now() + 2500;
        await new Promise<void>((done) => {
            const tick = () => {
                frames++;
                scrollBy(0, 3);
                const t = root.style.getPropertyValue("--dock-morph-t");
                if (t !== last) morphFrames++;
                last = t;
                if (performance.now() < end) requestAnimationFrame(tick);
                else done();
            };
            requestAnimationFrame(tick);
        });
        return { frames, morphFrames, collapsed: root.classList.contains("collapsed") };
    });
    const count = (await layouts()) - before;
    info.annotations.push({ type: "faced", description: JSON.stringify({ atMount, ...r, layouts: count, bound: r.morphFrames + 12 }) });
    expect(r.collapsed).toBe(true);
    expect(r.morphFrames).toBeGreaterThan(10);
    expect(count).toBeLessThanOrEqual(r.morphFrames + 12);
});
