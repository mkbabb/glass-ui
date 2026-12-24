// The base size set on :host: the parts page moved into a shadow root under a 14px page, its sheet
// rewritten as Home Assistant does (`:root` also names `:host`), against the same shadow root under a 16px page.
import { run } from "./lib.mjs";
const HOST = async (page, line, rootPx = "14px") => page.evaluate(async ([line, rootPx]) => {
    const css = [...document.styleSheets].flatMap((s) => [...s.cssRules].map((r) => r.cssText)).join("\n").replace(/:root(?![\w:([.-])/g, ":is(:root, :host)").replace(/:is\(:root, :host\)(?=\s*[,{])/g, ":root, :host");
    const main = document.querySelector("main"); const box = document.createElement("div"); main.before(box);
    const root = box.attachShadow({ mode: "open" }); const st = document.createElement("style"); st.textContent = css + line; root.append(st, main);
    document.documentElement.style.fontSize = rootPx; await new Promise((r) => setTimeout(r, 600));
}, [line, rootPx]);
const read = (page) => page.evaluate(() => { const m = document.querySelector("main") ?? [...document.querySelectorAll("div")].find((d) => d.shadowRoot)?.shadowRoot.querySelector("main"); return [...m.querySelectorAll("[data-p]")].map((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return [e.dataset.p, +r.height.toFixed(1), c.fontSize, c.paddingLeft, c.borderTopLeftRadius].join(" "); }); });
const cells = [];
for (const w of [390, 1440]) for (const [name, line, same] of [["16px on :host", ":host{--ui-base-size:16px}", true], ["no line", "", false]])
    cells.push([`shadow ${name} ${w}`, { w, q: "s=parts" }, async (page, open) => { const ref = await open("s=parts"); await HOST(ref, "", "16px"); const a = await read(ref); await HOST(page, line); const b = await read(page); const off = a.filter((x, i) => x !== b[i]).map((x) => { const i = a.indexOf(x); return `${x} | ${b[i]}`; }); return [same ? off.length === 0 : off.length > 5, { n: a.length, off: off.length, first: off.slice(0, 6) }]; }]);
await run("shadow", cells);
