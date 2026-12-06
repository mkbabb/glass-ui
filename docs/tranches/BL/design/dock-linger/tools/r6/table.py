# table.py <json>...: round 6 (the round-5 critic's), one line per cell and tree (the round-4 critic's table with the hint cells' keys).
import json
import sys


def fmt(r):
    if "error" in r:
        return "ERROR " + r["error"][:120]
    c = r["cell"]
    m = r.get("morph") or {}
    fr = f" ({m['between']} f, {m['anims']} a)" if m else ""
    if c == "rest":
        return f"open at 8 s: {r.get('openAfter8s')}"
    if c in ("dogleg", "dogleg24", "seldogleg"):
        return (f"leaves {r.get('leaves')} menuAfterRest {r.get('menuOpenAfterRest')} "
                f"foldAfterLeave {r.get('foldMsAfterLeave')} picked {r.get('picked')} "
                f"openAt8s {r.get('dockOpenAt8s')} foldAfterPick {r.get('foldMsAfterPick')}")
    s = f"{r['ms']} ms{fr}" if r.get("ms") is not None else f"open ({r.get('note')})"
    extra = []
    for k in ("afterClick", "ringAfterClick", "afterKey", "ringAfterKey", "afterPick",
              "ringAfterPick", "afterBack", "ringAfterBack", "escapeMs", "outsideMs", "leaves",
              "tipShown", "onHint", "stampsWithTip", "stampsAtEnd", "foldWhere", "foldRing",
              "atEnd", "ringAtEnd", "menuBeforePick", "openOnPass", "afterClose", "ringAfterClose",
              "hintAfterClose", "hintOnPass", "hintAtEnd", "stampsAfterClose", "firstFoldMs", "afterFold",
              "ringAfterFold", "hintAfterFold", "stampsAfterFold", "hintOnReopen", "onHint", "hintAfter1s",
              "stampsAfter1s"):
        if k in r:
            extra.append(f"{k}={r[k]}")
    return s + "  " + " ".join(extra)


for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"## {path.split('/')[-1]}  {d['engine']} {d['version']}")
    for r in d["results"]:
        print(f"{r['cell']:<11} {r['tree']:<5} {r['scheme']}/{r['motion']}  {fmt(r)}")
