# cellsum11m.py <json>...: MEASURE-11 part M, one line per cell of a cells reader's JSON (cells10/cells11 form: a key per
# cell holding a list of readings with `ok`, or a dict): how many readings pass, and each failing reading compactly.
import json, sys
def short(x, n=260):
    s = json.dumps(x, separators=(",", ":")); return s if len(s) <= n else s[:n] + "…"
for f in sys.argv[1:]:
    try: d = json.load(open(f))
    except Exception as e: print(f"{f}: unreadable ({e})"); continue
    print(f"== {f.split('/')[-1]}")
    items = d.items() if isinstance(d, dict) else enumerate(d)
    for k, v in items:
        if k in ("engine", "tag", "port", "extra", "renderer", "meta"): continue
        if isinstance(v, list) and v and all(isinstance(r, dict) for r in v):
            oks = [r for r in v if r.get("ok") is True or r.get("pass") is True]
            bad = [r for r in v if r.get("ok") is False or r.get("pass") is False]
            print(f"  {k}: {len(oks)} ok, {len(bad)} not, {len(v) - len(oks) - len(bad)} unjudged")
            for r in bad[:6]: print("     NOT", short(r))
        elif isinstance(v, dict):
            ok = v.get("ok", v.get("pass"))
            print(f"  {k}: ok={ok} {short(v, 200) if ok is not True else ''}")
        else:
            print(f"  {k}: {short(v, 160)}")
