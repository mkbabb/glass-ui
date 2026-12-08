# bites10m.py <logs-dir> [plant ...]: MEASURE-10 part M, each plant's bite per engine from m10/plantrun10.sh's logs
# (PLANT_PFX=m10m): logs/m10m-plant-<p>[.webkit].txt against logs/m10m-plant-tip-<p>[.webkit].txt, the tip read with
# nothing applied on the same server (RU-177). A failing line is one that says FAIL, `"pass":false`, a Playwright ✘ or
# "N failed", a unit's failure, a judge's RED (not "0 RED"), or a fold that never came (`…Ms":null`); its key is the line with its numbers, loads and times taken out. The plant bites in an
# engine when its log holds a failing key the tip's lacks, or more failing lines of one key. A WebKit log whose rows came
# over 12 ms apart (RU-150) prints its reading as void: never counted as a bite or a miss. Each log's start loads are
# printed (the guard's and the load at each engine's run).
import os, re, sys
from collections import Counter
L = sys.argv[1]
GL = {}  # the guard's start load per at10 tag, the last reading (logs/m10-load.log; part M's runs come last)
for l in open(os.path.join(L, "m10-load.log"), errors="replace"):
    m = re.search(r"(\S+) start load (\d+) \(guard \S+\) (counts|DOES NOT COUNT[^\n]*)", l)
    if m: GL[m.group(1)] = (m.group(2), m.group(3).strip())
def gl(tag):
    v = [x for k, x in GL.items() if k == tag or k.startswith(tag + "#")]
    return "/".join(f"{a}{'' if b == 'counts' else ' (not counted)'}" for a, b in v) or "-"
FAIL = re.compile(r'FAIL|"pass":\s*false|✘|^\s+\d+ failed|AssertionError|Tests\s+\d+ failed|× |(?<![\d.])(?!0 )\d+ RED\b| RED \(|-> RED|Ms":null')
def keyof(l):
    l = re.sub(r"\x1b\[[0-9;]*m", "", l)
    l = re.sub(r"load [\d./ ]+\|?", "", l)
    l = re.sub(r"\(\d[\d.]*m?s\)", "", l)
    l = re.sub(r"-?\d+(\.\d+)?", "#", l)
    return l.strip()[:160]
def read(f):
    if not os.path.exists(f): return None
    t = open(f, errors="replace").read().splitlines()
    fails = Counter(keyof(l) for l in t if FAIL.search(l) and not l.startswith(("OK ", "applied", "==")))
    loads = re.findall(r"^-- (\w+) [\d:]+ \(load \{ ([\d.]+)", "\n".join(t), re.M)
    void = any(re.search(r"void|rows-void|VOID", l) for l in t)
    applied = any(l.startswith("applied") for l in t)
    bad = [l for l in t if l.startswith(("BAD", "apply failed", "plant site not on the tip"))]
    return dict(fails=fails, loads=loads, void=void, applied=applied, bad=bad, n=len(t))
plants = sys.argv[2:] or sorted({re.sub(r"^m10m-plant-(tip-)?|(\.webkit)?\.txt$", "", f) for f in os.listdir(L) if f.startswith("m10m-plant-") and f.endswith(".txt")})
for p in plants:
    for eng, suf in (("chromium", ".txt"), ("webkit", ".webkit.txt")):
        pl, tp = read(f"{L}/m10m-plant-{p}{suf}"), read(f"{L}/m10m-plant-tip-{p}{suf}")
        if pl is None and tp is None: continue
        if pl is None or tp is None: print(f"{p:16} {eng:8} {'plant' if pl is None else 'tip'} log missing"); continue
        if pl["bad"] or not pl["applied"]: print(f"{p:16} {eng:8} NOT APPLIED: {(pl['bad'] or ['no applied line'])[0][:120]}"); continue
        new = {k: c for k, c in pl["fails"].items() if c > tp["fails"].get(k, 0)}
        loads = f"guard start: tip {gl(f'plant-tip-{p}.{eng}')}, plant {gl(f'plant-{p}.{eng}')}"
        if eng == "webkit" and (pl["void"] or tp["void"]) and not new:
            v = "void (WebKit rows over 12 ms): printed, not counted"
        else:
            v = "bites" if new else "does not bite"
        first = next(iter(new), "")
        print(f"{p:16} {eng:8} {v:13} | tip {sum(tp['fails'].values())} failing lines, plant {sum(pl['fails'].values())} | {loads}" + (f" | {first[:150]}" if first else "") + (" | rows void" if pl["void"] or tp["void"] else ""))
