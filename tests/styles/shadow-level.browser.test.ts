// `--glass-level: 0` paints glass inside a shadow root as solid cards with no blur. Set on the
// host it does so in every engine. Set on the page it is stopped where the engine takes
// Tailwind's fallback for a registered property, which gives the host a level of its own
// (Playwright's WebKit 2370); one line in the shadow root's sheet, after glass's, lets it in.
//
// `GLASS_BROWSER=webkit` runs it in Playwright's WebKit.

import { join } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { chromium, webkit, type Browser } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, expect, it } from "vitest";

const LINE = "@layer properties { :host { --glass-level: inherit } }";
const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const styles = join(process.cwd(), "tests/components/_shared/shadow-root.fixture.css");
let browser: Browser;
let sheet = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss()],
        build: { write: false, minify: false, rolldownOptions: { input: styles } },
    });
    for (const output of [out].flat())
        if ("output" in output)
            for (const file of output.output) if (file.fileName.endsWith(".css")) sheet += String((file as { source?: string }).source);
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
});

const CELLS = ["", "dark"].flatMap((box) =>
    ([
        ["on the host", { host: "0" }, "", true],
        ["on the page, with the line", { page: "0" }, LINE, true],
        ["nowhere, with the line", {}, LINE, false],
        ["nowhere", {}, "", false],
    ] as const).map(([where, level, line, solid]) => ({ box, theme: box || "light", where, level, line, solid })),
);

it.each(CELLS)("$theme: a level of 0 set $where", async ({ box, level, line, solid }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 800 }, reducedMotion: "reduce" });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style><div id="host"></div>`);
        const plate = await page.evaluate(
            async ([css, box, at]) => {
                const host = document.getElementById("host")!;
                const own = new CSSStyleSheet();
                // As a site mounts it: the sheet's bare `:root` rules name the host too.
                own.replaceSync(css.replace(/(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g, ":root, :host"));
                const root = host.attachShadow({ mode: "open" });
                root.adoptedStyleSheets = [own];
                root.innerHTML = `<div class="${box}"><div class="glass-resting">plate</div></div>`;
                if ("page" in at) document.documentElement.style.setProperty("--glass-level", at.page!);
                if ("host" in at) host.style.setProperty("--glass-level", at.host!);
                await new Promise((ready) => setTimeout(ready, 900));
                const of = getComputedStyle(root.querySelector(".glass-resting")!);
                const ink = document.createElement("canvas").getContext("2d")!;
                ink.fillStyle = of.backgroundColor;
                ink.fillRect(0, 0, 1, 1);
                return { blur: /blur\(([\d.]+)px\)/.exec(of.backdropFilter || "")?.[1] ?? "0", alpha: ink.getImageData(0, 0, 1, 1).data[3]! };
            },
            [sheet + line, box, level as { page?: string; host?: string }] as const,
        );
        if (solid) expect(plate).toEqual({ blur: "0", alpha: 255 });
        else {
            expect(Number(plate.blur)).toBeGreaterThan(8);
            expect(plate.alpha).toBeLessThan(255);
        }
    } finally {
        await context.close();
    }
}, 30_000);
