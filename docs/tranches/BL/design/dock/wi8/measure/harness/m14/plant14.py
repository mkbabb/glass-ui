# plant14.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-14 part H's plants and diag builds on
# the thirteenth tip (da809e2d1, src d344b45af, laid in .s13-tree). m13m/plant13m.py's table and its apply and revert
# (exact replacements, the touched files' contents kept in <tree>/.m13m-orig.json, written back on revert; no file or
# tree removed), with part H's own entries added below: `d14-` entries log a cause to the page (`globalThis.__h12`, the
# list m12/probe12.mjs banks as `h12`) and change nothing the dock does; the others are the plants RULINGS-13 names for H's cells.
import importlib.util, io, contextlib, json, os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(H, "m13m"))
_argv = sys.argv; sys.argv = [_argv[0], "-", "none"]
_spec = importlib.util.spec_from_file_location("plant13m", os.path.join(H, "m13m", "plant13m.py")); _m = importlib.util.module_from_spec(_spec)
with contextlib.redirect_stdout(io.StringIO()):
    try: _spec.loader.exec_module(_m)
    except SystemExit: pass
sys.argv = _argv
P = _m.P; stage = None
def add(name, desc, edits): P[name] = (desc, edits)
D = "src/components/dock/"
BODY, GD, ST, MARK, CI = D + "composables/useDockBody.ts", D + "GlassDock.vue", D + "composables/useDockState.ts", D + "composables/useDockRunMark.ts", D + "composables/useDockClickIntegrity.ts"
LOG = "((globalThis as unknown as { __h12?: unknown[] }).__h12 ??= []).push"  # the log m12/probe12.mjs banks as `h12`
# RU-384 (H.4): B's held layout. The carrier's root read in each sync, the layout and painted box each frame places the
# plate by, and each write of B's observer (the growth and the two margins).
add("d14-carrier", "RU-384 diag: logs the carrier's root read per sync, the layout L and painted box P it places the plate by per frame, and B's margin writes", [
    (BODY, "        const next = rectOf(el);\n", f"        const next = rectOf(el);\n        {LOG}({{ k: \"sync\", t: performance.now(), held: layout && {{ l: layout.l, r: layout.r }}, read: {{ l: next.l, r: next.r }} }});\n"),
    (BODY, "        const L = layout;\n        const S = layoutShed;\n", f"        const L = layout;\n        const S = layoutShed;\n        {LOG}({{ k: \"frame\", t: performance.now(), L: {{ l: L.l, r: L.r }}, P: {{ l: P.l, r: P.r }}, S }});\n"),
    (GD, "    Object.assign(el.style, { marginInlineStart: `${over.s - (over.side === \"start\" ? g : 0)}px`, marginInlineEnd: `${over.e - (over.side === \"end\" ? g : 0)}px` });\n",
         "    Object.assign(el.style, { marginInlineStart: `${over.s - (over.side === \"start\" ? g : 0)}px`, marginInlineEnd: `${over.e - (over.side === \"end\" ? g : 0)}px` });\n" + f"    {LOG}({{ k: \"B\", t: performance.now(), side: over.side, g, ms: over.s - (over.side === \"start\" ? g : 0), me: over.e - (over.side === \"end\" ? g : 0) }});\n")])

# RU-386 (H.4): the returning face's role, translate and opacity per frame, with its region's carry, every face.
add("d14-faces", "RU-386 diag: logs every face's role, posture, translate, opacity and its region's carry per frame", [
    (BODY, "            face.el.style.opacity = op.toFixed(4);\n        }\n", "            face.el.style.opacity = op.toFixed(4);\n            " + LOG + "({ k: \"face\", t: performance.now(), cls: String(face.el.className).slice(0, 40), role: face.role, posture: face.el === openFace ? \"open\" : face.el === closedFace ? \"closed\" : \"\", pt: !!postureTravel, region: face.region, carry: face.region !== undefined ? regions.get(face.region)?.tx ?? null : null, d0x: face.d0x ?? null, tr: face.el.style.translate, op, e, f });\n        }\n")])

# RU-388 (H.4): 790b07b54's form alone, put back on the tip: the last pointer the root saw a finger keeps a flip off the
# race (`!pointerAtTouch` and its two writes), RU-348's race kept on every other opening flip (`!!flipAt` stays out).
add("ru388-pat", "RU-388's H read: 11.2.1's long-press exemption (790b07b54's !pointerAtTouch and its two writes) put back on the tip, nothing else", [
    (CI, "    let raced = false;\n", "    let raced = false;\n    let pointerAtTouch = false;\n"),
    (CI, "        pointerAt = { x: event.clientX, y: event.clientY };\n        if (raced && (!flipAt", "        pointerAt = { x: event.clientX, y: event.clientY };\n        pointerAtTouch = event.pointerType === \"touch\";\n        if (raced && (!flipAt"),
    (CI, "        markRace(rootEl.value?.hasAttribute(\"data-capsule\") === true);", "        markRace(!pointerAtTouch && rootEl.value?.hasAttribute(\"data-capsule\") === true);"),
    (CI, "        pressPointer = event.pointerId;\n        pointerAt = { x: event.clientX, y: event.clientY };\n", "        pressPointer = event.pointerId;\n        pointerAt = { x: event.clientX, y: event.clientY };\n        pointerAtTouch = event.pointerType === \"touch\";\n")])
# RU-388 (M13-9): which arm opens `long`: the long press's timer or the `contextmenu` arm, each logged as it calls
# fireLongPress (no behaviour).
add("d14-lparm", "RU-388 diag: logs which arm calls fireLongPress (the timer or contextmenu)", [
    (ST, "        longPressTimer = setTimeout(fireLongPress, DOCK_LONG_PRESS_MS);", "        longPressTimer = setTimeout(() => { " + LOG + "({ k: \"longpress\", arm: \"timer\", t: performance.now() }); fireLongPress(); }, DOCK_LONG_PRESS_MS);"),
    (ST, "                if (longPressTimer) {\n                    fireLongPress();", "                if (longPressTimer) {\n                    " + LOG + "({ k: \"longpress\", arm: \"contextmenu\", t: performance.now() });\n                    fireLongPress();")])

# RU-395 (H.4, M13-12): c0bd3a0ad's static partner out in all three places, returned to v11.3.1's form.
DCSS, AL = D + "styles/dock.css", D + "styles/adaptive-legibility.css"
add("ru395-out", "RU-395's H read: the static arm's --_dock-edge-collapsed-ink line, its nested fallback and the comment's clause, all three as v11.3.1 has them", [
    (AL, "        --_dock-edge-collapsed-ink: var(--glass-border-dock);\n", ""),
    (DCSS, "            var(--dock-plate-collapsed-border, var(--_dock-edge-collapsed-ink, var(--glass-border-floating)))", "            var(--dock-plate-collapsed-border, var(--glass-border-floating))"),
    (DCSS, "           library colour by t: the folded end is `--glass-border-floating`, a static\n           dock's its hairline (`--_dock-edge-collapsed-ink`, adaptive-legibility.css). */", "           library colour by t. */")])

# RU-407 (H.4, M13-9, C13-6): the pinned arm out of expand() (useDockState.ts:750-752 at d344b45af).
add("ru407-arm", "RU-407's H read: expand()'s pinned arm (if getAlwaysExpanded, setState pinned, return) taken out", [
    (ST, "    function expand() {\n        if (getAlwaysExpanded()) {\n            setState(\"pinned\");\n            return;\n        }\n", "    function expand() {\n")])

# RU-406: the pill host's plant on both one-row lines (run.css's one-row rule and the one-line pill's), so it reaches the
# one-line pill as well as the two-line face.
RCSS = D + "styles/run.css"
add("ru324-nomin2", "RU-406's plant: min() out of both one-row lines (run.css's --dock-cap-rest rule and the one-line pill's)", [
    (RCSS, "        --dock-cap-rest: min(var(--radius-dock), calc(var(--dock-cross) / 2));\n", "        --dock-cap-rest: calc(var(--dock-cross) / 2);\n"),
    (RCSS, "        --dock-cap-rest: min(var(--radius-dock), calc(var(--dock-plate-cross-px, var(--dock-cross)) / 2));\n", "        --dock-cap-rest: calc(var(--dock-plate-cross-px, var(--dock-cross)) / 2);\n")])

# RU-422: the resize witness's plant: readStale's read taken out, so a travel after a resize at rest starts from the box
# the carrier held before the resize.
add("ru422-nostale", "RU-422's plant: readStale's read taken out (useDockBody.ts readStale returns at once)", [
    (BODY, "    function readStale(): void {\n        if (!stale || raf !== null || travelling) return;\n", "    function readStale(): void {\n        return;\n        if (!stale || raf !== null || travelling) return;\n")])

def _stage(tree, names):
    return _m.stage(tree, names)
if __name__ == "__main__":
    _m.P = P
    tree, name, act = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else "list")
    if act == "list" or name == "-":
        print(json.dumps({k: v[0] for k, v in P.items()}, indent=1)); sys.exit(0)
    names = name.split("+"); rec = os.path.join(tree, ".m13m-orig.json")
    held = json.load(open(rec)) if os.path.exists(rec) and os.path.getsize(rec) > 2 else {}
    if act in ("check", "apply"):
        if act == "apply" and held: sys.exit(f"a plant is applied already: {held.get('name')}")
        files, bad = _stage(tree, names)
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
