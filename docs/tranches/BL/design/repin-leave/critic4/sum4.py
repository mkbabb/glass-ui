"""sum4.py <log.jsonl>...: the round-4 critic's tallies. relay: drift <= 8 (the popovers' own
exit) is green. ariahid: `green` (no frame with focus on a trigger under aria-hidden)."""
import json, sys
from collections import defaultdict

for path in sys.argv[1:]:
    rows = [json.loads(l) for l in open(path) if l.strip()]
    t = defaultdict(lambda: {"green": 0, "red": 0, "unread": 0, "vals": []})
    for r in rows:
        k = t[r["id"]]
        if r.get("error") or r.get("hung"):
            k["unread"] += 1
            continue
        if "drift" in r:
            ok = r["drift"] <= 8
            k["vals"].append(r["drift"])
        else:
            ok = r["green"]
            k["vals"].append(f'{r["hiddenFocusFrames"]}f/{r["hiddenFocusMs"]}ms' + (f' ax:{r["ax"].get("ignored")}{"/" + ",".join(r["ax"].get("reasons", [])) if r["ax"] and r["ax"].get("reasons") else ""}' if r.get("ax") else ""))
        k["green" if ok else "red"] += 1
    name = path.rsplit("/", 1)[-1].replace(".jsonl", "")
    for cid, k in t.items():
        print(f'{name:28} {cid:26} green {k["green"]} red {k["red"]} unread {k["unread"]}   {" ".join(map(str, k["vals"]))}')
