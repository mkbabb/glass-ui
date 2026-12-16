# band12m.py: MEASURE-12 part M. The band beside the shed glass, read on the owner's phone frames (q31, open, 2x, page 1
# current). Along the dock's middle row from the left edge of the crop: where the cast stops (the largest step up in
# luminance, the root's box edge), where the glass starts (its hairline), and the step between the pixels either side of
# the cast's edge. v11.2.2's frames beside: there the glass starts at the cast's edge. Log: logs/m12m-band.txt.
import json, os
from PIL import Image
L = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "logs")
def lum(c):
    g = lambda v: v / 255 / 12.92 if v / 255 <= .04045 else ((v / 255 + .055) / 1.055) ** 2.4
    return .2126 * g(c[0]) + .7152 * g(c[1]) + .0722 * g(c[2])
out = []
for e in ("chromium", "webkit"):
    seen = set()
    for r in json.load(open(f"{L}/m12m-owner/q31.{e}.json")):
        if r["set"] != "q31" or r["posture"] != "open": continue
        k = (r["label"], r["q"].split("&cur")[0], r["w"], r["scheme"])
        if k in seen: continue
        seen.add(k)
        im = Image.open(f"{L}/m12m-owner/{os.path.basename(r['file'])}").convert("RGB"); y = im.height // 2
        px = [lum(im.getpixel((x, y))) for x in range(0, 120)]
        st = [(max(px[x + 1], px[x - 1]) + .05) / (min(px[x + 1], px[x - 1]) + .05) * (1 if px[x + 1] > px[x - 1] else -1) for x in range(1, 119)]
        edge = max(range(8, 26), key=lambda x: st[x - 1]); step = st[edge - 1]
        # the glass's hairline: the first pixel past the edge darker (light) or lighter (dark) than its neighbour by 1.1 or more
        glass = next((x for x in range(edge + 1, 118) if (max(px[x], px[x + 2]) + .05) / (min(px[x], px[x + 2]) + .05) > 1.08), None)
        out.append(f"{e:8} {r['label']:6} {r['w']} px {r['scheme']:5} {'48 px pages' if 'ctl=48' in r['q'] or 's=48' in r['q'] else ''} the cast ends at {edge/2:.1f} px, a step of {step:.2f}:1; the glass starts at {glass/2 if glass else None} px [{r['q']}]")
open(f"{L}/m12m-band.txt", "w").write("\n".join(out) + "\n"); print("\n".join(out))
