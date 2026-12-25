# plant15mm.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-15 part M's plants on the fifteenth tip
# (42c321015, src cd92c1b31's). m15/plant15m.py's table (m14m/plant14m.py's with part H's p15- plants), its apply and revert, with:
#   - the plants the merges and S.1 to S.9 moved, re-anchored here with the same behaviour put in;
#   - one `s15-` plant per cure of part S, the cure's own hunks put back the other way (m13m/hunks13m.py), or its one term;
#   - s13-b, s14-reread and d14-carrier out: the form they are laid on (B) left with S.2.
import importlib.util, io, contextlib, os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_argv = sys.argv; sys.argv = ["plant15m.py", "-", "list"]
_s = importlib.util.spec_from_file_location("plant15m", os.path.join(H, "m15", "plant15m.py")); N = importlib.util.module_from_spec(_s)
with contextlib.redirect_stdout(io.StringIO()):
    try: _s.loader.exec_module(N)
    except SystemExit: pass
sys.argv = _argv
M = N.M; add, back = M.add, M.back
D = "src/components/dock/"
BODY, GD, RUN, RMARK = D + "composables/useDockBody.ts", D + "GlassDock.vue", D + "composables/useDockRun.ts", D + "composables/useDockRunMark.ts"
DCSS, AL = D + "styles/dock.css", D + "styles/adaptive-legibility.css"
for k in ("s13-b", "s14-reread", "d14-carrier"): M.P.pop(k, None)
# ---- re-anchored on the fifteenth tip ----------------------------------------------------------------------------------
_c = lambda s: s.replace("--radius-md", "--radius-control").replace("(`--radius-control` until the control rung is named)", "(`--radius-control`)")
for k in ("s13-relay", "ru342-floor", "ru342-dock"):
    d, es = M.P[k]; M.P[k] = (d + " [re-anchored: 11.4.0's --radius-control]", [(f, _c(o), _c(n)) for f, o, n in es])
_d, _e = M.P["ru422-nostale"]
add("ru422-nostale", _d + " [re-anchored on S.9's readStale]", [(BODY, "    function readStale(): void {\n        if (raf !== null || travelling) return;\n", "    function readStale(): void {\n        return;\n        if (raf !== null || travelling) return;\n")])
_d, _e = M.P["rex-0f8134cdf"]; add("rex-0f8134cdf", _d + " [its comment line in color-radius.css left as it is]", [x for x in _e if not x[0].endswith("color-radius.css")])
FORCED = "    @media (forced-colors: active) {\n        .glass-dock {\n            --glass-level: 0;\n            --glass-grain-opacity: 0;\n        }\n    }\n"
_d, _e = M.P["s13-forced"]; add("s13-forced", _d + " [re-anchored: 11.4.0's level-0 rule follows it]", [(AL, FORCED, "")] + [x for x in _e if x[0].endswith("a11y-fallback.css")])
add("ru293-g4all", "RU-293 plant (M17): every path that brings a seat to the centre in an open run out [re-anchored on 11.4.1's hold]", [
    (RUN, "        holdSnap(run, true);\n        centreCurrent(true);\n", "        holdSnap(run, true);\n        if (false) centreCurrent(true);\n"),
    (RUN, "        if (Math.abs(to - scrollPos(run)) >= 0.5) (carry?.seat ??", "        if (false && Math.abs(to - scrollPos(run)) >= 0.5) (carry?.seat ??"),
    (RUN, "        return seat ? centreFor(run, seat) : clamped;", "        return seat && false ? centreFor(run, seat) : clamped;"),
    [x for x in M.P["ru293-g4all"][1]][-1]])
add("s13-callback", "RU-341 (S1): the mark's own records reach the run's, the mark's and the carrier's observers again, and followCurrent compares the rendered seat [re-anchored on 11.4.1's run]", [
    (BODY, "                if (recs.every(isMarkRecord)) return;\n", ""),
    (BODY, "import { isMarkRecord, isRunSeat } from", "import { isRunSeat } from"),
    (RUN, "import { isMarkRecord, isRunSeat } from", "import { isRunSeat } from"),
    (RUN, "        declared = declaredSeatOf(run);\n        strayed = false;\n", "        declared = seat;\n        strayed = false;\n"),
    (RUN, "        if (declaredSeatOf(run) === declared) return;\n        const held", "        const held"),
    (RUN, "        holdSnap(run, true);\n        centreCurrent(true);\n", "        holdSnap(run, true);\n        if (currentSeatOf(run) !== declared) centreCurrent(true);\n"),
    (RUN, '(r.type === "childList" && !isMarkRecord(r))', 'r.type === "childList"'),
    (RMARK, "r.target === run && !isMarkRecord(r));", "r.target === run);")])
# ---- part S's cures put back the other way ------------------------------------------------------------------------------
add("s15-stale", "RU-435 (S.9, 1): the carrier's place read again only after a window's resize", [
    (BODY, "        if (raf !== null || travelling) return;\n        const el = root();\n        if (!stale && el && layout) {", "        if (!stale || raf !== null || travelling) return;\n        const el = root();\n        if (!stale && el && layout) {")])
add("s15-rmstep", "RU-472 (S.9, 2): under Reduce Motion a fold or an open eases the plate's edges alone, everything else at its rest at once", [
    (BODY, "new Set<Q>(postureChanged ? quantities() : [...Object.values(edge), capQ]);\n                for (const t of regions.values()) if (t.key !== \"layers\") eased.add(t.x).add(t.y);", "new Set<Q>(Object.values(edge));")])
add("s15-morphing", "RU-473 (S.9, 3): data-morphing set for a change of the seats too", [
    (BODY, '            if (postureTravel) el.setAttribute("data-morphing", "");', '            el.setAttribute("data-morphing", "");')])
add("s15-seam", "RU-469 (S.9, 4): the capsule's length not carried", [
    (BODY, "            capQ.d = capK > 0 && k > 0 ? capQ.d + capK - k : 0;\n", "")])
add("s15-place", "RU-437 (S.4): the segment's mark at its tab's own fractions again", [
    ("src/composables/motion/morph/useSelectionIndicator.ts", "    if (k !== 1) return { origin: 0,", "    if (k !== 0) return { origin: 0,")])
add("s15-inert", "RU-460 (S.6): an inert seat among the arrow keys' stops again", [
    (RUN, '(seat) => isDeclaredSeat(seat) && !seat.hasAttribute("inert")', "(seat) => isDeclaredSeat(seat)")])
add("s15-rest", "RU-456: 11.4.1's rest read once and not waited for (its landing's plant)", [
    (RUN, "        if (owned()) {\n            readRestSoon();\n            return;\n        }", "        if (owned()) return;")])
add("s15-halt", "RU-456 (cd92c1b31): the carrier keeps the halted offset", back("cd92c1b31", [0]), fit=True)
add("s15-opaque", "RU-455: the opaque switch leaves the dock's level as it was", [
    ("src/styles/glass/a11y-fallback.css", ':root[data-glass="opaque"] .glass-dock {\n        --glass-level-dock: 0;', ':root[data-glass="opaque"] .glass-dock-none {\n        --glass-level-dock: 0;'),
    ("src/styles/glass/a11y-fallback.css", "       drops its blur at 0 (dock/styles/adaptive-legibility.css). */\n    --glass-level-dock: 0;", "       drops its blur at 0 (dock/styles/adaptive-legibility.css). */")])
RETIRED = N.RETIRED
if __name__ == "__main__":
    src = open(os.path.join(H, "m14m", "plant14m.py")).read(); main = src[src.index('if __name__ == "__main__":'):]
    exec(compile(main, "plant14m-main", "exec"), M.__dict__ | {"__name__": "__main__"})
