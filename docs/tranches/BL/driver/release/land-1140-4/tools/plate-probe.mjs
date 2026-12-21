// plate-probe.mjs <tree> <chromium|webkit> <out.json> <vite cache dir>
// The 11.4.0 landing, part 4: items 1 and 2's witness across the matrix. One browser for
// the run (Chromium with the project's GPU and ANGLE flags, or Playwright WebKit 2287 as
// the exits gate runs it), a new context per cell, every context and the browser closed in
// `finally`, the tree's dev server (its untracked `.rel-vite.config.ts`, the Vite cache
// named) started here and stopped on exit.
// Cells: 390 and 1440 wide, a coarse and a fine pointer, light and dark. In each: the exits
// harness's busy ground (the dock's five-option Select and the plain five-option Select),
// then the demo's routes that open a short Select (/dock/chrome, /dock/transport,
// /dock/dials, /forms/select): the list's form and plate, its backdrop, its fill's alpha,
// any blur nested inside, and the least contrast of a highlighted and a plain row against
// every pixel behind their text (measured in each engine; Playwright WebKit paints no
// backdrop blur, so its figure is recorded, not judged). Then, on the harness, the same
// lists under reduced transparency (Chromium, through CDP) and under the opaque switch
// (`data-glass="opaque"`, both engines).
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import net from "node:net";

const RUNNER = "/Users/mkbabb/Programming/.glass-release-1140/node_modules";
const { chromium, webkit } = await import(`${RUNNER}/playwright/index.mjs`);
const { PNG } = await import(`${RUNNER}/pngjs/lib/png.js`);

const [tree, engine, out, cache] = process.argv.slice(2);
const WEBKIT_2287 = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh`;
const ROUTES = ["/dock/chrome", "/dock/transport", "/dock/dials", "/forms/select"];
const HARNESS = "/tests-visual/release-11-1-1/exits-harness.html";

const freePort = () =>
    new Promise((resolve) => {
        const s = net.createServer();
        s.listen(0, "localhost", () => {
            const { port } = s.address();
            s.close(() => resolve(port));
        });
    });

async function waitFor(url, ms) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
        try {
            if ((await fetch(url)).ok) return true;
        } catch {}
        await new Promise((r) => setTimeout(r, 300));
    }
    return false;
}

const lum = (r, g, b) => {
    const f = (v) => {
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};

async function press(page, coarse, selector) {
    const el = page.locator(selector).first();
    await el.scrollIntoViewIfNeeded();
    const box = await el.boundingBox();
    if (!box) throw new Error(`no box for ${selector}`);
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    if (coarse) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
}

async function readPlate(page) {
    return page.evaluate(() => {
        const el = [...document.querySelectorAll('[data-slot="select-content"]')].find((e) => e.getAttribute("data-state") === "open");
        if (!el) return null;
        const rgba = (c) => {
            const cv = document.createElement("canvas");
            cv.width = cv.height = 1;
            const g = cv.getContext("2d");
            g.clearRect(0, 0, 1, 1);
            g.fillStyle = c;
            g.fillRect(0, 0, 1, 1);
            return g.getImageData(0, 0, 1, 1).data;
        };
        const cs = getComputedStyle(el);
        const bf = cs.backdropFilter || cs.webkitBackdropFilter;
        const nested = [];
        for (const n of el.querySelectorAll("*")) {
            for (const pseudo of [null, "::before", "::after"]) {
                const s = getComputedStyle(n, pseudo);
                const b = s.backdropFilter || s.webkitBackdropFilter;
                if (b && b !== "none") nested.push(`${n.tagName.toLowerCase()}${pseudo ?? ""} ${b}`);
            }
        }
        const r = el.getBoundingClientRect();
        return {
            form: el.getAttribute("data-form"),
            plate: el.getAttribute("data-plate"),
            bf,
            alpha: Math.round((rgba(cs.backgroundColor)[3] / 255) * 1000) / 1000,
            nested,
            box: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
            dark: document.documentElement.classList.contains("dark"),
            glass: document.documentElement.getAttribute("data-glass"),
        };
    });
}

/** The least contrast between a row's ink and any painted pixel behind its text. */
async function rowContrast(page, sel) {
    const ink = await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        const cv = document.createElement("canvas");
        cv.width = cv.height = 1;
        const g = cv.getContext("2d");
        g.fillStyle = getComputedStyle(el).color;
        g.fillRect(0, 0, 1, 1);
        return Array.from(g.getImageData(0, 0, 1, 1).data);
    }, sel);
    await page.addStyleTag({ content: `${sel}, ${sel} * { color: transparent !important; } ${sel} svg { visibility: hidden !important; }` });
    await page.waitForTimeout(100);
    const box = await page.locator(sel).boundingBox();
    const shot = PNG.sync.read(await page.screenshot({ clip: { x: box.x + 4, y: box.y + 4, width: box.width - 8, height: box.height - 8 } }));
    const li = lum(ink[0], ink[1], ink[2]);
    let ratio = Infinity;
    for (let i = 0; i < shot.data.length; i += 4) {
        const lp = lum(shot.data[i], shot.data[i + 1], shot.data[i + 2]);
        ratio = Math.min(ratio, (Math.max(li, lp) + 0.05) / (Math.min(li, lp) + 0.05));
    }
    return Math.round(ratio * 100) / 100;
}

/** Opens the list `trigger` sets, reads its plate (and, with `rows`, two rows), closes it. */
async function readList(page, coarse, trigger, rows) {
    await press(page, coarse, trigger);
    await page.locator('[data-slot="select-content"][data-state="open"]').first().waitFor({ timeout: 6000 });
    await page.waitForTimeout(700);
    let reads = [];
    if (rows) {
        await page.keyboard.press("ArrowDown");
        await page.waitForTimeout(250);
        const tagged = await page.evaluate(() => {
            const el = [...document.querySelectorAll('[data-slot="select-content"]')].find((e) => e.getAttribute("data-state") === "open");
            const opts = [...el.querySelectorAll('[role="option"]')];
            opts.forEach((o, i) => o.setAttribute("data-probe-row", String(i)));
            return { count: opts.length, hi: opts.findIndex((o) => o.hasAttribute("data-highlighted")) };
        });
        const plain = tagged.hi === 0 ? 1 : 0;
        reads = [{ row: "highlighted", i: tagged.hi }, { row: "plain", i: plain }].filter((r) => r.i >= 0);
        const plate = await readPlate(page);
        for (const r of reads) r.ratio = await rowContrast(page, `[data-probe-row="${r.i}"]`);
        await page.keyboard.press("Escape");
        await page.waitForTimeout(700);
        return { ...plate, options: tagged.count, reads };
    }
    const plate = await readPlate(page);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(700);
    return plate;
}

const server = { proc: null, log: "" };
const result = { tree, engine, startedAt: new Date().toISOString(), cells: [] };
let browser;
try {
    const port = await freePort();
    const base = `http://localhost:${port}`;
    server.proc = spawn("node", ["node_modules/vite/bin/vite.js", "--config", ".rel-vite.config.ts", "--host", "localhost", "--port", String(port), "--strictPort"], {
        cwd: tree,
        env: { ...process.env, GLASS_REL_VITE_CACHE: cache, BROWSER: "none" },
        stdio: ["ignore", "pipe", "pipe"],
    });
    server.proc.stdout.on("data", (d) => (server.log += d));
    server.proc.stderr.on("data", (d) => (server.log += d));
    if (!(await waitFor(base + "/", 90_000))) throw new Error("the dev server never answered: " + server.log.slice(-600));
    browser =
        engine === "webkit"
            ? await webkit.launch({ headless: true, executablePath: WEBKIT_2287 })
            : await chromium.launch({ headless: true, args: ["--headless=new", "--use-gl=angle", "--use-angle=metal", "--enable-unsafe-webgpu", "--ignore-gpu-blocklist"] });
    result.browserVersion = browser.version();
    for (const width of [390, 1440]) {
        for (const pointer of ["coarse", "fine"]) {
            for (const scheme of ["light", "dark"]) {
                const coarse = pointer === "coarse";
                const options = {
                    viewport: { width, height: width === 390 ? 844 : 900 },
                    deviceScaleFactor: width === 390 ? 3 : 1,
                    hasTouch: coarse,
                    isMobile: coarse && engine === "chromium",
                    colorScheme: scheme,
                    reducedMotion: "no-preference",
                    baseURL: base,
                };
                const cell = async (what, body) => {
                    const row = { width, pointer, scheme, what };
                    const context = await browser.newContext(options);
                    const page = await context.newPage();
                    const errors = [];
                    page.on("pageerror", (e) => errors.push(String(e).slice(0, 300)));
                    try {
                        await context.addInitScript((s) => {
                            try {
                                localStorage.setItem("vueuse-color-scheme", s);
                            } catch {}
                        }, scheme);
                        row.pointerQuery = null;
                        Object.assign(row, await body(page, context));
                        row.pointerQuery = await page.evaluate(() => (matchMedia("(pointer: coarse)").matches ? "coarse" : matchMedia("(pointer: fine)").matches ? "fine" : "none"));
                    } catch (e) {
                        row.error = String(e).slice(0, 400);
                    } finally {
                        row.pageErrors = errors;
                        await context.close();
                    }
                    result.cells.push(row);
                    console.log(JSON.stringify(row));
                };
                const harness = async (page) => {
                    await page.goto(`${HARNESS}?scheme=${scheme}`);
                    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
                    await page.waitForTimeout(400);
                };
                await cell("harness", async (page) => {
                    await harness(page);
                    return {
                        dock: await readList(page, coarse, '[data-testid="x-select"]', true),
                        plain: await readList(page, coarse, '[data-testid="x-plain-select"]', true),
                    };
                });
                if (engine === "chromium") {
                    await cell("reduced", async (page) => {
                        const cdp = await page.context().newCDPSession(page);
                        await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }] });
                        await harness(page);
                        return {
                            dock: await readList(page, coarse, '[data-testid="x-select"]', false),
                            plain: await readList(page, coarse, '[data-testid="x-plain-select"]', false),
                        };
                    });
                }
                await cell("opaque", async (page, context) => {
                    // Set as the root element appears: an init script can run before it exists.
                    await context.addInitScript(() => {
                        const set = () => document.documentElement?.setAttribute("data-glass", "opaque");
                        if (document.documentElement) set();
                        else
                            new MutationObserver((_, o) => {
                                if (!document.documentElement) return;
                                set();
                                o.disconnect();
                            }).observe(document, { childList: true });
                    });
                    await harness(page);
                    return {
                        dock: await readList(page, coarse, '[data-testid="x-select"]', false),
                        plain: await readList(page, coarse, '[data-testid="x-plain-select"]', false),
                    };
                });
                for (const route of ROUTES) {
                    await cell(route, async (page) => {
                        await page.goto(route);
                        await page.locator("main").first().waitFor({ timeout: 20_000 });
                        await page.waitForTimeout(2500);
                        const triggers = page.locator('[role="combobox"]:visible');
                        const n = await triggers.count();
                        if (!n) return { select: null };
                        const id = await triggers.first().evaluate((el) => {
                            el.setAttribute("data-probe-trigger", "");
                            return el.getAttribute("aria-label") ?? el.textContent?.trim().slice(0, 30);
                        });
                        return { trigger: id, select: await readList(page, coarse, "[data-probe-trigger]", true) };
                    });
                }
            }
        }
    }
} catch (e) {
    result.error = String(e).slice(0, 800);
} finally {
    if (browser) await browser.close();
    if (server.proc) server.proc.kill("SIGTERM");
    result.endedAt = new Date().toISOString();
    writeFileSync(out, JSON.stringify(result, null, 2));
}
process.exit(result.error ? 1 : 0);
