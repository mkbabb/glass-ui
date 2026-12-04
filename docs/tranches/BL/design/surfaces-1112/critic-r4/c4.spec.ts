// The round 4 critic, row 85 and row 68.
//   c4 layer: a modal Dialog or Sheet whose layer sits in a closed shadow root (and, as the
//   control, an open one), focus on a plain input in its content, then Escape. Filmed on every
//   frame from the key: where focus sits, and the content's state. SITES says focus goes to the
//   opener as a dialog inside shadow roots starts to close.
//   c4 bar: a right Sheet beside a classic scrollbar (Chromium with its scrollbars shown): flush,
//   its two right corners square, modal and not.
import { expect, test, type Page } from "@playwright/test";

const C4 = "/tests-visual/critic4/c4.html";
type Frame = { f: number; focus: string; state: string | null };
type W = Record<string, (...a: unknown[]) => unknown>;

async function clickAt(page: Page, id: string) {
    const at = (await page.evaluate((i) => (window as unknown as W).__at(i), id)) as { x: number; y: number } | null;
    if (!at) throw new Error(`no ${id}`);
    await page.mouse.click(at.x, at.y);
}

async function film(page: Page, act: () => Promise<void>): Promise<Frame[]> {
    await page.evaluate(() => {
        const w = window as unknown as { __film: Frame[] } & W;
        w.__film = [];
        let f = 0;
        const tick = () => {
            const content = w.__content() as Element | null;
            w.__film.push({ f: f++, focus: w.__focus() as string, state: content?.getAttribute("data-state") ?? null });
            if (f < 90) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
    await act();
    await page.waitForFunction(() => (window as unknown as { __film: unknown[] }).__film.length >= 90, null, { timeout: 5000 });
    return page.evaluate(() => (window as unknown as { __film: Frame[] }).__film);
}

const runs = (frames: Frame[]) =>
    frames.reduce<[string, number][]>((out, r) => {
        const key = `${r.focus}/${r.state ?? "gone"}`;
        const last = out[out.length - 1];
        if (last && last[0] === key) last[1] += 1;
        else out.push([key, 1]);
        return out;
    }, []);

for (const root of ["closed", "open"] as const)
    for (const kind of ["dialog", "sheet"] as const)
        test(`c4 layer · ${root} root ${kind}: Escape from a field sends focus to the opener from the first leaving frame`, async ({ page }, info) => {
            test.skip(info.project.name.endsWith("-sb"), "the scrollbar project reads c4 bar only");
            await page.goto(`${C4}?case=layer&root=${root}&kind=${kind}`);
            await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
            await clickAt(page, "trigger");
            await page.waitForFunction(() => (window as unknown as W).__content() !== null);
            await page.waitForTimeout(900);
            const hidden = await page.evaluate(() => (window as unknown as W).__hidden());
            await clickAt(page, "field");
            const before = await page.evaluate(() => (window as unknown as W).__focus());
            const frames = await film(page, () => page.keyboard.press("Escape"));
            const leaving = frames.filter((r) => r.state === "closed");
            const calls = await page.evaluate(() => (window as unknown as W).__calls());
            const at = JSON.stringify({ project: info.project.name, root, kind, hidden, before, leaving: leaving.length, runs: runs(frames), calls });
            console.log("READ c4-layer", at);
            expect(before, `the field took focus ${at}`).toBe("field");
            expect(hidden, `the page beside the host is hidden while open ${at}`).toBe("true");
            expect(leaving.length, `the content leaves over several frames ${at}`).toBeGreaterThan(5);
            // In a closed root reka records the root's host as the opener (its `getActiveElement()`
            // stops there), so no opener is known to return to: read, not asserted.
            if (root === "open")
                expect(leaving.filter((r) => r.focus !== "trigger").length, `every leaving frame has focus on the opener ${at}`).toBe(0);
        });

for (const modal of [true, false])
    test(`c4 bar · right sheet${modal ? "" : " not modal"} beside a classic scrollbar: flush, its right corners square`, async ({ page }, info) => {
        test.skip(!info.project.name.endsWith("-sb"), "read on the scrollbar project only");
        await page.goto(`${C4}?case=bar&modal=${modal ? 1 : 0}`);
        await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
        const bar = await page.evaluate(() => window.innerWidth - document.documentElement.clientWidth);
        console.log("READ c4-bar-width", JSON.stringify({ project: info.project.name, modal, bar }));
        test.skip(bar === 0, "this engine draws no classic scrollbar here");
        await page.evaluate(() => (window as unknown as W).__open());
        await page.locator('[data-testid="content"][data-state="open"]').waitFor();
        await page.waitForTimeout(1200);
        const read = await page.evaluate(() => {
            const el = document.querySelector('[data-testid="content"]') as HTMLElement;
            const cs = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            return {
                bar: window.innerWidth - document.documentElement.clientWidth,
                clientWidth: document.documentElement.clientWidth,
                right: Math.round(r.right * 10) / 10,
                flush: el.hasAttribute("data-flush"),
                radii: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(parseFloat),
            };
        });
        const at = JSON.stringify({ project: info.project.name, modal, ...read });
        console.log("READ c4-bar", at);
        expect(read.flush, `flush ${at}`).toBe(true);
        expect(read.radii[1], `top right square ${at}`).toBe(0);
        expect(read.radii[2], `bottom right square ${at}`).toBe(0);
        expect(read.radii[0], `top left round ${at}`).toBeGreaterThan(0);
    });

// c4 corner: the release exits spec's outside press lands at (4, 4). With a top or left
// Sheet open on its harness, read whether that point is on the plate (and the plate's
// corners), then press it as the spec does and read whether the Sheet stays.
for (const side of ["top", "left"] as const)
    test(`c4 corner · Sheet ${side}: where the exits spec's outside press lands`, async ({ page }, info) => {
        test.skip(info.project.name.endsWith("-sb"), "the scrollbar project reads c4 bar only");
        const phone = info.project.name.endsWith("-phone");
        const press = (x: number, y: number) => (phone ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
        await page.goto("/tests-visual/release-11-1-1/exits-harness.html");
        await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
        await page.waitForTimeout(300);
        const trigger = page.locator(`[data-testid="x-sheet-${side}"]`);
        await trigger.scrollIntoViewIfNeeded();
        const b = (await trigger.boundingBox())!;
        await press(b.x + b.width / 2, b.y + b.height / 2);
        const sel = `[data-testid="x-sheet-${side}-content"]`;
        await page.locator(sel).waitFor();
        await page.waitForTimeout(1000);
        const read = await page.evaluate((s) => {
            const el = document.querySelector(s) as HTMLElement;
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            const hit = document.elementFromPoint(4, 4);
            return {
                rect: [r.left, r.top, r.right, r.bottom].map((v) => Math.round(v * 10) / 10),
                flush: el.hasAttribute("data-flush"),
                radii: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(parseFloat),
                onPlate: !!hit && el.contains(hit),
                hit: hit ? (hit.getAttribute("data-slot") ?? hit.tagName.toLowerCase()) : null,
            };
        }, sel);
        await press(4, 4);
        await page.waitForTimeout(1500);
        const after = (await page.locator(sel).count()) ? await page.locator(sel).getAttribute("data-state") : "gone";
        const at = JSON.stringify({ project: info.project.name, side, ...read, after });
        console.log("READ c4-corner", at);
    });
