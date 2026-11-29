# v11.py <dir> [engine ...]: prints the round's cells from <dir>: probe-v11.<engine>.json (each
# pass, cell, case and build on one line), probe-crit6.<engine>.json's rows on the Chip, the
# shake, the focus, the sticky row and the gestures, and probe-n2c.<engine>.json's rows. Run
# with python3 -I.
import json, os, sys

d = sys.argv[1]
engines = sys.argv[2:] or ["chromium", "webkit"]


def load(name, eng):
    p = os.path.join(d, f"{name}.{eng}.json")
    return json.load(open(p))["rows"] if os.path.exists(p) else []


def flat(r, skip):
    return " ".join(f"{k}={json.dumps(v, separators=(',', ':'))}" for k, v in r.items() if k not in skip)


for eng in engines:
    print(f"== {eng}: probe-v11")
    for r in load("probe-v11", eng):
        if r["case"] == "errors" and not r["errors"]:
            continue
        print(f"{r['cell']} | {r['pass']} | {r['case']} | {r['build']}: {flat(r, {'cell', 'pass', 'case', 'build'})}")
    print(f"== {eng}: probe-crit6")
    keep = {"k-chip-p0", "k-shake frames", "k-focus by script", "k-focus by Tab", "k-sticky scrolled", "gestures", "k-rtl"}
    for r in load("probe-crit6", eng):
        if r["case"] in keep:
            print(f"{r['cell']} | {r['case']} | {r['build']}: {flat(r, {'cell', 'case', 'build', 'wraps', 'parts'})}")
    print(f"== {eng}: probe-n2c")
    for r in load("probe-n2c", eng):
        a, t, o = r["at360"], r["twoFrames"], r["oneSecond"]
        c, ro = r.get("closed", {}), r.get("reopened", {})
        print(f"{r['cell']} | {r['case']} | {r['narrowed']} | {r['build']}: at 360 row {a['row']} | two frames row {t['row']} body {t['body']} cut {t['cut']} | 1 s row {o['row']} body {o['body']} cut {o['cut']} {o['cont']} | closed wrap {c.get('wrap')} | reopened wrap {ro.get('wrap')} body {ro.get('body')}")
