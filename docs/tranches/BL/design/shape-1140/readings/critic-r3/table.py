# table.py <base.json> <cure.json> [keys...]: side by side readings per cell.
import json, sys
b = json.load(open(sys.argv[1])); c = json.load(open(sys.argv[2]))
keys = sys.argv[3:]
def key(x): return (x["mode"], x["which"], x["w"], x["pointer"], x["scheme"])
cm = {key(x): x for x in c}
for x in b:
    y = cm.get(key(x))
    if not y: continue
    mb, mc = x.get("m", {}), y.get("m", {})
    ks = [k for k in sorted(set(mb) | set(mc)) if (not keys or any(k.startswith(p) for p in keys))]
    print("##", *key(x))
    for k in ks:
        vb, vc = mb.get(k), mc.get(k)
        if not isinstance(vb, dict) and not isinstance(vc, dict): continue
        def f(v):
            if not v: return "-"
            if "insetX" in v: return f"plate {v['slot']} r={v['r']} inset={v['insetX']},{v['insetY']}"
            return f"r={v.get('r')} h={v.get('h')} ctx={v.get('ctx')} in={v.get('inset')} ink={v.get('ink')} bf={v.get('bf')} bg={v.get('bg')}" + (f" sh={v.get('sh')[:90]}" if 'sh' in v else "")
        print(f"  {k:22s} base: {f(vb)}\n  {'':22s} cure: {f(vc)}")
