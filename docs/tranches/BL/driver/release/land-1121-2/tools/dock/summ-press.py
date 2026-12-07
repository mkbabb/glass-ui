# summ-press.py <probe.json>...: the press cells of dock/probe.mjs, one line per target and
# tree: drag4 (dragstart seen, mousedown prevented, focus and selection after), cedit4 (what
# the press hit, focus, caret and whether the mousedown was prevented), capgap (where focus
# went after a press in the capsule's padding and in the run's), and paint:<cell> (pixels
# over 16/255 between the host-corner cell and the bare one, open and folded).
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"# {f.rsplit('/', 1)[-1]}")
    for name, by in d["cells"].items():
        if not (name in ("drag4", "cedit4", "capgap") or "paint:" in name):
            continue
        for tree, v in by.items():
            if "error" in v:
                print(f"{name} {tree}: ERROR {v['error']}")
                continue
            if name == "drag4":
                for k, x in v.items():
                    print(f"drag4 {tree:4} {k:7} dragstart {x['dragstart']} prevented {(x['down'] or {}).get('prevented')} active {x['active']} sel {x['selection'][:20]!r}")
            elif name == "cedit4":
                for k, x in v.items():
                    print(f"cedit4 {tree:4} {k:7} hit {x.get('hit')} active {x['active']} caret {x['caret']} prevented {(x['down'] or {}).get('prevented')}")
            elif name == "capgap":
                for k, x in v.items():
                    print(f"capgap {tree:4} {k:7} hit {x['hit']} active {x['active']}")
            else:
                print(f"{name} {tree:4} open {v['open']} folded {v['folded']}")
