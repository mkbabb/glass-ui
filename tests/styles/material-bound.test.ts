import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// The glass bound (tokens/glass.css, tokens/dark-arm.css) is a number solved from the inks:
// the least alpha at which the muted ink a glass surface
// rebinds holds 4.5:1 on a plate over the worst ground.
// This solves it again from the declared colours, so a retune of a card, an ink or a bound
// that breaks one fails here.
const css = (file: string): string =>
    readFileSync(`src/styles/tokens/${file}`, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const read = (source: string, token: string): string => {
    const found = new RegExp(`${token}:\\s*([^;]+);`).exec(source)?.[1];
    if (!found) throw new Error(`no ${token}`);
    return found.trim();
};
type Rgb = [number, number, number];
const encode = (c: number): number =>
    Math.min(1, Math.max(0, c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055));
const decode = (c: number): number => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** `hsl(h s% l%)` or `oklch(L C h)` as sRGB, 0 to 1. */
function rgb(value: string): Rgb {
    const [a, b, c] = value.match(/-?[\d.]+/g)!.map(Number);
    if (value.startsWith("hsl")) {
        const [s, l] = [b / 100, c / 100];
        const at = (n: number): number => {
            const k = (n + a / 30) % 12;
            return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
        };
        return [at(0), at(8), at(4)];
    }
    if (!value.startsWith("oklch")) throw new Error(`unread colour ${value}`);
    const [x, y] = [b * Math.cos((c * Math.PI) / 180), b * Math.sin((c * Math.PI) / 180)];
    const l = (a + 0.3963377774 * x + 0.2158037573 * y) ** 3;
    const m = (a - 0.1055613458 * x - 0.0638541728 * y) ** 3;
    const s = (a - 0.0894841775 * x - 1.291485548 * y) ** 3;
    return [
        encode(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
        encode(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
        encode(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    ];
}
const luminance = (c: Rgb): number =>
    0.2126 * decode(c[0]) + 0.7152 * decode(c[1]) + 0.0722 * decode(c[2]);
const contrast = (a: Rgb, b: Rgb): number => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((p, q) => q - p);
    return (hi + 0.05) / (lo + 0.05);
};
const over = (veil: Rgb, alpha: number, ground: Rgb): Rgb =>
    veil.map((v, i) => v * alpha + ground[i] * (1 - alpha)) as Rgb;

const glass = css("glass.css");
const colours = css("color-radius.css");
const dark = css("dark-arm.css");
const onGlass = css("on-glass-fg.css");

/** The bound's own number, the first argument of its `max()`; a higher base lifts it. */
const bound = (source: string): number => Number(/^max\(([\d.]+),/.exec(read(source, "--glass-bound"))![1]);

describe("the glass bound holds the muted ink over any ground", () => {
    it("light: the card at the bound over black", () => {
        const plate = over(rgb(read(colours, "--card")), bound(glass), [0, 0, 0]);
        expect(contrast(rgb(read(onGlass, "--on-glass-muted")), plate)).toBeGreaterThanOrEqual(4.5);
    });

    it("dark: the ink at the bound over white", () => {
        const plate = over(rgb(read(dark, "--glass-veil-ink")), bound(dark), [1, 1, 1]);
        expect(contrast(rgb(read(dark, "--on-glass-muted")), plate)).toBeGreaterThanOrEqual(4.5);
    });
});

describe("a dark dock's words hold over white, and the chosen one is the strongest", () => {
    const shell = readFileSync("src/components/dock/styles/shell.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const ink = rgb(read(dark, "--foreground"));
    const plate = over(rgb(read(dark, "--glass-veil-ink")), bound(dark), [1, 1, 1]);
    const seat = Number(/--dock-control-active-bg: [^;]*?(\d+)%/.exec(dark)![1]) / 100;
    const rest = Number(/--_dock-word-rest: min\((\d+)%/.exec(shell)![1]) / 100;
    it("stands at the bound, open and folded", () => {
        expect(shell).toMatch(/--dock-plate-collapsed-tier: var\(--glass-bound\);\s*--dock-plate-expanded-tier: var\(--glass-bound\);/);
    });
    it("reads", () => {
        const word = contrast(over(ink, rest, plate), plate);
        expect(word).toBeGreaterThanOrEqual(4.5);
        expect(contrast(ink, over(ink, seat, plate))).toBeGreaterThanOrEqual(word);
    });
    it("keeps the plate's own lens while held, with none over its ink", () => {
        expect(shell).toMatch(/\.dock-plate:has\(> \.glass-grasp-carrier\[data-grasp="grasp"\]\) \{\s*backdrop-filter: var\(--dock-surface-blur\);/);
        expect(shell).toMatch(/\.dock-plate\s*> \.glass-grasp-carrier\[data-grasp\] \{\s*backdrop-filter: none;/);
    });
});

// In dark a plate lifts the coloured words that need it, and a menu's tinted row lifts all five,
// whatever the list stands on. Each takes the words on a fill of it along.
describe("the coloured words hold in dark, on a plate at the bound over white and on a card", () => {
    const strip = (f: string): string => readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const plates = strip("src/styles/glass/overlay-plate.css");
    const menu = strip("src/components/_shared/menu/menu.css");
    const lift = (source: string, name: string, token: string): Rgb => {
        const [, l, c] = new RegExp(`${name}: oklch\\(from var\\(${token}\\) max\\(l, ([\\d.]+)\\) min\\(c, ([\\d.]+)\\) h\\)`).exec(source)!;
        const [L, C, h] = read(dark, token).match(/[\d.]+/g)!.map(Number);
        return rgb(`oklch(${Math.max(L, Number(l))} ${Math.min(C, Number(c))} ${h})`);
    };
    const plate = over(rgb(read(dark, "--glass-veil-ink")), bound(dark), [1, 1, 1]);
    const card = rgb(read(dark, "--card"));
    const row = (ground: Rgb): Rgb => over(rgb(read(dark, "--section-color-5")), Number(read(colours, "--fill-selected")), ground);
    const fillInk = (source: string, name: string, token: string): Rgb => {
        expect(source).toContain(`${name}: oklch(from var(${token}-foreground) min(l, 0.22) c h);`);
        return rgb("oklch(0.22 0 0)");
    };
    it.each([["red", "--destructive"], ["primary", "--primary"], ["info", "--info"]])("%s in the plate", (name, token) => {
        const ink = lift(plates, `--_plate-${name}`, token);
        expect(contrast(ink, plate)).toBeGreaterThanOrEqual(4.5);
        expect(contrast(fillInk(plates, `--_plate-on-${name}`, token), ink)).toBeGreaterThanOrEqual(4.5);
    });
    it.each([["red", "--destructive"], ["primary", "--primary"], ["info", "--info"], ["success", "--success"], ["warning", "--warning"]])(
        "%s on a highlighted row",
        (name, token) => {
            const ink = lift(menu, `--_lit-${name}`, token);
            expect(contrast(ink, row(plate))).toBeGreaterThanOrEqual(4.5);
            expect(contrast(ink, row(card))).toBeGreaterThanOrEqual(4.5);
            expect(contrast(fillInk(menu, `--_lit-on-${name}`, token), ink)).toBeGreaterThanOrEqual(4.5);
        },
    );
    it("moves the words on a fill wherever it moves the colour, on one clock", () => {
        for (const [name, token] of [["red", "--destructive"], ["primary", "--primary"], ["info", "--info"], ["success", "--success"], ["warning", "--warning"]]) {
            const count = (text: string): number => menu.split(text).length - 1;
            expect(count(`    ${token}: `), token).toBe(count(`    ${token}-foreground: `));
            expect(count(`--_row-${name} var(--_row-clock)`), name).toBe(1);
            expect(count(`--_row-on-${name} var(--_row-clock)`), name).toBe(1);
        }
    });
});

// `--toggle-tint` takes any colour (components/toggle-group/styles.css), so its words are
// read here over a grid of every tint, on the pressed fill, on a Card and
// seated in a plate at the bound over the worst ground.
type Lch = [number, number, number];
const toLch = (c: Rgb): Lch => {
    const [r, g, b] = c.map(decode);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        Math.hypot(x, y),
        (Math.atan2(y, x) * 180) / Math.PI,
    ];
};
const toggles = readFileSync("src/components/toggle-group/styles.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
/** What a hand adds to a mark: the hover's step of the tint, light and dark, then the press's
 *  layer in the words' own ink (glass/control-surfaces.css), which are white in dark. */
const hovers = [/--_on-step: var\(--_on-hover, ([\d.]+)%\)/, /--_on-hover: ([\d.]+)%/].map((re) => Number(re.exec(toggles)?.[1]) / 100);
const surfaces = readFileSync("src/styles/glass/control-surfaces.css", "utf8");
const layer = Number(/\.toggle-group__item\.control-surface \{\s*--_press: ([\d.]+)%/.exec(surfaces)![1]) / 100;
const arms = [...toggles.matchAll(/([^{}]*)\{([^{}]*--_on-ink: oklch[^{}]*)\}/g)].map(([, selector, body]) => {
    const [, lSide, l, c] = /(min|max)\(l, ([\d.]+)\) min\(c, ([\d.]+)\)/.exec(body)!;
    return { selector, lSide, l: Number(l), c: Number(c), fill: Number(/--_on-fill: ([\d.]+)%/.exec(body)?.[1] ?? 13) / 100, step: hovers[lSide === "min" ? 0 : 1]! };
});
const [light, darkPage, darkSeat] = arms;
const steps = [0, 51, 102, 153, 204, 255];
const tints = steps.flatMap((r) => steps.flatMap((g) => steps.map((b) => [r / 255, g / 255, b / 255] as Rgb)));
const words = (arm: (typeof arms)[number], tint: Rgb): Rgb => {
    const [l, c, h] = toLch(tint);
    return rgb(`oklch(${(arm.lSide === "min" ? Math.min : Math.max)(l, arm.l)} ${Math.min(c, arm.c).toFixed(6)} ${h.toFixed(4)})`);
};
/** The lowest contrast of any tint's words over `ground`, on its hovered fill and pressed. */
const worst = (arm: (typeof arms)[number], ground: Rgb): number =>
    Math.min(
        ...tints.flatMap((t) => {
            const fill = over(t, arm.fill + arm.step, ground);
            const pressed: Rgb = arm.lSide === "max" ? [1, 1, 1] : words(arm, t);
            return [contrast(words(arm, t), fill), contrast(pressed, over(pressed, layer, fill))];
        }),
    );

describe("a tinted toggle's words hold 4.5:1 for every tint, hovered and pressed", () => {
    it("declares three arms: light, dark, and seated in dark", () => {
        expect(arms).toHaveLength(3);
        expect(darkPage.selector).toContain(":where(.dark)");
        expect(darkSeat.selector).toContain("[data-seats]");
        for (const arm of arms) expect(arm.step).toBeGreaterThan(0);
        expect(toggles).toMatch(/:where\(\.dark\) \.toggle-group__item:is\(\[aria-checked="true"\], \[aria-pressed="true"\]\):is\(:active, \[data-glass-press\]\):not\(:disabled\) \{\s*--_on-ink: white;/);
    });
    it("light: on the page, and seated over black", () => {
        expect(worst(light, rgb(read(colours, "--card")))).toBeGreaterThanOrEqual(4.5);
        const plate = over(rgb(read(colours, "--card")), bound(glass), [0, 0, 0]);
        expect(worst(light, plate)).toBeGreaterThanOrEqual(4.5);
    });
    it("dark: on the page, and seated over white", () => {
        expect(worst(darkPage, rgb(read(dark, "--card")))).toBeGreaterThanOrEqual(4.5);
        const plate = over(rgb(read(dark, "--glass-veil-ink")), bound(dark), [1, 1, 1]);
        expect(worst(darkSeat, plate)).toBeGreaterThanOrEqual(4.5);
    });
});

// A rung is arithmetic resolved where it is declared, so a `.dark` element below the light arm
// declares the sums again. It stands in two places: under a light page's root, and in a shadow
// root, where `:root` matches nothing and the host carries the light arm.
describe("a dark section works its rungs out again", () => {
    const [, selector, body] = /\n\s*([^{};]*\S)\s+\.dark \{([^}]*)\}/.exec(glass)!;
    const sums = (source: string): string[] =>
        [...source.matchAll(/(--glass-(?:veil|plate)-(?:wash|quiet|resting|floating|overlay|chassis|dock|crown|dialog|sheet)):\s*([^;]+);/g)].map(
            ([, name, value]) => `${name}: ${value.replace(/\s+/g, " ")}`,
        );
    it("under a light page's root and under a shadow host, at no added weight", () => {
        expect(selector).toBe(":where(:root:not(.dark), :host)");
    });
    it("declares every rung and plate colour the root does, as the root does", () => {
        const root = sums(glass.slice(0, glass.indexOf(selector)));
        expect(root).toHaveLength(17);
        expect(sums(body)).toEqual(root);
    });
    it("a dock asks for no ceiling, on an element that is `.dark` too", () => {
        const veil = readFileSync("src/styles/glass/veil.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
        const ceilings = [...veil.matchAll(/([^{}]+)\{\s*--_glass-plate-ceiling:\s*([\d.]+)/g)].map(([, s, v]) => [s.trim(), v]);
        expect(ceilings).toEqual([[".dark", "0.215"], [".glass-dock", "1"]]);
    });
});
