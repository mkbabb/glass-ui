"""hunks.py <tree> [file..]: prints each conflict of the merge in <tree>, with three lines round it."""
import pathlib, subprocess, sys
t = pathlib.Path(sys.argv[1])
fs = sys.argv[2:] or subprocess.run(["git", "-C", str(t), "diff", "--name-only", "--diff-filter=U"], capture_output=True, text=True).stdout.split("\n")
for f in filter(None, fs):
    p = t / f
    if not p.exists(): print("=== GONE", f); continue
    ls = p.read_text(errors="surrogateescape").split("\n"); print("=====", f); i = 0
    while i < len(ls):
        if ls[i].startswith("<<<<<<<"):
            j = i
            while not ls[j].startswith(">>>>>>>"): j += 1
            for k in range(max(0, i - 3), min(len(ls), j + 4)): print(f"{k+1}: {ls[k][:260]}")
            print("--"); i = j
        i += 1
