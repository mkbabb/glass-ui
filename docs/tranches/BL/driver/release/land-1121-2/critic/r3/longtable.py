# longtable.py <long-*.json>...: per engine, context, tree and seat, each tap's time after
# the long press's flip, what lay under it, the capsule's opacity, and whether it landed.
import json, sys
print("| engine | context | tree | seat | taps (ms after the flip: under the point, the capsule's opacity, landed) |")
print("|---|---|---|---|---|")
for f in sys.argv[1:]:
    j = json.load(open(f))
    rows = {}
    for c in j["cells"]:
        k = (j["engine"], c["ctx"], c["tree"], c["seat"])
        if "error" in c:
            rows.setdefault(k, []).append(f"+{c['d']}: error")
            continue
        a = c["atTap"]
        landed = c["capsuleClicks"] if c["seat"] == "theme" else c["runClicks"]
        rows.setdefault(k, []).append(f"+{a['sinceFlip']} {a['posture']}: {a['under']}, {float(a['capsuleOpacity']):.2f}, {'yes' if landed else 'no'}")
    for (e, ctx, tree, seat), v in rows.items():
        print(f"| {e} | {ctx} | {tree} | {seat} | {'; '.join(v)} |")
