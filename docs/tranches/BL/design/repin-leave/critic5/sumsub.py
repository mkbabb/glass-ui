# sumsub.py (the round-5 critic): reads probe5s.mjs's sub cells and probe5c.mjs's dlghide cells.
import json, sys, os
for p in sys.argv[1:]:
    if not os.path.exists(p):
        continue
    print("==", p)
    for l in open(p):
        r = json.loads(l)
        if "error" in r or r.get("hung"):
            print(r["id"], r["scheme"], r["motion"][:4], "ERR", str(r.get("error"))[:200])
            continue
        if r["id"].startswith("sub"):
            print(f"{r['id']:22s} {r['scheme']:5s} {r['motion'][:4]} green={r['green']} before={r['before']!r} end={r['end']} trace={r['trace'][:9]}")
        else:
            print(f"{r['id']:26s} {r['scheme']:5s} {r['motion'][:4]} green={r['green']} open={r['openFrames']} shown={r['fieldShownFrames']} at={r['firstShownAt']} mid={r['mid']['hiddenNodes']} f={r['mid']['focusInDialog']} end={r['end']['focus']} left={r['end']['leftHidden']} trace={r['trace']}")
