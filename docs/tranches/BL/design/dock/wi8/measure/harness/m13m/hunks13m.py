# hunks13m.py: MEASURE-13 part M. The hunks of a commit's diff (git diff -U3 <commit>^ <commit> -- <path>), each as an
# exact replacement that puts the commit's change back the other way: (file, new block, old block), where each block is
# the hunk's context with its added (new) or removed (old) lines. `python3 hunks13m.py <commit> [path]` lists them.
import subprocess, sys
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
def hunks(commit, path="src", ctx=3, parent=None):
    d = subprocess.run(["git", "-C", W, "diff", f"-U{ctx}", parent or f"{commit}^", commit, "--", path], capture_output=True, text=True).stdout
    out, f, new, old, inh = [], None, [], [], False
    def flush():
        if inh and (new or old): out.append((f, "".join(new), "".join(old)))
    for l in d.splitlines(keepends=True):
        if l.startswith("diff --git"): flush(); inh = False; new, old = [], []
        elif l.startswith("+++ "): f = l[6:].rstrip("\n")
        elif l.startswith("@@"): flush(); inh = True; new, old = [], []
        elif inh and l.startswith("\\"): continue
        elif inh and l.startswith("+"): new.append(l[1:])
        elif inh and l.startswith("-"): old.append(l[1:])
        elif inh and l.startswith(" "): new.append(l[1:]); old.append(l[1:])
    flush()
    return out
if __name__ == "__main__":
    for i, (f, n, o) in enumerate(hunks(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "src")):
        add = sum(1 for _ in n.splitlines()) ; print(f"[{i}] {f}  new {len(n.splitlines())} lines, old {len(o.splitlines())} lines :: " + " | ".join(x.strip()[:60] for x in set(n.splitlines()) ^ set(o.splitlines()))[:300])
