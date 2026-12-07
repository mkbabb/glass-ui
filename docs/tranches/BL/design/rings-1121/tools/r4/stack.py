# stack.py <rowsdir>: each row alone over the base, and the smallest set of earlier rows it needs (drop
# candidates from the last back, keeping a drop only if the remaining set and the row still apply).
import subprocess, sys, os, glob
G = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees/base"
assert os.path.isdir(G + "/.git")
env = dict(os.environ, GIT_INDEX_FILE=G + "/.git/rings-check-index4")
def ok(ps):
    subprocess.run(["git", "-C", G, "read-tree", os.environ.get("BASE", "3f4ec68")], env=env, check=True)
    for p in ps:
        if subprocess.run(["git", "-C", G, "apply", "--cached", p], env=env, capture_output=True).returncode: return False
    return True
R = sorted(glob.glob(sys.argv[1] + "/*.patch"))
name = lambda p: os.path.basename(p)[5:8]
for i, row in enumerate(R):
    keep = R[:i]
    alone = ok([row])
    if alone: keep = []
    else:
        for cand in reversed(R[:i]):
            trial = [k for k in keep if k != cand]
            if ok(trial + [row]): keep = trial
    print(name(row), "alone" if alone else "on " + " ".join(name(k) for k in keep))
