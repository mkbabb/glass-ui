// The critic's reads of 11.2.2's dock in a real engine (critic.fixture.ts), on the page and in
// a house's shadow root: a vertical run's rests at its ends and between, and its Reduce Motion
// ease; the capsule's Reduce Motion fade read on the plate's copies as well as the controls; a
// press held during a glide in a mounted GlassDock; a theme turn in a shadow root, and the fold
// that must still follow a real leave after a turn or a press.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Where } from "./critic.fixture";

type Fixture = typeof import("./critic.fixture");
type Motion = "no-preference" | "reduce";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const OUT: Record<string, unknown> = { errors: {} };

let browser: Browser;
let bundle = "";
let sheet = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./critic.fixture.ts"), formats: ["iife"], name: "fixture" },
        },
    });
    for (const output of [out].flat())
        if ("output" in output)
            for (const file of output.output) {
                if (file.type === "chunk") bundle += file.code;
                else if (file.fileName.endsWith(".css")) sheet += String(file.source);
            }
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
    const fs = await import("node:fs");
    const dir = process.env.CRITIC_OUT;
    if (dir) fs.writeFileSync(`${dir}/critic-${process.env.GLASS_BROWSER ?? "chromium"}-${process.env.CRITIC_TAG ?? "x"}.json`, JSON.stringify(OUT, null, 1));
});

async function onPage(
    how: { where: Where; collapse: "open" | "closed"; motion: Motion; width: number; height?: number; current: number; n: number; vertical: boolean; cap?: number; scheme?: "light" | "dark" },
    body: (page: Page) => Promise<void>,
) {
    const context = await browser.newContext({
        reducedMotion: how.motion,
        colorScheme: how.scheme ?? "light",
        viewport: { width: how.width, height: how.height ?? 800 },
    });
    try {
        const page = await context.newPage();
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        page.on("console", (m) => {
            if (m.type() === "error") errors.push(m.text());
        });
        (OUT.errors as Record<string, string[]>)[`${how.where}-${how.vertical ? "v" : "h"}-${how.width}-${how.current}-${how.motion}-${how.scheme ?? "light"}-${Object.keys(OUT.errors as object).length}`] = errors;
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate((o) => (window as unknown as { fixture: Fixture }).fixture.mount(o.where, o), how);
        await page.waitForTimeout(700);
        await body(page);
    } finally {
        await context.close();
    }
}

/** The run's rest on its scroll axis. */
function runRest(page: Page, vertical: boolean) {
    return page.evaluate((v) => {
        const root = (window as unknown as { root: ParentNode }).root.querySelector<HTMLElement>(".glass-dock")!;
        const run = root.querySelector<HTMLElement>(".dock-run.is-active") ?? root.querySelector<HTMLElement>(".dock-run")!;
        const style = getComputedStyle(run);
        const port = run.getBoundingClientRect();
        const lo = (b: DOMRect) => (v ? b.top : b.left);
        const hi = (b: DOMRect) => (v ? b.bottom : b.right);
        const len = (b: DOMRect) => (v ? b.height : b.width);
        const seats = [...run.children].filter((el) => !el.classList.contains("dock-run-mark") && !el.classList.contains("dock-separator"));
        const boxes = seats.map((s) => s.getBoundingClientRect());
        const shows = boxes.map((b) => Math.max(0, Math.min(hi(b), hi(port)) - Math.max(lo(b), lo(port))));
        const inside = boxes.filter((b) => hi(b) > lo(port) + 0.5 && lo(b) < hi(port) - 0.5);
        const cur = seats.findIndex((s) => s.matches('[aria-current="true"]'));
        const plate = root.querySelector(":scope > .dock-plate:not(.dock-capsule-plate):not([data-copy])");
        const arm = (name: string) => {
            const a = plate?.getAnimations().find((x) => (x as CSSAnimation).animationName === name);
            return a?.effect?.getComputedTiming().progress ?? null;
        };
        return {
            open: !root.classList.contains("collapsed"),
            pos: v ? run.scrollTop : run.scrollLeft,
            max: v ? run.scrollHeight - run.clientHeight : run.scrollWidth - run.clientWidth,
            reserve: Number.parseFloat(v ? style.paddingBlockStart : style.paddingInlineStart),
            gap: Number.parseFloat(v ? style.rowGap : style.columnGap),
            cur,
            offset: cur >= 0 ? lo(boxes[cur]!) + len(boxes[cur]!) / 2 - (lo(port) + len(port) / 2) : null,
            start: Math.min(...inside.map(lo)) - lo(port),
            end: hi(port) - Math.max(...inside.map(hi)),
            firstWhole: Math.abs(shows[0]! - len(boxes[0]!)) < 0.5,
            lastWhole: Math.abs(shows.at(-1)! - len(boxes.at(-1)!)) < 0.5,
            beside: cur >= 0 ? [shows[cur - 1] ?? null, shows[cur + 1] ?? null] : null,
            lead: arm(v ? "gl-dock-cap-block-start" : "gl-dock-cap-inline-start"),
            trail: arm(v ? "gl-dock-cap-block-end" : "gl-dock-cap-inline-end"),
            port: len(port),
            n: seats.length,
        };
    }, vertical);
}
type Rest = Awaited<ReturnType<typeof runRest>>;

function judge(r: Rest, k: number, n: number): { ok: boolean; why: string } {
    const why = JSON.stringify(r);
    if (!(r.max > 1)) return { ok: false, why: `no scroll ${why}` };
    if (k === 1) {
        const ok = r.pos <= 1 && r.firstWhole && Math.abs(r.start - r.reserve) <= 1.5 && (r.lead ?? 0) <= 0.02;
        return { ok, why };
    }
    if (k === n) {
        const ok = r.pos >= r.max - 1 && r.lastWhole && Math.abs(r.end - r.reserve) <= 1.5 && (r.trail ?? 0) <= 0.02;
        return { ok, why };
    }
    const flush = r.pos <= 1 || r.pos >= r.max - 1;
    const centred = Math.abs(r.offset ?? 99) <= 1 && (r.beside?.[0] ?? 0) > 0 && (r.beside?.[1] ?? 0) > 0;
    return { ok: centred || flush, why };
}

describe.each(["page", "shadow"] as const)("a vertical run (%s root)", (where) => {
    for (const scheme of ["light", "dark"] as const)
        it.each([1, 6, 12])(`${scheme}: opens on rung %i centred where it can, flush at its ends`, async (k) => {
            await onPage({ where, collapse: "open", motion: "no-preference", width: 1440, height: 800, current: k, n: 12, vertical: true, cap: 340, scheme }, async (page) => {
                await page.mouse.move(1400, 700);
                const r = await runRest(page, true);
                OUT[`vertical-open-${where}-${scheme}-${k}`] = r;
                const j = judge(r, k, 12);
                expect(j.ok, j.why).toBe(true);
            });
        });

    it.each(["no-preference", "reduce"] as const)("follows aria-current 6 to 12 to 1, easing under %s", async (motion) => {
        await onPage({ where, collapse: "open", motion, width: 1440, height: 800, current: 6, n: 12, vertical: true, cap: 340 }, async (page) => {
            await page.mouse.move(1400, 700);
            const reads: unknown[] = [];
            for (const k of [12, 1]) {
                await page.evaluate(() => {
                    const w = window as unknown as { root: ParentNode; track: number[] };
                    const run = w.root.querySelector<HTMLElement>(".dock-run")!;
                    w.track = [];
                    const t0 = performance.now();
                    const tick = () => {
                        w.track.push(run.scrollTop);
                        if (performance.now() - t0 < 900) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                });
                await page.evaluate((to) => (window as unknown as { setCurrent: (k: number) => void }).setCurrent(to), k);
                await page.waitForTimeout(1300);
                const track = await page.evaluate(() => (window as unknown as { track: number[] }).track);
                const r = await runRest(page, true);
                const values = [...new Set(track.map((x) => Math.round(x)))];
                reads.push({ k, r, steps: values.length, track: track.map((x) => Math.round(x)).slice(0, 40) });
                const j = judge(r, k, 12);
                expect(j.ok, j.why).toBe(true);
                // Not one frame: at least two values between the two rests.
                expect(values.length, JSON.stringify(track)).toBeGreaterThanOrEqual(4);
            }
            OUT[`vertical-follow-${where}-${motion}`] = reads;
        });
    }, 30_000);
});

describe.each(["page", "shadow"] as const)("a horizontal run's ends under Reduce Motion, dark (%s root)", (where) => {
    it.each([1, 6])("opens flush on page %i", async (k) => {
        await onPage({ where, collapse: "open", motion: "reduce", width: 390, current: k, n: 6, vertical: false, scheme: "dark" }, async (page) => {
            await page.mouse.move(5, 5);
            const r = await runRest(page, false);
            OUT[`hends-rm-${where}-${k}`] = r;
            const j = judge(r, k, 6);
            expect(j.ok, j.why).toBe(true);
        });
    });
    it("eases from page 3 to the last and to the first", async () => {
        await onPage({ where, collapse: "open", motion: "reduce", width: 390, current: 3, n: 6, vertical: false, scheme: "dark" }, async (page) => {
            await page.mouse.move(5, 5);
            const r0 = await runRest(page, false);
            const j0 = judge(r0, 3, 6);
            expect(j0.ok, j0.why).toBe(true);
            const reads: unknown[] = [r0];
            for (const k of [6, 1]) {
                await page.evaluate(() => {
                    const w = window as unknown as { root: ParentNode; track: number[] };
                    const run = w.root.querySelector<HTMLElement>(".dock-run")!;
                    w.track = [];
                    const t0 = performance.now();
                    const tick = () => {
                        w.track.push(run.scrollLeft);
                        if (performance.now() - t0 < 900) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                });
                await page.evaluate((to) => (window as unknown as { setCurrent: (k: number) => void }).setCurrent(to), k);
                await page.waitForTimeout(1300);
                const track = await page.evaluate(() => (window as unknown as { track: number[] }).track);
                const r = await runRest(page, false);
                const values = [...new Set(track.map((x) => Math.round(x)))];
                reads.push({ k, r, steps: values.length, track: track.map((x) => Math.round(x)).slice(0, 30) });
                const j = judge(r, k, 6);
                expect(j.ok, j.why).toBe(true);
                expect(values.length, JSON.stringify(track)).toBeGreaterThanOrEqual(4);
            }
            OUT[`hends-rm-follow-${where}`] = reads;
        });
    }, 30_000);
});

describe.each(["page", "shadow"] as const)("a horizontal run near its ends (%s root)", (where) => {
    for (const scheme of ["light", "dark"] as const)
        it.each([2, 5])(`${scheme}: opens on page %i of six at 390 centred or flush, no blank past the reserve and a gap`, async (k) => {
            await onPage({ where, collapse: "open", motion: "no-preference", width: 390, current: k, n: 6, vertical: false, scheme }, async (page) => {
                await page.mouse.move(5, 5);
                const r = await runRest(page, false);
                OUT[`hnear-${where}-${scheme}-${k}`] = r;
                const j = judge(r, k, 6);
                expect(j.ok, j.why).toBe(true);
                expect(Math.max(r.start, r.end), j.why).toBeLessThanOrEqual(r.reserve + r.gap + 1);
            });
        });
});

describe.each(["page", "shadow"] as const)("the capsule under Reduce Motion (%s root)", (where) => {
    it.each([
        [1440, "light"],
        [390, "light"],
        [1440, "dark"],
        [390, "dark"],
    ] as const)("fades in over frames on the controls and on the plate's copies, at %i, %s", async (width, scheme) => {
        await onPage({ where, collapse: "closed", motion: "reduce", width, current: 2, n: 6, vertical: false, scheme }, async (page) => {
            await page.mouse.move(5, 5);
            const face = await page.evaluate(() => {
                const b = (window as unknown as { root: ParentNode }).root.querySelector('[data-testid="dock"]')!.getBoundingClientRect();
                return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
            });
            await page.evaluate(() => {
                const w = window as unknown as { root: ParentNode; seen: unknown[] };
                const dock = w.root.querySelector<HTMLElement>(".glass-dock")!;
                const strength = (el: Element) => {
                    let k = 1;
                    for (let node: Element | null = el; node && node !== dock.parentElement; node = node.parentElement) {
                        const style = getComputedStyle(node);
                        if (style.visibility === "hidden") return 0;
                        k *= Number(style.opacity);
                        const f = /opacity\(([^)]+)\)/.exec(style.filter)?.[1];
                        if (f) k *= Number.parseFloat(f) / (f.endsWith("%") ? 100 : 1);
                    }
                    return k;
                };
                w.seen = [];
                const t0 = performance.now();
                const tick = () => {
                    const seats = [...dock.querySelectorAll(".dock-capsule:not([data-copy]) [data-testid]")];
                    const real = dock.querySelector(".dock-capsule-plate:not([data-copy])");
                    const rb = real?.getBoundingClientRect();
                    const copies = [...dock.querySelectorAll("[data-copy]")].filter((el) => {
                        if (!rb || el.getAttribute("data-copy") === "hold") return false;
                        const b = el.getBoundingClientRect();
                        return Math.abs(b.left - rb.left) < 2 && Math.abs(b.top - rb.top) < 2 && Math.abs(b.width - rb.width) < 2 && Math.abs(b.height - rb.height) < 2;
                    });
                    w.seen.push({
                        t: Math.round(performance.now() - t0),
                        open: !dock.classList.contains("collapsed"),
                        seat: seats.length ? Math.min(...seats.map(strength)) : null,
                        plate: real ? strength(real) : null,
                        copies: copies.length,
                        copy: copies.length ? Math.max(...copies.map(strength)) : 0,
                    });
                    if (performance.now() - t0 < 900) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
            await page.mouse.move(face.x, face.y, { steps: 3 });
            await page.waitForTimeout(1100);
            const seen = (await page.evaluate(() => (window as unknown as { seen: unknown[] }).seen)) as {
                t: number; open: boolean; seat: number | null; plate: number | null; copies: number; copy: number;
            }[];
            OUT[`capsule-rm-${where}-${width}-${scheme}`] = seen.slice(Math.max(0, seen.findIndex((f) => f.open) - 2), seen.findIndex((f) => f.open) + 22);
            const open = seen.findIndex((f) => f.open);
            expect(open).toBeGreaterThanOrEqual(0);
            const after = seen.slice(open);
            const rest = after.at(-1)!.seat ?? 0;
            const between = after.filter((f) => (f.seat ?? 0) > 0.02 * rest && (f.seat ?? 0) < 0.98 * rest).length;
            expect(rest).toBeGreaterThan(0.5);
            expect(between, JSON.stringify(after.slice(0, 16))).toBeGreaterThanOrEqual(2);
            // The plate as the eye sees it: the real plate where shown, else its strongest copy.
            const plateSeen = after.map((f) => Math.max(f.plate ?? 0, f.copy));
            const pRest = plateSeen.at(-1)!;
            const pBetween = plateSeen.filter((p) => p > 0.02 * pRest && p < 0.98 * pRest).length;
            const steps = plateSeen.slice(1).map((p, i) => Math.abs(p - plateSeen[i]!));
            OUT[`capsule-rm-${where}-${width}-${scheme}-plate`] = { pRest, pBetween, maxStep: Math.max(...steps) };
            expect(pBetween, JSON.stringify(after.slice(0, 16))).toBeGreaterThanOrEqual(2);
        });
    }, 30_000);
});

describe.each(["page", "shadow"] as const)("a press held during a glide in a mounted dock (%s root)", (where) => {
    // [from, to, pressed]: twelve pages at 390; the page moves `aria-current` and the run glides;
    // 90 ms in (40 under Reduce Motion) the seat is pressed at the middle of what shows of it
    // and held 120 ms. Green when the click lands on the seat under the pointer at the down.
    const cases = [
        [6, 11, 5],
        [6, 11, 7],
        [6, 11, 8],
        [6, 2, 3],
        [6, 2, 4],
        [6, 2, 5],
        [1, 6, 2],
        [1, 6, 3],
        [1, 4, 2],
        [1, 4, 3],
        [1, 3, 2],
    ] as const;
    for (const motion of ["no-preference", "reduce"] as const)
        it.each(cases)(`${motion}: current %i to %i, seat %i pressed during the glide`, async (from, to, k) => {
            await onPage({ where, collapse: "open", motion, width: 390, current: from, n: 12, vertical: false }, async (page) => {
                await page.mouse.move(5, 5);
                const under = (x: number, y: number) =>
                    page.evaluate(([x, y]) => {
                        const root = (window as unknown as { root: Document | ShadowRoot }).root;
                        const run = root.querySelector<HTMLElement>(".dock-run.is-active")!;
                        const el = root.elementFromPoint(x, y);
                        const lefts = Object.fromEntries([...run.querySelectorAll<HTMLElement>("[data-page]")].map((a) => [a.dataset.page!, Math.round(a.getBoundingClientRect().left * 10) / 10]));
                        return { seat: el?.closest("[data-page]")?.getAttribute("data-page") ?? null, pos: run.scrollLeft, lefts };
                    }, [x, y] as const);
                await page.evaluate((t) => (window as unknown as { setCurrent: (k: number) => void }).setCurrent(t), to);
                await page.waitForTimeout(motion === "reduce" ? 40 : 90);
                const aim = await page.evaluate((k) => {
                    const root = (window as unknown as { root: Document | ShadowRoot }).root;
                    const run = root.querySelector<HTMLElement>(".dock-run.is-active")!;
                    const port = run.getBoundingClientRect();
                    const b = run.querySelector<HTMLElement>(`[data-page="${k}"]`)!.getBoundingClientRect();
                    const l = Math.max(b.left, port.left + 6);
                    const r = Math.min(b.right, port.right - 6);
                    return r - l < 16 ? null : { x: (l + r) / 2, y: port.top + port.height / 2 };
                }, k);
                if (!aim) {
                    OUT[`pressglide-${where}-${motion}-${from}-${to}-${k}`] = "n/a: the seat does not show";
                    return;
                }
                await page.mouse.move(aim.x, aim.y);
                await page.mouse.down();
                const down = await under(aim.x, aim.y);
                await page.waitForTimeout(120);
                const up = await under(aim.x, aim.y);
                await page.mouse.up();
                await page.waitForTimeout(1300);
                const clicks = await page.evaluate(() => (window as unknown as { clicks: number[] }).clicks);
                const shift = down.seat === null ? null : up.lefts[down.seat]! - down.lefts[down.seat]!;
                const res = { down: down.seat, up: up.seat, runMoved: up.pos - down.pos, seatShift: shift, clicks };
                OUT[`pressglide-${where}-${motion}-${from}-${to}-${k}`] = res;
                if (down.seat === null) return;
                expect(clicks, JSON.stringify(res)).toEqual([Number(down.seat)]);
            });
        }, 30_000);
});

const folded = (page: Page) =>
    page.evaluate(() => (window as unknown as { root: ParentNode }).root.querySelector(".glass-dock")!.classList.contains("collapsed"));
const dark = (page: Page) => page.evaluate(() => document.documentElement.classList.contains("dark"));
async function foldsWithin(page: Page, ms: number) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
        if (await folded(page)) return true;
        await page.waitForTimeout(50);
    }
    return false;
}
async function press(page: Page) {
    await page.mouse.down();
    await page.waitForTimeout(70);
    await page.mouse.up();
}
function centreOf(page: Page, sel: string) {
    return page.evaluate((s) => {
        const b = (window as unknown as { root: ParentNode }).root.querySelector(s)!.getBoundingClientRect();
        return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
    }, sel);
}

describe.each(["page", "shadow"] as const)("presence (%s root)", (where) => {
    it.each([1440, 390])("a theme turn leaves the dock open, and a real leave after it still folds it, at %i", async (width) => {
        await onPage({ where, collapse: "open", motion: "no-preference", width, current: 2, n: 6, vertical: false }, async (page) => {
            await page.mouse.move(5, 5);
            const t = await centreOf(page, '[data-testid="theme"]');
            await page.mouse.move(t.x, t.y, { steps: 4 });
            await page.waitForTimeout(300);
            await press(page);
            const stayed1 = !(await foldsWithin(page, 1600));
            const d1 = await dark(page);
            await press(page);
            const stayed2 = !(await foldsWithin(page, 1600));
            const d2 = await dark(page);
            await page.mouse.move(5, 5, { steps: 6 });
            const t0 = Date.now();
            const foldsAfterLeave = await foldsWithin(page, 7000);
            OUT[`theme-${where}-${width}`] = { stayed1, d1, stayed2, d2, foldsAfterLeave, foldMs: Date.now() - t0 };
            expect(stayed1).toBe(true);
            expect(d1).toBe(true);
            expect(stayed2).toBe(true);
            expect(d2).toBe(false);
            expect(foldsAfterLeave, "a real leave after the turns still folds the dock").toBe(true);
        });
    }, 30_000);

    it("a press on a page seat, then a real leave, still folds the dock", async () => {
        await onPage({ where, collapse: "open", motion: "no-preference", width: 1440, current: 2, n: 6, vertical: false }, async (page) => {
            await page.mouse.move(5, 5);
            const s = await centreOf(page, '[data-page="4"]');
            await page.mouse.move(s.x, s.y, { steps: 4 });
            await page.waitForTimeout(300);
            await press(page);
            await page.waitForTimeout(400);
            await page.mouse.move(5, 5, { steps: 6 });
            const t0 = Date.now();
            const f = await foldsWithin(page, 7000);
            OUT[`press-leave-${where}`] = { folds: f, ms: Date.now() - t0 };
            expect(f).toBe(true);
        });
    }, 30_000);
});
