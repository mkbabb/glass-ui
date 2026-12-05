# table.py <json>...: one line per cell, base then cure.
import json, sys
for p in sys.argv[1:]:
    d = json.load(open(p))
    print(f"## {d['engine']} {d['version']} ({p.rsplit('/',1)[-1]})")
    for r in d["rows"]:
        k = f"{r['cell']:<10} {r['tree']:<5} {r['scheme']}/{r['motion']}"
        if "error" in r: print(k, "ERROR", r["error"]); continue
        bits = []
        if "ms" in r: bits.append(f"{r['ms']} ms" if r["ms"] is not None else r.get("note", "open"))
        if r.get("morph"): bits.append(f"({r['morph']['between']} f)")
        for f in ("railRelease", "openBeforePick", "afterPick", "ringAfterPick", "menuGone", "openAfter8s", "foldWhere", "foldRing", "afterClick", "ringAfterClick", "afterBack", "ringAfterBack", "escapeMs", "afterDone", "ringAfterDone", "out", "openBeforeOut"):
            if f in r: bits.append(f"{f}={r[f]}")
        for f in ("afterEsc", "afterHover", "afterLeave"):
            if f in r: v = r[f]; bits.append(f"{f}={v['where']},ring={v['ring']},open={v['open']}")
        print(k, " ".join(map(str, bits)))
