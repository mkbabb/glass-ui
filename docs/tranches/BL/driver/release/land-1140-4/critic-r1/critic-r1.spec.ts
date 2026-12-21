// The critic's reads of part 4's cure (untracked, this tree only). Each records; the
// asserts are the claims the record makes.
import { expect, test, type Page } from "@playwright/test";
import { exitOf, gotoReady, isPhone, markFilm, pressOn, startFilm, stopFilm } from "./release-11-1-1/film";

const HARNESS = "/tests-visual/release-11-1-1/exits-harness.html";
const SEL = '[data-testid="x-select"]';
const CONTENT = '[data-testid="x-select-content"]';

async function open(page: Page, project: string, query: string): Promise<void> {
    await gotoReady(page, `${HARNESS}${query}`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
    await pressOn(page, project, SEL);
    await page.locator(`${CONTENT}[data-state="open"]`).waitFor();
    await page.waitForTimeout(700);
}

/** Samples the list's plate on every frame for `ms` after `act` runs in the page. */
async function sample(page: Page, act: () => Promise<void>, ms: number) {
    await page.evaluate((content) => {
        const rgba = (c: string) => {
            const cv = document.createElement("canvas");
            cv.width = cv.height = 1;
            const g = cv.getContext("2d")!;
            g.fillStyle = c;
            g.fillRect(0, 0, 1, 1);
            return g.getImageData(0, 0, 1, 1).data[3] / 255;
        };
        const w = window as unknown as { __s: unknown[]; __stop: boolean };
        w.__s = [];
        w.__stop = false;
        const t0 = performance.now();
        const tick = () => {
            if (w.__stop) return;
            const el = document.querySelector(content);
            if (el) {
                const cs = getComputedStyle(el);
                w.__s.push({
                    t: Math.round(performance.now() - t0),
                    plate: el.getAttribute("data-plate"),
                    form: el.getAttribute("data-form"),
                    state: el.getAttribute("data-state"),
                    a: Math.round(rgba(cs.backgroundColor) * 1000) / 1000,
                    bf: cs.backdropFilter || (cs as unknown as { webkitBackdropFilter: string }).webkitBackdropFilter,
                    vw: innerWidth,
                });
            } else w.__s.push({ t: Math.round(performance.now() - t0), gone: true });
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, CONTENT);
    await page.waitForTimeout(100);
    await act();
    await page.waitForTimeout(ms);
    return page.evaluate(() => {
        const w = window as unknown as { __s: Array<Record<string, unknown>>; __stop: boolean };
        w.__stop = true;
        return w.__s;
    });
}

/** The largest change of the fill's alpha between two consecutive frames. */
const worstStep = (s: Array<Record<string, unknown>>) => {
    let worst = 0;
    for (let i = 1; i < s.length; i++) {
        if (typeof s[i].a !== "number" || typeof s[i - 1].a !== "number") continue;
        worst = Math.max(worst, Math.abs((s[i].a as number) - (s[i - 1].a as number)));
    }
    return Math.round(worst * 1000) / 1000;
};

for (const list of ["short", "long"] as const) {
    test(`critic · a ${list} phone list turned to landscape while open`, async ({ page }, info) => {
        test.skip(!isPhone(info.project.name), "phone");
        await open(page, info.project.name, list === "long" ? "?long=1" : "");
        const s = await sample(page, () => page.setViewportSize({ width: 844, height: 390 }), 900);
        const first = s[0];
        const last = s[s.length - 1];
        console.log(`CRITIC rotate ${list} ${info.project.name}: first ${JSON.stringify(first)} last ${JSON.stringify(last)} worst alpha step ${worstStep(s)} frames ${s.length}`);
        await info.attach("rotate", { body: JSON.stringify(s), contentType: "application/json" });
    });
}

test("critic · a short phone list under reduced motion opens and leaves on one plate", async ({ page }, info) => {
    test.skip(!isPhone(info.project.name), "phone");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await gotoReady(page, HARNESS);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
    await startFilm(page, CONTENT);
    await pressOn(page, info.project.name, SEL);
    await page.locator(`${CONTENT}[data-state="open"]`).waitFor();
    const opening = await stopFilm(page, 700);
    const shown = opening.frames.filter((f) => f.present);
    const plate = await page.locator(CONTENT).getAttribute("data-plate");
    await startFilm(page, CONTENT);
    await markFilm(page);
    await page.keyboard.press("Escape");
    const film = await stopFilm(page, 900);
    const { rest, exit, gone } = exitOf(film);
    const report = {
        plate,
        open: shown.map((f) => [Math.round(f.t), f.bf, f.bg, f.op]),
        exit: exit.map((f) => [Math.round(f.t - film.mark), f.bf, f.bg, f.op]),
    };
    console.log(`CRITIC reduce ${info.project.name}: ${JSON.stringify(report)}`);
    await info.attach("reduce", { body: JSON.stringify(report), contentType: "application/json" });
    expect(gone).toBe(true);
    for (const f of shown) {
        expect(f.bf, "open: one backdrop").toBe(shown[shown.length - 1].bf);
        expect(f.bg, "open: one fill").toBe(shown[shown.length - 1].bg);
    }
    for (const f of exit) {
        expect(f.bf, "exit: one backdrop").toBe(rest.bf);
        expect(f.bg, "exit: one fill").toBe(rest.bg);
    }
});

for (const list of ["short", "long"] as const) {
    test(`critic · a ${list} phone list as the site turns the opaque switch on`, async ({ page }, info) => {
        test.skip(!isPhone(info.project.name), "phone");
        await open(page, info.project.name, list === "long" ? "?long=1" : "");
        const s = await sample(page, () => page.evaluate(() => document.documentElement.setAttribute("data-glass", "opaque")), 700);
        console.log(`CRITIC flip ${list} ${info.project.name}: first ${JSON.stringify(s[0])} last ${JSON.stringify(s[s.length - 1])} worst alpha step ${worstStep(s)} frames ${s.length}`);
        await info.attach("flip", { body: JSON.stringify(s), contentType: "application/json" });
    });
}

// ── the demo's live grounds: each short Select a substrate page or the configurator shows ──
async function contrast(page: Page, row: string): Promise<number> {
    const { PNG } = await import("pngjs");
    const ink = await page.evaluate((row) => {
        const el = document.querySelector(row)!;
        const cv = document.createElement("canvas");
        cv.width = cv.height = 1;
        const g = cv.getContext("2d")!;
        g.fillStyle = getComputedStyle(el).color;
        g.fillRect(0, 0, 1, 1);
        return Array.from(g.getImageData(0, 0, 1, 1).data);
    }, row);
    const style = await page.addStyleTag({ content: `${row}, ${row} * { color: transparent !important; } ${row} svg { visibility: hidden !important; }` });
    await page.waitForTimeout(100);
    const box = (await page.locator(row).boundingBox())!;
    const shot = PNG.sync.read(await page.screenshot({ clip: { x: box.x + 4, y: box.y + 4, width: box.width - 8, height: box.height - 8 } }));
    await style.evaluate((s) => s.remove());
    const lum = (r: number, g: number, b: number) => {
        const f = (v: number) => {
            const c = v / 255;
            return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const li = lum(ink[0], ink[1], ink[2]);
    let ratio = Infinity;
    for (let i = 0; i < shot.data.length; i += 4) {
        const lp = lum(shot.data[i], shot.data[i + 1], shot.data[i + 2]);
        ratio = Math.min(ratio, (Math.max(li, lp) + 0.05) / (Math.min(li, lp) + 0.05));
    }
    return Math.round(ratio * 100) / 100;
}

for (const route of ["/substrates/aurora", "/substrates/blob", "/substrates/constellation", "/substrates/fourier-field", "/containers/configurator"]) {
    for (const scheme of ["light", "dark"] as const) {
        test(`critic · live ground ${route} · ${scheme}`, async ({ page }, info) => {
            test.skip(info.project.name !== "chromium-phone", "Chromium paints the blur");
            await page.emulateMedia({ colorScheme: scheme });
            await page.addInitScript((s) => {
                try {
                    localStorage.setItem("vueuse-color-scheme", s);
                } catch {}
            }, scheme);
            await gotoReady(page, route);
            await page.locator("main").first().waitFor({ timeout: 20_000 });
            await page.waitForTimeout(2500);
            const triggers = page.locator('[role="combobox"]:visible');
            const n = Math.min(await triggers.count(), 3);
            const out: unknown[] = [];
            for (let k = 0; k < n; k++) {
                await triggers.nth(k).evaluate((el) => el.setAttribute("data-critic-trigger", ""));
                await pressOn(page, info.project.name, "[data-critic-trigger]");
                const content = page.locator('[data-slot="select-content"][data-state="open"]').first();
                await content.waitFor({ timeout: 6000 });
                await page.waitForTimeout(700);
                await page.keyboard.press("ArrowDown");
                await page.waitForTimeout(250);
                const meta = await page.evaluate(() => {
                    const el = [...document.querySelectorAll('[data-slot="select-content"]')].find((e) => e.getAttribute("data-state") === "open")!;
                    const opts = [...el.querySelectorAll('[role="option"]')];
                    opts.forEach((o, i) => o.setAttribute("data-critic-row", String(i)));
                    const cs = getComputedStyle(el);
                    const cv = document.createElement("canvas");
                    cv.width = cv.height = 1;
                    const g = cv.getContext("2d")!;
                    g.fillStyle = cs.backgroundColor;
                    g.fillRect(0, 0, 1, 1);
                    return { n: opts.length, hi: opts.findIndex((o) => o.hasAttribute("data-highlighted")), plate: el.getAttribute("data-plate"), form: el.getAttribute("data-form"), a: Math.round((g.getImageData(0, 0, 1, 1).data[3] / 255) * 1000) / 1000, bf: cs.backdropFilter, dark: document.documentElement.classList.contains("dark") };
                });
                const rows = [meta.hi, meta.hi === 0 ? 1 : 0].filter((i) => i >= 0 && i < meta.n);
                const ratios = [];
                for (const i of rows) ratios.push(await contrast(page, `[data-critic-row="${i}"]`));
                out.push({ ...meta, ratios });
                await page.keyboard.press("Escape");
                await page.waitForTimeout(700);
                await page.locator("[data-critic-trigger]").evaluate((el) => el.removeAttribute("data-critic-trigger"));
                await page.evaluate(() => document.querySelectorAll("[data-critic-row]").forEach((e) => e.removeAttribute("data-critic-row")));
            }
            console.log(`CRITIC ground ${route} ${scheme}: ${JSON.stringify(out)}`);
            await info.attach("ground", { body: JSON.stringify(out), contentType: "application/json" });
        });
    }
}
