// The 11.4.0 landing, part 4, round 2 (untracked, never in a branch): a phone Select's
// list turned across 30rem while it is open. Each cell records the plate on every frame
// through the turn, then through the exit, and asserts nothing; the figures go to the record.
import { test, type Page } from "@playwright/test";
import { gotoReady, isPhone, pressOn } from "./release-11-1-1/film";

const HARNESS = "/tests-visual/release-11-1-1/exits-harness.html";
const SEL = '[data-testid="x-select"]';
const CONTENT = '[data-testid="x-select-content"]';

/** Starts a frame sampler on the list: plate, form, state, fill alpha, backdrop, viewport width. */
async function startSampler(page: Page): Promise<void> {
    await page.evaluate((content) => {
        const rgba = (c: string) => {
            const cv = document.createElement("canvas");
            cv.width = cv.height = 1;
            const g = cv.getContext("2d")!;
            g.fillStyle = c;
            g.fillRect(0, 0, 1, 1);
            return g.getImageData(0, 0, 1, 1).data[3] / 255;
        };
        const w = window as unknown as { __s: unknown[]; __stop: boolean; __mark: string };
        w.__s = [];
        w.__stop = false;
        w.__mark = "open";
        const t0 = performance.now();
        const tick = () => {
            if (w.__stop) return;
            const el = document.querySelector(content);
            const t = Math.round(performance.now() - t0);
            if (el) {
                const cs = getComputedStyle(el);
                w.__s.push({
                    t,
                    phase: w.__mark,
                    plate: el.getAttribute("data-plate"),
                    form: el.getAttribute("data-form"),
                    state: el.getAttribute("data-state"),
                    a: Math.round(rgba(cs.backgroundColor) * 1000) / 1000,
                    bf: cs.backdropFilter || (cs as unknown as { webkitBackdropFilter: string }).webkitBackdropFilter,
                    vw: innerWidth,
                });
            } else w.__s.push({ t, phase: w.__mark, gone: true, vw: innerWidth });
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, CONTENT);
}

const mark = (page: Page, phase: string) => page.evaluate((p) => ((window as unknown as { __mark: string }).__mark = p), phase);
const stopSampler = (page: Page) =>
    page.evaluate(() => {
        const w = window as unknown as { __s: Array<Record<string, unknown>>; __stop: boolean };
        w.__stop = true;
        return w.__s;
    });

type S = Record<string, unknown>;
/** The largest change of the fill's alpha between two consecutive frames where the list shows. */
function worst(s: S[]): { step: number; at: number } {
    let step = 0;
    let at = -1;
    for (let i = 1; i < s.length; i++) {
        if (typeof s[i].a !== "number" || typeof s[i - 1].a !== "number") continue;
        const d = Math.abs((s[i].a as number) - (s[i - 1].a as number));
        if (d > step) [step, at] = [d, i];
    }
    return { step: Math.round(step * 1000) / 1000, at };
}

const turns = [
    { name: "portrait to landscape", from: { width: 390, height: 844 }, to: { width: 844, height: 390 } },
    { name: "landscape to portrait", from: { width: 844, height: 390 }, to: { width: 390, height: 844 } },
];

for (const turn of turns) {
    for (const scheme of ["light", "dark"] as const) {
        test(`turn · the dock Select's five-option list, ${turn.name}, while open, then its exit · ${scheme}`, async ({ page }, info) => {
            test.skip(!isPhone(info.project.name), "phone");
            await page.setViewportSize(turn.from);
            await gotoReady(page, `${HARNESS}?scheme=${scheme}`);
            await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
            await page.waitForTimeout(300);
            await pressOn(page, info.project.name, SEL);
            await page.locator(`${CONTENT}[data-state="open"]`).waitFor();
            await page.waitForTimeout(700);
            await startSampler(page);
            await page.waitForTimeout(100);
            await mark(page, "turn");
            await page.setViewportSize(turn.to);
            await page.waitForTimeout(900);
            await mark(page, "exit");
            await page.keyboard.press("Escape");
            await page.waitForTimeout(900);
            const s = await stopSampler(page);
            const open = s.filter((f) => f.phase !== "exit" && !f.gone);
            const exit = s.filter((f) => f.phase === "exit" && !f.gone && f.state === "closed");
            const before = open.filter((f) => f.phase === "open").at(-1);
            const after = open.at(-1);
            const w = worst(open);
            const changeAt = w.at >= 0 ? (s.indexOf(open[w.at]) - s.findIndex((f) => f.phase === "turn")) : null;
            const exitAlphas = [...new Set(exit.map((f) => f.a))];
            const exitPlates = [...new Set(exit.map((f) => f.plate))];
            const report = {
                engine: info.project.name,
                turn: turn.name,
                scheme,
                before,
                after,
                worstOpenStep: w.step,
                framesFromTurnToStep: changeAt,
                exitFrames: exit.length,
                exitAlphas,
                exitPlates,
                gone: s.some((f) => f.phase === "exit" && f.gone),
            };
            console.log(`TURN ${JSON.stringify(report)}`);
            await info.attach("turn", { body: JSON.stringify({ report, frames: s }), contentType: "application/json" });
        });
    }
}
