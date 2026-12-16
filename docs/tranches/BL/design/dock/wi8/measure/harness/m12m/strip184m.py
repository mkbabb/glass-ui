# strip184m.py <out-dir> <sha>: MEASURE-12 part M (RU-277), the 184 px route's strip in both engines: the take with the
# largest overlap per engine (logs/m12m-row128-fine.<engine>.json), the frame as painted beside the same frame with the
# arriving fill taken out, enlarged. A visitor's words; the next ruling round rules the route on it.
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); L = os.path.join(H, "..", "..", "logs"); out, sha = sys.argv[1:3]
F = "/System/Library/Fonts/Helvetica.ttc"; f13, f15 = ImageFont.truetype(F, 13), ImageFont.truetype(F, 15)
def wrap(t, w, f):
    o, c = [], ""
    for x in t.split(" "):
        n = (c + " " + x).strip()
        if f.getlength(n) <= w: c = n
        else: o.append(c); c = x
    return o + [c]
for E, EN in (("chromium", "Chromium"), ("webkit", "headless WebKit without blur")):
    ts = [t for t in json.load(open(f"{L}/m12m-row128-fine.{E}.json"))["takes"] if t["frozen"]["found"]]
    t = max(ts, key=lambda t: t["frozen"]["overlap"]); z, r = t["frozen"], t["reading"]
    p = t["crop"]; a, b = (Image.open(p.replace("{painted,cleared}", w)).convert("RGB") for w in ("painted", "cleared"))
    k = 4; a, b = (x.resize((x.width * k // 2, x.height * k // 2), Image.LANCZOS) for x in (a, b))
    labs = [f"as painted, {z['t']:.0f} ms after the change: the hover tint ({z['fill']['alpha']*100:.1f} % of the text colour) lies over {z['overlap']:.1f} px of the leaving icon, now at {z['glyph']['op']*100:.0f} %, and changes its pixels by {r['crMedian']:.2f}:1 in the middle and {r['crMax']:.2f}:1 at most",
            "the same frame with the tint taken out: the two icons still cross"]
    cw = max(a.width, b.width, 420) + 16; W = 2 * cw + 8
    T = wrap(f"A row of nine buttons loses its last four. As the five that stay slide to the middle, the fifth, under the pointer, passes over the sixth as it fades out: its icon and its hover tint both cross the leaving icon. One frame, enlarged. On a touch screen it does not happen. {EN}; build {sha}.", W - 16, f15)
    LL = [wrap(x, cw - 16, f13) for x in labs]; th = 20 * len(T) + 14; lh = 16 * max(map(len, LL)) + 6
    c = Image.new("RGB", (W, th + lh + max(a.height, b.height) + 12), "white"); d = ImageDraw.Draw(c)
    for j, l in enumerate(T): d.text((8, 8 + 20 * j), l, fill="black", font=f15)
    for i, (im, ll) in enumerate(zip((a, b), LL)):
        for j, l in enumerate(ll): d.text((8 + i * cw, th + 16 * j), l, fill=(40, 40, 40), font=f13)
        c.paste(im, (8 + i * cw, th + lh))
    dest = f"{out}/strip-row184-12.{E}.png"; c.save(dest, optimize=True); print("wrote", dest, c.size)
