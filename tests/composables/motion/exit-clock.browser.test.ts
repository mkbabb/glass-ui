// The exit clock is read where the surface is styled: inside the surface itself, and where
// nothing is read there, in the shadow root that holds it or the document's body.
//
// A host that adopts glass's sheet only in its shadow roots, with every bare `:root` also
// naming `:host`, resolves the motion tokens on the shadow host and nowhere in its
// document. A probe in the document's body read no clock there, and the dock's run, under
// reduced motion, moved in one frame. A real engine, because happy-dom resolves no `var()`
// in a transition. `GLASS_BROWSER=webkit` runs it in Playwright's WebKit.

import { fileURLToPath } from "node:url";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

/** The dock row's tokens as glass's sheet states them, on `:root` and on `:host`. */
const TOKENS =
    "--spring-dock-exit-duration: 0.2s; --exit-curve: cubic-bezier(0.3, 0.2, 0.7, 0.8);";

let browser: Browser;
let page: Page;

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        build: {
            write: false,
            minify: false,
            lib: { entry: at("../../../src/composables/motion/spring/exitClock.ts"), formats: ["iife"], name: "clock" },
        },
    });
    let bundle = "";
    for (const output of [out].flat())
        if ("output" in output) for (const file of output.output) if (file.type === "chunk") bundle += file.code;
    browser = await engine.launch();
    page = await browser.newPage();
    await page.setContent(`<div id="host"></div><div id="plain"></div>`);
    await page.addScriptTag({ content: bundle });
    await page.evaluate((tokens) => {
        const host = document.getElementById("host")!;
        const shadow = host.attachShadow({ mode: "open" });
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(`:root,:host { ${tokens} }`);
        shadow.adoptedStyleSheets = [sheet];
        const inner = document.createElement("div");
        inner.id = "inner";
        shadow.appendChild(inner);
    }, TOKENS);
}, 120_000);

afterAll(async () => {
    await browser?.close();
});

type Reading = { ms: number; half: number } | null;

/** The dock row's clock read within `where` (`shadow`: a node in the shadow root; `plain`:
 *  a node in the document; `none`: no node), its length and its curve at half way. */
function read(where: "shadow" | "plain" | "none", reduced: boolean): Promise<Reading> {
    return page.evaluate(
        ([where, reduced]) => {
            const { readExitClock } = (window as unknown as { clock: typeof import("@glass/composables/motion/spring/exitClock") }).clock;
            const node =
                where === "shadow"
                    ? document.getElementById("host")!.shadowRoot!.getElementById("inner")
                    : where === "plain"
                      ? document.getElementById("plain")
                      : undefined;
            const clock = readExitClock("dock", reduced, 1, node);
            return clock ? { ms: clock.ms, half: +clock.ease(0.5).toFixed(3) } : null;
        },
        [where, reduced] as const,
    );
}

describe("readExitClock reads the clock in the tree that holds the surface", () => {
    // A node put beside a surface has WebKit restyle the surface's whole tree at each close.
    it("the probe stands inside the surface, and nothing is put beside it", async () => {
        const [beside, inside, clock] = await page.evaluate(() => {
            const { readExitClock } = (window as unknown as { clock: typeof import("@glass/composables/motion/spring/exitClock") }).clock;
            const root = document.getElementById("host")!.shadowRoot!;
            const surface = root.getElementById("inner")!;
            const outer = new MutationObserver(() => {});
            const inner = new MutationObserver(() => {});
            outer.observe(root, { childList: true });
            inner.observe(surface, { childList: true });
            const clock = readExitClock("dock", false, 1, surface);
            return [outer.takeRecords().length, inner.takeRecords().length, clock?.ms];
        });
        expect([beside, inside, clock]).toEqual([0, 2, 200]);
    });

    it("a surface whose children no one sees reads its tree's clock", async () => {
        const ms = await page.evaluate(() => {
            const { readExitClock } = (window as unknown as { clock: typeof import("@glass/composables/motion/spring/exitClock") }).clock;
            const root = document.getElementById("host")!.shadowRoot!;
            const still = root.appendChild(document.createElement("div"));
            still.innerHTML = "<style>.still > * { transition: none !important }</style>";
            still.className = "still";
            const host = root.appendChild(document.createElement("div"));
            host.attachShadow({ mode: "open" });
            const read = [still, host].map((el) => readExitClock("dock", false, 1, el)?.ms);
            still.remove();
            host.remove();
            return read;
        });
        expect(ms).toEqual([200, 200]);
    });

    it("a node in a shadow root reads the root's own sheet, held to 150 ms under reduced motion", async () => {
        expect(await read("shadow", false)).toEqual({ ms: 200, half: 0.5 });
        expect(await read("shadow", true)).toEqual({ ms: 150, half: 0.5 });
    });

    it("a node in the document, and no node, read the document's body, which has no tokens here", async () => {
        expect(await read("plain", true)).toBeNull();
        expect(await read("none", true)).toBeNull();
    });

    it("the document's own tokens are read in its body", async () => {
        await page.addStyleTag({ content: `:root { ${TOKENS} }` });
        expect(await read("plain", true)).toEqual({ ms: 150, half: 0.5 });
        expect(await read("none", false)).toEqual({ ms: 200, half: 0.5 });
    });

    it("the probe leaves the shadow root as it found it", async () => {
        const children = await page.evaluate(() => document.getElementById("host")!.shadowRoot!.childNodes.length);
        await read("shadow", true);
        expect(await page.evaluate(() => document.getElementById("host")!.shadowRoot!.childNodes.length)).toBe(children);
    });
});
