# vdiff15.py <engine>: MEASURE-15 part M, each judge's failing lines beside the fourteenth's on the same log (m14m's), so
# a verdict that is new on this build stands out. A line fails when it carries FAIL, RED, "false", "miss", "no fold" or
# "timed out"; its key is the line with every number taken out. Prints per file: fails in 14 and 15, and the new ones.
import re, sys, os, glob, collections
E = sys.argv[1]; L = os.path.dirname(os.path.abspath(__file__)) + "/../../logs"
bad = re.compile(r"\bFAIL|\bRED\b|\"pass\": ?false|-> miss|no fold|timed out|TIMEOUT|Error:|\bOUT\b|over the bound")
def key(l):
    l = re.sub(r"m1[45]m|mr\b", "M", l); return re.sub(r"\s+", " ", re.sub(r"[-+]?\d[\d.]*", "#", l)).strip()
def fails(f): return [l.rstrip() for l in open(f, errors="replace") if bad.search(l) and "0 RED" not in l]
pairs = []
for f in sorted(glob.glob(f"{L}/m15m-*{E}*.txt") + glob.glob(f"{L}/m15m/*{E}*.txt") + glob.glob(f"{L}/m15m/*.txt")):
    g = f.replace("m15m", "m14m").replace("thirteenth", "thirteenth")
    if (f, g) in pairs: continue
    if E == "chromium" and "webkit" in f: continue
    if E == "webkit" and "chromium" in f: continue
    if any(x in f for x in ("cont-", "note", "/row.", "/pub", "/gag", "/plate.", "/arr.", "/rm.", "/flow", "/t14")): continue
    pairs.append((f, g))
for f, g in pairs:
    a = fails(f)
    if not os.path.exists(g): print(f"{os.path.relpath(f, L)}: no fourteenth's; fails {len(a)}"); [print("   ", x[:240]) for x in a[:6]]; continue
    b = collections.Counter(key(x) for x in fails(g)); new = []
    for x in a:
        k = key(x)
        if b[k]: b[k] -= 1
        else: new.append(x)
    if a or sum(b.values()): print(f"{os.path.relpath(f, L)}: 14th {len(fails(g))}, 15th {len(a)}, new {len(new)}"); [print("   NEW", x[:300]) for x in new[:int(os.environ.get('N', 8))]]
