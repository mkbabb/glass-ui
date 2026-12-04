"""sum.py <json>: the round-7 critic's copy of r6/sum.py, with the page habits (nodrag, noctx)
in the tag, longpress read as the lost groups are, and the box from the press to its release
(the first pointerup, pointercancel or dragend after the press). Round 6's copy of the round-5 critic's summary (critic5/sum.py), with the
lostall variant (end) in the tag, linkdrag read as the lost groups are, and for both the
box at the page click and the first frame it stood there, from the press. The critic's summary: For each cell: the box at
the end, the largest one-frame step of the box and the dim, and per group:
  reopen     the frames from the reopen mark: the box's edge on its first frames, whether it
             starts past the edge, the largest gap between the plate's and the frost sampler's
             edge, and the reads (scrim, plate, sampler) after each step;
  lost*      the box's movement while the press is held, the clicks and the counts."""
import json, sys

rows = json.load(open(sys.argv[1]))
for r in rows:
    f = r.get("frames") or []
    side = r.get("s") == "side"
    key = "left" if side else "top"
    marks = r.get("marks") or []
    tag = " ".join(str(x) for x in [r["label"], r["engine"], r["group"], r.get("how") or r.get("lead") or "", r.get("end") or "", "nodrag" if r.get("nodrag") else "", "noctx" if r.get("noctx") else "", "nm" if r.get("nm") else "", r.get("refuse") or "", "touch" if r.get("touch") else "", "side" if side else "bot", "uoh" if r.get("uoh") else "", "dark" if r.get("dark") else "", "rm" if r.get("rm") else ""] if x != "")
    if r.get("error"):
        print(tag, "ERROR", r["error"][:200]); continue
    last = f[-1] if f else {}
    step = dim = 0
    for a, b in zip(f, f[1:]):
        if a.get(key) is not None and b.get(key) is not None:
            step = max(step, abs(b[key] - a[key]))
        if a.get("scrim") is not None and b.get("scrim") is not None:
            dim = max(dim, abs(b["scrim"] - a["scrim"]))
    out = [tag, f"end {key}={last.get(key)} scrim={last.get('scrim')} present={last.get('present')}", f"step={step:.2f} dim={dim:.3f}"]
    if r["group"] == "reopen":
        t_re = next((m["t"] for m in marks if m["what"] == "reopen"), None)
        t_lf = [m["t"] for m in marks if m["what"] == "leave-finished"]
        out.append(f"reopen@{t_re} lf@{t_lf}")
        if t_re is not None:
            after = [x for x in f if x["t"] >= t_re]
            seq = [x.get(key) for x in after[:8]]
            out.append(f"first8 {key}={seq}")
            out.append("first8 scrim=" + str([x.get("scrim") for x in after[:8]]))
            gap = 0
            for x in after:
                if x.get(key) is not None and x.get("halo") is not None:
                    gap = max(gap, abs(x["halo"] - x[key]))
            out.append(f"halo-gap max={gap:.2f}")
            rest = None
            for x in after:
                if x.get(key) is not None:
                    rest = x[key]; break
            out.append(f"first-present {key}={rest}")
        for rd in r.get("reads") or []:
            s = rd.get("scrim"); p = rd.get("plate"); h = rd.get("halo")
            out.append(f"[{rd['at']}] scrim={None if not s else (s['shown'], round(s['opacity'],3), s['inline'], s['anims'])} plate={None if not p else (p['top'], p['left'], p['anims'])} halo={None if not h else (h['top'], h['left'], h['anims'], h['pin'])}")
    if r["group"] in ("lost", "losttouch", "lostall", "linkdrag", "armctx", "longpress"):
        d0 = next((m["t"] for m in marks if m["what"].startswith("pointerdown")), None)
        if d0 is not None:
            u0 = next((m["t"] for m in marks if m["t"] > d0 and m["what"].split(":")[0] in ("pointerup", "pointercancel", "dragend")), None)
            span = [x.get(key) for x in f if x["t"] >= d0 and (u0 is None or x["t"] <= u0) and x.get(key) is not None]
            if span:
                out.append(f"press->release ({None if u0 is None else round(u0 - d0)} ms): {key} {span[0]} -> {span[-1]}, moved {abs(span[-1] - span[0]):.2f}")
        t_eat = next((m["t"] for m in marks if m["what"] == "eat-off"), None)
        downs = [m["t"] for m in marks if m["what"].startswith("pointerdown")]
        t0 = downs[0] if downs else None
        if t0 is not None:
            held = [x.get(key) for x in f if x["t"] >= t0 and (t_eat is None or x["t"] <= t_eat) and x.get(key) is not None]
            if held:
                out.append(f"under press: {key} {held[0]} -> {held[-1]} (min {min(held)}, max {max(held)}) over {len(held)} frames")
        out.append(f"counts={r.get('counts')}")
        clicks = [m["what"] for m in marks if m["what"].startswith("click")]
        out.append(f"clicks={clicks}")
        seen = [f"{m['t']}:{m['what']}" for m in marks if m["what"].split(":")[0] in ("contextmenu", "dragstart", "dragend", "pointerup", "pointercancel", "menu-sent", "drag-sent", "eat-off", "page-click")]
        out.append(f"events={seen}")
        t_pc = next((m["t"] for m in marks if m["what"] == "page-click"), None)
        if t0 is not None:
            before = [x for x in f if x.get(key) is not None and (t_pc is None or x["t"] <= t_pc)]
            if before:
                at = before[-1][key]
                first = next((x["t"] for x in before if x["t"] >= t0 and abs(x[key] - at) < 0.05 and all(abs(y[key] - at) < 0.05 for y in before if y["t"] >= x["t"])), None)
                out.append(f"before page click {key}={at}, there from press+{None if first is None else round(first - t0)} ms")
        for rd in r.get("reads") or []:
            if rd.get("clicks") is not None:
                out.append(f"clickev={rd['clicks']}")
        # where the box stood each 100 ms from the press
        if t0 is not None:
            pts = []
            for k in range(0, 2200, 200):
                near = [x for x in f if x["t"] >= t0 + k]
                if near: pts.append((k, near[0].get(key)))
            out.append(f"from press: {pts}")
    if r["group"] == "uoh":
        for rd in r.get("reads") or []:
            s = rd.get("scrim")
            out.append(f"[{rd['at']}] {None if not s else (s['shown'], round(s['opacity'],3), s['inline'], s['anims'])}")
    print(" | ".join(out))
