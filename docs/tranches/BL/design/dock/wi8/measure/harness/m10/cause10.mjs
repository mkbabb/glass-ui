// cause10.mjs <port> <tag> [--engine chromium|webkit] [--only ha,atlas,ring,seg]: MEASURE-10 part H7, causes read before
// their cures, nothing cured. dock-wi8 cells at 1440 by 900 fine, light, one browser, a context per cell, closed in finally;
// WebKit is 2287. Log: logs/m10-cause-<tag>.<engine>.json; a line per reading on stdout.
//   ha     RU-165: w-ha (Home Assistant's worded tabs, the current one a `DockTrigger for="dropdown"` with the same word),
//          each tab chosen in turn, the pointer away, settled: every seat's inline size, and per seat its parts (the
//          padding on each side, the border, the gap, the glyph, the word, the chevron and any other child). With
//          `&chev=ha`, HA's own ChevronDown after the word is read too.
//   atlas  RU-141: w-atlas-preset (the controls preset, `within="parent"`, in PlateDock's head-row seat), opened by hover:
//          the root's display, position, inline size, min and max inline size, contain and container-type; its parent's;
//          the run's (and its layer's) inline size, min-inline-size, scroll width and overflow; each seat's box.
//   ring   RU-146: w-ring (daraksha's `--dock-active-shadow: 0 0 0 1.5px`, a current worded seat whose word grows and
//          shrinks): every frame for 900 ms after each change, the current seat's computed clip-path and box-shadow, and
//          whether the clip cuts the ring (an inset clip whose block-axis insets are above -1.5 px while a ring paints).
//   seg    RU-177 and RU-179: w-segpair folded and open: the computed fill, background, backdrop-filter and
//          -webkit-backdrop-filter of the selected segment, the indicator, the track, and the plate (and the root) behind
//          them; and a held press on the selected segment against its hover (the segment's content-box modal colour from
//          a shot with its word hidden), light and dark.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const only = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : ["ha", "atlas", "ring", "seg"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const U = (c, extra = "") => `http://127.0.0.1:${port}/?c=dock-wi8&cell=${c}${extra}`;
const out = { engine, tag, port };
const settled = (sel) => `(() => { const d = document.querySelector(${JSON.stringify(sel)}); return d && !d.hasAttribute("data-morphing"); })()`;
const HA = () => {
    const d = document.querySelector("[data-testid=w-ha]");
    const px = (v) => +parseFloat(v || 0).toFixed(2);
    return [...d.querySelectorAll("[data-ha-seat]")].map((s) => {
        const cs = getComputedStyle(s), r = s.getBoundingClientRect();
        const kids = [...s.children].map((k) => { const b = k.getBoundingClientRect(); return { part: k.matches("[data-ha-chev]") ? "HA's chevron" : k.matches(".dock-word") ? "word" : k.tagName.toLowerCase() === "svg" ? (k.getAttribute("class") || "").match(/chevron/) ? "chevron" : "glyph" : k.tagName.toLowerCase() + "." + String(k.className?.baseVal ?? k.className).split(" ")[0], w: px(b.width), ml: px(getComputedStyle(k).marginLeft), mr: px(getComputedStyle(k).marginRight), pl: px(getComputedStyle(k).paddingLeft), pr: px(getComputedStyle(k).paddingRight), font: k.matches(".dock-word") ? `${getComputedStyle(k).fontSize} ${getComputedStyle(k).fontWeight} ${getComputedStyle(k).letterSpacing}` : undefined }; });
        const after = getComputedStyle(s, "::after"), before = getComputedStyle(s, "::before");
        const pseudo = (p) => (p.content && p.content !== "none" && p.display !== "none" ? { w: p.width, ml: p.marginLeft, mr: p.marginRight, position: p.position, maskImage: (p.maskImage || p.webkitMaskImage || "").slice(0, 40), bgImage: (p.backgroundImage || "").slice(0, 40) } : null);
        return { id: s.getAttribute("data-testid"), kind: s.matches(".dock-tab-button") ? "tab" : s.className.split(" ")[0], current: s.getAttribute("aria-current") === "page", w: px(r.width), h: px(r.height), padL: px(cs.paddingLeft), padR: px(cs.paddingRight), border: px(cs.borderLeftWidth) + px(cs.borderRightWidth), gap: px(cs.columnGap), kids, after: pseudo(after), before: pseudo(before) };
    });
};
const ATLAS = () => {
    const d = document.querySelector("[data-testid=w-atlas-preset]");
    const px = (v) => (/px$/.test(v) ? +parseFloat(v).toFixed(2) : v);
    const read = (e) => { if (!e) return null; const cs = getComputedStyle(e), r = e.getBoundingClientRect(); return { el: e.tagName.toLowerCase() + "." + String(e.className?.baseVal ?? e.className).split(" ").slice(0, 3).join("."), display: cs.display, position: cs.position, w: +r.width.toFixed(2), minW: px(cs.minWidth), maxW: px(cs.maxWidth), width: px(cs.width), contain: cs.contain, containerType: cs.containerType, overflowX: cs.overflowX, flex: `${cs.flexGrow} ${cs.flexShrink} ${cs.flexBasis}`, scrollW: e.scrollWidth, clientW: e.clientWidth, inset: [cs.top, cs.right, cs.bottom, cs.left].join(" ") }; };
    const run = d.querySelector(".dock-run.is-active") ?? d.querySelector(".dock-run");
    const cb = d.offsetParent; const cbr = cb?.getBoundingClientRect(); const dcs = getComputedStyle(d);
    return { cb: cb ? { el: cb.tagName.toLowerCase() + "." + String(cb.className).split(" ")[0], w: +cbr.width.toFixed(2), padL: getComputedStyle(cb).paddingLeft, padR: getComputedStyle(cb).paddingRight } : null, insetInline: [dcs.insetInlineStart ?? dcs.left, dcs.insetInlineEnd ?? dcs.right], posture: d.classList.contains("expanded") ? "open" : d.classList.contains("collapsed") ? "folded" : "rest", root: read(d), parent: read(d.parentElement), grand: read(d.parentElement?.parentElement), plate: read(d.querySelector(":scope > .dock-plate")), layers: read(d.querySelector(".dock-layers")), run: read(run), seats: [...d.querySelectorAll(".dock-icon-button")].map((s) => { const r = s.getBoundingClientRect(); return [s.getAttribute("aria-label")?.split(" ")[0], +r.left.toFixed(1), +r.right.toFixed(1)]; }), rootBox: (() => { const r = d.getBoundingClientRect(); return [+r.left.toFixed(1), +r.right.toFixed(1)]; })() };
};
let browser;
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    const ctx = async (o = {}) => { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...o }); return [c, await c.newPage()]; };
    if (only.includes("ha")) {
        out.ha = {};
        for (const chev of ["", "&chev=ha"]) {
            const [c, p] = await ctx();
            try {
                await p.goto(U("w-ha", chev)); await p.waitForSelector("[data-testid=w-ha]"); await p.evaluate(() => document.fonts.ready); await sleep(600);
                const b = await p.locator("[data-testid=w-ha]").boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
                await p.waitForFunction(() => document.querySelector("[data-testid=w-ha]").classList.contains("expanded"), null, { timeout: 8000 }).catch(() => {});
                await sleep(900);
                const rows = [];
                for (const id of ["home", "rooms", "energy", "media", "home"]) {
                    await p.evaluate((id) => document.querySelector(`[data-testid=w-ha-pick-${id}]`).click(), id);
                    await sleep(900);
                    await p.waitForFunction(settled("[data-testid=w-ha]"), null, { timeout: 4000 }).catch(() => {});
                    rows.push({ chosen: id, seats: await p.evaluate(HA) });
                }
                out.ha[chev || "glass"] = rows;
                const widths = (r) => Object.fromEntries(r.seats.map((s) => [s.id, s.w]));
                for (const r of rows) console.log(`ha ${chev || "glass"} chosen ${r.chosen}: ${JSON.stringify(widths(r))}`);
                const seatIds = rows[0].seats.map((s) => s.id);
                for (const id of seatIds) {
                    const asTab = rows.map((r) => r.seats.find((s) => s.id === id)).find((s) => !s.current), asCur = rows.map((r) => r.seats.find((s) => s.id === id)).find((s) => s.current);
                    if (!asTab || !asCur) continue;
                    const part = (s) => `w ${s.w} = pad ${s.padL}+${s.padR}, border ${s.border}, gap ${s.gap} x ${s.kids.length - 1}, ${s.kids.map((k) => `${k.part} ${k.w}${k.ml || k.mr ? ` (margin ${k.ml}/${k.mr})` : ""}${k.pl || k.pr ? ` (padding ${k.pl}/${k.pr})` : ""}${k.font ? ` [${k.font}]` : ""}`).join(", ")}${s.after ? `, ::after ${JSON.stringify(s.after)}` : ""}${s.before ? `, ::before ${JSON.stringify(s.before)}` : ""}`;
                    console.log(`ha ${chev || "glass"} ${id}: as a tab ${part(asTab)} | as the current trigger ${part(asCur)} | change ${+(asCur.w - asTab.w).toFixed(2)} px`);
                }
            } finally { await c.close(); }
        }
    }
    if (only.includes("atlas")) {
        out.atlas = {};
        for (const [name, q] of [["head row (PlateDock's seat)", ""], ["head row, glyph face", "&face=glyph"]]) {
            const [c, p] = await ctx({ viewport: { width: 375, height: 800 } });
            try {
                await p.goto(U("w-atlas-preset", q)); await p.waitForSelector("[data-testid=w-atlas-preset]"); await p.evaluate(() => document.fonts.ready); await sleep(700);
                const folded = await p.evaluate(ATLAS);
                const b = await p.locator("[data-testid=w-atlas-preset]").boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
                await p.waitForFunction(() => document.querySelector("[data-testid=w-atlas-preset]").classList.contains("expanded"), null, { timeout: 8000 }).catch(() => {});
                await sleep(1000);
                const open = await p.evaluate(ATLAS);
                out.atlas[name] = { folded, open };
                for (const [k, v] of [["folded", folded], ["open", open]]) console.log(`atlas ${name} ${k}: containing block ${JSON.stringify(v.cb)} insets ${JSON.stringify(v.insetInline)} | root ${JSON.stringify(v.root)} | parent ${JSON.stringify(v.parent)} | run ${JSON.stringify(v.run)} | layers ${JSON.stringify(v.layers)} | seats ${JSON.stringify(v.seats)} rootBox ${JSON.stringify(v.rootBox)}`);
            } finally { await c.close(); }
        }
    }
    if (only.includes("ring")) {
        const [c, p] = await ctx();
        try {
            await p.goto(U("w-ring")); await p.waitForSelector("[data-testid=w-ring]"); await p.evaluate(() => document.fonts.ready); await sleep(600);
            const b = await p.locator("[data-testid=w-ring]").boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
            await p.waitForFunction(() => document.querySelector("[data-testid=w-ring]").classList.contains("expanded"), null, { timeout: 8000 }).catch(() => {});
            await sleep(1000);
            out.ring = [];
            for (const dir of ["grow", "shrink"]) {
                const frames = await p.evaluate(() => new Promise((res) => {
                    const s = document.querySelector("[data-testid=w-ring-current]"), rows = [], t0 = performance.now();
                    const tick = () => { const cs = getComputedStyle(s), r = s.getBoundingClientRect(); rows.push({ t: +(performance.now() - t0).toFixed(1), w: +r.width.toFixed(2), clip: cs.clipPath, shadow: cs.boxShadow.slice(0, 60) }); if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows); };
                    document.querySelector("[data-testid=w-ring-grow]").click(); requestAnimationFrame(tick);
                }));
                const cut = frames.filter((f) => { if (!/^inset\(/.test(f.clip) || f.shadow === "none") return false; const v = f.clip.match(/inset\(([^)]*?)(?: round [^)]*)?\)/)[1].trim().split(/\s+/).map(parseFloat); const [t, , bb] = [v[0], v[1] ?? v[0], v[2] ?? v[0]]; return t > -1.5 || bb > -1.5; });
                out.ring.push({ dir, frames, cut: cut.length });
                const shadows = [...new Set(frames.map((f) => f.shadow))];
                console.log(`ring ${dir}: ${frames.length} frames, width ${frames[0].w} -> ${frames.at(-1).w}, clipped frames ${frames.filter((f) => f.clip !== "none").length}, of them cutting the ring ${cut.length}${cut[0] ? ` (first: t ${cut[0].t} clip ${cut[0].clip})` : ""}; shadow ${shadows.join(" / ")}`);
                await sleep(600);
            }
        } finally { await c.close(); }
    }
    if (only.includes("seg")) {
        out.seg = [];
        for (const scheme of ["light", "dark"]) for (const posture of ["folded", "open"]) {
            const [c, p] = await ctx({ colorScheme: scheme });
            try {
                await p.goto(U("w-segpair", "&ground=flat" + (scheme === "dark" ? "&scheme=dark" : ""))); await p.waitForSelector("[data-testid=w-segpair]"); await p.evaluate(() => document.fonts.ready);
                await sleep(900);
                if (posture === "open") {
                    const b = await p.locator("[data-testid=w-segpair]").boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
                    await p.waitForFunction(() => document.querySelector("[data-testid=w-segpair]").classList.contains("expanded"), null, { timeout: 8000 }).catch(() => {});
                    await sleep(1000);
                }
                const comp = await p.evaluate(() => {
                    const d = document.querySelector("[data-testid=w-segpair]");
                    const cs = (e) => { if (!e) return null; const s = getComputedStyle(e); return { color: s.color, bg: s.backgroundColor, bgImage: s.backgroundImage.slice(0, 80), filter: s.backdropFilter ?? "(none read)", wfilter: s.webkitBackdropFilter ?? "(none read)", opacity: s.opacity, shadow: s.boxShadow.slice(0, 60) }; };
                    const sel = d.querySelector(".segmented-tab[data-active]");
                    const cb = d.offsetParent; const cbr = cb?.getBoundingClientRect(); const dcs = getComputedStyle(d);
    return { cb: cb ? { el: cb.tagName.toLowerCase() + "." + String(cb.className).split(" ")[0], w: +cbr.width.toFixed(2), padL: getComputedStyle(cb).paddingLeft, padR: getComputedStyle(cb).paddingRight } : null, insetInline: [dcs.insetInlineStart ?? dcs.left, dcs.insetInlineEnd ?? dcs.right], posture: d.classList.contains("expanded") ? "open" : d.classList.contains("collapsed") ? "folded" : "rest", selected: cs(sel), indicator: cs(d.querySelector(".segmented-indicator")), track: cs(d.querySelector(".segmented-tabs")), plate: cs(d.querySelector(":scope > .dock-plate")), root: cs(d), level: getComputedStyle(d).getPropertyValue("--glass-level").trim() };
                });
                // the press on the selected segment against its hover (content-box modal colour, the word hidden)
                const fill = async () => {
                    await p.evaluate(() => { const st = document.createElement("style"); st.setAttribute("data-c10", ""); st.textContent = "[data-testid=w-segpair] .segmented-tab * { visibility: hidden !important; }"; document.head.appendChild(st); });
                    const box = await p.evaluate(() => { const r = document.querySelector("[data-testid=w-segpair] .segmented-tab[data-active]").getBoundingClientRect(); return { x: r.left + 4, y: r.top + 4, width: Math.max(1, r.width - 8), height: Math.max(1, r.height - 8) }; });
                    const buf = await p.screenshot({ clip: box });
                    await p.evaluate(() => document.querySelectorAll("style[data-c10]").forEach((n) => n.remove()));
                    return await p.evaluate(async (b64) => { const bmp = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" })); const cv = new OffscreenCanvas(bmp.width, bmp.height).getContext("2d", { willReadFrequently: true }); cv.drawImage(bmp, 0, 0); const d = cv.getImageData(0, 0, bmp.width, bmp.height).data; const bins = new Map(); for (let i = 0; i < d.length; i += 4) { const k = (d[i] >> 2) + "," + (d[i + 1] >> 2) + "," + (d[i + 2] >> 2); const v = bins.get(k) ?? { n: 0, s: [0, 0, 0] }; v.n++; v.s[0] += d[i]; v.s[1] += d[i + 1]; v.s[2] += d[i + 2]; bins.set(k, v); } let best = null; for (const v of bins.values()) if (!best || v.n > best.n) best = v; return best.s.map((x) => x / best.n); }, buf.toString("base64"));
                };
                let press = null;
                if (posture === "open") {
                    const sb = await p.evaluate(() => { const r = document.querySelector("[data-testid=w-segpair] .segmented-tab[data-active]").getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
                    await p.mouse.move(sb[0], sb[1]); await sleep(500);
                    const hover = await fill();
                    const activeHover = await p.evaluate(() => document.querySelector("[data-testid=w-segpair] .segmented-tab[data-active]").matches(":hover"));
                    await p.mouse.down(); await sleep(400);
                    const held = await fill();
                    const activeMatch = await p.evaluate(() => document.querySelector("[data-testid=w-segpair] .segmented-tab[data-active]").matches(":active"));
                    const heldCs = await p.evaluate(() => { const s = document.querySelector("[data-testid=w-segpair] .segmented-tab[data-active]"); const b = getComputedStyle(s, "::before"), af = getComputedStyle(s, "::after"); return { bg: getComputedStyle(s).backgroundColor, before: [b.content, b.backgroundColor, b.opacity].join(" "), after: [af.content, af.backgroundColor, af.opacity].join(" ") }; });
                    await p.mouse.up();
                    const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
                    const u = L(held), v = L(hover);
                    press = { hover: hover.map((x) => +x.toFixed(1)), held: held.map((x) => +x.toFixed(1)), heldAgainstHover: +((Math.max(u, v) + 0.05) / (Math.min(u, v) + 0.05)).toFixed(3), activeHover, activeMatch, heldCs };
                }
                out.seg.push({ scheme, posture, comp, press });
                console.log(`seg ${scheme} ${comp.posture}: level ${comp.level} | selected ${JSON.stringify(comp.selected)} | indicator ${JSON.stringify(comp.indicator)} | track ${JSON.stringify(comp.track)} | plate ${JSON.stringify(comp.plate)}${press ? ` | press: held/hover ${press.heldAgainstHover} (hover ${press.hover} held ${press.held}; :hover ${press.activeHover} :active ${press.activeMatch}; ${JSON.stringify(press.heldCs)})` : ""}`);
            } finally { await c.close(); }
        }
    }
} finally {
    if (browser) await browser.close();
}
writeFileSync(new URL(`../../logs/m10-cause-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
