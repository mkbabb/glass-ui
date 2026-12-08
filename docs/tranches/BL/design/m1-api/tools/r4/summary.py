# summary.py <json>...: each reading's verdict lines. plateLive/plateOff: per case, the frames over which the
# level, the plate's alpha, the muted ink and the scrim's alpha change, and whether any of them lands in the first
# frame and stays. shrink: the list's height over the frames, the cuts, and the frames a leaving row is drawn with
# less of it inside the list than before the key.
import json, sys

def span(series):
    """The frames over which a series changes: (first changed frame, last changed frame, distinct steps)."""
    ch = [i for i in range(1, len(series)) if series[i] != series[i - 1]]
    return (ch[0], ch[-1], len(ch)) if ch else None

for path in sys.argv[1:]:
    r = json.load(open(path))
    print(f"== {path.split('/')[-1]} {r['engine']} rm={r['rm']}")
    for cell in ("plateLive", "plateOff"):
        for lab, v in r["cells"].get(cell, {}).items():
            for k, c in v.items():
                if "error" in c:
                    print(f"  {cell} {lab} {k}: ERROR {c['error'][:120]}")
                    continue
                s = c["series"]
                parts = []
                for key in ("level", "plateAlpha", "muted", "scrimAlpha"):
                    sp = span(s[key])
                    parts.append(f"{key} {'still' if not sp else f'f{sp[0]}-f{sp[1]} ({sp[2]} steps)'}")
                snaps = [k2 for k2, b in c["settledAtFrame1"].items() if b]
                print(f"  {cell} {lab} {k}: {s['level'][0]}->{s['level'][-1]}; " + "; ".join(parts) + f"; snapped at f1: {snaps or 'none'}")
    for lab, v in r["cells"].get("shrink", {}).items():
        if "error" in v:
            print(f"  shrink {lab}: ERROR {v['error'][:120]}")
            continue
        h = [v["before"]["listH"], *v["listH"]]
        firstMove = next((i for i in range(1, len(h)) if h[i] != h[0]), None)
        settle = next((i for i in range(len(h)) if all(x == h[-1] for x in h[i:])), None)
        # A frame clips a leaving row when less of it is inside the list than before the key (the eighth row
        # starts partly below the list's scroll fold), while it is drawn.
        clipped = [c for c in v["clipped"] if c["inside"] < v["before"][c["row"]][1] - 0.02]
        worst = max(clipped, key=lambda c: c["opacity"] * (1 - c["inside"]), default=None)
        print(f"  shrink {lab}: list {h[0]}->{h[-1]}, holds to f{firstMove}, settles f{settle}; cuts {len(v['cuts'])}; clipped frames {len(clipped)} in {len(set(c['row'] for c in clipped))} rows" + (f"; worst {worst}" if worst else ""))
