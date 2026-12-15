// corners12.mjs <port> <out.json> [--engine webkit|chromium]: MEASURE-12 part H.4 (RU-284). `:1386`'s page (release-11-0-2
// radius-harness.html, on a build of the harness pages) at 1440: each seat the test reads, hovered as the test hovers it,
// and for the seat and each element under it that paints (a background or a box-shadow): its border box, its computed
// border-radius per corner, half its block size, and every style rule that matches it and declares a border radius (the
// rule's selector, its layer, the declared value) in document order, so the declaration that sets the trigger's corner in
// this engine is named. One browser, one context, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, outFile] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "webkit";
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const out = [];
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 800 } });
    const p = await c.newPage();
    await p.goto(`http://127.0.0.1:${port}/tests-visual/release-11-0-2/radius-harness.html`);
    await p.locator("body[data-ready='1'] .radius-dock .dock-plate").waitFor({ timeout: 20000 });
    await p.mouse.move(4, 4); await p.waitForTimeout(900);
    for (const kind of ["trigger", "tab", "label", "trigger-active", "tab-active"]) {
        const seat = p.locator(`.radius-dock [data-seat='${kind}']`);
        await seat.evaluate((e) => e.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" }));
        if (!kind.endsWith("-active")) await seat.hover();
        await p.waitForTimeout(400);
        const r = await seat.evaluate((root) => {
            const rules = [];
            const walk = (list, layer) => { for (const rule of list) { if (rule.cssRules && !rule.selectorText) walk(rule.cssRules, rule.name ?? layer); else if (rule.selectorText) { rules.push({ rule, layer }); if (rule.cssRules) walk(rule.cssRules, layer); } } };
            for (const sh of document.styleSheets) { try { walk(sh.cssRules, null); } catch {} }
            const els = [root, ...root.querySelectorAll("*")].filter((e) => { const cs = getComputedStyle(e); return e === root || cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.boxShadow !== "none"; });
            return els.slice(0, 4).map((e) => {
                const cs = getComputedStyle(e); const bb = e.getBoundingClientRect();
                const decl = [];
                for (const { rule, layer } of rules) {
                    let m = false; try { m = e.matches(rule.selectorText); } catch {}
                    if (!m) continue;
                    const st = rule.style; const v = ["border-radius", "border-top-left-radius", "border-start-start-radius", "border-top-right-radius", "border-start-end-radius"].map((k) => st.getPropertyValue(k) ? `${k}: ${st.getPropertyValue(k)}` : null).filter(Boolean);
                    if (v.length) decl.push({ sel: rule.selectorText.slice(0, 160), layer, v });
                }
                return { el: e.tagName.toLowerCase() + "." + (e.className?.toString().split(" ").slice(0, 3).join(".") || ""), box: [bb.width, bb.height].map((x) => +x.toFixed(2)), half: +(bb.height / 2).toFixed(2), corners: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius], bg: cs.backgroundColor, decl };
            });
        });
        out.push({ kind, els: r });
        for (const e of r) console.log(`${engine} ${kind} ${e.el} ${e.box.join("x")} half ${e.half}: corners ${e.corners.join(" / ")} bg ${e.bg}\n    ${e.decl.map((d) => `[${d.layer ?? "-"}] ${d.sel} { ${d.v.join("; ")} }`).join("\n    ")}`);
        await p.mouse.move(4, 4); await p.waitForTimeout(300);
    }
    await c.close();
} finally { await b.close(); }
writeFileSync(outFile, JSON.stringify(out, null, 1));
