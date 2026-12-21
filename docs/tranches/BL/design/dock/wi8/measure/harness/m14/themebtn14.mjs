// themebtn14.mjs <port> <log.json> [--engine chromium|webkit]: MEASURE-14 part H.3 (RU-393 as amended C13-1). The site's
// form of a theme seat: a `button.dark-mode-toggle-button` of the site's own, its own ink (`color: rgb(30, 90, 30)`), with
// a Lucide-like `svg` (stroke `currentColor`, no `data-glyph-mark`), put in the dock of dock-comp's nav page beside
// glass's own toggle; light and dark. Read: each svg's computed `color` against its button's. The site's glyph must keep
// its own ink (its svg's colour its button's); glass's own toggle takes the section colour. On the tip BM-1's colour rule
// sits on the bare class, so the site's glyph takes glass's colour: the plant RU-393 names, RED.
import { writeFileSync } from "node:fs";
import { launch14, openDock, sleep, DOCK } from "./dock14.mjs";
import { rendererOf } from "./blur14.mjs";
const a = process.argv.slice(2); const [port, logf] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const b = await launch14(engine); const out = { engine, renderer: rendererOf(b, engine), cells: [] };
try {
    for (const scheme of ["light", "dark"]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=nav&ground=field&scheme=${scheme}`);
            await p.waitForSelector(DOCK, { timeout: 60000 }); await p.evaluate((s) => document.documentElement.classList.toggle("dark", s === "dark"), scheme); await sleep(1500);
            await openDock(p);
            const r = await p.evaluate((D) => {
                const d = document.querySelector(D); const own = d.querySelector(".dark-mode-toggle-button");
                const host = own?.parentElement || d.querySelector(".dock-persistent") || d;
                const btn = document.createElement("button"); btn.className = "dark-mode-toggle-button"; btn.setAttribute("data-site14", ""); btn.style.color = "rgb(30, 90, 30)";
                btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/></svg>';
                host.appendChild(btn);
                const col = (e) => (e ? getComputedStyle(e).color : null);
                const ownSvg = own?.querySelector(":scope > svg");
                return { own: { svg: col(ownSvg), button: col(own), mark: own?.hasAttribute("data-glyph-mark") ?? null }, site: { svg: col(btn.querySelector("svg")), button: col(btn) } };
            }, DOCK);
            await sleep(400);
            const site2 = await p.evaluate(() => { const b = document.querySelector("[data-site14]"); return { svg: getComputedStyle(b.querySelector("svg")).color, button: getComputedStyle(b).color }; });
            const keeps = site2.svg === site2.button;
            out.cells.push({ scheme, ...r, siteAfter: site2, siteKeepsInk: keeps });
            console.log(`themebtn14 ${engine} ${scheme}: glass's own toggle svg ${r.own.svg} (its button data-glyph-mark ${r.own.mark}); the site's button ${site2.button}, its svg ${site2.svg} -> ${keeps ? "the site's glyph keeps its own ink" : "RED: the site's glyph takes glass's colour"}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(logf, JSON.stringify(out, null, 1)); }
