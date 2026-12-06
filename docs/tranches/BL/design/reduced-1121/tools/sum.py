#!/usr/bin/env python3
"""sum.py <reading.json>...: one line per cell, tree, scheme, motion, step, element and property.

For a number (opacity, a ::before's opacity): its first and last values, the frames strictly between them
(`mid`), the time from the last frame at its first value to the first frame at its last (`ms`), and the
largest change in one frame as a share of the whole change (`step`). For a colour, a shadow, a filter or a
transform: the frames whose value is neither the first nor the last (`mid`) and the same `ms`. A box that moves
while its element is shown is `moved`. A view transition's lines give each animation's pseudo-element, name and
duration, and the frames over which the root's snapshots fade.
"""
import json
import re
import sys

NUM = re.compile(r"^-?[\d.]+(e-?\d+)?$")


def num(v):
    if v is None:
        return None
    v = v.strip()
    return float(v) if NUM.match(v) else None


def series(rows, key, prop):
    out = []
    for r in rows:
        el = r["v"].get(key)
        out.append((r["t"], None if el is None else el.get(prop)))
    return out


def summarise(ser):
    vals = [(t, v) for t, v in ser if v is not None]
    if not vals:
        return "absent"
    first, last = vals[0][1], vals[-1][1]
    nums = [num(v) for _, v in vals]
    if all(n is not None for n in nums):
        a, b = nums[0], nums[-1]
        if abs(a - b) < 1e-6:
            # a fade that runs out and back (the element stays mounted), or nothing
            lo, hi = min(nums), max(nums)
            if abs(lo - a) < 1e-6 and abs(hi - a) < 1e-6:
                return f"{a:g}->{b:g} still"
            ext = lo if abs(lo - a) > abs(hi - a) else hi
            k = nums.index(ext)
            j0 = max(i for i in range(k + 1) if abs(nums[i] - a) < 1e-4)
            mid = sum(1 for n in nums[j0:k] if min(a, ext) + 1e-4 < n < max(a, ext) - 1e-4)
            gaps = [vals[i + 1][0] - vals[i][0] for i in range(j0, k)]
            k2 = next((i for i in range(k, len(nums)) if abs(nums[i] - b) < 1e-4), len(nums) - 1)
            back = sum(1 for n in nums[k:k2] if min(b, ext) + 1e-4 < n < max(b, ext) - 1e-4)
            return (f"{a:g}->{ext:g}->{b:g} out: mid={mid} ms={vals[k][0] - vals[j0][0]:.0f} gap={max(gaps) if gaps else 0:.0f}; "
                    f"back: mid={back} ms={vals[k2][0] - vals[k][0]:.0f}")
        lo, hi = min(a, b), max(a, b)
        mid = sum(1 for n in nums if lo + 1e-4 < n < hi - 1e-4)
        i0 = max(i for i, n in enumerate(nums) if abs(n - a) < 1e-4 and i <= next(j for j, m in enumerate(nums) if abs(m - a) >= 1e-4))
        i1 = next(i for i, n in enumerate(nums) if abs(n - b) < 1e-4 and all(abs(m - b) < 1e-4 for m in nums[i:]))
        ms = vals[i1][0] - vals[i0][0]
        steps = [abs(nums[i + 1] - nums[i]) for i in range(len(nums) - 1)]
        step = max(steps) / abs(b - a) if steps else 0
        gaps = [vals[i + 1][0] - vals[i][0] for i in range(i0, i1)]
        return f"{a:g}->{b:g} mid={mid} ms={ms:.0f} step={step:.2f} gap={max(gaps) if gaps else 0:.0f}"
    distinct = [v for _, v in vals]
    if first == last and len(set(distinct)) == 1:
        return "still"
    mid = sum(1 for v in distinct if v != first and v != last)
    try:
        i0 = max(i for i, v in enumerate(distinct) if v == first and i < distinct.index(next(x for x in distinct if x != first)))
    except StopIteration:
        i0 = 0
    i1 = next(i for i, v in enumerate(distinct) if v == last and all(x == last for x in distinct[i:]))
    ms = vals[i1][0] - vals[i0][0]
    short = lambda s: (s[:38] + "…") if len(s) > 39 else s
    return f"mid={mid} ms={ms:.0f} [{short(first)} -> {short(last)}]"


def moved(rows, key):
    boxes = []
    for r in rows:
        el = r["v"].get(key)
        if el is None or "__box" not in el:
            continue
        op = num(el.get("opacity", "1")) if el.get("opacity") is not None else 1
        boxes.append((r["t"], el["__box"], op))
    seen = [b for _, b, op in boxes if op is None or op > 0.02]
    return len(set(seen)) > 1


def main():
    for path in sys.argv[1:]:
        d = json.load(open(path))
        print(f"# {path.split('/')[-1]} {d['engine']} {d.get('version')} {d.get('started')}")
        for cid, cell in d["cells"].items():
            if cell.get("error"):
                print(f"{cid}\tERROR {cell['error']}")
                continue
            if cell.get("errors"):
                print(f"{cid}\tpage errors: {cell['errors'][:2]}")
            for st in cell.get("steps", []):
                rows = st["rows"]
                if "vt" in st:
                    anims = st["vt"]["anims"]
                    desc = "; ".join(f"{a['pseudo'].replace('::view-transition-', '')} {a['name']} {a['duration']}ms {a['easing']}" for a in anims) or "no transition"
                    frames = sum(1 for r in st["vt"]["rows"] if any(p is not None and 0 < p < 1 for _, p in r["a"]))
                    print(f"{cid}\t{st['act']}\tvt\t{('ran' if st.get('ret', {}) and st['ret'].get('transitioned') else '')} frames={frames}\t{desc}")
                for key in rows[0]["v"].keys() if rows else []:
                    props = set()
                    for r in rows:
                        if r["v"].get(key):
                            props |= set(r["v"][key].keys())
                    for prop in sorted(props):
                        if prop == "__box":
                            continue
                        print(f"{cid}\t{st['act']}\t{key}.{prop}\t{summarise(series(rows, key, prop))}")
                    if any(r["v"].get(key) and "__box" in r["v"][key] for r in rows):
                        print(f"{cid}\t{st['act']}\t{key}.box\t{'moved' if moved(rows, key) else 'held'}")
            if "after" in cell:
                print(f"{cid}\tafter\t{json.dumps(cell['after'])}")
            if "theme" in cell:
                th = cell["theme"]
                gaps = [g for t, g in th["gaps"] if t >= th["flipAt"] - th["t0"] - 20]
                lt = th.get("longtasks")
                print(f"{cid}\ttheme\tdark {th['dark']}->{th['darkAfter']} worst frame after flip {max(gaps) if gaps else None:.1f} ms; frames over 17 ms {sum(1 for g in gaps if g > 17)}; long tasks {lt}")


main()
