# pdiff15m.py <logs-dir> <engine> <plant>...: MEASURE-15 part M, the plants the bite counter (m13/bites13.py) prints "does not
# bite": per plant, every verdict line (one with "->") of the plant's log beside the tip side's same line, with numbers kept,
# where the two differ; and the plant's own judge lines (FAIL, RED, over, NOT READ). A reading aid for M3's by-hand column.
import sys, re, os
L, E = sys.argv[1], sys.argv[2]
suf = ".webkit.txt" if E == "webkit" else ".txt"
def lines(f):
    try: return [l.rstrip() for l in open(f, errors="replace") if "->" in l or re.search(r"\b(FAIL|RED|NOT READ|over its bound|bites)\b", l)]
    except FileNotFoundError: return None
for p in sys.argv[3:]:
    a, b = lines(f"{L}/m15m-plant-tip-{p}{suf}"), lines(f"{L}/m15m-plant-{p}{suf}")
    if a is None or b is None: print(f"== {p}: {'no tip log' if a is None else 'no plant log'}"); continue
    key = lambda l: re.sub(r"[-+]?\d+(\.\d+)?", "#", re.sub(r"m15m-plant-(tip-)?", "", l))[:120]
    ka = {key(l): l for l in a}; diff = []
    for l in b:
        t = ka.get(key(l))
        if t is None or t != re.sub("m15m-plant-", "m15m-plant-tip-", l, count=1) and t.split("->")[-1].strip() != l.split("->")[-1].strip(): diff.append((t, l))
    print(f"== {p}: {len(a)} tip lines, {len(b)} plant lines, {len(diff)} verdicts differ")
    for t, l in diff[:4]: print(f"   tip  : {(t or '(none)')[:200]}\n   plant: {l[:200]}")
