# items14m.py <phase>...: MEASURE-14 part M (RULINGS-13's final fourteenth-pass order, item M: one whole measure on one
# build of the tip ae083394b, src af64079e0's: master, v11.3.1, BM-1 and S1 to S7; no 11.4.0 tag). The one tree is
# .s13-tree, laid at the tip by m14m/tree14m.sh and built once by m14/build14m.sh into dist-s13 (the measure page,
# VITE_DOCK_HOLD=1: the diag build with the carrier's performance marks, as every earlier measure's one build), wdist-s13
# (the invitation-form page) and hdist-s13 (the harness pages), with the pages the cells name beside it (hadist13, gdist14,
# the 11.2.1 pages, the pinned page). Each item serves what it reads inside its own guarded run and stops it on exit. The
# queue is m14m/q14mm.py's (m14/q14m.py's sleep rule and GPU preload). Every Chromium run carries the GPU and ANGLE flags
# (m14/gpu.cjs, RU-381); the specs keep their own launchers. Phases, in the order of consequence: the builds, the
# fourteenth's cells (part H's readers on the one build), G-11 on the GPU lane, RULINGS-11's cells, the probes and their
# judges, G-14 on the clean tree, the units, the rest of item M's list, then every plant in both engines.
import os, re, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
REF = "ae083394b"; T = W + "/.s13-tree"; WD = T + "/wdist-s13"; V = W + "/.m13-1131"
V1122 = W + "/.m11-1122/wdist-v1122"
SP = os.path.join(H, "m14m", "q", os.environ.get("M14M_RUN", "run1"))
L = "../logs"; O = L + "/m14m"
os.makedirs(SP, exist_ok=True); os.makedirs(os.path.join(H, O), exist_ok=True)
def item(num, name, eng, mins, done, cmd):
    open(os.path.join(SP, f"{num:04d}-{name}.item"), "w").write(f"{eng} {mins} {done} {cmd}\n")
SRV = lambda c: f"bash m12/serve12.sh {T} dist-s13 5591 -- {c}"
PSRV = lambda c: f"bash m12/serve12.sh {T} dist-plant13 5592 -- {c}"
GSRV = lambda d, c: f"bash m12/serve12.sh {T} {d} 5597 -- {c}"
DEV = lambda c: f"bash m13m/dev13m.sh {T} 5594 -- {c}"
BASE = lambda c: f"bash m12/serve12.sh {W}/.v11.0.2 dist-base 5593 -- {c}"
HSRV = lambda c: f"bash m12/hserve12.sh {T} hdist-s13 5596 -- {c}"
SH = lambda c: "sh -c '" + c.replace("'", "'\\''") + "'"
PH = {}
def phase(f): PH[f.__name__.replace("_", "-")] = f; return f
EN = ("chromium", "webkit")
REV = ["p3-rev-fold-25-ptr", "p3-rev-fold-50-ptr", "p3-rev-fold-75-ptr", "p3-rev-fold-25-press", "p3-rev-fold-50-press", "p3-rev-fold-75-press",
       "p3-rev-unfold-25-out", "p3-rev-unfold-50-out", "p3-rev-unfold-75-out", "p3-rev-unfold-25-esc", "p3-rev-unfold-50-esc", "p3-rev-unfold-75-esc"]
SW = ["p3-swap-xf-fine", "p3-swap-xf-coarse", "p3-swap-xf-dark"]

# ---- the builds: the one build and the pages beside it (quick commands, each its own guarded --light run) --------------
@phase
def builds():
    item(10, "build-one", "light", 25, f"{O}/build-one.done", SH(f"bash m14/build14m.sh demo,wpage,hpages tip s13 && grep -q 'BUILT tip' {T}/dist-s13/plant14.txt && date > {O}/build-one.done"))
    item(11, "build-ha", "light", 10, f"{O}/build-ha.done", SH(f"bash m13m/habuild13m.sh && date > {O}/build-ha.done"))
    item(12, "build-gregg", "light", 10, f"{O}/build-gregg.done", SH(f"bash m14/gbuild14.sh {T} gdist14 && date > {O}/build-gregg.done"))
    item(13, "build-gregg-diag", "light", 10, f"{O}/build-gregg-diag.done", SH(f"python3 -I m14m/plant14m.py {T} d14-carrier apply && bash m14/gbuild14.sh {T} gdist14d; python3 -I m14m/plant14m.py {T} d14-carrier revert; CLEAN_REF={REF} python3 -I pm/clean.py {T} && grep -q BUILT {T}/gdist14d/plant14.txt && date > {O}/build-gregg-diag.done"))
    item(14, "build-1121-lpage", "light", 15, f"{O}/build-1121-lpage.done", SH(f"bash m14m/w1121m14m.sh build tip && date > {O}/build-1121-lpage.done"))
    item(15, "build-1121-pages", "light", 25, f"{O}/build-1121-pages.done", SH(f"bash m14m/w1121x14m.sh build tip && bash m14m/w1121x14m.sh build d14lp d14-lparm && date > {O}/build-1121-pages.done"))

# ---- the fourteenth's own cells: part H's readers and part S's cells, on the one build, both engines -------------------
def h14(E):
    wk = E == "webkit"
    c = [
        ("cells13", 20, f"{L}/m13-cells-m14m.{E}.json", SRV(f"node s13/cells13.mjs 5591 m14m --engine {E} --only vpane,clock,edge,relay,shadows,bscope,corners > {O}/cells13.{E}.txt 2>&1")),
        ("cells13-flat", 10, f"{L}/m13-cells-m14m-flat.{E}.json", SRV(f"node s13/cells13.mjs 5591 m14m-flat --engine {E} --only shadows --q '&flat=1' > {O}/cells13-flat.{E}.txt 2>&1")),
        ("cells13-waits", 20, f"{L}/m13-cells-m14m-waits.{E}.json", SRV(f"node s13/cells13.mjs 5591 m14m-waits --engine {E} --only waits > {O}/cells13-waits.{E}.txt 2>&1")),
        ("waits", 10, f"{O}/waits.{E}.json", SRV(f"node s13/waits.mjs 5591 {O}/waits.{E}.json --engine {E} > {O}/waits.{E}.txt 2>&1")),
        ("h1", 15, f"{L}/m9-h1.m14m.{E}.json", SRV(f"node m14/h1_14.mjs 5591 m14m --engine {E} > {O}/h1.{E}.txt 2>&1")),
        ("inv13", 30, f"{O}/inv13.{E}.json", SH(f"node m13/inv13.mjs {E} tip={WD} {O}/inv13.{E}.json --only g10f,start,capcorner,pillhost > {O}/inv13.{E}.txt 2>&1; node m13/inv13.mjs {E} tip={WD} {O}/inv13-plate2.{E}.json --only g10f --plate2 >> {O}/inv13.{E}.txt 2>&1")),
        ("g10t", 15, f"{O}/g10t.{E}.json", f"node m14/g10t14.mjs {E} {WD} {O}/g10t.{E}.json > {O}/g10t.{E}.txt 2>&1"),
        ("capwhy", 15, f"{O}/capwhy.{E}.json", f"node m14/capwhy14.mjs {E} {WD} {O}/capwhy.{E}.json > {O}/capwhy.{E}.txt 2>&1"),
        ("pillhost", 15, f"{O}/pillhost.tip.{E}.json", f"node m14/pillhost14.mjs {E} tip={WD} {O}/pillhost.tip.{E}.json > {O}/pillhost.tip.{E}.txt 2>&1"),
        ("reaim", 15, f"{O}/reaim.{E}.json", f"node m14/reaim14.mjs {E} {WD} {O}/reaim.{E}.json > {O}/reaim.{E}.txt 2>&1"),
        ("band13", 25, f"{O}/band.{E}.json", SH(f"node m13/band13.mjs {E} {WD} tip {O}/band.{E}.json > {O}/band.{E}.txt 2>&1; BAND_Q='&shadow=1' node m13/band13.mjs {E} {WD} tip-shadow {O}/band-shadow.{E}.json >> {O}/band.{E}.txt 2>&1")),
        ("runmark13", 15, f"{O}/runmark.{E}.json", f"node m13/runmark13.mjs {E} {WD} tip {O}/runmark.{E}.json > {O}/runmark.{E}.txt 2>&1"),
        ("hasym", 25, f"{O}/hasym.{E}.done", SRV(SH(f"for v in none scale press bloom; do node m14/hasym14.mjs 5591 m14m --engine {E} --variant $v > {O}/hasym-$v.{E}.txt 2>&1; done; date > {O}/hasym.{E}.done"))),
        ("edge", 25, f"{O}/edge.{E}.json", SRV(f"node m14/edge14.mjs 5591 {O}/edge.{E}.json --engine {E} --light 72 --dark 76 > {O}/edge.{E}.txt 2>&1")),
        ("fivey", 60 if not wk else 40, f"{O}/fivey.{E}.json", SRV(f"node m14m/fivey14m.mjs 5591 {O}/fivey.{E}.json --engine {E} --takes {1 if wk else 3} --steps build > {O}/fivey.{E}.txt 2>&1")),
        ("edgeclock", 20, f"{O}/edgeclock.{E}.json", SRV(f"node s14/edgeclock.mjs 5591 {O}/edgeclock.{E}.json --engine {E} > {O}/edgeclock.{E}.txt 2>&1")),
        ("tog", 30, f"{L}/m9-ink-m14m-tog.{E}.json", SRV(f"node m9/ink9.mjs 5591 m14m-tog --engine {E} --pages nav,chrome,rail --grounds {'field,flat' if wk else 'field,flat,grid,daraksha'} --label tog > {O}/tog.{E}.txt 2>&1")),
        ("themebtn", 10, f"{O}/themebtn.{E}.json", SRV(f"node m14/themebtn14.mjs 5591 {O}/themebtn.{E}.json --engine {E} > {O}/themebtn.{E}.txt 2>&1")),
        ("resize", 15, f"{O}/resize.tip.{E}.json", SRV(f"node m14/resize14.mjs 5591 tip {O}/resize.tip.{E}.json --engine {E} > {O}/resize.tip.{E}.txt 2>&1")),
        ("forced", 10, f"{O}/forced.{E}.json", SRV(f"node s13/forced.mjs 5591 {O}/forced.{E}.json --engine {E} > {O}/forced.{E}.txt 2>&1")),
        ("q29", 40, f"{O}/q29.{E}.done", SRV(SH(f"for w in 1440 390; do for op in hover press; do node s13/q29.mjs 5591 {O}/q29-$w-$op.{E} --engine {E} --only q29 --label proto --w $w --open $op > {O}/q29-$w-$op.{E}.txt 2>&1; done; done; date > {O}/q29.{E}.done"))),
        ("rails", 25, f"{L}/m14/rails-m14m.{E}.json", GSRV("gdist14", f"node m14/rails14.mjs 5597 m14m --only gregg --engine {E} > {O}/rails.{E}.txt 2>&1")),
        ("bheld-gregg", 20, f"{O}/bheld-gregg.{E}.json", GSRV("gdist14d", f"node m14/bheld14.mjs 5597 {O}/bheld-gregg.{E}.json --engine {E} --cell gregg > {O}/bheld-gregg.{E}.txt 2>&1")),
        ("ha13", 15, f"{O}/ha13.{E}.json", f"node m13/ha13.mjs {E} tip={T}/hadist13,v1122={W}/.m11-1122/hadist13 {O}/ha13.{E}.json > {O}/ha13.{E}.txt 2>&1"),
        ("tail13", 10, f"{L}/m13-tail-m14m.{E}.json", HSRV(f"node m13/tail13.mjs 5596 m14m --engine {E} > {O}/tail13.{E}.txt 2>&1")),
        ("press13", 40, f"{O}/press.{E}.json", SH(f"node m13/press13.mjs {E} tip={WD} {O}/press.{E}.json --takes 8 > {O}/press.{E}.txt 2>&1; node m13/press13.mjs {E} tip={WD} {O}/press-dpr2.{E}.json --takes 4 --only glide --dpr 2 >> {O}/press.{E}.txt 2>&1")),
        ("segpress", 20, f"{L}/m9-ink-m14m-segpress.{E}.json", SRV(f"node m9/ink9.mjs 5591 m14m-segpress --engine {E} --pages nav,dials --grounds field > {O}/segpress.{E}.txt 2>&1")),
    ]
    if wk: c.append(("rails-2311", 25, f"{L}/m14/rails-m14m.webkit-2311.json", GSRV("gdist14", f"node m14/rails14.mjs 5597 m14m --only gregg --engine webkit --wk 2311 > {O}/rails.webkit-2311.txt 2>&1")))
    if wk: c.append(("bheld-gregg-2311", 20, f"{O}/bheld-gregg.webkit-2311.json", GSRV("gdist14d", f"node m14/bheld14.mjs 5597 {O}/bheld-gregg.webkit-2311.json --engine webkit --wk 2311 --cell gregg > {O}/bheld-gregg.webkit-2311.txt 2>&1")))
    return c
@phase
def h14_chromium():
    for k, (n, m, d, c) in enumerate(h14("chromium")): item(100 + k, f"h14-chromium-{n}", "chromium", m, d, c)
@phase
def h14_webkit():
    for k, (n, m, d, c) in enumerate(h14("webkit")): item(200 + k, f"h14-webkit-{n}", "webkit", m, d, c)
@phase
def pin():
    # the pinned page (m14/wpage, :collapse="false" and expand() called) built at the tip into the reused wdist-plant13, read at once
    item(280, "pin-build", "light", 10, f"{O}/pin-build.done", SH(f"bash m14m/wbuild14m.sh pin-tip && grep -q 'BUILT pin-tip' {T}/wdist-plant13/plant14.txt && date > {O}/pin-build.done"))
    for k, E in enumerate(EN): item(281 + k, f"pin-{E}", E, 10, f"{O}/pin-tip.{E}.json", SH(f"bash m14m/wbuild14m.sh pin-tip && grep -q 'BUILT pin-tip' {T}/wdist-plant13/plant14.txt && node m14/pin14.mjs {E} {T}/wdist-plant13 tip {O}/pin-tip.{E}.json > {O}/pin-tip.{E}.txt 2>&1"))
    item(283, "pin-build-arm", "light", 10, f"{O}/pin-build-arm.done", SH(f"bash m14m/wbuild14m.sh pin-arm s14-arm && grep -q 'BUILT pin-arm' {T}/wdist-plant13/plant14.txt && date > {O}/pin-build-arm.done"))
    for k, E in enumerate(EN): item(284 + k, f"pin-arm-{E}", E, 10, f"{O}/pin-arm.{E}.json", SH(f"bash m14m/wbuild14m.sh pin-arm s14-arm && grep -q 'BUILT pin-arm' {T}/wdist-plant13/plant14.txt && node m14/pin14.mjs {E} {T}/wdist-plant13 s14-arm {O}/pin-arm.{E}.json > {O}/pin-arm.{E}.txt 2>&1"))
    # B's held layout and the loop-error reader on the bare row: the d14-carrier diag build (logs only) in the reused dist-plant13
    item(290, "bheld-build", "light", 10, f"{O}/bheld-build.done", SH(f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo d14-carrier plant13 && grep -q 'BUILT d14-carrier' {T}/dist-plant13/plant14.txt && date > {O}/bheld-build.done"))
    item(291, "bheld-chromium", "chromium", 20, f"{O}/bheld.chromium.json", PSRV(f"node m14/bheld14.mjs 5592 {O}/bheld.chromium.json > {O}/bheld.chromium.txt 2>&1"))
    item(292, "bheld-webkit", "webkit", 20, f"{O}/bheld.webkit.json", SH(f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo d14-carrier plant13 && grep -q 'BUILT d14-carrier' {T}/dist-plant13/plant14.txt && " + PSRV(f"node m14/bheld14.mjs 5592 {O}/bheld.webkit.json --engine webkit > {O}/bheld.webkit.txt 2>&1")))
    item(293, "bheld-2311", "webkit", 20, f"{O}/bheld.webkit-2311.json", SH(f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo d14-carrier plant13 && grep -q 'BUILT d14-carrier' {T}/dist-plant13/plant14.txt && " + PSRV(f"node m14/bheld14.mjs 5592 {O}/bheld.webkit-2311.json --engine webkit --wk 2311 > {O}/bheld.webkit-2311.txt 2>&1")))

# ---- G-11 on the GPU lane: twenty unfolds and twenty folds per cell at 4x, each trigger frame's duration beside its count
@phase
def gpu():
    n = 300
    for c in ("w-seat", "w-pill", "w-ctl", "w-flow"):
        item(n, f"gpu-g11-{c}", "gpu", 40, f"{L}/m14-cost.m14m-g11-{c}.chromium.json", SRV(f"node m14/cost14.mjs 5591 m14m-g11-{c} --cells {c} --reps 20 > {O}/g11-{c}.txt 2>&1")); n += 1
        item(n, f"gpu-g11-{c}-stacks", "light", 10, f"{O}/g11stacks-{c}-4x.txt", f"node m14/g11stacks14.mjs m14m-g11-{c} {T}/dist-s13 4x all > {O}/g11stacks-{c}-4x.txt 2>&1"); n += 1
    item(n, "gpu-docks18", "gpu", 15, f"{L}/m9-trace-m14m-docks18.json", DEV(f"node m9/trace9.mjs 5594 m14m-docks18 --mode docks --n 18 > {O}/trace-docks18.txt 2>&1")); n += 1
    item(n, "gpu-docks10", "gpu", 15, f"{L}/m9-trace-m14m-docks10.json", DEV(f"node m9/trace9.mjs 5594 m14m-docks10 --mode docks --n 10 > {O}/trace-docks10.txt 2>&1")); n += 1
    item(n, "trace-idle", "chromium", 20, f"{L}/m9-trace-m14m-idle.json", DEV(f"node m9/trace9.mjs 5594 m14m-idle --mode idle > {O}/trace-idle.txt 2>&1")); n += 1
    item(n, "idle9", "chromium", 15, f"{L}/s9-idle-m14m.json", DEV(f"node s9/idle9.mjs 5594 m14m > {O}/idle9.txt 2>&1")); n += 1
    item(n, "gpu-docks18-fixed2", "gpu", 15, f"{L}/m11-trace-m14m-docks18-fixed2.json", SRV(f"env DOCKS_FIXED=2 node m11/trace11.mjs 5591 m14m-docks18-fixed2 --mode docks --n 18 > {O}/trace-docks18f2.txt 2>&1")); n += 1

# ---- RULINGS-11's cells (m13m's list, re-pointed at this build; h1 by m14/h1_14.mjs, RU-408) -----------------------------
ENDS_H = "form=phone,capn=2,scheme=light,dpr=1|form=phone,capn=4,scheme=light,dpr=1|form=phone,capn=2,scheme=dark,dpr=2|form=long,scheme=light,dpr=1,width=1000|form=long,scheme=light,dpr=1,width=1024|form=site,scheme=light,dpr=1,width=390|form=site,scheme=light,dpr=1,width=430|form=site,scheme=light,dpr=1,width=440"
INKPAGES = ["nav,chrome,rail", "figure-tools,dials,canvas-tools", "transport,pager,corner-controls", "action-row,loose"]
def cells12(E):
    W2 = f"tip={WD},v1122={V1122}"
    ns = {"L": L, "T": T, "E": E, "W2": W2, "V1122": V1122, "ENDS_H": ENDS_H}
    src = open(os.path.join(H, "m13m", "_cells12list.txt")).read().split("=", 1)[1].strip().replace("m13m", "m14m").replace("node m9/h1.mjs 5591", "node m14/h1_14.mjs 5591")
    c = [x for x in eval(src, {}, ns) if x[0] not in ("ends12-v1122", "h1")]   # v11.2.2's own build is banked; h1 is the fourteenth's cell above
    # inv11 in WebKit hangs on v11.2.2's page (as MEASURE-13's 0617 did): the tip's page alone there, v11.2.2's twin banked
    if E == "webkit": c = [(n, st, d, cmd.replace(W2, f"tip={WD}")) if n == "inv11" else (n, st, d, cmd) for n, st, d, cmd in c]
    ink = [(f"ink-p{i+1}", "prev", f"{L}/m9-ink-m14m-p{i+1}.{E}.json", f"node m9/ink9.mjs 5591 m14m-p{i+1} --engine {E} --pages {g} --grounds " + ("field,flat,grid,daraksha" if E == "chromium" else "field,flat") + f" --base {L}/m8-ink-base.{E}.json") for i, g in enumerate(INKPAGES)]
    ink += [(f"marks{k}", "prev", f"{L}/m9-ink-m14m-marks{k}.{E}.json", f"node m9/ink9.mjs 5591 m14m-marks{k} --engine {E} --pages nav,action-row,canvas-tools,dials --grounds field,flat --base {L}/m8-ink-base.{E}.json") for k in (1, 2, 3)]
    out = []
    for n, s, d, cmd in c + ink:
        cmd = f"{cmd} >> {O}/cells12-{n}.{E}.txt 2>&1" if ">" not in cmd else cmd
        if s in ("prev", "plant", "base") and ";" in cmd:
            assert "'" not in cmd, n; cmd = f"sh -c '{cmd}'"
        out.append((n, d, {"prev": SRV, "plant": DEV, "base": BASE}.get(s, lambda x: x)(cmd)))
    return out
LONG = ("ends12", "inv11", "cellsw12", "press12", "inv12", "ends12-h")
@phase
def cells_chromium():
    for k, (n, d, cmd) in enumerate(cells12("chromium")): item(400 + k, f"c12-chromium-{n}", "chromium", 45 if n in LONG else 30, d, cmd)
    item(490, "c12-chromium-band11", "chromium", 20, f"{L}/m11-band-m14m.chromium.json", SRV(f"node m11/band11.mjs 5591 m14m > {O}/band11.chromium.txt 2>&1"))
    item(491, "c12-chromium-g6sweep", "chromium", 30, f"{O}/g6.chromium.done", SRV(f"sh -c 'bash m11m/g6sweep11m.sh 5591 m14m chromium > {O}/g6sweep.chromium.txt 2>&1 && date > {O}/g6.chromium.done'"))
@phase
def cells_webkit():
    for k, (n, d, cmd) in enumerate(cells12("webkit")): item(600 + k, f"c12-webkit-{n}", "webkit", 75 if n in ("ends12",) else (45 if n in LONG else 25), d, cmd)

# ---- the probes: every scenario's rows with the carrier's marks (m13/probe13.mjs), six to a run; the swap's turn by path --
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
def probe(s, E, out, tool="m13/probe13.mjs"):
    return f"node {tool} {W} dock-wi8 {s} --port 5591 --engine {E} --out {out} --no-strip 2>&1 | cut -c1-200"
def probes(E, base):
    sc = scenarios(); n = base
    for i in range(0, len(sc), 6):
        grp = sc[i:i + 6]; names = [os.path.basename(s)[:-5] for s in grp]
        done = f"../rows/m14m/{names[-1]}.wi8.{E}.*.rows.json*"
        cmd = "; ".join(probe(s, E, "../rows/m14m") for s in grp)
        item(n, f"probe-{E}-{names[0]}", E, 45, done, SRV(f"sh -c '{cmd}' >> {O}/probe-{E}.log 2>&1")); n += 1
    for k in range(1, 6):
        cmd = "; ".join(probe(f"scenarios-m12/{s}.json", E, f"../rows/m14m-turn/take{k}", "m14/probe14.mjs") for s in SW)
        item(n, f"turn5-{E}-{k}", E, 20, f"../rows/m14m-turn/take{k}/p3-swap-xf-dark.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {O}/probe-{E}.log 2>&1")); n += 1
    cmd = "; ".join(f"node probe.mjs {W} dock-wi8 scenarios-m3/p3-swap-return-30.json --port 5591 --engine {E} --out ../rows/m14m-r30/{k} --no-strip 2>&1 | tail -1 | cut -c1-120" for k in range(1, 21))
    item(n, f"r30-{E}", E, 45, f"../rows/m14m-r30/20/p3-swap-return-30.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {O}/r30-{E}.log 2>&1")); n += 1
    cmd = "; ".join(probe("scenarios-m12/p3-seat-long-coarse.json", E, f"../rows/m14m-leg/take{k}") for k in range(1, 6))
    item(n, f"leg5-{E}", E, 20, f"../rows/m14m-leg/take5/p3-seat-long-coarse.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {O}/probe-{E}.log 2>&1")); n += 1
    cmd = "; ".join(probe(f"scenarios-m10/{s}.json", E, f"../rows/m14m-route/take{k}") for k in (1, 2) for s in ("p10-seatset184-fine", "p10-seatset184-coarse"))
    item(n, f"route-{E}", E, 20, f"../rows/m14m-route/take2/p10-seatset184-coarse.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {O}/probe-{E}.log 2>&1")); n += 1
@phase
def probes_chromium(): probes("chromium", 1000)
@phase
def probes_webkit(): probes("webkit", 1500)
@phase
def judges():
    # the judges over the probes' rows (no browser): judge13, read12, ink10, G-3 by role (face14), the seat-set route (seatset14),
    # the swap's turn by path (turn14), B's continuity (cont14) on q29 and gregg's rows, the resize witness, the toggle's face
    item(1990, "analyse", "light", 40, f"{O}/analyse.done", SH(f"bash m14m/analyse14m.sh > {O}/analyse.out 2>&1; date > {O}/analyse.done"))

# ---- G-14 on a clean tree laid at the tip (RU-392), RU-428's plants, the units, then v11.3.1's re-taken snapshot ----------
SPECS = ["release-10-1-1", "release-10-1-2", "release-10-1-3", "release-10-1-4", "release-10-1-5", "release-11-0-1", "release-11-0-2", "ro-loop", "dark-semantic-contrast"]
WKCFG = {"release-10-1-1": "webkit-2287", "release-10-1-2": "webkit-2287", "release-11-0-2": "release-11-0-2", "ro-loop": "ro-loop"}
def g14runs(E):
    if E == "chromium":
        r = [(f"m14m-{s}", "playwright.config.ts", "chromium-headless-new,coarse-touch", f"{s}.spec.ts") for s in SPECS]
        r.append(("m14m-11-1-1", "release-11-1-1.config.ts", "chromium-phone,chromium-desktop", ""))
    else:
        r = [(f"m14m-{s}", f"{WKCFG.get(s, 'release-11-0-1')}.config.ts", "webkit,webkit-touch", f"{s}.spec.ts") for s in SPECS]
        r.append(("m14m-11-1-1", "release-11-1-1.config.ts", "webkit-phone,webkit-desktop", ""))
    return r
PWC = f"env PI_ANGLE=swiftshader PW_TREE={V} bash m14m/pw14m.sh"
@phase
def g14():
    item(1999, "clean-tip", "light", 10, f"{O}/clean-tip.done", SH(f"bash m14/cleantree14.sh {REF} > {O}/clean-tip.txt 2>&1 && CLEAN_REF={REF} python3 -I pm/clean.py {V} >> {O}/clean-tip.txt 2>&1; date > {O}/clean-tip.done"))
    for base, E in ((2000, "chromium"), (2100, "webkit")):
        for k, (lab, cfg, pr, site) in enumerate(g14runs(E)):
            item(base + k, f"g14-{E}-{lab}", E, 60, f"{L}/m10-pw/{lab}.tip.{E}.json", f"{PWC} {lab} tip {E} {cfg} {pr} {site} > {O}/g14-{lab}.{E}.out 2>&1")
    # RU-428's plants on the clean tree: the specs' own pages put back
    n = 2150
    for P, grep, cases in (("s14-2615", "O-159", (("chromium", "playwright.config.ts", "chromium-headless-new,coarse-touch"), ("webkit", "release-11-0-1.config.ts", "webkit,webkit-touch"))),
                           ("s14-o1", "o1 ", (("chromium", "release-11-0-1.config.ts", "chromium-headless-new,coarse-touch"), ("webkit", "release-11-0-1.config.ts", "webkit,webkit-touch"))),
                           ("s14-1405", "every dock seat's corner", (("chromium", "release-11-0-2.config.ts", "chromium-headless-new,coarse-touch"), ("webkit", "release-11-0-2.config.ts", "webkit,webkit-touch")))):
        spec = {"s14-2615": "release-10-1-5.spec.ts", "s14-o1": "release-11-0-1.spec.ts", "s14-1405": "release-11-0-2.spec.ts"}[P]
        for E, cfg, pr in cases:
            item(n, f"g14plant-{E}-{P}", E, 30, f"{L}/m10-pw/m14m-plant.{P}.{E}.json", f"env PW_GREP=\"{grep}\" {PWC} m14m-plant {P} {E} {cfg} {pr} {spec} > {O}/g14plant-{P}.{E}.out 2>&1"); n += 1
    # the pages laid in the tree's demo/ (the measure tree .s13-tree, RU-428's third plant): release-10-1-1 and the 11.1.1 config
    item(n, "g14plant-chromium-pages-10-1-1", "chromium", 30, f"{L}/m10-pw/m14p-pages-10-1-1.tip.chromium.json", f"env PI_ANGLE=swiftshader bash m14m/pw14m.sh m14p-pages-10-1-1 tip chromium playwright.config.ts chromium-headless-new,coarse-touch release-10-1-1.spec.ts > {O}/g14-pages-10-1-1.out 2>&1"); n += 1
    item(n, "g14plant-chromium-pages-11-1-1", "chromium", 60, f"{L}/m10-pw/m14p-pages-11-1-1.tip.chromium.json", f"env PI_ANGLE=swiftshader bash m14m/pw14m.sh m14p-pages-11-1-1 tip chromium release-11-1-1.config.ts chromium-phone,chromium-desktop > {O}/g14-pages-11-1-1.out 2>&1"); n += 1
    # the units, types and browser files on the clean tree at the tip
    # release-10-1-1's :51 failed on the clean tree in its first reading (a sheet read mid-slide: its right edge 375 px past
    # the viewport at 1440); read again on the clean tree, and on the measure tree below, to tell the tree from the timing
    item(2176, "g14-r51-chromium", "chromium", 20, f"{L}/m10-pw/m14p-r51.tip.chromium.json", f"env PW_GREP=\"G-1 · an open sheet\" {PWC} m14p-r51 tip chromium playwright.config.ts chromium-headless-new,coarse-touch release-10-1-1.spec.ts > {O}/g14-r51.chromium.out 2>&1")
    # the 11.1.1 config failed 32 timing tests on the clean tree at a start load of 11 (other seats' runs); read once more on it
    # before the tree is laid back, printed beside the first reading (the snapshot's comparison reads the first)
    item(2177, "g14-again-11-1-1", "chromium", 60, f"{L}/m10-pw/m14p-again-11-1-1.tip.chromium.json", f"{PWC} m14p-again-11-1-1 tip chromium release-11-1-1.config.ts chromium-phone,chromium-desktop > {O}/g14-again-11-1-1.chromium.out 2>&1")
    item(2170, "units-tip", "chromium", 45, f"{O}/units-tip.log", f"sh -c 'bash m14/units14.sh > {H}/{O}/units-tip.log 2>&1; echo rc=$? >> {H}/{O}/units-tip.log'")
    item(2171, "types-tip", "light", 20, f"{O}/types-tip.log", f"sh -c 'cd {V} && {{ node_modules/.bin/vue-tsc --noEmit -p tsconfig.src.json; echo src rc=$?; node_modules/.bin/vue-tsc --noEmit -p tsconfig.test.json; echo test rc=$?; }} > {H}/{O}/types-tip.log 2>&1'")
    item(2172, "browser-tip", "webkit", 60, f"{O}/browser-tip.log", f"sh -c 'cd {V} && PLAYWRIGHT_BROWSERS_PATH={W}/.cache/pw2287 node_modules/.bin/vitest run --config vitest.browser.config.ts --maxWorkers=2 > {H}/{O}/browser-tip.log 2>&1; echo rc=$? >> {H}/{O}/browser-tip.log'")
    item(2173, "units-plant-landing", "chromium", 15, f"{O}/units-plant-landing.log", SH(f"python3 -I m14m/plant14m.py {V} s14-landing apply > {O}/units-plant-landing.log 2>&1; (cd {V} && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/composables/motion/useSelectionIndicator.layout-measure.test.ts tests/composables/motion/useSelectionIndicator.first-placement.test.ts >> {H}/{O}/units-plant-landing.log 2>&1); echo rc=$? >> {O}/units-plant-landing.log; python3 -I m14m/plant14m.py {V} s14-landing revert >> {O}/units-plant-landing.log 2>&1; CLEAN_REF={REF} python3 -I pm/clean.py {V} >> {O}/units-plant-landing.log 2>&1"))
    item(2174, "units-plant-long", "chromium", 15, f"{O}/units-plant-long.log", SH(f"python3 -I m14m/plant14m.py {V} s14-long apply > {O}/units-plant-long.log 2>&1; (cd {V} && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/custom/dock/GlassDock.click-integrity.test.ts >> {H}/{O}/units-plant-long.log 2>&1); echo rc=$? >> {O}/units-plant-long.log; python3 -I m14m/plant14m.py {V} s14-long revert >> {O}/units-plant-long.log 2>&1; CLEAN_REF={REF} python3 -I pm/clean.py {V} >> {O}/units-plant-long.log 2>&1"))
    item(2175, "orphan-plant-forced", "chromium", 15, f"{O}/orphan-tip.log", SH(f"(cd {V} && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/gates/orphan-css-partial.test.ts > {H}/{O}/orphan-tip.log 2>&1); echo rc=$? >> {O}/orphan-tip.log"))
@phase
def g14_snap():
    item(2180, "clean-v1131", "webkit", 10, f"{O}/clean-v1131.done", SH(f"bash m14/cleantree14.sh v11.3.1 > {O}/clean-v1131.txt 2>&1; CLEAN_REF=v11.3.1 python3 -I pm/clean.py {V} >> {O}/clean-v1131.txt 2>&1; date > {O}/clean-v1131.done"))
    item(2190, "g14-snapshot-run", "raw", 0, f"{O}/g14m.done", f"grep -qx v11.3.1 {V}/.ref && env PI_ANGLE=swiftshader python3 m14m/g14snap14m.py run > {O}/g14snap-run.txt 2>&1 && date > {O}/g14m.done; : the WebKit order, --exclusive webkit")
    item(2191, "g14-compare", "webkit", 5, f"{O}/g14clause.txt", f"sh -c 'python3 m14m/g14snap14m.py compare > {O}/g14title.txt 2>&1; python3 m14m/g14clause14mm.py > {O}/g14clause.txt 2>&1'")

@phase
def b51():
    # :51 failed twice on the clean tree at the tip (and again alone at load 6), where MEASURE-13's bisect read the thirteenth
    # tip 50 of 50: the clean tree laid at the thirteenth tip and at each item of part S in turn, :51 read on each (Chromium),
    # then laid back at v11.3.1. Ordered after the snapshot (the WebKit order's marker), each run guarded in the item.
    G = os.path.expanduser("~/.claude/guard/guarded")
    for k, ref in enumerate(("da809e2d1", "8b19683b3", "1139f2e40", "6ef9c7410", "a89538635", "af64079e0")):
        item(2193 + k, f"b51-{ref}", "raw", 0, f"{L}/m10-pw/m14p-b51-{ref}.tip.chromium.json", f"bash m14/cleantree14.sh {ref} > {O}/b51-{ref}.txt 2>&1 && {G} --cpu-cores 0 --timeout 20 -- bash m10/at10.sh m14mm-b51-{ref} env PW_GREP='G-1 · an open sheet' PI_ANGLE=swiftshader PW_TREE={V} bash m14m/pw14m.sh m14p-b51-{ref} tip chromium playwright.config.ts chromium-headless-new,coarse-touch release-10-1-1.spec.ts >> {O}/b51-{ref}.txt 2>&1; : the WebKit order, --exclusive webkit")
    item(2199, "b51-back", "raw", 0, f"{O}/b51-back.done", f"bash m14/cleantree14.sh v11.3.1 > {O}/b51-back.txt 2>&1 && date > {O}/b51-back.done; : the WebKit order, --exclusive webkit")

# ---- the rest of item M's list ---------------------------------------------------------------------------------------
@phase
def misc():
    item(2300, "orch5-tip", "webkit", 60, f"{O}/orch5-tip.done", SRV(f"sh -c 'bash m10/ro/hold10.sh http://127.0.0.1:5591 m14m-tip 12 > {O}/orch5-tip.txt 2>&1 && date > {O}/orch5-tip.done'"))
    item(2301, "orch5-noguard-build", "light", 10, f"{O}/orch5-noguard.built", SH(f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo noguard plant13 && grep -q 'BUILT noguard' {T}/dist-plant13/plant14.txt && date > {O}/orch5-noguard.built"))
    item(2302, "orch5-noguard", "webkit", 60, f"{O}/orch5-noguard.done", f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo noguard plant13 && " + PSRV(f"sh -c 'bash m10/ro/hold10.sh http://127.0.0.1:5592 m14m-noguard 6 > {O}/orch5-noguard.txt 2>&1 && date > {O}/orch5-noguard.done'"))
    # ORCH line 5's unfold cell on the ro-loop page (m13m/orch5c13m.sh's form): the tip twelve reps, RU-38's guard out six
    item(2303, "orch5c-tip", "raw", 0, f"{L}/m14m/roattr-tip.json", "bash m14m/orch5c14m.sh tip 12; : the WebKit order, --exclusive webkit")
    item(2304, "orch5c-noguard", "raw", 0, f"{L}/m14m/roattr-noguard.json", "bash m14m/orch5c14m.sh noguard 6; : the WebKit order, --exclusive webkit")
    for k, E in enumerate(EN):
        item(2311 + k, f"w1121-{E}", E, 60, f"{O}/w1121.{E}.done", SH(f"bash m14m/w1121m14m.sh run {E} hold,long,menupress,expandpress,pressprobe,restcorner,rings,pick,cedit4,drag4,capgap,dblpress tip > {O}/w1121-run.{E}.txt 2>&1; date > {O}/w1121.{E}.done"))
        item(2313 + k, f"w1121x-{E}", E, 60, f"{O}/w1121x.{E}.done", SH(f"bash m14m/w1121x14m.sh run {E} > {O}/w1121x-run.{E}.txt 2>&1; date > {O}/w1121x.{E}.done"))
        item(2315 + k, f"long-{E}", E, 40, f"{L}/m14m/w1121/long.arm.{E}.json", SH(f"W12_TREE={T} TREES=tip,d14lp CTXS=light-1440-full,light-390-full,light-1440-reduce node m14/longpress14.mjs {E} {L}/m14m/w1121/long.arm.{E}.json > {L}/m14m/w1121/long.arm.{E}.log 2>&1"))
        item(2320 + k, f"h3m-{E}", E, 40, f"{O}/h3m-{E}.done", SH(f"bash m14m/h3m14m.sh {E} > {O}/h3m.{E}.txt 2>&1 && date > {O}/h3m-{E}.done"))
    item(2330, "mixcrash", "raw", 0, f"{O}/mixcrash.done", SH(f"bash m14m/mix14mm.sh > {O}/mixcrash.txt 2>&1 && date > {O}/mixcrash.done"))
    item(2340, "names", "light", 10, f"{O}/names.txt", SH(f"node m14/names14.mjs v11.1.0 v11.3.1 {REF} > {O}/names.txt 2>&1; node m14/names14.mjs {REF} --plant-readme data-dock-lines > {O}/names-plant.txt 2>&1"))
    item(2341, "codelines", "light", 10, f"{O}/codelines.txt", SH(f"for r in v11.1.0 v11.3.1 {REF}; do echo \"== $r\"; node s8/codelines.mjs $r; done > {O}/codelines.txt 2>&1"))
    item(2342, "g16-tip", "chromium", 30, f"{O}/g16-tip.json", SH(f"bash m14m/g16fix14m.sh {T} {REF} tip > {O}/g16-tip.out 2>&1"))
    item(2343, "readme", "light", 5, f"{O}/readme.txt", f"python3 m13/readme13.py {T} > {O}/readme.txt 2>&1")
    item(2344, "ids", "light", 5, f"{O}/ids.txt", SH(f"echo '== the tip'; git -C {W} grep -nE 'RU-[0-9]|RULINGS-|MEASURE-[0-9]|ORCH-LINES|VEHICLES|W-I\\.[0-9]' {REF} -- src; echo \"rc=$?\"; echo '== the plant (s14-ids applied to the tree)'; python3 -I m14m/plant14m.py {T} s14-ids apply; grep -rnE 'RU-[0-9]|RULINGS-|MEASURE-[0-9]|ORCH-LINES|VEHICLES|W-I\\.[0-9]' {T}/src; echo \"rc=$?\"; python3 -I m14m/plant14m.py {T} s14-ids revert; CLEAN_REF={REF} python3 -I pm/clean.py {T}") + f" > {O}/ids.txt 2>&1")
    item(2345, "census", "light", 15, f"{O}/census.txt", SH(f"bash m14/census14.sh > {O}/census.out 2>&1; cp {L}/m14/census.txt {O}/census.txt"))
    item(2346, "walker", "light", 5, f"{O}/walker.txt", SH(f"git -C {W} diff d344b45af {REF} -U0 -- src/components/dock | grep -nE 'arrivals|fadeIn' ; echo \"(empty above: arrivals, fadeIn and their call unchanged since d344b45af)\"") + f" > {O}/walker.txt 2>&1")
    # two units read the clean tree's leftovers there (its dist/ is v11.3.1's build, and v11.3.1's search.css is left in
    # src/): read again on the one tree, whose src/ equals the tip and whose dist/ g16-tip has just built from it
    item(2347, "units-one-tree", "chromium", 15, f"{O}/units-one-tree.log", SH(f"(cd {T} && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/gates/dev-warnings.test.ts tests/gates/orphan-css-partial.test.ts > {H}/{O}/units-one-tree.log 2>&1); echo rc=$? >> {O}/units-one-tree.log"))
    item(2350, "pack", "light", 25, f"{O}/pack.log", f"bash m14m/pack14m.sh > {O}/pack.out 2>&1")

# ---- the plants read by their own tools ------------------------------------------------------------------------------
W1121P = [("s13-race", "dblpress,hold,menupress,expandpress"), ("s13-guard", "expandpress,menupress,pressprobe,dblpress"),
          ("rex-8ae5c93d2", "hold,menupress,long,expandpress"), ("s13-cast", "restcorner")]
@phase
def plants_special():
    n = 2900
    for P, cells in W1121P:
        item(n, f"pw1121-build-{P}", "light", 10, f"{O}/w1121/built-{P}", SH(f"mkdir -p {O}/w1121 && bash m14m/w1121m14m.sh build m13p {P} && date > {O}/w1121/built-{P}")); n += 1
        for E in EN:
            item(n, f"pw1121-{E}-{P}", E, 60, f"{O}/w1121/plant-{P}.{E}.done", SH(f"mkdir -p {O}/w1121 && bash m14m/w1121m14m.sh build m13p {P} && bash m14m/w1121m14m.sh run {E} {cells} m13p > {O}/w1121-plant-{P}.{E}.txt 2>&1; for f in {O}/w1121/*.m13p.{E}.*; do mv \"$f\" \"$(echo $f | sed s/m13p/m13p-{P}/)\"; done; date > {O}/w1121/plant-{P}.{E}.done")); n += 1
    # the x pages' plants (rex-8ae5c93d2 on the critic page, rex-0f8134cdf and rex-dcb0fa0c6 on the rings page, rev-5dc0a0a45 on c4,
    # s14-long on the critic page under the reused label pat), built before the x runs read them
    item(16, "pwx-build", "light", 30, f"{O}/w1121/built-x", SH(f"mkdir -p {O}/w1121 && for p in rex-8ae5c93d2 rex-0f8134cdf rex-dcb0fa0c6 rev-5dc0a0a45; do bash m14m/w1121x14m.sh build $p $p || exit 1; done; bash m14m/w1121x14m.sh build pat s14-long && date > {O}/w1121/built-x"))
    for E in EN:
        item(n, f"pwx-long-{E}", E, 40, f"{L}/m14m/w1121/long.s14-long.{E}.json", SH(f"W12_TREE={T} TREES=tip,pat CTXS=light-1440-full,light-390-full,light-1440-reduce node m14/longpress14.mjs {E} {L}/m14m/w1121/long.s14-long.{E}.json > {L}/m14m/w1121/long.s14-long.{E}.log 2>&1")); n += 1
    item(n, "pg11-build", "light", 10, f"{O}/pg11.built", SH(f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo s13-callback plant13 && grep -q 'BUILT s13-callback' {T}/dist-plant13/plant14.txt && date > {O}/pg11.built")); n += 1
    item(n, "pg11-gpu", "gpu", 40, f"{L}/m14-cost.m14m-plant-s13-callback.chromium.json", f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo s13-callback plant13 > /dev/null 2>&1 && grep -q 'BUILT s13-callback' {T}/dist-plant13/plant14.txt && " + PSRV(f"node m14/cost14.mjs 5592 m14m-plant-s13-callback --cells w-seat --reps 20 > {O}/pg11.txt 2>&1")); n += 1
    item(n, "pg11-stacks", "light", 10, f"{O}/pg11stacks-4x.txt", f"node m14/g11stacks14.mjs m14m-plant-s13-callback {T}/dist-plant13 4x all > {O}/pg11stacks-4x.txt 2>&1"); n += 1
    for E in EN:
        cfg, pr = ("playwright.config.ts", "chromium-headless-new,coarse-touch") if E == "chromium" else ("release-11-0-1.config.ts", "webkit,webkit-touch")
        item(n, f"p683-{E}", E, 40, f"{L}/m10-pw/m14p-683.s13-region.{E}.json", f"env PW_GREP=e3 PI_ANGLE=swiftshader bash m14m/pw14m.sh m14p-683 s13-region {E} {cfg} {pr} release-10-1-5.spec.ts > {O}/p683.{E}.out 2>&1"); n += 1
        item(n, f"t683-{E}", E, 40, f"{L}/m10-pw/m14p-683.tip.{E}.json", f"env PW_GREP=e3 PI_ANGLE=swiftshader bash m14m/pw14m.sh m14p-683 tip {E} {cfg} {pr} release-10-1-5.spec.ts > {O}/t683.{E}.out 2>&1"); n += 1
    item(n, "pheld", "webkit", 30, f"{O}/heldpress-plant.log", SH(f"python3 -I m14m/plant14m.py {T} s13-heldpress apply > {O}/heldpress-plant.log 2>&1; (cd {T} && PLAYWRIGHT_BROWSERS_PATH={W}/.cache/pw2287 node_modules/.bin/vitest run --config vitest.browser.config.ts tests/components/dark-mode-toggle/held-press.browser.test.ts --maxWorkers=2 >> {H}/{O}/heldpress-plant.log 2>&1); python3 -I m14m/plant14m.py {T} s13-heldpress revert >> {O}/heldpress-plant.log 2>&1; CLEAN_REF={REF} python3 -I pm/clean.py {T} >> {O}/heldpress-plant.log 2>&1")); n += 1
    item(n, "pmix-static", "raw", 0, f"{L}/m14m/mix/cells.s14-static.webkit.txt", SH(f"{os.path.expanduser('~/.claude/guard/guarded')} --exclusive webkit --timeout 30 -- bash m14m/mix14m.sh s14-static > {O}/pmix-static.txt 2>&1")); n += 1
    # the G-3 cure's plant on the diag build (logs only) with the faces' roles, read by face14 against the tip's own rows
    item(n, "pface-build", "light", 10, f"{O}/pface.built", SH(f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo s14-face+d14-faces plant13 && grep -q 'BUILT s14-face+d14-faces' {T}/dist-plant13/plant14.txt && date > {O}/pface.built")); n += 1
    for E in EN:
        cmd = "; ".join(f"node m12/probe12.mjs {W} dock-wi8 scenarios-m12/{s}.json --port 5592 --engine {E} --out ../rows/m14m-pface.{E} --no-strip 2>&1 | cut -c1-140" for s in REV)
        item(n, f"pface-{E}", E, 40, f"../rows/m14m-pface.{E}/p3-rev-unfold-75-esc.wi8.{E}.*.rows.json*", f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo s14-face+d14-faces plant13 > /dev/null 2>&1 && grep -q 'BUILT s14-face+d14-faces' {T}/dist-plant13/plant14.txt && " + PSRV(f"sh -c '{cmd}' > {O}/pface.{E}.txt 2>&1")); n += 1
    item(n, "pface-judge", "light", 5, f"{O}/face14-plant.txt", SH(f"python3 -I m14/face14.py ../rows/m14m-pface.*/*.rows.json* > {O}/face14-plant.txt 2>&1"))

# ---- the plants: every earlier pass's, the thirteenth's, part H's and one per cure of part S, each on its own build in both engines
PLANTS = [x for x in re.findall(r'"([^"]+)"', re.search(r'PLANTS = \[(.*?)\]', open(os.path.join(H, "m12m", "items12m.py")).read(), re.S).group(1)) if x not in ("ru314-late", "s12-floatend")]
NEW = ["s13-mark", "s13-route", "s13-b", "s13-relay", "ru342-floor", "ru342-dock", "s13-edge", "edge-oldsel", "s13-segstrike", "s13-clock", "s13-cast",
       "s13-forced", "s13-waits", "ru337-lane4", "ru346-window", "ru346-ghosts", "ru324-capinherit", "ru324-circle", "ru324-literal", "ru324-cardpill",
       "ru324-nomin", "ru339-xlate1", "ru339-xlate2", "ru324-nomin2", "ru422-nostale",
       "s14-reread", "s14-face", "s14-capcorner", "s14-mark", "s14-lists", "s14-darkstep", "s14-toggle", "s14-format"]
CHROMIUM_ONLY = ("g12-scale", "g13-safe", "s7-nogate", "g11-rest", "ru201-inset", "ru195-hasempty", "hc6", "s12-rects")
VOID12 = ("ru190-segpress", "ru190-platedock", "ru198-tab0", "dwell-half", "ind-flush", "ha3pitch")
def pcmd(st, E):
    k = st[4:] if st.startswith("tip-") else st
    pre = "PROBE=m14/probe14.mjs " if k.startswith("ru339-") else ""
    # a WebKit leg joins the WebKit order (the marker), so while another seat holds the lock the Chromium legs run first
    return f"env {pre}PLANT_ENGINES={E} bash m14m/plantrun14mm.sh {st}" + ("; : the WebKit order, --exclusive webkit" if E == "webkit" else "")
@phase
def plants_new():
    n = 3000
    for E in EN:
        for p in NEW:
            item(n, f"plant-{E}-{p}", "raw", 0, f"{L}/m14m-plant-{p}{'.webkit' if E == 'webkit' else ''}.txt", pcmd(p, E)); n += 1
@phase
def plants_old():
    n = 3200
    for E in EN:
        order = list(VOID12) + [p for p in PLANTS if p not in VOID12]   # the twelve void items first (RU-421)
        for p in order:
            if E == "webkit" and p in CHROMIUM_ONLY: continue
            for st in (f"tip-{p}", p):
                item(n, f"plant-{E}-{st}", "raw", 0, f"{L}/m14m-plant-{st}{'.webkit' if E == 'webkit' else ''}.txt", pcmd(st, E)); n += 1

# ---- the owner's frames (RU-416 as amended): Chromium with the flags and the blur figure, WebKit labelled headless WebKit -------
SB = f"env NODE_OPTIONS='--require {H}/m14/gpu.cjs --require {H}/m14m/shotblur.cjs'"
@phase
def owner():
    OW = O + "/owner"
    item(99, "own-chromium-q29first", "chromium", 20, f"{OW}/q29first.chromium.json", SRV(f"node m14m/q29first14m.mjs 5591 {OW} --engine chromium > {O}/q29first.chromium.txt 2>&1"))
    item(380, "own-chromium-m14", "chromium", 45, f"{OW}/owner13.m13.chromium.json", SRV(f"node m14m/owner14mm.mjs 5591 {OW} --engine chromium --label m13 --only q29,q23,q23zpair,q24,q21 > {O}/owner14mm.chromium.txt 2>&1"))
    item(381, "own-build-a", "light", 10, f"{O}/own-a.built", SH(f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo s13-b plant13 && grep -q 'BUILT s13-b' {T}/dist-plant13/plant14.txt && date > {O}/own-a.built"))
    item(382, "own-chromium-a", "chromium", 30, f"{OW}/owner13.build.chromium.json", f"PLANTPY=m14m/plant14m.py bash m14/build14m.sh demo s13-b plant13 > /dev/null 2>&1 && grep -q 'BUILT s13-b' {T}/dist-plant13/plant14.txt && " + PSRV(f"node m14m/owner14mm.mjs 5592 {OW} --engine chromium --label build --only q29 > {O}/owner14mm-a.chromium.txt 2>&1"))
    for base, E in ((383, "chromium"), (390, "webkit")):
        n = base
        item(n, f"own-{E}-q19q20", E, 30, f"{OW}/owner12.build.{E}.json", SRV(f"{SB} node m12/owner12.mjs 5591 {OW} --engine {E} --label build --only q19,q20 > {O}/owner12.{E}.txt 2>&1")); n += 1
        item(n, f"own-{E}-q31", E, 30, f"{OW}/q31.{E}.json", f"{SB} node m11/q31strip11.mjs {E} build={WD},v1122={V1122} {OW} > {O}/q31.{E}.txt 2>&1"); n += 1
        item(n, f"own-{E}-w", E, 30, f"{OW}/w-{E}/owner12w.{E}.json", f"{SB} node m13/owner13w.mjs {E} {WD} {OW}/w-{E} > {O}/owner13w.{E}.txt 2>&1"); n += 1
        item(n, f"own-{E}-row184", E, 20, f"{O}/row184m.{E}.json", SRV(f"{SB} node m13m/row184m.mjs 5591 {O}/row184m {O}/row184m.{E}.json --engine {E} --cell fine > {O}/row184m.{E}.txt 2>&1")); n += 1
    item(397, "own-chromium-q23-again", "chromium", 30, f"{O}/q23-again.done", SRV(SH(f"node m14m/owner14mm.mjs 5591 {OW} --engine chromium --label m13 --only q23 > {O}/owner14mm-q23.chromium.txt 2>&1 && date > {O}/q23-again.done")))
    item(388, "own-chromium-q10", "chromium", 30, f"{L}/m8-plate-m14m-q10grid.chromium.json", SRV(f"{SB} node m8/plate8.mjs 5591 m14m-q10grid --pages nav,pill --grounds grid --schemes dark --rungs today --label build --shots {O}/q10-shots --shotpages nav,pill > {O}/q10.chromium.txt 2>&1"))
    item(389, "own-chromium-q10-today", "chromium", 30, f"{L}/m8-plate-m14m-q10today.chromium.json", BASE(f"{SB} node m8/plate8.mjs 5593 m14m-q10today --label today --rungs today --pages nav,pill --grounds grid --schemes dark --shots {O}/q10-shots --shotpages nav,pill > {O}/q10-today.chromium.txt 2>&1"))

@phase
def reduce6():
    # G-15's 6 % layer (the pressed current seat under Reduce Motion), printed (RU-382 as amended R13-1): Chromium, one take
    item(129, "fivey-reduce-chromium", "chromium", 30, f"{O}/fivey-reduce.chromium.json", SRV(f"node m14m/fivey14m.mjs 5591 {O}/fivey-reduce.chromium.json --takes 1 --reduce --steps build > {O}/fivey-reduce.chromium.txt 2>&1"))

@phase
def plants_again():
    # five Chromium legs the queue skipped as read: part H's plant runner wrote its own logs under the same names
    # (logs/m14m-plant-{tip-,}ru190-segpress, ru190-platedock, {tip-,}g1-linger, on the thirteenth's build). Read here on this
    # build under their own prefix (PLANT_X=m14mr), so part H's logs stay as they are.
    for k, st in enumerate(("tip-ru190-segpress", "ru190-segpress", "ru190-platedock", "tip-g1-linger", "g1-linger")):
        item(3190 + k, f"plant-chromium-again-{st}", "raw", 0, f"{L}/m14mr-plant-{st}.txt", f"env PLANT_X=m14mr PLANT_ENGINES=chromium bash m14m/plantrun14mm.sh {st}")

@phase
def end(): open(os.path.join(SP, "END"), "w").write("end\n")

if __name__ == "__main__":
    for p in sys.argv[1:]:
        PH[p](); print("queued", p)
    print(len([f for f in os.listdir(SP) if f.endswith(".item")]), "items in the spool")
