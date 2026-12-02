"""summarize.py <readings dir>: the dock-safari readings, one table per witness, to stdout.

Reads <engine>-phone.json and <engine>-desk.json (probe.mjs, base and cure),
live-<engine>.json (live.mjs, the live tracker) and blur-*.json (blur.mjs) for chromium
and webkit, where present.
The folded face's centring is recomputed from the raw boxes (centreRead): the chevron is
the face part whose class names a chevron, or else the last glyph of a face of three or
more parts.
Run: python3 -I tools/summarize.py readings > readings/summary.txt
"""

import json
import statistics
import sys
from collections import defaultdict
from pathlib import Path


def load(path):
    p = Path(path)
    return json.loads(p.read_text()) if p.exists() else []


def centre(c):
    if not c or not c.get("plate") or not c.get("face"):
        return None
    parts = [(n, b) for n, b in c["faceParts"] if b and b[2] > b[0]]
    chev = next((p for p in parts if "chev" in p[0].lower()), None)
    if chev is None and len(parts) >= 3 and parts[-1][0].startswith("svg"):
        chev = parts[-1]
    body = [p for p in parts if p is not chev]
    mid = lambda b: (b[0] + b[2]) / 2
    group = [min(b[0] for _, b in body), max(b[2] for _, b in body)] if body else None
    plate, face = c["plate"], c["face"]
    region_end = (c.get("separator") or c.get("toggle") or plate)[0] if (c.get("separator") or c.get("toggle")) else plate[2]
    g = (group[0] + group[1]) / 2 if group else None
    return {
        "pads": (round(face[0] - plate[0], 2), round(plate[2] - c["toggle"][2], 2) if c.get("toggle") else None),
        "face padding": tuple(c.get("facePadding") or ()),
        "icon+label vs pill centre": round(g - mid(plate), 2) if g is not None else None,
        "icon+label vs region centre": round(g - (plate[0] + region_end) / 2, 2) if g is not None else None,
        "face vs region centre": round(mid(face) - (plate[0] + region_end) / 2, 2),
        "chevron + gap": round(chev[1][2] - body[-1][1][2], 2) if chev and body else 0,
        "persistent end": round(plate[2] - region_end, 2) if c.get("toggle") else 0,
    }


def main(root):
    root = Path(root)
    for engine in ("chromium", "webkit"):
        phone = load(root / f"{engine}-phone.json")
        desk = load(root / f"{engine}-desk.json")
        meta = next((r for r in phone + desk if r.get("witness") == "meta"), None)
        if not meta:
            continue
        print(f"== {engine} {meta['version']} (steps {meta['steps']}, drop {meta['drop']} px, tolerance {meta['tol']} px)")

        print("\n-- resize: per phase and tree, summed over 390/430 x light/dark x the two placements")
        print("   cells | frames whose window resize ran a layout read | those reads | reversals | steps over the frame's share | largest vertical step")
        agg = defaultdict(lambda: [0, 0, 0, 0, 0, 0.0])
        for r in phone:
            if r.get("witness") != "resize":
                continue
            a = agg[(r["phase"], r["motion"], r["target"])]
            a[0] += 1
            a[1] += r["readFrames"]
            a[2] += r["resizeReads"]
            a[3] += r["reversals"] + r["hReversals"]
            a[4] += r["oversteps"]
            a[5] = max(a[5], r["worstStep"])
        for (phase, motion, target), a in sorted(agg.items()):
            print(f"   {phase:13s} {motion:13s} {target:5s} {a[0]:3d} | {a[1]:4d} | {a[2]:5d} | {a[3]:2d} | {a[4]:2d} | {a[5]}")

        taps = [r for r in phone if r.get("witness") == "tap"]
        if taps:
            print("\n-- tap: the first touch on a fresh page, on the folded dock's dark-mode toggle")
            by = defaultdict(lambda: [0, 0])
            for r in taps:
                k = (r["target"], f"{r['place']}/{r['collapse']}")
                by[k][0] += 1
                by[k][1] += 1 if r["pass"] else 0
            for (target, cell), (n, ok) in sorted(by.items()):
                print(f"   {target:5s} {cell:16s} {ok}/{n} toggled, dock still folded")

        ends = [r for r in phone + desk if r.get("witness") == "end"]
        if ends:
            print("\n-- end: the whole open and fold, and their last 12 frames (motion on; under Reduce Motion the posture lands in one frame)")
            print("   tree  w    scheme | kind frames ms | largest top/bottom travel | largest size change of a seat, face or toggle | both faces | faults in the last frames")
            for r in sorted(ends, key=lambda r: (r["target"], r["w"], r["scheme"], r["motion"])):
                for m in r["morphs"]:
                    w = m["whole"]
                    print(f"   {r['target']:5s} {r['w']:4d} {r['scheme']:5s} | {m['kind']:4s} {m['frames']:3d} {m['ms']:6.1f} | {w['worstY']} | {w['worstScale']} | {w['overlap']} | {len(m['faults'])}")
            print("\n-- the folded face at rest (px; negative is left of centre)")
            seen = set()
            for r in sorted(ends, key=lambda r: (r["target"], r["w"])):
                k = (r["target"], r["w"])
                if k in seen:
                    continue
                seen.add(k)
                print(f"   {r['target']:5s} {r['w']:4d} {centre(r.get('centreRead'))}")

        runs = [r for r in phone if r.get("witness") == "run"]
        if runs:
            print("\n-- run: the seven sections as icon seats, no More menu")
            for r in runs:
                a, b = r["rest"], r["panned"]
                print(
                    f"   {r['target']:5s} {r['w']} pitches {r['pitches']:4s}: port {a['port']} span {a['span']} overflow {a['overflowX']} "
                    f"snap {a['snap']} touch-action {a['touchAction']} fits {a['fits']} | scrolled {a['scrollLeft']} -> {b['scrollLeft']} ({r['how']}) | "
                    f"toggle {a['toggle']} -> {b['toggle']} | current seat {a['currentWidth']} px | whole seats {a['visible']}/{len(a['seatWidths'])}, cut {a['cut']} | "
                    f"toggle after the pan {'toggled' if r['toggleAfterPan'] else 'did not toggle'}"
                )
        print()

    for sub, label in (("live-11.1.1", "glass 11.1.1, deployment 5da6aca4, mounted open"), ("", "glass 11.1.2, deployment e4b49e42")):
      for engine in ("chromium", "webkit"):
        live = load(root / sub / f"live-{engine}.json")
        if not live:
            continue
        print(f"== live tracker, {engine}, {label} ({live[0]['url']}, read-only)")
        for r in live:
            info = r["info"]
            print(f"   {r['w']} {r['scheme']}: stagger window {info.get('staggerWindow') or '-'} fade window {info.get('fadeWindow') or '-'} pitches {info.get('pitches')}")
            for m in r["morphs"]:
                w = m.get("whole")
                tail = f"travel {w['worstY']} size {w['worstScale']} faces {w['overlap']}" if w else ""
                faults = "; ".join(f"{f['key']} {f['kind']} {f['d']}" for f in m["faults"][:4])
                print(f"      {m['kind']:4s} {m['frames']:3d}f {m['ms']:6.1f} ms {tail} | last frames: {faults or 'none'}")
            if r.get("centreRead"):
                print(f"      folded: {centre(r['centreRead'])}")
            S = r.get("series") or []
            segs, s0 = [], -1
            for i, f in enumerate(S):
                if f["morph"] and s0 < 0:
                    s0 = i
                if not f["morph"] and s0 >= 0:
                    segs.append((s0, i))
                    s0 = -1
            for a, b in segs:
                per = defaultdict(list)
                face = []
                for f in S[max(0, a - 1) : b + 3]:
                    if (f.get("fo") or 0) > 0.02:
                        for k, box in f["seats"]:
                            per[k].append(box)
                    if (f.get("so") or 0) > 0.02 and f.get("face"):
                        face.append(f["face"])
                sp = lambda xs: round(max(xs) - min(xs), 2) if xs else 0
                seat_h = max((sp([x[3] - x[1] for x in v]) for v in per.values()), default=0)
                seat_y = max((sp([x[1] for x in v]) for v in per.values()), default=0)
                print(f"      {'open' if S[b]['exp'] else 'fold'} whole morph: a seat's height {seat_h} px, its top {seat_y} px; the folded face's height {sp([x[3] - x[1] for x in face])} px, its top {sp([x[1] for x in face])} px")
        print()

    experiments = {
        "blur-chromium-no-will-change": "the morph's three will-change: transform rules set to auto",
        "blur-chromium-no-will-change-children": "will-change: auto on the persistent end and the layers only",
        "blur-chromium-no-will-change-root": "will-change: auto on the root only",
    }
    for stem in ["blur-chromium", "blur-webkit", *experiments]:
        blur = load(root / f"{stem}.json")
        if not blur:
            continue
        engine = stem.split("-")[1]
        what = f", {experiments[stem]}" if stem in experiments else ""
        print(f"== blur, {engine}{what}: the dark-mode toggle photographed in every frame of an open and a fold (clock paused), sharpness as a ratio to its rest folded")
        print("   tree   w    scheme | morph frames | glyph: lowest, median, highest | the toggle's box: lowest, median, highest | at rest open, box | at rest moved 0.1 to 1 px, glyph")
        for r in blur:
            moving = [x for x in r["series"] if x["morph"]]
            if not moving:
                print(f"   {r['target']:5s} {r['w']:4d} {r['scheme']:5s} | no morph frames")
                continue
            med = lambda xs: round(statistics.median(xs), 3)
            g = [x["glyph"] for x in moving]
            b = [x["toggle"] for x in moving]
            opened = [x["toggle"] for x in r["series"] if x["kind"] == "open" and not x["morph"] and x["f"] > 2]
            offs = [o["glyph"] for o in r.get("offsets", []) if o["d"]]
            offs_s = f"{min(offs)} to {max(offs)}" if offs else "-"
            print(f"   {r['target']:5s} {r['w']:4d} {r['scheme']:5s} | {len(moving):3d} | {min(g)} {med(g)} {max(g)} | {min(b)} {med(b)} {max(b)} | {opened[-1] if opened else '-'} | {offs_s}")
        print()


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "readings")
