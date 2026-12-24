// The plates' pads, the rows' heights, the type and the Select trigger's width.
import { matrix, run } from "./lib.mjs";
const PLATES = [["dialog", "s=dialog", "[data-p=dialog]", 20], ["sheet", "s=sheet", "[data-p=sheet]", 20], ["toast", "s=toast", "[data-slot=toast]", 12], ["popover", "s=popover", "[data-p=popover]", 12], ["menu", "s=menu", "[data-p=menu]", 12], ["card", "s=parts", "[data-p=card]", 12], ["card sm", "s=parts", "[data-p=card-sm]", 8], ["card room", "s=parts", "[data-p=card-room]", 20]];
/** The distance from a plate's border to the text or control nearest each side of it. */
const pad = (page, sel) => page.evaluate((s) => {
    const p = document.querySelector(s); if (!p) return null; const b = p.getBoundingClientRect(), c = getComputedStyle(p);
    let L = Infinity, T = Infinity; const w = document.createTreeWalker(p, NodeFilter.SHOW_ELEMENT);
    const own = { l: parseFloat(c.paddingLeft), t: parseFloat(c.paddingTop) };
    for (let n = w.nextNode(); n; n = w.nextNode()) { const r = n.getBoundingClientRect(), k = getComputedStyle(n); if (!r.width || !r.height || k.position === "absolute" || k.position === "fixed" || k.visibility === "hidden") continue; if (![...n.childNodes].some((t) => t.nodeType === 3 && t.textContent.trim()) && !["INPUT", "BUTTON"].includes(n.tagName)) continue; if (n.closest(".sr-only")) continue; L = Math.min(L, r.left + parseFloat(k.paddingLeft) - b.left - parseFloat(c.borderLeftWidth)); T = Math.min(T, r.top - b.top - parseFloat(c.borderTopWidth)); }
    return { own, L: +L.toFixed(2), T: +T.toFixed(2), corner: c.borderTopLeftRadius };
}, sel);
const cells = matrix((o, id) => [
    ...PLATES.map(([n, q, sel, want]) => [`pad ${n} ${id}`, { ...o, q }, async (page) => { const d = await pad(page, sel); return [!!d && (d.own.l === want || (d.own.l === 0 && Math.abs(d.L - want) < 0.6)), { want, ...d }]; }]),
    [`rows ${id}`, { ...o, q: "s=menu" }, async (page) => { const h = await page.$$eval("[data-p=menu] .glass-menu-row", (e) => e.map((x) => +x.getBoundingClientRect().height.toFixed(2))); const want = o.touch ? 44 : 32; return [h.length === 4 && h.every((x) => x === want), { want, h }]; }],
    [`options ${id}`, { ...o, q: "s=options" }, async (page) => { const h = await page.$$eval("[role=option]", (e) => e.map((x) => +x.getBoundingClientRect().height.toFixed(2))); const want = o.touch ? 44 : 32; return [h.length === 3 && h.every((x) => x === want), { want, h }]; }],
    [`rungs ${id}`, { ...o, q: "s=parts" }, async (page) => {
        const d = await page.evaluate(() => { const at = (v) => { const e = document.createElement("i"); e.style.cssText = `position:absolute;font-size:var(${v})`; document.body.append(e); const f = parseFloat(getComputedStyle(e).fontSize); e.remove(); return f; }; return { micro: at("--type-micro"), caption: at("--type-caption"), control: at("--control-text"), display: at("--type-display-1"), title: at("--type-title") }; });
        return [d.display >= 2.058 * 16 - 0.01 && (o.touch ? d.micro === 12 && d.control >= 16 : d.micro === 11), d];
    }],
    [`tabs ${id}`, { ...o, q: "s=parts" }, async (page) => { const r = await page.$$eval("[data-p=tabs] .segmented-tab, [data-p=tabs-line] .segmented-tab", (e) => e.map((x) => { const b = x.getBoundingClientRect(); return [+b.width.toFixed(1), +b.height.toFixed(1), getComputedStyle(x).fontSize]; })); const floor = o.touch || o.w < 640; return [r.length === 5 && (floor ? r.every(([w, h]) => w >= 44 && h >= 44) : r.every(([, h]) => h < 40)), { floor, r }]; }],
    [`select ${id}`, { ...o, q: "s=parts" }, async (page) => {
        const d = await page.evaluate(() => { const w = (s) => document.querySelector(s).getBoundingClientRect().width; const t = document.querySelector("[data-p=select]"), v = t.querySelector("span"), r = document.createRange(); r.selectNodeContents(v); const f = document.querySelector("[data-p=select-field]"); return { out: w("[data-p=select]"), text: r.getBoundingClientRect().width, field: f.getBoundingClientRect().width, inside: f.querySelector("[role=combobox]").getBoundingClientRect().width }; });
        return [d.out < d.text + 60 && Math.abs(d.field - d.inside) < 1, d];
    }],
    [`type ${id}`, { ...o, q: "s=type" }, async (page) => {
        const d = await page.evaluate(() => {
            const at = (v) => { const e = document.createElement("i"); e.style.cssText = `position:absolute;font-size:${v}`; document.body.append(e); const f = parseFloat(getComputedStyle(e).fontSize); e.remove(); return +f.toFixed(2); };
            const scale = Object.fromEntries(["--type-micro", "--type-caption", "--type-small", "--type-body", "--type-prose", "--type-subheading", "--type-heading", "--type-title", "--control-text", "--control-text-sm", "--control-text-lg", "--control-label", "--dropdown-text", "--dropdown-text-secondary", "--field-text"].filter((v) => getComputedStyle(document.documentElement).getPropertyValue(v)).map((v) => [v, at(`var(${v})`)]));
            const rungs = new Set(Object.values(scale)); const off = [];
            // Text a part leaves to the page is the page's own (17px here); a card's title is the body
            // step times the scale's ratio.
            const body = at("var(--type-body)"); for (const x of [1.272, 1.618, 2.058]) rungs.add(+(body * x).toFixed(2)); rungs.add(17);
            for (const e of document.querySelectorAll("main > :not(p):not(output) *")) { if (![...e.childNodes].some((t) => t.nodeType === 3 && t.textContent.trim())) continue; const f = +parseFloat(getComputedStyle(e).fontSize).toFixed(2); if (![...rungs].some((x) => Math.abs(x - f) < 0.02)) if (!e.closest(".sr-only")) off.push(`${e.closest("[data-p]")?.dataset.p ?? ""} ${e.localName}.${e.classList[0] ?? ""} ${f} "${e.textContent.trim().slice(0, 12)}"`); }
            const cls = [...document.querySelectorAll("main *")].filter((e) => /(^|\s)text-(xs|sm|base|lg|xl)(\s|$)/.test(e.getAttribute("class") ?? "")).map((e) => e.getAttribute("class").match(/text-(xs|sm|base|lg|xl)(?=\s|$)/)[0]);
            return { off, cls, scale };
        });
        return [d.off.length === 0 && d.cls.length === 0, d];
    }],
]);
cells.push([`a round surface deepens the pads`, { w: 390, q: "s=dialog" }, async (page) => { await page.addStyleTag({ content: ":root{--radius-surface:2.25rem}" }); const p = await page.evaluate(() => getComputedStyle(document.querySelector("[data-p=dialog]")).paddingLeft); return [p === "32px", { p }]; }]);
await run("look", cells);
