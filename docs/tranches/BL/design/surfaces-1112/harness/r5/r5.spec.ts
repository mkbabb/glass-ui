// Round 4 (build seat), row 85: a Dialog or Sheet closing while a web component in its content
// holds focus. Filmed on every frame from the close: where focus sits, and whether the content
// is still on the page, leaving. In the page and inside a shadow root; an open root, two open
// roots and a closed one; with Reduce Motion off and on. And the other side: focus already
// outside the content, inside a web component beside the opener, stays there.
import { expect, test, type Page } from "@playwright/test";

const R5 = "/tests-visual/surfaces/r5.html";
type Frame = { f: number; focus: string; state: string | null };

async function load(page: Page, query: string, reduced: boolean) {
    if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${R5}?${query}`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.getByTestId("trigger").click();
    await page.locator('[data-testid="content"][data-state="open"]').waitFor();
    await page.waitForTimeout(900);
    await click(page, "field");
}

/** A real click at the centre of the input inside the web component with test id `id`. */
async function click(page: Page, id: string) {
    const at = await page.evaluate((i) => (window as unknown as { __input: (i: string) => { x: number; y: number } | null }).__input(i), id);
    if (!at) throw new Error(`no input in ${id}`);
    await page.mouse.click(at.x, at.y);
}

/** Films 90 frames from now, after `act` runs. */
async function film(page: Page, act: () => Promise<void>): Promise<Frame[]> {
    await page.evaluate(() => {
        const w = window as unknown as { __film: Frame[]; __focus: () => string; __content: () => Element | null };
        w.__film = [];
        let f = 0;
        const tick = () => {
            w.__film.push({ f: f++, focus: w.__focus(), state: w.__content()?.getAttribute("data-state") ?? null });
            if (f < 90) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
    await act();
    await page.waitForFunction(() => (window as unknown as { __film: unknown[] }).__film.length >= 90, null, { timeout: 5000 });
    return page.evaluate(() => (window as unknown as { __film: Frame[] }).__film);
}

const read = (film: Frame[]) => {
    const leaving = film.filter((r) => r.state === "closed");
    return {
        leaving: leaving.length,
        gone: film.find((r) => r.state === null)?.f ?? null,
        end: film[film.length - 1]!.focus,
        // runs of one place: [where, frames]
        runs: film.reduce<[string, number][]>((out, r) => {
            const last = out[out.length - 1];
            if (last && last[0] === r.focus) last[1] += 1;
            else out.push([r.focus, 1]);
            return out;
        }, []),
    };
};

for (const where of ["light", "shadow"] as const)
    for (const kind of ["dialog", "sheet"] as const) {
        for (const reduced of [false, true])
            for (const field of reduced ? (["x-field"] as const) : (["x-field", "x-deep", "x-closed"] as const))
                test(`r5 back · ${where} ${kind} ${field}${reduced ? " reduced" : ""}: Escape from a field in a web component sends focus to the opener from the first leaving frame`, async ({ page }, info) => {
                    await load(page, `where=${where}&kind=${kind}&field=${field}`, reduced);
                    const before = await page.evaluate(() => (window as unknown as { __focus: () => string }).__focus());
                    const frames = await film(page, () => page.keyboard.press("Escape"));
                    const r = read(frames);
                    const at = JSON.stringify({ project: info.project.name, where, kind, field, reduced, before, ...r });
                    console.log("READ r5-back", at);
                    expect(before, `the field took focus ${at}`).toBe("field");
                    expect(r.end, `focus ends on the opener ${at}`).toBe("trigger");
                    expect(frames.filter((x) => x.state === "closed" && x.focus !== "trigger").length, `every leaving frame has focus on the opener ${at}`).toBe(0);
                });

        test(`r5 outside · ${where} ${kind}: focus moved to a web component outside the content stays there through the close`, async ({ page }, info) => {
            await load(page, `where=${where}&kind=${kind}&case=outside`, false);
            const frames = await film(page, async () => {
                await click(page, "outside");
                await page.waitForTimeout(250);
                await page.evaluate(() => (window as unknown as { __close: () => void }).__close());
            });
            const r = read(frames);
            const out = frames.findIndex((y) => y.focus === "outside");
            const leaving = frames.filter((x) => x.state === "closed");
            const at = JSON.stringify({ project: info.project.name, where, kind, out, ...r });
            console.log("READ r5-outside", at);
            expect(out, `the outside field took focus ${at}`).toBeGreaterThanOrEqual(0);
            expect(leaving.length, `the content leaves over several frames ${at}`).toBeGreaterThan(5);
            // What happens once the content unmounts is the close-auto-focus's, not the watch's:
            // the end is read, not asserted here.
            expect(leaving.filter((x) => x.focus !== "outside").length, `focus stays outside on every leaving frame ${at}`).toBe(0);
        });
    }
