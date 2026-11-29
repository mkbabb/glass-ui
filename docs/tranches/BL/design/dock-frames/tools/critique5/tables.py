# tables.py <engine>: prints this critic's readings for one engine (tools/critique5/readings).
import json, sys, os
E = sys.argv[1]
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "readings")
def load(n):
    p = os.path.join(R, f"{n}-{E}.json")
    return json.load(open(p)) if os.path.exists(p) else None
def rng(v):
    v = [x for x in v if x is not None]
    if not v: return "-"
    a, b = min(v), max(v)
    return f"{a:g}" if a == b else f"{a:g} to {b:g}"
d = load("critic5")
if d:
    print("## quarter (dock close after a slow open lands; 80 ms task)")
    for t, c in d["cells"].items():
        q = c.get("quarter")
        if not isinstance(q, list): print(t, q); continue
        for way in ("arm", "first"):
            for gap, ld in ((20, False), (20, True), (400, True)):
                rs = [r for r in q if r["way"] == way and r["gap"] == gap and r["load"] == ld and r["close"]]
                print(f"| {t} | {way} | {'fresh' if not ld else f'gap {gap}'} | {rng([r['close']['face'] for r in rs])} | {rng([r['close']['plate'] for r in rs])} | {rng([r['gapMs'] for r in rs])} |")
    print("## quarterexit (Sheet close after the Dialog over it leaves an 80 ms page)")
    for t, c in d["cells"].items():
        q = c.get("quarterexit")
        if not isinstance(q, list): print(t, q); continue
        for way in ("task", "first"):
            for gap, ld in ((20, False), (20, True), (400, True)):
                rs = [r for r in q if r["way"] == way and r["gap"] == gap and r["load"] == ld]
                print(f"| {t} | {way} | {'fresh' if not ld else f'gap {gap}'} | {rng([r['sheetStepPx'] for r in rs])} | {rs[0]['open'] if rs else '-'} |")
d = load("critic4")
if d:
    print("## stale / stalexit / middrop / keyed")
    for t, c in d["cells"].items():
        s = c["stale"]
        for ph in ("fresh", "stale"):
            print(f"| {t} | stale {ph} | open face {rng([r['open']['face'] for r in s[ph]])} | close face {rng([r['close']['face'] for r in s[ph]])} | plate {rng([r['open']['plate']['maxShare'] for r in s[ph]] + [r['close']['plate']['maxShare'] for r in s[ph]])} |")
        sx = c["stalexit"]
        for ph in ("fresh", "stale"):
            dl = [r["largest"] for r in sx[ph] if r["which"] == "dialog"]
            sh = [r["largestPx"] for r in sx[ph] if r["which"] == "sheet"]
            print(f"| {t} | stalexit {ph} | dialog {rng(dl)} | sheet {rng(sh)} px |")
        m = c["middrop"]["morphs"]
        print(f"| {t} | middrop | open face {rng([x['open']['face'] for x in m])} | close face {rng([x['close']['face'] for x in m])} |")
        k = c["keyed"]
        print(f"| {t} | keyed | lowest {k['lowest']} | under half {k['framesUnderHalf']} of {k['frames']} | largest fall {k['largestFall']} |")
for name in ("round3", "ship"):
    d = load(name)
    if not d: continue
    print(f"## {name}: steady, inframe, ticker, badge, exits")
    for t, c in d["cells"].items():
        st = c.get("steady")
        if st and "morphs" in st:
            by = {}
            for m in st["morphs"]:
                for ph in ("open", "close"):
                    x = m.get(ph)
                    if x: by.setdefault(m["busyMs"], []).append(x)
            for b, xs in sorted(by.items()):
                print(f"| {t} | steady busy {b} | median frame {rng([x['medianFrameMs'] for x in xs])} | plate lands {rng([x['plateWithinHalfPxMs'] for x in xs])} | morphing {rng([x['morphingMs'] for x in xs])} |")
        if "inframe" in c: print(f"| {t} | inframe | {c['inframe'].get('widthStepsFromReversal')} |")
        if "ticker" in c:
            tk = c["ticker"]; print(f"| {t} | ticker | 100 ms lowest {tk['every100ms']['lowest']}, 1000 ms lowest {tk['every1000ms']['lowest']} |")
        if "badge" in c: print(f"| {t} | badge | lowest {c['badge']['svgBesideTheCount']['lowest']} |")
        for cell, key in (("exit", "lane80"), ("exitreduced", "lane80"), ("exitlong", "hold80")):
            if cell not in c: continue
            rows = c[cell][key]
            for w in ("dialog", "sheet"):
                rs = [r for r in rows if r["which"] == w]
                print(f"| {t} | {cell} | {w} | clock {rng([r['clockMs'] for r in rs])} | gone {rng([r['goneMs'] for r in rs])} | over {rng([r['overClockMs'] for r in rs])} | frame {rng([r['frameMs'] for r in rs])} | step {rng([r['largestOpacityStep'] for r in rs])} |")
        if "squeeze" in c:
            sq = c["squeeze"]
            print(f"| {t} | squeeze | {json.dumps(sq)[:900]} |")
d = load("round2")
if d:
    print("## round2: cpu (4x throttle in Chromium), long (80 ms task)")
    for t, c in d["cells"].items():
        cp = c.get("cpu")
        if cp and "morphs" in cp:
            for ph in ("open", "close"):
                xs = [m[ph] for m in cp["morphs"] if m.get(ph)]
                over = sum(1 for x in xs if x["face"] > 0.4)
                print(f"| {t} | cpu {ph} | face {rng([x['face'] for x in xs])} ({over} of {len(xs)} over 0.4) | first3 plate {rng([x['first3']['plate'] for x in xs])} | plate {rng([x['plate']['maxShare'] for x in xs])} | first4 dts max {rng([max(x['dts']) for x in xs])} | ms {rng([x['ms'] for x in xs])} |")
        lg = c.get("long")
        if lg and "morphs" in lg:
            for way, ms in lg["morphs"].items():
                for ph in ("open", "close"):
                    xs = [m[ph] for m in ms if m.get(ph)]
                    print(f"| {t} | long {way} {ph} | face {rng([x['face'] for x in xs])} | first3 plate {rng([x['first3']['plate'] for x in xs])} | plate {rng([x['plate']['maxShare'] for x in xs])} |")
d = load("round4")
if d:
    print("## round4: hoverfade, moved, swapglyph")
    for t, c in d["cells"].items():
        for k, v in c.items(): print(f"| {t} | {k} | {json.dumps(v)[:400]} |")
