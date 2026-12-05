# sum.py <probe.json>: one line per reading of the round 3 critic's probe.
import json
import sys

def short(v):
    return v if not isinstance(v, str) else (v[:34] + "…" if len(v) > 35 else v)

for r in json.load(open(sys.argv[1])):
    head = f"{r.get('label')} {r.get('scheme')} {r.get('motion', '')[:4]} {r.get('cell')} {r.get('n', '')}"
    if "error" in r:
        print(head, "ERROR", r["error"][:160])
        continue
    c = r["cell"]
    if c == "core":
        runs = r["runs"] if isinstance(r["runs"], str) else [(short(x["v"]), x["n"]) for x in r["runs"]]
        p = r.get("painted")
        ps = f" painted step={p['step']} back={p['back']} rest={p['rest']} held={p['held']}" if p else ""
        print(head, f"held={r['heldFrames']}/{r['frames']} runs={runs} between={r['between']} in={r['stepIn']} out={r['stepOut']} tf={r['transforms']} platesEqual={r['platesEqual']} endHeld={r['maxEndOffHeld']} over002={r['endsOver002']}{ps}")
    elif c == "ring":
        f = lambda xs: [x["worst"] for x in xs]
        print(head, f"heldAttr={r['heldAttr']} worst rest={f(r['rest'])} held={f(r['held'])} after={f(r['after'])} ref={[x['ref'] for x in r['rest']]} heldRef={[x['ref'] for x in r['held']]}")
    elif c == "disabled":
        print(head, f"active={r['active']} heldFrames={r['heldFrames']} plates={r['plates']} tf={r['transforms']}")
    elif c == "spectrum":
        print(head, f"rest={r['rest']} held={r['held']}")
    elif c == "swipetap":
        print(head, f"scrolled={r['scrolled']} swipe={r['swipe']} tap={r['tap']} log {r['logBefore']} -> {r['logAfter']}")
    elif c == "menu":
        f = lambda t: f"during={t['during']['held']}/{t['during']['plate'][:12]} after={t['after']['held']} ev={t['ev']}"
        print(head, "| right", f(r["right"]), "| ctrl", f(r["ctrl"]), "| ctrlCancel", f(r["ctrlCancel"]))
    elif c == "forced":
        print(head, f"p={r['p']} v={r['v']}")
    elif c == "touch":
        runs = r["runs"] if isinstance(r["runs"], str) else [(short(x["v"]), x["n"]) for x in r["runs"]]
        print(head, f"menus={r['menus']} stillHeld={r['stillHeld']} slideHeld={r['slideHeld']} held={r['heldFrames']} runs={runs} after={short(r['after'])} log={r['log']} tf={r['transforms']} endHeld={r['maxEndOffHeld']}")
