import { run, sleep, eng } from "./lib.mjs";
// Tab inside an overlay whose first or last stop stands beside a closed region: once round, both ways.
const L = (o) => ({ s: `s=loops&o=${o}` });
const who = (page) => page.evaluate(() => { const a = document.activeElement; return a.dataset.k || a.textContent.trim() || a.getAttribute("aria-label") || a.tagName; });
const open = async (page, o) => { await page.click(o === "expand" ? "[data-mode=expand]" : "[data-p=open]"); await sleep(1000); return who(page); };
// WebKit's own Tab passes over buttons, so there each edge is stood on and the key pressed once.
const step = async (page, id, key) => { await page.evaluate((id) => { const root = document.querySelector("[role=dialog]"); (id === "Close" ? root.querySelector("[data-slot=dialog-close],[data-mode=collapse]") : document.querySelector(`[data-k=${id}]`)).focus(); }, id); await page.keyboard.press(key); await sleep(80); return who(page); };
const walk = async (page, key, n) => { const o = [await who(page)]; for (let i = 0; i < n; i++) { await page.keyboard.press(key); await sleep(50); o.push(await who(page)); } return o; };
const round = (o, stops) => { const at = stops.indexOf(o[0]); return at >= 0 && o.every((x, i) => x === stops[(at + i) % stops.length]); };
const loop = (o, stops) => [`${o}: Tab goes round the stops a person can reach, both ways, and takes in a region once it is open`, L(o), async (page) => {
    const first = stops[0]; const landed = await open(page, o); const d = { landed };
    const edges = async (last) => [await step(page, last, "Tab"), await step(page, first, "Shift+Tab")];
    d.edges = await edges("last"); let ok = d.edges[0] === first.replace("Close", d.edges[0]) && d.edges[1] === "last" && stops.includes(landed === d.edges[0] ? first : landed);
    const names = stops.map((s) => (s === "Close" ? d.edges[0] : s));
    if (eng === "chromium") { await step(page, "last", "Tab"); d.fwd = await walk(page, "Tab", 8); d.back = await walk(page, "Shift+Tab", 8); ok &&= round(d.fwd, names) && round(d.back, [...names].reverse()); }
    await page.evaluate(() => document.querySelector("[data-k=last]").click()); await sleep(900); d.opened = await edges("hid"); ok &&= d.opened[0] === names[0] && d.opened[1] === "hid";
    await page.evaluate(() => document.querySelector("[data-k=last]").click()); await sleep(900); d.closed = await edges("last"); ok &&= d.closed[0] === names[0] && d.closed[1] === "last";
    return [ok && !["BODY", "outside", "last", "hid"].includes(names[0]), d];
}];
await run("loops", [
    loop("dialog", ["Close", "one", "two", "last"]), loop("dialog-free", ["Close", "one", "two", "last"]),
    loop("sheet", ["Close", "one", "two", "last"]), loop("sheet-free", ["Close", "one", "two", "last"]),
    loop("popover", ["first", "one", "last"]), loop("popover-free", ["first", "one", "last"]),
    loop("expand", ["Close", "one", "last"]),
    ["a closed ConfiguratorLayer last in a Dialog: Tab goes round at both edges", L("layer"), async (page) => { await open(page, "layer"); await page.evaluate(() => { document.querySelector("[role=dialog] [aria-expanded]").dataset.k = "last"; }); const e = [await step(page, "last", "Tab"), await step(page, "Close", "Shift+Tab")]; return [e[0] === "Close" && e[1] === "last", e]; }],
    ["a focusable mark in a chart is the last stop of a Dialog", L("chart"), async (page) => { await open(page, "chart"); const e = [await step(page, "last", "Tab"), await step(page, "Close", "Shift+Tab")]; return [e[0] === "Close" && e[1] === "last", e]; }],
    ...["dialog", "sheet", "popover"].map((o) => [`${o}: a link still opens the closed region inside`, L(o), async (page) => { await open(page, o); const r = await page.evaluate(async () => { location.hash = "#needle"; await new Promise((d) => setTimeout(d, 1200)); const b = document.querySelector("#needle")?.getBoundingClientRect(); return { open: __m.o || __m.acc === "x", h: b?.height, inView: !!b && b.top >= -1 && b.bottom <= innerHeight + 1 }; }); return [r.open && r.h > 0 && r.inView, r]; }]),
]);
