// While TextMark draws, the run's own mark is hidden and only the copies paint it.
//
// The mark classes are Tailwind `@utility` rules, emitted into `@layer utilities`; the
// draw's rules are in `text-mark.css`'s `@layer components`, which that layer outranks
// whatever the specificity. So a draw rule that overrode the class's decoration lost,
// and the run's own underline or band painted for the whole draw under the copies.
// A REAL ENGINE, because the fault is the cascade's layer order: the sheet below is the
// two source files with each `@utility` emitted as Tailwind emits it.

import { readFileSync } from "node:fs";
import { chromium, webkit, type Browser, type BrowserContext, type Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const UTILITIES = readFileSync("src/styles/typography/utilities.css", "utf8");
const DRAW = readFileSync("src/components/text-mark/text-mark.css", "utf8");

/** `@utility name { body }` as Tailwind writes it: `.name { body }` in the utilities layer. */
function utility(name: string): string {
    const at = UTILITIES.indexOf(`@utility ${name} {`);
    if (at < 0) throw new Error(`no @utility ${name}`);
    let depth = 0;
    let i = UTILITIES.indexOf("{", at);
    const open = i;
    for (; i < UTILITIES.length; i++) {
        if (UTILITIES[i] === "{") depth++;
        else if (UTILITIES[i] === "}" && --depth === 0) break;
    }
    return `.${name} ${UTILITIES.slice(open, i + 1)}`;
}

const SHEET =
    "@layer theme, base, components, utilities;\n" +
    ":root { color-scheme: light; --primary: rgb(30, 90, 200); color: rgb(20, 20, 20); }\n" +
    `@layer utilities {\n${["mark-underline", "mark-clear", "mark-highlight"].map(utility).join("\n")}\n}\n` +
    DRAW;

/** A host in one state, with one line's copy under its layer while it draws. */
const host = (id: string, cls: string, ink: string, tag = "span") =>
    `<p style="font: 22px/1.4 sans-serif">Attendance <${tag} id="${id}" class="${cls}" data-ink="${ink}">rose in a year` +
    (ink === "rest"
        ? ""
        : `<span class="mark-layer" aria-hidden="true" inert><span class="mark-line"><span class="mark-slide">` +
          `<${tag} class="${cls}">rose in a year</${tag}></span></span></span>`) +
    `</${tag}>.</p>`;

const PAGE =
    host("u-wait", "mark-underline", "wait") +
    host("u-draw", "mark-underline", "draw") +
    host("u-rest", "mark-underline", "rest") +
    host("c-draw", "mark-underline mark-clear", "draw") +
    host("h-draw", "mark-highlight", "draw", "mark") +
    host("h-rest", "mark-highlight", "rest", "mark");

let browser: Browser;
const contexts: BrowserContext[] = [];

async function open(reducedMotion: "reduce" | "no-preference"): Promise<Page> {
    const context = await browser.newContext({ reducedMotion });
    contexts.push(context);
    const page = await context.newPage();
    await page.setContent(`<style>${SHEET}</style>${PAGE}`);
    return page;
}

/** The host's own decoration colour and text colour, and its copy's. */
function read(page: Page, id: string) {
    return page.evaluate((hostId) => {
        const el = document.getElementById(hostId)!;
        const copy = el.querySelector(".mark-slide > *");
        const s = (e: Element) => {
            const c = getComputedStyle(e);
            return { deco: c.textDecorationColor, line: c.textDecorationLine, text: c.color };
        };
        return { host: s(el), copy: copy ? s(copy) : null };
    }, id);
}

const CLEAR = "rgba(0, 0, 0, 0)";

beforeAll(async () => {
    browser = await engine.launch();
}, 60_000);

afterAll(async () => {
    for (const c of contexts) await c.close().catch(() => {});
    await browser?.close();
});

describe("TextMark's draw paints the mark from the copies alone", () => {
    it("an underline waiting or drawing hides its own rule, and its copy carries the ink", async () => {
        const page = await open("no-preference");
        for (const id of ["u-wait", "u-draw", "c-draw"]) {
            const { host: h, copy } = await read(page, id);
            expect({ id, host: h.deco }).toEqual({ id, host: CLEAR });
            expect(copy!.deco).toBe("rgb(30, 90, 200)");
            expect(copy!.line).toBe("underline");
            expect(copy!.text).toBe(CLEAR);
        }
        const rest = await read(page, "u-rest");
        expect(rest.host.deco).toBe("rgb(30, 90, 200)");
    });

    it("a drawing highlight hides its own band; its copy carries the band and no glyphs", async () => {
        const page = await open("no-preference");
        const draw = await read(page, "h-draw");
        const rest = await read(page, "h-rest");
        expect(draw.host.deco).toBe(CLEAR);
        expect(draw.host.text).toBe("rgb(20, 20, 20)");
        expect(draw.copy!.deco).toBe(rest.host.deco);
        expect(draw.copy!.deco).not.toBe(CLEAR);
        expect(draw.copy!.text).toBe(CLEAR);
    });

    it("under reduced motion a mark stands drawn: the host keeps its own rule", async () => {
        const page = await open("reduce");
        expect((await read(page, "u-wait")).host.deco).toBe("rgb(30, 90, 200)");
        expect((await read(page, "h-draw")).host.deco).toBe((await read(page, "h-rest")).host.deco);
    });
});
