// s14/edgeclock.mjs: MEASURE-14 part S, S3 (RU-394). m14/edgeclock14.mjs with its two cells moved to seats the dock's own
// rules reach: in w-ha's marked run the run's mark carries the current seat's fill and edge (run.css), so part H's tab and
// trigger changed nothing. Here the tab is a `shape="tab"` seat of gregg's figure dock (w-greggfig, `active` tabs, no
// mark) and the trigger the Select trigger in w-trigr-h's persistent region (w-trigr-h-start), outside the run.
// The edge's alpha reads oklab() and oklch() as well as rgb() and color(): the dock's ink mixes compute as oklab(), so
// part H's reader saw no change in any frame. A dock that a hover leaves folded is opened by a press on its face.
// Its header follows.
// edgeclock14.mjs <port> <log.json> [--engine chromium|webkit]: MEASURE-14 part H.3 and H.4 (RU-394 as amended R13-9).
// (1) The edge's clock: on a `shape="tab"` seat in a dock (w-ha) and on a trigger in a dock (w-trigr-h's run trigger), each
// made current by `data-active` and then not, per frame from the change: the 1 px inset edge's alpha (its box-shadow's
// inset layer), the fill's alpha and the colour. RU-354's leg: the edge goes from its first changing frame to its
// last in 120 ms plus or minus one frame (it fades on the control clock), in and out; a change that lands in one frame is
// RED (the tip's lists, which name no box-shadow on a tab or a trigger outside :focus-visible, are the plant).
// (2) The trigger's legs (Chromium; CDP forces :hover, :active and :focus-visible): its transition list, and for each
// property in it the computed value at rest, hovered, pressed, focus-visible, current (`data-active`), its menu open
// (`aria-expanded`) and disabled (`aria-disabled`); a property whose value is the rest's in every state carries no change
// inside a dock (a dead leg). One browser, a context per cell, closed in finally.
import { writeFileSync } from "node:fs";
import { launch14, sleep } from "../m14/dock14.mjs";
import { rendererOf } from "../m14/blur14.mjs";
const a = process.argv.slice(2); const [port, logf] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const b = await launch14(engine); const out = { engine, renderer: rendererOf(b, engine), clock: [], legs: null };
const U = (cell) => `http://127.0.0.1:${port}/?c=dock-wi8&cell=${cell === "w-trigr-h" ? "w-trigr" : cell}`;
const openByHover = async (p, sel) => { const r = await p.locator(sel).boundingBox(); await p.mouse.move(r.x + r.width / 2 - 8, r.y + r.height / 2); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 3 }); await sleep(1100); if (!(await p.evaluate((s) => document.querySelector(s).classList.contains("expanded"), sel))) { await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await sleep(900); } };
const SAMPLE = ([tsel, on, ms]) => new Promise((res) => {
    const e = document.querySelector(tsel); const rows = []; const t0 = performance.now();
    const alpha = (bs) => { const m = /inset[^,]*?(?:rgba?|color|oklab|oklch|lab|lch)\(([^)]*)\)|(?:rgba?|color|oklab|oklch|lab|lch)\(([^)]*)\)[^,]*inset/.exec(bs || ""); if (!m) return 0; const v = (m[1] || m[2]).split(/[ ,/]+/).filter(Boolean).map(Number); return v.length >= 4 ? v[v.length - 1] : 1; };
    const fa = (c) => { const v = (c.match(/[\d.]+/g) || []).map(Number); return v.length >= 4 ? v[3] : (v.length ? 1 : 0); };
    const tick = () => { const cs = getComputedStyle(e); rows.push({ t: +(performance.now() - t0).toFixed(1), edge: +alpha(cs.boxShadow).toFixed(4), fill: +fa(cs.backgroundColor).toFixed(4), col: cs.color }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); };
    requestAnimationFrame(() => { if (on) e.setAttribute("data-active", ""); else e.removeAttribute("data-active"); tick(); });
});
const span = (rows, k) => { const ch = rows.map((r, i) => (i && JSON.stringify(r[k]) !== JSON.stringify(rows[i - 1][k]) ? i : -1)).filter((i) => i > 0); if (!ch.length) return null; return { first: rows[ch[0]].t, last: rows[ch.at(-1)].t, ms: +(rows[ch.at(-1)].t - rows[ch[0] - 1].t).toFixed(1), frames: ch.length }; };
try {
    for (const [cell, dock, pick] of [["w-greggfig", "[data-testid=w-greggfig]", "tab"], ["w-trigr-h", "[data-testid=w-trigr-h]", "trigger"]]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const p = await c.newPage(); await p.goto(U(cell)); await p.waitForSelector(dock, { timeout: 30000 }); await sleep(1500);
            if (cell === "w-greggfig") { await p.locator("[data-testid=w-greggfig-face]").click(); await sleep(1200); } else await openByHover(p, dock);
            const tsel = await p.evaluate(([d, k]) => { const root = document.querySelector(d); const vis = (t) => t.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && t.getBoundingClientRect().width > 4; const e = k === "tab" ? [...root.querySelectorAll(".dock-tab-button")].find((t) => vis(t) && !t.hasAttribute("aria-current") && !t.hasAttribute("data-active")) : [root.querySelector("[data-testid=w-trigr-h-start]")].find((t) => t && vis(t) && !t.hasAttribute("data-active")); if (!e) return null; e.setAttribute("data-edgeclock14", ""); return "[data-edgeclock14]"; }, [dock, pick]);
            if (!tsel) { out.clock.push({ cell, seat: pick, error: "no seat" }); console.log(`edgeclock14 ${engine} ${pick}: no seat found`); continue; }
            console.log(`edgeclock14 ${engine} ${pick}: the seat at rest ${await p.evaluate((s) => { const e = document.querySelector(s); return `${e.className.slice(0, 60)} | box-shadow ${getComputedStyle(e).boxShadow.slice(0, 90)}`; }, tsel)}`);
            const iv = await p.evaluate(() => new Promise((r) => { let n = 0, t0 = 0; const f = (t) => { if (n === 0) t0 = t; if (++n === 11) r((t - t0) / 10); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
            for (const on of [true, false]) {
                const rows = await p.evaluate(SAMPLE, [tsel, on, 500]);
                const se = span(rows, "edge"), sf = span(rows, "fill"), sc = span(rows, "col");
                const okEdge = se && se.ms >= 120 - iv && se.ms <= 120 + iv;
                out.clock.push({ cell, seat: pick, phase: on ? "made current" : "no longer current", frame: +iv.toFixed(2), edge: se, fill: sf, colour: sc, edgeOk: !!okEdge, rows });
                console.log(`edgeclock14 ${engine} ${pick} ${on ? "made current" : "no longer current"}: the edge ${se ? `${se.ms} ms over ${se.frames} changing frames` : "no change"}${se ? (okEdge ? " (on the 120 ms clock)" : se.frames <= 1 ? " -> RED: it changes in one frame" : ` -> RED: not 120 ms within one frame (${iv.toFixed(1)} ms)`) : ""}; the fill ${sf ? `${sf.ms} ms` : "no change"}; the colour ${sc ? `${sc.ms} ms` : "no change"}`);
            }
            if (pick === "trigger" && engine === "chromium") {
                const cdp = await c.newCDPSession(p); await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
                const node = async () => { const { root } = await cdp.send("DOM.getDocument", { depth: 0 }); return (await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: tsel })).nodeId; };
                const tl = await p.evaluate((s) => { const cs = getComputedStyle(document.querySelector(s)); return { props: cs.transitionProperty.split(",").map((x) => x.trim()), durs: cs.transitionDuration }; }, tsel);
                const read = () => p.evaluate(([s, props]) => { const cs = getComputedStyle(document.querySelector(s)); return Object.fromEntries(props.map((k) => [k, cs.getPropertyValue(k)])); }, [tsel, tl.props]);
                const states = {};
                await p.evaluate((s) => document.querySelector(s).removeAttribute("data-active"), tsel); await sleep(400); states.rest = await read();
                for (const [nm, pc] of [["hover", ["hover"]], ["pressed", ["active", "hover"]], ["focus-visible", ["focus-visible", "focus"]]]) { await cdp.send("CSS.forcePseudoState", { nodeId: await node(), forcedPseudoClasses: pc }); await sleep(400); states[nm] = await read(); await cdp.send("CSS.forcePseudoState", { nodeId: await node(), forcedPseudoClasses: [] }); await sleep(300); }
                for (const [nm, at, v] of [["current", "data-active", ""], ["menu open", "aria-expanded", "true"], ["disabled", "aria-disabled", "true"]]) { await p.evaluate(([s, at, v]) => document.querySelector(s).setAttribute(at, v), [tsel, at, v]); await sleep(400); states[nm] = await read(); await p.evaluate(([s, at]) => document.querySelector(s).removeAttribute(at), [tsel, at]); await sleep(300); }
                const legs = tl.props.map((k) => ({ prop: k, changes: Object.entries(states).filter(([s, v]) => s !== "rest" && v[k] !== states.rest[k]).map(([s]) => s) }));
                out.legs = { list: tl.props, durations: tl.durs, states, legs };
                console.log(`edgeclock14 chromium trigger legs: ${tl.props.length} (${tl.props.join(", ")}; ${tl.durs})`);
                for (const l of legs) console.log(`   ${l.prop}: ${l.changes.length ? "changes when " + l.changes.join(", ") : "NO CHANGE in any state read (a dead leg)"}`);
                await cdp.detach().catch(() => {});
            }
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(logf, JSON.stringify(out)); }
