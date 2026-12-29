// lenses.mjs — finds a backdrop filter that shows nothing.
//
//   npm run demo:dist:build && npm run perf:lenses
//
// A filter samples what is painted behind it, up to the nearest backdrop root. Inside a plate
// that filters its own backdrop, or a mask, a blend, a clip path or an opacity, that is the
// plate and not the page: the pass costs its time and changes no pixel. This opens every page
// of the built demo, light and dark, and counts three kinds:
//
//   nested   a backdrop root stands between the filter and the page
//   covered  the filter's own box paints a solid colour over what it filtered
//   inert    with stripes laid straight behind it, taking the filter off moves no pixel
//
// Exits 1 on any of the three. Headless WebKit may draw no backdrop filter at all, so a bare
// one is read first, and where it shows nothing `inert` is left out and the last line says so.
// A filter in a dock is listed and judged by the dock's own tests. `ROUTES=/a,/b` reads those
// pages alone, `webkit` as an argument reads in WebKit, and `--plant` puts a lens inside a lens
// on each page first, so the run must fail.
import { createRequire } from "node:module";
import * as playwright from "playwright";
import { serveDemo } from "./demo.mjs";

const { PNG } = createRequire(import.meta.url)("pngjs");
const engine = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "chromium";
const plant = process.argv.includes("--plant");
const { server, base } = await serveDemo();

/** In the page: mark each element that filters its backdrop and say what stands over it. */
function survey() {
    const filterOf = (s) => s.backdropFilter ?? s.webkitBackdropFilter ?? "none";
    const isRoot = (s) =>
        filterOf(s) !== "none" ||
        s.filter !== "none" ||
        Number(s.opacity) < 1 ||
        s.mixBlendMode !== "normal" ||
        (s.maskImage ?? s.webkitMaskImage ?? "none") !== "none" ||
        s.clipPath !== "none";
    const brush = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const solid = (colour) => {
        brush.clearRect(0, 0, 1, 1);
        brush.fillStyle = colour;
        brush.fillRect(0, 0, 1, 1);
        return brush.getImageData(0, 0, 1, 1).data[3] === 255;
    };
    const nameOf = (el) => (typeof el.className === "string" && el.className.slice(0, 64)) || el.localName;
    const found = [];
    for (const el of document.querySelectorAll("body *")) {
        const style = getComputedStyle(el);
        const box = el.getBoundingClientRect();
        if (filterOf(style) === "none" || !box.width || !box.height || style.visibility === "hidden") continue;
        let nested = "";
        for (let up = el.parentElement; up && up !== document.body && !nested; up = up.parentElement)
            if (isRoot(getComputedStyle(up))) nested = nameOf(up);
        el.dataset.lens = found.length;
        found.push({ name: nameOf(el), dock: !!el.closest(".glass-dock"), filter: filterOf(style), nested, covered: solid(style.backgroundColor) });
    }
    return found;
}

/** The share of a lens's own box that its filter moves over stripes laid straight behind it. */
async function shareMoved(page, i) {
    const lens = page.locator(`[data-lens="${i}"]`);
    await lens.evaluate((el) => {
        el.scrollIntoView({ block: "center", behavior: "instant" });
        const box = el.getBoundingClientRect();
        const stripes = document.createElement("div");
        const z = getComputedStyle(el).zIndex;
        stripes.id = "lens-stripes";
        stripes.style.cssText = `position:absolute;inset:auto;margin:0;width:${box.width}px;height:${box.height}px;pointer-events:none;z-index:${z};background:repeating-linear-gradient(90deg,#6a00c8 0 9px,#ffd400 9px 18px)`;
        el.before(stripes);
        const at = stripes.getBoundingClientRect();
        stripes.style.translate = `${box.left - at.left}px ${box.top - at.top}px`;
        el.style.setProperty("transition", "none", "important");
        const hide = document.createElement("style");
        hide.id = "lens-hide";
        hide.textContent = `[data-lens="${el.dataset.lens}"] * { visibility: hidden !important }`;
        document.head.append(hide);
    });
    const clip = await lens.boundingBox();
    const shot = async () => PNG.sync.read(await page.screenshot({ clip })).data;
    const on = await shot();
    await lens.evaluate((el) => el.style.setProperty("backdrop-filter", "none", "important"));
    const off = await shot();
    await lens.evaluate((el) => {
        el.style.removeProperty("backdrop-filter");
        el.style.removeProperty("transition");
        document.getElementById("lens-stripes").remove();
        document.getElementById("lens-hide").remove();
    });
    let moved = 0;
    for (let p = 0; p < on.length; p += 4)
        if ([0, 1, 2].some((c) => Math.abs(on[p + c] - off[p + c]) > 2)) moved++;
    return moved / (on.length / 4);
}

/** Whether this browser draws a backdrop filter: a bare one over the same stripes. */
async function draws(page) {
    await page.setContent('<div style="position:relative;width:200px;height:80px"><div data-lens="0" style="position:absolute;inset:0;backdrop-filter:blur(8px)"></div></div>');
    return (await shareMoved(page, 0)) >= 0.01;
}

const browser = await playwright[engine].launch({ headless: true });
const seen = new Map();
let pages = 0;
let bad = 0;
let painted = true;
try {
    for (const theme of ["light", "dark"]) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme, reducedMotion: "reduce" });
        try {
            const page = await context.newPage();
            painted &&= await draws(page);
            await page.addInitScript((t) => localStorage.setItem("vueuse-color-scheme", t), theme);
            await page.goto(base);
            await page.waitForSelector("main h1");
            const routes =
                process.env.ROUTES?.split(",") ??
                (await page.evaluate(() =>
                    document
                        .querySelector("#app")
                        .__vue_app__.config.globalProperties.$router.getRoutes()
                        .map((r) => r.path)
                        .filter((p) => !p.includes(":")),
                ));
            for (const route of routes) {
                await page.goto(base + route);
                await page.waitForSelector("main h1");
                await page.waitForTimeout(400);
                if (plant)
                    await page.evaluate(() =>
                        document.querySelector("main").insertAdjacentHTML("afterbegin", '<div style="backdrop-filter:blur(4px)"><div class="planted" style="backdrop-filter:blur(4px);height:40px"></div></div>'),
                    );
                pages++;
                for (const [i, lens] of (await page.evaluate(survey)).entries()) {
                    const key = `${theme}|${lens.name}|${lens.filter}|${lens.nested}`;
                    const row = seen.get(key) ?? { theme, ...lens, routes: [] };
                    row.routes.push(route);
                    if (!seen.has(key)) {
                        seen.set(key, row);
                        row.moved = !painted || lens.dock || lens.nested || lens.covered ? null : await shareMoved(page, i).catch(() => null);
                    }
                }
            }
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
    server.close();
}

for (const row of seen.values()) {
    const why = row.nested ? `nested in ${row.nested}` : row.covered ? "covered" : row.moved === null ? "" : row.moved < 0.01 ? "inert" : "";
    if (why && !row.dock) bad += row.routes.length;
    const share = row.moved === null || row.moved === undefined ? "" : ` moves ${(row.moved * 100).toFixed(0)}%`;
    console.log(`${why && !row.dock ? "DEAD" : "ok  "} ${row.theme} ${row.name} { ${row.filter} } on ${row.routes.length}${share}${row.dock ? " (dock)" : ""}${why ? ` ${why}` : ""}`);
}
console.log(`${pages} pages in ${engine}, ${seen.size} kinds of lens, ${bad} dead${painted ? "" : "; this browser drew no backdrop filter, so inert was not read"}`);
process.exitCode = bad ? 1 : 0;
