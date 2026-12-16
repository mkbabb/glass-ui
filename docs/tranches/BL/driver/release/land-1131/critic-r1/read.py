"""read.py <probe.json>...: the critic's probe readings as lines, one cell after another."""
import json
import sys


def held(tag, h):
    if not h:
        return f"    {tag}: none"
    out = []
    for k in ("rest", "hover", "held"):
        v = h.get(k)
        if not v:
            continue
        s = f"{k}: color {v.get('color')} bg {v.get('bg')} active={v.get('active')} hover={v.get('hover')} scale={v.get('scale')}"
        if "drawn" in v:
            s += f" drawn {v.get('drawn')} ({v.get('ink')} on {v.get('ground')})"
        out.append(s)
    return f"    {tag}:\n      " + "\n      ".join(out)


for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"# {d['engine']} {d.get('build') or ''} {d['label']} ({d.get('version')})")
    for r in d["results"]:
        head = f"## {r['cell']}  crashed={r.get('crashed')} loaded={r.get('loaded')}"
        if r.get("error"):
            head += f"  ERROR {r['error'][:140]}"
        print(head)
        o = r.get("out")
        if not o:
            continue
        if "runs" in o:
            print(f"    frames {o['frames']}; colour runs:")
            for run in o["runs"]:
                print(f"      t={run['t']:>5} ms  {run['color']:<28} active={run['active']}  frames={run['frames']}")
            continue
        if "held" in o and "rest" in o:
            print(held("space", o))
            continue
        for k, v in o.items():
            print(held(k, v))
    print()
