# b1.py <dir> [engine ...]: prints B1's cells from <dir>/probe-sci4.<engine>.json,
# probe-v9.<engine>.json and probe-crit5.<engine>.json, one line per cell, case and build,
# and probe-n2.<engine>.json's rows. Run with python3 -I.
import json, os, sys

d = sys.argv[1]
engines = sys.argv[2:] or ["chromium", "webkit"]


def strip(s):
    if not s:
        return ""
    return f" strip {s.get('w')} {s.get('cw')}/{s.get('sw')} flag={s.get('flag')} {s.get('ox', '')} sl={s.get('sl', '')}"


def load(name, eng):
    p = os.path.join(d, f"{name}.{eng}.json")
    return json.load(open(p))["rows"] if os.path.exists(p) else []


for eng in engines:
    print(f"== {eng}")
    for r in load("probe-sci4", eng):
        if not r["case"].startswith("cfg-"):
            continue
        extra = ""
        if "parts" in r:
            extra = " parts " + ",".join(f"{p['cw']}/{p['sw']}" for p in r["parts"])
        if r.get("trunc"):
            extra = f" trunc {r['trunc']['cw']}/{r['trunc']['sw']}"
        if r.get("dd"):
            extra = f" dd {r['dd']['w']}x{r['dd']['h']}"
        print(f"sci4 {r['cell']:5} {r['build']:5} {r['case']:10} col {r['col']} wrap {r['wrap']} min {r['wrapMinW']} body {r['bodyW']}{extra}{strip(r.get('strip'))} pan {r.get('pan')}")
    for r in load("probe-v9", eng):
        rest = {k: v for k, v in r.items() if k not in ("cell", "build", "case")}
        print(f"v9   {r['cell']:5} {r['build']:5} {r['case']:32} {json.dumps(rest)[:330]}")
    for r in load("probe-crit5", eng):
        if r["case"] == "m-shrink frames":
            print(f"c5   {r['cell']:5} {r['build']:5} {r['case']:22} n={r['n']} worstRange={r['worstRange']} first={r['first']} last={r['last']}")
            continue
        rest = {k: v for k, v in r.items() if k not in ("cell", "build", "case")}
        print(f"c5   {r['cell']:5} {r['build']:5} {r['case']:22} {json.dumps(rest)[:330]}")
    for r in load("probe-n2", eng):
        rest = {k: v for k, v in r.items() if k not in ("cell", "build", "case")}
        print(f"n2   {r['cell']:5} {r['build']:5} {r['case']:40} {json.dumps(rest)}")
