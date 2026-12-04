# summech.py (round 14) <json>...: probe-mech.mjs's cells, per frame: what the element paints (its opacity times
# the opacity() in its filter), T where a CSS transition runs on it, V where the veil was set, X where the fade
# was cancelled (its end); then the largest one-frame step from the frame the fade starts to the end.
import json, sys
for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d["engine"], d["version"])
    for k, c in d["cells"].items():
        seq, out = [], []
        for r in c["rows"]:
            if "veil" in r: out.append(f"V@{round(r['veil'])}"); continue
            if "cancel" in r: out.append(f"X@{round(r['cancel'])}"); continue
            seq.append(r["o"]); out.append(f"{r['o']}{'T' if r['tr'] else ''}")
        step = max((abs(b - a) for a, b in zip(seq, seq[1:])), default=0)
        print(f"  {k:16} shown {round(c['shown'], 3)}  largest step {round(step, 3)}")
        print("    " + " ".join(out[:34]))
