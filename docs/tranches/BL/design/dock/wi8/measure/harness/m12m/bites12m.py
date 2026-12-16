# bites12m.py <logs-dir> [plant ...]: MEASURE-12 part M, m12/bites12.py with BITES_PFX m12m by default and the claims of part H's plants and the s12- plants (m12m/plant12m.py) added. bites12.py <logs-dir> [plant ...]: MEASURE-12 part H.1 (RU-315). m11m/bites11m.py with one change: the plants whose cells
# print summaries and no failing line are read by m10m/bites10m.py's own rules for them, as M3 read them by hand:
# g7-provide and g13-safe leaf by leaf against the tip (a value that changes, or a number by more than 1 px and 5 %),
# g15-baked and g15-onestep by their ink summaries (words 4.5 by minText, marks 1.2 by minMark, marks under v11.0.2's
# floors), and ru140-out by the head row. Where RU-285's three-run median puts the tip's marks under 1.2, the marks clause
# is the build's red and the two ink plants are judged against that median (TIP_MARK_MEDIAN overrides the tip's minMark).
# bites11m's header:
# bites11m.py: MEASURE-11 part M, m11/bites11.py with the claims of m11m/plant11m.py's plants and m11m logs by default.
# bites11.py <logs-dir> [plant ...]: MEASURE-11 part H1. m10m/bites10m.py restated by RULINGS-10:
#   - a bite counts only on the clause of the gate the plant claims (RU-219 as amended, measurement 2): each failing
#     line of the plant's log is split clause by clause (a "FAIL: a; b" line, a JSON `viol` list, a "-> FAIL" line, a
#     JSON object cell by cell as bites10m did), keyed with its numbers out, and set against the tip's log read on the
#     same server or build; an added clause counts when it matches CLAIM[plant]; every other added clause is printed
#     apart, never counted;
#   - RU-196 as amended replaces RU-150's void: a WebKit log's clauses are classed (position, rate, time, share; the
#     words m11/clock11.mjs classes by) and judged on the largest and median row gap its "-- the WebKit row clock"
#     section prints for that scenario (clock10's or clock11's lines): a position fail counts at any interval, a
#     position pass only under 25 ms; a time clause outside two intervals of its bound; a rate clause per ms against
#     8.33 ms rows; a clause with no rows (a DOM side cell) counts as a position clause;
#   - RU-248: level10's reduced-transparency cells (`rt-*`, `*-rt`) in WebKit print "not run in this engine" and leave
#     the count (they record `read: null`: WebKit has no emulation of prefers-reduced-transparency).
# G-15's ink plants (g15-baked, g15-onestep), the leaf-by-leaf plants (g7-provide, g13-safe) and ru140-out's head row print
# no failing line; they are read by m10m/bites10m.py's own rules for them, unchanged.
# PFX (env BITES_PFX, default m10m) names the logs: <PFX>-plant-<p>[.webkit].txt against <PFX>-plant-tip-<p>[...].
import json, os, re, sys
from collections import Counter

import importlib.util as _ilu
def _jsonlines(f):
    out = []
    for l in open(f, errors="replace"):
        m = re.match(r"^(?:[\w ]+?\s)?(\{.*\})\s*$", l.strip())
        if m:
            try: out.append(json.loads(m.group(1)))
            except Exception: pass
    return out
def _flat(o, p=""):
    if isinstance(o, dict):
        for k, v in o.items(): yield from _flat(v, f"{p}.{k}" if p else k)
    elif isinstance(o, list) and not any(isinstance(x, (dict, list)) for x in o): yield p, o
    elif isinstance(o, list):
        for i, v in enumerate(o): yield from _flat(v, f"{p}[{i}]")
    else: yield p, o
def leafdiff(a, b):
    d = []
    for x, y in zip(_jsonlines(a), _jsonlines(b)):
        fa, fb = dict(_flat(x)), dict(_flat(y))
        for k in sorted(fa.keys() | fb.keys()):
            va, vb = fa.get(k), fb.get(k)
            num = lambda v: isinstance(v, (int, float)) and not isinstance(v, bool)
            if num(va) and num(vb) and abs(va - vb) <= max(1.0, 0.05 * abs(va)): continue
            if va != vb: d.append(f"{k}: tip {json.dumps(va)[:60]}, plant {json.dumps(vb)[:60]}")
    return d
def inksum(f):
    for l in open(f, errors="replace"):
        if l.startswith('{"cells"'):
            try: return json.loads(l)
            except Exception: pass
    return None
def inkbite(a, b):
    ta, tb = inksum(a), inksum(b)
    if not ta or not tb: return None, "no ink summary"
    tm = float(os.environ.get("TIP_MARK_MEDIAN", ta["minMark"]))
    out = []
    if ta["minText"] >= 4.5 > tb["minText"]: out.append(f"words {tb['minText']} under 4.5 (tip {ta['minText']})")
    if tm >= 1.2 > tb["minMark"]: out.append(f"marks {tb['minMark']} under 1.2 (tip {tm})")
    if tm < 1.2: out.append(f"the tip's marks {tm} under 1.2 (the build's red); the plant's {tb['minMark']} against that median")
    if tb.get("markFails", 0) > ta.get("markFails", 0): out.append(f"{tb['markFails']} marks under v11.0.2's floors (tip {ta['markFails']})")
    return out, f"tip words {ta['minText']}, marks {tm}; plant {tb['minText']}, {tb['minMark']}"
SUMMARY = {"g7-provide": "leaf", "g13-safe": "leaf", "g15-baked": "ink", "g15-onestep": "ink"}
L = sys.argv[1]
X = os.environ.get("BITES_PFX", "m12m")
CLAIM = {
    "g2-clock": "op60|fade", "g2-curve": "outside the plate's curve|corner", "g2-lane": "lane|RED", "g2-touch": "touch|restsOpen",
    "g2-rim": "rim", "g2-facehalf": "no face showing|face", "g2-nocut": "hidden|clip is off its lane|lane", "g3-hold": "reverses|turn",
    "g4-ghost": "ghost|overlap|hidden", "g4-scroll": "from rest|last|outside|step", "g4-snap2": "step|last|whole", "s6-words": "overlap",
    "s6-nogate": "box change|folded rows", "g6-flow": "box change", "g6-overflow": "box change", "g9-scope": "root clause|op60",
    "g9-three": "root clause|op60", "g10-rm": "fade|geometry|still fading", "hc3": "fixed edge", "fill1": "carriage held|overlap",
    "s3-moresel": "contrast-more|static-more|more", "dark": "dark", "s3-nodark": "dark", "facerule": "glyph|face",
    "mark": "law 7|last step|against the travel|mark", "g4-openseat": "width change|o427", "xf-outguard": "xfout|largest change",
    "ru127-hold": "rail", "ru140-out": "folds|title",
    "g1-afterseat": '"k2"', "g1-linger": '"k"', "g1-lift": "finger|tapseat|c390", "g1-presshold": "G-1|finger", "g1-frompress": "G-1|finger",
    "g12-scale": "scale|morph-origin|size-scale|expanded-px", "g13-shown": "folded|outside", "g13-tabsvg": 'pass":false',
    "iconword": 'pass":false', "g13-trigseat": 'pass":false|trig', "g14-rmclock": "motion-parity", "g8-exempt": "cell .* FAIL",
    "g8-hold": "foldMs|outside", "g8-nohold": "menu", "hc6": "collapse-closes-overlays", "s4-toggle08": "toggle",
    "s4-channel": "channel|segpair", "s5-ctlglyph": "controls glyph", "s5-tab38": "tab seat", "s5-trigrun": "trigger", "g7-provide": "provide|context",
    "g13-safe": "safe", "g15-baked": "minText|minMark|markFails", "g15-onestep": "minText|minMark|markFails", "touchcure": "touch",
    "g3-return": "return|reverses",
    # the eleventh's plants (m11/plant11.py)
    "ru190-ends": "conc|ends", "ru190-snap": "against the travel|last step", "ru190-segpress": "press", "ru190-platedock": "platedock|seat",
    "ru190-o427": "width change|o427", "ru211-legfloor": "leg|short", "ru207-landing": "glide|placement|seed",
    "ru221-wait": "fold|wait", "ru237-gregg": "gregg|ends", "ru251-pitches": "symmetric|fill", "ru208-yield": "lane|clip|cut",
    "ru209-hold": "leaving face|first row", "ru195-contains": "fold|press", "ru195-empty": "recalc|style",
    "ru194-sync": "forced|layout", "ru246-arms": "493|crash|edge",
    # MEASURE-11 part M: the plants as m11m/plant11m.py names them on the merged tree
    "ru190-ends12": "conc|ends", "ru198-tab0": "width change|o427", "dwell-half": '"k"|fold|wait', "ind-flush": "glide|placement|seed|off|frames|moves",
    "ha3pitch": "symmetric|fill|hasym", "ru195-hasempty": "recalc|style|insert|under", "ru208-nofresh": "lane|clip|cut|carriage",
    "ru209-nohold": "leaving face|first row", "films-held": "films|beside|moves|seat|wrap", "ru194-atrest": "forced|layout|toolbar",
    "ru224-keep": "reserve|plate beside|blank|cut|whole|flush", "ru224-even": "odd|even|middle|cut|whole", "ru237-ignore": "gregg|ends|pad",
    "ru238-onefr": "rmrun|one frame|leg|step|ease", "ru211-floor": "leg|short|law", "ru239-stand": "tab|one frame|jump|focus",
    "ru239-settle": "pressmenu|rest|off by|settle", "ru222-nohold": "pressglide|slides|chosen|press|moves", "ru210-nodip": "overlap|carriage",
    "ru213-cross": "corner|class|outline|sentence", "ru201-inset": "band|fill|fail|RED",
    # MEASURE-12 part M: part H's plants and the s12- plants (each cure S1 to S4 reverted)
    "ru255-noportal": "menu", "g8-nohold+ru255-noportal": "menu", "ru257-margin": "popnb|move", "ru291-lf14": "hasym|symmetric|fill",
    "ru273-squaremark": "outside the plate's curve|curve|corner", "ru273-squarefill": "outside the plate's curve|curve|corner",
    "ru275-late": "reverses|turn|staying|leaving face", "ru314-late": "leaves its path|turn", "ru293-g4all": "from rest|last|outside|step|hidden",
    "ru293-ru140all": "folds|title|head", "ru297-second": "second|FAIL", "ru297-capscale": "capsule|scale|FAIL", "ru260-arms": "corner|arm|FAIL",
    "ru311-mixtokens": "edge|FAIL", "ru214-2pct": "press|1\\.1|FAIL|443", "g8-trigger": "foldMs|outside|linger|scrim",
    "s12-coarse": "odd|even|middle|cut|whole|ends", "s12-noshed": "ends|leftover|equal|room|plate|RU-27|shed",
    "s12-heldall": "pwords|fit|disagree|FAIL", "s12-rects": "forced|layout|stack", "s12-halt": "halt|leg|step|reach|from rest|last",
    "s12-legcross": "leg|short|law|from rest|last|step", "s12-regionslate": "lane|clip|cut|region|outlet",
    "s12-facesunset": "token|FAIL|class|corner", "s12-crossbefore": "corner|token|FAIL|between", "s12-oneframe": "one frame|fade|geometry|step|ease|rm|reduced",
    "s12-floatend": "edge|FAIL", "s12-tabclip": "press|clip|443|FAIL|1\\.1", "s12-typeall": "asa|type|FAIL",
}
RT = re.compile(r'"id":"(rt-[a-z]+|[a-z-]+-rt)"|^(rt-[a-z]+|[a-z-]+-rt) want ')
FAIL = re.compile(r'FAIL|"pass":\s*false|✘|^\s+\d+ failed|AssertionError|Tests\s+\d+ failed|× |(?<![\d.])(?!0 )\d+ RED\b| RED \(|-> RED|Ms":null|"fail":\["|"viol":\["')
def key(s): return re.sub(r"-?\d+(\.\d+)?", "#", re.sub(r"\x1b\[[0-9;]*m", "", s)).strip()[:300]
def classof(s):
    if "root --dock-expand-t" in s: return "position"
    if re.search(r"16\.7 ms move|% of travel|law 7|share", s): return "share"
    if re.search(r"(\b[LRTB]|seat#\d+) (step|last|first|from rest) |\bfrom rest \d", s): return "rate"
    if re.search(r"geometry (moves )?on \d+ (frames|rows)", s): return "time"
    if re.search(r"no face showing for|reverses \d.* ms after|late by|turn at|fade .*values over|still fading|leg \d+ ms|first row \d+ ms after|shortest fade|-> root clause|fade lasts", s): return "time"
    if re.search(r"moves .* in the window's first row|last step|against the median|px per row|largest step", s):
        return "position" if re.search(r"leaving face|carriage held|still clause", s) else "rate"
    return "position"
def clauses(l):
    s = l.strip()
    if RT.search(s) and not s.startswith("{"): return [("RT", s)]
    if s.startswith("{") and s.endswith("}"):
        try: d = json.loads(s)
        except Exception: d = None
        if isinstance(d, dict):
            out = []
            for k, v in d.items():
                if k in ("tag", "engine"): continue
                if k == "rows" and isinstance(v, list):
                    for r in v:
                        if isinstance(r, dict) and RT.search('"id":"%s"' % r.get("id", "")): out.append(("RT", json.dumps(r)[:200]))
                        elif isinstance(r, dict) and r.get("ok") is False: out.append(("", "%s FAIL %s" % (r.get("id"), json.dumps(r)[:160])))
                    continue
                if k == "cells" and isinstance(v, dict):
                    out += [("", "cell %s FAIL" % n) for n, x in v.items() if x is False]
                    continue
                t = json.dumps({k: v}, separators=(",", ":"))
                if FAIL.search(t): out.append(("", t[:300]))
            return out
    m = re.search(r"(\[\{.*\}\])\s*$", s)
    if m:
        try: return [("", "%s: %s" % (x.get("mark"), v)) for x in json.loads(m.group(1)) for v in x.get("viol", [])]
        except Exception: pass
    i = s.find("FAIL: ")
    if i >= 0: return [("", c.strip()) for c in re.split(r"; (?![^(]*\))", s[i + 6:])]
    if FAIL.search(s): return [("", s)]
    return []
def read(f):
    if not os.path.exists(f): return None
    raw = open(f, errors="replace").read().splitlines()
    clock, fails, rt, sec = {}, Counter(), [], None
    texts = {}
    for l in raw:
        if l.startswith("-- the WebKit row clock"): sec = "clock"; continue
        if l.startswith("-- judge"): sec = "judge"
        if sec == "clock":
            m = re.match(r"(p\d+-[a-z0-9-]+)\S*\s+webkit\s+rows\s+\d+\s+(?:interval )?median ([\d.]+) p90 [\d.]+ (?:max|largest) ([\d.]+)", l)
            if m: clock[m.group(1)] = (float(m.group(2)), float(m.group(3)))
            continue
        if l.startswith(("OK ", "applied", "==", "reverted")): continue
        scen = (re.search(r"\b(p\d+-[a-z0-9-]+)", l) or [None, "-"])[1]
        for tag, c in clauses(l):
            if tag == "RT": rt.append(c); continue
            k = scen + " " + key(c); fails[k] += 1; texts[k] = (scen, c)
    return dict(clock=clock, fails=fails, rt=rt, texts=texts, applied=any(l.startswith("applied") for l in raw),
                bad=[l for l in raw if l.startswith(("BAD", "apply failed", "plant site not on the tip"))])
def verdict(cls, c, gap):
    nums = [float(x) for x in re.findall(r"-?\d+(?:\.\d+)?", c)]
    b = re.search(r"bound ([\d.]+)|>\s*([\d.]+)", c); b = float(next(x for x in b.groups() if x)) if b else None
    if gap is None: return True, "no rows (a DOM cell): counts as position"
    med, mx = gap
    if cls == "position": return True, "position fail, counts at any interval (largest gap %s ms)" % mx
    if cls == "time":
        ms = [float(x) for x in re.findall(r"([\d.]+) ?ms\b", c)]
        r = next((x for x in ms if x != b), None)
        if r is None or b is None: return True, "time, no reading and bound to set the margin"
        return (abs(r - b) > 2 * med), "time, %s against %s, margin %.1f ms" % (r, b, 2 * med)
    if cls == "rate":
        if not nums or b is None: return True, "rate, no bound"
        return (nums[0] / med > b / 8.33), "rate, %.4f px/ms against %.4f" % (nums[0] / med, b / 8.33)
    return False, "share: read on rows (m11/law11.mjs), printed here"
plants = sys.argv[2:] or sorted({re.sub(rf"^{X}-plant-(tip-)?|(\.webkit)?\.txt$", "", f) for f in os.listdir(L) if f.startswith(f"{X}-plant-") and f.endswith(".txt")})
plants = [p for p in plants if "." not in p and p != "hc3b"]
for p in plants:
    for eng, suf in (("chromium", ".txt"), ("webkit", ".webkit.txt")):
        pl, tp = read(f"{L}/{X}-plant-{p}{suf}"), read(f"{L}/{X}-plant-tip-{p}{suf}")
        if pl is None and tp is None: continue
        if pl is None or tp is None: print(f"{p:16} {eng:8} {'plant' if pl is None else 'tip'} log missing"); continue
        if pl["bad"]: print(f"{p:16} {eng:8} NOT APPLIED: {pl['bad'][0][:120]}"); continue
        if p in SUMMARY:
            a_, b_ = f"{L}/{X}-plant-tip-{p}{suf}", f"{L}/{X}-plant-{p}{suf}"
            if SUMMARY[p] == "leaf":
                ld = leafdiff(a_, b_); v = "bites" if ld else "does not bite"
                print(f"{p:16} {eng:8} {v:13} | leaf by leaf (bites10m's rule): {len(ld)} differ" + (": " + "; ".join(ld[:3]) if ld else ""))
            else:
                ib, note = inkbite(a_, b_); v = "bites" if ib else "does not bite"
                print(f"{p:16} {eng:8} {v:13} | ink summary (bites10m's rule): {'; '.join(ib or [])} | {note}")
            continue
        new = [(k, n - tp["fails"].get(k, 0)) for k, n in pl["fails"].items() if n > tp["fails"].get(k, 0)]
        rx = re.compile(CLAIM.get(p, r"(?!)"))
        counted, printed, apart = [], [], []
        for k, n in new:
            scen, c = pl["texts"][k]
            cls = classof(c)
            gap = pl["clock"].get(scen) if eng == "webkit" else None
            if eng == "chromium": ok, why = True, "Chromium decides"
            else: ok, why = verdict(cls, c, gap)
            row = f"{scen} [{cls}] +{n}: {c[:150]} ({why})"
            if not rx.search(c): apart.append(row)
            elif ok: counted.append(row)
            else: printed.append(row)
        v = "bites" if counted else ("bite printed" if printed else "does not bite")
        rtn = f" | {len(pl['rt'])} reduced-transparency cell(s) not run in this engine" if eng == "webkit" and pl["rt"] else ""
        print(f"{p:16} {eng:8} {v:13} | claimed clause: {len(counted)} counted, {len(printed)} printed | {len(apart)} other added clause(s) apart{rtn}")
        for r in counted[:3]: print(f"    counted  {r}")
        for r in printed[:3]: print(f"    printed  {r}")
        for r in apart[:3]: print(f"    apart    {r}")
