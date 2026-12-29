// node probe.mjs <webkit|chromium> [browser build folder]
// What .glass-liquid-fill paints as 11.4.1 ships it, and with one thing changed at a time.
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";

const require = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json");
const pw = require("@playwright/test");
const [eng, build] = process.argv.slice(2);
const executablePath = build
    ? `${os.homedir()}/Library/Caches/ms-playwright/${build}/pw_run.sh`
    : undefined;

const dist = "/Users/mkbabb/Programming/.glass-release-1141/dist/";
const tokens = fs.readdirSync(`${dist}styles/tokens`).filter((f) => f.endsWith(".css")).map((f) => `styles/tokens/${f}`);
const sheets = [...tokens, "styles/glass/liquid-fill.css"];
const css = sheets.map((f) => fs.readFileSync(dist + f, "utf8")).join("\n");

const reg = (n) => `@property ${n}{syntax:"<color>";inherits:false;initial-value:transparent}`;
const mix = (n) => `background:color-mix(in oklab,var(${n}) 88%,oklch(0.9 0.05 75 / 0));`;
const variants = {
    registered: [reg("--a1"), `--a1:var(--tint,red);${mix("--a1")}transition:--a1 200ms ease`],
    noTransition: [reg("--a2"), `--a2:var(--tint,red);${mix("--a2")}`],
    unregistered: ["", `--a3:var(--tint,red);${mix("--a3")}transition:--a3 200ms ease`],
    plainPaint: [reg("--a4"), "--a4:var(--tint,red);background:var(--a4);transition:--a4 200ms ease"],
    srgbMix: [reg("--a5"), "--a5:var(--tint,red);background:color-mix(in srgb,var(--a5) 88%,transparent)"],
    literal: ["", "background:color-mix(in oklab,#123456 88%,oklch(0.9 0.05 75 / 0))"],
};
const glass = {
    glass: "",
    glassTint: "--liquid-fill-tint:#123456",
    glassSite:
        "--liquid-fill-tint:#123456;--liquid-fill-strength:100%;--liquid-fill-blur:none;--liquid-fill-shadow:0 0 0 0 transparent",
    glassNoBlur: "--liquid-fill-tint:#123456;backdrop-filter:none",
    glassNoTransition: "--liquid-fill-tint:#123456;transition:none",
};
const html = `<!doctype html><style>${css}</style><style>
${Object.values(variants).map((v) => v[0]).join("\n")}
body{background:#fff} .b{width:120px;height:24px;margin:8px}</style>
${Object.entries(variants).map(([k, v]) => `<div class="b" id="${k}" style="--tint:#123456;${v[1]}"></div>`).join("")}
${Object.entries(glass).map(([k, v]) => `<div class="b glass-liquid-fill" id="${k}" style="${v}"></div>`).join("")}`;

const browser = await pw[eng].launch({ executablePath });
const out = { eng, build: build ?? "default", version: browser.version(), sheets, cells: {} };
const name = `${eng}-${build ?? "default"}`;
try {
    const context = await browser.newContext({ colorScheme: "light" });
    const page = await context.newPage();
    await page.setContent(html);
    await page.waitForTimeout(700);
    const shot = (await page.screenshot()).toString("base64");
    out.cells = await page.evaluate(async (b64) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const c = document.createElement("canvas");
        c.width = img.width;
        c.height = img.height;
        const x = c.getContext("2d");
        x.drawImage(img, 0, 0);
        const r = {};
        for (const el of document.querySelectorAll(".b")) {
            const q = el.getBoundingClientRect();
            const px = x.getImageData(q.x + q.width / 2, q.y + q.height / 2, 1, 1).data;
            const s = getComputedStyle(el);
            r[el.id] = { px: [...px].slice(0, 3), bg: s.backgroundColor, paint: s.getPropertyValue("--liquid-fill-paint") };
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
for (const [k, c] of Object.entries(out.cells)) console.log(eng, out.version, k, JSON.stringify(c));
