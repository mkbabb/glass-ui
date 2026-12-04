"""sum.py <cells.json>...: one line per build and cell from round 3's probe output."""
import json
import sys


def lg(log):
    return f"upd {len(log['update'])} last {log['update'][-1] if log['update'] else '-'} commit {log['commit']} grab {log['grab']} rel {log['release']}"


def line(cell, v):
    if "skipped" in v or "error" in v:
        return v.get("skipped") or v.get("error")
    if cell == "twofinger":
        d, a, t = v["duringBMoves"], v["afterBoth"], v["thenTap"]
        return (f"during B: now {d['now']} {lg(d['log'])} held {d['held']} scrollY {d['scrollY']} | "
                f"after both lift: now {a['now']} {lg(a['log'])} held {a['held']} | "
                f"then a tap at 30%: now {t['now']} {lg(t['log'])} held {t['held']}")
    if cell == "twoslide":
        return " | ".join(f"{k}: now {v[k]['now']} {lg(v[k]['log'])} held {v[k]['held']}" + (f" pointers {' '.join(v[k]['pe'])}" if 'pe' in v[k] else "")
                          for k in ("aSliding", "duringB", "afterBLifts", "afterALifts"))
    if cell == "catchup":
        return " | ".join(f"{k}: max {v[k]['maxStepPx']} px at frame {v[k]['atFrame']}, moved {v[k]['framesMoved']} of {v[k]['frames']}, "
                          f"{v[k]['start']} -> {v[k]['end']}, {lg(v[k]['log'])}" for k in ("thumb", "track"))
    if cell == "glide":
        return " | ".join(f"{k}: finger {r['fingerTravel']} px, thumb {r['thumbTravelPx']} px, max {r['maxStepPx']}, after lift {r['maxStepAfterLiftPx']}, "
                          f"frame {r['meanFrameMs']} ms, now {r['now']}, {lg(r['log'])}" for k, r in v.items())
    if cell == "engage":
        return " | ".join(f"{k}: held {p['held']} bg {p['bg']} tf {p['transform']} carriers {p['carriers']}"
                          for k, p in v.items())
    if cell == "swipe":
        return f"scrollY {v['scrollY']} now {v['now']} {lg(v['log'])}"
    if cell == "tap":
        return f"first: now {v['first']['now']} {lg(v['first']['log'])} | second: now {v['second']['now']} {lg(v['second']['log'])}"
    if cell == "vjs":
        return " | ".join(f"{s}: taps {r['taps']} range {r['rangeTaps']} v0 commits {len(r['v0']['commit'])} v1 commits {len(r['v1']['commit'])}"
                          for s, r in v.items())
    if cell == "veil":
        return " | ".join(f"{k}: held {r['held']} " + " ".join(f"{a['ms']}ms veil {a['veil']} lens {a['lens']} fv {a['fv']}" for a in r["after"])
                          for k, r in v.items())
    return json.dumps(v)[:300]


for path in sys.argv[1:]:
    data = json.load(open(path))
    print(f"== {path.rsplit('/', 1)[-1]}: {data['engine']} {data.get('version', '')} at {data['at']}")
    cells = data["cells"]
    names = list(dict.fromkeys(c for lab in cells.values() for c in lab))
    for cell in names:
        print(f"-- {cell}")
        for label, lab in cells.items():
            if cell in lab:
                print(f"{label:6} {line(cell, lab[cell])}")
