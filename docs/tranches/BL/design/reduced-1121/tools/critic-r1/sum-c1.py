# sum-c1.py <json>...: the critic's cells, one line per tree, scheme and motion. For each sampled key and
# property: the first and last values, the frames between them that differ from both, and the span (ms)
# from the last frame at the first value to the first frame at the last. A view-transition step lists its
# animations (name, pseudo, duration). `after` is the dock's own style when the run ends.
import json, sys

def series(rows, key, prop):
    out = []
    for r in rows:
        v = r["v"].get(key)
        out.append((r["t"], None if v is None else v.get(prop)))
    return out

def span(s):
    vals = [v for _, v in s]
    if not vals:
        return "no rows"
    first, last = vals[0], vals[-1]
    if all(v == first for v in vals):
        return f"still {first!r}"
    i0 = max(i for i, v in enumerate(vals) if v == first and all(w == first for w in vals[: i + 1]))
    i1 = min(i for i, v in enumerate(vals) if v == last and all(w == last for w in vals[i:]))
    mid = i1 - i0 - 1
    ms = s[i1][0] - s[i0][0]
    distinct = sorted({v for v in vals[i0 + 1 : i1] if v is not None})[:3]
    return f"{first!r} -> {last!r}: mid {mid}, {ms:.0f} ms, e.g. {distinct}"

for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"# {path.split('/')[-1]}  {d['engine']} {d['version']}  {d['started']} to {d.get('finished')}")
    for cid, c in d["cells"].items():
        if c.get("error"):
            print(cid, "ERROR", c["error"][:120])
            continue
        for st in c["steps"]:
            if st.get("vt"):
                an = sorted({(a["name"], a["pseudo"], a["duration"]) for a in st["vt"]["anims"]})
                print(cid, st["act"], "vt anims:", an)
            keys = {}
            for r in st["rows"]:
                for k, v in r["v"].items():
                    if v:
                        keys.setdefault(k, [p for p in v if p != "__box"])
            for k, props in keys.items():
                for p in props:
                    print(cid, st["act"], k, p, "|", span(series(st["rows"], k, p)))
        if c.get("after"):
            print(cid, "after", c["after"])
        if c.get("errors"):
            print(cid, "pageerrors", c["errors"])
