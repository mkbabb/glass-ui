// A static dock's nested surfaces compose at the dock's level.
//
// tokens/glass.css composes the plate colours, the control rest fill and the blurs at
// `:root`, where the level is 1. A static dock sets level 0, which reached none of
// them, so a segmented track or a Select trigger in it painted its rung's ink over the
// plate: a second veil. Here every one of them, read inside a static dock, is the card
// in both schemes, with the default ink and with a page's own, and samples no backdrop;
// a hover still reads. A REAL ENGINE, because happy-dom resolves no custom-property
// cascade. The page is the source bytes of the token partials and the dock's rule.

import { readFileSync } from "node:fs";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const ROOT = readFileSync("src/styles/tokens.css", "utf8");
const TOKENS = [...ROOT.matchAll(/@import "\.\/(tokens\/[^"]+)";/g)]
    .map((m) => readFileSync(`src/styles/${m[1]}`, "utf8"))
    .join("\n");
const DOCK = readFileSync("src/components/dock/styles/adaptive-legibility.css", "utf8");
const PAPER =
    `.paper .glass-dock[data-backdrop-mode="static"] ` +
    `{ --glass-veil-ink: var(--card); }`;

const FILLS = [
    "--glass-plate-wash",
    "--glass-plate-quiet",
    "--glass-plate-resting",
    "--glass-plate-floating",
    "--glass-plate-overlay",
    "--glass-plate-chassis",
    "--glass-plate-dialog",
    "--control-surface-bg",
];
const BLURS = [
    "--glass-blur-wash",
    "--glass-blur-quiet",
    "--glass-blur-resting",
    "--glass-blur-floating",
    "--glass-blur-overlay",
    "--control-surface-blur",
];

let browser: Browser;
let page: Page;

beforeAll(async () => {
    browser = await engine.launch();
    page = await browser.newPage();
    await page.setContent(
        `<style>${TOKENS}</style><style>${DOCK}</style><style>${PAPER}</style>` +
            `<div id="ink">` +
            `<div class="glass-dock" data-backdrop-mode="static"></div></div>` +
            `<div id="card" style="background: var(--card)"></div>`,
    );
}, 60_000);

afterAll(async () => {
    await browser?.close();
});

/** Each token, read as a fill or a backdrop-filter inside the static dock. */
async function read(scheme: "light" | "dark", ink: "default" | "paper") {
    return page.evaluate(
        ({ scheme, ink, fills, blurs }) => {
            document.documentElement.classList.toggle("dark", scheme === "dark");
            document.getElementById("ink")!.className = ink === "paper" ? "paper" : "";
            const dock = document.querySelector(".glass-dock")!;
            const probe = (style: string) => {
                const el = document.createElement("div");
                el.setAttribute("style", style);
                dock.append(el);
                const cs = getComputedStyle(el);
                const out = { bg: cs.backgroundColor, bf: cs.backdropFilter ?? "" };
                el.remove();
                return out;
            };
            // a colour as sRGB bytes, through a canvas, so every notation compares
            const ctx = document.createElement("canvas").getContext("2d")!;
            const bytes = (c: string) => {
                ctx.clearRect(0, 0, 1, 1);
                ctx.fillStyle = "#000";
                ctx.fillStyle = c;
                ctx.fillRect(0, 0, 1, 1);
                return [...ctx.getImageData(0, 0, 1, 1).data];
            };
            const card = bytes(
                getComputedStyle(document.getElementById("card")!).backgroundColor,
            );
            return {
                card,
                fills: Object.fromEntries(
                    fills.map((t) => [t, bytes(probe(`background: var(${t})`).bg)]),
                ),
                blurs: Object.fromEntries(
                    blurs.map((t) => [
                        t,
                        probe(
                            `backdrop-filter: var(${t}); ` +
                                `-webkit-backdrop-filter: var(${t})`,
                        ).bf,
                    ]),
                ),
                hover: bytes(probe("background: var(--control-surface-bg-hover)").bg),
            };
        },
        { scheme, ink, fills: FILLS, blurs: BLURS },
    );
}

const near = (a: number[], b: number[]) =>
    a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= 1);

describe.each(["light", "dark"] as const)("a static dock, %s", (scheme) => {
    describe.each(["default", "paper"] as const)("with the %s ink", (ink) => {
        it("paints every nested rest fill as the card", async () => {
            const r = await read(scheme, ink);
            for (const [token, fill] of Object.entries(r.fills))
                expect(near(fill, r.card), `${token} ${fill}, card ${r.card}`).toBe(
                    true,
                );
        });

        it("lets no nested surface sample a backdrop", async () => {
            const r = await read(scheme, ink);
            for (const [token, filter] of Object.entries(r.blurs))
                expect(["none", ""], `${token}: ${filter}`).toContain(filter);
        });
    });

    it("keeps a hover off the card, so it still reads", async () => {
        const r = await read(scheme, "default");
        expect(near(r.hover, r.card)).toBe(false);
    });
});
