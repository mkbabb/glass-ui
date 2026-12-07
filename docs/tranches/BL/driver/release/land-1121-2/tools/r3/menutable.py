# menutable.py <menu-*.json>...: LANDING's B1 table. One row per engine and context: the race
# cells (sync, arrive) where a hidden capsule seat acted, on r2 and on head, and the re-aimed
# presses that landed, per tree. A later file's read of a cell replaces an earlier error.
import json, sys
from collections import defaultdict

cells = {}
for path in sys.argv[1:]:
    d = json.load(open(path))
    for c in d["cells"]:
        k = (d["engine"], c["ctx"], c["tree"], c["trig"], c["mode"], c.get("wait"))
        if "error" in c and k in cells:
            continue
        cells[k] = c

ORDER = ["light-1440-full", "dark-1440-full", "light-390-full", "dark-390-full",
         "light-1440-reduce", "dark-390-reduce"]
rows = defaultdict(lambda: {"r2": [], "head": [], "reaim": {"r2": [], "head": []},
                            "n": {"r2": 0, "head": 0}, "err": {"r2": 0, "head": 0}})
for (eng, ctx, tree, trig, mode, wait), c in cells.items():
    r = rows[(eng, ctx)]
    if "error" in c:
        r["err"][tree] += 1
        continue
    r["n"][tree] += 1
    act = c["menuOpened"] > 0 or c["popoverShown"] or c["capsuleClicks"] > 0
    if mode == "reaim":
        if act:
            r["reaim"][tree].append(trig)
    elif act:
        r[tree].append(f"{trig} {mode} {wait}")

print("| engine | context | cells r2 / head | a hidden capsule seat acted, r2 | on head | re-aimed press lands, r2 / head |")
print("|---|---|---|---|---|---|")
for eng in ("chromium", "webkit"):
    for ctx in ORDER:
        if (eng, ctx) not in rows:
            continue
        r = rows[(eng, ctx)]
        n = f"{r['n']['r2']} / {r['n']['head']}"
        if r["err"]["r2"] or r["err"]["head"]:
            n += f" ({r['err']['r2']} / {r['err']['head']} unread)"
        ra = " / ".join(", ".join(r["reaim"][t]) or ("none" if "full" in ctx else "-")
                        for t in ("r2", "head"))
        print(f"| {eng} | {ctx} | {n} | {'; '.join(r['r2']) or 'none'} | "
              f"{'; '.join(r['head']) or 'none'} | {ra} |")
