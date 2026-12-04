// Row 167 (with the ports lane's row 56 root): a press inside a detented sheet reaches what was
// pressed, a field takes focus, and neither moves the sheet's rung. 1440 with a mouse; 390 by touch.
import { expect, test, type Page } from "@playwright/test";

const SHEET = '[data-testid="s-content"]';

async function press(page: Page, phone: boolean, sel: string): Promise<void> {
    const b = (await page.locator(sel).boundingBox())!;
    const [x, y] = [b.x + b.width * 0.6, b.y + b.height / 2];
    if (phone) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
}

for (const det of ["1", "0"])
    test(`sheet tap · a label and a role=button row respond inside a ${det === "1" ? "detented" : "plain"} sheet`, async ({ page }, info) => {
        const phone = info.project.name.endsWith("phone");
        await page.goto(`/tests-visual/surfaces/sheet-tap.html?det=${det}`);
        await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
        await page.locator('[data-testid="s-open"]').click();
        await page.locator(`${SHEET}[data-state="open"]`).waitFor();
        await page.waitForTimeout(1500);
        const top0 = (await page.locator(SHEET).boundingBox())!.y;
        await press(page, phone, '[data-k="label"]');
        await page.waitForTimeout(400);
        await press(page, phone, '[data-k="rowbtn"]');
        await page.waitForTimeout(400);
        await press(page, phone, '[data-k="text"]');
        await page.waitForTimeout(400);
        await press(page, phone, '[data-k="field"]');
        await page.waitForTimeout(400);
        const field = await page.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.k ?? "");
        await page.keyboard.press("Shift+Tab");
        await page.waitForTimeout(800);
        const top1 = (await page.locator(SHEET).boundingBox())!.y;
        const res = await page.evaluate(() => (window as unknown as { __tap: object }).__tap);
        const at = JSON.stringify({ project: info.project.name, det, res, field, top0, top1 });
        console.log("READ tap", at);
        expect((res as { checked: boolean }).checked, `the label turns the checkbox on ${at}`).toBe(true);
        expect((res as { rowClicks: number }).rowClicks, `the row's handler runs once ${at}`).toBe(1);
        expect(field, `a press on the field focuses it ${at}`).toBe("field");
        expect(Math.abs(top1 - top0), `the sheet holds its rung through the presses and a focus move ${at}`).toBeLessThanOrEqual(1);
        expect((res as { rungs: number[] }).rungs, `no rung change is asked ${at}`).toEqual([]);
    });

test("sheet tap · a tap on the sheet during its rise leaves the rung it rises to", async ({ page }, info) => {
    const phone = info.project.name.endsWith("phone");
    await page.goto(`/tests-visual/surfaces/sheet-tap.html?det=1`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.locator('[data-testid="s-open"]').click();
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(120);
    const vh = page.viewportSize()!.height;
    const mid = (await page.locator(SHEET).boundingBox())!.y;
    // Positioned at the press itself: the sheet is still rising.
    if (phone) await page.locator(`${SHEET} [data-slot="dialog-header"]`).tap({ force: true });
    else await page.locator(`${SHEET} [data-slot="dialog-header"]`).click({ force: true });
    await page.waitForTimeout(1500);
    const end = (await page.locator(SHEET).boundingBox())!.y;
    const res = await page.evaluate(() => (window as unknown as { __tap: { rungs: number[] } }).__tap);
    const at = JSON.stringify({ project: info.project.name, midRung: +((vh - mid) / vh).toFixed(3), endRung: +((vh - end) / vh).toFixed(3), rungs: res.rungs });
    console.log("READ rise", at);
    expect(Math.abs((vh - end) / vh - 0.9), `it settles on the 0.9 rung it opened to ${at}`).toBeLessThanOrEqual(0.01);
});

// Row 202 (specular's touched-sheet witness): a touch on the sheet's plate leaves no hover light
// on it. The plate's state light is its `::before`; read at rest, after a tap on the plate and
// after a tap on a row.
test("sheet tap · a touch leaves no hover lit on the sheet", async ({ page }, info) => {
    const phone = info.project.name.endsWith("phone");
    test.skip(!phone, "a touch cell");
    await page.goto(`/tests-visual/surfaces/sheet-tap.html?det=1`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.locator('[data-testid="s-open"]').click();
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(1500);
    const light = () =>
        page.locator(SHEET).evaluate((el) => {
            const s = getComputedStyle(el, "::before");
            return { opacity: s.opacity, background: s.backgroundImage.slice(0, 60) };
        });
    const hover = await page.evaluate(() => matchMedia("(hover: hover)").matches);
    const rest = await light();
    await press(page, true, '[data-k="text"]');
    await page.waitForTimeout(600);
    const afterPlate = await light();
    await press(page, true, '[data-k="rowbtn"]');
    await page.waitForTimeout(600);
    const afterRow = await light();
    const at = JSON.stringify({ project: info.project.name, hover, rest, afterPlate, afterRow });
    console.log("READ touch-light", at);
    expect(afterPlate.opacity, `no light after a tap on the plate ${at}`).toBe(rest.opacity);
    expect(afterRow.opacity, `no light after a tap on a row ${at}`).toBe(rest.opacity);
});
