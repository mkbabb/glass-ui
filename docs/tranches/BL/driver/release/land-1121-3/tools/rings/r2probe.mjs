// Copied for the 11.2.1 landing's third part from the rings lane; pages are this seat's scratch
// tree's builds (rw-dist-<tree>): base (63f2dc716) and head. VW sets the viewport's width.
// r2/probe.mjs <engine> <out.json> [schemes] [reduced] [forced]: round 2's reads over each tree's
// build of tools/w (mount r2, and dialog for the Dialog's close), served by a route on a fake host,
// so no server runs. One browser per run; a fresh context per tree and scheme; every page, context
// and the browser closed in finally. forced=1 emulates forced colours (Chromium only).
// R2_ONLY=invalid reads the invalid Checkbox alone.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const [engine = "chromium", outPath, schemeArg = "light,dark", reduced = "0", forced = "0", treeArg = "base,head"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(TREES, `rw-dist-${tree}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

// [name, element to focus, element that draws the ring ("" = the focused element)]
const RINGS = [
    ["button", "#r-btn", ""],
    ["quiet", "#r-quiet-off", ""],
    ["chip", "#r-chip", ""],
    ["switch", "#r-switch", "#r-switch .control-bit__face"],
    ["checkbox", "#r-check", "#r-check .control-bit__face"],
    ["radio", "#r-radio [role=radio]", "#r-radio [role=radio] .control-bit__face"],
    ["input", "#r-input", ""],
    ["select", "#r-select", ""],
    ["slider", "#r-slider [role=slider]", "#r-slider .slider-track"],
    ["range-end", "#r-range [role=slider]", ""],
    ["sortable", "#r-sortable .sortable-handle", ""],
    ["timeline", "#r-timeline .tl__mark", ""],
    ["tab", "#r-tabs .segmented-tab[tabindex='0']", ""],
    ["tab-underline", "#r-tabsu .segmented-tab[tabindex='0']", ""],
    ["toggle", "#r-toggle [data-state='on']", ""],
    ["fading", "#r-fading", ""],
    ["darkmode", "#r-dark button", ""],
    ["card-option", "#r-card", ""],
    ["command-field", "#r-command input", "#r-command .command__input-wrapper"],
    ["popover-plate", "#r-pop", ""],
    ["resting-plate", "#r-plate", ""],
    ["disclosure", "#r-acc .disclosure-trigger", ""],
    ["menu-trigger", "#r-grid .menu__trigger", ""],
    ["input-bar", "#r-bar-field", "#r-bar"],
    ["interactive-item", "#r-item", ""],
    ["sort-header", "#r-table .data-table-sort", ""],
    ["table-card", "#r-cards .data-table-card.data-table-row-interactive:not([data-state='selected'])", ""],
];

/* Per-frame alpha of the ring's outline after a keyboard focus, then after the blur. */
async function frames(page, fs, rs) {
    await page.keyboard.press("Shift");
    return page.evaluate(async ([fs, rs]) => {
        const alpha = (c, s) => {
            if (s === "none") return 0;
            if (!c || c === "transparent") return 0;
            const m = c.match(/\/\s*([\d.]+%?)\s*\)$/);
            if (m) return m[1].endsWith("%") ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
            const r = c.match(/^rgba\(([^)]*)\)$/);
            if (r) return parseFloat(r[1].split(",")[3]);
            return 1;
        };
        const f = document.querySelector(fs);
        const r = rs ? document.querySelector(rs) : f;
        if (!f || !r) return { found: false };
        f.scrollIntoView({ block: "center" });
        // A control focused on mount (the Dialog's close) hands focus to another control in
        // its scope first, so its own focus is read from rest.
        if (document.activeElement === f) {
            const other = [...(f.closest("[role=dialog]") ?? document).querySelectorAll("button")].find((b) => b !== f);
            other?.focus();
            await new Promise((res) => setTimeout(res, 450));
        }
        const read = () => {
            const cs = getComputedStyle(r);
            return Math.round(alpha(cs.outlineColor, cs.outlineStyle) * 100) / 100;
        };
        const raf = () => new Promise((res) => requestAnimationFrame(() => res()));
        const ms = { on: [], off: [] };
        const run = async (act, key) => {
            const out = [read()];
            const t0 = performance.now();
            act();
            for (let i = 0; i < 14; i++) {
                await raf();
                out.push(read());
                ms[key].push(Math.round(performance.now() - t0));
            }
            return out;
        };
        const on = await run(() => f.focus(), "on");
        const fv = f.matches(":focus-visible") || !!f.closest(":focus-within");
        await new Promise((res) => setTimeout(res, 350));
        const restyle = getComputedStyle(r);
        const focused = `${restyle.outlineStyle} ${restyle.outlineWidth} @${restyle.outlineOffset}`;
        const off = await run(() => f.blur(), "off");
        await new Promise((res) => setTimeout(res, 350));
        const cs = getComputedStyle(r);
        const mids = (xs) => xs.filter((a) => a > 0.02 && a < Math.max(...xs) - 0.02).length;
        const who = fv ? undefined : `${document.activeElement?.tagName}.${document.activeElement?.className} / ${f.outerHTML.slice(0, 160)}`;
        return { found: true, fv, who, on, off, ms, midsOn: mids(on), midsOff: mids(off), focused, rest: `${cs.outlineStyle} ${cs.outlineWidth} @${cs.outlineOffset}` };
    }, [fs, rs]);
}

/* An invalid Checkbox: its face's ring at rest and under a keyboard focus, beside the
   destructive ink and the house ring's. */
async function invalid(page) {
    await page.evaluate(() => document.querySelector("#r-check")?.setAttribute("data-invalid", ""));
    const read = () =>
        page.evaluate(() => {
            const face = document.querySelector("#r-check .control-bit__face");
            const cs = getComputedStyle(face);
            const probe = document.createElement("i");
            document.body.append(probe);
            probe.style.color = "var(--destructive)";
            const destructive = getComputedStyle(probe).color;
            probe.style.color = "var(--focus-ring-color)";
            const ring = getComputedStyle(probe).color;
            probe.remove();
            return { outline: `${cs.outlineStyle} ${cs.outlineColor}`, border: cs.borderTopColor, destructive, ring };
        });
    const rest = await read();
    await page.keyboard.press("Shift");
    await page.focus("#r-check");
    await sleep(400);
    const focused = await read();
    await page.evaluate(() => {
        document.activeElement?.blur();
        document.querySelector("#r-check")?.removeAttribute("data-invalid");
    });
    await sleep(400);
    return { rest, focused };
}

/* Decode a PNG in the page and hand back its RGBA bytes. */
const decode = (page, png) =>
    page.evaluate(async (b64) => {
        const im = new Image();
        await new Promise((res) => {
            im.onload = res;
            im.src = "data:image/png;base64," + b64;
        });
        const cv = document.createElement("canvas");
        cv.width = im.width;
        cv.height = im.height;
        const g = cv.getContext("2d");
        g.drawImage(im, 0, 0);
        return { w: im.width, h: im.height, d: Array.from(g.getImageData(0, 0, im.width, im.height).data) };
    }, png.toString("base64"));

const lin = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100;
};
const oklab = ([r, g, b]) => {
    const [R, G, B] = [lin(r), lin(g), lin(b)];
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
const dE = (a, b) => {
    const [p, q] = [oklab(a), oklab(b)];
    return Math.round(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) * 10000) / 100;
};

/* Pixels a keyboard focus changes round a card (focused against blurred, a channel > 8). */
async function focusDiff(page, sel) {
    const box = await page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        el.scrollIntoView({ block: "center" });
        const r = el.getBoundingClientRect();
        return { x: Math.round(r.x - 8), y: Math.round(r.y - 8), width: Math.round(r.width + 16), height: Math.round(r.height + 16) };
    }, sel);
    if (!box) return { found: false };
    await page.keyboard.press("Shift");
    await page.evaluate((s) => document.querySelector(s).focus(), sel);
    await sleep(450);
    const fv = await page.evaluate((s) => document.querySelector(s).matches(":focus-visible"), sel);
    const on = await decode(page, await page.screenshot({ clip: box }));
    await page.evaluate(() => document.activeElement?.blur?.());
    await sleep(450);
    const off = await decode(page, await page.screenshot({ clip: box }));
    let n = 0;
    for (let i = 0; i < on.d.length; i += 4) if (Math.max(Math.abs(on.d[i] - off.d[i]), Math.abs(on.d[i + 1] - off.d[i + 1]), Math.abs(on.d[i + 2] - off.d[i + 2])) > 8) n++;
    // The selection band (2 px inside a 1 px border) against the card's fill just inside it, on
    // the left edge's middle third, read off the blurred frame.
    const px = (x, y) => off.d.slice((y * off.w + x) * 4, (y * off.w + x) * 4 + 3);
    const bands = [];
    for (let y = Math.round(box.height / 3); y < Math.round((2 * box.height) / 3); y += 2) bands.push(ratio(px(8 + 2, y), px(8 + 6, y)));
    bands.sort((a, b) => a - b);
    return { found: true, fv, changedPx: n, bandMin: bands[0], bandMedian: bands[bands.length >> 1] };
}

/* The Switch's thumb, per frame, as `disabled` flips on and back off. */
async function disable(page) {
    return page.evaluate(async () => {
        const th = document.querySelector("#r-switch .switch__thumb");
        if (!th) return { found: false };
        const raf = () => new Promise((res) => requestAnimationFrame(() => res()));
        const run = async (v) => {
            const out = [];
            window.__m.disable(v);
            for (let i = 0; i < 16; i++) {
                await raf();
                const cs = getComputedStyle(th);
                out.push(`${cs.backgroundColor} | ${cs.boxShadow.slice(0, 48)}`);
            }
            return out;
        };
        const on = await run(true);
        await new Promise((res) => setTimeout(res, 700));
        const off = await run(false);
        const distinct = (xs) => [...new Set(xs)].length;
        return { found: true, onDistinct: distinct(on), offDistinct: distinct(off), on: [on[0], on.at(-1)], off: [off[0], off.at(-1)] };
    });
}

/* A control's fill at rest, under the pointer and held down: the computed background's alpha
   (a quiet toggle) and a pixel inside the capsule's end (a glass Button). */
async function states(page, sel) {
    const r = await page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        el.scrollIntoView({ block: "center" });
        const b = el.getBoundingClientRect();
        return { x: b.x, y: b.y, w: b.width, h: b.height };
    }, sel);
    if (!r) return { found: false };
    const spot = { x: Math.round(r.x + Math.min(12, r.h / 2)), y: Math.round(r.y + r.h / 2) };
    const read = async () => {
        const bg = await page.evaluate((s) => getComputedStyle(document.querySelector(s)).backgroundColor, sel);
        const im = await decode(page, await page.screenshot({ clip: { x: spot.x - 1, y: spot.y - 1, width: 3, height: 3 } }));
        return { bg, px: im.d.slice(16, 19) };
    };
    await page.mouse.move(2, 2);
    await sleep(450);
    const rest = await read();
    await page.mouse.move(r.x + r.w / 2, r.y + r.h / 2);
    await sleep(450);
    const hover = await read();
    await page.mouse.down();
    await sleep(450);
    const press = await read();
    await page.mouse.up();
    await page.mouse.move(2, 2);
    await sleep(300);
    return { found: true, rest: rest.bg, hover: hover.bg, press: press.bg, dE: { restHover: dE(rest.px, hover.px), hoverPress: dE(hover.px, press.px), restPress: dE(rest.px, press.px) } };
}

/* A Button's words against its own fill over the page, from computed colours composited on a
   canvas (the page's colour, then the Button's fill, then the words). */
async function words(page, sel) {
    return page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return { found: false };
        const cv = document.createElement("canvas");
        cv.width = cv.height = 1;
        const g = cv.getContext("2d");
        const px = (...fills) => {
            g.clearRect(0, 0, 1, 1);
            for (const f of fills) {
                g.fillStyle = f;
                g.fillRect(0, 0, 1, 1);
            }
            return Array.from(g.getImageData(0, 0, 1, 1).data.slice(0, 3));
        };
        let ground = "";
        for (let e = el.parentElement; e && !ground; e = e.parentElement) {
            const c = getComputedStyle(e).backgroundColor;
            if (c && c !== "transparent" && c !== "rgba(0, 0, 0, 0)") ground = c;
        }
        ground ||= getComputedStyle(document.documentElement).backgroundColor || "#fff";
        const fill = getComputedStyle(el).backgroundColor;
        const ink = getComputedStyle(el).color;
        const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        const lum = ([r, g2, b]) => 0.2126 * lin(r) + 0.7152 * lin(g2) + 0.0722 * lin(b);
        const a = lum(px(ground, fill)), b = lum(px(ground, fill, ink));
        return { found: true, ink, fill, ratio: Math.round(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)) * 100) / 100 };
    }, sel);
}

/* Forced colours: each ring's outline at rest and under keyboard focus. */
async function forcedRest(page) {
    const out = {};
    for (const [name, fs, rs] of RINGS) {
        await page.keyboard.press("Shift");
        out[name] = await page.evaluate(async ([fs, rs]) => {
            const f = document.querySelector(fs);
            const r = rs ? document.querySelector(rs) : f;
            if (!f || !r) return { found: false };
            const st = () => {
                const cs = getComputedStyle(r);
                return `${cs.outlineStyle} ${cs.outlineColor}`;
            };
            const rest = st();
            f.focus();
            await new Promise((res) => setTimeout(res, 300));
            const focus = st();
            f.blur();
            await new Promise((res) => setTimeout(res, 300));
            return { found: true, rest, focus, after: st() };
        }, [fs, rs]);
    }
    return out;
}

const out = { engine, reduced, forced, schemes: schemeArg, at: new Date().toISOString(), cells: {} };
const browser = await pw[engine].launch({ headless: true });
out.version = browser.version();
try {
    for (const scheme of schemeArg.split(",")) {
        for (const tree of treeArg.split(",")) {
            const ctx = await browser.newContext({
                viewport: { width: Number(process.env.VW ?? 1280), height: 1000 },
                deviceScaleFactor: 1,
                colorScheme: scheme,
                reducedMotion: reduced === "1" ? "reduce" : "no-preference",
                ...(forced === "1" ? { forcedColors: "active" } : {}),
            });
            try {
                await route(ctx, tree);
                const page = await ctx.newPage();
                const go = async (c) => {
                    await page.goto(`http://${tree}.test/w/?c=${c}${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
                    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                    const err = await page.evaluate(() => window.__error);
                    if (err) throw new Error(err);
                    await page.mouse.move(2, 2);
                };
                const cell = (out.cells[`${tree}-${scheme}`] = {});
                await go("r2");
                if (process.env.R2_ONLY === "invalid") {
                    cell.invalid = await invalid(page);
                } else if (forced === "1") {
                    cell.forced = await forcedRest(page);
                } else {
                    cell.rings = {};
                    for (const [name, fs, rs] of RINGS) cell.rings[name] = await frames(page, fs, rs);
                    cell.selectedCard = await focusDiff(page, "#r-cards .data-table-card[data-state='selected']");
                    cell.otherCard = await focusDiff(page, "#r-cards .data-table-card.data-table-row-interactive:not([data-state='selected'])");
                    cell.disable = await disable(page);
                    cell.quietOn = await states(page, "#r-quiet-on");
                    cell.quietOff = await states(page, "#r-quiet-off");
                    cell.secondary = await states(page, "#r-btn");
                    cell.hostFill = await states(page, "#r-host");
                    cell.destructiveOn = await words(page, "#r-dq-on");
                    cell.destructiveOff = await words(page, "#r-dq-off");
                    cell.invalid = await invalid(page);
                    await go("dialog");
                    await page.keyboard.press("Shift");
                    cell.dialogClose = await frames(page, "[data-slot='dialog-close']", "");
                }
                await page.close();
            } catch (e) {
                out.cells[`${tree}-${scheme}`] = { error: String(e).slice(0, 400) };
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log("wrote", outPath);
