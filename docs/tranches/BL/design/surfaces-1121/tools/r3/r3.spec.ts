// The 11.2.1 surfaces lane, round 3: the cells. Each prints one "R3 <cell> {json}" line to
// the run's log, then asserts what the cure owes. A "read" cell asserts nothing.
import { expect, test, type Page } from "@playwright/test";

const at = (q: string) => `/tests-visual/surfaces1121/r3.html?${q}`;
async function ready(page: Page, q: string) {
    await page.goto(at(q));
    await page.waitForFunction(() => (window as any).__read?.().ready === true);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}
const frame = (page: Page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
const settle = async (page: Page, n = 8) => {
    for (let i = 0; i < n; i++) await frame(page);
};
const log = (cell: string, v: unknown) => console.log(`R3 ${cell} ${JSON.stringify(v)}`);

/* Row 185's site rule: on the cure the stretched card rests on keyboard focus, and the
   fourier note's one rule gives the lift back. */
for (const site of [false, true])
    for (const dark of [false, true])
        test(`stretch · an opaque Card whose stretched action takes keyboard focus${site ? ", with the site's rule" : ""}${dark ? " (dark)" : ""} (read)`, async ({ page }) => {
            await ready(page, `case=stretch&site=${site ? 1 : 0}&dark=${dark ? 1 : 0}`);
            const rung = () => page.getByTestId("card").evaluate((c) => getComputedStyle(c).getPropertyValue("--card-cast-rung").trim().slice(0, 12));
            const rest = await rung();
            await page.keyboard.press("Shift");
            await page.getByTestId("open").evaluate((el: HTMLElement) => el.focus());
            await settle(page, 30);
            const visible = await page.getByTestId("open").evaluate((el) => el.matches(":focus-visible"));
            log(`stretch${site ? " site" : ""}${dark ? " dark" : ""}`, { visible, rest, focused: await rung() });
        });

/* The geometry of a header line: each text part's ellipsis and hidden overflow, its first
   line's band, and the centres of the parts that must stay on line 1. */
const geometry = (page: Page, root: string, texts: string[], line1: string[]) =>
    page.evaluate(
        ([root, texts, line1]) => {
            const r = document.querySelector(root) as HTMLElement;
            const out: Record<string, any> = {};
            for (const sel of texts) {
                const el = r.querySelector(sel) as HTMLElement;
                const cs = getComputedStyle(el);
                const rects = [...el.getClientRects()];
                const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
                const b = el.getBoundingClientRect();
                out[sel] = {
                    ellipsis: cs.textOverflow === "ellipsis",
                    hidden: el.scrollWidth - el.clientWidth > 0.5 && cs.overflowX !== "visible",
                    lines: Math.round(b.height / lh),
                    top: Math.round(b.top * 10) / 10,
                    line1: [Math.round(b.top * 10) / 10, Math.round((b.top + lh) * 10) / 10],
                    rects: rects.length,
                };
            }
            for (const sel of line1) {
                const b = (r.querySelector(sel) as HTMLElement).getBoundingClientRect();
                out[sel] = { centre: Math.round(((b.top + b.bottom) / 2) * 10) / 10 };
            }
            return out;
        },
        [root, texts, line1] as const,
    );

const LABEL = '[data-slot="configurator-layer-trigger"] .configurator-section-label';
const SUB = '[data-slot="configurator-layer-trigger"] .configurator-layer-heading > span:nth-child(2)';
const CHEVRON = ".configurator-layer-chevron";
const ACTION = '[data-testid="action"]';

/* Row 225, the layer header: at a width where label, sub-label and action fit on one line
   the sub-label sits inline; narrower, it stacks on line 2; narrower still, the label wraps.
   No part ellipsizes or hides text, and the action and the chevron stay on line 1. */
for (const [width, want] of [
    [800, "inline"],
    [340, "stacked"],
    [220, "stacked"],
] as const)
    test(`layer · a ConfiguratorLayer header in a ${width} px column sits ${want}, never ellipsizes, its action and chevron on line 1`, async ({ page }) => {
        await ready(page, `case=layer&width=${width}`);
        const g = await geometry(page, '[data-slot="configurator-layer"]', [LABEL, SUB], [CHEVRON, ACTION]);
        const header = await page.locator('[data-slot="configurator-layer-header"]').evaluate((el) => Math.round(el.getBoundingClientRect().height * 10) / 10);
        log(`layer ${width}`, { header, label: g[LABEL], sub: g[SUB], chevron: g[CHEVRON].centre, action: g[ACTION].centre });
        for (const t of [LABEL, SUB]) {
            expect(g[t].ellipsis, `${t} ellipsis`).toBe(false);
            expect(g[t].hidden, `${t} hidden`).toBe(false);
        }
        const [top, bottom] = g[LABEL].line1;
        for (const p of [CHEVRON, ACTION]) {
            expect(g[p].centre, `${p} on line 1`).toBeGreaterThanOrEqual(top);
            expect(g[p].centre, `${p} on line 1`).toBeLessThanOrEqual(bottom);
        }
        if (want === "inline") expect(Math.abs(g[SUB].top - g[LABEL].top)).toBeLessThan(g[LABEL].line1[1] - g[LABEL].line1[0]);
        else expect(g[SUB].top).toBeGreaterThanOrEqual(g[LABEL].line1[1] - 1);
    });

/* Row 225, a row's label, sub-label and token name: none ellipsizes or hides text, and the
   reset stays on line 1. */
for (const width of [420, 220])
    test(`row · a ConfiguratorRow's labels in a ${width} px column never ellipsize, its reset on line 1`, async ({ page }) => {
        await ready(page, `case=row&width=${width}`);
        const head = '[data-slot="configurator-row"] > div:first-child > div:first-child';
        const parts = [`${head} > :nth-child(1)`, `${head} > :nth-child(2)`, `${head} > :nth-child(3)`];
        const g = await geometry(page, '[data-slot="configurator-row"]', parts, ['[data-slot="configurator-reset"]']);
        log(`row ${width}`, g);
        for (const t of parts) {
            expect(g[t].ellipsis, `${t} ellipsis`).toBe(false);
            expect(g[t].hidden, `${t} hidden`).toBe(false);
        }
        const c = g['[data-slot="configurator-reset"]'].centre;
        expect(c).toBeGreaterThanOrEqual(g[parts[0]].line1[0] - 4);
        expect(c).toBeLessThanOrEqual(g[parts[0]].line1[1] + 4);
    });

/* Row 225, the easing literal: the copy control shows the whole literal, wrapping where it
   must, and its glyph stays on the literal's first line. */
for (const width of [358, 240])
    test(`easing · the picker's literal in a ${width} px column shows whole, its copy glyph on line 1`, async ({ page }) => {
        await ready(page, `case=easing&width=${width}`);
        await settle(page, 6);
        const code = "button[aria-label] code";
        const g = await geometry(page, "main", [code], [`${code} + svg`]);
        const text = await page.locator(code).first().evaluate((el) => el.textContent);
        const chip = await page.locator("button[aria-label]:has(code)").evaluate((el) => {
            const cs = getComputedStyle(el);
            return { height: Math.round(el.getBoundingClientRect().height * 10) / 10, pad: cs.paddingTop, size: cs.getPropertyValue("--button-size").trim(), min: cs.minBlockSize };
        });
        log(`easing ${width}`, { code: g[code], glyph: g[`${code} + svg`].centre, chip, text });
        expect(g[code].ellipsis).toBe(false);
        expect(g[code].hidden).toBe(false);
        expect(g[`${code} + svg`].centre).toBeGreaterThanOrEqual(g[code].line1[0]);
        expect(g[`${code} + svg`].centre).toBeLessThanOrEqual(g[code].line1[1]);
    });
