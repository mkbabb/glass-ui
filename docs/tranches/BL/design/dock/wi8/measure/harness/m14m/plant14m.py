# plant14m.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-14 part M's plants on the fourteenth
# tip (ae083394b, src af64079e0's: S1 to S7 over the thirteenth), laid in .s13-tree. m14/plant14.py's table (m13m's and part
# H's) and its apply and revert (exact replacements, the touched files kept in <tree>/.m13m-orig.json, written back on revert;
# nothing removed), with:
#   - the plants S's cures moved, re-anchored here with the same behaviour put in (each says so);
#   - one `s14-` plant per cure of part S, the cure's own hunks put back the other way (m13m/hunks13m.py), so each clause
#     the cure answers has a plant on this build; a hunk whose context a later commit of S changed (S5's comments) is
#     fitted by trimming its context lines, from the outside in, until its old text occurs once (FIT entries only);
#   - RU-428's G-14 plants (the specs' own pages put back), RU-414's (Format without `active` on the measure's action row)
#     and RU-425's README plant (names14 --plant-readme, not a file plant).
import importlib.util, io, contextlib, json, os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(H, "m13m"))
from hunks13m import hunks
_argv = sys.argv; sys.argv = [_argv[0], "-", "none"]
_spec = importlib.util.spec_from_file_location("plant14", os.path.join(H, "m14", "plant14.py")); _m = importlib.util.module_from_spec(_spec)
with contextlib.redirect_stdout(io.StringIO()):
    try: _spec.loader.exec_module(_m)
    except SystemExit: pass
sys.argv = _argv
P = _m.P
FIT = set()
def add(name, desc, edits, fit=False):
    P[name] = (desc, edits)
    if fit: FIT.add(name)
def back(commit, idx, path="src"):
    hs = hunks(commit, path)
    return [(hs[i][0], hs[i][1], hs[i][2]) for i in idx]
D = "src/components/dock/"
BODY, GD, ST, CI = D + "composables/useDockBody.ts", D + "GlassDock.vue", D + "composables/useDockState.ts", D + "composables/useDockClickIntegrity.ts"
DCSS, AL = D + "styles/dock.css", D + "styles/adaptive-legibility.css"

# ---- re-anchored on ae083394b ------------------------------------------------------------------------------------------
ACT = "        --dock-control-active-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) var(--_dock-current-step, 10%), transparent);\n"
HOV = "        --dock-control-hover-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) var(--dock-hover-step), transparent);\n"
add("g15-baked", "G-15 / RU-56: the dock's own-ink fills removed inside the dock, the :root-baked plates there [re-anchored on ae083394b: S3's current step token]", [
    (DCSS, HOV + ACT + "        --glass-capsule-fill: var(--dock-control-active-bg);\n", "")])
add("g15-onestep", "G-15 (RU-68): the current step set equal to the hover step [re-anchored on ae083394b: S3's current step token]", [
    (DCSS, ACT, "        --dock-control-active-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) var(--dock-hover-step), transparent);\n")])
add("ru127-hold", "RU-127 plant (S5's crossing taken back): R-2's rest holds the imperative pair under restsOpen [re-anchored on ae083394b: expand()'s pinned arm is gone (RU-407), so collapse()'s half alone]", [
    (ST, "    function collapse() {\n        if (getAlwaysExpanded()) {", "    function collapse() {\n        if (isQuiet()) {")])
add("s13-race", "RU-348 (S4): the capsule's race mark set only on a hover's flip again (8ae5c93d2's !flipByPress) [re-anchored on ae083394b: S2's pointerAtTouch kept]", [
    (CI, '        markRace(!pointerAtTouch && rootEl.value?.hasAttribute("data-capsule") === true);', '        markRace(!flipByPress && !pointerAtTouch && rootEl.value?.hasAttribute("data-capsule") === true);')])
add("s13-waits", "RU-355 (S4): every open waits the idle window again, and expand() arms none (a53c70d69's state hunks) [fitted on ae083394b: S2 took expand()'s pinned arm out]", back("a53c70d69", list(range(6, 17))), fit=True)
# s13-b: B out on ae083394b (cb1fa0c0f's hunk, with S1's re-read inside it): the B block and the watch's B lines removed.
def _s13b(tree):
    s = open(os.path.join(tree, GD)).read()
    a = s.index("/* A DOCK IN A ROW.")
    z = s.index("onBeforeUnmount(() => overRo?.disconnect());\n") + len("onBeforeUnmount(() => overRo?.disconnect());\n")
    w0 = ("        const el = dockEl.value;\n        if (el && over?.side) for (const k of [\"z-index\", \"flex-shrink\", \"margin-inline-start\", \"margin-inline-end\"]) el.style.removeProperty(k);\n"
          "        over = null;\n        if (open && el && orientation.value !== \"vertical\") {\n            const cs = getComputedStyle(el);\n"
          "            over = { w: el.getBoundingClientRect().width, s: Number.parseFloat(cs.marginInlineStart) || 0, e: Number.parseFloat(cs.marginInlineEnd) || 0 };\n        }\n")
    return [(GD, s[a:z], ""), (GD, w0, "")]
P["s13-b"] = ("RU-356 (S2): a dock with a sibling in its row grows into its row again, B out (cb1fa0c0f) [re-anchored on ae083394b: S1's re-read goes with B]", "DYN:s13b")
DYN = {"s13b": _s13b}
# s12-floatend's site (the static partner's line) is gone with RU-395's revert (S3): retired, printed so.
P.pop("s12-floatend", None)

# ---- part S's cures put back the other way, one plant each (each its own hunks, fitted where S5 moved a context) --------
add("s14-reread", "RU-384, RU-385 (S1): B's observer no longer has the carrier re-read the root after its margin write (8b19683b3's GlassDock hunk): the tip's held layout", back("8b19683b3", [1]), fit=True)
add("s14-face", "RU-386 (S1): the returning posture face drops its counter-translate at the reversal again (8b19683b3's useDockBody hunks)", back("8b19683b3", [2, 3, 4, 5]), fit=True)
add("s14-long", "RU-388 (S2): a finger's long press opens a capsule dock with the race mark again (1139f2e40's click-integrity hunks): a53c70d69's form", back("1139f2e40", [1, 2, 3, 4]), fit=True)
add("s14-arm", "RU-407 (S2): expand()'s pinned arm back (1139f2e40's useDockState hunk)", back("1139f2e40", [5]), fit=True)
add("s14-capcorner", "RU-389 (S3): the carrier's rest corner read from the root's computed corner again (6ef9c7410's useDockBody hunk)", back("6ef9c7410", [0]), fit=True)
add("s14-mark", "RU-400 (S3): the run's mark on whole-pixel offsets again (6ef9c7410's useDockRunMark hunks)", back("6ef9c7410", [1, 2]), fit=True)
add("s14-static", "RU-395 (S3): RU-254's static partner back in its three places (6ef9c7410's hunks): the thirteenth tip's line", back("6ef9c7410", [3, 7, 8]), fit=True)
add("s14-lists", "RU-394 (S3): box-shadow out of the tab's and the triggers' transition lists again (6ef9c7410's hunks)", back("6ef9c7410", [4, 5, 6]), fit=True)
add("s14-darkstep", "RU-382 (S3): the dark current step's 5 % out, so dark takes 10 % again (6ef9c7410's dock.css hunk): the thirteenth tip's step", back("6ef9c7410", [10]), fit=True)
add("s14-toggle", "RU-393 (S4): the toggle's colour on the bare class and at today's tone again (a89538635's dark-mode-toggle.css hunk)", back("a89538635", [0]), fit=True)
add("s14-landing", "RU-396 (S4): the selection indicator's two-frame landing back (a89538635's useSelectionIndicator hunk, b9383313f's form)", back("a89538635", [1]), fit=True)
add("s14-ids", "RU-397 (S5): one comment line's wave id put back (4783d587d's hunk: GlassDock.vue's carrier comment)", back("4783d587d", [10]), fit=True)
# RU-428's G-14 plants: the specs' own pages put back (each test restatement or the test page as it read on the thirteenth)
add("s14-2615", "RU-392 (S6): release-10-1-5's O-159 reads the README's single idle window again (7798dd192's hunk): RED on the README by cause", back("7798dd192", [0], "tests-visual"), fit=True)
add("s14-o1", "RU-392 (S6): release-11-0-1's o1 pair on a page that names no shape again (74fcf5802's hunks)", back("74fcf5802", [0, 1], "tests-visual"), fit=True)
add("s14-1405", "RU-428: the radius page's active trigger given the control corner (8 px) in place of half its block", [
    ("tests-visual/release-11-0-2/radius-harness.html", "</head>", "<style>.radius-dock [data-seat='trigger-active'] { border-radius: 8px !important; }</style>\n</head>")])
# RU-414: Format without `active` in the measure's action row (the composition the harness copies from the demo's story)
add("s14-format", "RU-414: the action row's Format passes aria-pressed alone again (the measure's composition, as the thirteenth's demo)", [
    ("demo/__anim/mounts/comp/action-row.stage.vue", '<DockControl shape="tab" :active="formatted" :aria-pressed="formatted" @click="formatted = !formatted">', '<DockControl shape="tab" :aria-pressed="formatted" @click="formatted = !formatted">')])

def _fit(text, old, new):
    """Trim the shared context lines of a hunk (outside in) until `old` occurs once in `text`."""
    if text.count(old) == 1: return old, new
    ol, nl = old.splitlines(keepends=True), new.splitlines(keepends=True)
    pre = 0
    while pre < min(len(ol), len(nl)) and ol[pre] == nl[pre]: pre += 1
    suf = 0
    while suf < min(len(ol), len(nl)) - pre and ol[-1 - suf] == nl[-1 - suf]: suf += 1
    for cut in range(1, pre + suf + 1):
        for a in range(0, min(cut, pre) + 1):
            b = cut - a
            if b > suf: continue
            o2 = "".join(ol[a:len(ol) - b]); n2 = "".join(nl[a:len(nl) - b])
            if o2 and text.count(o2) == 1: return o2, n2
    return old, new

def stage(tree, names):
    files, bad = {}, []
    for n in names:
        if n not in P: bad.append(f"no plant {n}"); continue
        edits = P[n][1]
        if isinstance(edits, str) and edits.startswith("DYN:"):
            try: edits = DYN[edits[4:]](tree)
            except Exception as e: bad.append(f"{n}: {e}"); continue
        for f, old, new in edits:
            s = files.get(f)
            if s is None:
                try: s = open(os.path.join(tree, f)).read()
                except FileNotFoundError: bad.append(f"{n}: {f}: no file"); continue
            if old is None: files[f] = s + new; continue
            if n in FIT: old, new = _fit(s, old, new)
            k = s.count(old)
            if k != 1: bad.append(f"{n}: {f}: {k} matches for {old[:60]!r}"); continue
            files[f] = s.replace(old, new)
    return files, bad

if __name__ == "__main__":
    tree, name, act = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else "list")
    if act == "list" or name == "-":
        print(json.dumps({k: v[0] for k, v in P.items()}, indent=1)); sys.exit(0)
    names = name.split("+"); rec = os.path.join(tree, ".m13m-orig.json")
    held = json.load(open(rec)) if os.path.exists(rec) and os.path.getsize(rec) > 2 else {}
    if act in ("check", "apply"):
        if act == "apply" and held: sys.exit(f"a plant is applied already: {held.get('name')}")
        files, bad = stage(tree, names)
        if act == "check" or bad:
            print(("OK   " if not bad else "BAD  ") + name + ("" if not bad else "  " + " | ".join(bad))); sys.exit(1 if bad else 0)
        json.dump({"name": name, "files": {f: open(os.path.join(tree, f)).read() for f in files}}, open(rec, "w"))
        for f, s in files.items(): open(os.path.join(tree, f), "w").write(s)
        print("applied", name, "-", " | ".join(P[n][0] for n in names))
    elif act == "revert":
        if not held: print("nothing applied"); sys.exit(0)
        if held.get("name") != name: print(f"note: the applied plant is {held.get('name')}, reverted")
        for f, s in held["files"].items(): open(os.path.join(tree, f), "w").write(s)
        open(rec, "w").write("{}")
        print("reverted", held.get("name"))
