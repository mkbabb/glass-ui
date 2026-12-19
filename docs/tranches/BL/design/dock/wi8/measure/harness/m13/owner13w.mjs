// owner13w.mjs: MEASURE-13 part H.5 (RU-326): m12/owner12w.mjs with q33's label filter read on the run's port and the
// glass (the SHOWS reader below); everything else unchanged. Its header:
// owner12w.mjs <chromium|webkit> <dist> <out-dir> [--only q31cap4,q33,q24t]: MEASURE-12 part H.5, the owner's frames the
// twelfth's order names on the invitation-form page (m12/wpage built over the build's tree; the measure seat shoots them on
// the merged build once the source items land; this seat builds the tool and tries it on the current build):
//   q31cap4  RU-289 (R3), RU-303: the two frames of a four-seat capsule, at 320 and 360 px, a coarse pointer, page 3
//            current, open at rest; each label says from the frame what shows (the whole pages in the run, the run's port
//            in px, and a page cut by how much).
//   q33      RU-299 (C4): question 33's (A, as built: Home and its divider in the always-shown part) and its narrow (B)
//            (`q33=b`: where the dock fills #collapsed, the folded face shows it alone and the persistent seats appear as
//            the dock opens; a page rule, no source), at 390 fine, light, page 3 current: folded and open, each label
//            listing what shows.
//   q24t     RU-304 (R6): the capsule's toggle in today's face as the dock paints it (shot live), beside glyphs the dock
//            sizes, at nine tenths of a 44 px seat (a Home glyph and a note glyph drawn as svg), and the toggle drawn from BM-1's specification (a disc of r 6.5
//            in a 24 viewBox with eight round rays from r 8.5 to 10.5, stroke 2; amber, `--section-color-5`, in light; in
//            dark the night circle of r 5.75 at (15.5, 8.5) carves the crescent and the rays sit at half scale under the
//            disc; indigo, `--section-color-2`), light and dark. The drawn frame is labelled "drawn from BM-1's
//            specification" (C-54).
// Writes <out>/<set>.<engine>.<k>.png and <out>/owner12w.<engine>.json (each frame's set, file and label). One browser per
// run, a context per frame set, each closed in finally.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [eng, dist, out] = a;
const ONLY = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : ["q31cap4", "q33", "q24t"];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(out, { recursive: true });
const meta = []; let k = 0;
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const ctxFor = async (o) => { const c = await b.newContext({ viewport: { width: o.w, height: 844 }, deviceScaleFactor: 2, colorScheme: o.dark ? "dark" : "light", ...(o.coarse ? { hasTouch: true, ...(eng === "chromium" ? { isMobile: true } : {}) } : {}) }); await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); }); return c; };
const load = async (c, q) => { const p = await c.newPage(); await p.goto(`http://w.test/?${q}`); await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 }); await p.mouse.move(2, 2); await sleep(1200); return p; };
const shotDock = async (p, pad = 12) => { const r = await p.evaluate(() => { const d = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: d.left, y: d.top, w: d.width, h: d.height }; }); const f = join(out, `${set}.${eng}.${k++}.png`); await p.screenshot({ path: f, clip: { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad), width: r.w + 2 * pad, height: r.h + 2 * pad } }); return f; };
let set = "";
// RU-326: the label lists what the frame shows, read in the frame that is shot: a page whose box lies wholly inside
// the run's port, and Home, the divider, the face and the capsule's seats where their box lies wholly inside the glass
// (the union of the dock's plate and the capsule's plate as painted). The root's box, wider than the glass under
// RU-281 (i), no longer decides.
const SHOWS = () => { const root = window.__root.querySelector(".glass-dock"); const plates = [...root.querySelectorAll(":scope > .dock-plate, .dock-capsule-plate")].filter((e) => getComputedStyle(e).visibility !== "hidden" && +getComputedStyle(e).opacity > 0.01).map((e) => e.getBoundingClientRect()).filter((r) => r.width > 1); const G = plates.length ? { left: Math.min(...plates.map((r) => r.left)), right: Math.max(...plates.map((r) => r.right)) } : root.getBoundingClientRect(); const run = root.querySelector(".dock-run.is-active"); const port = run ? run.getBoundingClientRect() : null; const inRun = (e) => !!run && run.contains(e); const items = [...root.querySelectorAll("[data-glass-dock-seat], [role=separator], .dock-separator, [data-testid=face]")].filter((e) => { const r = e.getBoundingClientRect(); let o = 1; for (let n = e; n && n !== root; n = n.parentElement) o *= +getComputedStyle(n).opacity; const box = inRun(e) ? port : G; return r.width > 0.5 && r.height > 0.5 && o > 0.5 && getComputedStyle(e).visibility !== "hidden" && r.left >= box.left - 0.5 && r.right <= box.right + 0.5; }); const pages = run ? [...run.querySelectorAll("[data-page]")].map((e) => { const r = e.getBoundingClientRect(); const s = Math.max(0, Math.min(r.right, port.right) - Math.max(r.left, port.left)); return { pg: +e.getAttribute("data-page"), s, w: r.width }; }).filter((x) => x.s > 0.5) : []; return { open: root.classList.contains("expanded"), items: items.map((e) => e.getAttribute("data-testid") || e.getAttribute("aria-label") || e.className.toString().split(" ")[0]), whole: pages.filter((x) => x.s >= x.w - 0.5).map((x) => x.pg), cut: pages.filter((x) => x.s < x.w - 0.5).map((x) => `page ${x.pg} shows ${x.s.toFixed(0)} of ${x.w.toFixed(0)} px`), port: port ? +port.width.toFixed(1) : null }; };
try {
    if (ONLY.includes("q31cap4")) for (const w of [320, 360]) {
        set = "q31cap4"; const c = await ctxFor({ w, coarse: true });
        try {
            const p = await load(c, "n=6&mount=open&compact=0&capn=4&cur=3");
            const s = await p.evaluate(SHOWS); const f = await shotDock(p);
            meta.push({ set, file: f, w, ...s, label: `A phone ${w} px wide with four buttons in the dock's capsule: ${s.whole.length ? `${s.whole.length} whole page${s.whole.length > 1 ? "s" : ""}` : "no whole page"} in a ${s.port} px strip of the row${s.cut.length ? `; ${s.cut.join(", ")}` : ""}. The light toggle is today's; the release carries the coloured face.` });
        } finally { await c.close(); }
    }
    if (ONLY.includes("q33")) for (const form of ["a", "b"]) {
        set = "q33"; const c = await ctxFor({ w: 390 });
        try {
            const p = await load(c, `n=6&mount=closed&compact=0&cur=3${form === "b" ? "&q33=b" : ""}`);
            const s0 = await p.evaluate(SHOWS); const f0 = await shotDock(p);
            const box = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            await p.mouse.move(box.x, box.y); await sleep(1100);
            const s1 = await p.evaluate(SHOWS); const f1 = await shotDock(p);
            const what = form === "a" ? "(A) as built: Home and its divider stay in the folded dock" : "(B): where the site gives the dock a folded face of its own, the folded dock shows that face alone, and Home and its divider appear as it opens";
            meta.push({ set, file: f0, form, posture: "folded", ...s0, label: `${what}. Folded, it shows: ${s0.items.join(", ")}.` });
            meta.push({ set, file: f1, form, posture: "open", ...s1, label: `${what}. Open, it shows: ${s1.items.join(", ")}.` });
        } finally { await c.close(); }
    }
    if (ONLY.includes("q24t")) for (const dark of [false, true]) {
        set = "q24t"; const c = await ctxFor({ w: 390, dark });
        try {
            const p = await load(c, `n=6&mount=open&compact=0&cur=3${dark ? "&scheme=dark" : ""}`);
            // a row of four 44 px seats at the page's foot: today's toggle (its own svg, cloned), a Home glyph and a note
            // glyph at nine tenths, and BM-1's glyph drawn from its specification
            await p.evaluate((dark) => {
                const t = window.__root.querySelector("[data-testid=theme] svg");
                const row = document.createElement("div"); row.id = "q24t"; row.style.cssText = "position:fixed;left:50%;top:200px;translate:-50% 0;display:flex;gap:12px;padding:12px;border-radius:999px;background:var(--glass-surface-dock, rgb(127 127 127 / 0.15));";
                const seat = (inner, label) => { const s = document.createElement("div"); s.style.cssText = "inline-size:44px;block-size:44px;display:grid;place-items:center;color:var(--foreground)"; s.setAttribute("data-q24t", label); s.innerHTML = inner; const g = s.firstElementChild; if (g) { g.setAttribute("width", "39.6"); g.setAttribute("height", "39.6"); } return s; };
                const today = t ? t.outerHTML : '<svg viewBox="0 0 24 24"></svg>';
                const home = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>';
                const note = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
                const col = dark ? "var(--section-color-2)" : "var(--section-color-5)";
                const rays = [...Array(8)].map((_, i) => { const an = (i * Math.PI) / 4; const s = dark ? 0.5 : 1; const r0 = 8.5 * s, r1 = 10.5 * s; return `<line x1="${(12 + r0 * Math.cos(an)).toFixed(2)}" y1="${(12 + r0 * Math.sin(an)).toFixed(2)}" x2="${(12 + r1 * Math.cos(an)).toFixed(2)}" y2="${(12 + r1 * Math.sin(an)).toFixed(2)}"/>`; }).join("");
                const bm1 = `<svg viewBox="0 0 24 24" style="color:${col}"><defs><mask id="q24night"><rect width="24" height="24" fill="white"/>${dark ? '<circle cx="15.5" cy="8.5" r="5.75" fill="black"/>' : ""}</mask></defs><g stroke="currentColor" stroke-width="2" stroke-linecap="round">${rays}</g><circle cx="12" cy="12" r="6.5" fill="currentColor" mask="url(#q24night)"/></svg>`;
                void today; // a clone loses the toggle's own styles; today's face is shot live in the dock (below)
                row.append(seat(home, "Home glyph"), seat(note, "note glyph"), seat(bm1, "BM-1's toggle, drawn from its specification"));
                document.body.appendChild(row);
            }, dark);
            await sleep(400);
            // today's toggle as the dock paints it, in its capsule
            const tb = await p.evaluate(() => { const e = window.__root.querySelector("[data-testid=theme]").getBoundingClientRect(); return { x: e.left, y: e.top, w: e.width, h: e.height }; });
            const f0 = join(out, `${set}.${eng}.${k++}.png`); await p.screenshot({ path: f0, clip: { x: tb.x - 8, y: tb.y - 8, width: tb.w + 16, height: tb.h + 16 } });
            meta.push({ set, file: f0, scheme: dark ? "dark" : "light", label: `${dark ? "Dark" : "Light"}: the light toggle in today's face, as the dock paints it at nine tenths of its 44 px button.` });
            const r = await p.evaluate(() => { const e = document.getElementById("q24t").getBoundingClientRect(); return { x: e.left, y: e.top, w: e.width, h: e.height }; });
            const f = join(out, `${set}.${eng}.${k++}.png`); await p.screenshot({ path: f, clip: { x: r.x - 8, y: r.y - 8, width: r.w + 16, height: r.h + 16 } });
            meta.push({ set, file: f, scheme: dark ? "dark" : "light", label: `${dark ? "Dark" : "Light"}: a Home glyph and a note glyph, each at nine tenths of a 44 px button, and the toggle's new face drawn from BM-1's specification (not yet built).` });
        } finally { await c.close(); }
    }
} finally { await b.close(); }
writeFileSync(join(out, `owner12w.${eng}.json`), JSON.stringify(meta, null, 1));
for (const m of meta) console.log(`${m.set} ${m.file.split("/").pop()}: ${m.label}`);
