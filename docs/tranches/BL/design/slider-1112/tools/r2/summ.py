# summ.py <json>...: prints the vjs and ends cells of each run, one line per reading.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"== {f.split('/')[-1]}: {d['engine']} {d['version']} at {d['at']}")
    for key, cell in d["cells"].items():
        label, name = key.split()
        if "error" in cell:
            print(f"  {key}: ERROR {cell['error'][:160]}")
            continue
        if name == "vjs":
            for which, steps in cell.items():
                parts = []
                for s in steps:
                    if "log" in s and s["log"] is None:
                        parts.append("log(none)")
                    elif "log" in s:
                        L = s["log"]
                        parts.append(f"log(upd {len(L['update'])}, commits {L['commit']}, grab {L['grab']}, release {L['release']})")
                    else:
                        parts.append(f"{s['step']}={s['model']}")
                print(f"  {label} {which}: " + "; ".join(parts))
        elif name == "ends":
            for k, v in cell.items():
                if k.startswith("drag"):
                    print(f"  {label} {k}: {v['before']} -> {v['after']}")
                elif k.endswith(":page"):
                    print(f"  {label} {k}: scroll {v['scrollW']}/{v['clientW']}")
                else:
                    print(f"  {label} {k}: h{v['root']['h']} gap {v['gap']} lowerC={v['hitAtLowerCentre']} upperC={v['hitAtUpperCentre']} lowerEdge={v.get('hitAtLowerOuterEdge')} lowerOut12={v.get('hitLowerOut12')} upperOut12={v.get('hitUpperOut12')} lo12up20={v.get('hitLowerOut12Up20')} up12dn20={v.get('hitUpperOut12Down20')} mid={v.get('hitMidway')} pastStart={v.get('hitPastStart')} pastEnd={v.get('hitPastEnd')}")
