# sum-rl.py <jsonl>...: the detented sheet's leave cells (repin-leave's probes), one line a file.
#   lf: how many frames the event came after the last painted frame, and the event's time,
#       by motion; green when it came 1 to 3 frames after it with nothing shown at the event.
#   wait, kwait, x: the probe's own `green`, and the failing ids.
#   python3 -I tools/sum-rl.py readings/mb08/*.jsonl
import json
import sys
from collections import Counter

for path in sys.argv[1:]:
    rows = [json.loads(line) for line in open(path) if line.strip()]
    name = path.rsplit("/", 1)[-1]
    if not rows:
        print(f"{name}: no cells")
        continue
    if "lfFrameMinusLast" in rows[0]:
        frames = Counter(r["lfFrameMinusLast"] for r in rows)
        green = [r for r in rows if r["lfFrameMinusLast"] in (1, 2, 3) and r["opAtLf"] == 0 and not r["errors"]]
        span = {}
        for r in rows:
            span.setdefault(r["motion"], []).append(r["lfAt"])
        times = "; ".join(f"{m} {min(v)} to {max(v)} ms" for m, v in span.items())
        print(f"{name}: {len(green)}/{len(rows)} green; frames after the last painted {dict(sorted(frames.items()))}; the event at {times}")
        for r in rows:
            if r not in green:
                print(f"  red {r['id']} {r['scheme']} {r['motion']}: {r['lfFrameMinusLast']} frames, lf {r['lfAt']}, last painted {r['lastPaintedAt']}, op {r['opAtLf']}, errors {r['errors']}")
    else:
        green = [r for r in rows if r.get("green")]
        print(f"{name}: {len(green)}/{len(rows)} green")
        for r in rows:
            if not r.get("green"):
                keep = {k: r[k] for k in r if k in ("id", "scheme", "motion", "wait", "lastPaintedAt", "matched", "reopened", "why", "error", "errors")}
                print(f"  red {json.dumps(keep)[:400]}")
