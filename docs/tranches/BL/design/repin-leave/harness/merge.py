"""merge.py <log.jsonl> <rerun.jsonl> — puts each rerun cell in place of the same cell
(engine, scheme, motion, id) in the log when the log's cell errored; the rest stay."""
import json
import sys

log, rerun = sys.argv[1], sys.argv[2]
key = lambda r: (r.get("engine"), r["scheme"], r["motion"], r["id"])
fresh = {key(r): r for r in map(json.loads, open(rerun))}
rows, swapped = [], 0
for r in map(json.loads, open(log)):
    k = key(r)
    if "error" in r and k in fresh and "error" not in fresh[k]:
        r, swapped = fresh[k], swapped + 1
    rows.append(r)
open(log, "w").write("".join(json.dumps(r) + "\n" for r in rows))
print(f"{swapped} errored cells replaced in {log}")
