# print-crit8.py <probe-crit8.json>: prints probe-crit8.mjs's rows as lines, one per build, cell
# and case, with the frame samples of the reverse cases left out. Run with python3 -I.
import json, sys
rec = json.load(open(sys.argv[1]))
for r in rec["rows"]:
    r = dict(r); r.pop("hs", None)
    head = f"{r.pop('build')} {r.pop('cell')} {r.pop('case')}"
    print(head, json.dumps(r, separators=(",", ":")))
