"""sum5.py <log.jsonl>...: round 5's tallies, one line per cell id.

relay, vbox: `drift` <= 8 (the popovers' own exit) is green. ariahid, glide, ctx, dlgsel
carry `green`. The values: relay/vbox the drift; ariahid the frames with focus on a hidden
trigger; glide the largest one-frame step and the end offset; ctx and dlgsel the trace.
"""
import json, sys
from collections import defaultdict

def val(r):
    if "drift" in r:
        return str(r["drift"])
    if "maxStep" in r:
        return f'{r["maxStep"]}/{r["endOff"]}{"" if r["reopened"] else "/closed"}'
    if "fieldShownFrames" in r:
        return f'{"+".join(r["focusTrace"])} shown{r["fieldShownFrames"]} end:{r["end"]["focus"]},{"hid" if r["end"]["fieldHidden"] else "SHOWN"},{"dlg" if r["end"]["dialogOpen"] else "NODLG"}'
    if "bodyFrames" in r:
        return f'{"+".join(r["focusTrace"])} body{r["bodyFrames"]} end:{r["end"]["focus"]} picks:{len(r["end"]["picks"])}'
    if "hiddenFocusFrames" in r:
        return f'{r["hiddenFocusFrames"]}f/{r["hiddenFocusMs"]}ms'
    return "?"

for path in sys.argv[1:]:
    rows = [json.loads(l) for l in open(path) if l.strip()]
    t = defaultdict(lambda: {"green": 0, "red": 0, "unread": 0, "vals": []})
    for r in rows:
        k = t[r["id"]]
        if r.get("error") or r.get("hung"):
            k["unread"] += 1
            k["vals"].append("ERR")
            continue
        ok = r["drift"] <= 8 if "drift" in r else r["green"]
        k["green" if ok else "red"] += 1
        k["vals"].append(val(r))
    name = path.rsplit("/", 1)[-1].replace(".jsonl", "")
    for cid, k in t.items():
        print(f'{name:26} {cid:24} green {k["green"]} red {k["red"]} unread {k["unread"]}   {" | ".join(k["vals"])}')
