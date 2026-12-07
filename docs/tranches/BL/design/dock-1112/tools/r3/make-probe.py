# make-probe.py: writes tools/r3/probe.mjs from the round-2 critic's probe, extended for
# round 3 (three trees, the summary's corner, more editing hosts, frame dumps).
D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112"
s = open(f"{D}/tools/critic-r2/probe.mjs").read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a, s.count(a))
    s = s.replace(a, b)


rep("""// probe.mjs <chromium|webkit> <out.json> [cell,...] [light|dark]: the critic's round-2 cells,
// each read on stack3's page (trees/c1/cpage2-dist-stack3, RED) and cure2's
// (cpage2-dist-cure2, GREEN). Served through page.route; no server runs. One browser per
// run; a new context per cell and tree, each closed in a finally; the browser closed in a
// finally. REDUCE=1 sets reduced motion on each context.""",
"""// probe.mjs <chromium|webkit> <out.json> [cell,...] [light|dark]: the lane's round-3 cells
// (the round-2 critic's probe, extended), each read on stack3's page (trees/d1/
// page2-dist-stack, RED), round 2's cure (page2-dist-slim, cure2) and round 3's
// (page2-dist, cure3). TREES=a,b picks trees. Served through page.route; no server runs.
// One browser per run; a new context per cell and tree, each closed in a finally; the
// browser closed in a finally. REDUCE=1 sets reduced motion on each context. FRAMES=1 keeps
// every frame of the fold and the open.""")
rep("""const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1";
const DISTS = { stack3: join(TREE, "cpage2-dist-stack3"), cure2: join(TREE, "cpage2-dist-cure2") };""",
"""const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1";
const DISTS = { stack3: join(TREE, "page2-dist-stack"), cure2: join(TREE, "page2-dist-slim"), cure3: join(TREE, "page2-dist") };
const TREES = (process.env.TREES ?? "stack3,cure2,cure3").split(",");""")
rep("""    const root = paint(dock), pl = paint(plate), cp = paint(capP);""",
"""    const root = paint(dock), pl = paint(plate), cp = paint(capP), sm = paint(dock.querySelector(".dock-layer--summary"));""")
rep("""        trailVis: cp ? cp.vis : null,
    };""", """        trailVis: cp ? cp.vis : null,
        sum: sm ? sm.ss : null,
    };""")
rep("""        return { restOpen, restFolded, restReopened, fold: sum(fold), open: sum(openF), errors: await page.evaluate(() => window.__errors) };""",
"""        const r = { restOpen, restFolded, restReopened, fold: sum(fold), open: sum(openF), errors: await page.evaluate(() => window.__errors) };
        if (process.env.FRAMES) Object.assign(r, { foldFrames: fold, openFrames: openF });
        return r;""")
rep("""        for (const id of ["pto", "empty", "truthy", "field", "gap"]) {""",
"""        for (const id of ["pto", "empty", "inner", "truthy", "upper", "host", "island", "off", "field", "gap"]) {""")
rep("""        for (const tree of ["stack3", "cure2"]) {""", """        for (const tree of TREES) {""")
rep("""    console.log(`${name}\\n  stack3: ${brief("stack3")}\\n  cure2:  ${brief("cure2")}`);""",
"""    console.log(`${name}\\n` + TREES.map((t) => `  ${t}: ${brief(t)}`).join("\\n"));""")
open(f"{D}/tools/r3/probe.mjs", "w").write(s)
print("ok")
