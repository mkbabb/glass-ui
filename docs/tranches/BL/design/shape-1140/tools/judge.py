#!/usr/bin/env python3
"""judge.py <base.json> <cure.json> [out.md]: judges the witness cells (tools/witness.mjs)
of v11.3.0 and the cure side by side, one line a cell and view, and prints a table. A cell
holds when every reading in it holds; the base column says whether v11.3.0 holds it (a red
on the base is what the cure changes)."""
import json, re, sys

def load(p):
    return json.load(open(p))

def outer_visible(layers):
    n = 0
    for l in layers:
        if re.search(r"\binset\b", l):
            continue
        m = re.search(r"(?:rgba?|oklab|oklch|lab|lch|color|hsla?)\([^)]*\)|transparent", l)
        if not m or m.group(0) == "transparent":
            continue
        c = m.group(0)
        a = re.search(r"/\s*([\d.]+%?)\s*\)$", c) or (re.search(r",\s*([\d.]+)\s*\)$", c) if c.startswith("rgba") else None)
        if a and float(a.group(1).rstrip("%")) == 0:
            continue
        lens = re.findall(r"-?[\d.]+px", l.replace(c, ""))
        if all(float(x[:-2]) == 0 for x in lens):
            continue
        n += 1
    return n

def px(v):
    t = (v or "").split(" ")[0]
    return float(t[:-2]) if t.endswith("px") else None

def j_controls(x):
    rows = [r for r in x["rows"] if r["ok"] is not None]
    bad = [r for r in rows if not r["ok"]]
    by = {}
    for r in rows:
        by.setdefault(r["role"], [0, 0])
        by[r["role"]][0] += 1
        by[r["role"]][1] += 0 if r["ok"] else 1
    chips = {r["cell"]: r["r"][0] for r in x["rows"] if r["cell"].startswith("chip-") and r["cls"].startswith("glass-chip")}
    note = " ".join(f"{k}:{v[0] - v[1]}/{v[0]}" for k, v in sorted(by.items()))
    note += " | chips " + " ".join(f"{k[5:]}={v}" for k, v in sorted(chips.items()))
    if bad:
        note += " | off: " + "; ".join(sorted({f"{r['role']} {r['cls'] or r['slot']} {r['r'][0]}" for r in bad}))[:300]
    return not bad, note

def j_theme(x):
    bad = [r for part in ("controls", "surfaces") for r in x[part]["rows"] if r["ok"] is False]
    ok = not bad and x["relayInDialog"] == "4px"
    note = f"rows {sum(len(x[p]['rows']) for p in ('controls', 'surfaces'))}, off {len(bad)}, relay in a Dialog {x['relayInDialog']}"
    if bad:
        note += " | off: " + "; ".join(sorted({f"{r['role']} {r['cls'] or r['slot']} {r['r'][0]}" for r in bad}))[:300]
    return ok, note

def j_bar(x):
    # A wrapped control takes the bar and draws the root's 2 px; the Button's long label
    # wraps at every view, the toggle item's not at every one (then it is no bar, and is
    # listed, not judged).
    ok = True
    parts = []
    for p in ("fine", "coarse"):
        y = x[p]
        for k in ("wrappedButton", "wrappedToggle"):
            z = y[k]
            if k == "wrappedButton":
                ok &= bool(z and z["shape"] == "bar")
            if z and z["shape"] == "bar":
                ok &= z["r"] == "2px"
            parts.append(f"{p} {k} {z['shape'] if z else '-'} {z['r'] if z else '-'} h{z['h'] if z else '-'}")
        parts.append(f"{p} pointer coarse={y['coarse']}")
    return ok, "; ".join(parts)

def is_clear(c):
    return c in ("rgba(0, 0, 0, 0)", "transparent") or re.search(r"/\s*0\)$", c or "") is not None

def j_seated(x, base=False):
    ok = True
    notes = []
    for s in ("dock", "popover"):
        if s not in x or x[s] is None:
            return False, f"no {s} set"
        y = x[s]
        plates = []
        for k in ("track", "field", "trigger", "itemOff"):
            z = y[k]
            own = (not is_clear(z["bg"])) or (z["backdrop"] not in ("none", None))
            if k == "track":
                own = own or z["shadow"] != "none"
            if own:
                plates.append(k)
        st = y.get("sliderTrack")
        if st and (st["backdrop"] not in ("none", None) or st["shadow"] != "none"):
            plates.append("sliderTrack")
        con = {k: (v.get("ratio") if isinstance(v, dict) else None) for k, v in y["contrast"].items()}
        low = [k for k, v in con.items() if v is None or v < 3]
        ok &= not plates and not low
        notes.append(f"{s}: rung {y.get('inkPerimeter', '?')} own plates [{','.join(plates)}] contrast " + " ".join(f"{k}={v}" for k, v in con.items()))
    for s in ("bare", "card"):
        y = x.get(s)
        if y and "contrast" in y:
            con = {k: (v.get("ratio") if isinstance(v, dict) else None) for k, v in y["contrast"].items()}
            notes.append(f"{s} (not judged): rung {y.get('inkPerimeter', '?')} " + " ".join(f"{k}={v}" for k, v in con.items()))
    bare = x["bare"]
    notes.append("bare field fill " + ("clear" if is_clear(bare["field"]["bg"]) else "drawn") + f", backdrop {bare['field']['backdrop']}")
    return ok, "; ".join(notes)

def j_reach(x, want):
    a = x["atStart"]
    m = x["midway"]
    pill_end = [px(a["pill"][1]), px(a["pill"][2])] if a["pill"] else None
    pill_mid = [px(v) for v in m["pill"]] if m["pill"] else None
    rounded = [px(v) for v in a["rounded"]] if a["rounded"] else None
    ok = pill_end and all(v == want for v in pill_end) and rounded and all(v == want for v in rounded)
    return bool(ok), f"pill at start {a['pill']}; midway {m['pill']}; rounded {a['rounded']}; seats {a['seats']}"

def j_opaque(x, engine):
    ok = True
    notes = []
    for which, modes in x.items():
        sh, op = modes["shipped"], modes["opaque"]
        rd = modes.get("reduce")
        for k, o in op["surfaces"].items():
            if k in ("halo", "veil"):
                hidden = o["display"] == "none"
                ok &= hidden
                if not hidden:
                    notes.append(f"{which}.{k} shown")
                continue
            if o["backdrop"] not in ("none", None):
                ok = False
                notes.append(f"{which}.{k} backdrop {o['backdrop'][:30]}")
            if k == "cardUnderDiv":
                # Shipped: the switch on a <div> is inert, so the Card under it paints
                # as the plain Card beside it.
                a, b = sh["surfaces"][k], sh["surfaces"]["card"]
                if a["bg"] != b["bg"] or a["rim"] != b["rim"] or a["backdrop"] != b["backdrop"]:
                    ok = False
                    notes.append(f"{which}.{k} moved under a div")
                continue
            if rd and k in rd["surfaces"]:
                r = rd["surfaces"][k]
                if o["bg"] != r["bg"] or o["rim"] != r["rim"] or o["bgImage"] != r["bgImage"]:
                    ok = False
                    notes.append(f"{which}.{k} differs from reduce")
        if op["rootBg"] != sh["rootBg"] or op["bodyBg"] != sh["bodyBg"]:
            ok = False
            notes.append(f"{which} root/body moved")
        left = [z for z in op.get("scan", []) if not z["dock"]]
        if left:
            ok = False
            notes.append(f"{which} scan: " + ", ".join(sorted({z['el'][:40] + ' ' + z['b'][:24] for z in left}))[:200])
    return ok, ("; ".join(notes[:8]) or "every surface equals reduced transparency, backdrop none, root and body unchanged, a div switch inert") + ("" if engine == "chromium" else " (WebKit: no emulated reduce; backdrop and root only)")

def j_shadow(x):
    worst = {}
    for which, modes in x.items():
        for k, o in modes["shipped"]["surfaces"].items():
            if k.startswith("button"):
                continue
            n = outer_visible(o["outer"])
            worst[k] = max(worst.get(k, 0), n)
    ok = all(v <= 1 for v in worst.values())
    return ok, " ".join(f"{k}={v}" for k, v in sorted(worst.items()))

def layer_nums(bs):
    """The outer layers of a box-shadow, each as its px lengths."""
    out = []
    depth, cur, parts = 0, "", []
    for ch in bs or "":
        depth += ch == "("
        depth -= ch == ")"
        if ch == "," and depth == 0:
            parts.append(cur.strip())
            cur = ""
        else:
            cur += ch
    parts.append(cur.strip())
    for l in parts:
        if not l or l == "none" or re.search(r"\binset\b", l):
            continue
        if outer_visible([l]) == 0:
            continue
        c = re.search(r"(?:rgba?|oklab|oklch|lab|lch|color|hsla?)\([^)]*\)", l)
        rest = l.replace(c.group(0), "") if c else l
        out.append(([float(v[:-2]) for v in re.findall(r"-?[\d.]+px", rest)], c.group(0) if c else ""))
    return out

def j_focus(x):
    r, f = x["rest"], x["focused"]
    notes = []
    ok = True
    for k in ("glass-card", "card-hook"):
        ok &= bool(f[k]["focusVisible"])
    gr, gf = layer_nums(r["glass-card"]["shadow"]), layer_nums(f["glass-card"]["shadow"])
    held = gr == gf
    ok &= held
    notes.append(f"glass-card rest {gr} focus {gf} ({'holds' if held else 'moves'}; border {r['glass-card']['border']} -> {f['glass-card']['border']})")
    hr, hf = layer_nums(r["card-hook"]["shadow"]), layer_nums(f["card-hook"]["shadow"])
    # Lifts: its widest outer layer at focus is wider than at rest (v11.3.0 draws three
    # layers at rest; the one-layer reading is the shadow cell's).
    lifts = bool(hr and hf) and max(l[0][2] for l in hf) > max(l[0][2] for l in hr)
    ok &= lifts
    notes.append(f"11.2.1 hook rest {hr} focus {hf} ({'lifts' if lifts else 'does not lift'})")
    em = r["card-embed"]["shadow"]
    ok &= em == "none"
    notes.append(f"value.js embed {em[:60]}")
    notes.append(f"plain card {layer_nums(r['card']['shadow'])}")
    return ok, "; ".join(notes)

def judge(d, view, cell, base_flag):
    c = d["cells"].get("opaque" if cell == "shadow" else cell, {}).get(view)
    if c is None:
        return None, "-"
    if cell == "controls":
        return j_controls(c)
    if cell == "theme":
        return j_theme(c)
    if cell == "bar":
        return j_bar(c)
    if cell == "seated":
        return j_seated(c)
    if cell == "reach":
        return j_reach(c, 10)
    if cell == "opaque":
        return j_opaque(c, d["engine"])
    if cell == "shadow":
        return j_shadow(c)
    if cell == "focus":
        return j_focus(c)

def main():
    base, cure = load(sys.argv[1]), load(sys.argv[2])
    lines = [f"| cell | view | v11.3.0 | cure | cure reading |", "|---|---|---|---|---|"]
    allok = True
    for cell in ("controls", "theme", "bar", "seated", "reach", "opaque", "shadow", "focus"):
        src = "opaque" if cell == "shadow" else cell
        for view in sorted(cure["cells"].get(src, {})):
            bo, _ = judge(base, view, cell, True)
            co, note = judge(cure, view, cell, False)
            allok &= bool(co)
            mark = lambda v: "-" if v is None else ("holds" if v else "fails")
            lines.append(f"| {cell} | {view} | {mark(bo)} | {mark(co)} | {note} |")
    text = "\n".join(lines)
    print(text)
    print("\nCURE HOLDS EVERY CELL" if allok else "\nCURE FAILS A CELL")
    if len(sys.argv) > 3:
        open(sys.argv[3], "w").write(f"{cure['engine']}: {base['dist']} against {cure['dist']}\n\n{text}\n")

main()
