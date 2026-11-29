"""summarize-r5.py: the fifth round's tables (round 3 of the cure), from data/r5/.

    python3 -I summarize-r5.py [section ...]

Sections: swipe, modal, fine, exits, rows, nested, cuts. With none, all of them.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(HERE, "data", "r5")


def load(name):
    p = os.path.join(D, name)
    if not os.path.exists(p):
        return None
    with open(p) as f:
        return json.load(f)


def bold(v, red):
    return f"**{v}**" if red else str(v)


def swipe_cell(r):
    """One probe cell as 'where v/^' page moves, the list's own scroll, open/close moves."""
    if r is None:
        return "not read"
    if r.get("error"):
        return "error: " + r["error"][:80]
    parts = []
    for w in r.get("swipes", []):
        if w.get("skipped"):
            continue
        d = w["post"]["scrollY"] - w["pre"]["scrollY"]
        ls = None
        if w["pre"].get("list") and w["post"].get("list") and w["pre"]["list"].get("present"):
            ls = w["post"]["list"]["scrollTop"] - w["pre"]["list"]["scrollTop"]
        tag = f"{w['where']}{'v' if w['dy'] > 0 else '^'}"
        txt = f"{tag} {d:+d}" if d else f"{tag} 0"
        if ls:
            txt += f" (list {ls:+d})"
        parts.append(bold(txt, d != 0))
    o = r.get("afterOpen", {}) or {}
    b = r.get("before", {}) or {}
    c = r.get("afterClose", {}) or {}
    oc = []
    if o and b and o.get("scrollY") != b.get("scrollY"):
        oc.append(bold(f"open {o['scrollY'] - b['scrollY']:+d}", True))
    if c and o and c.get("scrollY") is not None and r.get("beforeClose"):
        dc = c["scrollY"] - r["beforeClose"]["scrollY"]
        if dc:
            oc.append(bold(f"close {dc:+d}", True))
    gone = (c.get("plate") or {}).get("present") is False
    st = (c.get("plate") or {}).get("state")
    closed = "closed" if gone or st == "closed" else ("open after the close" if r.get("closeAt") else "")
    root = o.get("rootOverflow")
    return "; ".join(parts + oc) + f" | root {root}, layer {o.get('layer')}, coarse {o.get('coarse')}" + (f" | {closed}" if closed else "")


def section_swipe():
    for lane, sizes in (("touch-chromium", ("390", "844")), ("wheel-webkit", ("390", "844")), ("tap-webkit", ("390", "844"))):
        for size in sizes:
            plain = load(f"{lane}-plain-{size}.json")
            cure = load(f"{lane}-cure-{size}.json")
            if not plain and not cure:
                continue
            print(f"\n### {lane} at {'390x844' if size == '390' else '844x390'}\n")
            print("| Cell | plain | cure |\n|---|---|---|")
            keys = []
            idx = {}
            for tag, data in (("plain", plain), ("cure", cure)):
                for r in (data or [])[1:]:
                    k = f"{r['surface']}:{r['n']}"
                    if k not in keys:
                        keys.append(k)
                    idx[(tag, k)] = r
            for k in keys:
                print(f"| {k} | {swipe_cell(idx.get(('plain', k)))} | {swipe_cell(idx.get(('cure', k)))} |")


def section_modal():
    print("\n### modal: a tap beside, then a tap on the press target\n")
    print("| Engine | Cell | Size | plain: what the tap beside hit: then open or closed / after a tap on the press target, open or closed, presses | cure: the same | cure: layer, body overflow while open |\n|---|---|---|---|---|---|")
    for eng in ("chromium", "webkit"):
        p = load(f"modal-{eng}-plain.json") or []
        c = load(f"modal-{eng}-cure.json") or []
        for rp, rc in zip(p[1:], c[1:]):
            def f(r):
                if r.get("error"):
                    return "error"
                hit = "the layer" if "overlay-outside" in (r.get("besideHit") or "") else r.get("besideHit")
                return f"{hit}: {bold('open', r['afterBeside']['open']) if r['afterBeside']['open'] else 'closed'} / {bold('open', r['afterPress']['open']) if r['afterPress']['open'] else 'closed'}, {r['afterPress']['pressed']}"
            print(f"| {eng} | {rp['s']} | {'x'.join(map(str, rp['viewport']))} | {f(rp)} | {f(rc)} | {rc.get('opened', {}).get('layer')}, {rc.get('opened', {}).get('bodyOverflow')} |")


def section_fine():
    for eng in ("chromium", "webkit"):
        p = load(f"fine-{eng}-plain-390.json")
        c = load(f"fine-{eng}-cure-390.json")
        if not p and not c:
            continue
        print(f"\n### fine pointer, {eng}, 390x844 (mouse click, wheel)\n")
        print("| Cell | plain | cure |\n|---|---|---|")
        for rp, rc in zip((p or [])[1:], (c or [])[1:]):
            print(f"| {rp['surface']}:{rp['n']} | {swipe_cell(rp)} | {swipe_cell(rc)} |")


def section_exits():
    for eng in ("chromium", "webkit"):
        p = load(f"exits-{eng}-plain.json")
        c = load(f"exits-{eng}-cure.json")
        if not p and not c:
            continue
        print(f"\n### exits, {eng}\n")
        print("| Cell:route | plain: seen on the last frame (px on screen), exit frames | cure: the same | scrim plain: first / last / cuts | scrim cure |\n|---|---|---|---|---|")
        ci = {r["id"]: r for r in (c or [])[1:]}
        for rp in (p or [])[1:]:
            rc = ci.get(rp["id"], {})

            def f(r):
                if r.get("skipped"):
                    return "not read (" + r["skipped"] + ")"
                if r.get("error"):
                    return "error"
                if not r.get("closed"):
                    return bold("did not close", True)
                lf = r["lastFrame"]
                px = lf["onScreen"]
                return f"{bold(format(lf['seen'] * 100, '.2f') + ' %', lf['seen'] > 0.01)} ({px[0]}x{px[1]}), {r['exitFrames']}"

            def s(r):
                sc = r.get("scrim")
                if not sc:
                    return "none"
                cuts = ", ".join(f"{x['kind']} {x.get('to', x.get('from'))}" for x in sc["cuts"]) or "no cut"
                return f"{sc['first']} / {sc['lastBeforeGone']} / {bold(cuts, bool(sc['cuts']))}"

            print(f"| {rp['id']} | {f(rp)} | {f(rc)} | {s(rp)} | {s(rc)} |")


def section_rows():
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            w = load(f"witness-{eng}-{tree}.json")
            if not w:
                continue
            print(f"\n### rows, {eng}, {tree}\n")
            for r in w[1:]:
                if r["cell"] == "g4":
                    b = r.get("body") or {}
                    print(f"- g4: overflow-x {b.get('overflowX')}, scrollWidth {b.get('scrollWidth')} / clientWidth {b.get('clientWidth')}; after a sideways swipe scrollLeft {(r.get('afterSwipe') or {}).get('scrollLeft', 'not read')}, after a sideways wheel {(r.get('afterWheel') or {}).get('scrollLeft')}; ring {r.get('ring')}")
                elif r["cell"] == "gl11-wheel":
                    print(f"- gl11 wheel, modal {r['modal']}: page {r['before']['scrollY']} → open {r['open']['scrollY']} → after four turns {r['afterWheel']['scrollY']} (region {r['afterWheel']['regionScrollTop']}, overscroll {r['open']['regionOverscroll']}, root {r['open']['rootOverflow']}); stage x {r['before']['stageX']} → {r['open']['stageX']}; root clientWidth {r['before']['rootClientWidth']} → {r['open']['rootClientWidth']}")
                elif r["cell"] == "gl11-close":
                    print(f"- gl11 close, modal {r['modal']}, {r['route']}: page {r['before']['scrollY']} → {r['open']['scrollY']} → {r['after']['scrollY']}, closed {not r['after']['open']}")


def nested_line(r):
    """One nested-probe cell as its steps, each 'step: what it read'."""
    part = r.get("part")
    out = []
    for st in r.get("steps", []):
        name = st["step"].split(" (")[0] if part == "nested" else st["step"]
        if part == "nested":
            out.append(f"{name}: parent {st['parent']}, child {st['child']}, layers {st['outsideLayers']}, pressed {st['pressed']}")
        elif part == "dsel":
            out.append(f"{name}: dialog {st['dialog']}, select {st['selectOpen']}, picked {st['picked']}, layers {st['outsideLayers']}")
        elif part in ("chips", "mouse"):
            out.append(f"{name}: t {round(st['t'], 2)}, chips {st['chipsLeft']}, dragging {st['dragging']}")
        elif part == "scrim":
            out.append(f"{name}: dialog {st['dialog']}, rebuff {st['rebuff']}, focus {st['active']}")
    tag = r.get("cell", "")
    for k in ("dismiss", "input", "width", "dy", "topRung"):
        if k in r:
            tag += f" {k}={r[k]}"
    return f"{part} {tag}: " + "; ".join(out)


def section_nested():
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            n = load(f"nested-{eng}-{tree}.json")
            if not n:
                continue
            print(f"\n### nested, {eng}, {tree}\n")
            for r in n[1:]:
                print("- " + nested_line(r))


def section_cuts():
    for eng in ("chromium", "webkit"):
        c = load(f"cuts-{eng}-cure.json")
        if not c:
            continue
        cells = [r for r in c if isinstance(r, dict) and "surface" in r]
        cuts = [(r["surface"], r.get("route"), x) for r in cells for ph in ("open", "close") for x in (r.get(ph) or {}).get("cuts", [])]
        shut = [(r["surface"], r.get("route")) for r in cells if r.get("closed") is False]
        print(f"\n### cuts, {eng}, cure: {len(cells)} cells, {len(cuts)} cut or jump readings, not closed: {shut}\n")
        for s, rt, x in cuts:
            print(f"- {s} {rt}: {x}")
        few = [(r["surface"], r.get("route"), (r.get("close") or {}).get("visibleFrames")) for r in cells if not r.get("skipped") and r.get("closed") and (r.get("close") or {}).get("visibleFrames", 99) <= 2]
        vf = sorted((r.get("close") or {}).get("visibleFrames", 0) for r in cells if not r.get("skipped") and r.get("closed"))
        print(f"- closes that showed the plate on two frames or fewer: {few}; fewest showing frames in a close: {vf[:3]}")


def compact(r):
    """A probe cell in a few words: the swipes that moved the page, or 'held'; the list's
    own scroll when a swipe on it moved it; the root's overflow and the layer while open."""
    if r is None:
        return "not read"
    if r.get("error"):
        return "error (" + r["error"][:40].replace("|", "/") + ")"
    moved = []
    listed = False
    skipped = 0
    for w in r.get("swipes", []):
        if w.get("skipped"):
            skipped += 1
            continue
        d = w["post"]["scrollY"] - w["pre"]["scrollY"]
        tag = f"{w['where']}{'v' if w['dy'] > 0 else '^'}"
        if d:
            moved.append(f"{tag} {d:+d}")
        pl, ql = w["pre"].get("list") or {}, w["post"].get("list") or {}
        if w["where"] == "list" and w["dy"] < 0 and pl.get("present") and ql.get("scrollTop", 0) - pl.get("scrollTop", 0) > 0:
            listed = True
    o = r.get("afterOpen") or {}
    b = r.get("before") or {}
    c = r.get("afterClose") or {}
    if o and b and o.get("scrollY") != b.get("scrollY"):
        moved.append(f"open {o['scrollY'] - b['scrollY']:+d}")
    if c and r.get("beforeClose") and c.get("scrollY") is not None and c["scrollY"] != r["beforeClose"]["scrollY"]:
        moved.append(f"close {c['scrollY'] - r['beforeClose']['scrollY']:+d}")
    head = ("**" + ", ".join(moved) + "**") if moved else ("held" if not skipped else "no swipe")
    if listed:
        head += ", list scrolls"
    return f"{head} ({o.get('rootOverflow')}, {o.get('layer')})"


def section_compact():
    for lane in ("touch-chromium", "wheel-webkit", "fine-chromium", "fine-webkit", "tap-webkit"):
        cols = []
        for tree in ("plain", "cure"):
            for size in ("390", "844"):
                d = load(f"{lane}-{tree}-{size}.json")
                if d:
                    cols.append((f"{tree} {'390x844' if size == '390' else '844x390'}", d))
        if not cols:
            continue
        print(f"\n### {lane}\n")
        print("| Cell | " + " | ".join(c[0] for c in cols) + " |")
        print("|---|" + "---|" * len(cols))
        keys = []
        idx = {}
        for name, d in cols:
            for r in d[1:]:
                k = f"{r['surface']}:{r['n']}"
                if k not in keys:
                    keys.append(k)
                idx[(name, k)] = r
        for k in keys:
            print(f"| {k} | " + " | ".join(compact(idx.get((c[0], k))) for c in cols) + " |")


SECTIONS = {"swipe": section_swipe, "modal": section_modal, "fine": section_fine, "exits": section_exits, "rows": section_rows, "nested": section_nested, "cuts": section_cuts, "compact": section_compact}
for name in sys.argv[1:] or SECTIONS:
    SECTIONS[name]()
