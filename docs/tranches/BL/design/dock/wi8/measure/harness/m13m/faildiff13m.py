# faildiff13m.py <engine>: MEASURE-13 part M, a reading aid (no verdict): every failing line of RULINGS-11's cells on the
# one build (logs/m13m/cells12-*.<engine>.txt) set against the twelfth measure's (logs/m12m-cells-<engine>.log), each line
# keyed with its numbers taken out; prints the lines new on this build and the twelfth's lines gone from it.
import glob, os, re, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); L = os.path.join(H, "..", "logs"); E = sys.argv[1]
FAIL = re.compile(r"FAIL|-> fail|\bRED\b|OVER 1\.02")
key = lambda l: re.sub(r"\s+", " ", re.sub(r"-?\d+(\.\d+)?", "#", l)).strip()[:160]
def fails(lines): return {key(l): l.strip() for l in lines if FAIL.search(l) and not l.startswith("[guarded")}
now = {}
for f in glob.glob(os.path.join(L, "m13m", f"cells12-*.{E}.txt")): now.update({k: (os.path.basename(f), v) for k, v in fails(open(f, errors="replace")).items()})
old = fails(open(os.path.join(L, f"m12m-cells-{E}.log"), errors="replace")) if os.path.exists(os.path.join(L, f"m12m-cells-{E}.log")) else {}
new = [v for k, v in now.items() if k not in old]; gone = [v for k, v in old.items() if k not in now]
print(f"# {E}: {len(now)} failing lines on this build, {len(old)} on the twelfth's; {len(new)} new, {len(gone)} gone")
print("== new on this build"); [print(f"  {f}: {l[:230]}") for f, l in sorted(new)]
print("== the twelfth's, gone"); [print(f"  {l[:230]}") for l in sorted(gone)]
