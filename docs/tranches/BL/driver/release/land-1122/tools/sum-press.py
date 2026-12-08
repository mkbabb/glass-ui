# sum-press.py <critic json>...: the critic's press-during-a-glide cells (pressglide-<root>-<motion>-
# <from>-<to>-<seat>), each sorted by where the seat under the pointer at the down sits against the
# leaving and the arriving current seat (before both, the leaving seat, between, the arriving seat,
# after both), and whether the click chose it.
import json, sys, os
for path in sys.argv[1:]:
    o = json.load(open(path))
    tally = {}
    for k, v in o.items():
        if not k.startswith("pressglide-") or isinstance(v, str) or v["down"] is None:
            continue
        parts = k.split("-")
        a, b = int(parts[-3]), int(parts[-2])
        d = int(v["down"])
        lo, hi = min(a, b), max(a, b)
        cls = ("before both" if d < lo else "after both" if d > hi else "the leaving seat" if d == a
               else "the arriving seat" if d == b else "between")
        t = tally.setdefault(cls, [0, 0, []])
        t[1] += 1
        t[0] += v["clicks"] == [d]
        if v["seatShift"] is not None:
            t[2].append(abs(v["seatShift"]))
    print(os.path.basename(path))
    for cls, (chose, n, shifts) in sorted(tally.items()):
        span = f", the seat moved {min(shifts):.1f} to {max(shifts):.1f} px" if shifts else ""
        print(f"  {cls}: {chose} of {n} chosen{span}")
