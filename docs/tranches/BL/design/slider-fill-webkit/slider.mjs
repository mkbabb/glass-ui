// node slider.mjs <webkit|chromium> [browser build folder]
// The Slider's own markup and shipped styles (11.4.1), at rest at 0.5: plain, then with the
// School Performance Grades page's slider rules, then with one thing changed at a time.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";

const require = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json");
const pw = require("@playwright/test");
const [eng, build] = process.argv.slice(2);
const executablePath = build ? `${os.homedir()}/Library/Caches/ms-playwright/${build}/pw_run.sh` : undefined;
const W = "/Users/mkbabb/Programming/.glass-release-1141/";
const tokenDir = `${W}dist/styles/tokens/`;
const read = (f) => fs.readFileSync(f, "utf8");
const css = [
    ...fs.readdirSync(tokenDir).filter((f) => f.endsWith(".css")).map((f) => read(tokenDir + f)),
    read(`${W}src/styles/track-well.css`),
    read(`${W}src/components/slider/styles.css`).replace(/@import[^;]+;/g, ""),
].join("\n");
const site = execFileSync("git", [
    "-C", "/Users/mkbabb/Programming/sci-report", "show",
    "u/school-grades-sci:dashboards/school-grades/styles/grades-controls.css",
], { encoding: "utf8" });
const siteTokens = "--grades-ink:#111;--grades-paper:#fff;--grades-sunk:#eee;--grades-edge:#999;--grades-radius-control:4px";

const slider = (id, { cls = "", root = "", range = "", pop = false } = {}) => `
<div class="${cls}" style="${cls ? siteTokens : ""};margin:14px"><span id="${id}" class="glass-slider" data-orientation="horizontal"
 style="display:flex;position:relative;width:200px;--slider-p:0.5;--slider-p0:0;${root}"><span class="slider-body" ${pop ? 'popover="manual"' : ""}>
 <span class="slider-track track-well"><span class="slider-lane"><span class="slider-range" style="${range}"></span></span></span>
 <span class="slider-thumb" style="--slider-p:0.5;position:absolute"></span></span></span></div>`;
const cells = {
    plain: {}, plainPopover: { pop: true },
    site: { cls: "grades-page" }, sitePopover: { cls: "grades-page", pop: true },
    siteNoTranslate: { cls: "grades-page", range: "translate:none" },
    sitePxTravel: { cls: "grades-page", root: "--slider-travel:196px" },
    sitePlainFill: { cls: "grades-page", range: "background:#111" },
};
const html = `<!doctype html><style>${css}</style><style>${site}</style><style>body{background:#fff;color:#111}</style>
${Object.entries(cells).map(([k, v]) => slider(k, v)).join("")}`;

const browser = await pw[eng].launch({ executablePath });
const name = `slider-${eng}-${build ?? "default"}`;
let out;
try {
    const context = await browser.newContext({ colorScheme: "light", viewport: { width: 400, height: 600 } });
    const page = await context.newPage();
    await page.setContent(html);
    await page.waitForTimeout(700);
    const shot = (await page.screenshot()).toString("base64");
    out = await page.evaluate(async (b64) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const c = document.createElement("canvas");
        [c.width, c.height] = [img.width, img.height];
        const x = c.getContext("2d");
        x.drawImage(img, 0, 0);
        const at = (px, py) => [...x.getImageData(px, py, 1, 1).data].slice(0, 3).join(",");
        const box = (e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((n) => +n.toFixed(2)); };
        const r = {};
        for (const el of document.querySelectorAll(".glass-slider")) {
            const range = el.querySelector(".slider-range");
            const lane = el.querySelector(".slider-lane");
            const [lx, ly, lw, lh] = box(lane);
            const s = getComputedStyle(range);
            r[el.id] = { filled: at(lx + lw * 0.2, ly + lh / 2), empty: at(lx + lw * 0.8, ly + lh / 2), lane: box(lane), range: box(range), translate: s.translate, bg: s.backgroundColor };
        }
        return r;
    }, shot);
    fs.mkdirSync("readings", { recursive: true });
    fs.writeFileSync(`readings/${name}.png`, Buffer.from(shot, "base64"));
    await context.close();
} finally {
    await browser.close();
}
fs.writeFileSync(`readings/${name}.json`, JSON.stringify(out, null, 1));
for (const [k, c] of Object.entries(out)) console.log(eng, k, JSON.stringify(c));
