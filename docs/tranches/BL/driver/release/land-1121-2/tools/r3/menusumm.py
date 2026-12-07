# menusumm.py <menu-<engine>.json>...: per context and tree, the race cells (sync, arrive)
# where a capsule seat acted (a menu or a select opened, a popover showed, a click counted)
# with the seat's opacity at the press, and the re-aim cells' outcome.
import json, sys
from collections import defaultdict
for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"## {d['engine']} {d['version']} ({path.rsplit('/', 1)[-1]})")
    acted = defaultdict(list); reaim = defaultdict(list); errs = defaultdict(int); n = defaultdict(int)
    for c in d["cells"]:
        k = (c["ctx"], c["tree"])
        if "error" in c:
            errs[k] += 1; continue
        n[k] += 1
        a = c["atPress"]
        act = c["menuOpened"] > 0 or c["popoverShown"] or c["capsuleClicks"] > 0
        if c["mode"] == "reaim":
            reaim[k].append(f"{c['trig']} {'lands' if act else 'NOT'} (under {a['under']}, op {float(a['capsuleOpacity']):.2f}, race {a['race']})")
        elif act:
            acted[k].append(f"{c['trig']} {c['mode']} {c['wait']} (under {a['under']}, op {float(a['capsuleOpacity']):.2f})")
    for k in sorted(n, key=lambda k: (k[0], k[1] != "r2")):
        print(f"{k[0]:18} {k[1]:5} cells {n[k]:2} err {errs[k]} | acted: {'; '.join(acted[k]) or 'none'} | reaim: {'; '.join(reaim[k]) or '-'}")
