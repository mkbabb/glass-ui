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
