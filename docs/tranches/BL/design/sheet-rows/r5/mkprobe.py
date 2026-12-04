# mkprobe.py: r5/probe.mjs, the round-4 critic's probe (critic4/probe.mjs) with two groups added:
#   lost  a mouse press on Clear during the open whose pointerup the page eats at the window
#         before the sheet's listener (stopImmediatePropagation), so only its click can end it;
#         reads every click's kind and pointerId
#   uoh2  the uoh cell on the right sheet in dark and under Reduce Motion
# (sel2, the select cell at 220 and 300 ms, was added to r5/probe.mjs after it was made)
import sys
src = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic4/probe.mjs"
dst = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/probe.mjs"
s = open(src).read()
s = s.replace("// probe.mjs <engine> <port> <out.json> <groups> <labels>: the round-4 critic's cells on\n// critic4/app",
 "// r5/probe.mjs <engine> <port> <out.json> <groups> <labels>: the round-4 critic's probe\n// (critic4/probe.mjs, made by r5/mkprobe.py) with round 5's groups lost and uoh2, on\n// critic4/app", 1)
old = '        else if (plan.group === "wheel") await wheel(page, plan, row);'
assert s.count(old) == 1
s = s.replace(old, old + '\n        else if (plan.group === "lost") await lost(page, plan, row);')
fn = '''
// A press whose release the page never sees: the page eats the pointerup at the window before
// the sheet's listener, so only the press's click can end a hold. Every click's kind and
// pointerId is read.
async function lost(page, plan, row) {
    await page.evaluate(() => {
        window.__clicks = [];
        addEventListener("click", (e) => window.__clicks.push({ kind: e.constructor.name, id: e.pointerId ?? null, type: e.pointerType ?? null, on: e.target?.dataset?.c ?? e.target?.tagName }), true);
    });
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => {
                window.__c.rec.mark("open");
                window.__c.open.value = true;
            });
            await sleep(plan.lead);
            const c = await center(page, '[data-c="clear"]');
            row.aim = c;
            await page.evaluate(() => {
                window.__eat = (e) => e.stopImmediatePropagation();
                addEventListener("pointerup", window.__eat, true);
                addEventListener("pointercancel", window.__eat, true);
            });
            await page.mouse.move(c.x, c.y);
            await page.mouse.down();
            await sleep(80);
            await page.mouse.up();
            await sleep(900);
            await page.evaluate(() => {
                removeEventListener("pointerup", window.__eat, true);
                removeEventListener("pointercancel", window.__eat, true);
                window.__c.rec.mark("eat-off");
            });
        },
        700,
    );
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.reads = [{ at: "clicks", clicks: await page.evaluate(() => window.__clicks) }];
    row.marks = rec.marks;
    row.frames = rec.frames;
}
'''
anchor = "\nasync function holdesc(page, plan, row) {"
assert s.count(anchor) == 1
s = s.replace(anchor, fn + anchor)
old2 = '        if (groups.has("sidehold"))'
assert s.count(old2) == 1
s = s.replace(old2, '''        if (groups.has("uoh2"))
            for (const p of [{ uoh: 1, s: "side", dark: 1 }, { uoh: 1, s: "side", rm: 1 }])
                await cell(label, { group: "uoh", kind: "uoh", ...p });
        if (groups.has("lost")) for (const lead of [150, 220]) await cell(label, { group: "lost", kind: "lost", lead });
''' + old2)
open(dst, "w").write(s)
print("wrote", dst)
