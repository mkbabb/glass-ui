import { run, sleep, eng } from "./lib.mjs";
// A closed region. By default every reading is 11.4.0's, so those cells pass on the tag too.
// `keeps` cells give `:unmount-on-hide="false"`.
const S = (x, keep) => ({ s: `s=rest&${x}${keep ? "&k=1" : ""}` });
const who = (page) => page.evaluate(() => { let a = document.activeElement; return a.dataset.k ?? (a === document.body ? "BODY" : a.closest("[data-mode]") ? "chrome" : a.getAttribute("role") ?? (a.closest("[role=dialog]") ? "close" : a.tagName)); });
const stand = (page, k) => page.evaluate((k) => document.querySelector(`[data-k=${k}]`).focus(), k);
const press = async (page, keys) => { const o = []; for (const k of keys) { await page.keyboard.press(k); await sleep(80); o.push(await who(page)); } return o.join(" "); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const tab = eng === "webkit" ? "Alt+Tab" : "Tab", back = eng === "webkit" ? "Alt+Shift+Tab" : "Shift+Tab";
const regions = (page) => page.evaluate(() => Object.fromEntries(["collc", "accc", "forcec", "layer"].map((k) => { const at = document.querySelector(`[data-p=${k}]`); const e = k === "layer" ? at.querySelector("[role=region]") : at; return [k, [e.getAttribute("hidden"), e.getBoundingClientRect().height > 0, e.textContent.trim(), e.inert, e.getAttribute("aria-hidden")]]; })));
const forms = (keep) => ["coll", "acc", "layer"].map((part) => [`${keep ? "keeps" : "default"}: a form with a required field in a closed ${part}`, S(`r=form&part=${part}`, keep), async (page) => {
    const held = await page.evaluate(() => [...new FormData(document.querySelector("form")).keys()]); await stand(page, "send"); await page.keyboard.press("Enter"); await sleep(900);
    const d = { held, sent: await page.evaluate(() => __submits.map((x) => ({ ...x }))), focus: await page.evaluate(() => document.activeElement.getAttribute("aria-label") ?? document.activeElement.dataset.k), open: await page.evaluate(() => document.querySelector("[aria-expanded]").getAttribute("aria-expanded")) };
    const want = keep ? { held: ["name", "note", "email"], sent: [], focus: "Email", open: "true" } : part === "layer" ? { held: ["name", "note", "email"], sent: [], focus: "send", open: "false" } : { held: ["name"], sent: [{ name: "x" }], focus: "send", open: "false" };
    return [same(d, want), d]; }]);
const arrows = async (page) => { const d = {}; await stand(page, "t1"); d.down = await press(page, Array(4).fill("ArrowDown")); await stand(page, "t4"); d.up = await press(page, Array(4).fill("ArrowUp")); await stand(page, "t2"); d.end = await press(page, ["End"]); await stand(page, "t3"); d.home = await press(page, ["Home"]); return d; };
const OWN = { down: "t2 t3 t4 t1", up: "t3 t2 t1 t4", end: "t4", home: "t1" };
// An open item's controls are stops on 11.4.0. Items 1 and 2 are open here.
const TAG_OPEN = { down: "ra rb t2 n1", up: "t3 n1 t2 rb", end: "t4", home: "t1" };
const close = (o, part, keep, want, edge) => [`${keep ? "keeps" : "default"}: a ${part} last in a ${o} closes round the focus`, S(`r=close&o=${o}&part=${part}&open`, keep), async (page) => {
    if (o !== "page") { await page.click("[data-k=open]"); await sleep(1000); }
    await page.evaluate(() => { const t = document.querySelector("[data-slot=configurator-layer-trigger]"); if (t) t.dataset.k = "t"; });
    await stand(page, "done"); await page.keyboard.press("Enter"); const seen = []; for (let i = 0; i < 6; i++) { await sleep(i ? 200 : 40); seen.push(await who(page)); }
    const d = { seen: seen.join(" ") }; let ok = seen.at(-1) === want && (!keep || seen.every((x) => x === want));
    // The next Tab: glass's and reka's own loop answers it at an edge, in WebKit too.
    if (edge) { d.tab = await press(page, ["Tab"]); await stand(page, "t"); d.edge = await press(page, ["Tab"]); await stand(page, "t"); d.back = await press(page, [back]); ok &&= ["close", "one"].includes(d.tab) && d.edge === d.tab && d.back === "one"; }
    return [ok, d]; }];
const OVER = ["dialog", "sheet", "popover"], PARTS = ["coll", "acc", "layer"];
const DLG = "dialog"; // the overlay's own box; a Popover's scope drops the focus on 11.4.0
await run("rest", [
    ["default: what a closed region is, and when its content mounts", S("r=rest"), async (page) => {
        const a = await regions(page), n = await page.evaluate(() => __m.mounted); await page.click("[data-k=t1]"); await sleep(900); const open = await page.evaluate(() => __m.mounted); await page.click("[data-k=t1]"); await sleep(1000); const again = (await regions(page)).collc;
        const gone = ["", false, "", false, null], d = { a, n, open, again };
        return [same(a, { collc: gone, accc: gone, forcec: [null, true, "inner", false, null], layer: [null, false, "inner", true, "true"] }) && n === 2 && open === 3 && same(again, gone), d]; }],
    ["default: the Tab order past closed regions", S("r=rest"), async (page) => { await stand(page, "t1"); const f = await press(page, Array(5).fill(tab)), b = await press(page, Array(5).fill(back)); return [f === "t2 t3 in BUTTON after" && b === "BUTTON in t3 t2 t1", { f, b }]; }],
    ["keeps: what a closed region is, and the Tab order past it", S("r=rest", 1), async (page) => { const a = await regions(page); await stand(page, "t1"); const f = await press(page, Array(4).fill(tab)); const rest = ["until-found", false, "inner", false]; return [Object.values(a).every((x) => same(x.slice(0, 4), rest) && x[4] !== "true") && f === "t2 t3 BUTTON after", { a, f }]; }],
    ...forms(0), ...forms(1),
    ["default: Down, Up, Home and End over a RadioGroup and a nested Accordion, closed", S("r=arrow"), async (page) => { const d = await arrows(page); return [same(d, OWN), d]; }],
    ["default: the same with those items open", S("r=arrow&open"), async (page) => { const d = await arrows(page); return [same(d, TAG_OPEN), d]; }],
    ["keeps: Down, Up, Home and End over a RadioGroup and a nested Accordion, closed", S("r=arrow", 1), async (page) => { const d = await arrows(page); return [same(d, OWN), d]; }],
    ["keeps: the same with those items open", S("r=arrow&open", 1), async (page) => { const d = await arrows(page); await stand(page, "ra"); d.radio = await press(page, ["ArrowDown", "End"]); await stand(page, "n1"); d.nested = await press(page, ["ArrowDown"]); return [same(d, { ...OWN, radio: "rb rb", nested: "n1" }), d]; }],
    ["keeps on two items of an Accordion that doesn't", S("r=arrow&item", 1), async (page) => { const d = await arrows(page); return [same(d, OWN), d]; }],
    ["keeps in a Collapsible, inside an item of an Accordion that doesn't", S("r=mixed", 1), async (page) => { await stand(page, "t1"); const d = await press(page, ["ArrowDown", "ArrowDown", "End", "Home"]); return [d === "t2 t1 t2 t1", d]; }],
    ...OVER.flatMap((o) => PARTS.map((p) => close(o, p, 1, "t", true))),
    ...PARTS.map((p) => close("page", p, 1, "t")), close("dialog-free", "coll", 1, "t", true),
    close("dialog", "bare", 1, DLG),
    ...OVER.flatMap((o) => ["coll", "acc"].map((p) => close(o, p, 0, o === "popover" ? "BODY" : DLG))), ...OVER.map((o) => close(o, "layer", 0, "BODY")), ...PARTS.map((p) => close("page", p, 0, "BODY")),
    ["keeps: a person who steps into a region as it closes is put on its trigger", S("r=close&part=coll&open", 1), async (page) => { await page.evaluate(() => { __m.o = false; }); await sleep(60); await stand(page, "done"); const a = await who(page); await sleep(1200); const b = await who(page); return [a === "t" && b === "t", { a, b }]; }],
    ["keeps: focus the site moves itself stays where it put it", S("r=close&part=coll&open", 1), async (page) => { await stand(page, "done"); await page.evaluate(async () => { __m.o = false; await Promise.resolve(); await Promise.resolve(); document.querySelector("[data-k=outside]").focus(); }); await sleep(900); const b = await who(page); return [b === "outside", b]; }],
    // The other readers of what is in the page, each beside a closed region that holds one of its own.
    ...[0, 1].flatMap((k) => [
        [`${k ? "keeps" : "default"}: a menu's arrow keys, Home and End`, S("r=menu", k), async (page) => { await page.click("[data-k=open]"); await sleep(600); await page.keyboard.press("Home"); await sleep(80); const d = [await who(page), await press(page, ["ArrowDown", "ArrowUp", "End", "ArrowDown"]), await press(page, ["h"])]; return [same(d, ["i1", "i2 i1 i2 i2", "i2"]), d]; }],
        [`${k ? "keeps" : "default"}: a RadioGroup's arrow keys`, S("r=radio", k), async (page) => { await stand(page, "i1"); const d = await press(page, ["ArrowDown", "ArrowDown", "ArrowUp"]); const v = await page.evaluate(() => __m.p); return [d === "i2 i1 i2", { d, v }]; }],
        [`${k ? "keeps" : "default"}: a Select's arrow keys`, S("r=select", k), async (page) => { await stand(page, "open"); await page.keyboard.press("Enter"); await sleep(700); const d = await press(page, ["ArrowDown", "ArrowUp", "End"]); return [d === "i2 i1 i2", d]; }],
        [`${k ? "keeps" : "default"}: a Command's arrow keys`, S("r=command", k), async (page) => { const at = () => page.evaluate(() => document.querySelector("[data-highlighted]")?.dataset.k ?? null); await stand(page, "ci"); const d = [await at()]; for (const x of ["ArrowDown", "ArrowDown", "ArrowUp"]) { await page.keyboard.press(x); await sleep(80); d.push(await at()); } return [!d.includes("hid") && new Set(d).size > 1, d]; }],
        [`${k ? "keeps" : "default"}: the first focus of an expanded container and of a Dialog`, S("r=expand", k), async (page, { W }) => { const b = page.locator("[data-mode=expand]"); if (await b.count()) await b.click(); await sleep(900); const e = await who(page); await page.goto(`${W}/?s=rest&r=first${k ? "&k=1" : ""}`); await sleep(600); await page.click("[data-k=open]"); await sleep(1000); const d = await who(page); return [e === "chrome" && !["hid", "BODY", "open"].includes(d), { e, d }]; }],
        [`${k ? "keeps" : "default"}: marks in a region are drawn once it opens`, S("r=marks", k), async (page) => { await page.click("[data-k=t1]"); await sleep(2200); const d = await page.evaluate(() => { const hand = document.querySelector("[data-p=hand]"), lines = []; const w = document.createTreeWalker(hand, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode()); ) { const r = document.createRange(); r.selectNodeContents(n); for (const x of r.getClientRects()) if (x.width > 0) lines.push([Math.round(x.left), Math.round(x.width)]); } return { lines, marks: [...hand.querySelectorAll(".hm-ink")].map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.width)]; }), text: document.querySelector("[data-p=text]").dataset.ink }; }); return [d.lines.length > 1 && d.marks.length === d.lines.length && d.marks.every((x, i) => Math.abs(x[0] - d.lines[i][0]) <= 8 && Math.abs(x[1] - d.lines[i][1]) <= 12) && d.text === "rest", d]; }],
        [`${k ? "keeps" : "default"}: a table in a region fits its columns to the room it opens in`, S("r=table", k), async (page) => { await page.click("[data-k=t1]"); await sleep(1800); const d = await page.evaluate(() => { const t = document.querySelector("[data-p=table]"); return [t.getBoundingClientRect().width, t.scrollWidth, [...t.querySelectorAll("th")].map((e) => Math.round(e.getBoundingClientRect().width))]; }); return [d[0] === 330 && d[1] === 330 && d[2].length === 4 && d[2].every((w) => w > 40), d]; }],
    ]),
]);
