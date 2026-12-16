#!/usr/bin/env python3
"""census.py <base.json> <cure.json> [out.md]: the corner census judged. For each view, per
role, the elements the classifier claimed outside a dock, how many hold on each build, and
the cure's misses by route and class; surfaces with more than one outer shadow layer; and
the corners no role claims on the cure, with the value each draws and how often, so a
corner outside the three roles and the round shape is still on the record."""
import json, sys
from collections import Counter, defaultdict


def load(p):
    return json.load(open(p))


def views(d):
    return d.get("cells", d).get("census", {})


def judge(c):
    out = {}
    for view, pages in c.items():
        roles = defaultdict(lambda: [0, 0])
        misses, heavy, errors = [], [], []
        other = Counter()
        for route, res in pages.items():
            if "error" in res:
                errors.append((route, res["error"][:90]))
                continue
            for row in res["rows"]:
                if row["dock"]:
                    continue
                roles[row["role"]][0] += 1
                if row["ok"]:
                    roles[row["role"]][1] += 1
                else:
                    misses.append((route, row["role"], row["cls"] or row["slot"], row["w"], row["h"], row["r"]))
                if row["role"] == "surface" and row.get("outer", 0) > 1:
                    heavy.append((route, row["cls"] or row["slot"], row["outer"]))
            for k, n in res["other"].items():
                other[k] += n
        out[view] = dict(roles=dict(roles), misses=misses, heavy=heavy, errors=errors, other=other, pages=len(pages))
    return out


def main():
    base, cure = judge(views(load(sys.argv[1]))), judge(views(load(sys.argv[2])))
    lines = ["| view | pages | role | v11.3.0 holds | cure holds |", "|---|---|---|---|---|"]
    for view in sorted(cure):
        b, c = base.get(view, {}), cure[view]
        for role in ("control", "row", "surface", "mark", "round"):
            bt, bo = b.get("roles", {}).get(role, [0, 0])
            ct, co = c["roles"].get(role, [0, 0])
            lines.append(f"| {view} | {c['pages']} | {role} | {bo}/{bt} | {co}/{ct} |")
        lines.append(f"| {view} | | surfaces over one outer layer | {len(b.get('heavy', []))} | {len(c['heavy'])} |")
    text = "\n".join(lines)
    for view in sorted(cure):
        c = cure[view]
        text += f"\n\n## {view}: the cure's misses ({len(c['misses'])})\n"
        for m in c["misses"][:60]:
            text += f"\n- `{m[0]}` {m[1]} `{m[2]}` {m[3]}x{m[4]} corners {m[5]}"
        if c["heavy"]:
            text += f"\n\n### surfaces over one outer layer\n"
            for h in c["heavy"][:30]:
                text += f"\n- `{h[0]}` `{h[1]}` {h[2]} layers"
        if c["errors"]:
            text += f"\n\n### pages that did not load ({len(c['errors'])})\n"
            for e in c["errors"]:
                text += f"\n- `{e[0]}` {e[1]}"
        text += f"\n\n### corners no role claims, by class and value (top 60 of {len(c['other'])})\n"
        for k, n in c["other"].most_common(60):
            text += f"\n- `{k}` x{n}"
        b = base.get(view)
        if b:
            text += f"\n\n### v11.3.0's misses by class (top 25 of {len(b['misses'])})\n"
            for k, n in Counter((m[1], m[2], str(m[5][0])) for m in b["misses"]).most_common(25):
                text += f"\n- {k[0]} `{k[1]}` at {k[2]} x{n}"
    print(text)
    if len(sys.argv) > 3:
        open(sys.argv[3], "w").write(text + "\n")


main()
