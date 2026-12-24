// Untracked critic readings (round 3). Prints C3 lines; asserts nothing.
import { test, type Page } from "@playwright/test";
type W = { __current: (i: number) => void; __grow: (i: number) => void };
const V = { plain: "", rtl: "", vertical: "&v=1", wrap: "&wrap=1" } as const;
const at = (page: Page, i: number) => page.evaluate((i) => {
    const el = document.querySelector<HTMLElement>(".dock-run")!, p = el.getBoundingClientRect(), r = el.querySelector(`[data-witness="seat-${i}"]`)!.getBoundingClientRect();
    const v = el.scrollHeight - el.clientHeight > el.scrollWidth - el.clientWidth;
    const [a, b, c, d] = v ? [r.top, r.bottom, p.top, p.bottom] : [r.left, r.right, p.left, p.right];
    return `${Math.round(v ? el.scrollTop : el.scrollLeft)}/${v ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth} off ${Math.round((a + b - c - d) / 2)}${a < c - 0.5 || b > d + 0.5 ? " CUT" : ""}`;
}, i);
const seat = (page: Page, i: number) => page.locator(`[data-witness="seat-${i}"]`);
const wait = (page: Page, ms: number) => page.waitForTimeout(ms);
const centre = (page: Page, i: number) => seat(page, i).evaluate((e) => e.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }));
type Case = [string, number | null, number, (page: Page, v: boolean) => Promise<void>];
const keys = async (page: Page, from: number, n: number, k: string, v: boolean) => {
    await seat(page, from).focus(); await wait(page, 500);
    const key = v ? (k === "on" ? "ArrowDown" : "ArrowUp") : k === "on" ? "ArrowRight" : "ArrowLeft";
    for (let i = 0; i < n; i++) { await page.keyboard.press(key); await wait(page, 200); }
};
const cases: Case[] = [
    ["mid, centre 20, focus 23 in view", null, 23, async (p) => { await centre(p, 20); await wait(p, 500); await seat(p, 23).focus(); }],
    ["mid, centre 20, press 23 in view", null, 23, async (p) => { await centre(p, 20); await wait(p, 500); await seat(p, 23).click(); }],
    ["current 20, focus 23 in view", 20, 23, async (p) => { await seat(p, 23).focus(); }],
    ["current 5, centre 20, focus 23", 5, 23, async (p) => { await centre(p, 20); await wait(p, 500); await seat(p, 23).focus(); }],
    ["current 5, keys to 20", 5, 20, async (p, v) => keys(p, 17, 3, "on", v)],
    ["keys to 33", null, 33, async (p, v) => keys(p, 30, 3, "on", v)],
    ["keys back to 6", null, 6, async (p, v) => keys(p, 9, 3, "back", v)],
    ["current 5, keys to 33", 5, 33, async (p, v) => keys(p, 30, 3, "on", v)],
    ["current 34, focus 36", 34, 36, async (p) => { await seat(p, 36).focus(); }],
    ["press 34 at the end", null, 34, async (p) => { await centre(p, 39); await wait(p, 500); await seat(p, 34).click(); }],
    ["press 34 then focus 36", null, 36, async (p) => { await centre(p, 39); await wait(p, 500); await seat(p, 34).click(); await wait(p, 500); await seat(p, 36).focus(); }],
    ["focus 6 at open", null, 6, async (p) => { await seat(p, 6).focus(); }],
    ["mark moves to 20, focus on 6", 5, 6, async (p) => { await seat(p, 6).focus(); await wait(p, 300); await p.evaluate(() => (window as unknown as W).__current(20)); }],
];
for (const v of Object.keys(V) as (keyof typeof V)[])
    test(`c3 ${v}`, async ({ page }) => {
        test.setTimeout(400_000);
        if (v === "rtl") await page.addInitScript(() => { const s = () => document.documentElement?.setAttribute("dir", "rtl"); s(); document.addEventListener("DOMContentLoaded", s); });
        const size = (n: number) => page.setViewportSize(v === "vertical" ? { width: 844, height: n } : { width: n, height: 844 });
        for (const [name, cur, i, go] of cases) {
            await size(844);
            await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=40${V[v]}${cur === null ? "" : `&current=${cur}`}`);
            await seat(page, 0).waitFor(); await wait(page, 600);
            try { await go(page, v === "vertical"); } catch (e) { console.log(`C3 ${v} | ${name} | set-up ${String(e).slice(0, 80)}`); continue; }
            await wait(page, 900);
            const a = await at(page, i);
            const out: string[] = [];
            for (const n of [390, 844, 600]) { await size(n); await wait(page, 450); out.push(await at(page, i)); }
            console.log(`C3 ${v} | ${name} | ${a} => ${out.join(" ; ")}`);
        }
    });

// A focus or a press on a seat that is whole in view beside the run's start or end, but does not
// share its snap position: nothing travels, and the port then narrows.
for (const [from, to] of [[844, 390], [932, 430], [1024, 768]] as const)
    test(`near ${from}>${to}`, async ({ page }) => {
        test.setTimeout(400_000);
        for (const cur of [null, 20]) for (const how of ["focus", "press"]) for (const i of [8, 9, 11, 13, 26, 28, 30, 31]) {
            const end = i > 20;
            await page.setViewportSize({ width: from, height: 844 });
            await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=40${cur === null ? "" : `&current=${cur}`}`);
            await seat(page, 0).waitFor(); await wait(page, 600);
            await page.locator(".dock-run").evaluate((e, end) => e.scrollTo({ left: end ? e.scrollWidth : 0, behavior: "instant" }), end);
            await wait(page, 500);
            if (how === "focus") await seat(page, i).focus(); else await seat(page, i).click();
            await wait(page, 700);
            const a = await at(page, i), f = await page.evaluate(() => document.activeElement?.getAttribute("data-witness") ?? "none");
            await page.setViewportSize({ width: to, height: 844 }); await wait(page, 450);
            console.log(`C3 near ${from}>${to} | current ${cur} ${how} ${i} (focus ${f}) | ${a} => ${await at(page, i)}`);
        }
    });
