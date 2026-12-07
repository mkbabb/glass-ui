# r2-digest.py <r2-*.json>...: per tree and scheme, how many atoms' rings fade in and out (mid frames
# both ways), the range of mid frames on and off, and the atoms that cut either way.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f.split("/")[-1], d["engine"], "reduced" if d["reduced"] == "1" else "motion")
    for k, c in d["cells"].items():
        if "error" in c: print(" ", k, "ERROR", c["error"][:120]); continue
        on, off, cut = [], [], []
        for a, r in c.get("rings", {}).items():
            if not isinstance(r, dict) or "midsOn" not in r: continue
            on.append(r["midsOn"]); off.append(r["midsOff"])
            if r["midsOn"] == 0 or r["midsOff"] == 0: cut.append(a)
        n = len(on)
        print(f"  {k:11} atoms {n}: fade both ways {n - len(cut)}; mid frames on {min(on)}-{max(on)}, off {min(off)}-{max(off)}; cut: {', '.join(cut) or 'none'}")
