# freeze-sum.py <json> [log]: per freeze cell, where the box ends (its top, the foot past 844),
# the dim, the plate's animations' play state, the presses' targets and the clicks; then the
# two-finger touch lines from the run's log.
import json, sys
H = 844
rows = json.load(open(sys.argv[1]))
for r in rows:
    if r.get("group") != "freeze":
        continue
    f = r.get("frames") or []
    last = f[-1] if f else {}
    marks = r.get("marks") or []
    presses = [m["what"] for m in marks if m["what"].startswith("pointerdown")]
    top, h = last.get("top"), last.get("h")
    foot = None if top is None or h is None else round(top + h - H, 1)
    print(f"{r['engine']:8} {r['label']:5} {r.get('kind',''):8} lead {r.get('lead')} tail {r.get('tail', 1600):5}: "
          f"top {top} foot +{foot} dim {last.get('scrim')} play {last.get('play')!r} "
          f"presses {presses} clicks {r.get('counts')} {r.get('error','')[:80]}")
if len(sys.argv) > 2:
    for line in open(sys.argv[2]):
        if line.startswith('{"label"') and '"lead"' in line and '"end"' in line and '"group"' not in line:
            d = json.loads(line)
            print(f"twotouch {d['label']:5} lead {d['lead']}: top {d['end']['top']} dim {d['end']['scrim']} play {d['end']['play']!r}")
