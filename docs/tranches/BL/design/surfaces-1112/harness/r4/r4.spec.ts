// Round 3's cells. Each prints one JSON line per reading ("READ <cell> {...}").
//   r4 kb    an open sheet lifted onto a phone keyboard and lowered off it, Home Assistant's way
//   r4 root  an open sheet moved by the site's own variable, then the window resized
//   r4 floor a flush bottom sheet below its floor keeps its head and region with a home bar
import { expect, test, type Page } from "@playwright/test";

const SHEET = '[data-slot="sheet-content"]';
const INSET = 34;
const url = (q: string) => `/tests-visual/surfaces/r4.html?${q}`;

type Read = {
    gap: number;
    flush: boolean;
    radii: number[];
    padTop: number;
    padEnd: number;
};

async function homeBar(page: Page, project: string): Promise<number> {
    if (!project.startsWith("chromium")) return 0;
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setSafeAreaInsetsOverride", {
        insets: {
            top: 47,
            topMax: 47,
            bottom: INSET,
            bottomMax: INSET,
            left: 0,
            leftMax: 0,
            right: 0,
            rightMax: 0,
        },
    } as never);
    return INSET;
}

async function open(page: Page, q: string) {
    await page.goto(url(q));
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(1200);
}

function readPlate(sel: string): Read {
    const el = document.querySelector(sel) as HTMLElement;
    const cs = getComputedStyle(el);
    const prev = el.style.translate;
    el.style.translate = "none";
    const r = el.getBoundingClientRect();
    el.style.translate = prev;
    return {
        gap: Math.round((innerHeight - r.bottom) * 10) / 10,
        flush: el.hasAttribute("data-flush"),
        radii: [
            cs.borderTopLeftRadius,
            cs.borderTopRightRadius,
            cs.borderBottomRightRadius,
            cs.borderBottomLeftRadius,
        ].map((v) => parseFloat(v)),
        padTop: parseFloat(cs.paddingTop),
        padEnd: parseFloat(cs.paddingBottom),
    };
}

async function plate(page: Page): Promise<Read> {
    return page.evaluate(readPlate, SHEET);
}

/** Sets the keyboard, fires the visual viewport's resize, and films the plate on each of the
 *  next eight frames, each read after the frame's other callbacks have run. */
async function keyboardTo(page: Page, px: number): Promise<Read[]> {
    return page.evaluate(
        ({ sel, px, fn }) =>
            new Promise<Read[]>((done) => {
                const read = new Function(`return (${fn})`)() as (s: string) => Read;
                (window as unknown as { __keyboard: number }).__keyboard = px;
                window.visualViewport!.dispatchEvent(new Event("resize"));
                const frames: Read[] = [];
                const tick = () => {
                    frames.push(read(sel));
                    if (frames.length < 8) requestAnimationFrame(tick);
                    else done(frames);
                };
                requestAnimationFrame(tick);
            }),
        { sel: SHEET, px, fn: readPlate.toString() },
    );
}

function check(label: string, r: Read, flush: boolean, inset: number, at: string) {
    expect(r.flush, `${label}: data-flush ${at}`).toBe(flush);
    expect(r.radii, `${label}: corners ${at}`).toEqual(
        flush ? [24, 24, 0, 0] : [24, 24, 24, 24],
    );
    expect(r.padEnd - r.padTop, `${label}: the home-bar pad ${at}`).toBeCloseTo(
        flush ? inset : 0,
        1,
    );
}

for (const det of [false, true]) {
    const kind = det ? "on Home Assistant's rungs" : "without rungs";
    test(`r4 kb · a sheet ${kind}, opened flush, lifted onto the keyboard and lowered off it`, async ({
        page,
    }, info) => {
        const inset = await homeBar(page, info.project.name);
        await open(page, `case=kb&at=0${det ? "&det=1" : ""}`);
        const before = await plate(page);
        const up = await keyboardTo(page, 300);
        const down = await keyboardTo(page, 0);
        const at = JSON.stringify({
            project: info.project.name,
            det,
            inset,
            before,
            up,
            down,
        });
        console.log("READ r4-kb-from-flush", at);
        check("opened flush", before, true, inset, at);
        // Every filmed frame agrees with where the plate stands, the first included.
        for (const [i, f] of up.entries())
            check(`lifted, frame ${i}`, f, f.gap < 0.5, inset, at);
        for (const [i, f] of down.entries())
            check(`lowered, frame ${i}`, f, f.gap < 0.5, inset, at);
        expect(up.at(-1)!.gap, at).toBeGreaterThan(250);
        expect(down.at(-1)!.gap, at).toBeLessThan(0.5);
    });

    test(`r4 kb · a sheet ${kind}, opened on the keyboard, lowered off it and lifted again`, async ({
        page,
    }, info) => {
        const inset = await homeBar(page, info.project.name);
        await open(page, `case=kb&at=300${det ? "&det=1" : ""}`);
        const before = await plate(page);
        const down = await keyboardTo(page, 0);
        const up = await keyboardTo(page, 300);
        const at = JSON.stringify({
            project: info.project.name,
            det,
            inset,
            before,
            down,
            up,
        });
        console.log("READ r4-kb-from-lifted", at);
        check("opened lifted", before, false, inset, at);
        for (const [i, f] of down.entries())
            check(`lowered, frame ${i}`, f, f.gap < 0.5, inset, at);
        for (const [i, f] of up.entries())
            check(`lifted, frame ${i}`, f, f.gap < 0.5, inset, at);
        expect(down.at(-1)!.gap, at).toBeLessThan(0.5);
        expect(up.at(-1)!.gap, at).toBeGreaterThan(250);
    });
}

test("r4 root · a sheet the site moves by a variable on the root, then the window resized", async ({
    page,
}, info) => {
    const inset = await homeBar(page, info.project.name);
    const size = page.viewportSize()!;
    await open(page, "case=root&at=0");
    const before = await plate(page);
    await page.evaluate(() =>
        document.documentElement.style.setProperty("--keyboard", "300px"),
    );
    await page.setViewportSize({ width: size.width, height: size.height - 40 });
    await page.waitForTimeout(300);
    const up = await plate(page);
    await page.evaluate(() =>
        document.documentElement.style.setProperty("--keyboard", "0px"),
    );
    await page.setViewportSize(size);
    await page.waitForTimeout(300);
    const down = await plate(page);
    const at = JSON.stringify({ project: info.project.name, inset, before, up, down });
    console.log("READ r4-root", at);
    check("opened flush", before, true, inset, at);
    check("moved up, window resized", up, false, inset, at);
    check("moved down, window resized", down, true, inset, at);
});

for (const rung of [0.12, 0.5]) {
    test(`r4 floor · a flush bottom sheet at ${rung}: the home bar pads its foot and leaves its head and region`, async ({
        page,
    }, info) => {
        test.skip(
            !info.project.name.startsWith("chromium"),
            "the inset is set through Chromium's protocol",
        );
        const read = async (inset: number) => {
            const cdp = await page.context().newCDPSession(page);
            await cdp.send("Emulation.setSafeAreaInsetsOverride", {
                insets: {
                    top: 47,
                    topMax: 47,
                    bottom: inset,
                    bottomMax: inset,
                    left: 0,
                    leftMax: 0,
                    right: 0,
                    rightMax: 0,
                },
            } as never);
            await open(page, `case=floor&rung=${rung}`);
            return page.evaluate(() => {
                const box = (s: string) => {
                    const b = (
                        document.querySelector(s) as HTMLElement
                    ).getBoundingClientRect();
                    return {
                        top: Math.round(b.top * 10) / 10,
                        height: Math.round(b.height * 10) / 10,
                    };
                };
                const el = document.querySelector(
                    '[data-slot="sheet-content"]',
                ) as HTMLElement;
                const cs = getComputedStyle(el);
                const region = document.querySelector(
                    '[data-slot="sheet-content-region"]',
                ) as HTMLElement;
                return {
                    pad: parseFloat(cs.paddingBottom) - parseFloat(cs.paddingTop),
                    head: box('[data-slot="dialog-header"]'),
                    region: box('[data-slot="sheet-content-region"]'),
                    act: box('[data-testid="act"]'),
                    rows: region.scrollHeight - region.clientHeight,
                    plateTop: Math.round(el.getBoundingClientRect().top * 10) / 10,
                };
            });
        };
        const bare = await read(0);
        const bar = await read(INSET);
        const at = JSON.stringify({ project: info.project.name, rung, bare, bar });
        console.log("READ r4-floor", at);
        expect(bar.pad, `the home bar pads the foot ${at}`).toBeCloseTo(INSET, 1);
        // What shows of the sheet is its rung's share either way, with the head where it was.
        expect(bar.plateTop, `the plate's top ${at}`).toBeCloseTo(bare.plateTop, 0);
        expect(bar.head, `the head ${at}`).toEqual(bare.head);
        expect(bar.rows, `rows past the region ${at}`).toBeLessThanOrEqual(1);
        if (rung === 0.12)
            expect(
                bar.region,
                `below the floor the region keeps its box ${at}`,
            ).toEqual(bare.region);
        else
            expect(
                bar.region.height,
                `above the floor the pad comes out of the region ${at}`,
            ).toBeCloseTo(bare.region.height - INSET, 0);
    });
}

test("r4 silent · a sheet the site moves by a variable on the root, with no resize", async ({ page }, info) => {
    const inset = await homeBar(page, info.project.name);
    await open(page, "case=root&at=0");
    const film = (px: number) =>
        page.evaluate(
            ({ sel, px, fn }) =>
                new Promise<Read[]>((done) => {
                    const read = new Function(`return (${fn})`)() as (s: string) => Read;
                    document.documentElement.style.setProperty("--keyboard", `${px}px`);
                    const frames: Read[] = [];
                    const tick = () => {
                        frames.push(read(sel));
                        if (frames.length < 8) requestAnimationFrame(tick);
                        else done(frames);
                    };
                    requestAnimationFrame(tick);
                }),
            { sel: SHEET, px, fn: readPlate.toString() },
        );
    const up = await film(300);
    const down = await film(0);
    // The frames the plate shows at its new place with the old corners, before the edge's
    // observer reads it.
    const lag = (frames: Read[]) => frames.findIndex((f) => (f.gap < 0.5) === f.flush);
    const at = JSON.stringify({ project: info.project.name, inset, lagUp: lag(up), lagDown: lag(down), up, down });
    console.log("READ r4-silent", at);
    check("moved up", up.at(-1)!, false, inset, at);
    check("moved down", down.at(-1)!, true, inset, at);
    expect(lag(up), `frames before the corners follow, up ${at}`).toBeLessThanOrEqual(1);
    expect(lag(down), `frames before the corners follow, down ${at}`).toBeLessThanOrEqual(1);
});
