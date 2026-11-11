// handmark-rule.spec.ts — U/OW glass-type-mark (the third marks proposal, provisional).
// The live witness for the rule, the band, the stillness and the draw, on the demo route
// with the global cascade loaded, plus the IBM Plex Sans file delivery. Each measurement
// is read independently of the component's own arithmetic: the baseline from an
// inline-block probe set on it, the glyph ink from a screenshot with the mark hidden.
//
// MARK_OUT names a durable directory for the frame strip and the captures; MARK_TAG
// labels them ("after" by default, "before" for a run against the old mark).

import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

const ROUTE = "/motion/handmark";
const OUT = process.env.MARK_OUT ?? "";
const TAG = process.env.MARK_TAG ?? "after";
const BEFORE = TAG === "before";
if (OUT) mkdirSync(OUT, { recursive: true });

async function open(page: Page, dark: boolean, viewport = { width: 1280, height: 900 }) {
    await page.setViewportSize(viewport);
    await page.goto(ROUTE, { waitUntil: "networkidle" });
    await page.evaluate((d) => document.documentElement.classList.toggle("dark", d), dark);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('[data-story="plex"]').scrollIntoViewIfNeeded();
    // the fonts.ready re-measure, the in-view draw and its present clock all resolve.
    await page.waitForTimeout(1600);
}

interface Read {
    text: Array<{ left: number; right: number; top: number; bottom: number }>;
    ink: Array<{ left: number; right: number; top: number; bottom: number }>;
    pieces: number[];
    baseline: number;
    fs: number;
}

/** The text's line rects, the ink's per-line boxes and the baseline, read in the page. */
async function readMark(page: Page, selector: string): Promise<Read> {
    return page.locator(selector).first().evaluate((host) => {
        const lines: Array<{ left: number; right: number; top: number; bottom: number }> = [];
        const walk = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        for (let n = walk.nextNode(); n; n = walk.nextNode()) {
            if (!(n.textContent ?? "").trim() || n.parentElement?.closest("svg")) continue;
            range.selectNodeContents(n);
            for (const r of Array.from(range.getClientRects())) {
                const row = lines.find((q) => Math.abs(q.top - r.top) < r.height / 2);
                if (row) {
                    row.left = Math.min(row.left, r.left);
                    row.right = Math.max(row.right, r.right);
                } else lines.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
            }
        }
        const inks = Array.from(host.querySelectorAll<SVGPathElement>("path.hm-ink"));
        const ink = inks.map((p) => {
            const b = p.getBoundingClientRect();
            return { left: b.left, right: b.right, top: b.top, bottom: b.bottom };
        });
        const pieces = inks.map((p) => ((p.getAttribute("d") ?? "").match(/M/g) ?? []).length);
        // The baseline, independently: a zero-size inline-block sits ON it.
        // It goes inside the first word, under nowrap, so it cannot fall to another line.
        const first = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
        let word: Text | null = null;
        for (let n = first.nextNode(); n; n = first.nextNode()) {
            if ((n.textContent ?? "").trim()) {
                word = n as Text;
                break;
            }
        }
        const probe = document.createElement("span");
        probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
        const parent = word!.parentNode!;
        const lead = (word!.textContent ?? "").search(/\S/);
        const one = word!.splitText(lead);
        one.splitText(2);
        const two = one.splitText(1);
        const keep = document.createElement("span");
        keep.style.whiteSpace = "nowrap";
        parent.insertBefore(keep, one);
        keep.append(one, probe, two);
        const baseline = probe.getBoundingClientRect().bottom;
        parent.insertBefore(one, keep);
        parent.insertBefore(two, keep);
        keep.remove();
        parent.normalize();
        return { text: lines, ink, pieces, baseline, fs: parseFloat(getComputedStyle(host).fontSize) };
    });
}

test.describe("IBM Plex Sans ships as files", () => {
    test("a page linking styles/font-files loads Plex upright and italic", async ({ page }) => {
        await page.goto("/", { waitUntil: "domcontentloaded" });
        const faces = await page.evaluate(async () => {
            document.head.innerHTML = '<link rel="stylesheet" href="/dist/styles/font-files.css">';
            await new Promise((r) => (document.querySelector("link") as HTMLLinkElement).addEventListener("load", r));
            await document.fonts.load('16px "IBM Plex Sans"');
            await document.fonts.load('italic 16px "IBM Plex Sans"');
            return Array.from(document.fonts)
                .filter((f) => f.family.replace(/"/g, "") === "IBM Plex Sans" && f.status === "loaded")
                .map((f) => f.style);
        });
        expect(faces).toContain("normal");
        expect(faces).toContain("italic");
    });
});

test.describe("the rule is set with the type", () => {
    for (const dark of [false, true]) {
        const mode = dark ? "dark" : "light";
        test(`Plex headings at 28, 42 and 64 px (${mode})`, async ({ page }) => {
            test.skip(BEFORE, "the old mark is captured, not judged");
            await open(page, dark);
            for (const [size, t] of [
                ["28", 2],
                ["42", 3],
                ["64", 5],
            ] as const) {
                const r = await readMark(page, `[data-story="plex"] [data-size="${size}"] .hm`);
                expect(r.ink, `${size}px: one rule`).toHaveLength(1);
                const ink = r.ink[0];
                const text = r.text[0];
                expect(Math.abs(ink.left - text.left), `${size}px left`).toBeLessThanOrEqual(0.5);
                expect(Math.abs(ink.right - text.right), `${size}px right`).toBeLessThanOrEqual(0.5);
                expect(ink.bottom - ink.top, `${size}px thickness`).toBeCloseTo(t, 1);
                // Snapped: the rule's top lands on a device pixel row (dpr 1 here).
                expect(Math.abs(ink.top - Math.round(ink.top)), `${size}px snap`).toBeLessThanOrEqual(0.02);
                const seat = r.baseline + 0.14 * r.fs;
                expect(Math.abs(ink.top - seat), `${size}px seat`).toBeLessThanOrEqual(0.5);
            }
            if (OUT) {
                await page.locator('[data-story="plex"]').screenshot({ path: `${OUT}/plex-${mode}-${TAG}.png` });
            }
        });

        test(`under "school year" the rule breaks clear of the y (${mode})`, async ({ page }) => {
            test.skip(BEFORE, "the old mark is captured, not judged");
            await open(page, dark);
            const host = page.locator('[data-story="plex"] [data-size="28"] .hm').first();
            const r = await readMark(page, '[data-story="plex"] [data-size="28"] .hm');
            expect(r.pieces[0], "the rule is broken around the descender").toBeGreaterThanOrEqual(2);
            // Two captures of the same box: the rule alone, and the glyphs alone.
            const box = (await host.boundingBox())!;
            const clip = { x: box.x - 4, y: box.y, width: box.width + 8, height: box.height + 8 };
            await page.addStyleTag({ content: ".x-text-off .hm { color: transparent !important }" });
            await page.evaluate(() => document.body.classList.add("x-text-off"));
            const rule = await page.screenshot({ clip });
            await page.evaluate(() => document.body.classList.remove("x-text-off"));
            await page.addStyleTag({ content: ".x-mark-off .hm-reveal { visibility: hidden !important }" });
            await page.evaluate(() => document.body.classList.add("x-mark-off"));
            const glyph = await page.screenshot({ clip });
            await page.evaluate(() => document.body.classList.remove("x-mark-off"));
            const blank = await (async () => {
                await page.addStyleTag({
                    content: ".x-all-off .hm { color: transparent !important } .x-all-off .hm-reveal { visibility: hidden !important }",
                });
                await page.evaluate(() => document.body.classList.add("x-all-off"));
                const b = await page.screenshot({ clip });
                await page.evaluate(() => document.body.classList.remove("x-all-off"));
                return b;
            })();
            const verdict = await page.evaluate(
                async ([a, b, c]) => {
                    const load = async (b64: string) => {
                        const img = new Image();
                        img.src = `data:image/png;base64,${b64}`;
                        await img.decode();
                        const cv = document.createElement("canvas");
                        cv.width = img.width;
                        cv.height = img.height;
                        const ctx = cv.getContext("2d")!;
                        ctx.drawImage(img, 0, 0);
                        return { w: img.width, h: img.height, d: ctx.getImageData(0, 0, img.width, img.height).data };
                    };
                    const [R, G, B] = await Promise.all([load(a), load(b), load(c)]);
                    const diff = (X: typeof R, i: number) =>
                        Math.abs(X.d[i] - B.d[i]) + Math.abs(X.d[i + 1] - B.d[i + 1]) + Math.abs(X.d[i + 2] - B.d[i + 2]);
                    const ruleAt = (x: number, y: number) => diff(R, (y * R.w + x) * 4) > 40;
                    const glyphAt = (x: number, y: number) => diff(G, (y * G.w + x) * 4) > 40;
                    let rows: number[] = [];
                    for (let y = 0; y < R.h; y++) for (let x = 0; x < R.w; x++) if (ruleAt(x, y)) rows.push(y);
                    rows = [...new Set(rows)];
                    const top = Math.min(...rows);
                    const bottom = Math.max(...rows);
                    let touching = 0;
                    let tight = 0;
                    for (let y = top; y <= bottom; y++) {
                        for (let x = 0; x < R.w; x++) {
                            if (!ruleAt(x, y)) continue;
                            if (glyphAt(x, y)) touching++;
                            // one CSS px of clear ground on either side, in the rule's rows.
                            for (const dx of [-1, 1]) {
                                const xx = x + dx;
                                if (xx >= 0 && xx < R.w && glyphAt(xx, y) && !ruleAt(xx, y)) tight++;
                            }
                        }
                    }
                    return { touching, tight, rows: bottom - top + 1 };
                },
                [rule.toString("base64"), glyph.toString("base64"), blank.toString("base64")],
            );
            expect(verdict.rows).toBeGreaterThan(0);
            expect(verdict.touching, "a rule pixel touches glyph ink").toBe(0);
            expect(verdict.tight, "less than 1 px of clear ground beside the descender").toBe(0);
            if (OUT) writeFileSync(`${OUT}/school-year-gap-${mode}.json`, JSON.stringify(verdict, null, 2));
        });

        test(`a wrapped phrase has one rule per line, each its line's width (${mode})`, async ({ page }) => {
            test.skip(BEFORE, "the old mark is captured, not judged");
            await open(page, dark);
            const r = await readMark(page, '[data-story="plex"] [data-wrap] .hm');
            expect(r.text.length).toBe(2);
            expect(r.ink).toHaveLength(2);
            r.ink.forEach((ink, i) => {
                expect(Math.abs(ink.left - r.text[i].left)).toBeLessThanOrEqual(0.5);
                expect(Math.abs(ink.right - r.text[i].right)).toBeLessThanOrEqual(0.5);
            });
        });

        test(`the band is flat, 0.42em, its text legible (${mode})`, async ({ page }) => {
            test.skip(BEFORE, "the old mark is captured, not judged");
            await open(page, dark);
            const r = await readMark(page, '[data-story="plex"] [data-band] .hm');
            const ink = r.ink[0];
            expect(Math.abs(ink.bottom - ink.top - 0.42 * r.fs)).toBeLessThanOrEqual(0.5);
            expect(Math.abs(ink.bottom - (r.baseline + 0.12 * r.fs))).toBeLessThanOrEqual(0.5);
            const contrast = await page
                .locator('[data-story="plex"] [data-band] .hm')
                .first()
                .evaluate((host) => {
                    const card = host.closest(".bg-card") as HTMLElement;
                    const path = host.querySelector("path.hm-ink") as SVGPathElement;
                    const cv = document.createElement("canvas");
                    cv.width = cv.height = 1;
                    const ctx = cv.getContext("2d", { willReadFrequently: true })!;
                    const rgba = (c: string) => {
                        ctx.clearRect(0, 0, 1, 1);
                        ctx.fillStyle = "#000";
                        ctx.fillStyle = c;
                        ctx.fillRect(0, 0, 1, 1);
                        return Array.from(ctx.getImageData(0, 0, 1, 1).data);
                    };
                    const ground = rgba(getComputedStyle(card).backgroundColor);
                    const band = rgba(getComputedStyle(path).fill);
                    const text = rgba(getComputedStyle(host).color);
                    // The band composited over its card.
                    const a = band[3] / 255;
                    const over = [0, 1, 2].map((i) => band[i] * a + ground[i] * (1 - a));
                    const lum = (c: number[]) => {
                        const [r, g, b] = c.slice(0, 3).map((v) => {
                            const s = v / 255;
                            return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
                        });
                        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
                    };
                    const [hi, lo] = [lum(text), lum(over)].sort((x, y) => y - x);
                    return (hi + 0.05) / (lo + 0.05);
                });
            expect(contrast, "marked text against the band").toBeGreaterThanOrEqual(4.5);
        });
    }
});

test.describe("the mark holds still", () => {
    test.beforeEach(async ({ page }) => {
        // Record every scroll listener registered from HandMark's own module.
        await page.addInitScript(() => {
            const w = window as unknown as { __hmScroll: number };
            w.__hmScroll = 0;
            const add = EventTarget.prototype.addEventListener;
            EventTarget.prototype.addEventListener = function (type: string, ...rest: unknown[]) {
                if (type === "scroll" && /HandMark/.test(new Error().stack ?? "")) w.__hmScroll++;
                return (add as (...a: unknown[]) => void).call(this, type, ...rest);
            } as typeof EventTarget.prototype.addEventListener;
        });
    });

    test("no scroll listener, a constant offset over 30 scroll frames, no hover or press motion", async ({ page }) => {
        test.skip(BEFORE, "the old mark is captured, not judged");
        await open(page, false, { width: 1280, height: 700 });
        expect(await page.evaluate(() => (window as unknown as { __hmScroll: number }).__hmScroll)).toBe(0);

        const offsets = await page.locator('[data-story="plex"] [data-size="42"] .hm').first().evaluate(async (host) => {
            const out: number[] = [];
            const read = () => {
                const ink = host.querySelector("path.hm-ink")!.getBoundingClientRect().top;
                return ink - host.getBoundingClientRect().top;
            };
            for (let i = 0; i < 30; i++) {
                window.scrollBy(0, i % 2 ? -7 : 9);
                await new Promise((r) => requestAnimationFrame(() => r(null)));
                out.push(read());
            }
            return out;
        });
        expect(Math.max(...offsets) - Math.min(...offsets)).toBeLessThanOrEqual(0.01);

        const mark = page.locator('[data-story="plex"] [data-size="42"] .hm').first();
        await mark.hover();
        await page.mouse.down();
        await page.waitForTimeout(32);
        const running = await mark.evaluate((host) =>
            Array.from(host.querySelectorAll("*")).flatMap((el) => el.getAnimations()).length,
        );
        await page.mouse.up();
        expect(running, "hovering or pressing the mark started an animation").toBe(0);
    });

    test("--hm-ink on an ancestor recolours a mark with no color", async ({ page }) => {
        test.skip(BEFORE, "the old mark is captured, not judged");
        await open(page, false);
        const fill = await page.locator('[data-story="plex"] [data-size="64"]').evaluate((p) => {
            (p as HTMLElement).style.setProperty("--hm-ink", "rgb(10, 120, 60)");
            return getComputedStyle(p.querySelector("path.hm-ink")!).fill;
        });
        expect(fill).toBe("rgb(10, 120, 60)");
    });
});

test.describe("the draw", () => {
    /** A strip of the mark's visible right edge, one sample per frame, as it enters view. */
    async function strip(page: Page) {
        return page.locator('[data-story="plex"] [data-size="64"] .hm').first().evaluate(async (host) => {
            const reveal = () => host.querySelector(".hm-reveal") as HTMLElement | null;
            const textRightNow = () => {
                const walk = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
                const r = document.createRange();
                let right = -Infinity;
                for (let n = walk.nextNode(); n; n = walk.nextNode()) {
                    if (!(n.textContent ?? "").trim() || n.parentElement?.closest("svg")) continue;
                    r.selectNodeContents(n);
                    right = Math.max(right, r.getBoundingClientRect().right);
                }
                return right;
            };
            // The token is an unregistered calc(); a transition duration resolves it.
            const probe = document.createElement("span");
            probe.style.transitionDuration = "var(--spring-present-duration)";
            host.appendChild(probe);
            const present = parseFloat(getComputedStyle(probe).transitionDuration) * 1000;
            probe.remove();
            // Edges are read relative to the text's right edge: 0 is whole, negative undrawn.
            const samples: Array<{ t: number; edge: number; ink: string }> = [];
            host.scrollIntoView({ block: "center" });
            const t0 = performance.now();
            while (performance.now() - t0 < present + 600) {
                await new Promise((r) => requestAnimationFrame(() => r(null)));
                const win = reveal()?.getBoundingClientRect();
                const ink = host.querySelector("path.hm-ink")?.getBoundingClientRect();
                const edge = win && ink ? Math.min(win.right, ink.right) - textRightNow() : Number.NaN;
                samples.push({ t: performance.now() - t0, edge, ink: host.getAttribute("data-ink") ?? "" });
            }
            return { samples, textRight: 0, present };
        });
    }

    test("enters view left to right, monotone, never past the text, whole within the present clock", async ({ page }) => {
        test.skip(BEFORE, "the old mark is captured, not judged");
        await page.setViewportSize({ width: 1280, height: 500 });
        await page.goto(ROUTE, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        const { samples, textRight, present } = await strip(page);
        const edges = samples.map((s) => s.edge).filter((e) => Number.isFinite(e));
        expect(edges.length).toBeGreaterThan(10);
        for (let i = 1; i < edges.length; i++) expect(edges[i]).toBeGreaterThanOrEqual(edges[i - 1] - 0.01);
        for (const e of edges) expect(e).toBeLessThanOrEqual(textRight + 0.5);
        expect(edges[0], "the strip caught the draw before it finished").toBeLessThan(textRight - 4);
        // Whole within the present duration, past the in-view report and the line rank's lead.
        const whole = samples.find((s) => Math.abs(s.edge - textRight) <= 0.5);
        expect(whole, "the mark never came whole").toBeTruthy();
        const start = samples.find((s) => s.edge > edges[0] + 0.5)?.t ?? 0;
        expect(whole!.t - start).toBeLessThanOrEqual(present + 64);
        if (OUT) writeFileSync(`${OUT}/draw-strip.json`, JSON.stringify({ textRight, present, samples }, null, 2));
    });

    test("under reduced motion the mark is whole at frame 0", async ({ page }) => {
        test.skip(BEFORE, "the old mark is captured, not judged");
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.setViewportSize({ width: 1280, height: 500 });
        await page.goto(ROUTE, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        const { samples, textRight } = await strip(page);
        const first = samples.find((s) => Number.isFinite(s.edge))!;
        expect(Math.abs(first.edge - textRight)).toBeLessThanOrEqual(0.5);
    });
});

test.describe("captures", () => {
    // Three device pixels per CSS pixel: the rule's edges, read at 3x.
    test.use({ deviceScaleFactor: 3 });
    for (const dark of [false, true]) {
        const mode = dark ? "dark" : "light";
        test(`the marks story (${mode})`, async ({ page }) => {
            test.skip(!OUT, "no MARK_OUT");
            await open(page, dark);
            await page.locator('[data-story="plex"]').screenshot({ path: `${OUT}/plex-${mode}-${TAG}.png` });
            const zoom = page.locator('[data-story="plex"] [data-size="28"]');
            const box = (await zoom.boundingBox())!;
            await page.screenshot({
                path: `${OUT}/school-year-${mode}-${TAG}.png`,
                clip: { x: box.x, y: box.y, width: Math.min(box.width, 520), height: box.height + 10 },
                scale: "device",
            });
        });
    }
});
