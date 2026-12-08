# items10m.py <phase>...: MEASURE-10 part M's queue items (RULINGS-9's tenth-pass order, item M: one whole measure on one
# build of the final tip), written into m10m/q/spool for m10m/runq10m.py (one file per item; the number orders them).
# The one tree is .m10-tip, a `git archive` of fd6dc77cc without docs/ with the measure's pages laid in (m10/tree10.sh
# pages), built once into dist-m10 (m10/buildtip10.sh m10m: VITE_DOCK_HOLD=1, source maps) and served by `prev` on 5591.
# Its dev server (`plant`, 5594) reads the same src live and carries the plants, the dev-page cells and G-14. `pprev`
# (5592) serves a planted build, deleted when its cells are read; `base` (5593) serves v11.0.2's page (m10m/base10m.sh).
# Tag `m10m` throughout: rows in rows/m10m, logs named with `m10m`. WebKit runs go in batches through m10/wkbatch10.py
# (one `guarded --exclusive webkit` run each: the display held awake, the row clock asserted, the start load read).
# The order is the gates' order of consequence, so a guard refusal cuts the least.
import os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
REF = "fd6dc77cc"
T = W + "/.m10-tip"
Q = os.path.join(H, "m10m", "q", os.environ.get("M10M_RUN", "spool"))   # M10M_RUN names a fresh spool and its batch files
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
        if f.endswith(".json"): pick[f] = f"scenarios-m10/{f}"   # the tenth's copies win
    for s in ("p3-region-fine", "p3-fold-wide-dark", "p3-fold-wide-coarse"):
        for d in ("scenarios-m10", "scenarios-m9", "scenarios-m6", "scenarios-m5", "scenarios-m3"):
            if os.path.exists(os.path.join(H, d, s + ".json")): pick.setdefault(s + ".json", f"{d}/{s}.json"); break
    return [pick[k] for k in sorted(pick)]

@phase
def setup():
    item(1, "tree", f"none light 10 {L}/m10m-tip.sha {H}/m10/tree10.sh {REF} {T} pages > {H}/{L}/m10m-tip.sha.part 2>&1 && bash {H}/m10/g14/sync10.sh >> {H}/{L}/m10m-tip.sha.part 2>&1 && git -C {W} rev-parse HEAD >> {H}/{L}/m10m-tip.sha.part && git -C {W} log -1 --format=%H -- src >> {H}/{L}/m10m-tip.sha.part && python3 {H}/pm/clean.py {T} >> {H}/{L}/m10m-tip.sha.part 2>&1 && mv {H}/{L}/m10m-tip.sha.part {H}/{L}/m10m-tip.sha")
    item(2, "build", f"none raw 0 {T}/dist-m10/.m10m rm -f {T}/dist-m10/.m10m; bash m10/serve10.sh prev stop > /dev/null 2>&1; bash m10/buildtip10.sh m10m && grep -l 'dock:reread' {T}/dist-m10/assets/*.js > /dev/null && date > {T}/dist-m10/.m10m")
    item(3, "budget", f"none light 15 {L}/m10m-lines.txt node m7/names.mjs v11.1.0 {REF} > {L}/m10m-names.txt 2>&1; GROWTH_TIP={REF} python3 m10/growth10.py {L}/m10m-growth.txt > /dev/null 2>&1; APPGREP_OUT={H}/{L}/m10m-appgrep.txt node pm/appgrep.mjs > {L}/m10m-appgrep.out 2>&1; node s8/codelines.mjs v11.1.0 {REF} --files > {L}/m10m-lines-files.txt 2>&1; {{ node s8/codelines.mjs v11.0.2 v11.1.0 {REF}; m7/lines.sh v11.0.2 v11.1.0 {REF}; }} > {L}/m10m-lines.txt 2>&1")
    item(4, "g16-cand", f"none raw 0 {L}/pm-g16-m10m-cand.json pm/g16fix.sh {REF} {T} m10m-cand > {L}/m10m-g16-run.log 2>&1")
    item(5, "g16-unused", f"none raw 0 {L}/pm-g16-m10m-unused.json pm/g16fix.sh {REF} {T} m10m-unused unused >> {L}/m10m-g16-run.log 2>&1")
    item(6, "g16-used", f"none raw 0 {L}/pm-g16-m10m-used.json pm/g16fix.sh {REF} {T} m10m-used used >> {L}/m10m-g16-run.log 2>&1")
    item(7, "pages-again", f"none light 5 - {H}/m10/pages10.sh {T} > /dev/null && bash {H}/m10/g14/sync10.sh > /dev/null && python3 {H}/pm/clean.py {T} > {H}/{L}/m10m-tip-after-g16.txt 2>&1")
    item(8, "base", f"none raw 0 {W}/.v11.0.2/dist-base/.m10m bash m10m/base10m.sh")

def cells(E):
    lg = f"{L}/m10m-cells-{E}.log"
    c = [
        # the tenth's own cells (parts H and S), on the one build
        ("cells10", "prev", f"{L}/m10-cells-m10m.{E}.json", f"node m10/cells10.mjs 5591 m10m --engine {E}"),
        ("cells10-hc1live", "prev", f"{L}/m10-cells-m10m-hc1live.{E}.json", f"node m10/cells10.mjs 5591 m10m-hc1live --engine {E} --only hc1 --q '&reserve=live'"),
        ("face10", "prev", f"{L}/m10-face-m10m.{E}.json", f"node m10/face10.mjs 5591 m10m --engine {E}"),
        ("adds10", "prev", f"{L}/m10-adds-m10m.{E}.json", f"node m10/adds10.mjs 5591 m10m --engine {E}"),
        ("level10", "prev", f"{L}/m10-level-m10m.{E}.json", f"node m10/level10.mjs 5591 m10m --engine {E}"),
        ("mark10", "prev", f"{L}/m10-mark-m10m.{E}.json", f"node m10/mark10.mjs 5591 m10m --engine {E}"),
        ("corner10", "prev", f"{L}/m10-corner-m10m.{E}.json", f"node m10/corner10.mjs 5591 5594 m10m --engine {E}"),
        ("cause10", "prev", f"{L}/m10-cause-m10m.{E}.json", f"node m10/cause10.mjs 5591 m10m --engine {E} --only ha,atlas,ring,seg"),
        ("s1cells10", "prev", f"{L}/s10-cells-m10m.{E}.json", f"node s10/s1cells10.mjs 5591 m10m --engine {E} --only ring,pad,fit"),
        ("cells610", "prev", f"{L}/m4-cells.m10m.{E}.json", f"node m10/cells610.mjs 5591 m10m --engine {E}"),
        # the ninth's and eighth's cells, read again on this build
        ("h1", "prev", f"{L}/m9-h1.m10m.{E}.json", f"node m9/h1.mjs 5591 m10m --engine {E}"),
        ("corner8", "prev", f"{L}/s8-corner-m10m.{E}.dark.json", f"node s8/corner8.mjs 5591 m10m --engine {E} --scheme light --cells w-card,w-rounded,w-pill; node s8/corner8.mjs 5591 m10m --engine {E} --scheme dark --cells w-card,w-rounded,w-pill"),
        ("atlas9", "prev", f"{L}/m9-atlas.m10m.{E}.json", f"node m9/atlas9.mjs 5591 m10m --engine {E}"),
        ("atlas8", "prev", f"{L}/m8-atlas-m10m.{E}.json", f"node m8/atlas8.mjs 5591 m10m --engine {E}"),
        ("g13b", "prev", f"{L}/m9-g13b.m10m.{E}.json", f"node m9/g13b.mjs 5591 m10m --engine {E}"),
        ("veil9", "prev", f"{L}/m9-veil.m10m.{E}.json", f"node m9/veil9.mjs 5591 m10m --engine {E}"),
        ("blur9", "prev", f"{L}/m9-blur.m10m.{E}.json", f"node m9/blur9.mjs 5591 m10m --engine {E}"),
        ("seg9", "prev", f"{L}/s9-seg-m10m.{E}.json", f"node s9/seg9.mjs 5591 m10m --engine {E}"),
        ("trig9", "prev", f"{L}/s9-trig-m10m.{E}.json", f"node s9/trig9.mjs 5591 m10m --engine {E}"),
        ("level9", "prev", f"{L}/s8-level-m10m.{E}.json", f"node s9/level9.mjs 5591 m10m --engine {E}"),
        ("marks9", "prev", f"{L}/s9-marks-m10m.{E}.json", f"node s9/marks9.mjs 5591 m10m --engine {E}"),
        ("nofill9", "prev", f"{L}/m9-nofill.m10m.{E}.json", f"node m9/nofill9.mjs 5591 m10m --engine {E}"),
        ("nofill9-base", "base", f"{L}/m9-nofill.m10m-v11.0.2.{E}.json", f"node m9/nofill9.mjs 5593 m10m-v11.0.2 --engine {E}"),
        ("clock2", "prev", f"{L}/clock2.m10m.{E}.json", f"node clock2.mjs 5591 m10m --engine {E}"),
        ("g13", "prev", f"{L}/g13-m10m.{E}.json", f"env LOG_TAG=m10m node g13.mjs 5591 --engine {E}"),
        ("g7", "prev", f"{L}/g7-m10m.{E}.json", f"env LOG_TAG=m10m node g7.mjs 5591 --engine {E}"),
        ("g8", "prev", f"{L}/g8-m10m.{E}.json", f"env LOG_TAG=m10m node g8.mjs 5591 --engine {E}"),
        ("c2", "prev", f"{L}/c2.m10m.{E}.json", f"node c2.mjs 5591 m10m --engine {E}"),
        ("census8", "prev", f"{L}/m8-census-m10m.{E}.json", f"node m8/census8.mjs 5591 m10m --engine {E}"),
        ("comp58", "prev", f"{L}/m7-comp58-m10m.{E}.json", f"node m7/comp58.mjs 5591 m10m --engine {E}"),
        ("fit7", "prev", f"{L}/m7-fit-m10m.{E}.json", f"node m7/fit7.mjs 5591 m10m --engine {E}"),
        ("trig8", "prev", f"{L}/m8-trig-m10m.{E}.json", f"node m8/trig8.mjs 5591 m10m --engine {E}"),
        ("mark8", "prev", f"{L}/s8-mark-m10m.{E}.json", f"node s8/mark8.mjs 5591 m10m --engine {E}"),
        ("cross8", "prev", f"{L}/m8-cross-m10m.{E}.json", f"node m8/cross8.mjs 5591 m10m --engine {E}"),
        ("fold8b", "prev", f"{L}/s8-fold-m10m.{E}.json", f"node s8/fold8b.mjs 5591 m10m --engine {E}"),
        # the dev page cells: the spec's rail harness and atlas's head row (the page's &reserve=1 form), no plant
        ("rail9", "plant", f"{L}/m9-rail.m10m.{E}.json", f"node m9/rail9.mjs 5594 m10m --engine {E}"),
        ("atlashead", "plant", f"{L}/m9m-atlashead-m10m.{E}.json", f"node m9m/atlashead.mjs 5594 m10m --engine {E}"),
    ]
    ink = [(f"ink-p{i+1}", "prev", f"{L}/m9-ink-m10m-p{i+1}.{E}.json", f"node m9/ink9.mjs 5591 m10m-p{i+1} --engine {E} --pages {g} --grounds " + ("field,flat,grid,daraksha" if E == "chromium" else "field,flat") + f" --base {L}/m8-ink-base.{E}.json") for i, g in enumerate(INKPAGES)]
    ink += [(f"ink-cstep{s}", "prev", f"{L}/m9-ink-m10m-cstep{s}.{E}.json", f"node m9/ink9.mjs 5591 m10m-cstep{s} --engine {E} --pages nav,dials --grounds field --cstep {s}") for s in (8, 9)]
    return [(n, s, d, f"./m10/at10.sh m10m-{n}.{E} {cmd} >> {lg} 2>&1") for n, s, d, cmd in c + ink]

@phase
def cells_chromium():
    for k, (name, srv, done, cmd) in enumerate(cells("chromium")):
        item(100 + k, f"cell-chromium-{name}", f"{srv} chromium 30 {done} {cmd}")

def probes(E):
    out = []
    for s in scenarios():
        name = os.path.basename(s)[:-5]
        out.append((f"probe-{name}", "prev", f"../rows/m10m/{name}.wi8.{E}.*.rows.json*", f"./m10/at10.sh m10m-probe-{name}.{E} node probe.mjs {W} dock-wi8 {s} --port 5591 --engine {E} --out ../rows/m10m --no-strip >> {L}/m10m-probe-{E}.log 2>&1"))
    return out

@phase
def probes_chromium():
    for k, (name, srv, done, cmd) in enumerate(probes("chromium")):
        item(1000 + k, f"probe-chromium-{name[6:]}", f"{srv} chromium 12 {done} {cmd}")
    for k in range(1, 21):
        item(1400 + k, f"r30-chromium-{k:02d}", f"prev chromium 6 ../rows/m10m-r30/{k}/p3-swap-return-30.wi8.chromium.*.rows.json* echo '== run {k}' $(sysctl -n vm.loadavg) >> {L}/m10m-r30-run-chromium.log; ./m10/at10.sh m10m-r30-{k}.chromium node probe.mjs {W} dock-wi8 scenarios-m3/p3-swap-return-30.json --port 5591 --engine chromium --out ../rows/m10m-r30/{k} --no-strip 2>&1 | cut -c1-200 >> {L}/m10m-r30-run-chromium.log")

@phase
def gpu():
    # G-11 by trace on the GPU lane (--cpu-cores 0; ANGLE Metal, the renderer string in the log): hard cell 7's form at 1x
    # once and 4x five times on the build, then RU-128's plant (S4's guard taken back) and s7-nogate, each built to
    # dist-plant, read on 5592 and deleted; hard7sum10 over the three and the stacks mapped; then the many-dock first frame
    # and the idle-fold page's writer on the dev server.
    lg = f"{L}/m10m-gpu.log"
    item(2000, "cost-tip", f"prev gpu 40 {L}/m10-cost.m10m.chromium.json ./m10/at10.sh m10m-cost.gpu node m10/cost10.mjs 5591 m10m --cells w-pill,w-flow,w-ctl,w-seat >> {lg} 2>&1")
    for k, p in enumerate(("ru128-out", "s7-nogate")):
        item(2001 + k, f"cost-{p}", f"none raw 0 {L}/m10-cost.m10m-{p}.chromium.json bash m10/buildplant10.sh {p} >> {lg} 2>&1 && bash m10/serve10.sh pprev start >> {lg} 2>&1 && {G} --cpu-cores 0 --timeout 40 -- ./m10/at10.sh m10m-cost-{p}.gpu node m10/cost10.mjs 5592 m10m-{p} --cells w-pill,w-flow,w-ctl,w-seat >> {lg} 2>&1; bash m10/serve10.sh pprev stop > /dev/null 2>&1; rm -rf {T}/dist-plant; echo \"$(date '+%F %T') m10m: removed dist-plant ({p}) after its cost cells\" >> {L}/m10-disk.log")
    item(2003, "hard7", f"none light 10 {L}/m10m-hard7.txt node m10/hard7sum10.mjs m10m m10m-ru128-out m10m-s7-nogate > {L}/m10m-hard7.txt 2>&1; node m10/g11stacks10.mjs m10m {T}/dist-m10 1x > {L}/m10m-g11stacks-1x.txt 2>&1; node m10/g11stacks10.mjs m10m {T}/dist-m10 4x > {L}/m10m-g11stacks-4x.txt 2>&1")
    item(2004, "trace-docks18", f"plant gpu 12 {L}/m9-trace-m10m-docks18.json ./m10/at10.sh m10m-docks18.gpu node m9/trace9.mjs 5594 m10m-docks18 --mode docks --n 18 >> {lg} 2>&1")
    item(2005, "trace-docks10", f"plant gpu 12 {L}/m9-trace-m10m-docks10.json ./m10/at10.sh m10m-docks10.gpu node m9/trace9.mjs 5594 m10m-docks10 --mode docks --n 10 >> {lg} 2>&1")
    item(2006, "trace-idle", f"plant chromium 20 {L}/m9-trace-m10m-idle.json ./m10/at10.sh m10m-idle.chromium node m9/trace9.mjs 5594 m10m-idle --mode idle >> {lg} 2>&1")
    item(2007, "idle9", f"plant chromium 12 {L}/s9-idle-m10m.json ./m10/at10.sh m10m-idle9.chromium node s9/idle9.mjs 5594 m10m >> {lg} 2>&1")

SPECS = ["release-10-1-1", "release-10-1-2", "release-10-1-3", "release-10-1-4", "release-10-1-5", "release-11-0-1", "release-11-0-2", "ro-loop"]
WKCFG = {"release-10-1-1": "webkit-2287", "release-10-1-2": "webkit-2287", "release-11-0-2": "release-11-0-2", "ro-loop": "ro-loop"}
def g14runs(E):
    runs = []
    if E == "chromium":
        for s in SPECS: runs.append((f"m10m-{s}", "playwright.config.ts", "chromium-headless-new,coarse-touch", f"{s}.spec.ts"))
        runs.append(("m10m-11-1-1", "release-11-1-1.config.ts", "chromium-phone,chromium-desktop", ""))
        runs.append(("m10m-g14", "playwright.config.ts", "chromium-headless-new,coarse-touch", "m10-g14.spec.ts"))
    else:
        for s in SPECS: runs.append((f"m10m-{s}", f"{WKCFG.get(s, 'release-11-0-1')}.config.ts", "webkit,webkit-touch", f"{s}.spec.ts"))
        runs.append(("m10m-11-1-1", "release-11-1-1.config.ts", "webkit-phone,webkit-desktop", ""))
        runs.append(("m10m-g14", "m10-g14.config.ts", "webkit,webkit-touch", "m10-g14.spec.ts"))
    return runs

@phase
def g14_chromium():
    for k, (lab, cfg, pr, site) in enumerate(g14runs("chromium")):
        item(2200 + k, f"g14-chromium-{lab}", f"none raw 0 {L}/m10-pw/{lab}.tip.chromium.json bash m10/pw10.sh {lab} tip chromium {cfg} {pr} {site} > {L}/m10m-g14-{lab}.chromium.out 2>&1")

@phase
def g14_webkit():
    for k, (lab, cfg, pr, site) in enumerate(g14runs("webkit")):
        item(3500 + k, f"g14-webkit-{lab}", f"none raw 0 {L}/m10-pw/{lab}.tip.webkit.json bash m10/pw10.sh {lab} tip webkit {cfg} {pr} {site} > {L}/m10m-g14-{lab}.webkit.out 2>&1")

@phase
def units():
    item(2400, "units", f"none raw 0 {L}/s10-m10m-types.log bash s10/units10.sh {REF} m10m > {L}/m10m-units.out 2>&1")

PAGES11 = "nav,pill,pager,dials,chrome,transport,rail,canvas-tools,corner-controls,action-row,figure-tools"
def plate(E, base):
    eng = "" if E == "chromium" else " --engine webkit"; n = base; shots = f"{L}/m10m-q10-shots"; out = []
    for tag, extra in (("q10grid", f"--pages {PAGES11} --grounds grid --schemes dark,light"),
                       ("q10field", f"--pages {PAGES11} --grounds field --schemes dark"),
                       ("q10fieldl", "--pages nav,pill --grounds field --schemes light"),
                       ("q10dar", "--pages nav,pill --grounds daraksha --schemes dark,light")):
        out.append((f"plate-{E}-{tag}", "prev", 60, f"{L}/m8-plate-m10m-{tag}.{E}.json", f"./m10/at10.sh m10m-{tag}.{E} node m8/plate8.mjs 5591 m10m-{tag}{eng} {extra} --shots {shots} --shotpages nav,pill >> {L}/m10m-plate.log 2>&1"))
    for tag, extra in (("today-grid", f"--pages {PAGES11} --grounds grid --schemes dark,light"),
                       ("today-more", "--pages nav,pill --grounds field,daraksha --schemes dark,light")):
        out.append((f"plate-{E}-{tag}", "base", 40, f"{L}/m8-plate-m10m-q10{tag}.{E}.json", f"./m10/at10.sh m10m-q10{tag}.{E} node m8/plate8.mjs 5593 m10m-q10{tag}{eng} --label today --rungs today {extra} --shots {shots} --shotpages nav,pill >> {L}/m10m-plate.log 2>&1"))
    return out

@phase
def plate_chromium():
    for k, (name, srv, mins, done, cmd) in enumerate(plate("chromium", 0)):
        item(2500 + k, name, f"{srv} chromium {mins} {done} {cmd}")

def owner(E):
    o = f"{L}/m10m-owner"
    return [(f"owner-{E}-build", "prev", 40, f"{o}/owner10.build.{E}.json", f"./m10/at10.sh m10m-owner.{E} node m10/owner10.mjs 5591 {o} --engine {E} >> {L}/m10m-owner.log 2>&1"),
            (f"owner-{E}-today", "base", 20, f"{o}/owner10.today.{E}.json", f"./m10/at10.sh m10m-owner-today.{E} node m10/owner10.mjs 5593 {o} --engine {E} --label today --only q21 >> {L}/m10m-owner.log 2>&1")]

@phase
def owner_chromium():
    for k, (name, srv, mins, done, cmd) in enumerate(owner("chromium")):
        item(2600 + k, name, f"{srv} chromium {mins} {done} {cmd}")

# the plants, by the ready list's lines (m10/plantrun10.sh's cells, side cells and judges; PLANT_PFX=m10m names the
# outputs apart from part H's). Each is read with nothing applied (`tip-<plant>`) and planted, on the dev server.
PLANTS = ["g1-linger", "g1-afterseat", "g1-presshold", "g1-lift", "g8-nohold",
          "g2-clock", "g2-curve", "g2-lane", "g4-ghost", "s6-words", "fill1", "g3-hold", "g3-return",
          "g6-flow", "g6-overflow", "s6-nogate", "g7-provide", "g8-hold", "g8-exempt", "touchcure", "g9-scope", "g9-three", "g10-rm", "g12-scale",
          "g13-shown", "facerule", "ru140-out", "g13-safe", "g13-tabsvg", "iconword", "g13-trigseat", "s5-tab38", "s5-trigrun", "s5-ctlglyph",
          "g15-baked", "g15-onestep", "s4-cureqhover", "s4-toggle08", "dark", "s3-nodark", "s3-moresel",
          "xf-outguard", "mark", "g4-openseat", "ru127-hold", "hc3", "hc6", "g4-scroll", "g4-snap2", "g2-touch", "g2-rim", "g2-facehalf", "g2-nocut"]
TIPREAD = set(PLANTS)

@phase
def plants_chromium():
    n = 7000
    for p in PLANTS:
        for st in (f"tip-{p}", p):
            item(n, f"plant-chromium-{st}", f"plant raw 0 {L}/m10m-plant-{st}.txt env PLANT_PFX=m10m PLANT_ENGINES=chromium bash m10/plantrun10.sh {st}"); n += 1

# WebKit batches (m10/wkbatch10.py list lines: <name> <server> <engine> <minutes> <done-glob> <command...>)
def wkline(name, srv, mins, done, cmd):
    return f"{name} {srv} webkit {mins} {done} {G} --timeout {mins} -- {cmd}"

# A batch item runs once (done `-`): a WebKit probe cell is void by its row clock (RU-150) and never reads, so the batch,
# which takes each item twice itself, never writes its .done; the queue does not take it again. What a batch leaves
# unread is listed from logs/m10-q.log and queued again by hand if the guard cut it.
def batches(lines, prefix, per=70):
    """Lines into batch files of about <per> minutes each; returns the files."""
    out, cur, t = [], [], 0
    for mins, line in lines:
        if cur and t + mins > per: out.append(cur); cur, t = [], 0
        cur.append(line); t += mins
    if cur: out.append(cur)
    files = []
    for i, b in enumerate(out):
        f = os.path.join(BQ, f"{prefix}-{i+1:02d}.list")
        open(f, "w").write("# MEASURE-10 part M, WebKit 2287 batch (m10/wkbatch10.py)\n" + "\n".join(b) + "\n"); files.append(f)
    return files

@phase
def webkit():
    E = "webkit"; lines = []
    for name, srv, done, cmd in cells(E):
        if name in ("ink-cstep8", "ink-cstep9", "corner8", "atlas8", "comp58", "cross8"): mins = 15
        else: mins = 12
        if name.startswith("ink-p"): mins = 25
        lines.append((mins, wkline(f"cell-{name}", srv, mins, done, cmd)))
    for name, srv, done, cmd in probes(E):
        lines.append((2, wkline(name, srv, 10, done, cmd)))
    for name, srv, mins, done, cmd in plate(E, 0) + owner(E):
        if srv == "base" and "owner" not in name: continue   # the today rungs are Chromium's strip; WebKit reads the build
        lines.append((mins // 2, wkline(name, srv, mins, done, cmd)))
    k = 0
    for f in batches(lines, "wk-m10m", 75):
        item(3000 + k, f"wk-{os.path.basename(f)[:-5]}", f"none raw 0 - {G} --exclusive webkit --timeout 88 -- python3 m10/wkbatch10.py {f} >> {L}/m10m-wk.out 2>&1"); k += 1
    # the return run twenty times (r30b10.sh: one guarded --exclusive webkit run of its own)
    item(3090, "r30-webkit", f"none raw 0 {L}/m10-r30b-m10m.webkit.txt env R30B_TAG=m10m bash m10/r30b10.sh tip webkit 20 >> {L}/m10m-wk.out 2>&1")

@phase
def plants_webkit():
    lines = []
    for p in PLANTS:
        if p in ("g12-scale", "g13-safe", "s7-nogate", "g11-rest"): continue   # Chromium's alone (the tree's src; the safe area; the trace)
        for st in (f"tip-{p}", p):
            lines.append((8, f"plant-{st} plant webkit 45 {L}/m10m-plant-{st}.webkit.txt env WK_HELD=1 PLANT_PFX=m10m PLANT_ENGINES=webkit bash m10/plantrun10.sh {st}"))
    k = 0
    for f in batches(lines, "wk-plants-m10m", 75):
        item(7600 + k, f"wk-{os.path.basename(f)[:-5]}", f"none raw 0 - {G} --exclusive webkit --timeout 88 -- python3 m10/wkbatch10.py {f} >> {L}/m10m-wk.out 2>&1"); k += 1

@phase
def orch5():
    # ORCH line 5's WebKit leg (RU-123): hold10.sh against the build's preview (the witness row, the baselines printed),
    # then the control: RU-38's guard removed (plant noguard) built to dist-plant and read the same way; roattr10 on
    # ro-loop's unfold cell on the dev server, tip and control.
    lg = f"{L}/m10m-orch5.log"
    item(3100, "orch5-tip", f"prev raw 0 {L}/m10m-orch5-tip.done {G} --exclusive webkit --timeout 60 -- bash m10/ro/hold10.sh http://127.0.0.1:5591 m10m-tip >> {lg} 2>&1 && date > {L}/m10m-orch5-tip.done")
    item(3101, "orch5-noguard", f"none raw 0 {L}/m10m-orch5-noguard.done bash m10/buildplant10.sh noguard >> {lg} 2>&1 && bash m10/serve10.sh pprev start >> {lg} 2>&1 && {G} --exclusive webkit --timeout 60 -- bash m10/ro/hold10.sh http://127.0.0.1:5592 m10m-noguard >> {lg} 2>&1 && date > {L}/m10m-orch5-noguard.done; bash m10/serve10.sh pprev stop > /dev/null 2>&1; rm -rf {T}/dist-plant; echo \"$(date '+%F %T') m10m: removed dist-plant (noguard) after the hold rows\" >> {L}/m10-disk.log")
    item(3102, "orch5-roattr-tip", f"plant raw 0 {L}/m10m-roattr-tip.json {G} --exclusive webkit --timeout 30 -- node m10/ro/roattr10.mjs http://127.0.0.1:5594 {L}/m10m-roattr-tip.json 3 webkit-touch >> {lg} 2>&1")
    item(3103, "orch5-roattr-noguard", f"plant raw 0 {L}/m10m-roattr-noguard.json python3 m10/plant10.py {T} noguard apply >> {lg} 2>&1 && sleep 4 && {G} --exclusive webkit --timeout 30 -- node m10/ro/roattr10.mjs http://127.0.0.1:5594 {L}/m10m-roattr-noguard.json 3 webkit-touch >> {lg} 2>&1; python3 m10/plant10.py {T} noguard revert >> {lg} 2>&1; python3 pm/clean.py {T} >> {lg} 2>&1")

# The resume (2026-12-07 after the guard's disk refusal at 19:34:47): the plants this file's first queue left out, written
# into the same spool (M10M_RUN=run1) after its unread items, in the gates' engines.
# - The unit plants g1-frompress and g14-rmclock (plantrun10.sh reads their unit; each against the tip's same unit).
# - G-14's plants by m10/pw10.sh on the dev server, judged against part M's tip runs (m10m-*.tip.*) by m10m/g14p10m.py:
#   g14-lane on `:1551`'s restatement (`release-11-0-2.spec.ts:1605` at fd6dc77cc) and s4-channel on `:810`, in four
#   projects; O-268's plant on the faced `:727` (`m10-g14.spec.ts:114`) in Chromium's two (WebKit has no layout
#   counter); g14-corner on the corner group (the ninth's nine sites, at the same lines on fd6dc77cc) in four.
# - The return run's plant on builds (RU-182): g3-return2 built to dist-plant and read by r30b10.sh, twenty runs in
#   each engine, then dist-plant deleted. The tip's reading is part M's (rows/m10m-r30, m10-r30b-m10m.webkit.txt).
G14SITES = {"g14-lane": "release-11-0-2.spec.ts:1605", "s4-channel": "release-11-0-2.spec.ts:810", "o268": "m10-g14.spec.ts:114",
            "g14-corner": "release-10-1-5.spec.ts:217 release-10-1-5.spec.ts:294 release-10-1-5.spec.ts:318 release-10-1-5.spec.ts:336 release-10-1-5.spec.ts:999 release-11-0-1.spec.ts:105 release-11-0-1.spec.ts:115 release-11-0-1.spec.ts:126 release-11-0-1.spec.ts:142"}
G14WKCFG = {"g14-lane": "m10-g14.config.ts", "s4-channel": "m10-g14.config.ts", "g14-corner": "release-11-0-1.config.ts"}

@phase
def resume_chromium():
    n = 7106
    for p in ("g1-frompress", "g14-rmclock"):
        for st in (f"tip-{p}", p):
            item(n, f"plant-chromium-{st}", f"plant raw 0 {L}/m10m-plant-{st}.txt env PLANT_PFX=m10m PLANT_ENGINES=chromium bash m10/plantrun10.sh {st}"); n += 1
    for p in ("g14-lane", "s4-channel", "o268", "g14-corner"):
        item(n, f"g14p-chromium-{p}", f"none raw 0 {L}/m10-pw/m10m-g14p.{p}.chromium.json bash m10/pw10.sh m10m-g14p {p} chromium playwright.config.ts chromium-headless-new,coarse-touch {G14SITES[p]} > {L}/m10m-g14p-{p}.chromium.out 2>&1"); n += 1
    lg = f"{L}/m10m-r30p.log"
    item(n, "r30p-g3-return2", f"none raw 0 {L}/m10-r30b-m10m-g3-return2.webkit.txt if bash m10/buildplant10.sh g3-return2 >> {lg} 2>&1 && bash m10/serve10.sh pprev start >> {lg} 2>&1; then R30B_TAG=m10m-g3-return2 bash m10/r30b10.sh g3-return2 chromium 20 >> {lg} 2>&1; rc=$?; if [ $rc != 75 ]; then R30B_TAG=m10m-g3-return2 bash m10/r30b10.sh g3-return2 webkit 20 >> {lg} 2>&1; rc=$?; fi; else rc=$?; fi; bash m10/serve10.sh pprev stop > /dev/null 2>&1; rm -rf {T}/dist-plant; echo \"$(date '+%F %T') m10m: removed dist-plant (g3-return2) after the return run's rows\" >> {L}/m10-disk.log; exit $rc")

# hc3 on builds (part H8's form): on the dev server the tip's own fixed edge moves 83.5 px in all four windows, where the
# build reads 0 px (M1), so the plant is read on a planted build (5592) against the tip's build rows (rows/m10m, edge10).
# Chromium on the GPU lane's core count; WebKit under its lock, its rows void by RU-150 and printed.
@phase
def resume_hc3b():
    lg = f"{L}/m10m-hc3b.log"; W_ = W
    pr = lambda e, s: f"node probe.mjs {W_} dock-wi8 scenarios-m10/{s}.json --port 5592 --engine {e} --out ../rows/m10m-plant-hc3b --no-strip 2>&1 | cut -c1-200"
    item(7115, "hc3b", f"none raw 0 {L}/m10m-plant-hc3b.txt if bash m10/buildplant10.sh hc3 >> {lg} 2>&1 && bash m10/serve10.sh pprev start >> {lg} 2>&1; then mkdir -p ../rows/m10m-plant-hc3b; rm -f ../rows/m10m-plant-hc3b/*; {G} --cpu-cores 0 --timeout 20 -- ./m10/at10.sh plant-hc3b.chromium sh -c '{pr('chromium', 'p10-edge-fine')}; {pr('chromium', 'p10-edge-390')}' >> {lg} 2>&1; rc=$?; if [ $rc != 75 ]; then {G} --exclusive webkit --timeout 20 -- ./m10/at10.sh plant-hc3b.webkit sh -c '{pr('webkit', 'p10-edge-fine')}; {pr('webkit', 'p10-edge-390')}' >> {lg} 2>&1; rc=$?; fi; else rc=$?; fi; bash m10/serve10.sh pprev stop > /dev/null 2>&1; rm -rf {T}/dist-plant; echo \"$(date '+%F %T') m10m: removed dist-plant (hc3) after its edge rows\" >> {L}/m10-disk.log; {{ echo '== tip (dist-m10, rows/m10m)'; node m10/edge10.mjs ../rows/m10m/p10-edge-*.chromium.*.rows.json.gz ../rows/m10m/p10-edge-*.webkit.*.json.gz; echo '== hc3 planted build (dist-plant, 5592)'; node m10/edge10.mjs ../rows/m10m-plant-hc3b/*.rows.json; echo '-- the WebKit row clock'; node m10/clock10.mjs ../rows/m10m-plant-hc3b/*.webkit.*.rows.json; }} > {L}/m10m-plant-hc3b.txt 2>&1; exit $rc")

@phase
def resume_webkit():
    n = 7612
    for p in ("g14-lane", "s4-channel", "g14-corner"):
        item(n, f"g14p-webkit-{p}", f"none raw 0 {L}/m10-pw/m10m-g14p.{p}.webkit.json bash m10/pw10.sh m10m-g14p {p} webkit {G14WKCFG[p]} webkit,webkit-touch {G14SITES[p]} > {L}/m10m-g14p-{p}.webkit.out 2>&1"); n += 1

@phase
def end():
    open(os.path.join(SP, "END"), "w").write("end\n")

if __name__ == "__main__":
    for p in sys.argv[1:]:
        PH[p]()
        print("queued", p)
    print(len([f for f in os.listdir(SP) if f.endswith(".item")]), "items in the spool")
