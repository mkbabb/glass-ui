# Sequence editor for the round-3 rebase: the interrupt row goes right after 174's pick.
import sys
p = sys.argv[1]
lines = open(p).read().splitlines(True)
mv = [l for l in lines if "238 (interrupt)" in l]
rest = [l for l in lines if l not in mv]
out = []
for l in rest:
    out.append(l)
    if l.startswith("pick") and " 174: " in l:
        out.extend(mv)
open(p, "w").writelines(out)
