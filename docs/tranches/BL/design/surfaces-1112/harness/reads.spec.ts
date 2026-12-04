// The surfaces lane's computed and painted reads: rows 67, 200, 218, 65 and 207.
import { expect, test, type Page } from "@playwright/test";
import { PNG } from "pngjs";

const PAGE = "/tests-visual/surfaces/reads.html";

async function load(page: Page, query: string): Promise<void> {
    await page.goto(`${PAGE}?${query}`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
}

const radius = (page: Page, sel: string) =>
    page.locator(sel).first().evaluate((el) => getComputedStyle(el).borderTopLeftRadius);

test("reads · row 67 · the Dialog's corner, a nested Card and a bare plate", async ({ page }, info) => {
    await load(page, "case=dialog");
    await page.locator('[data-slot="dialog-content"][data-state="open"]').waitFor();
    await page.waitForTimeout(800);
    const read = {
        project: info.project.name,
        plate: await radius(page, '[data-slot="dialog-content"]'),
        card: await radius(page, '[data-testid="card"]'),
        quiet: await radius(page, '[data-testid="quiet"]'),
    };
    console.log("READ r67-dialog", JSON.stringify(read));
    expect(read.plate, JSON.stringify(read)).toBe("24px");
    expect(read.card, JSON.stringify(read)).toBe("16px");
});

test("reads · row 67 · CommandDialog's corner", async ({ page }, info) => {
    await load(page, "case=command");
    await page.locator('[data-slot="dialog-content"][data-state="open"]').waitFor();
    await page.waitForTimeout(800);
    const read = { project: info.project.name, plate: await radius(page, '[data-slot="dialog-content"]') };
    console.log("READ r67-command", JSON.stringify(read));
    expect(read.plate, JSON.stringify(read)).toBe("24px");
});

// WCAG relative luminance and contrast, on 0..255 sRGB.
function lum([r, g, b]: number[]): number {
    const f = (c: number) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r!) + 0.7152 * f(g!) + 0.0722 * f(b!);
}
const contrast = (a: number[], b: number[]) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x! + 0.05) / (y! + 0.05);
};

for (const dark of ["0", "1"])
    test(`reads · row 200 · CardDescription's ink on a resting plate · ${dark === "1" ? "dark" : "light"}`, async ({ page }, info) => {
        await load(page, `case=card&dark=${dark}`);
        await page.waitForTimeout(600);
        const box = (await page.locator('[data-slot="card-content"]').boundingBox())!;
        const shot = PNG.sync.read(
            await page.screenshot({ clip: { x: box.x + 16, y: box.y + 24, width: 40, height: 40 } }),
        );
        const sum = [0, 0, 0];
        for (let i = 0; i < shot.data.length; i += 4) for (let c = 0; c < 3; c++) sum[c]! += shot.data[i + c]!;
        const n = shot.data.length / 4;
        const plate = sum.map((v) => Math.round(v / n));
        // The ink as painted over that plate: its computed colour composited on a 1 × 1 canvas.
        const ink = await page.locator('[data-testid="desc"]').evaluate((el, under) => {
            const c = document.createElement("canvas");
            c.width = c.height = 1;
            const x = c.getContext("2d")!;
            x.fillStyle = `rgb(${under.join(",")})`;
            x.fillRect(0, 0, 1, 1);
            x.fillStyle = getComputedStyle(el).color;
            x.fillRect(0, 0, 1, 1);
            return [...x.getImageData(0, 0, 1, 1).data.slice(0, 3)];
        }, plate);
        const color = await page.locator('[data-testid="desc"]').evaluate((el) => getComputedStyle(el).color);
        const read = { project: info.project.name, dark, color, ink, plate, ratio: +contrast(ink, plate).toFixed(2) };
        console.log("READ r200", JSON.stringify(read));
        expect(read.ratio, JSON.stringify(read)).toBeGreaterThanOrEqual(4.5);
    });

test("reads · row 218 · the dark shadow's colour", async ({ page }, info) => {
    await load(page, "case=shadow&dark=1");
    await page.waitForTimeout(300);
    const cast = await page.locator('[data-testid="cast"]').evaluate((el) => getComputedStyle(el).boxShadow);
    console.log("READ r218", JSON.stringify({ project: info.project.name, cast }));
    expect(cast).not.toBe("none");
});

type Box = { t: number; x: number; y: number; w: number; h: number };

async function filmOpen(page: Page, ms: number): Promise<Box[]> {
    await page.evaluate(() => {
        const w = window as unknown as { __film: { stop: boolean; frames: Box[]; t0: number } };
        w.__film = { stop: false, frames: [], t0: performance.now() };
        const tick = (now: number) => {
            const el = document.querySelector('[data-testid="s-content"]');
            if (el) {
                const r = el.getBoundingClientRect();
                const round = (v: number) => Math.round(v * 10) / 10;
                w.__film.frames.push({ t: Math.round(now - w.__film.t0), x: round(r.left), y: round(r.top), w: round(r.width), h: round(r.height) });
            }
            if (!w.__film.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
    await page.locator('[data-testid="s-open"]').click();
    await page.waitForTimeout(ms);
    return page.evaluate(() => {
        const f = (window as unknown as { __film: { stop: boolean; frames: Box[] } }).__film;
        f.stop = true;
        return f.frames;
    });
}

for (const [side, tall, vw, vh] of [
    ["right", "0", 0, 0],
    ["bottom", "0", 0, 0],
    ["bottom", "1", 360, 740],
] as const)
    test(`reads · rows 65 and 207 · the ${side} slide${tall === "1" ? " (tall, 360 x 740)" : ""} lands without passing its rest`, async ({ page }, info) => {
        if (vw) await page.setViewportSize({ width: vw, height: vh });
        await load(page, `case=slide&side=${side}&tall=${tall}`);
        await page.waitForTimeout(300);
        const frames = await filmOpen(page, 1400);
        const rest = frames.at(-1)!;
        // Past rest is toward the open side: left of rest for a right sheet, above it for a bottom one.
        const past = side === "right" ? Math.max(0, ...frames.map((f) => rest.x - f.x)) : Math.max(0, ...frames.map((f) => rest.y - f.y));
        const topMin = Math.min(...frames.map((f) => f.y));
        // Row 71: the region inside the capped sheet scrolls, and reaches its last row.
        const region = await page.locator('[data-slot="sheet-content-region"]').evaluate((el) => {
            const before = el.scrollTop;
            el.scrollTop = el.scrollHeight;
            const r = { overflowY: getComputedStyle(el).overflowY, scrollHeight: Math.round(el.scrollHeight), clientHeight: Math.round(el.clientHeight), scrolled: Math.round(el.scrollTop - before) };
            el.scrollTop = before;
            return r;
        });
        const read = { project: info.project.name, side, tall, rest, past: +past.toFixed(1), topMin, region, frames: frames.length };
        console.log("READ r65", JSON.stringify(read));
        expect(read.past, `past rest ${JSON.stringify(read)}`).toBeLessThan(1);
        if (tall === "1") {
            expect(topMin, `the top edge stays on the screen ${JSON.stringify(read)}`).toBeGreaterThanOrEqual(0);
            expect(region.scrolled, `the region scrolls ${JSON.stringify(read)}`).toBeGreaterThan(0);
        }
    });

// Ports' routed "a Sheet sampling twice": the glass sheet's plate takes no backdrop sample of
// its own beside the graded band (`glass-graded-halo`), which is the sheet's one sampler.
test("reads · a glass sheet samples the page once", async ({ page }, info) => {
    await load(page, "case=slide&side=right&tall=0&stripes=1");
    await page.locator('[data-testid="s-open"]').click();
    await page.locator('[data-slot="sheet-content"][data-state="open"]').waitFor();
    await page.waitForTimeout(1200);
    const filters = await page.evaluate(() => {
        const read = (sel: string) => {
            const el = document.querySelector(sel);
            if (!el) return null;
            const s = getComputedStyle(el);
            return { filter: s.backdropFilter || (s as unknown as Record<string, string>).webkitBackdropFilter };
        };
        return { plate: read('[data-slot="sheet-content"]'), band: read('[data-slot="glass-graded-halo"]') };
    });
    // The stripes' contrast through the plate, 200 px in from its viewport-facing edge.
    const box = (await page.locator('[data-slot="sheet-content"]').boundingBox())!;
    const shot = PNG.sync.read(await page.screenshot({ clip: { x: box.x + 200, y: box.y + box.height - 60, width: 48, height: 1 } }));
    const ls: number[] = [];
    for (let i = 0; i < shot.data.length; i += 4) ls.push(0.2126 * shot.data[i]! + 0.7152 * shot.data[i + 1]! + 0.0722 * shot.data[i + 2]!);
    const amp = +(Math.max(...ls) - Math.min(...ls)).toFixed(1);
    const read = { project: info.project.name, ...filters, amp };
    console.log("READ sampler", JSON.stringify(read));
    expect(read.plate?.filter, JSON.stringify(read)).toBe("none");
    expect(read.band?.filter, JSON.stringify(read)).not.toBe("none");
});
