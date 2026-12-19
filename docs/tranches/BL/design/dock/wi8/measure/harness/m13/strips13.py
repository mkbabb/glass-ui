# strips13.py <owner13-dir> <owner12m-dir> <out-dir>: MEASURE-13 part H.4, the strips that go to the owner before S
# (ORCH-LINES-12 item 6; RU-356 R3, RU-359 R6 and R4, RU-330, RU-368), composed from m13/owner13.mjs's frames (no
# browser). Each label is the frame's own (owner13 writes it from the frame's pixels, boxes and styles); a frame
# whose page scheme or dock posture is not its label's is refused and printed, never drawn (m12/strips12.py's rule).
#   strip-q29-13h     A as today, B from the prototype, atlas's lift: each folded, open, 1 s after the pointer
#                     leaves and folded by a press outside, light then dark.
#   strip-q23-13h     a hover beside the current page with the current edge: light at 6.5 % and 5 %, dark at 5 %,
#                     on nav, the action row, canvas tools and dials (the warm field) and nav on the white grid page.
#   strip-q23zpair-13h Layers hovered beside the current Grid, light at 6.5 % and 5 %, dark at 5 %.
#   strip-q24-13h     the grid and the pencil, hovered and current, enlarged, light and dark; and the current Grid
#                     beside a hovered Layers with 11.4.0's card corner.
#   strip-q21-13h     dark: today's dock (11.0.2, the twelfth's frames and labels), then the prototype at the build's
#                     10 % and at question 21's 8 %, each current word read by both readers on the same frame.
import sys, os, json, re
from PIL import Image, ImageDraw, ImageFont
own13, own12, out = sys.argv[1:4]
FONT = "/System/Library/Fonts/Helvetica.ttc"
f13 = ImageFont.truetype(FONT, 13); f15 = ImageFont.truetype(FONT, 15)
refused = []
def ok(m):
    words = re.findall(r"\b(light|dark)\b", m.get("label", ""))
    if words and m.get("scheme") not in (None, words[-1]):
        refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: label says {words[-1]}, the page was {m.get("scheme")}'); return False
    want = m.get("wanted")
    if want and m.get("posture") and m["posture"] != want and not (want == "open" and m["posture"] == "rest"):
        refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: label says {want}, the dock was {m["posture"]}'); return False
    return True
def wrap(text, width, font):
    words, lines, cur = text.split(" "), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if font.getlength(t) <= width: cur = t
        else:
            if cur: lines.append(cur)
            cur = w
    if cur: lines.append(cur)
    return lines
def grid(items, cols, title, dest, scale=0.5, minw=300):
    ims = []
    for lab, p in items:
        if not p or not os.path.exists(p): refused.append(f"missing {p}"); continue
        im = Image.open(p).convert("RGB"); im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
        ims.append((lab, im))
    if not ims: print("nothing for", dest); return
    cw = max(max(i.width for _, i in ims) + 16, minw)
    labs = [wrap(lab, cw - 12, f13) for lab, _ in ims]
    lh = 16 * max(len(l) for l in labs) + 6
    ch = max(i.height for _, i in ims) + lh + 14
    rows = -(-len(ims) // cols)
    tl = wrap(title, max(cols * cw, 700) - 12, f15); th = 20 * len(tl) + 14
    Wd = max(cols * cw + 8, 700); Ht = th + rows * ch + 8
    c = Image.new("RGB", (Wd, Ht), "white"); dr = ImageDraw.Draw(c)
    for j, l in enumerate(tl): dr.text((8, 8 + j * 20), l, fill="black", font=f15)
    for k, ((lab, im), ll) in enumerate(zip(ims, labs)):
        x = 8 + (k % cols) * cw; y = th + (k // cols) * ch
        for j, l in enumerate(ll): dr.text((x, y + j * 16), l, fill=(40, 40, 40), font=f13)
        c.paste(im, (x, y + lh))
    c.save(dest, optimize=True); print("wrote", dest, c.size)
def plain(lab):
    """A move under half a pixel is named as one; "a 8" reads "an 8"."""
    lab = re.sub(r"moves (0\.\d+) px \((?:all in one frame|over \d+ frames[^)]*)\)", lambda m: f"moves under half a pixel ({m.group(1)} px at most) in every frame", lab)
    return re.sub(r"\ba (8|11|18)\b", r"an \1", lab)
def load(d, name):
    p = os.path.join(d, name)
    return json.load(open(p)) if os.path.exists(p) else []
E = "Chromium"
build = load(own13, "owner13.build.chromium.json"); proto = load(own13, "owner13.proto.chromium.json")
fix = lambda m: os.path.join(own13, os.path.basename(m["file"]))
os.makedirs(out, exist_ok=True)
# q29: A | B | lift, per scheme and moment
def q29(recs, row, url=None):
    return [m for m in recs if m.get("set") == "q29" and m.get("row") == row and (url is None or m.get("url") == url)]
A, B, LIFT = q29(build, "w-atlas"), q29(proto, "w-atlas"), q29(build, "w-films")
items = []
for scheme in ("light", "dark"):
    a = [m for m in A if m["scheme"] == scheme]; b = [m for m in B if m["scheme"] == scheme]; l = [m for m in LIFT if m["scheme"] == scheme]
    for i in range(max(len(a), len(b), len(l))):
        for col in (a, b, l):
            if i < len(col) and ok(col[i]): items.append((plain(col[i]["label"]), fix(col[i])))
            else: items.append(("", None))
items = [(lab, p) for lab, p in items if p]
fr = {(m["label"], m["scheme"], m["phase"], m["row"]): m for m in build + proto if m.get("set") == "q29frames"}
def mv(recs, row, scheme, phase, lab):
    m = fr.get((lab, scheme, phase, row))
    if not m or not m["frames"]: return "0 px in every frame"
    if m["span"] < 0.5: return f"under half a pixel in every frame, {m['largest']} px at most"
    return f"{m['span']} px, all in one frame" if m["frames"] == 1 else f"{m['span']} px over {m['frames']} frames"
grid(items, 3,
     f"A dock that sits in a row with other things (question 29), from a prototype, before it is built. Left, A: the dock as today, left in the row; it pushes the legend as it opens (light: {mv(build, 'w-atlas', 'light', 'open', 'build')}) and as it folds. Middle, B, glass's proposal: the same row with the prototype, where the dock keeps its folded place in the row and opens over it from the edge it rests against, so nothing beside it moves (light: {mv(proto, 'w-atlas', 'light', 'open', 'proto')} on the open, {mv(proto, 'w-atlas', 'light', 'fold', 'proto')} on the fold) and the open dock covers the legend's last entries. Right, atlas's figure header as production builds it, its dock lifting out of the row. Each folded, open, 1 s after the pointer leaves, and folded again by a press outside; light, then dark. {E}; build 01bbb68e7, the middle column with the prototype.",
     f"{out}/strip-q29-13h.chromium.png", 0.5)
# q23: rows are the pages, columns light 6.5, light 5, dark 5
q = [m for m in proto if m.get("set") == "q23" and m.get("file")]
order = [("light", 6.5), ("light", 5), ("dark", 5)]
pages = [("nav", "field"), ("action-row", "field"), ("canvas-tools", "field"), ("dials", "field"), ("nav", "grid")]
items = []
for pg in pages:
    for sc, pc in order:
        m = next((m for m in q if m["page"] == pg[0] and m["ground"] == pg[1] and m["scheme"] == sc and m["pct"] == pc), None)
        if m and ok(m): items.append((plain(m["label"]), fix(m)))
grid(items, 3, f"A hovered button beside the current page (question 23), from a prototype with the current page's 1 px edge, before it is built. Left, light with the hover at 6.5 % (the default); middle, light at 5 %; right, dark at 5 % (the default). The edge is the dock's ink at 72 % in light and 76 % in dark, the lowest shares at which it reads 3:1 against the dock and against a hovered button on every ground read (H's reading). A toggle pressed with aria-pressed alone (the action row's Format) takes no edge. Each label gives the hover against the current page's highlight and against the dock, and the edge against the dock and against the hovered button (the 5th percentile around its sides). {E}; build 01bbb68e7 with the prototype.",
     f"{out}/strip-q23-13h.chromium.png", 0.5)
q = [m for m in proto if m.get("set") == "q23zpair" and m.get("file")]
grid([(plain(m["label"]), fix(m)) for m in q if ok(m)], 3, f"The current tool beside a hovered one (questions 23 and 24), from the prototype: Grid is the current tool, with its edge, and the pointer rests on Layers; left, light with the hover at 6.5 %, middle at 5 %, right, dark at 5 %. The buttons follow the dock's corner across its padding. {E}; build 01bbb68e7 with the prototype.",
     f"{out}/strip-q23zpair-13h.chromium.png", 1.0)
q = [m for m in proto if m.get("set") == "q24" and m.get("file")]
grid([(plain(m["label"]), fix(m)) for m in q if ok(m)], 4, f"Icons at nine tenths in a rounded-square button (question 24), from the prototype: the grid and the pencil, each hovered and current, enlarged, light then dark. On this build the dock rests at 16 px and a button at 16 less the dock's 8 px padding; the last two frames set 11.4.0's 10 px card corner on the page, where the button takes the 6 px control corner. The current one shows by its edge where the square icon covers its fill. {E}; build 01bbb68e7 with the prototype.",
     f"{out}/strip-q24-13h.chromium.png", 1.0)
# q21: today's three frames (the twelfth's), then the prototype at 10 % and at 8 %
today = [m for m in load(own12, "owner12.today.chromium.json") if m.get("set") == "q21"]
items = [(m["label"], os.path.join(own12, os.path.basename(m["file"]))) for m in today if ok(m)]
q = [m for m in proto if m.get("set") == "q21" and m.get("file")]
items += [(plain(m["label"]), fix(m)) for st in (10, 8) for m in q if m["step"] == st and ok(m)]
grid(items, 3, f"The selected tab in dark (question 21): top, today's dock (11.0.2); middle, the prototype with the current highlight at 10 %, as built; bottom, at 8 %, question 21's default. Each current word is read by both readers on the same frame: the labeller (the word's colour against its highlight) and the ink reader (the word's own pixels against the ring around them); 4.5:1 is WCAG AA's floor for words. The current one also carries its edge (question 23). {E}; build 01bbb68e7 with the prototype.",
     f"{out}/strip-q21-13h.chromium.png", 0.5)
print("refused:", refused or "none")
