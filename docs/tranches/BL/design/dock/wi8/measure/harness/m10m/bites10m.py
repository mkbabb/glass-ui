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
X = os.environ.get("BITES_PFX", "m10m")  # the resume: BITES_PFX=m10m2 reads touchcure's second WebKit reading
GL = {}  # the guard's start load per at10 tag, the last reading (logs/m10-load.log; part M's runs come last)
for l in open(os.path.join(L, "m10-load.log"), errors="replace"):
    m = re.search(r"(\S+) start load (\d+) \(guard \S+\) (counts|DOES NOT COUNT[^\n]*)", l)
    if m: GL[m.group(1)] = (m.group(2), m.group(3).strip())
def gl(tag):
    v = [x for k, x in GL.items() if k == tag or k.startswith(tag + "#")]
    return "/".join(f"{a}{'' if b == 'counts' else ' (not counted)'}" for a, b in v) or "-"
FAIL = re.compile(r'FAIL|"pass":\s*false|✘|^\s+\d+ failed|AssertionError|Tests\s+\d+ failed|× |(?<![\d.])(?!0 )\d+ RED\b| RED \(|-> RED|Ms":null|"fail":\["|"viol":\["')
def keyof(l):
    l = re.sub(r"\x1b\[[0-9;]*m", "", l)
    l = re.sub(r"load [\d./ ]+\|?", "", l)
    l = re.sub(r"\(\d[\d.]*m?s\)", "", l)
    l = re.sub(r"-?\d+(\.\d+)?", "#", l)
    return l.strip()[:400]   # the resume: 160 cut g4-scroll's and g4-snap2's failing clause off their keys
# The resume (2026-12-07 20:12): a side cell's JSON line holds several cells (g8.mjs prints menu-esc, menu-outside and
# the rest on one line), so a cell that fails only under the plant hid behind another cell's failure in the same line
# (g8-hold: menu-outside folds at -1.4 ms on the tip and never under the plant, the line keyed the same). A line that is a
# JSON object is now judged cell by cell: one line per top-level key. trig8's summary line carries its verdicts as a
# `cells` map of booleans beside its own tag (which differs between the tip's log and the plant's, and had made its whole
# line a new key under every plant): each boolean there is its own line, `{"cell <name>":{"pass":<bool>}}`, and the tag
# and engine lines are dropped.
import json
def cells(l):
    s = l.strip()
    if s.startswith("{") and s.endswith("}"):
        try: d = json.loads(s)
        except Exception: return [l]
        if isinstance(d, dict) and len(d) > 1:
            out = []
            for k, v in d.items():
                if k in ("tag", "engine"): continue
                if k == "cells" and isinstance(v, dict) and any(isinstance(x, bool) for x in v.values()):
                    out += [json.dumps({f"cell {n}": {"pass": x}}, separators=(",", ":")) for n, x in v.items() if isinstance(x, bool)]
                    rest = {n: x for n, x in v.items() if not isinstance(x, bool)}
                    if rest: out.append(json.dumps({"cells": rest}, separators=(",", ":"), ensure_ascii=False))
                else: out.append(json.dumps({k: v}, separators=(",", ":"), ensure_ascii=False))
            return out
    return [l]
# The resume: a WebKit log's judge section (after "-- judge", before the row clock) reads probe rows. Its lines that name
# Chromium rows (a judge that reads the plant's whole rows folder, where the Chromium leg's rows lie) are not WebKit's and
# are dropped, and when the row clock reads VOID its failures are void by RU-150: printed, never counted. Side cells,
# which print before the judge section, read the DOM and count.
def read(f):
    if not os.path.exists(f): return None
    raw = open(f, errors="replace").read().splitlines()
    wk = f.endswith(".webkit.txt"); t, judged, sec = [], set(), False
    for l in raw:
        if l.startswith("-- judge"): sec = True
        elif l.startswith("-- the WebKit row clock") or l.startswith("== done"): sec = False
        if wk and sec and re.search(r"\.chromium\.|\| chromium \|| chromium \d", l): continue
        for c in cells(l):
            t.append(c)
            if sec: judged.add(keyof(c))
    fails = Counter(keyof(l) for l in t if FAIL.search(l) and not l.startswith(("OK ", "applied", "==")))
    loads = re.findall(r"^-- (\w+) [\d:]+ \(load \{ ([\d.]+)", "\n".join(t), re.M)
    void = any(re.search(r"void|rows-void|VOID", l) for l in t)
    applied = any(l.startswith("applied") for l in t)
    bad = [l for l in t if l.startswith(("BAD", "apply failed", "plant site not on the tip"))]
    return dict(fails=fails, loads=loads, void=void, applied=applied, bad=bad, n=len(t), judged=judged)
# The resume: seat4's moves list their violations as `"viol":["..."]` (g4-scroll, g4-snap2), now failing lines, and a
# key keeps 400 characters. trig9's summary lists its failures as `"fail":["..."]` (s5-tab38, s5-trigrun, s5-ctlglyph), now a failing
# line. Two plants' cells print readings with no verdict, so they are read leaf by leaf against the tip, as MEASURE-8's
# pm/bitesides.py read them: g7-provide (g7.mjs: each dock's context) and g13-safe (cells6's safearea). A leaf differs when
# a value changes, or a number by more than 1 px and 5 %.
LEAF = {"g7-provide", "g13-safe"}
# G-15's ink plants (m9/ink9.mjs prints a summary, no verdict line): g15-baked and g15-onestep bite when a clause that holds
# on the tip fails under the plant (words 4.5 by minText, marks 1.2 by minMark) or more marks fall under v11.0.2's floors
# (markFails), the ninth's count. s4-cureqhover is a question-18 reading, printed and not judged (MEASURE-9 :920).
INK = {"g15-baked", "g15-onestep"}
# ru140-out's clause is the head row's (RU-140, RU-176): every face folds to the promised box with 0 px2 over the title,
# read by m10m/atlashead10m.py on m9m/atlashead.mjs's JSON (face9's box clause cannot separate it, part H5).
import subprocess
def headrow(tag, eng):
    f = os.path.join(L, f"m9m-atlashead-m10m-plant-{tag}.{eng}.json")
    if not os.path.exists(f): return None
    out = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "atlashead10m.py"), f], capture_output=True, text=True).stdout
    bad = []
    for l in out.splitlines():
        m = re.search(r"(\w+): \d+ cells; folded box \[(.*?)\] \(promised \[(.*?)\]\); folded over the title box max ([\d.]+) px2", l)
        if not m: continue
        boxes = re.findall(r"\(([\d.]+), ([\d.]+)\)", m.group(2)); prom = [float(x) for x in m.group(3).split(",") if x.strip()]
        if any(float(w) > max(prom) + 0.5 or float(h) > max(prom) + 0.5 for w, h in boxes) or float(m.group(4)) > 0:
            bad.append(f"{m.group(1)} folds {m.group(2)} against {m.group(3)}, {m.group(4)} px2 over the title")
    return bad
def inksum(f):
    for l in open(f, errors="replace"):
        if l.startswith('{"cells"'):
            try: return json.loads(l)
            except Exception: pass
    return None
def inkbite(a, b):
    ta, tb = inksum(a), inksum(b)
    if not ta or not tb: return None, "no ink summary"
    out = []
    if ta["minText"] >= 4.5 > tb["minText"]: out.append(f"words {tb['minText']} under 4.5 (tip {ta['minText']})")
    if ta["minMark"] >= 1.2 > tb["minMark"]: out.append(f"marks {tb['minMark']} under 1.2 (tip {ta['minMark']})")
    if tb["markFails"] > ta["markFails"]: out.append(f"{tb['markFails']} marks under v11.0.2's floors (tip {ta['markFails']})")
    note = f"tip words {ta['minText']}, marks {ta['minMark']}, {ta['markFails']} under floors; plant {tb['minText']}, {tb['minMark']}, {tb['markFails']}"
    return out, note
def jsonlines(f):
    out = []
    for l in open(f, errors="replace"):
        m = re.match(r"^(?:[\w ]+?\s)?(\{.*\})\s*$", l.strip())
        if m:
            try: out.append(json.loads(m.group(1)))
            except Exception: pass
    return out
def flat(o, p=""):
    if isinstance(o, dict):
        for k, v in o.items(): yield from flat(v, f"{p}.{k}" if p else k)
    elif isinstance(o, list) and not any(isinstance(x, (dict, list)) for x in o): yield p, o
    elif isinstance(o, list):
        for i, v in enumerate(o): yield from flat(v, f"{p}[{i}]")
    else: yield p, o
def leafdiff(a, b):
    d = []
    for x, y in zip(jsonlines(a), jsonlines(b)):
        fa, fb = dict(flat(x)), dict(flat(y))
        for k in sorted(fa.keys() | fb.keys()):
            va, vb = fa.get(k), fb.get(k)
            num = lambda v: isinstance(v, (int, float)) and not isinstance(v, bool)
            if num(va) and num(vb) and abs(va - vb) <= max(1.0, 0.05 * abs(va)): continue
            if va != vb: d.append(f"{k}: tip {json.dumps(va)[:60]}, plant {json.dumps(vb)[:60]}")
    return d
plants = sys.argv[2:] or sorted({re.sub(rf"^{X}-plant-(tip-)?|(\.webkit)?\.txt$", "", f) for f in os.listdir(L) if f.startswith(f"{X}-plant-") and f.endswith(".txt")})
# The resume: logs moved aside (`<plant>.<why>-<time>.txt`, a run that read nothing) are not plants; hc3b is hc3 read on
# builds (items10m's resume-hc3b: one log, the tip's build rows and the planted build's, each judged by edge10).
plants = [p for p in plants if "." not in p and p != "hc3b"]
hb = os.path.join(L, "m10m-plant-hc3b.txt")
if not sys.argv[2:] and os.path.exists(hb):
    sec, cnt = None, {}
    for l in open(hb, errors="replace"):
        if l.startswith("== tip"): sec = "tip"
        elif l.startswith("== hc3"): sec = "plant"
        elif l.startswith("--"): sec = None
        m = re.match(r"\S+ (chromium|webkit) .*-> (FAIL|pass)", l)
        if sec and m: cnt.setdefault((m.group(1), sec), []).append(m.group(2))
    for eng in ("chromium", "webkit"):
        t, pl = cnt.get((eng, "tip"), []), cnt.get((eng, "plant"), [])
        v = "bites" if pl.count("FAIL") > t.count("FAIL") else "does not bite"
        if eng == "webkit": v = "void (WebKit rows over 12 ms): printed, not counted"
        print(f"{'hc3 (builds)':16} {eng:8} {v:13} | tip build {t.count('FAIL')} of {len(t)} windows FAIL, planted build {pl.count('FAIL')} of {len(pl)} | guard start: {gl('plant-hc3b.' + eng)}")
for p in plants:
    for eng, suf in (("chromium", ".txt"), ("webkit", ".webkit.txt")):
        pl, tp = read(f"{L}/{X}-plant-{p}{suf}"), read(f"{L}/{X}-plant-tip-{p}{suf}")
        if pl is None and tp is None: continue
        if pl is None or tp is None: print(f"{p:16} {eng:8} {'plant' if pl is None else 'tip'} log missing"); continue
        if pl["bad"] or not pl["applied"]: print(f"{p:16} {eng:8} NOT APPLIED: {(pl['bad'] or ['no applied line'])[0][:120]}"); continue
        new = {k: c for k, c in pl["fails"].items() if c > tp["fails"].get(k, 0)}
        loads = f"guard start: tip {gl(f'plant-tip-{p}.{eng}')}, plant {gl(f'plant-{p}.{eng}')}"
        if eng == "webkit" and (pl["void"] or tp["void"]) and not new:
            v = "void (WebKit rows over 12 ms): printed, not counted"
        elif eng == "webkit" and (pl["void"] or tp["void"]) and all(k in pl["judged"] for k in new):
            v = "void (WebKit rows over 12 ms): reads a bite on void rows, printed, not counted"
        elif p in INK:
            ib, note = inkbite(f"{L}/{X}-plant-tip-{p}{suf}", f"{L}/{X}-plant-{p}{suf}")
            v = "bites" if ib else "does not bite"
            new = {("; ".join(ib) + " | " if ib else "") + note: 1}
        elif p == "ru140-out":
            ta, tb = headrow(f"tip-{p}", eng), headrow(p, eng)
            if ta is None or tb is None: v = "no head-row reading"
            else:
                nb = [b for b in tb if b not in ta]
                v = "bites" if nb else "does not bite"
                new = {"; ".join(nb) or f"tip {ta or 'every face at the promised box, 0 px2'}": 1}
        elif p == "s4-cureqhover":
            v = "printed"; new = {"a question-18 reading, not judged": 1}
        elif p in LEAF and not new:
            ld = leafdiff(f"{L}/{X}-plant-tip-{p}{suf}", f"{L}/{X}-plant-{p}{suf}")
            v = "bites" if ld else "does not bite"
            if ld: new = {f"leaf by leaf, {len(ld)} differ: " + "; ".join(ld[:3]): 1}
        else:
            v = "bites" if new else "does not bite"
        first = next(iter(new), "")
        print(f"{p:16} {eng:8} {v:13} | tip {sum(tp['fails'].values())} failing lines, plant {sum(pl['fails'].values())} | {loads}" + (f" | {first[:150]}" if first else "") + (" | rows void" if pl["void"] or tp["void"] else ""))
