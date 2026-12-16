# items12m.py <phase>...: MEASURE-12 part M (RULINGS-11's final twelfth-pass order, item M: one whole measure on one build
# of the tip 01bbb68e7, src 5fe1aa045, master and v11.3.0 in it; no later tag on origin at 2026-12-16 05:38). Forked from
# m11m/items11m.py, tag m12m. The one tree is .m10-tip, a `git archive` of 01bbb68e7 with the measure's pages laid in
# (m10/tree10.sh pages), built once by m12/build12.sh into dist-tip (the demo page, m12/dock-wi8.vue, VITE_DOCK_HOLD=1),
# wdist-tip (the invitation-form page, m12/wpage) and hdist-tip (every published harness page). dist-m10 is a link to
# dist-tip, so m10/serve10.sh's `prev` (5591) serves the one build; `plant` (5594) is the tree's dev server (reading src
# live, for G-14 and the dev-page cells), `pprev` (5592) a planted build, `base` (5593) v11.0.2's page (.v11.0.2).
# Part H's restated tools stand in for the eleventh's where RULINGS-11 restates a reading: m12/cells12.mjs for cells11,
# m12/ends12.mjs for ends11, m12/corner12.mjs for corner10, m12/probe12.mjs for probe.mjs, and in the judges read12 for
# read6 and judge12 for judge11m (m12m/analyse12m.sh). The H.3 cells (m12/b3.sh, b4w.sh, b8.sh and s12/b1.sh to b4.sh's
# forms) run on the one build. The order is the gates' order of consequence, so a guard refusal cuts the least.
import os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
REF = "01bbb68e7"
T = W + "/.m10-tip"
V1122 = W + "/.m11-1122/wdist-v1122"
Q = os.path.join(H, "m12m", "q", os.environ.get("M12M_RUN", "run1"))
SP = Q
BQ = Q + "-batch"
L = "../logs"
G = "~/.claude/guard/guarded"
os.makedirs(SP, exist_ok=True); os.makedirs(BQ, exist_ok=True)
def item(num, name, line):
    open(os.path.join(SP, f"{num:04d}-{name}.item"), "w").write(line + "\n")
PH = {}
def phase(f): PH[f.__name__.replace("_", "-")] = f; return f

INKPAGES = ["nav,chrome,rail", "figure-tools,dials,canvas-tools", "transport,pager,corner-controls", "action-row,loose"]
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
    # MEASURE-12: every scenario with read12's paint tracks (m12/scen12.py, RU-273 as amended M15) where it has been written
    for k in list(pick):
        if os.path.exists(os.path.join(H, "scenarios-m12", k)): pick[k] = f"scenarios-m12/{k}"
    return [pick[k] for k in sorted(pick)]

ENDS_H = "form=phone,capn=2,scheme=light,dpr=1|form=phone,capn=4,scheme=light,dpr=1|form=phone,capn=2,scheme=dark,dpr=2|form=long,scheme=light,dpr=1,width=1000|form=long,scheme=light,dpr=1,width=1024|form=site,scheme=light,dpr=1,width=390|form=site,scheme=light,dpr=1,width=430|form=site,scheme=light,dpr=1,width=440"

def cells(E):
    lg = f"{L}/m12m-cells-{E}.log"
    W2 = f"tip={T}/wdist-tip,v1122={V1122}"
    c = [
        # part H's restated cells (cells12: ringd's painted alpha, hasym on ink at device scale 2, the toolbar per step, popnb with a Popover)
        ("cells12", "prev", f"{L}/m12-cells-m12m.{E}.json", f"node m12/cells12.mjs 5591 m12m --engine {E}"),
        ("cells12-ctl", "prev", f"{L}/m12-cells-m12m-ctl.{E}.json", f"node m12/cells12.mjs 5591 m12m-ctl --engine {E} --only toolbar --q '&ctl=1'"),
        ("cells12-hc1live", "prev", f"{L}/m12-cells-m12m-hc1live.{E}.json", f"node m12/cells12.mjs 5591 m12m-hc1live --engine {E} --only hc1 --q '&reserve=live'"),
        ("cells12-ridesout", "prev", f"{L}/m12-cells-m12m-ridesout.{E}.json", f"node m12/cells12.mjs 5591 m12m-ridesout --engine {E} --only arail11 --q '&ride=0&inset=0'"),
        ("cells12-xlate", "prev", f"{L}/m12-cells-m12m-xlate.{E}.json", f"node m12/cells12.mjs 5591 m12m-xlate --engine {E} --only arail11 --q '&xlate=1'"),
        ("cells12-filmsexp", "prev", f"{L}/m12-cells-m12m-filmsexp.{E}.json", f"node m12/cells12.mjs 5591 m12m-filmsexp --engine {E} --only films --q '&lift=expanded'"),
        ("films12", "prev", f"{L}/m12-films-m12m.{E}.json", f"node m12/films12.mjs 5591 m12m --engine {E} > {L}/m12m-films.{E}.txt 2>&1"),
        ("hasym12", "prev", f"{L}/m12-hasym-m12m.{E}.json", f"node m12/hasym12.mjs 5591 m12m --engine {E} > {L}/m12m-hasym.{E}.txt 2>&1"),
        ("rails12", "prev", f"{L}/m12-rails-m12m.{E}.json", f"node m12/rails12.mjs 5591 m12m --engine {E} > {L}/m12m-rails.{E}.txt 2>&1"),
        ("corner12", "prev", f"{L}/m12-corner-m12m.{E}.json", f"bash m12/hserve12.sh {T} hdist-tip 5596 -- node m12m/corner12m.mjs 5591 5596 m12m --engine {E}"),
        ("fivey12", "prev", f"{L}/m12m-fivey.{E}.json", f"node m12/fivey12.mjs 5591 {L}/m12m-fivey.{E}.json --engine {E} > {L}/m12m-fivey.{E}.txt 2>&1"),
        ("face11", "prev", f"{L}/m11-face-m12m.{E}.json", f"node m11/face11.mjs 5591 m12m --engine {E}"),
        ("face10", "prev", f"{L}/m10-face-m12m.{E}.json", f"node m10/face10.mjs 5591 m12m --engine {E}"),
        ("atlashead11", "prev", f"{L}/m11-atlashead-m12m.{E}.json", f"node m11/atlashead11.mjs 5591 m12m --engine {E}"),
        # the invitation-form page (served from disk by each tool's routes), the one build beside v11.2.2's
        # the invitation-form page's ends: 144 cells per build at about 6.6 s each in Chromium, so each build is its own item
        ("ends12", "none", f"{L}/m12m-ends.{E}.json", f"node m12/ends12.mjs {E} tip={T}/wdist-tip {L}/m12m-ends.{E}.json > {L}/m12m-ends.{E}.txt 2>&1"),
        ("ends12-v1122", "none", f"{L}/m12m-ends-v1122.{E}.json", f"node m12/ends12.mjs {E} v1122={V1122} {L}/m12m-ends-v1122.{E}.json > {L}/m12m-ends-v1122.{E}.txt 2>&1"),
        ("ends12-h", "none", f"{L}/m12m-ends-h.{E}.json", f"node m12/ends12.mjs {E} {W2} {L}/m12m-ends-h.{E}.json '{ENDS_H}' > {L}/m12m-ends-h.{E}.txt 2>&1"),
        ("leftover12", "none", f"{L}/m12m-leftover.{E}.json", f"node m12/leftover12.mjs {E} {W2} {L}/m12m-leftover.{E}.json > {L}/m12m-leftover.{E}.txt 2>&1"),
        ("inv11", "none", f"{L}/m12m-inv.{E}.json", f"CORNER_FORMS=pill,rounded,card node m11/inv11.mjs {E} {W2} {L}/m12m-inv.{E}.json --only scale,rmrun,tab,press,shadowpress,corner,open5,rmfade,pressglide,pressmenu,rmvar > {L}/m12m-inv.{E}.txt 2>&1"),
        ("inv12", "none", f"{L}/m12m-inv12.{E}.json", f"node m12/inv12.mjs {E} tip={T}/wdist-tip {L}/m12m-inv12.{E}.json --crops ../crops-m12/capsule-m12m > {L}/m12m-inv12.{E}.txt 2>&1; node m12/inv12.mjs {E} tip={T}/wdist-tip {L}/m12m-inv12-plate2.{E}.json --only g10 --plate2 >> {L}/m12m-inv12.{E}.txt 2>&1"),
        ("press12", "none", f"{L}/m12m-press.{E}.json", f"node m12/press12.mjs {E} tip={T}/wdist-tip {L}/m12m-press.{E}.json --takes 8 > {L}/m12m-press.{E}.txt 2>&1"),
        ("cellsw12", "none", f"{L}/m12m-cellsw.{E}.json", f"node m12/cellsw12.mjs {E} {W2} {L}/m12m-cellsw.{E}.json > {L}/m12m-cellsw.{E}.txt 2>&1"),
        ("second12", "none", f"{L}/m12m-second.{E}.json", f"node m12/second12.mjs {E} tip={T}/wdist-tip {L}/m12m-second.{E}.json > {L}/m12m-second.{E}.txt 2>&1"),
        ("paper", "prev", f"{L}/m9-ink-m12m-paper.{E}.json", f"node m9/ink9.mjs 5591 m12m-paper --engine {E} --pages paper --grounds field,flat; node m9/ink9.mjs 5591 m12m-paper-c8 --engine {E} --pages paper --grounds field,flat --cstep 8; python3 m11/paper11.py {L}/m9-ink-m12m-paper.{E}.json {L}/m9-ink-m12m-paper-c8.{E}.json > {L}/m12m-paper.{E}.txt 2>&1"),
        ("adds10", "prev", f"{L}/m10-adds-m12m.{E}.json", f"node m10/adds10.mjs 5591 m12m --engine {E}"),
        ("level10", "prev", f"{L}/m10-level-m12m.{E}.json", f"node m10/level10.mjs 5591 m12m --engine {E}"),
        ("mark10", "prev", f"{L}/m10-mark-m12m.{E}.json", f"node m10/mark10.mjs 5591 m12m --engine {E}"),
        ("cause10", "prev", f"{L}/m10-cause-m12m.{E}.json", f"node m10/cause10.mjs 5591 m12m --engine {E} --only ha,atlas,ring,seg"),
        ("s1cells10", "prev", f"{L}/s10-cells-m12m.{E}.json", f"node s10/s1cells10.mjs 5591 m12m --engine {E} --only ring,pad,fit"),
        ("cells610", "prev", f"{L}/m4-cells.m12m.{E}.json", f"node m10/cells610.mjs 5591 m12m --engine {E}"),
        ("h1", "prev", f"{L}/m9-h1.m12m.{E}.json", f"node m9/h1.mjs 5591 m12m --engine {E}"),
        ("corner8", "prev", f"{L}/s8-corner-m12m.{E}.dark.json", f"node s8/corner8.mjs 5591 m12m --engine {E} --scheme light --cells w-card,w-rounded,w-pill; node s8/corner8.mjs 5591 m12m --engine {E} --scheme dark --cells w-card,w-rounded,w-pill"),
        ("atlas9", "prev", f"{L}/m9-atlas.m12m.{E}.json", f"node m9/atlas9.mjs 5591 m12m --engine {E}"),
        ("atlas8", "prev", f"{L}/m8-atlas-m12m.{E}.json", f"node m8/atlas8.mjs 5591 m12m --engine {E}"),
        ("g13b", "prev", f"{L}/m9-g13b.m12m.{E}.json", f"node m9/g13b.mjs 5591 m12m --engine {E}"),
        ("veil9", "prev", f"{L}/m9-veil.m12m.{E}.json", f"node m9/veil9.mjs 5591 m12m --engine {E}"),
        ("blur9", "prev", f"{L}/m9-blur.m12m.{E}.json", f"node m9/blur9.mjs 5591 m12m --engine {E}"),
        ("seg9", "prev", f"{L}/s9-seg-m12m.{E}.json", f"node s9/seg9.mjs 5591 m12m --engine {E}"),
        ("trig9", "prev", f"{L}/s9-trig-m12m.{E}.json", f"node s9/trig9.mjs 5591 m12m --engine {E}"),
        ("level9", "prev", f"{L}/s8-level-m12m.{E}.json", f"node s9/level9.mjs 5591 m12m --engine {E}"),
        ("marks9", "prev", f"{L}/s9-marks-m12m.{E}.json", f"node s9/marks9.mjs 5591 m12m --engine {E}"),
        ("nofill9", "prev", f"{L}/m9-nofill.m12m.{E}.json", f"node m9/nofill9.mjs 5591 m12m --engine {E}"),
        ("nofill9-base", "base", f"{L}/m9-nofill.m12m-v11.0.2.{E}.json", f"node m9/nofill9.mjs 5593 m12m-v11.0.2 --engine {E}"),
        ("clock2", "prev", f"{L}/clock2.m12m.{E}.json", f"node clock2.mjs 5591 m12m --engine {E}"),
        ("g13", "prev", f"{L}/g13-m12m.{E}.json", f"env LOG_TAG=m12m node g13.mjs 5591 --engine {E}"),
        ("g7", "prev", f"{L}/g7-m12m.{E}.json", f"env LOG_TAG=m12m node g7.mjs 5591 --engine {E}"),
        ("g8", "prev", f"{L}/g8-m12m.{E}.json", f"env LOG_TAG=m12m node g8.mjs 5591 --engine {E}"),
        ("c2", "prev", f"{L}/c2.m12m.{E}.json", f"node c2.mjs 5591 m12m --engine {E}"),
        ("census8", "prev", f"{L}/m8-census-m12m.{E}.json", f"node m8/census8.mjs 5591 m12m --engine {E}"),
        ("comp58", "prev", f"{L}/m7-comp58-m12m.{E}.json", f"node m7/comp58.mjs 5591 m12m --engine {E}"),
        ("fit7", "prev", f"{L}/m7-fit-m12m.{E}.json", f"node m7/fit7.mjs 5591 m12m --engine {E}"),
        ("trig8", "prev", f"{L}/m8-trig-m12m.{E}.json", f"node m8/trig8.mjs 5591 m12m --engine {E}"),
        ("mark8", "prev", f"{L}/s8-mark-m12m.{E}.json", f"node s8/mark8.mjs 5591 m12m --engine {E}"),
        ("cross8", "prev", f"{L}/m8-cross-m12m.{E}.json", f"node m8/cross8.mjs 5591 m12m --engine {E}"),
        ("fold8b", "prev", f"{L}/s8-fold-m12m.{E}.json", f"node s8/fold8b.mjs 5591 m12m --engine {E}"),
        ("rail9", "plant", f"{L}/m9-rail.m12m.{E}.json", f"node m9/rail9.mjs 5594 m12m --engine {E}"),
        ("atlashead", "plant", f"{L}/m9m-atlashead-m12m.{E}.json", f"node m9m/atlashead.mjs 5594 m12m --engine {E}"),
    ]
    ink = [(f"ink-p{i+1}", "prev", f"{L}/m9-ink-m12m-p{i+1}.{E}.json", f"node m9/ink9.mjs 5591 m12m-p{i+1} --engine {E} --pages {g} --grounds " + ("field,flat,grid,daraksha" if E == "chromium" else "field,flat") + f" --base {L}/m8-ink-base.{E}.json") for i, g in enumerate(INKPAGES)]
    ink += [(f"ink-cstep{s}", "prev", f"{L}/m9-ink-m12m-cstep{s}.{E}.json", f"node m9/ink9.mjs 5591 m12m-cstep{s} --engine {E} --pages nav,dials --grounds field --cstep {s}") for s in (8, 9)]
    # RU-285: the marks three times (the median decides)
    ink += [(f"marks{k}", "prev", f"{L}/m9-ink-m12m-marks{k}.{E}.json", f"node m9/ink9.mjs 5591 m12m-marks{k} --engine {E} --pages nav,action-row,canvas-tools,dials --grounds field,flat --base {L}/m8-ink-base.{E}.json") for k in (1, 2, 3)]
    return [(n, s, d, f"./m10/at10.sh m12m-{n}.{E} sh -c \"{cmd.replace(chr(34), chr(92) + chr(34))}\" >> {lg} 2>&1") for n, s, d, cmd in c + ink]

@phase
def cells_chromium():
    for k, (name, srv, done, cmd) in enumerate(cells("chromium")):
        mins = 45 if name in ("ends12", "ends12-v1122", "inv11", "cellsw12", "press12") else 30
        item(100 + k, f"cell-chromium-{name}", f"{srv} chromium {mins} {done} {cmd}")
    lg = f"{L}/m12m-cells-chromium.log"
    item(190, "cell-chromium-band11", f"prev chromium 20 {L}/m11-band-m12m.chromium.json ./m10/at10.sh m12m-band11.chromium node m11/band11.mjs 5591 m12m >> {lg} 2>&1")
    item(191, "cell-chromium-g6sweep", f"prev chromium 30 {L}/m12m-g6.done ./m10/at10.sh m12m-g6sweep.chromium bash m11m/g6sweep11m.sh 5591 m12m chromium >> {lg} 2>&1 && date > {L}/m12m-g6.done")

def probes(E):
    out = []
    for s in scenarios():
        name = os.path.basename(s)[:-5]
        out.append((f"probe-{name}", "prev", f"../rows/m12m/{name}.wi8.{E}.*.rows.json*", f"./m10/at10.sh m12m-probe-{name}.{E} node m12/probe12.mjs {W} dock-wi8 {s} --port 5591 --engine {E} --out ../rows/m12m --no-strip >> {L}/m12m-probe-{E}.log 2>&1"))
    return out

@phase
def probes_chromium():
    for k, (name, srv, done, cmd) in enumerate(probes("chromium")):
        item(1000 + k, f"probe-chromium-{name[6:]}", f"{srv} chromium 12 {done} {cmd}")
    # RU-314: the three swap cells five takes each
    n = 1300
    for k in range(1, 6):
        for s in ("p3-swap-xf-fine", "p3-swap-xf-coarse", "p3-swap-xf-dark"):
            sc = f"scenarios-m12/{s}.json" if os.path.exists(os.path.join(H, "scenarios-m12", s + ".json")) else f"scenarios-m3/{s}.json"
            item(n, f"swap5-chromium-{s}-{k}", f"prev chromium 8 ../rows/m12m-swap5/take{k}/{s}.wi8.chromium.*.rows.json* ./m10/at10.sh m12m-swap5-{s}-{k}.chromium node m12/probe12.mjs {W} dock-wi8 {sc} --port 5591 --engine chromium --out ../rows/m12m-swap5/take{k} --no-strip >> {L}/m12m-probe-chromium.log 2>&1"); n += 1
    for k in range(1, 21):
        item(1400 + k, f"r30-chromium-{k:02d}", f"prev chromium 6 ../rows/m12m-r30/{k}/p3-swap-return-30.wi8.chromium.*.rows.json* echo '== run {k}' $(sysctl -n vm.loadavg) >> {L}/m12m-r30-run-chromium.log; ./m10/at10.sh m12m-r30-{k}.chromium node m12/probe12.mjs {W} dock-wi8 scenarios-m3/p3-swap-return-30.json --port 5591 --engine chromium --out ../rows/m12m-r30/{k} --no-strip 2>&1 | cut -c1-200 >> {L}/m12m-r30-run-chromium.log")

@phase
def gpu():
    lg = f"{L}/m12m-gpu.log"
    item(2000, "cost-tip", f"prev gpu 40 {L}/m10-cost.m12m.chromium.json ./m10/at10.sh m12m-cost.gpu node m10/cost10.mjs 5591 m12m --cells w-pill,w-flow,w-ctl,w-seat >> {lg} 2>&1")
    item(2003, "hard7", f"none light 10 {L}/m12m-hard7.txt node m10/hard7sum10.mjs m12m > {L}/m12m-hard7.txt 2>&1; node m10/g11stacks10.mjs m12m {T}/dist-tip 1x > {L}/m12m-g11stacks-1x.txt 2>&1; node m10/g11stacks10.mjs m12m {T}/dist-tip 4x > {L}/m12m-g11stacks-4x.txt 2>&1")
    item(2004, "trace-docks18", f"plant gpu 12 {L}/m9-trace-m12m-docks18.json ./m10/at10.sh m12m-docks18.gpu node m9/trace9.mjs 5594 m12m-docks18 --mode docks --n 18 >> {lg} 2>&1")
    item(2005, "trace-docks10", f"plant gpu 12 {L}/m9-trace-m12m-docks10.json ./m10/at10.sh m12m-docks10.gpu node m9/trace9.mjs 5594 m12m-docks10 --mode docks --n 10 >> {lg} 2>&1")
    item(2006, "trace-idle", f"plant chromium 20 {L}/m9-trace-m12m-idle.json ./m10/at10.sh m12m-idle.chromium node m9/trace9.mjs 5594 m12m-idle --mode idle >> {lg} 2>&1")
    item(2007, "idle9", f"plant chromium 12 {L}/s9-idle-m12m.json ./m10/at10.sh m12m-idle9.chromium node s9/idle9.mjs 5594 m12m >> {lg} 2>&1")
    item(2008, "trace-docks18-fixed2", f"prev gpu 12 {L}/m11-trace-m12m-docks18-fixed2.json ./m10/at10.sh m12m-docks18f2.gpu env DOCKS_FIXED=2 node m11/trace11.mjs 5591 m12m-docks18-fixed2 --mode docks --n 18 >> {lg} 2>&1")

SPECS = ["release-10-1-1", "release-10-1-2", "release-10-1-3", "release-10-1-4", "release-10-1-5", "release-11-0-1", "release-11-0-2", "ro-loop"]
WKCFG = {"release-10-1-1": "webkit-2287", "release-10-1-2": "webkit-2287", "release-11-0-2": "release-11-0-2", "ro-loop": "ro-loop"}
def g14runs(E):
    runs = []
    if E == "chromium":
        for s in SPECS: runs.append((f"m12m-{s}", "playwright.config.ts", "chromium-headless-new,coarse-touch", f"{s}.spec.ts"))
        runs.append(("m12m-11-1-1", "release-11-1-1.config.ts", "chromium-phone,chromium-desktop", ""))
        runs.append(("m12m-g14", "playwright.config.ts", "chromium-headless-new,coarse-touch", "m10-g14.spec.ts"))
    else:
        for s in SPECS: runs.append((f"m12m-{s}", f"{WKCFG.get(s, 'release-11-0-1')}.config.ts", "webkit,webkit-touch", f"{s}.spec.ts"))
        runs.append(("m12m-11-1-1", "release-11-1-1.config.ts", "webkit-phone,webkit-desktop", ""))
        runs.append(("m12m-g14", "m10-g14.config.ts", "webkit,webkit-touch", "m10-g14.spec.ts"))
    return runs

@phase
def g14_chromium():
    for k, (lab, cfg, pr, site) in enumerate(g14runs("chromium")):
        item(2200 + k, f"g14-chromium-{lab}", f"none raw 0 {L}/m10-pw/{lab}.tip.chromium.json bash m10/pw10.sh {lab} tip chromium {cfg} {pr} {site} > {L}/m12m-g14-{lab}.chromium.out 2>&1")

@phase
def g14_webkit():
    for k, (lab, cfg, pr, site) in enumerate(g14runs("webkit")):
        item(8150 + k, f"g14-webkit-{lab}", f"none raw 0 {L}/m10-pw/{lab}.tip.webkit.json bash m10/pw10.sh {lab} tip webkit {cfg} {pr} {site} > {L}/m12m-g14-{lab}.webkit.out 2>&1")

@phase
def units():
    # units, types, v11.3.0's gate tests, and the browser files (11.2.2's four, v11.3.0's shadow-root) on one tree of the tip
    item(2400, "units", f"none raw 0 {L}/m12m-tip-browser.log bash m12m/units12m.sh {REF} tip > {L}/m12m-units.out 2>&1")

def wkline(name, srv, mins, done, cmd):
    return f"{name} {srv} webkit {mins} {done} {G} --timeout {mins} -- {cmd}"

def batches(lines, prefix, per=70):
    out, cur, t = [], [], 0
    for mins, line in lines:
        if cur and t + mins > per: out.append(cur); cur, t = [], 0
        cur.append(line); t += mins
    if cur: out.append(cur)
    files = []
    for i, b in enumerate(out):
        f = os.path.join(BQ, f"{prefix}-{i+1:02d}.list")
        open(f, "w").write("# MEASURE-12 part M, WebKit 2287 batch (m12m/wkbatch12m.py)\n" + "\n".join(b) + "\n"); files.append(f)
    return files

@phase
def webkit():
    E = "webkit"; lines = []
    for name, srv, done, cmd in cells(E):
        mins = 25 if name.startswith(("ink-p", "marks")) else (15 if name in ("ink-cstep8", "ink-cstep9", "corner8", "atlas8", "comp58", "cross8", "ends12", "inv11") else 12)
        if name in ("ends12", "ends12-v1122"): mins = 75
        elif name in ("inv11", "inv12", "cellsw12", "press12", "ends12-h"): mins = 45
        lines.append((mins, wkline(f"cell-{name}", srv, mins, done, cmd)))
    for name, srv, done, cmd in probes(E):
        lines.append((2, wkline(name, srv, 10, done, cmd)))
    for k in range(1, 6):
        for s in ("p3-swap-xf-fine", "p3-swap-xf-coarse", "p3-swap-xf-dark"):
            sc = f"scenarios-m12/{s}.json" if os.path.exists(os.path.join(H, "scenarios-m12", s + ".json")) else f"scenarios-m3/{s}.json"
            lines.append((2, wkline(f"swap5-{s}-{k}", "prev", 10, f"../rows/m12m-swap5/take{k}/{s}.wi8.webkit.*.rows.json*", f"./m10/at10.sh m12m-swap5-{s}-{k}.webkit node m12/probe12.mjs {W} dock-wi8 {sc} --port 5591 --engine webkit --out ../rows/m12m-swap5/take{k} --no-strip >> {L}/m12m-probe-webkit.log 2>&1")))
    k = 0
    for f in batches(lines, "wk-m12m", 75):
        item(8000 + k, f"wk-{os.path.basename(f)[:-5]}", f"none raw 0 - {G} --exclusive webkit --timeout 88 -- python3 m12m/wkbatch12m.py {f} >> {L}/m12m-wk.out 2>&1"); k += 1
    item(8090, "r30-webkit", f"none raw 0 {L}/m10-r30b-m12m.webkit.txt env R30B_TAG=m12m bash m10/r30b10.sh tip webkit 20 >> {L}/m12m-wk.out 2>&1")

# the plants, by the ready list's lines: the eleventh's list (m11m/items11m.py, each re-anchored where S moved its site),
# part H's (RU-255, RU-257, RU-273, RU-275, RU-291, RU-293, RU-297, RU-260, RU-311, RU-314, RU-256 by ru209-nohold's
# vpane) and one `s12-` plant per cure S1 to S4 built. Each is read with nothing applied (`tip-<plant>`) and planted.
PLANTS = ["g1-linger", "g1-afterseat", "g1-presshold", "g1-lift", "g8-nohold",
          "g2-clock", "g2-curve", "g2-lane", "g4-ghost", "s6-words", "fill1", "g3-hold",
          "g6-flow", "g6-overflow", "s6-nogate", "g7-provide", "g8-hold", "g8-exempt", "g8-trigger", "touchcure", "g9-scope", "g9-three", "g10-rm", "g12-scale",
          "g13-shown", "facerule", "ru140-out", "g13-safe", "g13-tabsvg", "iconword", "s5-tab38", "s5-trigrun", "s5-ctlglyph",
          "g15-baked", "g15-onestep", "s4-cureqhover", "s4-toggle08", "dark", "s3-nodark", "s3-moresel",
          "xf-outguard", "mark", "g4-openseat", "ru127-hold", "hc3", "hc6", "g4-scroll", "g4-snap2", "g2-touch", "g2-rim", "g2-facehalf", "g2-nocut",
          "ru190-ends12", "ru190-snap", "ru190-segpress", "ru190-platedock", "ru198-tab0", "dwell-half", "ind-flush", "ha3pitch",
          "ru195-contains", "ru195-hasempty", "ru208-nofresh", "ru209-nohold", "films-held", "ru194-atrest", "ru224-keep", "ru224-even",
          "ru237-ignore", "ru238-onefr", "ru211-floor", "ru239-stand", "ru239-settle", "ru222-nohold", "ru210-nodip", "ru213-cross", "ru201-inset", "ru214-2pct",
          "ru255-noportal", "g8-nohold+ru255-noportal", "ru257-margin", "ru291-lf14", "ru273-squaremark", "ru273-squarefill", "ru275-late", "ru314-late",
          "ru293-g4all", "ru293-ru140all", "ru297-second", "ru297-capscale", "ru260-arms", "ru311-mixtokens",
          "s12-coarse", "s12-noshed", "s12-heldall", "s12-rects", "s12-halt", "s12-legcross", "s12-regionslate", "s12-facesunset", "s12-crossbefore",
          "s12-oneframe", "s12-floatend", "s12-tabclip", "s12-typeall"]
CHROMIUM_ONLY = ("g12-scale", "g13-safe", "s7-nogate", "g11-rest", "ru201-inset", "ru195-hasempty", "hc6", "s12-rects")

@phase
def plants_chromium():
    n = 7000
    for p in PLANTS:
        for st in (f"tip-{p}", p):
            item(n, f"plant-chromium-{st}", f"none raw 0 {L}/m12m-plant-{st}.txt env PLANT_ENGINES=chromium bash m12m/plantrun12m.sh {st}"); n += 1

@phase
def plants_webkit():
    lines = []
    for p in PLANTS:
        if p in CHROMIUM_ONLY: continue
        for st in (f"tip-{p}", p):
            lines.append((4, f"plant-{st} none webkit 45 {L}/m12m-plant-{st}.webkit.txt env WK_HELD=1 PLANT_ENGINES=webkit bash m12m/plantrun12m.sh {st}"))
    k = 0
    for f in batches(lines, "wk-plants-m12m", 75):
        item(8600 + k, f"wk-{os.path.basename(f)[:-5]}", f"none raw 0 - {G} --exclusive webkit --timeout 88 -- python3 m12m/wkbatch12m.py {f} >> {L}/m12m-wk.out 2>&1"); k += 1

@phase
def orch5():
    lg = f"{L}/m12m-orch5.log"
    item(8100, "orch5-tip", f"prev raw 0 {L}/m12m-orch5-tip.done {G} --exclusive webkit --timeout 60 -- bash m10/ro/hold10.sh http://127.0.0.1:5591 m12m-tip 12 >> {lg} 2>&1 && date > {L}/m12m-orch5-tip.done")
    # the control: RU-38's guard removed (noguard), built to dist-plant and read the same way, 6 reps
    item(8101, "orch5-noguard", f"none raw 0 {L}/m12m-orch5-noguard.done bash m12m/buildplant12m.sh noguard >> {lg} 2>&1 && bash m10/serve10.sh pprev start >> {lg} 2>&1 && {G} --exclusive webkit --timeout 60 -- bash m10/ro/hold10.sh http://127.0.0.1:5592 m12m-noguard 6 >> {lg} 2>&1 && date > {L}/m12m-orch5-noguard.done; bash m10/serve10.sh pprev stop >> {lg} 2>&1; rm -rf {T}/dist-plant")
    # RU-280's plant: the root's parent observation back (s12-parent), ro-loop and `:1319` on its harness pages, both engines
    item(8102, "s12-parent-build", f"none raw 0 {L}/m12m-s12-parent-build.done CLEAN_REF={REF} bash m12m/build12m.sh s12-parent hpages >> {lg} 2>&1 && date > {L}/m12m-s12-parent-build.done")
    item(8103, "s12-parent-chromium", f"none raw 0 {L}/m12-spec/s12-parent.chromium.ro-loop.json {G} --timeout 40 -- bash -c 'bash m12/spec12.sh s12-parent 5601 chromium ro-loop playwright.config.ts ro-loop.spec.ts; bash m12/spec12.sh s12-parent 5601 chromium l1-1319 playwright.config.ts release-10-1-5.spec.ts \"l1 a cap lifted under a run scrolled\"' >> {lg} 2>&1")
    item(8104, "s12-parent-webkit", f"none raw 0 {L}/m12-spec/s12-parent.webkit.ro-loop.json {G} --exclusive webkit --timeout 40 -- bash -c 'bash m12/spec12.sh s12-parent 5601 webkit ro-loop ro-loop.config.ts ro-loop.spec.ts; bash m12/spec12.sh s12-parent 5601 webkit l1-1319 webkit-2287.config.ts release-10-1-5.spec.ts \"l1 a cap lifted under a run scrolled\"' >> {lg} 2>&1")
    for e, c1, c2, fl in (("chromium", "playwright.config.ts", "playwright.config.ts", ""), ("webkit", "webkit-2287.config.ts", "ro-loop.config.ts", "--exclusive webkit ")):
        item(8105 if e == "chromium" else 8106, f"tip-spec-{e}", f"none raw 0 {L}/m12-spec/tip.{e}.m12m-ro-loop.json {G} {fl}--timeout 40 -- bash -c 'bash m12/spec12.sh tip 5601 {e} m12m-ro-loop {c2} ro-loop.spec.ts; bash m12/spec12.sh tip 5601 {e} m12m-l1-1319 {c1} release-10-1-5.spec.ts \"l1 a cap lifted under a run scrolled\"' >> {lg} 2>&1")
    item(8107, "s12-parent-clean", f"none light 5 - rm -rf {T}/hdist-s12-parent")

@phase
def end():
    open(os.path.join(SP, "END"), "w").write("end\n")

if __name__ == "__main__":
    for p in sys.argv[1:]:
        PH[p]()
        print("queued", p)
    print(len([f for f in os.listdir(SP) if f.endswith(".item")]), "items in the spool")
