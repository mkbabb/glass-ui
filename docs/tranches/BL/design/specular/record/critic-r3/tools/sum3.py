# sum3.py <crit3-engine.json>: prints the cells of crit3.mjs as rows.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"])
G = [g for g in d["grounds"]]
def rng(xs): xs = [x for x in xs if x is not None]; return f"{min(xs)} to {max(xs)}" if xs else "-"
for g in G:
    for t in ("base", "cure"):
        c = d["grounds"][g][t]
        errs = {k: v for k, v in c.items() if k.endswith("rror")}
        if errs: print("ERR", g, t, errs)
print("fade (frames, 60 Hz frames, largest share per 60 Hz frame, highest value), ranges over Buttons and grounds:")
for t in ("base", "cure"):
    for leg in ("on", "off"):
        ss = [s for g in G for s in d["grounds"][g][t]["fade"][leg].values()]
        print(f"  {t} state {leg}: frames {rng([s['frames'] for s in ss])}, @60 {rng([s['frames60'] for s in ss])}, share60 {rng([s['largestShare60'] for s in ss])}, max {rng([s['max'] for s in ss])}")
    for leg in ("menuOpen", "menuClose"):
        ss = [d["grounds"][g][t]["fade"][leg] for g in G]
        print(f"  {t} {leg}: frames {rng([s['frames'] for s in ss])}, @60 {rng([s['frames60'] for s in ss])}, share60 {rng([s['largestShare60'] for s in ss])}, expanded {sorted({e for s in ss for e in s['expanded'] if e})}")
    print(f"  {t} at rest {rng([v['opacity'] for g in G for v in d['grounds'][g][t]['fade']['atRest'].values()])}; menu open {rng([d['grounds'][g][t]['fade']['menuSettled']['opacity'] for g in G])}, closed {rng([d['grounds'][g][t]['fade']['menuClosed']['opacity'] for g in G])}")
    pr = [v['opacity'] for g in G for k, v in d['grounds'][g][t]['fade']['pressed'].items() if not k.endswith(':after')]
    af = [v['opacity'] for g in G for k, v in d['grounds'][g][t]['fade']['pressed'].items() if k.endswith(':after')]
    print(f"  {t} pressed {rng(pr)}, after {rng(af)}; touch {rng([d['grounds'][g][t]['touch']['after']['opacity'] for g in G])} (hover {sorted({d['grounds'][g][t]['touch']['hover'] for g in G})}, canHover {sorted({d['grounds'][g][t]['touch']['canHover'] for g in G})})")
print("held at rest, base against cure, pixels:", [v for g in G for v in d["grounds"][g]["heldRestDiff"].values()])
print("press under reduced motion, held minus hovered (primary, destructive, icon, secondary):")
for g in G:
    print(f"  {g:11s}", " | ".join(f"{t}: " + ", ".join(f"{d['grounds'][g][t]['press'][w]['heldMinusHovered']:+.2f}" for w in ("primary", "btn-destructive", "icon", "btn-secondary")) for t in ("base", "cure")))
print("inject (::before content/opacity), base | cure:")
for n in d["grounds"][G[0]]["base"]["inject"]:
    print(f"  {n:24s}", "  ".join(f"{d['grounds'][g]['base']['inject'][n]['content']}/{d['grounds'][g]['base']['inject'][n]['opacity']} | {d['grounds'][g]['cure']['inject'][n]['content']}/{d['grounds'][g]['cure']['inject'][n]['opacity']}" for g in G))
print("hover on the three toggles, face and whole face (base | cure):")
worst = [99, 0]
for g in G:
    for k, v in d["grounds"][g]["cure"]["heldHover"].items():
        b = d["grounds"][g]["base"]["heldHover"][k]
        cells = []
        for key in ("lightIn", "lightOut", "bgIn", "bgOut"):
            s = v[key]
            if s["total"] == 0: cells.append("-"); continue
            cells.append(f"{s['frames60']},{s['largestShare60']:.3f}"); worst[0] = min(worst[0], s["frames60"]); worst[1] = max(worst[1], s["largestShare60"])
        print(f"  {g:11s} {k:26s} face {b['step']:+6.2f} | {v['step']:+6.2f}  whole {b['stepWhole']:+6.2f} | {v['stepWhole']:+6.2f}  light {v['lightRest']}->{v['lightHovered']}  [{' '.join(cells)}]")
print("cure hover legs: fewest 60 Hz frames", worst[0], "largest share", worst[1])
print("transition lists (cure):", {k: (v["prop"], v["dur"]) for k, v in d["grounds"][G[0]]["cure"]["lists"].items()})
