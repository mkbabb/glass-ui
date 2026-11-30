"""steady.py <engine>: the steady cell's landings on c8-base and c8-cure, per rate: v11.1.1's and
this patch's range, this patch past v11.1.1's latest in the page's median frames, and the same
with v11.1.1's fixed 16.667 ms first step taken out."""
import json, os, sys
E = sys.argv[1]
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "readings")
r3 = json.load(open(os.path.join(R, f"round3-{E}.json")))["cells"]
def rows(st):
    by = {}
    for m in st["morphs"]:
        for k in ("open", "close"):
            if m[k]:
                by.setdefault(m["busyMs"], []).append(m[k])
    u = st["unloaded"]
    by[0] = [u["open"], u["close"]]
    return by
b, c = rows(r3["c8-base"]["steady"]), rows(r3["c8-cure"]["steady"])
print("| callback busy | median frame (ms) | v11.1.1 lands (ms) | this patch (ms) | past v11.1.1's latest (frames) | less 16.7 ms (frames) |")
print("| --- | --- | --- | --- | --- | --- |")
for busy in sorted(b, key=lambda k: (k == 0, k)):
    lb = [m["plateWithinHalfPxMs"] for m in b[busy]]; lc = [m["plateWithinHalfPxMs"] for m in c[busy]]
    fr = sorted(m["medianFrameMs"] for m in c[busy]); med = fr[len(fr) // 2]
    print(f"| {'nothing' if busy == 0 else str(busy) + ' ms'} | {med:g} | {min(lb):.0f} to {max(lb):.0f} | {min(lc):.0f} to {max(lc):.0f} | {(max(lc) - max(lb)) / med:.1f} | {(max(lc) - max(lb) - 50 / 3) / med:.1f} |")
