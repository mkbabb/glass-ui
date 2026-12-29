// U/B7 G1 (4) — radius scales with size (PLAN §5.7, O-17: "this pill is too rounded to
// be that large"). `--radius-pill` is 1rem: a box up to 32 px tall still renders a full
// stadium (the engine clamps a radius to half the shorter side), a 44 px bar renders
// 16 px corners, and every circle is `--radius-circle` (50%), except the dock's own: a dock
// control's corner is half the control size and a stadium dock's is half its thickness,
// lengths, so a labelled control is a capsule rather than an oval. The dock icon button is a
// square whose corner is a length of at least half its side. The collapsed dock here has no
// summary content, so its box is a 16 px sliver on every line; it is read for the corner it
// rests on: four equal lengths of at least half its thickness, never a percentage, which is
// what makes it a circle once the summary carries a glyph. Light and dark.
//
// On the v10.1.1 tag the pill is 9999px and the circles ride it, so the 44 px bar and the
// field are stadiums and no circle computes 50%: every cell below fails there.
import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, theme: string): Promise<void> {
    await page.goto(`/tests-visual/b7-shape/harness.html?scene=radius&theme=${theme}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.waitForTimeout(500);
}

/** The computed `border-top-left-radius` of `sel` (or its pseudo) and its box. */
async function corner(page: Page, sel: string, pseudo?: string) {
    return page.evaluate(
        ([sel, pseudo]) => {
            const el = document.querySelector<HTMLElement>(sel!);
            if (!el) return null;
            const r = el.getBoundingClientRect();
            return {
                radius: getComputedStyle(el, pseudo || null).borderTopLeftRadius,
                w: r.width,
                h: r.height,
            };
        },
        [sel, pseudo ?? ""] as const,
    );
}

const CIRCLES: Array<[string, string, string?]> = [
    ["avatar", '[data-witness="avatar"] .avatar__identity'],
    ["status dot", '[data-witness="status-dot"] .feedback-mark', "::before"],
    ["switch thumb", '[data-witness="switch"] .switch__thumb'],
    ["radio dot", '[data-witness="radio"] .radio-group__dot'],
    ["dark-mode toggle", ".dark-mode-toggle-button"],
    ["pager dot", '[data-witness="pager"] .goo-dot', "::before"],
];

const DOCK_ICON = '[data-witness="dock-icon"]';
const DOCK_COLLAPSED = ".glass-dock.collapsed";

for (const theme of ["light", "dark"]) {
    test.describe(theme, () => {
        for (const [name, sel, pseudo] of CIRCLES) {
            test(`${name} is a circle`, async ({ page }) => {
                await open(page, theme);
                const c = await corner(page, sel, pseudo);
                expect(c, `${sel} not found`).not.toBeNull();
                expect(c!.radius).toBe("50%");
            });
        }

        test("dock icon button is a circle", async ({ page }) => {
            await open(page, theme);
            const c = await corner(page, DOCK_ICON);
            expect(c, `${DOCK_ICON} not found`).not.toBeNull();
            expect(c!.radius).toMatch(/^[\d.]+px$/);
            expect(Math.abs(c!.w - c!.h)).toBeLessThanOrEqual(0.5);
            expect(parseFloat(c!.radius)).toBeGreaterThanOrEqual(c!.h / 2 - 0.5);
        });

        test("collapsed dock rests on four equal corners of half its thickness", async ({ page }) => {
            await open(page, theme);
            const c = await page.evaluate((sel) => {
                const el = document.querySelector<HTMLElement>(sel);
                if (!el) return null;
                const cs = getComputedStyle(el);
                const radii = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius];
                return { radii, h: el.getBoundingClientRect().height };
            }, DOCK_COLLAPSED);
            expect(c, `${DOCK_COLLAPSED} not found`).not.toBeNull();
            for (const r of c!.radii) {
                expect(r).toMatch(/^[\d.]+px$/);
                expect(r).toBe(c!.radii[0]);
            }
            expect(parseFloat(c!.radii[0]!)).toBeGreaterThanOrEqual(c!.h / 2 - 0.5);
        });

        test("a 24 px chip is a full stadium", async ({ page }) => {
            await open(page, theme);
            const c = (await corner(page, '[data-witness="chip"]'))!;
            expect(c.h).toBeLessThanOrEqual(32);
            expect(parseFloat(c.radius)).toBe(16);
            expect(parseFloat(c.radius)).toBeGreaterThanOrEqual(c.h / 2);
        });

        test("a 44 px bar on the pill rung shows 16 px corners", async ({ page }) => {
            await open(page, theme);
            const c = (await corner(page, '[data-witness="bar44"]'))!;
            expect(c.h).toBe(44);
            expect(c.radius).toBe("16px");
        });

        test("a single-line field above 32 px takes the 16 px corner", async ({ page }) => {
            await open(page, theme);
            const c = (await corner(page, '[data-witness="input"] input, input[data-witness="input"]'))!;
            expect(c.h).toBeGreaterThan(32);
            expect(c.radius).toBe("16px");
        });
    });
}

// A control whose label wraps, or that is wider than 20rem, reads the control corner like
// any other: Button, ToggleGroupItem and SegmentedTabs carry no shape of their own, and a
// strip's tab reads the same corner on a phone.
async function shape(page: Page, sel: string) {
    return page.evaluate((sel) => {
        const el = document.querySelector<HTMLElement>(sel)!;
        const probe = document.createElement("i");
        probe.style.cssText = "position:absolute;border-radius:var(--radius-control)";
        el.parentElement!.append(probe);
        const control = getComputedStyle(probe).borderTopLeftRadius;
        probe.remove();
        const r = el.getBoundingClientRect();
        return {
            shape: el.getAttribute("data-shape"),
            radius: getComputedStyle(el).borderTopLeftRadius,
            control,
            h: r.height,
            w: r.width,
            rung: parseFloat(getComputedStyle(el).minBlockSize),
        };
    }, sel);
}

for (const theme of ["light", "dark"]) {
    test.describe(`${theme} wrapped`, () => {
        test.beforeEach(async ({ page }) => {
            await page.goto(`/tests-visual/b7-shape/harness.html?scene=bar&theme=${theme}`);
            await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
            await page.waitForTimeout(300);
        });

        for (const name of ["btn-line", "btn-wrap", "btn-wide", "toggle-line", "toggle-wrap"]) {
            test(`${name} reads the control corner`, async ({ page }) => {
                const c = await shape(page, `[data-witness="${name}"]`);
                if (name.endsWith("-wrap")) expect(c.h).toBeGreaterThan(c.rung + 1);
                if (name.endsWith("-wide")) expect(c.w).toBeGreaterThan(320);
                expect(c.shape).toBeNull();
                expect(c.radius).toBe(c.control);
            });
        }

        for (const name of ["strip-wide", "strip-short"]) {
            test(`${name}'s tabs read the control corner`, async ({ page }) => {
                expect((await shape(page, `[data-witness="${name}"]`)).shape).toBeNull();
                const tab = await shape(page, `[data-witness="${name}"] .segmented-tab`);
                expect(tab.radius).toBe(tab.control);
            });
        }
    });
}
