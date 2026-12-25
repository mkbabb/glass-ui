# items15m.py <phase>...: MEASURE-15 part M (RULINGS-14's "The fifteenth pass's order", item M: one whole measure on one build
# of the tip 42c321015, src cd92c1b31's: v11.4.0, 11.4.1's rows by hand, S.1 to S.10). m14m/items14m.py's list on that build,
# with part H's fifteenth readers in place of the ones they succeed (row15 and cont15 for q29 and cont14, clock15, edge15, press15,
# reaim15, step15, face15, format15), the row's own cells (RU-434, RU-435, RU-469, RU-472, RU-473), the ten and ten of RU-442, the
# source seat's gates (mat15, fit15), G-14 against v11.4.0 on two clean trees (RU-480, RU-446), and one s15- plant per cure of
# part S. B's cells and plants are out with B; the plants RULINGS-14 retires are out (m15/plant15m.py RETIRED).
# The queue is m15m/q15mm.py's. Every Chromium run carries the GPU and ANGLE flags, the specs' too (m15/gpu15.cjs).
import os, re, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
REF = "42c321015"; T = W + "/.s13-tree"; WD = T + "/wdist-s13"; V = W + "/.m15-1140"; TC = W + "/.m15-m15"
V1122 = W + "/.m11-1122/wdist-v1122"
SP = os.path.join(H, "m15m", "q", os.environ.get("M14M_RUN", "run1"))
L = "../logs"; O = L + "/m15m"
os.makedirs(SP, exist_ok=True); os.makedirs(os.path.join(H, O), exist_ok=True)
def item(num, name, eng, mins, done, cmd):
    open(os.path.join(SP, f"{num:04d}-{name}.item"), "w").write(f"{eng} {mins} {done} {cmd}\n")
SRV = lambda c: f"bash m12/serve12.sh {T} dist-s13 5591 -- {c}"
PSRV = lambda c: f"bash m12/serve12.sh {T} dist-plant13 5592 -- {c}"
GSRV = lambda d, c: f"bash m12/serve12.sh {T} {d} 5597 -- {c}"
DSRV = lambda c: f"env DEV_WARM= bash m15m/dev15m.sh {TC} 5595 -- {c}"
RSRV = lambda d, c, t=None: f"bash m12/serve12.sh {t or T} {d} 5597 -- {c}"
DEV = lambda c: f"bash m15m/dev15m.sh {T} 5594 -- {c}"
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
    item(10, "build-one", "light", 25, f"{O}/build-one.done", SH(f"bash m15/build15.sh demo,wpage,hpages tip s13 && grep -q 'BUILT tip' {T}/dist-s13/plant14.txt && date > {O}/build-one.done"))
    item(11, "build-ha", "light", 10, f"{O}/build-ha.done", SH(f"bash m13m/habuild13m.sh && date > {O}/build-ha.done"))
    item(12, "build-gregg", "light", 10, f"{O}/build-gregg.done", SH(f"PLANTPY=m15m/plant15mm.py bash m15/rbuild15.sh {T} gpage gdist15b && bash m15/rbuild15.sh {T} rpage rdist15b && date > {O}/build-gregg.done"))
    item(14, "build-1121-lpage", "light", 15, f"{O}/build-1121-lpage.done", SH(f"bash m15m/w1121m15m.sh build tip && date > {O}/build-1121-lpage.done"))
    item(15, "build-1121-pages", "light", 25, f"{O}/build-1121-pages.done", SH(f"bash m15m/w1121x15m.sh build tip && bash m15m/w1121x15m.sh build d14lp d14-lparm && date > {O}/build-1121-pages.done"))

# ---- the fourteenth's own cells: part H's readers and part S's cells, on the one build, both engines -------------------
def h14(E):
    wk = E == "webkit"
    c = [
        ("cells13", 20, f"{L}/m13-cells-m15m.{E}.json", SRV(f"node s13/cells13.mjs 5591 m15m --engine {E} --only vpane,clock,edge,relay,shadows,bscope,corners > {O}/cells13.{E}.txt 2>&1")),
        ("cells13-flat", 10, f"{L}/m13-cells-m15m-flat.{E}.json", SRV(f"node s13/cells13.mjs 5591 m15m-flat --engine {E} --only shadows --q '&flat=1' > {O}/cells13-flat.{E}.txt 2>&1")),
        ("cells13-waits", 20, f"{L}/m13-cells-m15m-waits.{E}.json", SRV(f"node s13/cells13.mjs 5591 m15m-waits --engine {E} --only waits > {O}/cells13-waits.{E}.txt 2>&1")),
        ("waits", 10, f"{O}/waits.{E}.json", SRV(f"node s13/waits.mjs 5591 {O}/waits.{E}.json --engine {E} > {O}/waits.{E}.txt 2>&1")),
        ("h1", 15, f"{L}/m9-h1.m15m.{E}.json", SRV(f"node m14/h1_14.mjs 5591 m15m --engine {E} > {O}/h1.{E}.txt 2>&1")),
        ("inv13", 30, f"{O}/inv13.{E}.json", SH(f"node m13/inv13.mjs {E} tip={WD} {O}/inv13.{E}.json --only g10f,start,capcorner,pillhost > {O}/inv13.{E}.txt 2>&1; node m13/inv13.mjs {E} tip={WD} {O}/inv13-plate2.{E}.json --only g10f --plate2 >> {O}/inv13.{E}.txt 2>&1")),
        ("g10t", 15, f"{O}/g10t.{E}.json", f"node m14/g10t14.mjs {E} {WD} {O}/g10t.{E}.json > {O}/g10t.{E}.txt 2>&1"),
        ("capwhy", 15, f"{O}/capwhy.{E}.json", f"node m14/capwhy14.mjs {E} {WD} {O}/capwhy.{E}.json > {O}/capwhy.{E}.txt 2>&1"),
        ("pillhost", 15, f"{O}/pillhost.tip.{E}.json", f"node m14/pillhost14.mjs {E} tip={WD} {O}/pillhost.tip.{E}.json > {O}/pillhost.tip.{E}.txt 2>&1"),
        ("band13", 25, f"{O}/band.{E}.json", SH(f"node m13/band13.mjs {E} {WD} tip {O}/band.{E}.json > {O}/band.{E}.txt 2>&1; BAND_Q='&shadow=1' node m13/band13.mjs {E} {WD} tip-shadow {O}/band-shadow.{E}.json >> {O}/band.{E}.txt 2>&1")),
        ("runmark13", 15, f"{O}/runmark.{E}.json", f"node m13/runmark13.mjs {E} {WD} tip {O}/runmark.{E}.json > {O}/runmark.{E}.txt 2>&1"),
        ("hasym", 25, f"{O}/hasym.{E}.done", SRV(SH(f"for v in none scale press bloom; do node m14/hasym14.mjs 5591 m15m --engine {E} --variant $v > {O}/hasym-$v.{E}.txt 2>&1; done; date > {O}/hasym.{E}.done"))),
        ("edge", 25, f"{O}/edge.{E}.json", SRV(f"node m14/edge14.mjs 5591 {O}/edge.{E}.json --engine {E} --light 72 --dark 76 > {O}/edge.{E}.txt 2>&1")),
        ("fivey", 60 if not wk else 40, f"{O}/fivey.{E}.json", SRV(f"node m14m/fivey14m.mjs 5591 {O}/fivey.{E}.json --engine {E} --takes {1 if wk else 3} --steps build > {O}/fivey.{E}.txt 2>&1")),
        ("tog", 30, f"{L}/m9-ink-m15m-tog.{E}.json", SRV(f"node m9/ink9.mjs 5591 m15m-tog --engine {E} --pages nav,chrome,rail --grounds {'field,flat' if wk else 'field,flat,grid,daraksha'} --label tog > {O}/tog.{E}.txt 2>&1")),
        ("themebtn", 10, f"{O}/themebtn.{E}.json", SRV(f"node m14/themebtn14.mjs 5591 {O}/themebtn.{E}.json --engine {E} > {O}/themebtn.{E}.txt 2>&1")),
        ("resize", 15, f"{O}/resize.tip.{E}.json", SRV(f"node m14/resize14.mjs 5591 tip {O}/resize.tip.{E}.json --engine {E} > {O}/resize.tip.{E}.txt 2>&1")),
        ("forced", 10, f"{O}/forced.{E}.json", SRV(f"node s13/forced.mjs 5591 {O}/forced.{E}.json --engine {E} > {O}/forced.{E}.txt 2>&1")),
        ("rails", 25, f"{L}/m14/rails-m15m.{E}.json", GSRV("gdist15b", f"node m14/rails14.mjs 5597 m15m --only gregg --engine {E} > {O}/rails.{E}.txt 2>&1")),
        ("clock15", 20, f"{O}/clock15.{E}.json", SRV(f"node m15/clock15.mjs 5591 {O}/clock15.{E}.json --engine {E} > {O}/clock15.{E}.txt 2>&1")),
        ("reaim", 15, f"{O}/reaim.{E}.json", f"node m15/reaim15.mjs {E} {WD} {O}/reaim.{E}.json > {O}/reaim.{E}.txt 2>&1"),
        ("edge15", 30, f"{O}/edge15.{E}.json", SRV(f"node m15/edge15.mjs 5591 {O}/edge15.{E}.json --engine {E} > {O}/edge15.{E}.txt 2>&1")),
        ("edge15n", 20, f"{O}/edge15n.{E}.json", SRV(f"node m15/edge15.mjs 5591 {O}/edge15n.{E}.json --engine {E} --natural > {O}/edge15n.{E}.txt 2>&1")),
        ("edge15n-390", 20, f"{O}/edge15n-390.{E}.json", SRV(f"node m15m/edge15m.mjs 5591 {O}/edge15n-390.{E}.json --engine {E} --natural --w 390 > {O}/edge15n-390.{E}.txt 2>&1")),
        ("face15", 15, f"{L}/m15/face-m15m.{E}.json", SRV(f"node m15/face15.mjs 5591 m15m --engine {E} > {O}/face15.{E}.txt 2>&1")),
        ("step15", 15, f"{O}/step15.{E}.json", SRV(f"node m15/step15.mjs steps 5591 {O}/step15.{E}.json --engine {E} > {O}/step15.{E}.txt 2>&1")),
        ("press15", 30, f"{O}/press15.{E}.json", f"node m15/press15.mjs {E} tip {WD} {O}/press15.{E}.json --cells rm,glide > {O}/press15.{E}.txt 2>&1"),
        ("press15-v1122", 20, f"{O}/press15-v1122.{E}.json", f"node m15/press15.mjs {E} v1122 {V1122} {O}/press15-v1122.{E}.json --cells glide > {O}/press15-v1122.{E}.txt 2>&1"),
        ("press15-plant", 20, f"{O}/press15-plant.{E}.json", f"node m15/press15.mjs {E} tip {WD} {O}/press15-plant.{E}.json --cells rm --plant --takes 4 > {O}/press15-plant.{E}.txt 2>&1"),
        ("mat15", 15, f"{O}/mat15.{E}.done", DSRV(SH(f"BASE=http://127.0.0.1:5595 node s15/mat15.mjs {E} > {O}/mat15.{E}.txt 2>&1; date > {O}/mat15.{E}.done"))),
        ("mat15-plant", 15, f"{O}/mat15-plant.{E}.done", DSRV(SH(f"BASE=http://127.0.0.1:5595 node s15/mat15.mjs {E} --plant > {O}/mat15-plant.{E}.txt 2>&1; date > {O}/mat15-plant.{E}.done"))),
        ("fit15", 40, f"{O}/fit15.{E}.done", DSRV(SH(f"BASE=http://127.0.0.1:5595 FIT_PAGES=/navigation/tabs,/dock/dials,/display/buttons,/forms/select,/compositions/settings,/foundations/colors node s15/fit15.mjs {E} > {O}/fit15.{E}.txt 2>&1; date > {O}/fit15.{E}.done"))),
        ("ha13", 15, f"{O}/ha13.{E}.json", f"node m13/ha13.mjs {E} tip={T}/hadist13,v1122={W}/.m11-1122/hadist13 {O}/ha13.{E}.json > {O}/ha13.{E}.txt 2>&1"),
        ("tail13", 10, f"{L}/m13-tail-m15m.{E}.json", HSRV(f"node m13/tail13.mjs 5596 m15m --engine {E} > {O}/tail13.{E}.txt 2>&1")),
        ("press13", 40, f"{O}/press.{E}.json", SH(f"node m13/press13.mjs {E} tip={WD} {O}/press.{E}.json --takes 8 > {O}/press.{E}.txt 2>&1; node m13/press13.mjs {E} tip={WD} {O}/press-dpr2.{E}.json --takes 4 --only glide --dpr 2 >> {O}/press.{E}.txt 2>&1")),
        ("segpress", 20, f"{L}/m9-ink-m15m-segpress.{E}.json", SRV(f"node m9/ink9.mjs 5591 m15m-segpress --engine {E} --pages nav,dials --grounds field > {O}/segpress.{E}.txt 2>&1")),
    ]
    if wk: c.append(("rails-2311", 25, f"{L}/m14/rails-m15m.webkit-2311.json", GSRV("gdist15b", f"node m14/rails14.mjs 5597 m15m --only gregg --engine webkit --wk 2311 > {O}/rails.webkit-2311.txt 2>&1")))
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
    item(280, "pin-build", "light", 10, f"{O}/pin-build.done", SH(f"bash m15m/wbuild15m.sh pin-tip && grep -q 'BUILT pin-tip' {T}/wdist-plant13/plant14.txt && date > {O}/pin-build.done"))
    for k, E in enumerate(EN): item(281 + k, f"pin-{E}", E, 10, f"{O}/pin-tip.{E}.json", SH(f"bash m15m/wbuild15m.sh pin-tip && grep -q 'BUILT pin-tip' {T}/wdist-plant13/plant14.txt && node m14/pin14.mjs {E} {T}/wdist-plant13 tip {O}/pin-tip.{E}.json > {O}/pin-tip.{E}.txt 2>&1"))

# ---- the row (RU-434, RU-435, RU-469, RU-472, RU-473): m15/rpage's cells by row15, judged by cont15; the published twin is
# .m15-1140/rdist15 (v11.4.0, part H's build of the same page), the fourteenth's tip (B in) .s13-tree/rdist15t, the plant
def row(base, E, name, cells, flags="", d="rdist15b", tr=None, eng=None):
    tag = f"m15m-{name}"; done = f"../rows/m15/{tag}.{E}.json.gz"; x = f"{O}/{name}.{E}"
    item(base, f"row-{E}-{name}", E, 45, f"{O}/cont-{name}.{E}.txt", RSRV(d, SH(f"node m15/row15.mjs 5597 {tag} --engine {E} --cells {cells} {flags} > {x}.txt 2>&1 && python3 -I m15/cont15.py {done} > {O}/cont-{name}.{E}.part 2>&1; mv {O}/cont-{name}.{E}.part {O}/cont-{name}.{E}.txt"), tr))
@phase
def rows():
    for b, E in ((20, "chromium"), (150, "webkit")):
        row(b, E, "row", "bare,films,readme,shift,shifth"); row(b + 1, E, "rm", "bare,films,readme,arrive", "--reduced")
        row(b + 2, E, "arr", "arrive"); row(b + 3, E, "plate", "plate,plateo"); row(b + 4, E, "gag", "gaggle1,gagglek,gaggleo")
        row(b + 5, E, "gagrm", "gagglek", "--reduced --takes 1")
        row(b + 6, E, "flow", "flow"); row(b + 7, E, "t14", "bare", "--takes 1", "rdist15t"); row(b + 8, E, "t14rm", "bare", "--takes 1 --reduced", "rdist15t")
        row(b + 9, E, "gagw", "gagglew", "--takes 1")
        row(b + 10, E, "pub", "bare,films,readme,arrive", "--takes 1", "rdist15", V); row(b + 11, E, "pubrm", "bare,films", "--takes 1 --reduced", "rdist15", V)
        for k in range(1, 6):
            row(b + 10 + 2 * k, E, f"note{k}", "plate", "--takes 1"); row(b + 11 + 2 * k, E, f"notep{k}", "plate", "--takes 1", "rdist15", V)
    item(172, "row-wk2311-readme", "webkit", 20, "../rows/m15/m15m-readme2311.webkit-2311.json.gz", RSRV("rdist15b", f"node m15/row15.mjs 5597 m15m-readme2311 --engine webkit --wk 2311 --cells readme,bare > {O}/readme2311.txt 2>&1"))
    item(43, "row-pair", "light", 5, f"{O}/cont-pair.txt", SH(f"python3 -I m15/cont15.py --pair > {O}/cont-pair.txt 2>&1"))
    item(44, "format", "chromium", 15, f"{O}/format.txt", SRV(f"node m15/format15.mjs 5591 {O}/format > {O}/format.txt 2>&1"))
    item(45, "format-edge", "chromium", 15, f"{O}/format-edge.json", SRV(f"node m15/edge15.mjs 5591 {O}/format-edge.json --pages action-row --ground flat --natural > {O}/format-edge.txt 2>&1"))
    item(46, "edge-half", "chromium", 15, f"{O}/edge-half.json", SRV(f"node m15/edge15.mjs 5591 {O}/edge-half.json --half --dpr 2 > {O}/edge-half.txt 2>&1"))
    item(47, "clock-plant", "chromium", 15, f"{O}/clock-plant.json", SRV(f"node m15/clock15.mjs 5591 {O}/clock-plant.json --plant > {O}/clock-plant.txt 2>&1"))
    item(48, "xfd", "chromium", 60, f"{O}/xfd-judge.txt", SH(f"bash m15/xfd15.sh m15m-xfd 10 {T}:dist-s13 {W}/.m15-13:dist-s13 > {O}/xfd.txt 2>&1; for k in 1 2 3 4 5 6 7 8 9 10; do for x in a b; do echo \"$x $k $(node m15/judge15.mjs ../rows/m15/m15m-xfd-$x-$k/*.rows.json | grep \"leaves its path\" | cut -d\"|\" -f1-3 | tr \"\\n\" \" \")\"; done; done > {O}/xfd-judge.part; mv {O}/xfd-judge.part {O}/xfd-judge.txt"))

# ---- G-11 on the GPU lane: twenty unfolds and twenty folds per cell at 4x, each trigger frame's duration beside its count
@phase
def gpu():
    n = 300
    for c in ("w-seat", "w-pill", "w-ctl", "w-flow"):
        item(n, f"gpu-g11-{c}", "gpu", 40, f"{L}/m14-cost.m15m-g11-{c}.chromium.json", SRV(f"node m14/cost14.mjs 5591 m15m-g11-{c} --cells {c} --reps 20 > {O}/g11-{c}.txt 2>&1")); n += 1
        item(n, f"gpu-g11-{c}-stacks", "light", 10, f"{O}/g11stacks-{c}-4x.txt", f"node m14/g11stacks14.mjs m15m-g11-{c} {T}/dist-s13 4x all > {O}/g11stacks-{c}-4x.txt 2>&1"); n += 1
    item(n, "gpu-docks18", "gpu", 15, f"{L}/m9-trace-m15m-docks18.json", DEV(f"node m9/trace9.mjs 5594 m15m-docks18 --mode docks --n 18 > {O}/trace-docks18.txt 2>&1")); n += 1
    item(n, "gpu-docks10", "gpu", 15, f"{L}/m9-trace-m15m-docks10.json", DEV(f"node m9/trace9.mjs 5594 m15m-docks10 --mode docks --n 10 > {O}/trace-docks10.txt 2>&1")); n += 1
    item(n, "trace-idle", "chromium", 20, f"{L}/m9-trace-m15m-idle.json", DEV(f"node m9/trace9.mjs 5594 m15m-idle --mode idle > {O}/trace-idle.txt 2>&1")); n += 1
    item(n, "idle9", "chromium", 15, f"{L}/s9-idle-m15m.json", DEV(f"node s9/idle9.mjs 5594 m15m > {O}/idle9.txt 2>&1")); n += 1
    item(n, "gpu-docks18-fixed2", "gpu", 15, f"{L}/m11-trace-m15m-docks18-fixed2.json", SRV(f"env DOCKS_FIXED=2 node m11/trace11.mjs 5591 m15m-docks18-fixed2 --mode docks --n 18 > {O}/trace-docks18f2.txt 2>&1")); n += 1

# ---- RULINGS-11's cells (m13m's list, re-pointed at this build; h1 by m14/h1_14.mjs, RU-408) -----------------------------
ENDS_H = "form=phone,capn=2,scheme=light,dpr=1|form=phone,capn=4,scheme=light,dpr=1|form=phone,capn=2,scheme=dark,dpr=2|form=long,scheme=light,dpr=1,width=1000|form=long,scheme=light,dpr=1,width=1024|form=site,scheme=light,dpr=1,width=390|form=site,scheme=light,dpr=1,width=430|form=site,scheme=light,dpr=1,width=440"
INKPAGES = ["nav,chrome,rail", "figure-tools,dials,canvas-tools", "transport,pager,corner-controls", "action-row,loose"]
def cells12(E):
    W2 = f"tip={WD},v1122={V1122}"
    ns = {"L": L, "T": T, "E": E, "W2": W2, "V1122": V1122, "ENDS_H": ENDS_H}
    src = open(os.path.join(H, "m13m", "_cells12list.txt")).read().split("=", 1)[1].strip().replace("m13m", "m15m").replace("node m9/h1.mjs 5591", "node m14/h1_14.mjs 5591")
    c = [x for x in eval(src, {}, ns) if x[0] not in ("ends12-v1122", "h1")]   # v11.2.2's own build is banked; h1 is the fourteenth's cell above
    # inv11 in WebKit hangs on v11.2.2's page (as MEASURE-13's 0617 did): the tip's page alone there, v11.2.2's twin banked
    if E == "webkit": c = [(n, st, d, cmd.replace(W2, f"tip={WD}")) if n == "inv11" else (n, st, d, cmd) for n, st, d, cmd in c]
    ink = [(f"ink-p{i+1}", "prev", f"{L}/m9-ink-m15m-p{i+1}.{E}.json", f"node m9/ink9.mjs 5591 m15m-p{i+1} --engine {E} --pages {g} --grounds " + ("field,flat,grid,daraksha" if E == "chromium" else "field,flat") + f" --base {L}/m8-ink-base.{E}.json") for i, g in enumerate(INKPAGES)]
    ink += [(f"marks{k}", "prev", f"{L}/m9-ink-m15m-marks{k}.{E}.json", f"node m9/ink9.mjs 5591 m15m-marks{k} --engine {E} --pages nav,action-row,canvas-tools,dials --grounds field,flat --base {L}/m8-ink-base.{E}.json") for k in (1, 2, 3)]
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
    item(490, "c12-chromium-band11", "chromium", 20, f"{L}/m11-band-m15m.chromium.json", SRV(f"node m11/band11.mjs 5591 m15m > {O}/band11.chromium.txt 2>&1"))
    item(491, "c12-chromium-g6sweep", "chromium", 30, f"{O}/g6.chromium.done", SRV(f"sh -c 'bash m11m/g6sweep11m.sh 5591 m15m chromium > {O}/g6sweep.chromium.txt 2>&1 && date > {O}/g6.chromium.done'"))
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
        done = f"../rows/m15m/{names[-1]}.wi8.{E}.*.rows.json*"
        cmd = "; ".join(probe(s, E, "../rows/m15m") for s in grp)
        item(n, f"probe-{E}-{names[0]}", E, 45, done, SRV(f"sh -c '{cmd}' >> {O}/probe-{E}.log 2>&1")); n += 1
    for k in range(1, 6):
        cmd = "; ".join(probe(f"scenarios-m12/{s}.json", E, f"../rows/m15m-turn/take{k}", "m14/probe14.mjs") for s in SW)
        item(n, f"turn5-{E}-{k}", E, 20, f"../rows/m15m-turn/take{k}/p3-swap-xf-dark.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {O}/probe-{E}.log 2>&1")); n += 1
    cmd = "; ".join(f"node probe.mjs {W} dock-wi8 scenarios-m3/p3-swap-return-30.json --port 5591 --engine {E} --out ../rows/m15m-r30/{k} --no-strip 2>&1 | tail -1 | cut -c1-120" for k in range(1, 21))
    item(n, f"r30-{E}", E, 45, f"../rows/m15m-r30/20/p3-swap-return-30.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {O}/r30-{E}.log 2>&1")); n += 1
    cmd = "; ".join(probe("scenarios-m12/p3-seat-long-coarse.json", E, f"../rows/m15m-leg/take{k}") for k in range(1, 6))
    item(n, f"leg5-{E}", E, 20, f"../rows/m15m-leg/take5/p3-seat-long-coarse.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {O}/probe-{E}.log 2>&1")); n += 1
    cmd = "; ".join(probe(f"scenarios-m10/{s}.json", E, f"../rows/m15m-route/take{k}") for k in (1, 2) for s in ("p10-seatset184-fine", "p10-seatset184-coarse"))
    item(n, f"route-{E}", E, 20, f"../rows/m15m-route/take2/p10-seatset184-coarse.wi8.{E}.*.rows.json*", SRV(f"sh -c '{cmd}' >> {O}/probe-{E}.log 2>&1")); n += 1
@phase
def probes_chromium(): probes("chromium", 1000)
@phase
def probes_webkit(): probes("webkit", 1500)
@phase
def judges():
    # the judges over the probes' rows (no browser): judge13, read12, ink10, G-3 by role (face14), the seat-set route (seatset14),
    # the swap's turn by path (turn14), B's continuity (cont14) on q29 and gregg's rows, the resize witness, the toggle's face
    item(1990, "analyse", "light", 40, f"{O}/analyse.done", SH(f"bash m15m/analyse15m.sh > {O}/analyse.out 2>&1; date > {O}/analyse.done"))

# ---- G-14 on a clean tree laid at the tip (RU-392), RU-428's plants, the units, then v11.3.1's re-taken snapshot ----------
SPECS = ["release-10-1-1", "release-10-1-2", "release-10-1-3", "release-10-1-4", "release-10-1-5", "release-11-0-1", "release-11-0-2", "ro-loop", "dark-semantic-contrast"]
WKCFG = {"release-10-1-1": "webkit-2287", "release-10-1-2": "webkit-2287", "release-11-0-2": "release-11-0-2", "ro-loop": "ro-loop"}
def g14runs(E):
    if E == "chromium":
        r = [(f"m15m-{s}", "playwright.config.ts", "chromium-headless-new,coarse-touch", f"{s}.spec.ts") for s in SPECS]
        r.append(("m15m-11-1-1", "release-11-1-1.config.ts", "chromium-phone,chromium-desktop", ""))
    else:
        r = [(f"m15m-{s}", f"{WKCFG.get(s, 'release-11-0-1')}.config.ts", "webkit,webkit-touch", f"{s}.spec.ts") for s in SPECS]
        r.append(("m15m-11-1-1", "release-11-1-1.config.ts", "webkit-phone,webkit-desktop", ""))
    return r
PWC = f"env PW_TREE={TC} bash m15m/pw15m.sh"
UNITDOCS = lambda ref, tr: f"git -C {W} archive {ref} -- ':(glob)docs/**/*.md' ':(glob)docs/tranches/B[JK]/**/*.json' | tar -x -C {tr}"
@phase
def clean():
    NM = "/Users/mkbabb/Programming/.glass-release-1140/node_modules"
    item(17, "clean-tip", "raw", 0, f"{O}/clean-tip.done", SH(f"test -e {TC}/.ref || env NM15={NM} bash m15/lay15.sh {REF} m15 > {O}/clean-tip.txt 2>&1; " + UNITDOCS(REF, TC) + f" && (cd {TC} && ~/.claude/guard/guarded --light --timeout 15 -- npm run demo:dist:build) > {O}/demodist-tip.log 2>&1; grep -q . {TC}/dist/dock.js && test -d {TC}/dist-demo && CLEAN_REF={REF} python3 -I pm/clean.py {TC} >> {O}/clean-tip.txt && date > {O}/clean-tip.done"))
@phase
def g14():
    SP2 = SPECS + ["scroll-progress-rim"]
    for base, E in ((2000, "chromium"), (2100, "webkit")):
        runs = g14runs(E) + ([("m15m-scroll-progress-rim", "playwright.config.ts", "chromium-headless-new", "scroll-progress-rim.spec.ts")] if E == "chromium" else [])
        for k, (lab, cfg, pr, site) in enumerate(runs):
            item(base + k, f"g14-{E}-{lab}", E, 75, f"{L}/m10-pw/{lab}.tip.{E}.json", f"{PWC} {lab} tip {E} {cfg} {pr} {site} > {O}/g14-{lab}.{E}.out 2>&1")
    n = 2150
    for P, grep, cases in (("s14-2615", "O-159", (("chromium", "playwright.config.ts", "chromium-headless-new,coarse-touch"), ("webkit", "release-11-0-1.config.ts", "webkit,webkit-touch"))),
                           ("s14-o1", "o1 ", (("chromium", "release-11-0-1.config.ts", "chromium-headless-new,coarse-touch"), ("webkit", "release-11-0-1.config.ts", "webkit,webkit-touch"))),
                           ("s14-1405", "every dock seat's corner", (("chromium", "release-11-0-2.config.ts", "chromium-headless-new,coarse-touch"), ("webkit", "release-11-0-2.config.ts", "webkit,webkit-touch"))),
                           ("s15-rest", "wheel", (("chromium", "playwright.config.ts", "chromium-headless-new"), ("webkit", "webkit-2287.config.ts", "webkit"))),
                           ("s15-halt", "wheel", (("chromium", "playwright.config.ts", "chromium-headless-new"), ("webkit", "webkit-2287.config.ts", "webkit")))):
        spec = {"s14-2615": "release-10-1-5.spec.ts", "s14-o1": "release-11-0-1.spec.ts", "s14-1405": "release-11-0-2.spec.ts", "s15-rest": "release-10-1-2.spec.ts", "s15-halt": "release-10-1-2.spec.ts"}[P]
        for E, cfg, pr in cases:
            item(n, f"g14plant-{E}-{P}", E, 30, f"{L}/m10-pw/m15p-plant.{P}.{E}.json", f"env PW_GREP=\"{grep}\" {PWC} m15p-plant {P} {E} {cfg} {pr} {spec} > {O}/g14plant-{P}.{E}.out 2>&1"); n += 1
    U = lambda tr, k: f"sh -c 'cd {tr} && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default --reporter=json --outputFile={H}/{O}/units-{k}.json > {H}/{O}/units-{k}.log 2>&1; echo rc=$? >> {H}/{O}/units-{k}.log'"
    item(2170, "units-tip", "chromium", 45, f"{O}/units-tip.json", U(TC, "tip")); item(2169, "units-pub", "chromium", 45, f"{O}/units-pub.json", U(V, "pub"))
    item(2171, "types-tip", "light", 20, f"{O}/types-tip.log", f"sh -c 'cd {TC} && {{ node_modules/.bin/vue-tsc --noEmit -p tsconfig.src.json; echo src rc=$?; node_modules/.bin/vue-tsc --noEmit -p tsconfig.test.json; echo test rc=$?; }} > {H}/{O}/types-tip.log 2>&1'")
    item(2172, "browser-tip", "webkit", 60, f"{O}/browser-tip.log", f"sh -c 'cd {TC} && PLAYWRIGHT_BROWSERS_PATH={W}/.cache/pw2287 node_modules/.bin/vitest run --config vitest.browser.config.ts --maxWorkers=2 > {H}/{O}/browser-tip.log 2>&1; echo rc=$? >> {H}/{O}/browser-tip.log'")
@phase
def g14_snap():
    item(2190, "g14-snapshot-run", "raw", 0, f"{O}/g14m.done", f"grep -qx 380ec2b57 {V}/.ref && python3 m15m/g14snap15m.py run > {O}/g14snap-run.txt 2>&1 && date > {O}/g14m.done; : the WebKit order, --exclusive webkit")
    item(2191, "g14-compare", "webkit", 5, f"{O}/g14clause.txt", f"sh -c 'python3 m15m/g14snap15m.py compare > {O}/g14title.txt 2>&1; python3 m15m/g14clause15mm.py > {O}/g14clause.txt 2>&1'")

# ---- the rest of item M's list ---------------------------------------------------------------------------------------
@phase
def misc():
    item(2300, "orch5-tip", "webkit", 60, f"{O}/orch5-tip.done", SRV(f"sh -c 'bash m10/ro/hold10.sh http://127.0.0.1:5591 m15m-tip 12 > {O}/orch5-tip.txt 2>&1 && date > {O}/orch5-tip.done'"))
    item(2301, "orch5-noguard-build", "light", 10, f"{O}/orch5-noguard.built", SH(f"PLANTPY=m15m/plant15mm.py bash m15/build15.sh demo noguard plant13 && grep -q 'BUILT noguard' {T}/dist-plant13/plant14.txt && date > {O}/orch5-noguard.built"))
    item(2302, "orch5-noguard", "webkit", 60, f"{O}/orch5-noguard.done", f"PLANTPY=m15m/plant15mm.py bash m15/build15.sh demo noguard plant13 && " + PSRV(f"sh -c 'bash m10/ro/hold10.sh http://127.0.0.1:5592 m15m-noguard 6 > {O}/orch5-noguard.txt 2>&1 && date > {O}/orch5-noguard.done'"))
    # ORCH line 5's unfold cell on the ro-loop page (m13m/orch5c13m.sh's form): the tip twelve reps, RU-38's guard out six
    item(2303, "orch5c-tip", "raw", 0, f"{L}/m15m/roattr-tip.json", "bash m15m/orch5c15m.sh tip 12; : the WebKit order, --exclusive webkit")
    item(2304, "orch5c-noguard", "raw", 0, f"{L}/m15m/roattr-noguard.json", "bash m15m/orch5c15m.sh noguard 6; : the WebKit order, --exclusive webkit")
    for k, E in enumerate(EN):
        item(2311 + k, f"w1121-{E}", E, 60, f"{O}/w1121.{E}.done", SH(f"bash m15m/w1121m15m.sh run {E} hold,long,menupress,expandpress,pressprobe,restcorner,rings,pick,cedit4,drag4,capgap,dblpress tip > {O}/w1121-run.{E}.txt 2>&1; date > {O}/w1121.{E}.done"))
        item(2313 + k, f"w1121x-{E}", E, 60, f"{O}/w1121x.{E}.done", SH(f"bash m15m/w1121x15m.sh run {E} > {O}/w1121x-run.{E}.txt 2>&1; date > {O}/w1121x.{E}.done"))
        item(2315 + k, f"long-{E}", E, 40, f"{L}/m15m/w1121/long.arm.{E}.json", SH(f"W12_TREE={T} TREES=tip,d14lp CTXS=light-1440-full,light-390-full,light-1440-reduce node m14/longpress14.mjs {E} {L}/m15m/w1121/long.arm.{E}.json > {L}/m15m/w1121/long.arm.{E}.log 2>&1"))
        item(2320 + k, f"h3m-{E}", E, 40, f"{O}/h3m-{E}.done", SH(f"bash m15m/h3m15m.sh {E} > {O}/h3m.{E}.txt 2>&1 && date > {O}/h3m-{E}.done"))
    item(2330, "mixcrash", "raw", 0, f"{O}/mixcrash.done", SH(f"bash m15m/mix15mm.sh > {O}/mixcrash.txt 2>&1 && date > {O}/mixcrash.done"))
    item(2340, "names", "light", 10, f"{O}/names.txt", SH(f"node m14/names14.mjs v11.1.0 v11.3.1 v11.4.0 {REF} > {O}/names.txt 2>&1; node m14/names14.mjs {REF} --plant-readme data-dock-lines > {O}/names-plant.txt 2>&1"))
    item(2341, "codelines", "light", 10, f"{O}/codelines.txt", SH(f"for r in v11.1.0 v11.3.1 v11.4.0 {REF}; do echo \"== $r\"; node s8/codelines.mjs $r; done > {O}/codelines.txt 2>&1"))
    item(2342, "g16-tip", "chromium", 30, f"{O}/g16-tip.json", SH(f"bash m15m/g16fix15m.sh {T} {REF} tip > {O}/g16-tip.out 2>&1"))
    item(2348, "g16-v1140", "chromium", 30, f"{O}/g16-v1140.json", SH(f"bash m15m/g16fix15m.sh {V} 380ec2b57 v1140 > {O}/g16-v1140.out 2>&1"))
    item(2343, "readme", "light", 5, f"{O}/readme.txt", f"python3 m13/readme13.py {T} > {O}/readme.txt 2>&1")
    item(2344, "ids", "light", 5, f"{O}/ids.txt", SH(f"echo '== the tip'; git -C {W} grep -nE 'RU-[0-9]|RULINGS-|MEASURE-[0-9]|ORCH-LINES|VEHICLES|W-I\\.[0-9]' {REF} -- src; echo \"rc=$?\"; echo '== the plant (s14-ids applied to the tree)'; python3 -I m15m/plant15mm.py {T} s14-ids apply; grep -rnE 'RU-[0-9]|RULINGS-|MEASURE-[0-9]|ORCH-LINES|VEHICLES|W-I\\.[0-9]' {T}/src; echo \"rc=$?\"; python3 -I m15m/plant15mm.py {T} s14-ids revert; CLEAN_REF={REF} python3 -I pm/clean.py {T}") + f" > {O}/ids.txt 2>&1")
    item(2345, "census", "light", 15, f"{O}/census.txt", SH(f"bash m14/census14.sh > {O}/census.out 2>&1; cp {L}/m14/census.txt {O}/census.txt"))
    item(2346, "walker", "light", 5, f"{O}/walker.txt", SH(f"git -C {W} diff ae083394b {REF} -U0 -- src/components/dock | grep -nE 'arrivals|fadeIn' ; echo \"(empty above: arrivals, fadeIn and their call unchanged since ae083394b)\"") + f" > {O}/walker.txt 2>&1")
    item(2350, "pack", "light", 25, f"{O}/pack.log", f"bash m15m/pack15m.sh > {O}/pack.out 2>&1")

# ---- the plants read by their own tools ------------------------------------------------------------------------------
W1121P = [("s13-race+s13-guard+s13-waits", "dblpress,hold,menupress"),
          ("rex-8ae5c93d2", "hold,menupress,long,expandpress"), ("s13-cast", "restcorner")]
@phase
def plants_special():
    n = 2900
    for P, cells in W1121P:
        item(n, f"pw1121-build-{P}", "light", 10, f"{O}/w1121/built-{P}", SH(f"mkdir -p {O}/w1121 && bash m15m/w1121m15m.sh build m13p {P} && date > {O}/w1121/built-{P}")); n += 1
        for E in EN:
            item(n, f"pw1121-{E}-{P}", E, 60, f"{O}/w1121/plant-{P}.{E}.done", SH(f"mkdir -p {O}/w1121 && bash m15m/w1121m15m.sh build m13p {P} && bash m15m/w1121m15m.sh run {E} {cells} m13p > {O}/w1121-plant-{P}.{E}.txt 2>&1; for f in {O}/w1121/*.m13p.{E}.*; do mv \"$f\" \"$(echo $f | sed s/m13p/m13p-{P}/)\"; done; date > {O}/w1121/plant-{P}.{E}.done")); n += 1
    # the x pages' plants (rex-8ae5c93d2 on the critic page, rex-0f8134cdf and rex-dcb0fa0c6 on the rings page, rev-5dc0a0a45 on c4,
    # s14-long on the critic page under the reused label pat), built before the x runs read them
    item(16, "pwx-build", "light", 30, f"{O}/w1121/built-x", SH(f"mkdir -p {O}/w1121 && for p in rex-8ae5c93d2 rex-0f8134cdf rex-dcb0fa0c6 rev-5dc0a0a45; do bash m15m/w1121x15m.sh build $p $p || exit 1; done; bash m15m/w1121x15m.sh build pat s14-long && date > {O}/w1121/built-x"))
    for E in EN:
        item(n, f"pwx-long-{E}", E, 40, f"{L}/m15m/w1121/long.s14-long.{E}.json", SH(f"W12_TREE={T} TREES=tip,pat CTXS=light-1440-full,light-390-full,light-1440-reduce node m14/longpress14.mjs {E} {L}/m15m/w1121/long.s14-long.{E}.json > {L}/m15m/w1121/long.s14-long.{E}.log 2>&1")); n += 1
    item(n, "pg11-build", "light", 10, f"{O}/pg11.built", SH(f"PLANTPY=m15m/plant15mm.py bash m15/build15.sh demo s13-callback plant13 && grep -q 'BUILT s13-callback' {T}/dist-plant13/plant14.txt && date > {O}/pg11.built")); n += 1
    item(n, "pg11-gpu", "gpu", 40, f"{L}/m14-cost.m15m-plant-s13-callback.chromium.json", f"PLANTPY=m15m/plant15mm.py bash m15/build15.sh demo s13-callback plant13 > /dev/null 2>&1 && grep -q 'BUILT s13-callback' {T}/dist-plant13/plant14.txt && " + PSRV(f"node m14/cost14.mjs 5592 m15m-plant-s13-callback --cells w-seat --reps 20 > {O}/pg11.txt 2>&1")); n += 1
    item(n, "pg11-stacks", "light", 10, f"{O}/pg11stacks-4x.txt", f"node m14/g11stacks14.mjs m15m-plant-s13-callback {T}/dist-plant13 4x all > {O}/pg11stacks-4x.txt 2>&1"); n += 1
    for E in EN:
        cfg, pr = ("playwright.config.ts", "chromium-headless-new,coarse-touch") if E == "chromium" else ("release-11-0-1.config.ts", "webkit,webkit-touch")
        item(n, f"p683-{E}", E, 40, f"{L}/m10-pw/m14p-683.s13-region.{E}.json", f"env PW_GREP=e3 PI_ANGLE=swiftshader bash m15m/pw15m.sh m14p-683 s13-region {E} {cfg} {pr} release-10-1-5.spec.ts > {O}/p683.{E}.out 2>&1"); n += 1
        item(n, f"t683-{E}", E, 40, f"{L}/m10-pw/m14p-683.tip.{E}.json", f"env PW_GREP=e3 PI_ANGLE=swiftshader bash m15m/pw15m.sh m14p-683 tip {E} {cfg} {pr} release-10-1-5.spec.ts > {O}/t683.{E}.out 2>&1"); n += 1
    item(n, "pheld", "webkit", 30, f"{O}/heldpress-plant.log", SH(f"python3 -I m15m/plant15mm.py {T} s13-heldpress apply > {O}/heldpress-plant.log 2>&1; (cd {T} && PLAYWRIGHT_BROWSERS_PATH={W}/.cache/pw2287 node_modules/.bin/vitest run --config vitest.browser.config.ts tests/components/dark-mode-toggle/held-press.browser.test.ts --maxWorkers=2 >> {H}/{O}/heldpress-plant.log 2>&1); python3 -I m15m/plant15mm.py {T} s13-heldpress revert >> {O}/heldpress-plant.log 2>&1; CLEAN_REF={REF} python3 -I pm/clean.py {T} >> {O}/heldpress-plant.log 2>&1")); n += 1
    item(n, "pmix-static", "raw", 0, f"{L}/m15m/mix/cells.s14-static.webkit.txt", SH(f"{os.path.expanduser('~/.claude/guard/guarded')} --exclusive webkit --timeout 30 -- bash m15m/mix15m.sh s14-static > {O}/pmix-static.txt 2>&1")); n += 1
    # the G-3 cure's plant on the diag build (logs only) with the faces' roles, read by face14 against the tip's own rows
    item(n, "pface-build", "light", 10, f"{O}/pface.built", SH(f"PLANTPY=m15m/plant15mm.py bash m15/build15.sh demo s14-face+d14-faces plant13 && grep -q 'BUILT s14-face+d14-faces' {T}/dist-plant13/plant14.txt && date > {O}/pface.built")); n += 1
    for E in EN:
        cmd = "; ".join(f"node m12/probe12.mjs {W} dock-wi8 scenarios-m12/{s}.json --port 5592 --engine {E} --out ../rows/m15m-pface.{E} --no-strip 2>&1 | cut -c1-140" for s in REV)
        item(n, f"pface-{E}", E, 40, f"../rows/m15m-pface.{E}/p3-rev-unfold-75-esc.wi8.{E}.*.rows.json*", f"PLANTPY=m15m/plant15mm.py bash m15/build15.sh demo s14-face+d14-faces plant13 > /dev/null 2>&1 && grep -q 'BUILT s14-face+d14-faces' {T}/dist-plant13/plant14.txt && " + PSRV(f"sh -c '{cmd}' > {O}/pface.{E}.txt 2>&1")); n += 1
    item(n, "pface-judge", "light", 5, f"{O}/face14-plant.txt", SH(f"python3 -I m14/face14.py ../rows/m15m-pface.*/*.rows.json* > {O}/face14-plant.txt 2>&1"))

# ---- the plants: every earlier pass's, the thirteenth's, part H's and one per cure of part S, each on its own build in both engines
sys.path.insert(0, os.path.join(H, "m15"))
RET = re.findall(r'"([^"]+)"', re.search(r"RETIRED = \[(.*?)\]", open(os.path.join(H, "m15", "plant15m.py")).read(), re.S).group(1))
PLANTS = [x for x in re.findall(r'"([^"]+)"', re.search(r'PLANTS = \[(.*?)\]', open(os.path.join(H, "m12m", "items12m.py")).read(), re.S).group(1)) if x not in ["ru314-late", "s12-floatend"] + RET]
NEW = ["s13-mark", "s13-route", "s13-relay", "ru342-floor", "ru342-dock", "s13-edge", "edge-oldsel", "s13-segstrike", "s13-clock", "s13-cast",
       "s13-forced", "s13-waits", "ru337-lane4", "ru346-window", "ru324-capinherit", "ru324-circle", "ru324-literal", "ru324-cardpill",
       "ru339-xlate1", "ru339-xlate2", "ru324-nomin2", "ru422-nostale",
       "s14-face", "s14-capcorner", "s14-mark", "s14-lists", "s14-darkstep", "s14-toggle", "s14-format",
       "s15-stale", "s15-rmstep", "s15-morphing", "s15-seam", "s15-place", "s15-inert", "p15-slowx", "p15-hc3", "p15-ringd"]
CHROMIUM_ONLY = ("g12-scale", "g13-safe", "s7-nogate", "g11-rest", "ru201-inset", "ru195-hasempty", "hc6", "s12-rects")
VOID12 = ("ru190-segpress", "ru190-platedock", "ru198-tab0", "dwell-half", "ind-flush")
def pcmd(st, E):
    k = st[4:] if st.startswith("tip-") else st
    pre = "PROBE=m14/probe14.mjs " if k.startswith("ru339-") else ""
    # a WebKit leg joins the WebKit order (the marker), so while another seat holds the lock the Chromium legs run first
    return f"env {pre}PLANT_ENGINES={E} bash m15m/plantrun15mm.sh {st}" + ("; : the WebKit order, --exclusive webkit" if E == "webkit" else "")
@phase
def plants_new():
    n = 3000
    for E in EN:
        for p in NEW:
            item(n, f"plant-{E}-{p}", "raw", 0, f"{L}/m15m-plant-{p}{'.webkit' if E == 'webkit' else ''}.txt", pcmd(p, E)); n += 1
@phase
def plants_old():
    n = 3200
    for E in EN:
        order = list(VOID12) + [p for p in PLANTS if p not in VOID12]   # the twelve void items first (RU-421)
        for p in order:
            if E == "webkit" and p in CHROMIUM_ONLY: continue
            for st in (f"tip-{p}", p):
                item(n, f"plant-{E}-{st}", "raw", 0, f"{L}/m15m-plant-{st}{'.webkit' if E == 'webkit' else ''}.txt", pcmd(st, E)); n += 1

# ---- the owner's frames (RU-416 as amended): Chromium with the flags and the blur figure, WebKit labelled headless WebKit -------
SB = f"env NODE_OPTIONS='--require {H}/m14/gpu.cjs --require {H}/m15m/shotblur15.cjs'"
@phase
def owner():
    OW = O + "/owner"
    item(2700, "own-q29first", "chromium", 20, f"{OW}/q29first.chromium.json", SRV(f"node m15m/q29first15m.mjs 5591 {OW} --engine chromium > {O}/q29first.chromium.txt 2>&1"))
    item(2701, "own-q29", "chromium", 30, f"{OW}/owner13.build.chromium.json", SRV(f"node m15m/owner15mm.mjs 5591 {OW} --engine chromium --label build --only q29 > {O}/owner-q29.txt 2>&1"))
    item(2702, "own-m15", "chromium", 45, f"{OW}/owner13.m13.chromium.json", SRV(f"node m15m/owner15mm.mjs 5591 {OW} --engine chromium --label m13 --only q23,q23zpair,q24,q21 > {O}/owner15mm.txt 2>&1"))
    P8 = lambda n, srv, lab, rungs, pages, gr: item(n, f"own-{lab}-{gr}", "chromium", 30, f"{L}/m8-plate-m15m-{lab}-{gr}.chromium.json", srv(f"{SB} node m8/plate8.mjs {'5593' if srv is BASE else '5591'} m15m-{lab}-{gr} --pages {pages} --grounds {gr} --schemes dark --rungs {rungs} --label {lab} --shots {O}/q10-shots --shotpages {pages} > {O}/q10-{lab}-{gr}.txt 2>&1"))
    P8(2703, SRV, "build", "today", "nav,pill", "grid"); P8(2704, BASE, "today", "today", "nav,pill", "grid"); P8(2705, SRV, "build", "today,0.85", "nav,pill", "field"); P8(2706, BASE, "today", "today", "nav,pill", "field")
    for base, E in ((2710, "chromium"), (2720, "webkit")):
        item(base, f"own-{E}-q19q20", E, 30, f"{OW}/owner12.build.{E}.json", SRV(f"{SB} node m12/owner12.mjs 5591 {OW} --engine {E} --label build --only q19,q20 > {O}/owner12.{E}.txt 2>&1"))
        item(base + 1, f"own-{E}-q31", E, 40, f"{OW}/q31.{E}.json", f"{SB} node m15m/q31strip15.mjs {E} build={WD},v1122={V1122} {OW} > {O}/q31.{E}.txt 2>&1")
        item(base + 2, f"own-{E}-w", E, 30, f"{OW}/w-{E}/owner12w.{E}.json", f"{SB} node m13/owner13w.mjs {E} {WD} {OW}/w-{E} > {O}/owner13w.{E}.txt 2>&1")
        item(base + 3, f"own-{E}-row184", E, 20, f"{O}/row184m.{E}.json", SRV(f"{SB} node m15m/row184x.mjs 5591 {O}/row184m {O}/row184m.{E}.json --engine {E} --cell fine > {O}/row184m.{E}.txt 2>&1"))

@phase
def reduce6():
    # G-15's 6 % layer (the pressed current seat under Reduce Motion), printed (RU-382 as amended R13-1): Chromium, one take
    item(129, "fivey-reduce-chromium", "chromium", 30, f"{O}/fivey-reduce.chromium.json", SRV(f"node m14m/fivey14m.mjs 5591 {O}/fivey-reduce.chromium.json --takes 1 --reduce --steps build > {O}/fivey-reduce.chromium.txt 2>&1"))

@phase
def end(): open(os.path.join(SP, "END"), "w").write("end\n")

if __name__ == "__main__":
    for p in sys.argv[1:]:
        PH[p](); print("queued", p)
    print(len([f for f in os.listdir(SP) if f.endswith(".item")]), "items in the spool")
