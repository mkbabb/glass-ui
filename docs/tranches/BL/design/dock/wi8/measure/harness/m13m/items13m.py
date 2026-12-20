# items13m.py <phase>...: MEASURE-13 part M (RULINGS-12's final thirteenth-pass order, item M: one whole measure on one
# build of the tip da809e2d1, src d344b45af: master, v11.3.1 and BM-1 in it; no 11.4.0 tag). The one tree is .s13-tree,
# laid at the tip by m13m/tree13m.sh, built by m13m/build13m.sh into dist-s13 (the measure page m13/dock-wi8.vue,
# VITE_DOCK_HOLD=1: the diag build, the carrier's performance marks on, as every earlier measure's one build), wdist-s13
# (the invitation-form page) and hdist-s13 (the harness pages). Each item serves what it reads inside its own guarded
# run (m12/serve12.sh: dist-s13 on 5591; m12/hserve12.sh: hdist-s13 on 5596; m13m/dev13m.sh: the tree's dev server on
# 5594; v11.0.2's page on 5593) and stops it on exit. The queue is m13m/q13m.py's. Phases, in the order of consequence:
# the thirteenth's own cells (part H's), G-11 on the GPU lane, RULINGS-11's cells, the probes, G-14, the units, the rest.
import os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
REF = "da809e2d1"; T = W + "/.s13-tree"; WD = T + "/wdist-s13"
V1122 = W + "/.m11-1122/wdist-v1122"; V1131 = W + "/.m13-1131"
SP = os.path.join(H, "m13m", "q", os.environ.get("M13M_RUN", "run1"))
L = "../logs"; G = "~/.claude/guard/guarded"
os.makedirs(SP, exist_ok=True)
def item(num, name, eng, mins, done, cmd):
    open(os.path.join(SP, f"{num:04d}-{name}.item"), "w").write(f"{eng} {mins} {done} {cmd}\n")
SRV = lambda c: f"bash m12/serve12.sh {T} dist-s13 5591 -- {c}"
DEV = lambda c: f"bash m13m/dev13m.sh {T} 5594 -- {c}"
BASE = lambda c: f"bash m12/serve12.sh {W}/.v11.0.2 dist-base 5593 -- {c}"
HSRV = lambda c: f"bash m12/hserve12.sh {T} hdist-s13 5596 -- {c}"
PH = {}
def phase(f): PH[f.__name__.replace("_", "-")] = f; return f
EN = ("chromium", "webkit")

# ---- the thirteenth's own cells: part H's tools on the one build (RULINGS-12's H.1 to H.3 cells, read again in M) ----
def h13(E):
    o = L + "/m13m"
    return [
        ("cells13", 20, f"{L}/m13-cells-m13m.{E}.json", SRV(f"node s13/cells13.mjs 5591 m13m --engine {E} --only vpane,clock,edge,relay,shadows,bscope,corners > {o}/cells13.{E}.txt 2>&1")),
        ("cells13-flat", 10, f"{L}/m13-cells-m13m-flat.{E}.json", SRV(f"node s13/cells13.mjs 5591 m13m-flat --engine {E} --only shadows --q '&flat=1' > {o}/cells13-flat.{E}.txt 2>&1")),
        ("cells13-waits", 20, f"{L}/m13-cells-m13m-waits.{E}.json", SRV(f"node s13/cells13.mjs 5591 m13m-waits --engine {E} --only waits > {o}/cells13-waits.{E}.txt 2>&1")),
        ("waits", 10, f"{o}/waits.{E}.json", SRV(f"node s13/waits.mjs 5591 {o}/waits.{E}.json --engine {E} > {o}/waits.{E}.txt 2>&1")),
        ("inv13", 30, f"{o}/inv13.{E}.json", f"node m13/inv13.mjs {E} tip={WD} {o}/inv13.{E}.json --only g10f,start,capcorner,pillhost > {o}/inv13.{E}.txt 2>&1; node m13/inv13.mjs {E} tip={WD} {o}/inv13-plate2.{E}.json --only g10f --plate2 >> {o}/inv13.{E}.txt 2>&1"),
        ("band13", 25, f"{o}/band.{E}.json", f"node m13/band13.mjs {E} {WD} tip {o}/band.{E}.json > {o}/band.{E}.txt 2>&1; BAND_Q='&shadow=1' node m13/band13.mjs {E} {WD} tip-shadow {o}/band-shadow.{E}.json >> {o}/band.{E}.txt 2>&1"),
        ("runmark13", 15, f"{o}/runmark.{E}.json", f"node m13/runmark13.mjs {E} {WD} tip {o}/runmark.{E}.json > {o}/runmark.{E}.txt 2>&1"),
        ("hasym13", 15, f"{L}/m13-hasym-m13m.{E}.json", SRV(f"node m13/hasym13.mjs 5591 m13m --engine {E} > {o}/hasym.{E}.txt 2>&1")),
        ("edge", 25, f"{o}/edge.{E}.json", SRV(f"node s13/edge.mjs 5591 {o}/edge.{E}.json --engine {E} > {o}/edge.{E}.txt 2>&1")),
        ("fivey13", 25, f"{o}/fivey.{E}.json", SRV(f"node m13/fivey13.mjs 5591 {o}/fivey.{E}.json --engine {E} --takes 3 > {o}/fivey.{E}.txt 2>&1")),
        ("forced", 10, f"{o}/forced.{E}.json", SRV(f"node s13/forced.mjs 5591 {o}/forced.{E}.json --engine {E} > {o}/forced.{E}.txt 2>&1")),
        ("q29b", 30, f"{o}/q29.{E}.done", SRV(f"sh -c 'for w in 1440 390; do for op in hover press; do node s13/q29.mjs 5591 {o}/q29-$w-$op.{E} --engine {E} --only q29 --label proto --w $w --open $op > {o}/q29-$w-$op.{E}.txt 2>&1; done; done; date > {o}/q29.{E}.done'")),
        ("ha13", 15, f"{o}/ha13.{E}.json", f"node m13/ha13.mjs {E} tip={T}/hadist13,v1122={W}/.m11-1122/hadist13 {o}/ha13.{E}.json > {o}/ha13.{E}.txt 2>&1"),
        ("tail13", 10, f"{L}/m13-tail-m13m.{E}.json", HSRV(f"node m13/tail13.mjs 5596 m13m --engine {E} > {o}/tail13.{E}.txt 2>&1")),
        ("press13", 40, f"{o}/press.{E}.json", f"node m13/press13.mjs {E} tip={WD} {o}/press.{E}.json --takes 8 > {o}/press.{E}.txt 2>&1; node m13/press13.mjs {E} tip={WD} {o}/press-dpr2.{E}.json --takes 4 --only glide --dpr 2 >> {o}/press.{E}.txt 2>&1"),
        ("segpress", 20, f"{L}/m9-ink-m13m-segpress.{E}.json", SRV(f"node m9/ink9.mjs 5591 m13m-segpress --engine {E} --pages nav,dials --grounds field > {o}/segpress.{E}.txt 2>&1")),
    ]
@phase
def h13_chromium():
    item(90, "habuild", "light", 10, f"{T}/hadist13/index.html", "bash m13m/habuild13m.sh")
    for k, (n, m, d, c) in enumerate(h13("chromium")): item(100 + k, f"h13-chromium-{n}", "chromium", m, d, c)
@phase
def h13_webkit():
    for k, (n, m, d, c) in enumerate(h13("webkit")): item(200 + k, f"h13-webkit-{n}", "webkit", m, d, c)

@phase
def gpu():
    o = L + "/m13m"
    item(300, "gpu-g11-wseat20", "gpu", 40, f"{L}/m10-cost.m13m-g11.chromium.json", SRV(f"node m10/cost10.mjs 5591 m13m-g11 --cells w-seat --reps 20 > {o}/g11-wseat20.txt 2>&1"))
    item(301, "gpu-g11-stacks", "light", 10, f"{o}/g11stacks-4x.txt", f"node m10/g11stacks10.mjs m13m-g11 {T}/dist-s13 4x all > {o}/g11stacks-4x.txt 2>&1")
    item(302, "gpu-cost4", "gpu", 40, f"{L}/m10-cost.m13m.chromium.json", SRV(f"node m10/cost10.mjs 5591 m13m --cells w-pill,w-flow,w-ctl,w-seat > {o}/cost4.txt 2>&1"))
    item(303, "gpu-hard7", "light", 10, f"{o}/hard7.txt", f"node m10/hard7sum10.mjs m13m > {o}/hard7.txt 2>&1; node m10/g11stacks10.mjs m13m {T}/dist-s13 1x > {o}/g11stacks-cost4-1x.txt 2>&1; node m10/g11stacks10.mjs m13m {T}/dist-s13 4x > {o}/g11stacks-cost4-4x.txt 2>&1")
    item(304, "gpu-docks18", "gpu", 15, f"{L}/m9-trace-m13m-docks18.json", DEV(f"node m9/trace9.mjs 5594 m13m-docks18 --mode docks --n 18 > {o}/trace-docks18.txt 2>&1"))
    item(305, "gpu-docks10", "gpu", 15, f"{L}/m9-trace-m13m-docks10.json", DEV(f"node m9/trace9.mjs 5594 m13m-docks10 --mode docks --n 10 > {o}/trace-docks10.txt 2>&1"))
    item(306, "trace-idle", "chromium", 20, f"{L}/m9-trace-m13m-idle.json", DEV(f"node m9/trace9.mjs 5594 m13m-idle --mode idle > {o}/trace-idle.txt 2>&1"))
    item(307, "idle9", "chromium", 15, f"{L}/s9-idle-m13m.json", DEV(f"node s9/idle9.mjs 5594 m13m > {o}/idle9.txt 2>&1"))
    item(308, "gpu-docks18-fixed2", "gpu", 15, f"{L}/m11-trace-m13m-docks18-fixed2.json", SRV(f"env DOCKS_FIXED=2 node m11/trace11.mjs 5591 m13m-docks18-fixed2 --mode docks --n 18 > {o}/trace-docks18f2.txt 2>&1"))

# ---- RULINGS-11's cells (m12m/items12m.py's list, re-pointed at the one build) ----------------------------------------
ENDS_H = "form=phone,capn=2,scheme=light,dpr=1|form=phone,capn=4,scheme=light,dpr=1|form=phone,capn=2,scheme=dark,dpr=2|form=long,scheme=light,dpr=1,width=1000|form=long,scheme=light,dpr=1,width=1024|form=site,scheme=light,dpr=1,width=390|form=site,scheme=light,dpr=1,width=430|form=site,scheme=light,dpr=1,width=440"
INKPAGES = ["nav,chrome,rail", "figure-tools,dials,canvas-tools", "transport,pager,corner-controls", "action-row,loose"]
def cells12(E):
    W2 = f"tip={WD},v1122={V1122}"
    ns = {"L": L, "T": T, "E": E, "W2": W2, "V1122": V1122, "ENDS_H": ENDS_H}
    c = eval(open(os.path.join(H, "m13m", "_cells12list.txt")).read().split("=", 1)[1].strip(), {}, ns)
    c = [x for x in c if x[0] != "ends12-v1122"]   # v11.2.2's own build is part H's and the twelfth's, unchanged: its banked rows serve
    ink = [(f"ink-p{i+1}", "prev", f"{L}/m9-ink-m13m-p{i+1}.{E}.json", f"node m9/ink9.mjs 5591 m13m-p{i+1} --engine {E} --pages {g} --grounds " + ("field,flat,grid,daraksha" if E == "chromium" else "field,flat") + f" --base {L}/m8-ink-base.{E}.json") for i, g in enumerate(INKPAGES)]
    ink += [(f"ink-cstep{s}", "prev", f"{L}/m9-ink-m13m-cstep{s}.{E}.json", f"node m9/ink9.mjs 5591 m13m-cstep{s} --engine {E} --pages nav,dials --grounds field --cstep {s}") for s in (7, 8)]
    ink += [(f"marks{k}", "prev", f"{L}/m9-ink-m13m-marks{k}.{E}.json", f"node m9/ink9.mjs 5591 m13m-marks{k} --engine {E} --pages nav,action-row,canvas-tools,dials --grounds field,flat --base {L}/m8-ink-base.{E}.json") for k in (1, 2, 3)]
    out = []
    for n, s, d, cmd in c + ink:
        cmd = f"{cmd} >> {L}/m13m/cells12-{n}.{E}.txt 2>&1" if ">" not in cmd else cmd
        if s in ("prev", "plant", "base") and ";" in cmd:   # a chain runs whole inside the server's run
            assert "'" not in cmd, n; cmd = f"sh -c '{cmd}'"
        out.append((n, d, {"prev": SRV, "plant": DEV, "base": BASE}.get(s, lambda x: x)(cmd)))
    return out
LONG = ("ends12", "inv11", "cellsw12", "press12", "inv12", "ends12-h")
@phase
def cells_chromium():
    for k, (n, d, cmd) in enumerate(cells12("chromium")): item(400 + k, f"c12-chromium-{n}", "chromium", 45 if n in LONG else 30, d, cmd)
    item(490, "c12-chromium-band11", "chromium", 20, f"{L}/m11-band-m13m.chromium.json", SRV(f"node m11/band11.mjs 5591 m13m > {L}/m13m/band11.chromium.txt 2>&1"))
    item(491, "c12-chromium-g6sweep", "chromium", 30, f"{L}/m13m/g6.chromium.done", SRV(f"sh -c 'bash m11m/g6sweep11m.sh 5591 m13m chromium > {L}/m13m/g6sweep.chromium.txt 2>&1 && date > {L}/m13m/g6.chromium.done'"))
@phase
def cells_webkit():
    for k, (n, d, cmd) in enumerate(cells12("webkit")): item(600 + k, f"c12-webkit-{n}", "webkit", 75 if n in ("ends12",) else (45 if n in LONG else 25), d, cmd)

# ---- the probes: every scenario, its rows with the carrier's marks (m13/probe13.mjs), batched six to a run ------------
def scenarios():
    pick = {}
    for l in open(os.path.join(H, "pm", "scenarios.txt")):
        l = l.strip()
        if l and "p3-scope" not in l and "p6-press-fine" not in l: pick[os.path.basename(l)] = l
    for s in ("p9-press-fine", "p9-tall-fine", "p9-tall-dark", "p9-tallrow-fine", "p9-persist-fine", "p9-tiers-fine"):
        pick[s + ".json"] = f"scenarios-m9/{s}.json"
    for f in sorted(os.listdir(os.path.join(H, "scenarios-m10"))):
        if f.endswith(".json"): pick[f] = f"scenarios-m10/{f}"
    pick["p11-seat-long-key.json"] = "scenarios-m11/p11-seat-long-key.json"
    for s in ("p3-region-fine", "p3-fold-wide-dark", "p3-fold-wide-coarse"):
        for d in ("scenarios-m10", "scenarios-m9", "scenarios-m6", "scenarios-m5", "scenarios-m3"):
            if os.path.exists(os.path.join(H, d, s + ".json")): pick.setdefault(s + ".json", f"{d}/{s}.json"); break
    for k in list(pick):
        if os.path.exists(os.path.join(H, "scenarios-m12", k)): pick[k] = f"scenarios-m12/{k}"
    return [pick[k] for k in sorted(pick)]
def probe(s, E, out):
    return f"node m13/probe13.mjs {W} dock-wi8 {s} --port 5591 --engine {E} --out {out} --no-strip 2>&1 | cut -c1-200"
def probes(E, base):
    sc = scenarios(); n = base
    for i in range(0, len(sc), 6):
        grp = sc[i:i + 6]; names = [os.path.basename(s)[:-5] for s in grp]
        done = f"../rows/m13m/{names[-1]}.wi8.{E}.*.rows.json*"
        cmd = "; ".join(probe(s, E, "../rows/m13m") for s in grp)
        item(n, f"probe-{E}-{names[0]}", E, 45, done, SRV(f"sh -c '{cmd}' >> {L}/m13m/probe-{E}.log 2>&1")); n += 1
    for k in range(1, 6):
        cmd = "; ".join(probe(f"scenarios-m12/{s}.json" if os.path.exists(os.path.join(H, "scenarios-m12", s + ".json")) else f"scenarios-m3/{s}.json", E, f"../rows/m13m-swap5/take{k}") for s in ("p3-swap-xf-fine", "p3-swap-xf-coarse", "p3-swap-xf-dark"))
        item(n, f"swap5-{E}-{k}", E, 20, f"../rows/m13m-swap5/take{k}/p3-swap-xf-dark.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {L}/m13m/probe-{E}.log 2>&1")); n += 1
    cmd = "; ".join(f"node probe.mjs {W} dock-wi8 scenarios-m3/p3-swap-return-30.json --port 5591 --engine {E} --out ../rows/m13m-r30/{k} --no-strip 2>&1 | tail -1 | cut -c1-120" for k in range(1, 21))
    item(n, f"r30-{E}", E, 45, f"../rows/m13m-r30/20/p3-swap-return-30.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {L}/m13m/r30-{E}.log 2>&1")); n += 1
    cmd = "; ".join(probe("scenarios-m12/p3-seat-long-coarse.json", E, f"../rows/m13m-leg/take{k}") for k in range(1, 6))
    item(n, f"leg5-{E}", E, 20, f"../rows/m13m-leg/take5/p3-seat-long-coarse.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {L}/m13m/probe-{E}.log 2>&1")); n += 1
    cmd = "; ".join(probe(f"scenarios-m10/{s}.json", E, f"../rows/m13m-route/take{k}") for k in (1, 2) for s in ("p10-seatset184-fine", "p10-seatset184-coarse"))
    item(n, f"route-{E}", E, 20, f"../rows/m13m-route/take2/p10-seatset184-coarse.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {L}/m13m/probe-{E}.log 2>&1")); n += 1
@phase
def probes_chromium(): probes("chromium", 1000)
@phase
def probes_webkit(): probes("webkit", 1500)

# ---- G-14: the published specs in four projects on the tree's dev server, then v11.3.1's re-taken snapshot ------------
SPECS = ["release-10-1-1", "release-10-1-2", "release-10-1-3", "release-10-1-4", "release-10-1-5", "release-11-0-1", "release-11-0-2", "ro-loop", "dark-semantic-contrast"]
WKCFG = {"release-10-1-1": "webkit-2287", "release-10-1-2": "webkit-2287", "release-11-0-2": "release-11-0-2", "ro-loop": "ro-loop"}
def g14runs(E):
    if E == "chromium":
        r = [(f"m13m-{s}", "playwright.config.ts", "chromium-headless-new,coarse-touch", f"{s}.spec.ts") for s in SPECS]
        r.append(("m13m-11-1-1", "release-11-1-1.config.ts", "chromium-phone,chromium-desktop", ""))
    else:
        r = [(f"m13m-{s}", f"{WKCFG.get(s, 'release-11-0-1')}.config.ts", "webkit,webkit-touch", f"{s}.spec.ts") for s in SPECS]
        r.append(("m13m-11-1-1", "release-11-1-1.config.ts", "webkit-phone,webkit-desktop", ""))
    return r
@phase
def g14():
    for base, E in ((2000, "chromium"), (2100, "webkit")):
        for k, (lab, cfg, pr, site) in enumerate(g14runs(E)):
            item(base + k, f"g14-{E}-{lab}", E, 60, f"{L}/m10-pw/{lab}.tip.{E}.json", f"PI_ANGLE=swiftshader bash m13m/pw13m.sh {lab} tip {E} {cfg} {pr} {site} > {L}/m13m/g14-{lab}.{E}.out 2>&1")
@phase
def g14_snap():
    # after the tip's runs: each tip failure's test run on v11.3.1 by title in the projects it failed in (raw: it guards each run)
    item(2190, "g14-snapshot-run", "raw", 0, f"{L}/m13m/g14m.done", f"env PI_ANGLE=swiftshader python3 m13m/g14snap13m.py run > {L}/m13m/g14snap-run.txt 2>&1 && date > {L}/m13m/g14m.done")
    item(2191, "g14-compare", "light", 5, f"{L}/m13m/g14clause.txt", f"python3 m13m/g14snap13m.py compare > {L}/m13m/g14title.txt 2>&1; python3 m13m/g14clause13m.py > {L}/m13m/g14clause.txt 2>&1")

# ---- units, types and the browser files, on the tip's tree and on v11.3.1's -------------------------------------------
@phase
def units():
    for k, (lab, tree) in enumerate((("tip", T), ("v1131", V1131))):
        item(2200 + k * 3, f"units-{lab}", "chromium", 40, f"{L}/m13m/units-{lab}.log", f"cd {tree} && node_modules/.bin/vitest run --maxWorkers=2 > {H}/{L}/m13m/units-{lab}.log 2>&1; echo rc=$? >> {H}/{L}/m13m/units-{lab}.log")
        item(2201 + k * 3, f"types-{lab}", "light", 20, f"{L}/m13m/types-{lab}.log", f"cd {tree} && {{ node_modules/.bin/vue-tsc --noEmit -p tsconfig.src.json; echo src rc=$?; node_modules/.bin/vue-tsc --noEmit -p tsconfig.test.json; echo test rc=$?; }} > {H}/{L}/m13m/types-{lab}.log 2>&1")
        item(2202 + k * 3, f"browser-{lab}", "webkit", 60, f"{L}/m13m/browser-{lab}.log", f"cd {tree} && PLAYWRIGHT_BROWSERS_PATH={W}/.cache/pw2287 node_modules/.bin/vitest run --config vitest.browser.config.ts --maxWorkers=2 > {H}/{L}/m13m/browser-{lab}.log 2>&1; echo rc=$? >> {H}/{L}/m13m/browser-{lab}.log")
    item(2210, "readme13", "light", 5, f"{L}/m13m/readme.txt", f"python3 m13/readme13.py {T} > {L}/m13m/readme.txt 2>&1")

# ---- the rest of item M's list: ORCH line 5, RU-240's press cells, part H.3's cells of the twelfth, the edge-mix reader
@phase
def misc():
    o = L + "/m13m"
    item(2300, "orch5-tip", "webkit", 60, f"{o}/orch5-tip.done", SRV(f"sh -c 'bash m10/ro/hold10.sh http://127.0.0.1:5591 m13m-tip 12 > {o}/orch5-tip.txt 2>&1 && date > {o}/orch5-tip.done'"))
    item(2301, "orch5-noguard-build", "light", 10, f"{T}/dist-plant13/index.html", "bash m13m/build13m.sh demo noguard plant13")
    item(2302, "orch5-noguard", "webkit", 60, f"{o}/orch5-noguard.done", f"bash m12/serve12.sh {T} dist-plant13 5592 -- sh -c 'bash m10/ro/hold10.sh http://127.0.0.1:5592 m13m-noguard 6 > {o}/orch5-noguard.txt 2>&1 && date > {o}/orch5-noguard.done'")
    item(2310, "w1121-build-tip", "light", 10, f"{T}/ref-tip/lpage-dist/index.html", "bash m13m/w1121m.sh build tip")
    for k, E in enumerate(EN):
        item(2311 + k, f"w1121-{E}", E, 60, f"{o}/w1121/dblpress.tip.{E}.json", f"bash m13m/w1121m.sh run {E} hold,long,menupress,expandpress,pressprobe,restcorner,rings,pick,cedit4,drag4,capgap,dblpress tip > {o}/w1121-run.{E}.txt 2>&1")
        item(2320 + k, f"h3m-{E}", E, 40, f"{o}/h3m-{E}.done", f"sh -c 'bash m13m/h3m13m.sh {E} > {o}/h3m.{E}.txt 2>&1 && date > {o}/h3m-{E}.done'")
    item(2330, "mixcrash", "raw", 0, f"{o}/mixcrash.done", f"sh -c 'bash m13m/mix13m.sh > {o}/mixcrash.txt 2>&1 && date > {o}/mixcrash.done'")

# ---- the plants: every earlier pass's (m12m's list, re-anchored where the source moved), part H's, and one per cure of
# part S; each read on its own build in each engine its gate claims (m13m/plantrun13m.sh). The twelfth's list keeps its
# tip side (`tip-<plant>`, the same cells on the one build in the same sitting, which m13/bites13.py counts against); the
# thirteenth's own plants are read against the main phases' reading of the same cells on the one build.
import re as _re
PLANTS = [x for x in _re.findall(r'"([^"]+)"', _re.search(r'PLANTS = \[(.*?)\]', open(os.path.join(H, "m12m", "items12m.py")).read(), _re.S).group(1)) if x != "ru314-late"]
NEW = ["s13-mark", "s13-route", "s13-b", "s13-relay", "ru342-floor", "ru342-dock", "s13-edge", "edge-oldsel", "s13-segstrike", "s13-clock", "s13-cast",
       "s13-forced", "s13-waits", "ru337-lane4", "ru346-window", "ru346-ghosts", "ru324-capinherit", "ru324-circle", "ru324-literal", "ru324-cardpill",
       "ru324-nomin", "ru339-xlate1", "ru339-xlate2"]
CHROMIUM_ONLY = ("g12-scale", "g13-safe", "s7-nogate", "g11-rest", "ru201-inset", "ru195-hasempty", "hc6", "s12-rects")
def pcmd(st, E):
    k = st[4:] if st.startswith("tip-") else st
    pre = "PROBE=m13/probe13.mjs " if k.startswith("ru339-") else ""
    return f"env {pre}PLANT_ENGINES={E} bash m13m/plantrun13m.sh {st}"
@phase
def plants_new():
    n = 3000
    for E in EN:
        for p in NEW:
            item(n, f"plant-{E}-{p}", "raw", 0, f"{L}/m13m-plant-{p}{'.webkit' if E == 'webkit' else ''}.txt", pcmd(p, E)); n += 1
@phase
def plants_old():
    n = 3200
    for E in EN:
        for p in PLANTS:
            if E == "webkit" and p in CHROMIUM_ONLY: continue
            for st in (f"tip-{p}", p):
                item(n, f"plant-{E}-{st}", "raw", 0, f"{L}/m13m-plant-{st}{'.webkit' if E == 'webkit' else ''}.txt", pcmd(st, E)); n += 1

# ---- the owner's frames (the strips of RULINGS-12's item M): Chromium first, then WebKit's (labelled headless WebKit) ----
@phase
def owner():
    O = L + "/m13m/owner"
    for base, E in ((500, "chromium"), (700, "webkit")):
        n = base
        if E == "chromium":
            item(n, "own-chromium-m13", E, 40, f"{O}/owner13.m13.chromium.json", SRV(f"node m13m/owner13m.mjs 5591 {O} --engine chromium --label m13 --only q29,q23,q23zpair,q24,q21 > {L}/m13m/owner13m.chromium.txt 2>&1")); n += 1
            item(n, "own-build-s13b", "light", 10, f"{L}/m13m/own-s13b.built", f"sh -c 'bash m13m/build13m.sh demo s13-b plant13 && date > {L}/m13m/own-s13b.built'"); n += 1
            item(n, "own-chromium-a", E, 30, f"{O}/owner13.build.chromium.json", f"bash m12/serve12.sh {T} dist-plant13 5592 -- node m13m/owner13m.mjs 5592 {O} --engine chromium --label build --only q29 > {L}/m13m/owner13m-a.chromium.txt 2>&1"); n += 1
        item(n, f"own-{E}-q19q20", E, 30, f"{O}/owner12.build.{E}.json", SRV(f"node m12/owner12.mjs 5591 {O} --engine {E} --label build --only q19,q20 > {L}/m13m/owner12.{E}.txt 2>&1")); n += 1
        item(n, f"own-{E}-q31", E, 30, f"{O}/q31.{E}.json", f"node m11/q31strip11.mjs {E} build={WD},v1122={V1122} {O} > {L}/m13m/q31.{E}.txt 2>&1"); n += 1
        item(n, f"own-{E}-w", E, 30, f"{O}/w-{E}/owner12w.{E}.json", f"node m13/owner13w.mjs {E} {WD} {O}/w-{E} > {L}/m13m/owner13w.{E}.txt 2>&1"); n += 1

# ---- the plants read by their own tools: RU-240's press cells on the 11.2.1 page, G-11's callback on the GPU lane, `:683`
# on its spec, BM-1's held press on its browser file
W1121P = [("s13-race", "dblpress,hold,menupress,expandpress"), ("s13-guard", "expandpress,menupress,pressprobe,dblpress"),
          ("rex-8ae5c93d2", "hold,menupress,long,expandpress"), ("rex-0f8134cdf", "rings"), ("rex-dcb0fa0c6", "pick"), ("rev-5dc0a0a45", "cedit4"),
          ("s13-cast", "restcorner")]
@phase
def plants_special():
    o = L + "/m13m"; n = 2900
    for P, cells in W1121P:
        item(n, f"pw1121-build-{P}", "light", 10, f"{o}/w1121/built-{P}", f"sh -c 'bash m13m/w1121m.sh build m13p {P} && date > {o}/w1121/built-{P}'"); n += 1
        for E in EN:
            item(n, f"pw1121-{E}-{P}", E, 60, f"{o}/w1121/plant-{P}.{E}.done", f"sh -c 'bash m13m/w1121m.sh run {E} {cells} m13p > {o}/w1121-plant-{P}.{E}.txt 2>&1; for f in {o}/w1121/*.m13p.{E}.*; do mv \"$f\" \"$(echo $f | sed s/m13p/m13p-{P}/)\"; done; date > {o}/w1121/plant-{P}.{E}.done'"); n += 1
    item(n, "pg11-build", "light", 10, f"{o}/pg11.built", f"sh -c 'bash m13m/build13m.sh demo s13-callback plant13 && date > {o}/pg11.built'"); n += 1
    item(n, "pg11-gpu", "gpu", 40, f"{L}/m10-cost.m13m-plant-s13-callback.chromium.json", f"bash m12/serve12.sh {T} dist-plant13 5592 -- node m10/cost10.mjs 5592 m13m-plant-s13-callback --cells w-seat --reps 20 > {o}/pg11.txt 2>&1"); n += 1
    item(n, "pg11-stacks", "light", 10, f"{o}/pg11stacks-4x.txt", f"node m10/g11stacks10.mjs m13m-plant-s13-callback {T}/dist-plant13 4x all > {o}/pg11stacks-4x.txt 2>&1"); n += 1
    for E in EN:
        cfg, pr = ("playwright.config.ts", "chromium-headless-new,coarse-touch") if E == "chromium" else ("release-11-0-1.config.ts", "webkit,webkit-touch")
        item(n, f"p683-{E}", E, 40, f"{L}/m10-pw/m13m-683.s13-region.{E}.json", f"PI_ANGLE=swiftshader PW_GREP=e3 bash m13m/pw13m.sh m13m-683 s13-region {E} {cfg} {pr} release-10-1-5.spec.ts > {o}/p683.{E}.out 2>&1"); n += 1
        item(n, f"t683-{E}", E, 40, f"{L}/m10-pw/m13m-683.tip.{E}.json", f"PI_ANGLE=swiftshader PW_GREP=e3 bash m13m/pw13m.sh m13m-683 tip {E} {cfg} {pr} release-10-1-5.spec.ts > {o}/t683.{E}.out 2>&1"); n += 1
    item(n, "pheld-chromium", "webkit", 30, f"{o}/heldpress-plant.log", f"sh -c 'python3 -I m13m/plant13m.py {T} s13-heldpress apply > {o}/heldpress-plant.log 2>&1; (cd {T} && PLAYWRIGHT_BROWSERS_PATH={W}/.cache/pw2287 node_modules/.bin/vitest run --config vitest.browser.config.ts tests/components/dark-mode-toggle/held-press.browser.test.ts --maxWorkers=2 >> {H}/{o}/heldpress-plant.log 2>&1); python3 -I m13m/plant13m.py {T} s13-heldpress revert >> {o}/heldpress-plant.log 2>&1; CLEAN_REF=da809e2d1 python3 -I pm/clean.py {T} >> {o}/heldpress-plant.log 2>&1'"); n += 1

@phase
def end(): open(os.path.join(SP, "END"), "w").write("end\n")

if __name__ == "__main__":
    for p in sys.argv[1:]:
        PH[p](); print("queued", p)
    print(len([f for f in os.listdir(SP) if f.endswith(".item")]), "items in the spool")
