# show.py <json>...: one line per cell of the round-4 probe's readings.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print("==", f.rsplit("/", 1)[-1], d.get("engine"), d.get("version"))
    for r in d["results"]:
        keys = ("openAfter8s","menuOpenAfterRest","dockOpenAfterRest","picked","dockOpenAt8s","outsideMs","escapeMs","ringAfterPick","ringAfterBack","ringAfterClick","foldMsAfterLeave","leaves","openOnPass","atEnd","ringAtEnd","afterPick","afterBack")
        ex = {k: r[k] for k in keys if k in r}
        m = r.get("morph") or {}
        print(f"{r['tree']:5} {r['scheme'][0]}{r['motion'][0]} {r['cell']:12} ms={r.get('ms')} {r.get('note','')} {('f=%s a=%s' % (m.get('between'), m.get('anims'))) if m else ''} {ex} {r.get('error','')[:160]}")
