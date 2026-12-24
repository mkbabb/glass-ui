import { run, sleep } from "./lib.mjs";
// A field is marked invalid for as long as it is: every way a rule can change after a blocked submit.
const M = { s: "s=marks" }; const F = ["sw", "cb", "rg", "sel", "num", "ta", "input"]; const p = (x) => `[data-p=${x}]`;
const read = (page, ks = F) => page.evaluate((ks) => Object.fromEntries(ks.map((k) => { const e = document.querySelector(`[data-p=${k}]`); const f = e.closest(".number-field") ?? e.querySelector(".control-bit__face") ?? e; return [k, { said: e.getAttribute("aria-invalid") === "true", edge: getComputedStyle(f).borderColor }]; })), ks);
const send = async (page) => { await page.click(p("submit")); await sleep(500); };
const put = async (page, o) => { await page.evaluate((o) => void Object.assign(__m, o), o); await sleep(600); };
const all = (r, v) => Object.values(r).every((x) => x.said === v);
const sameEdge = (a, b, ks = ["sel", "ta", "input"]) => ks.every((k) => a[k].edge === b[k].edge);
const say = (r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v.said]));
const eased = (label, make, back) => [label, M, async (page) => {
    const rest = await read(page); await send(page); const failed = await read(page); await put(page, make); const now = await read(page); let d = { failed: say(failed), now: say(now), edges: sameEdge(now, rest) }; let ok = all(failed, true) && !sameEdge(failed, rest) && all(now, false);
    if (!back) { ok &&= d.edges; await send(page); const sent = await read(page); d = { ...d, submits: await page.evaluate(() => __submits.length), sent: say(sent) }; return [ok && d.submits === 1 && all(sent, false), d]; }
    await put(page, back); const again = await read(page); d.again = say(again); d.valid = await page.evaluate(() => document.querySelector("form").checkValidity()); return [ok && all(again, true) && !d.valid, d];
}];
await run("marks", [
    eased("`required` goes: every mark and edge goes with it, and the form sends", { need: false }),
    eased("`required` goes and comes back", { need: false }, { need: true }),
    eased("the fields are disabled, and enabled again", { off: true }, { off: false }),
    eased("a `<fieldset>` around them is disabled, and enabled again", { set: true }, { set: false }),
    ["a rule of the site's own, answered later (`setCustomValidity`)", M, async (page) => { await put(page, { need: false }); const rest = await read(page, ["ok"]); await page.evaluate(() => document.querySelector("[data-p=ok]").setCustomValidity("Taken")); await send(page); const failed = await read(page, ["ok"]); await page.evaluate(() => document.querySelector("[data-p=ok]").setCustomValidity("")); await sleep(600); const now = await read(page, ["ok"]); await send(page); const n = await page.evaluate(() => __submits.length); return [failed.ok.said && !now.ok.said && now.ok.edge === rest.ok.edge && n === 1, { failed: failed.ok, now: now.ok, rest: rest.ok, n }]; }],
    ["a Select opened and left without a choice stays marked, until its rule goes", M, async (page) => { await send(page); await page.click(p("sel")); await sleep(600); await page.keyboard.press("Escape"); await sleep(600); const left = await read(page, ["sel"]); await put(page, { need: false }); const now = await read(page, ["sel"]); return [left.sel.said && !now.sel.said, { left: left.sel, now: now.sel }]; }],
    ["an attribute the site writes on the element itself", M, async (page) => { await send(page); const a = await read(page, ["input"]); await page.evaluate(() => document.querySelector("[data-p=input]").removeAttribute("required")); await sleep(300); const b = await read(page, ["input"]); return [a.input.said && !b.input.said, { a: a.input, b: b.input }]; }],
    ["a reset clears every mark", M, async (page) => { await send(page); const a = await read(page); await page.click(p("reset")); await sleep(600); const b = await read(page); return [all(a, true) && all(b, false), { a: say(a), b: say(b) }]; }],
    ["`checkValidity()` alone marks nothing", M, async (page) => { const v = await page.evaluate(() => document.querySelector("form").checkValidity()); await sleep(300); const a = await read(page); return [!v && all(a, false), { v, a: say(a) }]; }],
]);
