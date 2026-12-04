"""sum2.py <json...>: the round-7 critic's lines for the groups round 6 did not read over the
new head: refuse, rev, flip, holdesc, freeze (sidehold), select, wheel, wclose. One line per
cell: where the box ended, its largest one-frame step and the dim's, and per group:
  refuse   from the release: the farthest the box went toward the edge, when it turned, when
           it came to rest and where, the asks, the open state and the detent;
  rev/flip the box's heights (one size throughout or not), and leave-finished;
  holdesc  the box under the press, the open state and the counts;
  freeze   the box under the press and the counts;
  select   whether the plate's animation ran through the press;
  wheel    each read's page scroll (and the region's);
  wclose   the wheels kept and passed, before and after the plate went, and the page's scroll."""
import json, sys

def rest_at(f, key, tol=0.5):
    """the first frame from which the box holds within tol px to the end"""
    if not f: return None
    end = f[-1].get(key)
    for i, x in enumerate(f):
        if x.get(key) is None: continue
        if all(y.get(key) is not None and abs(y[key] - end) <= tol for y in f[i:]):
            return x["t"]
    return None

for path in sys.argv[1:]:
    for r in json.load(open(path)):
        f = r.get("frames") or []
        side = r.get("s") == "side"
        key = "left" if side else "top"
        marks = r.get("marks") or []
        tag = " ".join(str(x) for x in [r["label"], r["engine"], r["group"], r.get("kind") or "", r.get("lead") or "", r.get("refuse") or "", "side" if side else "bot", "nm" if r.get("nm") else "", "dark" if r.get("dark") else "", "rm" if r.get("rm") else "", "touch" if r.get("touch") else ""] if x != "")
        if r.get("error"):
            print(tag, "| ERROR", r["error"][:240]); continue
        step = dim = 0.0
        for a, b in zip(f, f[1:]):
            if a.get(key) is not None and b.get(key) is not None: step = max(step, abs(b[key] - a[key]))
            if a.get("scrim") is not None and b.get("scrim") is not None: dim = max(dim, abs(b["scrim"] - a["scrim"]))
        last = f[-1] if f else {}
        out = [tag, f"end {key}={last.get(key)} h={last.get('h')} w={last.get('w')} scrim={last.get('scrim')} present={last.get('present')}", f"step={step:.2f} dim={dim:.3f}"]
        lf = [m["t"] for m in marks if m["what"] == "leave-finished"]
        g = r["group"]
        if g == "refuse":
            t0 = next((m["t"] for m in marks if m["what"] == "release"), None)
            after = [x for x in f if t0 is not None and x["t"] >= t0 and x.get(key) is not None]
            if after:
                far = max(after, key=lambda x: x[key])
                out.append(f"from release: {key} {after[0][key]} -> farthest {far[key]} at +{round(far['t'] - t0)} -> rest {after[-1][key]} at +{None if rest_at(after, key) is None else round(rest_at(after, key) - t0)}")
                out.append(f"sizes after release={sorted({x['h'] if not side else x['w'] for x in after if x.get('h')})[:3]}...")
            out.append(f"asks={r.get('asks')} open={r.get('open')} detent={r.get('detent')} lf={lf}")
            out.append("marks=" + " ".join(f"{m['t']}:{m['what']}" for m in marks if m["what"] in ("press", "release", "ask", "host-close", "leave-finished")))
        elif g in ("rev", "flip"):
            hs = sorted({round(x["h"] if not side else x["w"], 1) for x in f if x.get("h")})
            out.append(f"sizes={hs[:5]}{'...' if len(hs) > 5 else ''} lf={lf}")
            out.append("marks=" + " ".join(f"{m['t']}:{m['what']}" for m in marks if m["what"] in ("close", "reopen", "reclose", "leave-finished")))
        elif g in ("holdesc", "freeze"):
            d0 = next((m["t"] for m in marks if m["what"].startswith("pointerdown")), None)
            u0 = next((m["t"] for m in marks if d0 is not None and m["t"] > d0 and m["what"].split(":")[0] in ("pointerup", "pointercancel")), None)
            span = [x.get(key) for x in f if d0 is not None and x["t"] >= d0 and (u0 is None or x["t"] <= u0) and x.get(key) is not None]
            if span: out.append(f"press->release ({None if u0 is None else round(u0 - d0)} ms): {key} {span[0]} -> {span[-1]} (moved {max(span) - min(span):.2f})")
            out.append(f"counts={r.get('counts')} open={r.get('open')} lf={lf}")
            out.append("ev=" + " ".join(f"{m['t']}:{m['what']}" for m in marks if m["what"].split(':')[0] in ("pointerdown", "pointerup", "click", "escape", "up", "leave-finished")))
        elif g == "select":
            d0 = next((m["t"] for m in marks if m["what"].startswith("pointerdown")), None)
            plays = [x.get("play") for x in f if d0 is not None and d0 <= x["t"] <= d0 + 100]
            out.append(f"aim on={next((m['what'] for m in marks if m['what'].startswith('pointerdown')), None)} play under press={sorted(set(plays))}")
        elif g == "wheel":
            out.append(" ".join(f"{x['at']}:{x['dy']}" + (f"/{x['region']}" if 'region' in x else '') + (f"/present={x['present']}" if 'present' in x else '') for x in r.get("reads") or []))
        elif g == "wclose":
            wh = [m["what"] for m in marks if m["what"].startswith("wheel:")]
            kept = sum(1 for w in wh if ":kept:" in w); page = [w for w in wh if ":page:" in w]
            gone_kept = sum(1 for w in wh if w.endswith(":gone") and ":kept:" in w)
            out.append(f"wheels kept={kept} passed={len(page)} (first passed: {page[:3]}) kept after gone={gone_kept} reads={r.get('reads')} lf={lf}")
        if g == "hs3":
            tops = [x.get(key) for x in f if x.get(key) is not None]
            out.append(f"{r.get('kind')} {'touch' if r.get('touch') else 'mouse'}: {key} {tops[0] if tops else None} -> min {min(tops) if tops else None} -> end {tops[-1] if tops else None} counts={r.get('counts')} detent={r.get('detent')}")
            out.append("ev=" + " ".join(f"{m['t']}:{m['what']}" for m in marks if m["what"].split(':')[0] in ("pointerdown", "pointerup", "pointercancel", "click")))
        print(" | ".join(out))
