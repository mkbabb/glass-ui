# plant13m.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-13 part M's plants on the
# thirteenth tip (da809e2d1, src d344b45af, laid in .s13-tree). Each plant is a list of exact replacements (file, old,
# new): `apply` writes each `new` where its `old` occurs once, keeping the touched files' contents in
# <tree>/.m13m-orig.json; `revert` writes those contents back and empties that record (no file or tree is removed).
# The table, in order (a later entry of the same name wins):
#   - m12m/plant12m.py's (every earlier pass's plants, the twelfth's re-anchored and its `s12-` cures reverted);
#   - m13/plant13.py's (part H's plants and prototypes, on the twelfth tip);
#   - the ones the thirteenth's source moved, re-anchored here with the same behaviour taken out (each says so);
#   - one `s13-` plant per cure of part S, its own hunks put back the other way (hunks13m.py), so each clause the cure
#     answers has a plant on this build: the behaviour the cure took out put back.
import importlib.util, io, contextlib, json, os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(H, "m13m"))
from hunks13m import hunks
def _load(rel):
    argv = sys.argv; sys.argv = [argv[0], "-", "none"]
    spec = importlib.util.spec_from_file_location(rel.replace("/", "_")[:-3], os.path.join(H, rel)); m = importlib.util.module_from_spec(spec)
    with contextlib.redirect_stdout(io.StringIO()):
        try: spec.loader.exec_module(m)
        except SystemExit: pass
    sys.argv = argv; return m
P = {}
for rel in ("m12m/plant12m.py", "m13/plant13.py"):
    for k, v in _load(rel).P.items():
        try:
            if isinstance(v, tuple) and len(v) == 2 and isinstance(v[1], list) and all(isinstance(e, tuple) and len(e) == 3 for e in v[1]): P[k] = (v[0], list(v[1]))
        except Exception: pass
def add(name, desc, edits): P[name] = (desc, edits)
D = "src/components/dock/"
ST, RUN, BODY, MARK = D + "composables/useDockState.ts", D + "composables/useDockRun.ts", D + "composables/useDockBody.ts", D + "composables/useDockRunMark.ts"
DCSS = D + "styles/dock.css"
def back(commit, idx, path="src"):
    hs = hunks(commit, path)
    return [(hs[i][0], hs[i][1], hs[i][2]) for i in idx]

# ---- re-anchored on da809e2d1 ------------------------------------------------------------------------------------------
LINGER = '        }, byHover ? DOCK_HOVER_LINGER_MS : tokenMs("--dock-linger", collapseDelay));'
add("g1-linger", "G-1 (k) plant: the linger token ignored (master's fixed 3.6 s) [re-anchored on da809e2d1: S4's wait by cause]", [(ST, LINGER, "        }, 3600);")])
add("dwell-half", "RU-221 plant (the dwell row): every wait halved [re-anchored on da809e2d1: S4's wait by cause]", [(ST, LINGER, '        }, (byHover ? DOCK_HOVER_LINGER_MS : tokenMs("--dock-linger", collapseDelay)) / 2);')])
FC = "        holdSnap(run, true);\n        centreCurrent(true);\n"
add("g4-scroll", "G-4 (the open seat changes in a scrolling run): the offset left where it stands [re-anchored on da809e2d1: followCurrent centres nothing]", [(RUN, FC, "        holdSnap(run, true);\n        if (false) centreCurrent(true);\n")])
add("ru293-g4all", "RU-293 plant (M17): every path that centres the current seat in an open run out [re-anchored on da809e2d1]", [
    (RUN, FC, "        holdSnap(run, true);\n        if (false) centreCurrent(true);\n"),
    (RUN, "        if (Math.abs(to - scrollPos(run)) >= 0.5) seatAt(run, to);", "        if (false && Math.abs(to - scrollPos(run)) >= 0.5) seatAt(run, to);"),
    (RUN, "        return seat && !strayed ? centreFor(run, seat) : clamped;", "        return seat && false ? centreFor(run, seat) : clamped;"),
    (RUN, "            engineScroll(run);\n        }\n        reach(seat, ring);\n    }", "            engineScroll(run);\n        }\n        void ring;\n    }")])
SEAT = ("    .glass-dock.shape-rounded {\n        --_dock-seat-corner: max(var(--radius-md), calc(var(--radius-card) - var(--dock-padding-block)));\n    }\n"
        "    .glass-dock.shape-card {\n        --_dock-seat-corner: max(var(--radius-md), calc(var(--dock-card-radius) - var(--dock-padding-block)));\n    }\n")
add("ru342-floor", "RU-342's plant (M7): the seats at the control floor whatever the dock [re-anchored on da809e2d1's relay]", [(DCSS, SEAT,
    "    .glass-dock.shape-rounded {\n        --_dock-seat-corner: var(--radius-md);\n    }\n    .glass-dock.shape-card {\n        --_dock-seat-corner: var(--radius-md);\n    }\n")])
add("ru342-dock", "RU-342's plant (M7): the seats at the dock's own corner, not less its padding [re-anchored on da809e2d1's relay]", [(DCSS, SEAT,
    "    .glass-dock.shape-rounded {\n        --_dock-seat-corner: var(--radius-card);\n    }\n    .glass-dock.shape-card {\n        --_dock-seat-corner: var(--dock-card-radius);\n    }\n")])

# ---- part S's cures put back the other way, one plant each --------------------------------------------------------------
add("s13-mark", "RU-325 (S1): the mark no longer observes its run from the mount (ba852cbba's hunk)", back("ba852cbba", [12]))
add("s13-callback", "RU-341 (S1): the mark's own records reach the run's, the mark's and the carrier's observers again, and followCurrent compares the rendered seat (ba852cbba's hunks)", back("ba852cbba", [0, 4, 5, 6, 7, 8, 9, 10, 11]))
add("s13-route", "RU-340 (S1): the kept seats no longer wait out a removed seat they would cross (ba852cbba's hunks)", back("ba852cbba", [1, 2, 3]))
add("s13-b", "RU-356 (S2): a dock with a sibling in its row grows into its row again, B out (cb1fa0c0f)", back("cb1fa0c0f", [0]))
add("s13-relay", "RU-342 (S3): the seats' corner relay out, so the seats take their half-size default and the in-dock controls the stadium (4a59a7057's relay rules)", [
    (DCSS, "    /* A seat follows the dock's corner across its padding, never under the control corner\n       (`--radius-md` until the control rung is named): a rounded square in a rounded or card\n       dock, a circle in a pill, where the seat's own half-size default stands. */\n" + SEAT, "")])
add("s13-edge", "RU-353 (M0, S3): the current edge out everywhere it is read (seats, mark, segment): the tip's form", [
    (DCSS, "        --_dock-current-edge: inset 0 0 0 1px color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) var(--_dock-edge-step, 72%), transparent);", "        --_dock-current-edge: none;")])
add("s13-segstrike", "RU-336 (R5) plant: dock.css's in-dock strike of the selected segment's shadow lifted whole, so v11.3.1's edge and recess both draw", [
    (DCSS, "    .glass-dock .segmented-tabs:not(.segmented-tabs--underline) .segmented-indicator {\n        box-shadow: var(--dock-active-shadow, var(--_dock-current-edge));\n    }\n", "")])
add("s13-clock", "RU-354 (S3): the dock's fills on --duration-fast, 200 ms (4a59a7057's index.css hunk)", back("4a59a7057", [8]))
add("s13-cast", "RU-352 (S3): the root's cast on a capsule dock back, with the folded capsule root's corner (4a59a7057's capsule.css hunk)", back("4a59a7057", [1]))
add("s13-forced", "RU-349 (S3): the dock's half of the forced-colours rule back outside any layer (4a59a7057's hunks)", back("4a59a7057", [0, 11]))
add("s13-waits", "RU-355 (S4): every open waits the idle window again, and expand() arms none (a53c70d69's state hunks)", back("a53c70d69", list(range(6, 17))))
add("s13-race", "RU-348 (S4): the capsule's race mark set only on a hover's flip again (8ae5c93d2's !flipByPress, a53c70d69's hunks)", back("a53c70d69", [0, 1, 2, 3, 4]))
add("s13-guard", "RU-351 (S4): 6414dddec's click guard back (a53c70d69's hunk)", back("a53c70d69", [5]))
add("s13-region", "RU-373 (S6): under the whole-seat window the layers region takes the dock's full width again (6b7d13190)", back("6b7d13190", [0]))
add("s13-heldpress", "RU-361 (M0c): BM-1's held-press fix out, BM-1's rows as landed (5b244aefb's useGlobalDark.ts hunks)", back("5b244aefb", [1, 2, 3]))

def stage(tree, names):
    files, bad = {}, []
    for n in names:
        if n not in P: bad.append(f"no plant {n}"); continue
        for f, old, new in P[n][1]:
            s = files.get(f)
            if s is None:
                try: s = open(os.path.join(tree, f)).read()
                except FileNotFoundError: bad.append(f"{n}: {f}: no file"); continue
            if old is None: files[f] = s + new; continue   # pm's form: `None` appends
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
