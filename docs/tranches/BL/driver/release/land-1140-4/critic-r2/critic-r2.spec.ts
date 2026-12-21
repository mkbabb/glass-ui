// The round-2 critic's read (untracked, this tree only): a phone Select's list under
// reduced transparency (Chromium, through CDP) and under the opaque switch, read on every
// frame from the press through the open and through the exit, not once at rest. The dock's
// five-option Select and the plain five-option Select, light and dark.
import { expect, test, type Page } from "@playwright/test";
import { gotoReady, pressOn } from "./release-11-1-1/film";

const HARNESS = "/tests-visual/release-11-1-1/exits-harness.html";
const lists = [
    { name: "dock", trigger: '[data-testid="x-select"]', content: '[data-testid="x-select-content"]' },
    { name: "plain", trigger: '[data-testid="x-plain-select"]', content: '[data-testid="x-plain-select-content"]' },
];

async function film(page: Page, project: string, l: (typeof lists)[number]) {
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
                    glass: document.documentElement.getAttribute("data-glass"),
                });
            }
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, l.content);
    await pressOn(page, project, l.trigger);
    await page.locator(`${l.content}[data-state="open"]`).waitFor();
    await page.waitForTimeout(800);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(900);
    return page.evaluate(() => {
        const w = window as unknown as { __s: Array<{ t: number; plate: string | null; form: string | null; state: string; a: number; bf: string; glass: string | null }>; __stop: boolean };
        w.__stop = true;
        return w.__s;
    });
}

for (const l of lists) {
    for (const scheme of ["light", "dark"]) {
        for (const mode of ["reduced", "opaque"] as const) {
            test(`r2 · a phone ${l.name} Select is solid on every frame under ${mode} · ${scheme}`, async ({ page }, info) => {
                const project = info.project.name;
                test.skip(!project.endsWith("-phone"), "the phone form");
                test.skip(mode === "reduced" && !project.startsWith("chromium"), "reduced transparency is emulated through Chromium's CDP");
                if (mode === "reduced") {
                    const cdp = await page.context().newCDPSession(page);
                    await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }] });
                } else {
                    await page.addInitScript(() => {
                        const set = () => document.documentElement?.setAttribute("data-glass", "opaque");
                        if (document.documentElement) set();
                        else
                            new MutationObserver((_, o) => {
                                if (!document.documentElement) return;
                                set();
                                o.disconnect();
                            }).observe(document, { childList: true });
                    });
                }
                await gotoReady(page, `${HARNESS}?scheme=${scheme}`);
                await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
                await page.waitForTimeout(300);
                const frames = await film(page, project, l);
                const bfs = [...new Set(frames.map((f) => f.bf))];
                const alphas = [...new Set(frames.map((f) => f.a))];
                const plates = [...new Set(frames.map((f) => f.plate))];
                const states = [...new Set(frames.map((f) => f.state))];
                const summary = { n: frames.length, bfs, alphas, plates, states, glass: frames[0]?.glass ?? null, vw: page.viewportSize()?.width };
                await info.attach("frames", { body: JSON.stringify({ summary, frames }), contentType: "application/json" });
                expect(frames.length, "frames read").toBeGreaterThan(20);
                expect(states, "an open and an exit were read").toEqual(expect.arrayContaining(["open", "closed"]));
                expect(bfs, `no backdrop on any frame ${JSON.stringify(summary)}`).toEqual(["none"]);
                expect(alphas, `a solid fill on every frame ${JSON.stringify(summary)}`).toEqual([1]);
            });
        }
    }
}
