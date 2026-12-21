// The corners lane's witness (shape-1140/tools/witness.mjs), copied for the 11.4.0 landing,
// part 2: its serve, its tree and its readings are this folder's.
// witness.mjs --dist <trees/dist-label> --engine chromium|webkit --label <name>
//   [--cells controls,theme,bar,seated,reach,opaque,census] [--widths 1440,390]
//   [--schemes light,dark] [--routes forms/inputs,...|all]
// The shape-1140 lane's witness. It serves a built tree from this process (tools/serve.mjs,
// stopped in `finally`), opens one browser, and a context per cell, each closed in
// `finally`. Writes readings/<label>-<engine>.json. Cells:
//   controls  the harness's controls page through the classifier (tools/classify.js):
//             every control at 6, every surface at 10, every mark at 4, every capsule
//             round; the Chip at its four shapes and its remove button.
//   theme     the controls page and the surfaces page with a Dialog open, the three role
//             tokens set to 4 px on <html>: every control, surface and mark at 4, the pill
//             Chip still the pill; the relay box inside the Dialog at the floor.
//   bar       `--radius-bar: 2px` on <html>: the wrapped Button and ToggleGroup item take
//             `data-shape="bar"` and draw 2 px, at a fine pointer and at a coarse one.
//   seated    the seated page: per set (bare, in a GlassDock, in an open Popover) the track,
//             the selected indicator, the toggle items, the field and the Select trigger,
//             each one's fill, backdrop, shadow and edge; by pixels, the contrast of the
//             field's edge, the Select trigger's, the selected tab's and the selected item's
//             against the plate above each (3 px; 2 px for the tab, inside the track's
//             trim), which must be 3:1 or more where seated.
//   reach     the dock page with motion allowed (under reduced motion the plate's corner
//             holds still): the pill dock's plate corners at the run's start (its end cut)
//             and scrolled to the middle (both cut), the rounded dock's rest, and the dock
//             seats' corners.
//   opaque    the surfaces page with each overlay open: as shipped, with data-glass="opaque"
//             on <html>, and (Chromium) under emulated prefers-reduced-transparency; each
//             surface's background, rim layers, outer layers and backdrop-filter, the root's
//             and body's background, a Card under a <div data-glass="opaque">, and an
//             opaque-surface Card.
//   census    the demo's story pages through the classifier (light, the scheme does not move
//             a corner).
//   focus     (round 2) the surfaces page: a plain Card, a `.glass-card` holding a button, a
//             Card under the 11.2.1 changelog's focus rule and a Card under value.js's embed
//             rule, each one's box-shadow and border at rest and with its button focused
//             from the keyboard (Tab once, then focus(); `:focus-visible` is read back).
//   scan      (round 2) the demo's story pages with data-glass="opaque" on <html> before
//             any script runs: every element whose backdrop-filter is not `none`, those in
//             a dock listed apart (R-21 leaves the dock to its redesign).
// Round 2 also reads, in `seated`, an unchecked checkbox, radio and switch in each set and a
// fourth set on a glass Card that seats nothing; and in `opaque`, the deep Card, the veil
// Card, the deep Surface, the primary and secondary Buttons, and every element on the page
// whose backdrop-filter is not `none`.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../serve.mjs"; // the landing's copy

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const CLASSIFY = readFileSync(join(HERE, "classify.js"), "utf8");

const opt = { dist: "", engine: "chromium", label: "x", cells: "controls,theme,bar,seated,reach,opaque", widths: "1440,390", schemes: "light,dark", routes: "all" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const CELLS = new Set(opt.cells.split(","));
const WIDTHS = opt.widths.split(",").map(Number);
const SCHEMES = opt.schemes.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const STORY_ROUTES = (() => {
    const T = resolve(HERE, "../../trees/t/demo/stories"); // the landing's tree
    const out = [];
    for (const sec of ["compositions", "containers", "data", "display", "dock", "feedback", "forms", "foundations", "motion", "navigation"]) {
        const src = readFileSync(join(T, sec, "routes.ts"), "utf8");
        for (const m of src.matchAll(/\{ id: "([a-z0-9-]+)"/g)) out.push(`${sec}/${m[1]}`);
    }
    return out;
})();

async function newContext(browser, w, scheme, extra = {}) {
    return browser.newContext({
        viewport: { width: w, height: w <= 500 ? 844 : 900 },
        deviceScaleFactor: 2,
        colorScheme: scheme,
        reducedMotion: "reduce",
        ...extra,
    });
}

async function harness(context, base, query, { reduceTransparency = false } = {}) {
    const page = await context.newPage();
    if (reduceTransparency) {
        const cdp = await context.newCDPSession(page);
        await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }] });
    }
    await page.goto(`${base}/?${query}`);
    await page.waitForFunction(() => window.__shapeReady === true, null, { timeout: 30000 });
    await sleep(500);
    return page;
}

const classify = (page, want) => page.evaluate(([src, w]) => (0, eval)(src)(w), [CLASSIFY, want ?? {}]);

// WCAG contrast of two sRGB triples.
const lum = ([r, g, b]) => {
    const f = (c) => {
        c /= 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
};

// The edge pixel at the top of `rect` (the two device rows of its 1 px edge, the one that
// differs most from the plate) and the plate pixel 3 px above it, read from a screenshot
// decoded in the page.
async function edgeContrast(page, rect, above = 3) {
    const x = Math.round(rect.x + rect.width / 2);
    const clip = { x: x - 2, y: Math.max(0, Math.floor(rect.y) - 5), width: 4, height: 9 };
    const png = await page.screenshot({ clip });
    const px = await page.evaluate(async (b64) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const c = document.createElement("canvas");
        c.width = img.width;
        c.height = img.height;
        const g = c.getContext("2d");
        g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data;
        const rows = [];
        for (let y = 0; y < c.height; y++) {
            const i = (y * c.width + Math.floor(c.width / 2)) * 4;
            rows.push([d[i], d[i + 1], d[i + 2]]);
        }
        return rows;
    }, png.toString("base64"));
    // DPR 2: device row k covers css y0 + k/2. The edge's top css row is rect.y.
    const y0 = clip.y;
    const edgeRow = Math.round((rect.y - y0) * 2);
    const plate = px[Math.round((rect.y - above - y0) * 2)];
    const cands = [px[edgeRow], px[edgeRow + 1]].filter(Boolean);
    const best = cands.map((e) => ({ e, c: contrast(e, plate) })).sort((a, b) => b.c - a.c)[0];
    return { edge: best.e, plate, ratio: Math.round(best.c * 100) / 100 };
}

const out = { label: opt.label, engine: opt.engine, dist: opt.dist, at: new Date().toString(), cells: {} };
const put = (cell, key, value) => {
    out.cells[cell] ??= {};
    out.cells[cell][key] = value;
};

const server = await serve(resolve(opt.dist));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw[opt.engine].launch();
try {
    for (const w of WIDTHS) {
        for (const scheme of SCHEMES) {
            const v = `${w}-${scheme}`;
            const q = (s) => `${s}${scheme === "dark" ? "&scheme=dark" : ""}`;
            if (CELLS.has("controls")) {
                const context = await newContext(browser, w, scheme);
                try {
                    const page = await harness(context, base, q("c=controls"));
                    put("controls", v, await classify(page));
                } finally {
                    await context.close();
                }
            }
            if (CELLS.has("theme")) {
                const context = await newContext(browser, w, scheme);
                try {
                    const want = { control: 4, surface: 4, mark: 4 };
                    const a = await harness(context, base, q("c=controls&theme=4"));
                    const controls = await classify(a, want);
                    const b = await harness(context, base, q("c=surfaces&which=dialog&theme=4"));
                    const surfaces = await classify(b, want);
                    const relay = await b.evaluate(() => {
                        const el = document.querySelector("[data-cell=relay-in-dialog]");
                        return el ? getComputedStyle(el).borderTopLeftRadius : null;
                    });
                    put("theme", v, { controls, surfaces, relayInDialog: relay });
                } finally {
                    await context.close();
                }
            }
            if (CELLS.has("bar")) {
                const rows = {};
                for (const pointer of ["fine", "coarse"]) {
                    const extra = pointer === "coarse" ? (opt.engine === "chromium" ? { hasTouch: true, isMobile: true } : { hasTouch: true }) : {};
                    const context = await newContext(browser, w, scheme, extra);
                    try {
                        const page = await harness(context, base, q("c=controls&bar=2"));
                        rows[pointer] = await page.evaluate(() => {
                            const read = (sel) => {
                                const el = document.querySelector(sel);
                                if (!el) return null;
                                const cs = getComputedStyle(el);
                                return { shape: el.getAttribute("data-shape"), r: cs.borderTopLeftRadius, h: Math.round(el.getBoundingClientRect().height) };
                            };
                            return {
                                coarse: matchMedia("(pointer: coarse)").matches,
                                wrappedButton: read("[data-cell=wrapped-button]"),
                                wrappedToggle: read("[data-cell=wrapped-toggle]"),
                                wideStrip: read("[data-cell=wide-strip]"),
                                plainButton: read("[data-group=buttons] .button"),
                            };
                        });
                    } finally {
                        await context.close();
                    }
                }
                put("bar", v, rows);
            }
            if (CELLS.has("seated")) {
                const context = await newContext(browser, w, scheme);
                try {
                    const page = await harness(context, base, q("c=seated"));
                    const sets = {};
                    for (const set of ["bare", "card", "dock", "popover"]) {
                        const read = await page.evaluate((set) => {
                            const root = document.querySelector(`[data-set=${set}]`);
                            if (!root) return null;
                            const one = (sel) => {
                                const el = root.querySelector(sel);
                                if (!el) return null;
                                const cs = getComputedStyle(el);
                                const b = el.getBoundingClientRect();
                                return {
                                    bg: cs.backgroundColor,
                                    bgImage: cs.backgroundImage.slice(0, 60),
                                    backdrop: cs.backdropFilter ?? cs.webkitBackdropFilter,
                                    shadow: cs.boxShadow.slice(0, 160),
                                    border: cs.borderTopColor,
                                    rect: { x: b.x, y: b.y, width: b.width, height: b.height },
                                };
                            };
                            return {
                                seatedContext: !!root.querySelector(".field-control")?.closest("[data-seats], .glass-dock"),
                                track: one(".glass-capsule-track"),
                                indicator: one(".segmented-indicator"),
                                itemOff: one('.toggle-group__item[data-state="off"]'),
                                itemOn: one('.toggle-group__item[data-state="on"]'),
                                field: one(".field-control"),
                                trigger: one("[data-slot=select-trigger]"),
                                sliderTrack: one(".slider-track"),
                                inkPerimeter: getComputedStyle(root.querySelector(".field-control") ?? root).getPropertyValue("--ink-perimeter").trim(),
                                bits: Object.fromEntries(["checkbox", "radio", "switch"].map((b) => {
                                    const f = root.querySelector(`[data-bit=${b}] .control-bit__face`);
                                    return [b, f ? getComputedStyle(f).borderTopColor : null];
                                })),
                            };
                        }, set);
                        if (read) {
                            read.contrast = {};
                            const SEL = { field: ".field-control", indicator: ".segmented-indicator", itemOn: '.toggle-group__item[data-state="on"]', trigger: "[data-slot=select-trigger]", checkbox: "[data-bit=checkbox] .control-bit__face", radio: "[data-bit=radio] .control-bit__face", switch: "[data-bit=switch] .control-bit__face" };
                            for (const [k, sel] of Object.entries(SEL)) {
                                try {
                                    // The Popover focuses its first tab as it opens; its ring is
                                    // not the edge being read.
                                    await page.evaluate(() => document.activeElement?.blur?.());
                                    const loc = page.locator(`[data-set=${set}] ${sel}`).first();
                                    await loc.scrollIntoViewIfNeeded();
                                    await sleep(150);
                                    const box = await loc.boundingBox();
                                    read.contrast[k] = await edgeContrast(page, box, k === "indicator" ? 2 : 3);
                                } catch (e) {
                                    read.contrast[k] = { error: String(e).split("\n")[0].slice(0, 160) };
                                }
                            }
                        }
                        sets[set] = read;
                    }
                    put("seated", v, sets);
                } finally {
                    await context.close();
                }
            }
            if (CELLS.has("reach")) {
                // Motion allowed: under reduced motion the plate's corner holds still
                // (dock/styles/run.css), so the cut is read where it is drawn.
                const context = await newContext(browser, w, scheme, { reducedMotion: "no-preference" });
                try {
                    const page = await harness(context, base, q("c=dock"));
                    const read = () =>
                        page.evaluate(() => {
                            const plate = (sel) => {
                                const el = document.querySelector(`${sel} .dock-plate`);
                                if (!el) return null;
                                const cs = getComputedStyle(el);
                                return [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius];
                            };
                            const seats = [...document.querySelectorAll("[data-dock] .glass-dock button")].map((b) => getComputedStyle(b).borderTopLeftRadius);
                            return { pill: plate("[data-dock=pill]"), rounded: plate("[data-dock=rounded]"), seats: [...new Set(seats)] };
                        });
                    const atStart = await read();
                    await page.evaluate(() => {
                        const run = document.querySelector("[data-dock=pill] .dock-run");
                        if (run) run.scrollLeft = (run.scrollWidth - run.clientWidth) / 2;
                    });
                    await sleep(900);
                    const midway = await read();
                    put("reach", v, { atStart, midway });
                } finally {
                    await context.close();
                }
            }
            if (CELLS.has("focus")) {
                const context = await newContext(browser, w, scheme);
                try {
                    const page = await harness(context, base, q("c=surfaces"));
                    const read = () =>
                        page.evaluate(() => {
                            const r = {};
                            for (const k of ["card", "glass-card", "card-hook", "card-embed"]) {
                                const el = document.querySelector(`[data-cell=${k}]`);
                                const cs = getComputedStyle(el);
                                r[k] = { shadow: cs.boxShadow, border: cs.borderTopColor };
                            }
                            return r;
                        });
                    const rest = await read();
                    const focused = {};
                    for (const [k, btn] of [["glass-card", "glass-card-button"], ["card-hook", "card-hook-button"]]) {
                        await page.evaluate(() => document.activeElement?.blur?.());
                        await page.keyboard.press("Tab");
                        await page.evaluate((b) => document.querySelector(`[data-cell=${b}]`).focus(), btn);
                        await sleep(700);
                        const fv = await page.evaluate((b) => document.querySelector(`[data-cell=${b}]`).matches(":focus-visible"), btn);
                        focused[k] = { focusVisible: fv, ...(await read())[k] };
                    }
                    put("focus", v, { rest, focused });
                } finally {
                    await context.close();
                }
            }
            if (CELLS.has("opaque")) {
                const res = {};
                const modes = opt.engine === "chromium" ? ["shipped", "opaque", "reduce"] : ["shipped", "opaque"];
                for (const which of ["", "dialog", "sheet", "popover", "menu", "select", "hint"]) {
                    res[which || "page"] = {};
                    for (const mode of modes) {
                        const context = await newContext(browser, w, scheme);
                        try {
                            const page = await harness(context, base, q(`c=surfaces&which=${which}${mode === "opaque" ? "&opaque=root" : ""}`), { reduceTransparency: mode === "reduce" });
                            res[which || "page"][mode] = await page.evaluate(() => {
                                const split = (bs) => {
                                    const layers = [];
                                    let d = 0;
                                    let cur = "";
                                    for (const ch of bs) {
                                        if (ch === "(") d++;
                                        else if (ch === ")") d--;
                                        if (ch === "," && d === 0) {
                                            layers.push(cur.trim());
                                            cur = "";
                                        } else cur += ch;
                                    }
                                    layers.push(cur.trim());
                                    return layers;
                                };
                                const one = (el) => {
                                    const cs = getComputedStyle(el);
                                    const layers = cs.boxShadow === "none" ? [] : split(cs.boxShadow);
                                    return {
                                        bg: cs.backgroundColor,
                                        bgImage: cs.backgroundImage === "none" ? "none" : cs.backgroundImage.slice(0, 200),
                                        rim: layers.filter((l) => /\binset\b/.test(l)),
                                        outer: layers.filter((l) => !/\binset\b/.test(l)),
                                        backdrop: cs.backdropFilter ?? cs.webkitBackdropFilter,
                                    };
                                };
                                const surfaces = {};
                                for (const [k, sel] of Object.entries({
                                    card: "[data-cell=card]",
                                    cardRoom: "[data-cell=card-room]",
                                    cardOpaque: "[data-cell=card-opaque]",
                                    cardUnderDiv: "[data-cell=card-under-div]",
                                    toast: "[data-slot=toast]",
                                    dialog: "[data-slot=dialog-content]",
                                    sheet: "[data-slot=sheet-content]",
                                    halo: "[data-slot=glass-graded-halo]",
                                    popover: "[data-slot=popover-content]",
                                    menu: "[data-slot=menu-content]",
                                    select: "[data-slot=select-content]",
                                    hint: "[data-slot=tooltip-content]",
                                    veil: ".glass-focus-veil",
                                    cardDeep: "[data-cell=card-deep]",
                                    cardVeil: "[data-cell=card-veil]",
                                    surfaceDeep: "[data-cell=surface-deep]",
                                    glassCard: "[data-cell=glass-card]",
                                    cardHook: "[data-cell=card-hook]",
                                    cardEmbed: "[data-cell=card-embed]",
                                    buttonPrimary: "[data-cell=button-primary]",
                                    buttonSecondary: "[data-cell=button-secondary]",
                                })) {
                                    const el = document.querySelector(sel);
                                    if (el) surfaces[k] = { ...one(el), display: getComputedStyle(el).display };
                                }
                                const scan = [];
                                for (const el of document.querySelectorAll("*")) {
                                    const cs = getComputedStyle(el);
                                    const b = cs.backdropFilter ?? cs.webkitBackdropFilter;
                                    if (!b || b === "none" || cs.display === "none") continue;
                                    const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).slice(0, 4).join(".") : "";
                                    scan.push({ el: `${el.tagName.toLowerCase()}${el.dataset.slot ? `[${el.dataset.slot}]` : ""}${el.dataset.cell ? `{${el.dataset.cell}}` : ""}.${cls}`, b: b.slice(0, 60), dock: !!el.closest(".glass-dock") });
                                }
                                return {
                                    rootBg: getComputedStyle(document.documentElement).backgroundColor,
                                    bodyBg: getComputedStyle(document.body).backgroundColor,
                                    surfaces,
                                    scan,
                                };
                            });
                        } finally {
                            await context.close();
                        }
                    }
                }
                put("opaque", v, res);
            }
        }
    }
    if (CELLS.has("scan")) {
        const routes = opt.routes === "all" ? STORY_ROUTES : opt.routes.split(",");
        for (const w of WIDTHS) {
            for (const scheme of SCHEMES) {
                const context = await newContext(browser, w, scheme);
                try {
                    await context.addInitScript((s) => {
                        try {
                            localStorage.setItem("vueuse-color-scheme", s);
                        } catch {}
                        // The init script runs before the parser makes <html>, so the
                        // attribute goes on the moment it exists, before any script runs.
                        const set = () => document.documentElement?.setAttribute("data-glass", "opaque");
                        if (document.documentElement) set();
                        else
                            new MutationObserver((_, o) => {
                                if (!document.documentElement) return;
                                set();
                                o.disconnect();
                            }).observe(document, { childList: true });
                    }, scheme);
                    const page = await context.newPage();
                    const rows = {};
                    for (const r of routes) {
                        try {
                            await page.goto(`${base}/${r}`, { waitUntil: "load", timeout: 30000 });
                            await page.evaluate(() => document.fonts.ready);
                            await sleep(700);
                            rows[r] = await page.evaluate(() => {
                                const out = [];
                                for (const el of document.querySelectorAll("*")) {
                                    const cs = getComputedStyle(el);
                                    const b = cs.backdropFilter ?? cs.webkitBackdropFilter;
                                    if (!b || b === "none" || cs.display === "none" || cs.visibility === "hidden") continue;
                                    const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).slice(0, 4).join(".") : "";
                                    out.push({ el: `${el.tagName.toLowerCase()}${el.dataset.slot ? `[${el.dataset.slot}]` : ""}.${cls}`, b: b.slice(0, 60), dock: !!el.closest(".glass-dock") });
                                }
                                return { switched: document.documentElement.getAttribute("data-glass"), out };
                            });
                        } catch (e) {
                            rows[r] = { error: String(e).slice(0, 200) };
                        }
                    }
                    put("scan", `${w}-${scheme}`, rows);
                } finally {
                    await context.close();
                }
            }
        }
    }
    if (CELLS.has("census")) {
        const routes = opt.routes === "all" ? STORY_ROUTES : opt.routes.split(",");
        for (const w of WIDTHS) {
            const context = await newContext(browser, w, "light");
            try {
                const page = await context.newPage();
                const rows = {};
                for (const r of routes) {
                    try {
                        await page.goto(`${base}/${r}`, { waitUntil: "load", timeout: 30000 });
                        await page.evaluate(() => document.fonts.ready);
                        await sleep(900);
                        rows[r] = await classify(page);
                    } catch (e) {
                        rows[r] = { error: String(e).slice(0, 200) };
                    }
                }
                put("census", `${w}-light`, rows);
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
    server.close();
}
mkdirSync(join(HERE, "../../readings/shape"), { recursive: true }); // the landing's readings
const file = join(HERE, "../../readings/shape", `${opt.label}-${opt.engine}.json`);
writeFileSync(file, JSON.stringify(out, null, 1));
console.log(`wrote ${file}`);
