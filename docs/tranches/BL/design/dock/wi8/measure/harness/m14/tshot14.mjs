// tshot14.mjs <port> <out-dir>: MEASURE-14 part H.4 (RU-393 as amended R13-10): the page toggle (m14/tpage) at today's face
// and at the nearest step of its own ramp that reads 3:1 in every dock (light amber L 0.49, dark indigo L 0.76; m14/toggle14.py),
// light and dark, each frame the bar's right end; m14/tstrip14.py composes them. Chromium with the flags. One browser,
// a context per frame, closed in finally.
import { launch14, sleep } from "./dock14.mjs";
import { writeFileSync, mkdirSync } from "node:fs";
const [port, out] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const STEP = { light: "oklch(0.49 0.124 69.6)", dark: "oklch(0.76 0.107 268.4)" };
const b = await launch14("chromium"); const meta = [];
try {
    for (const scheme of ["light", "dark"]) for (const step of ["today", "step"]) {
        const c = await b.newContext({ viewport: { width: 640, height: 200 }, deviceScaleFactor: 2, colorScheme: scheme });
        try {
            const p = await c.newPage(); await p.goto(`http://127.0.0.1:${port}/`); await p.waitForSelector("[data-testid=t14-toggle]", { timeout: 30000 });
            await p.evaluate((s) => { document.documentElement.classList.toggle("dark", s === "dark"); document.documentElement.style.colorScheme = s; }, scheme);
            if (step === "step") await p.addStyleTag({ content: `.dark-mode-toggle-button > svg { color: ${STEP[scheme]} !important; }` });
            await sleep(700);
            const col = await p.evaluate(() => getComputedStyle(document.querySelector(".dark-mode-toggle-button > svg")).color);
            const bb = await p.locator("[data-testid=t14-bar]").boundingBox();
            const f = `${out}/toggle-${scheme}-${step}.png`;
            await p.screenshot({ path: f, clip: { x: bb.x + bb.width - 220, y: bb.y, width: 220, height: bb.height } });
            meta.push({ scheme, step, file: f, color: col, renderer: b.__renderer14 });
            console.log(`tshot14 ${scheme} ${step}: the face ${col}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(`${out}/toggle.json`, JSON.stringify(meta, null, 1)); }
