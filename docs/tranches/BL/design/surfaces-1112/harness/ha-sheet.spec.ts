// Home Assistant's bottom detented opaque sheet at 390 (rows 68 and 203), in Chromium by touch
// and in Playwright WebKit (build 2287) by mouse: WebKit's touchscreen can tap but not drag.
import { expect, test, type Page } from "@playwright/test";

const HARNESS = "/tests-visual/surfaces/ha-sheet.html";
const SHEET = '[data-testid="s-content"]';

type Frame = { t: number; y: number | null; o: number | null; state: string | null };

async function open(page: Page, query = ""): Promise<void> {
    await page.goto(`${HARNESS}${query}`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
    await page.locator('[data-testid="s-open"]').click();
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
}

async function film(page: Page, ms: number, act: () => Promise<void>): Promise<Frame[]> {
    await page.evaluate((sel) => {
        const w = window as unknown as { __film: { stop: boolean; frames: Frame[]; t0: number } };
        w.__film = { stop: false, frames: [], t0: performance.now() };
        const tick = (now: number) => {
            const el = document.querySelector(sel) as HTMLElement | null;
            const r = el?.getBoundingClientRect();
            w.__film.frames.push({
                t: Math.round(now - w.__film.t0),
                y: r ? Math.round(r.top * 10) / 10 : null,
                o: el ? Number(getComputedStyle(el).opacity) : null,
                state: el?.getAttribute("data-state") ?? null,
            });
            if (!w.__film.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, SHEET);
    await act();
    await page.waitForTimeout(ms);
    return page.evaluate(() => {
        const f = (window as unknown as { __film: { stop: boolean; frames: Frame[] } }).__film;
        f.stop = true;
        return f.frames;
    });
}

async function fling(page: Page, project: string, dy: number): Promise<void> {
    const grip = (await page.locator(`${SHEET} [data-slot="sheet-detent-handle"]`).boundingBox())!;
    const x = grip.x + grip.width / 2;
    const y0 = grip.y + grip.height / 2;
    if (project.startsWith("chromium")) {
        const cdp = await page.context().newCDPSession(page);
        const touch = (type: string, y?: number) =>
            cdp.send("Input.dispatchTouchEvent", { type, touchPoints: y === undefined ? [] : [{ x, y, id: 1 }] } as never);
        await touch("touchStart", y0);
        for (let i = 1; i <= 6; i++) {
            await touch("touchMove", y0 + (i * dy) / 6);
            await page.waitForTimeout(16);
        }
        await touch("touchEnd");
        await cdp.detach();
    } else {
        await page.mouse.move(x, y0);
        await page.mouse.down();
        for (let i = 1; i <= 6; i++) {
            await page.mouse.move(x, y0 + (i * dy) / 6);
            await page.waitForTimeout(16);
        }
        await page.mouse.up();
    }
}

test("ha sheet · opens at its rung, its anchored corners and its pad", async ({ page }, info) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(HARNESS);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
    const frames = await film(page, 1500, () => page.locator('[data-testid="s-open"]').click());
    const vh = page.viewportSize()!.height;
    const read = await page.evaluate((sel) => {
        const el = document.querySelector(sel) as HTMLElement;
        const cs = getComputedStyle(el);
        const body = document.querySelector('[data-testid="s-body"]') as HTMLElement;
        let safeBottom = false;
        for (const sheet of Array.from(document.styleSheets)) {
            let rules: CSSRuleList;
            try {
                rules = sheet.cssRules;
            } catch {
                continue;
            }
            const text = Array.from(rules).map((r) => r.cssText).join("\n");
            if (/sheet-content[^{]*\{[^}]*safe-area-inset-bottom/.test(text)) safeBottom = true;
        }
        return {
            top: Math.round(el.getBoundingClientRect().top * 10) / 10,
            bottom: Math.round(el.getBoundingClientRect().bottom * 10) / 10,
            corners: {
                tl: cs.borderTopLeftRadius,
                tr: cs.borderTopRightRadius,
                bl: cs.borderBottomLeftRadius,
                br: cs.borderBottomRightRadius,
            },
            padBottom: cs.paddingBottom,
            safeBottomRule: safeBottom,
            background: cs.backgroundColor,
            surface: el.getAttribute("data-surface"),
            bodyScrolls: body.scrollHeight > body.clientHeight,
        };
    }, SHEET);
    const rest = frames.filter((f) => f.y !== null).slice(-1)[0];
    const at = JSON.stringify({ project: info.project.name, vh, read, rest, errors, frames: frames.slice(0, 50) });
    await info.attach("open", { body: at, contentType: "application/json" });
    console.log("READ open", at);
    expect(Math.abs((vh - read.top) / vh - 0.55), `rests at its 0.55 rung ${at}`).toBeLessThanOrEqual(0.01);
    expect(read.corners.bl, `the anchored bottom-left corner is square ${at}`).toBe("0px");
    expect(read.corners.br, `the anchored bottom-right corner is square ${at}`).toBe("0px");
    expect(read.safeBottomRule, `the bottom sheet pads for the home bar ${at}`).toBe(true);
});

test("ha sheet · a fling to 0 the host refuses springs back to its rung", async ({ page }, info) => {
    await open(page, "?held=1");
    await page.waitForTimeout(1200);
    const vh = page.viewportSize()!.height;
    const before = (await page.locator(SHEET).boundingBox())!.y;
    const frames = await film(page, 1800, () => fling(page, info.project.name, 360));
    const asks = await page.evaluate(() => (window as unknown as { __asks: boolean[] }).__asks);
    const last = frames.filter((f) => f.y !== null).slice(-1)[0];
    const maxY = Math.max(...frames.filter((f) => f.y !== null).map((f) => f.y!));
    const at = JSON.stringify({ project: info.project.name, vh, before, last, maxY, asks, frames: frames.slice(0, 90) });
    await info.attach("fling", { body: at, contentType: "application/json" });
    console.log("READ fling", at);
    expect(asks.includes(false), `the fling asked the host to close ${at}`).toBe(true);
    expect(last.state, `the host refused: the sheet is open ${at}`).toBe("open");
    expect(Math.abs((last.y ?? vh) - before), `it springs back to the rung it left ${at}`).toBeLessThanOrEqual(2);
    expect(last.o, `at full opacity ${at}`).toBeGreaterThanOrEqual(0.99);
});
