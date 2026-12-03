"""summary.py <probe.json>...: per cell and tree, the passes over the colour and motion combinations, and each
row's deciding fields, from the critic-r2c probe readings. Run with python3 -I."""
import json
import sys

KEYS = (
    "openedMsAfterArrival", "openedMsAfterMove", "openedMsAfterFace", "inToSwitchMs", "acted", "flips",
    "searchPresses", "switchToggled", "switchFoldedThroughout", "faceOpened", "tipOpen", "openedWhileOnSearch",
    "openAtPress", "hit", "darkSeq", "foldedAfterMoveOnFace", "switchFlipped", "foldedAfterBackOnFace", "flipped",
    "openedOnFace", "focusOnFace", "foldedAfterLeave", "crossMs", "openedBeforeArrival", "openedMsFromStart",
    "switchMovedPx", "clicks", "foldedMsAfterLoad", "underPointerAtClick", "schemeFlipped", "error",
)

for path in sys.argv[1:]:
    rows = json.load(open(path))
    print(f"== {path}")
    groups = {}
    for r in rows:
        groups.setdefault((r["cell"], r["target"]), []).append(r)
    for (cell, target), rs in groups.items():
        passes = [r.get("pass") for r in rs if "pass" in r]
        tally = f"{sum(1 for p in passes if p)}/{len(passes)}" if passes else "-"
        print(f"{cell:15} {target:5} pass {tally}")
        for r in rs:
            fields = {k: r[k] for k in KEYS if k in r}
            print(f"    {r['scheme']:5} {r['motion']:13} {json.dumps(fields)}")
