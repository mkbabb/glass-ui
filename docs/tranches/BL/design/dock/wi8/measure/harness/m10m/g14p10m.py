# g14p10m.py <logs-dir>: MEASURE-10 part M, G-14's plants (m10m/items10m.py's resume phases). Each plant's Playwright
# report (logs/m10-pw/m10m-g14p.<plant>.<engine>.json, read on the dev server by m10/pw10.sh) against part M's tip runs on
# the same server (logs/m10-pw/m10m-*.tip.<engine>.json, RU-177). Per plant, engine, project and site: the tip's statuses
# and the plant's. The plant bites in a project when a site that passes there on the tip fails under it.
import glob, json, os, sys
from collections import defaultdict
L = sys.argv[1]
def results(files):
    out = defaultdict(list)  # (project, file:line) -> statuses
    for f in files:
        try: d = json.load(open(f))
        except Exception: continue
        def walk(s):
            for sp in s.get("specs", []):
                for t in sp["tests"]:
                    for r in t["results"]: out[(t["projectName"], f"{os.path.basename(sp['file'])}:{sp['line']}")].append(r["status"])
            for c in s.get("suites", []): walk(c)
        for s in d.get("suites", []): walk(s)
    return out
for eng in ("chromium", "webkit"):
    tip = results(sorted(glob.glob(os.path.join(L, "m10-pw", f"m10m-*.tip.{eng}.json"))))
    for f in sorted(glob.glob(os.path.join(L, "m10-pw", f"m10m-g14p.*.{eng}.json"))):
        p = os.path.basename(f).split(".")[1]
        pl = results([f])
        if not pl: print(f"{p:12} {eng:8} no results in {os.path.basename(f)}"); continue
        byproj = defaultdict(list)
        for (proj, site), st in sorted(pl.items()):
            t = tip.get((proj, site), [])
            tf, pf = sum(s not in ("passed", "skipped") for s in t), sum(s not in ("passed", "skipped") for s in st)
            bite = pf > tf
            byproj[proj].append(bite)
            print(f"{p:12} {eng:8} {proj:22} {site:30} tip {'/'.join(t) or '-'} | plant {'/'.join(st)}" + (" | BITES" if bite else ""))
        for proj, b in byproj.items():
            print(f"{p:12} {eng:8} {proj:22} => {'bites' if any(b) else 'does not bite'} ({sum(b)} of {len(b)} sites)")
