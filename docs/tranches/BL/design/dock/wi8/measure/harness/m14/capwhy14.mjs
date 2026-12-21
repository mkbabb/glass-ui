// capwhy14.mjs <chromium|webkit> <wdist-dir> <out.json>: MEASURE-14 part H.4, RU-389's cause (CAPSULE-RADIUS). On the
// invitation-form page (two capsule seats), rounded and card, with and without `border-radius: 999px` on `.glass-dock`,
// 1440 and 390: at the open rest, for each plate (the dock's own and the capsule's), its inline `border-radius` (a carrier
// write left standing), its computed corners, and (Chromium, by CDP's CSS.getMatchedStylesForNode) every matched rule that
// declares a corner on it, in cascade order, with the winner named; and on the root its computed corner, `--dock-cap-rest`
// and `--_dock-capsule-lead`. Per frame of the open, each plate's inline corner and computed top-left corner, so a write
// that lands mid-travel shows. One browser, a context per cell, closed in finally.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { launch14, sleep } from "./dock14.mjs";
import { rendererOf } from "./blur14.mjs";
const [eng, dist, outFile] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const b = await launch14(eng);
const out = { engine: eng, renderer: rendererOf(b, eng), cells: [] };
const RAD = ["border-radius", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "border-start-start-radius", "border-start-end-radius", "border-end-start-radius", "border-end-end-radius"];
try {
    for (const shape of ["rounded", "card"]) for (const r999 of [false, true]) for (const o of [{ w: 1440 }, { w: 390, coarse: true }]) {
        const c = await b.newContext({ viewport: o.w === 390 ? { width: 390, height: 844 } : { width: 1440, height: 900 }, ...(o.coarse ? { hasTouch: true, ...(eng === "chromium" ? { isMobile: true } : {}) } : {}) });
        await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
        try {
            const p = await c.newPage();
            await p.goto(`http://w.test/?n=6&mount=closed&compact=0&cur=1&capn=2&shape=${shape}`);
            await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 }); await sleep(700);
            if (r999) await p.addStyleTag({ content: ".glass-dock { border-radius: 999px; }" });
            await sleep(300);
            const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            const frames = p.evaluate(() => new Promise((res) => { const rows = [], t0 = performance.now(); const d = window.__root.querySelector(".glass-dock"); const tick = () => { const pl = [...d.querySelectorAll(".dock-plate")].map((e) => ({ cap: e.classList.contains("dock-capsule-plate"), inline: e.style.borderRadius || "", tl: getComputedStyle(e).borderTopLeftRadius, tr: getComputedStyle(e).borderTopRightRadius })); rows.push({ t: +(performance.now() - t0).toFixed(1), exp: d.classList.contains("expanded"), pl }); if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); }));
            await sleep(30);
            if (o.coarse) await p.touchscreen.tap(s.x, s.y); else await p.mouse.move(s.x, s.y, { steps: 2 });
            const rows = await frames; await sleep(600);
            const rest = await p.evaluate(() => {
                const d = window.__root.querySelector(".glass-dock"); const cs = getComputedStyle(d);
                const tag = (e, i) => e.setAttribute("data-capwhy14", String(i));
                const pls = [...d.querySelectorAll(".dock-plate")]; pls.forEach(tag);
                return { open: d.classList.contains("expanded"), root: { corner: cs.borderTopLeftRadius, capRest: cs.getPropertyValue("--dock-cap-rest").trim(), lead: cs.getPropertyValue("--_dock-capsule-lead").trim(), inline: d.style.borderRadius || "" }, plates: pls.map((e) => { const q = getComputedStyle(e); return { cap: e.classList.contains("dock-capsule-plate"), inline: e.style.borderRadius || "", corners: [q.borderTopLeftRadius, q.borderTopRightRadius, q.borderBottomRightRadius, q.borderBottomLeftRadius], h: +e.getBoundingClientRect().height.toFixed(2), varLead: q.getPropertyValue("--_dock-capsule-lead").trim(), varCap: q.getPropertyValue("--dock-cap-rest").trim() }; }) };
            });
            if (eng === "chromium") {
                const cdp = await c.newCDPSession(p); await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
                const doc = await cdp.send("DOM.getDocument", { depth: -1, pierce: true });
                for (let i = 0; i < rest.plates.length; i++) {
                    const { nodeIds } = await cdp.send("DOM.querySelectorAll", { nodeId: doc.root.nodeId, selector: `[data-capwhy14="${i}"]` }).catch(() => ({ nodeIds: [] }));
                    if (!nodeIds?.length) { rest.plates[i].rules = "node not found (shadow root?)"; continue; }
                    const m = await cdp.send("CSS.getMatchedStylesForNode", { nodeId: nodeIds[0] });
                    const decl = [];
                    if (m.inlineStyle) for (const pr of m.inlineStyle.cssProperties) if (RAD.includes(pr.name) && pr.value) decl.push({ from: "inline style", name: pr.name, value: pr.value, important: !!pr.important });
                    for (const mr of m.matchedCSSRules || []) for (const pr of mr.rule.style.cssProperties) if (RAD.includes(pr.name) && pr.value && !pr.disabled) decl.push({ from: mr.rule.selectorList.text.slice(0, 120), origin: mr.rule.origin, layer: (mr.rule.layers || []).map((l) => l.text).join(">") || null, name: pr.name, value: pr.value.slice(0, 120), important: !!pr.important });
                    rest.plates[i].rules = decl;
                }
                await cdp.detach().catch(() => {});
            }
            const writes = rows.filter((r) => r.pl.some((x) => x.inline));
            const cell = { shape, r999, w: o.w, rest, frames: rows.length, framesWithInline: writes.length, lastInline: writes.at(-1)?.pl.map((x) => x.inline) ?? null, firstTL: rows[0]?.pl.map((x) => x.tl), lastTL: rows.at(-1)?.pl.map((x) => x.tl) };
            out.cells.push(cell);
            console.log(`capwhy14 ${eng} ${shape}${r999 ? " +999px" : ""} ${o.w}: open ${rest.open}; root corner ${rest.root.corner}, --dock-cap-rest ${rest.root.capRest || "-"}, --_dock-capsule-lead ${rest.root.lead || "-"}`);
            for (const pl of rest.plates) {
                console.log(`   ${pl.cap ? "capsule plate" : "dock plate"}: inline '${pl.inline}', computed ${pl.corners.join("/")} (height ${pl.h}); on it --_dock-capsule-lead ${pl.varLead || "-"}, --dock-cap-rest ${pl.varCap || "-"}`);
                if (Array.isArray(pl.rules)) pl.rules.forEach((x, k) => console.log(`      ${k === 0 ? "first" : "     "} ${x.from}${x.layer ? ` @layer ${x.layer}` : ""}: ${x.name}: ${x.value}${x.important ? " !important" : ""}`));
            }
            console.log(`   during the open: ${writes.length} of ${rows.length} frames carry an inline corner on a plate; the last: ${JSON.stringify(cell.lastInline)}; top-left corners first ${JSON.stringify(cell.firstTL)} last ${JSON.stringify(cell.lastTL)}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(outFile, JSON.stringify(out, null, 1)); }
