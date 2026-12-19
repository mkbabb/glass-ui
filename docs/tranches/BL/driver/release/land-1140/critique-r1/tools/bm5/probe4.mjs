// BM-5 round-4 witness: the round-3 critique's five items, read on v11.3.0 (base), the
// round-3 cure (r3) and the round-4 cure (cure). One browser per run, a new context per
// cell, both closed in a finally; the static server stops on exit. Run through the guard:
//   guarded -- node probe4.mjs chromium --out results/r4-chromium.json
//   guarded -- node probe4.mjs chromium-old ...   (Chromium with its anchor read before
//     transforms, as Chromium 125 to 143 place an anchored layer)
//   guarded --exclusive webkit -- node probe4.mjs webkit ...
//   guarded -- node probe4.mjs firefox ...
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { extname, join, dirname } from "node:path";
import { chromium, webkit, firefox } from "playwright";

const here = new URL(".", import.meta.url).pathname;
const trees = join(here, "../../../trees");
const args = process.argv.slice(2);
const engineName = args[0];
const flag = (name, dflt) => {
    const i = args.indexOf(`--${name}`);
    return i >= 0 ? args[i + 1] : dflt;
};
const onlyCells = flag("cells", "").split(",").filter(Boolean);
const states = flag("states", "base,r3,cure").split(",");
const themes = flag("themes", "light,dark").split(",");
const out = flag("out", `results/r4-${engineName}.json`);

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
function serve() {
    const server = createServer(async (req, res) => {
        const url = new URL(req.url, "http://x");
        const [, state, ...rest] = url.pathname.split("/");
        try {
            const body = await readFile(join(trees, `harness-${state}`, rest.join("/") || "harness.html"));
            res.writeHead(200, { "content-type": TYPES[extname(url.pathname)] ?? "application/octet-stream" });
            res.end(body);
        } catch {
            res.writeHead(404);
            res.end();
        }
    });
    return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

const engine = { chromium, "chromium-old": chromium, webkit, firefox }[engineName];
if (!engine) throw new Error(`no engine ${engineName}`);
const launch = engineName === "chromium-old" ? { args: ["--disable-blink-features=CSSAnchorWithTransforms"] } : {};
const DESKTOP = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const PHONE = {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    ...(engineName.startsWith("chromium") ? { isMobile: true } : {}),
};

async function pixels(page, points) {
    const png = (await page.screenshot({ type: "png" })).toString("base64");
    return page.evaluate(
        ({ png, points }) =>
            new Promise((ok) => {
                const img = new Image();
                img.onload = () => {
                    const c = document.createElement("canvas");
                    c.width = img.width;
                    c.height = img.height;
                    const g = c.getContext("2d");
                    g.drawImage(img, 0, 0);
                    ok(points.map(([x, y]) => [...g.getImageData(Math.round(x), Math.round(y), 1, 1).data].slice(0, 3)));
                };
                img.src = `data:image/png;base64,${png}`;
            }),
        { png, points },
    );
}
const dist = (a, b) => Math.round(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]));
const round = (v) => Math.round(v * 10) / 10;

// The track's centre less the root's, and whether the body floats.
const offset = (page) =>
    page.evaluate(() => {
        const root = document.querySelector(".glass-slider");
        const track = root?.querySelector(".slider-track");
        if (!root || !track) return null;
        const a = root.getBoundingClientRect();
        const b = track.getBoundingClientRect();
        // The root's content box: the track lies on it, padded roots aside.
        const s = getComputedStyle(root);
        const px = (v) => parseFloat(v) || 0;
        const cx = a.left + (px(s.paddingLeft) + px(s.borderLeftWidth) + a.width - px(s.paddingRight) - px(s.borderRightWidth)) / 2;
        const cy = a.top + a.height / 2;
        return {
            dx: Math.round((b.left + b.width / 2 - cx) * 10) / 10,
            dy: Math.round((b.top + b.height / 2 - cy) * 10) / 10,
            floating: root.querySelector(".slider-body")?.matches(":popover-open") ?? false,
        };
    });
const rootCentre = (page) =>
    page.evaluate(() => {
        const r = document.querySelector(".glass-slider").getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
    });
// Tab's mark: a key, then the thumb focused, as Tab does.
async function tabTo(page) {
    // A plate that focused the thumb on its own open (the Popover) did so by script, not by
    // Tab, so the focus is taken off first.
    await page.evaluate(() => document.activeElement?.blur());
    await page.keyboard.press("Shift");
    await page.evaluate(() => document.querySelector(".glass-slider .slider-thumb")?.focus());
}

const cells = {
    // Item 1. Under an ancestor's transform the floating slider stays on its slot: glass's
    // Dialog, glass's Popover, a translated wrapper, and a wrapper that slides 40 px.
    async anchor({ page, open }) {
        const reading = {};
        let pass = true;
        for (const fx of ["dialog", "popover", "shifted", "mover"]) {
            await open(fx);
            await page.waitForTimeout(400);
            // Tab first, then a resting mouse once the focus has gone.
            await tabTo(page);
            await page.waitForTimeout(450);
            const tab = await offset(page);
            await page.evaluate(() => document.activeElement?.blur());
            await page.waitForTimeout(500);
            const [x, y] = await rootCentre(page);
            await page.mouse.move(x, y);
            await page.waitForTimeout(450);
            const hover = await offset(page);
            let slide = null;
            if (fx === "mover") {
                await page.evaluate(() => window.__move());
                const frames = await page.evaluate(
                    () =>
                        new Promise((ok) => {
                            const out = [];
                            const t0 = performance.now();
                            const step = (now) => {
                                const root = document.querySelector(".glass-slider").getBoundingClientRect();
                                const track = document.querySelector(".glass-slider .slider-track").getBoundingClientRect();
                                out.push(Math.abs(track.top + track.height / 2 - (root.top + root.height / 2)));
                                if (now - t0 < 800) requestAnimationFrame(step);
                                else ok(out);
                            };
                            requestAnimationFrame(step);
                        }),
                );
                slide = { worst: round(Math.max(...frames)), after: await offset(page) };
            }
            const worst = Math.max(
                ...[hover, tab, slide?.after].filter(Boolean).flatMap((o) => [Math.abs(o.dx), Math.abs(o.dy)]),
                slide ? slide.worst : 0,
            );
            reading[fx] = { hover, tab, slide, worst: round(worst) };
            if (!(worst <= 1)) pass = false;
        }
        return { pass, reading };
    },

    // Item 2. A slider tabbed to and then scrolled out of its panel is clipped by the panel:
    // the title bar above the panel shows where the slider would be. A plain scroller,
    // glass's card scroll host and atlas's Filters body.
    async portout({ page, open }) {
        const BAR = [0, 120, 200];
        const reading = {};
        let pass = true;
        for (const fx of ["portout", "cardout", "atlasout"]) {
            await open(fx);
            await tabTo(page);
            await page.waitForTimeout(400);
            // The root 3 px inside the port's top edge: its growth reaches past the edge.
            const edge = await page.evaluate(() => {
                const port = document.getElementById("port");
                const root = document.querySelector(".glass-slider");
                port.scrollTop += root.getBoundingClientRect().top - (port.getBoundingClientRect().top + 3);
                const p = port.getBoundingClientRect();
                const r = root.getBoundingClientRect();
                return { x: r.left + r.width / 2, y: p.top - 3 };
            });
            await page.waitForTimeout(400);
            const [edgePx] = await pixels(page, [[edge.x, edge.y]]);
            // The root 54 px above the port's top edge, over the title bar.
            const geo = await page.evaluate(() => {
                const port = document.getElementById("port");
                const root = document.querySelector(".glass-slider");
                port.scrollTop += root.getBoundingClientRect().top - (port.getBoundingClientRect().top - 54);
                const r = root.getBoundingClientRect();
                return { left: r.left, width: r.width, top: r.top, height: r.height, focused: !!document.activeElement?.closest(".glass-slider") };
            });
            await page.waitForTimeout(400);
            const points = [0.25, 0.5, 0.75].flatMap((f) => [
                [geo.left + geo.width * f, geo.top + geo.height / 2],
                [geo.left + geo.width * f, geo.top - 4],
            ]);
            const px = await pixels(page, points);
            const off = Math.max(...px.map((p) => dist(p, BAR)));
            const floating = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
            reading[fx] = { worstFromBar: off, pixels: px, focused: geo.focused, floating, edgePixel: edgePx, edgeIsBar: dist(edgePx, BAR) < 12 };
            if (!(off < 12) || !geo.focused) pass = false;
        }
        return { pass, reading };
    },

    // Item 3. At 390 with a 16 px margin the readout stays on the screen and on the
    // slider at both ends of the travel.
    async ends({ page, open }) {
        const reading = {};
        let pass = true;
        for (const text of ["written", "ms"]) {
            for (const v of [0, 100]) {
                await open("ends", { v: String(v), text });
                await tabTo(page);
                await page.waitForTimeout(450);
                const r = await page.evaluate(() => {
                    const root = document.querySelector(".glass-slider").getBoundingClientRect();
                    const el = document.querySelector(".slider-readout");
                    if (!el || getComputedStyle(el).display === "none") return null;
                    const b = el.getBoundingClientRect();
                    return {
                        text: el.textContent,
                        left: Math.round(b.left * 10) / 10,
                        right: Math.round(b.right * 10) / 10,
                        rootLeft: root.left,
                        rootRight: root.right,
                        opacity: getComputedStyle(el).opacity,
                    };
                });
                const key = `${text}@${v}`;
                if (!r) {
                    reading[key] = "no readout";
                    pass = false;
                    continue;
                }
                const ok = r.left >= -0.5 && r.right <= 390.5 && r.left >= r.rootLeft - 0.5 && r.right <= r.rootRight + 0.5;
                reading[key] = { ...r, ok };
                if (!ok) pass = false;
            }
        }
        return { pass, reading };
    },

    // Item 5. A slider put away by KeepAlive while in use runs no frame loop, and floats
    // again on its next hover.
    async kept({ page, open }) {
        const reading = {};
        let pass = true;
        for (const how of ["mouse", "tab"]) {
            await open("kept");
            const [x, y] = await rootCentre(page);
            if (how === "mouse") await page.mouse.move(x, y);
            else await tabTo(page);
            await page.waitForTimeout(450);
            const floated = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
            await page.evaluate(() => window.__swap());
            await page.waitForTimeout(150);
            const f0 = await page.evaluate(() => window.__frames);
            await page.waitForTimeout(500);
            const frames = (await page.evaluate(() => window.__frames)) - f0;
            await page.mouse.move(2, 880);
            await page.evaluate(() => window.__swap());
            await page.waitForTimeout(300);
            const back = await page.evaluate(() => {
                const root = document.querySelector(".glass-slider");
                return { hover: root.hasAttribute("data-hover"), focusKey: root.hasAttribute("data-focus-key") };
            });
            await page.mouse.move(x, y);
            await page.waitForTimeout(450);
            const again = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
            reading[how] = { floated, framesWhileAway: frames, back, floatsOnNextHover: again };
            if (frames > 2 || back.hover || back.focusKey || !again) pass = false;
        }
        return { pass, reading };
    },
};
cells.ends.forms = [["390", PHONE]];
cells.kept.forms = [["1440", DESKTOP]];

const server = await serve();
const port = server.address().port;
const browser = await engine.launch({ headless: true, ...launch });
const version = browser.version();
console.log(`${engineName} ${version}`);
const results = [];
try {
    for (const [name, cell] of Object.entries(cells)) {
        if (onlyCells.length && !onlyCells.includes(name)) continue;
        for (const [width, contextOptions] of cell.forms ?? [["1440", DESKTOP], ["390", PHONE]]) {
            for (const theme of themes) {
                for (const state of states) {
                    const context = await browser.newContext({ ...contextOptions, colorScheme: theme });
                    const page = await context.newPage();
                    const errors = [];
                    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                    const open = async (fx, extra = {}) => {
                        const q = new URLSearchParams({ fx, ...extra });
                        if (theme === "dark") q.set("dark", "");
                        await page.goto(`http://127.0.0.1:${port}/${state}/harness.html?${q}`);
                        await page.waitForSelector("body[data-ready]", { state: "attached" });
                        await page.waitForTimeout(150);
                    };
                    let row;
                    try {
                        const r = await cell({ page, open, theme, width, state });
                        row = { cell: name, engine: engineName, version, state, theme, width, ...r, errors };
                    } catch (e) {
                        row = { cell: name, engine: engineName, state, theme, width, pass: false, error: String(e).slice(0, 400), errors };
                    } finally {
                        await context.close();
                    }
                    results.push(row);
                    await mkdir(dirname(join(here, out)), { recursive: true });
                    await writeFile(join(here, out), JSON.stringify(results, null, 2));
                    console.log(`${row.pass ? "GREEN" : "RED  "} ${name} ${engineName} ${state} ${theme} ${width} ${JSON.stringify(row.reading ?? row.error)}`);
                }
            }
        }
    }
} finally {
    await browser.close();
    server.close();
}
