"""film.py <readings.json>: the round-2 film cells, one line each.

ha:      the scrim's largest change in one painted frame, and the frames around the write.
grab:    the dim and the box's top from the frame before the press to the frame after.
hold:    the box's top over the ten frames of the press, and where it went on from.
closeat: the box from the press to the close, and whether the sheet closed.
rev:     the largest one-frame change of the dim and of the box's top, and its heights.
The sample taken in a step's own frame is read before the render and is dropped.
"""

import json
import sys


def film(r):
    out = []
    for f in r["film"].split(" "):
        t, s, top, h = f.split("|")
        out.append((int(t), None if s == "-" else float(s), None if top == "-" else float(top)))
    return out


def largest(s, drop):
    mx = 0.0
    for i in range(1, len(s)):
        if i in drop or s[i][1] is None:
            continue
        j = i - 1
        while j in drop:
            j -= 1
        if j < 0 or s[j][1] is None:
            continue
        mx = max(mx, abs(s[i][1] - s[j][1]))
    return mx


data = json.load(open(sys.argv[1]))
print(data.get("engine"), data.get("version"))
for r in data["results"]:
    name = r["name"]
    if "frames" not in r:
        print(f"{name}: ERROR {str(r.get('error'))[:160]}")
        continue
    s = film(r)
    if " ha write@" in name:
        w = name.split("write@")[1].split()[0]
        n = None if w == "none" else int(w)
        drop = {n} if n else set()
        near = "" if n is None else " ".join(f"{v[1]}" for v in s[n - 2 : n + 4])
        print(f"{name}: largest {largest(s, drop):.3f}; dims {near}; heights {r['heights'][:2]}")
    elif " grab@" in name:
        n = int(name.split("grab@")[1].split()[0])
        b, a = s[n - 1], s[n + 1]
        print(f"{name}: dim {b[1]} to {a[1]}; top {b[2]} to {a[2]}; largest {largest(s, {n, n + 24}):.3f}")
    elif " hold@" in name:
        n = int(name.split("hold@")[1].split()[0])
        tops = [v[2] for v in s[n + 1 : n + 10]]
        on = [v[2] for v in s[n + 11 : n + 14]]
        print(f"{name}: top before {s[n - 1][2]}; held {min(tops)} to {max(tops)}; on {on}; dim held {s[n + 1][1]} to {s[n + 9][1]}; last top {r['last'].get('top')}")
    elif " closeat@" in name:
        n = int(name.split("closeat@")[1].split()[0])
        tops = [v[2] for v in s[n - 1 : n + 6]]
        print(f"{name}: tops {tops}; open after {r.get('open')}; largest dim {largest(s, {n, n + 2}):.3f}; heights {r['heights'][:2]}")
    elif " rev " in name:
        print(f"{name}: largest dim {r['maxScrimStep']}; largest top {r['maxTopStep']}; heights {r['heights'][:3]}")
