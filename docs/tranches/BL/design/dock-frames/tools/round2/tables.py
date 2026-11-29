"""tables.py <tree=json> ...: the round-2 ROOT tables from tools/round2/probe.mjs runs.

Each argument names a tree and the run to read it from, e.g. r2-base=readings/probe-chromium.json
r2-cure=readings/probe-chromium-cure.json; `<cell>:<tree>=<json>` reads that tree's cell (reverse,
insert, cpu, long) from another run.
"""
import json
import sys

LABEL = {"r2-base": "v11.1.1", "r1-cure": "round 1", "r2-cure": "round 2"}
runs = {}
for arg in sys.argv[1:]:
    key, path = arg.split("=", 1)
    d = json.load(open(path))
    if ":" in key:
        cell, t = key.split(":", 1)
        runs.setdefault(t, {})[cell] = d["cells"][t][cell]
    else:
        runs.setdefault(key, {}).update(d["cells"][key])
rev = {t: c["reverse"] for t, c in runs.items() if "reverse" in c}
order = [t for t in ("r2-base", "r1-cure", "r2-cure") if t in runs]


def rng(xs, nd=2):
    xs = [x for x in xs if x is not None]
    if not xs:
        return "–"
    lo, hi = round(min(xs), nd), round(max(xs), nd)
    return f"{lo:g}" if lo == hi else f"{lo:g} to {hi:g}"


def cellrow(ms):
    face = [m["face"] for m in ms]
    over = sum(1 for f in face if f > 0.4)
    return (
        f"{rng(face)} ({over} of {len(ms)} over 0.4)",
        rng([m["first3"]["plate"] for m in ms]),
        rng([m["plate"]["maxShare"] for m in ms]),
        rng([m["both"] for m in ms]),
        rng([max(m["dts"]) for m in ms], 0),
        rng([m["ms"] for m in ms], 0),
    )


def morph_table(title, pick):
    print(f"\n{title}\n")
    print("| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- |")
    for t in order:
        rows = pick(runs[t])
        if rows is None:
            continue
        for kind in ("open", "close"):
            ms = [r[kind] for r in rows if r.get(kind)]
            if ms:
                print(f"| {LABEL[t]} | {kind} | " + " | ".join(cellrow(ms)) + " |")


if any("cpu" in runs[t] for t in order):
    morph_table("cpu", lambda c: c.get("cpu", {}).get("morphs"))
if any("long" in runs[t] for t in order):
    morph_table("long: an 80 ms task inside the arming task", lambda c: c.get("long", {}).get("morphs", {}).get("arm"))
    morph_table("long: an 80 ms task in the morph's second frame", lambda c: c.get("long", {}).get("morphs", {}).get("second"))

if rev:
    print("\nreverse\n")
    print("| tree | reversal | the plate's width step in each frame after it (px) | largest face step in one frame |")
    print("| --- | --- | --- | --- |")
    for t in order:
        if t not in rev:
            continue
        for k, name in (("openReversed", "an open, by Escape at 0.35"), ("closeReversed", "a close, by a press on the seal at 0.35")):
            r = rev[t][k]
            steps = ", ".join(f"{x:g}" for x in (r["widthStepsFromReversal"] or [])[1:6])
            print(f"| {LABEL[t]} | {name} | {steps} | {r['read']['face']:g} |")


def sh(x):
    if not x:
        return "–"
    if x["lowest"] >= 0.99:
        return "stays at 1"
    full = f", full after {x['msToFull']:g} ms" if x["msToFull"] else ""
    return f"first frame {x['first']:g}{full}, largest rise {x['largestRise']:g}"


ins = [t for t in order if "insert" in runs[t] and "error" not in runs[t]["insert"]]
if ins:
    print("\ninsert, at rest: what the folded summary paints after a change (opacity)\n")
    print("| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |")
    print("| --- | --- | --- | --- | --- | --- |")
    for t in ins:
        c = runs[t]["insert"]
        print(f"| {LABEL[t]} | {sh(c['add']['stayed'])} | {sh(c['add']['arrived'])} | {sh(c['remove']['stayed'])} | {sh(c['text']['changed'])} | {sh(c['fill']['arrived'])} |")
    print("\ninsert, the rest\n")
    print("| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |")
    print("| --- | --- | --- | --- |")
    for t in ins:
        c = runs[t]["insert"]
        a = c["addThenOpen"]["arrived"]
        oe, of = c.get("ownEntrance", {}), c.get("ownFade", {})
        print(
            f"| {LABEL[t]} | first frame {a['first']:g}, largest rise {a['largestRise']:g}, largest fall {a['largestFall']:g} | "
            f"{sh(oe.get('arrived'))} / {sh(oe.get('stayed'))} | {sh(of.get('arrived'))} / {sh(of.get('stayed'))} |"
        )
