# plant10.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-10 part H's plants and candidates,
# applied to the tenth's tree of the ninth tip (.m10-tip) only, never the worktree. m9m/plantm.py's table (every plant
# of parts H, S and M before it, re-anchored where S moved them) with the tenth's added below; apply keeps each touched
# file's original under <tree>/.s9-orig/<name>/ (the same form, so pm/clean.py still checks the tree).
# On the tip no cure of RU-128, RU-133, RU-139 or RU-140 is built, so the tip is each one's plant state and the cure is
# read as a `cand-` (the rulings' text, the smallest form that builds it).
import importlib.util, json, os, shutil, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("plantm", os.path.join(H, "m9m", "plantm.py"))
pm9 = importlib.util.module_from_spec(spec); spec.loader.exec_module(pm9)
P = pm9.P; m9 = pm9.m9
D = "src/components/dock/"
B = D + "composables/useDockBody.ts"

def add(name, what, reps):
    P[name] = (what, reps)
    m9.pm.P[name] = P[name]

# H1 (RU-123): the positive control. RU-38's guard (an observer delivery whose every entry is the box the last sync
# held returns without a sync) removed, so every delivery syncs and reads layout inside the observer callback.
add("noguard", "RU-123 control: RU-38's guard removed (useDockBody.ts:1237, onResize's early return)",
    [(B, "        if (synced && entries.every(heldSize)) return;\n        sync(\"ro\");", "        void synced;\n        sync(\"ro\");")])

# H2 (RU-168): O-268's writer back. The carrier reads boxes in page coordinates whatever the layer, so a dock in a fixed
# layer reads as moved on every sync while the page scrolls (S6's cure, `readLayer`, made inert).
add("o268", "RU-168 plant: O-268's writer back (rectOf in page coordinates inside a fixed layer)",
    [(B, "        FIXED = fixedLayer;\n    }", "        FIXED = false;\n    }")])

# H2 (RU-168, RU-143): the landing at the first crossing, read as a candidate (S2 builds it). Each carried quantity lands
# when its new displacement has the other sign from its last or lies inside the threshold, in place of "near and slow".
# The tip is RU-143's plant state. The seat's clip width (`cw`) keeps its own rule.
add("cand-ru143", "RU-143 candidate: a carried quantity lands on the first frame it crosses zero or falls inside SNAP_PX",
    [(B, "                [q.d, q.v] = step(q.d, q.v, dt);\n                if (Math.abs(q.d) < SNAP_PX && Math.abs(q.v) < SNAP_V) (q.d = 0), (q.v = 0);",
         "                const d0 = q.d;\n                [q.d, q.v] = step(q.d, q.v, dt);\n                if (q.d * d0 <= 0 || Math.abs(q.d) < SNAP_PX) (q.d = 0), (q.v = 0);"),
     (B, "            [scrollQ.d, scrollQ.v] = step(scrollQ.d, scrollQ.v, dt);\n            if (Math.abs(scrollQ.d) < SNAP_PX && Math.abs(scrollQ.v) < SNAP_V) (scrollQ.d = 0), (scrollQ.v = 0);",
         "            const s0 = scrollQ.d;\n            [scrollQ.d, scrollQ.v] = step(scrollQ.d, scrollQ.v, dt);\n            if (scrollQ.d * s0 <= 0 || Math.abs(scrollQ.d) < SNAP_PX) (scrollQ.d = 0), (scrollQ.v = 0);"),
     (B, "                [t.x.d, t.x.v] = step(t.x.d, t.x.v, dt);\n                [t.y.d, t.y.v] = step(t.y.d, t.y.v, dt);\n                if (Math.abs(t.x.d) < SNAP_PX && Math.abs(t.x.v) < SNAP_V) (t.x.d = 0), (t.x.v = 0);\n                if (Math.abs(t.y.d) < SNAP_PX && Math.abs(t.y.v) < SNAP_V) (t.y.d = 0), (t.y.v = 0);",
         "                const x0 = t.x.d, y0 = t.y.d;\n                [t.x.d, t.x.v] = step(t.x.d, t.x.v, dt);\n                [t.y.d, t.y.v] = step(t.y.d, t.y.v, dt);\n                if (t.x.d * x0 <= 0 || Math.abs(t.x.d) < SNAP_PX) (t.x.d = 0), (t.x.v = 0);\n                if (t.y.d * y0 <= 0 || Math.abs(t.y.d) < SNAP_PX) (t.y.d = 0), (t.y.v = 0);"),
     (B, "                [f.q.x.d, f.q.x.v] = step(f.q.x.d, f.q.x.v, dt);\n                [f.q.y.d, f.q.y.v] = step(f.q.y.d, f.q.y.v, dt);\n                if (reduce || (Math.abs(f.q.x.d) < SNAP_PX && Math.abs(f.q.x.v) < SNAP_V)) (f.q.x.d = 0), (f.q.x.v = 0);\n                if (reduce || (Math.abs(f.q.y.d) < SNAP_PX && Math.abs(f.q.y.v) < SNAP_V)) (f.q.y.d = 0), (f.q.y.v = 0);",
         "                const fx0 = f.q.x.d, fy0 = f.q.y.d;\n                [f.q.x.d, f.q.x.v] = step(f.q.x.d, f.q.x.v, dt);\n                [f.q.y.d, f.q.y.v] = step(f.q.y.d, f.q.y.v, dt);\n                if (reduce || f.q.x.d * fx0 <= 0 || Math.abs(f.q.x.d) < SNAP_PX) (f.q.x.d = 0), (f.q.x.v = 0);\n                if (reduce || f.q.y.d * fy0 <= 0 || Math.abs(f.q.y.d) < SNAP_PX) (f.q.y.d = 0), (f.q.y.v = 0);")])

# H3 (RU-129, RU-128): RU-128's cure read as a candidate (S4 builds it). Inside a dock, DockCrossfade neither observes nor
# measures: `dockBody` is read above the measure, `measurePeak` returns at once when it exists, and the resize observer
# is registered only outside a dock. The tip, which has no guard, is RU-128's plant state.
X = D + "DockCrossfade.vue"
add("cand-ru128", "RU-128 candidate: inside a dock, DockCrossfade neither observes nor measures",
    [(X, "const peak = ref(0);\n", "const dockBody = useOptionalDockBody();\nconst peak = ref(0);\n"),
     (X, "function measurePeak(): void {\n    let max = 0;", "function measurePeak(): void {\n    if (dockBody) return;\n    let max = 0;"),
     (X, "useResizeObserver(rootEl, () => measurePeak());", "if (!dockBody) useResizeObserver(rootEl, () => measurePeak());"),
     (X, "const dockBody = useOptionalDockBody();\nif (dockBody) {", "if (dockBody) {")])

if __name__ == "__main__":
    tree, name, act = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else "list")
    if act == "list" or name == "-":
        print(json.dumps({k: v[0] for k, v in P.items()}, indent=1)); sys.exit(0)
    names = name.split("+"); base = os.path.join(tree, ".s9-orig"); orig = os.path.join(base, name)
    staged, bad = m9.stage(tree, names)
    if act == "check":
        print(("OK   " if not bad else "BAD  ") + name + ("" if not bad else "  " + " | ".join(bad))); sys.exit(1 if bad else 0)
    if act == "apply":
        if os.path.isdir(base) and os.listdir(base): sys.exit(f"a plant is already applied: {os.listdir(base)}")
        if bad: sys.exit(f"{name}: " + " | ".join(bad))
        for f in staged:
            os.makedirs(os.path.dirname(os.path.join(orig, f)), exist_ok=True)
            shutil.copyfile(os.path.join(tree, f), os.path.join(orig, f))
        for f, s in staged.items(): open(os.path.join(tree, f), "w").write(s)
        print("applied", name, "-", " | ".join(P[n][0] for n in names))
    elif act == "revert":
        if not os.path.exists(orig): sys.exit(f"{name} not applied")
        for root, _, files in os.walk(orig):
            for fn in files:
                src = os.path.join(root, fn); shutil.copyfile(src, os.path.join(tree, os.path.relpath(src, orig)))
        shutil.rmtree(orig); print("reverted", name)
