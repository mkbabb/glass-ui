# strips14m.py: MEASURE-14 (part H.1 builds it for M; RU-381 as amended M13-10). m13m/strips13m.py with the renderer's
# check: a Chromium frame (its file named `.chromium.`) is refused unless its record names an ANGLE Metal renderer and its
# in-frame blur figure is under m14/blur14.mjs's BLUR_MAX (the blur drawn); every caption names its renderer ("Chromium,
# ANGLE Metal, with blur"; "headless WebKit without blur"). Its header follows.
# strips13m.py <owner-dir> <today-dir> <logs-dir> <out-dir> <sha>: MEASURE-13 part M, the owner's strips of the one build
# (RULINGS-12's item M: q19 and q20 with their fold times, q21, q23 in both themes, q23zpair, q24, q29, q31 in both
# engines, q33, row184), composed from the frames m13m/owner13m.mjs, m12/owner12.mjs, m11/q31strip11.mjs, m13/owner13w.mjs
# and m12/row128.mjs shot on it (no browser). Each label is its frame's own, written from the frame's pixels, boxes and
# styles; a frame whose page scheme or dock posture is not its label's is refused and printed, never drawn
# (m12/strips12.py's rule). Titles are in a visitor's words. The Chromium strips are the owner's; the WebKit frames are
# labelled "headless WebKit without blur", never Safari. <today-dir> holds v11.0.2's q21 frames (the twelfth's, from the
# same v11.0.2 page). Writes <out>/strip-<q>-13.<engine>.png.
import sys, os, json, re
from PIL import Image, ImageDraw, ImageFont
own, today, logs, out, sha = sys.argv[1:6]
FONT = "/System/Library/Fonts/Helvetica.ttc"
f13 = ImageFont.truetype(FONT, 13); f15 = ImageFont.truetype(FONT, 15)
refused, wrote = [], []
ENAME = {"chromium": "Chromium, ANGLE Metal, with blur", "webkit": "headless WebKit without blur"}
def ok(m):
    words = re.findall(r"\b(light|dark)\b", m.get("label", "") or m.get("text", ""))
    if words and m.get("scheme") not in (None, words[-1]):
        refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: label says {words[-1]}, the page was {m.get("scheme")}'); return False
    want = m.get("wanted")
    if want and m.get("posture") and m["posture"] != want and not (want == "open" and m["posture"] == "rest"):
        refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: label says {want}, the dock was {m["posture"]}'); return False
    if m.get("refused"): refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: refused by its tool ({m.get("why")})'); return False
    if ".chromium." in os.path.basename(m.get("file", "")):
        if "Metal" not in (m.get("renderer") or ""): refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: its run did not record an ANGLE Metal renderer ({m.get("renderer")})'); return False
        if not m.get("blurOk"): refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: its blur figure {m.get("blur")} shows no blur (RU-381)'); return False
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
    c.save(dest, optimize=True); wrote.append(dest); print("wrote", dest, c.size)
def plain(lab):
    lab = re.sub(r"moves (0\.\d+) px \((?:all in one frame|over \d+ frames[^)]*)\)", lambda m: f"moves under half a pixel ({m.group(1)} px at most) in every frame", lab)
    lab = re.sub(r"\d+\.\d{3,}(?=:1)", lambda m: f"{float(m.group(0)):.2f}", lab)
    return re.sub(r"\ba (8|11|18)\b", r"an \1", lab)
def load(p):
    return json.load(open(p)) if os.path.exists(p) else []
fix = lambda d, m: os.path.join(d, os.path.basename(m["file"]))
os.makedirs(out, exist_ok=True)
BUILD = f"this build ({sha})"

# ---- q29, q23, q23zpair, q24, q21 (Chromium) ----------------------------------------------------------------------------
m13 = load(f"{own}/owner13.m13.chromium.json"); a13 = load(f"{own}/owner13.build.chromium.json")
def q29(recs, row, url=None):
    return [m for m in recs if m.get("set") == "q29" and m.get("row") == row and (url is None or m.get("url") == url)]
A, B, LIFT = q29(a13, "w-atlas"), q29(m13, "w-atlas"), [m for m in q29(m13, "w-films") if "lift=none" not in (m.get("url") or "")]
fr = {(m["label"], m["scheme"], m["phase"], m["row"]): m for m in a13 + m13 if m.get("set") == "q29frames"}
def mv(lab, scheme, phase, row):
    m = fr.get((lab, scheme, phase, row))
    if not m or not m.get("frames"): return "0 px in every frame"
    if m["span"] < 0.5: return f"under half a pixel in every frame ({m['largest']} px at most)"
    return f"{m['span']} px, all in one frame" if m["frames"] == 1 else f"{m['span']} px over {m['frames']} frames"
items = []
for scheme in ("light", "dark"):
    a = [m for m in A if m["scheme"] == scheme]; b = [m for m in B if m["scheme"] == scheme]; l = [m for m in LIFT if m["scheme"] == scheme]
    for i in range(max(len(a), len(b), len(l))):
        for col in (a, b, l):
            if i < len(col) and ok(col[i]): items.append((plain(col[i]["label"]), fix(own, col[i])))
items = [x for x in items if x[1]]
grid(items, 3, f"A dock that sits in a row with other things (question 29). Left, A: the dock as it was, left in the row; it pushes the legend as it opens (light: {mv('build', 'light', 'open', 'w-atlas')}) and as it folds. Middle, B, {BUILD}: the dock opens over its row and the legend does not move (light: {mv('m13', 'light', 'open', 'w-atlas')}; dark: {mv('m13', 'dark', 'open', 'w-atlas')}). Right: atlas's figure header as production builds it, its dock lifting out of the row; this build leaves it as it was. Each folded, open, 1 s after the pointer leaves, and folded by a press outside, light then dark. Chromium.",
     f"{out}/strip-q29-13.chromium.png", 0.5)
q = [m for m in m13 if m.get("set") == "q23" and m.get("file")]
order = [("light", 6.5), ("light", 5), ("dark", 5)]
pages = [("nav", "field"), ("action-row", "field"), ("canvas-tools", "field"), ("dials", "field"), ("nav", "grid")]
items = []
for pg in pages:
    for sc, pc in order:
        m = next((m for m in q if m["page"] == pg[0] and m["ground"] == pg[1] and m["scheme"] == sc and m["pct"] == pc), None)
        if m and ok(m): items.append((plain(m["label"]), fix(own, m)))
grid(items, 3, f"A hovered button beside the current page (question 23), on {BUILD}: the current page carries a 1 px edge a hover does not. Left, light with the hover at 6.5 % (the default); middle, light at 5 %; right, dark at 5 % (the default). Rows: the page dock, the action row, canvas tools and the dials on the warm figure page, and the page dock on the white grid page. A toggle that is merely switched on, like the action row's Format, gets no edge. Chromium.",
     f"{out}/strip-q23-13.chromium.png", 0.5)
q = [m for m in m13 if m.get("set") == "q23zpair" and m.get("file")]
grid([(plain(m["label"]), fix(own, m)) for m in q if ok(m)], 3, f"The current tool beside a hovered one (questions 23 and 24), on {BUILD}: Grid is the current tool, with its edge, and the pointer rests on Layers; light at 6.5 % and 5 %, then dark at 5 %. Chromium.",
     f"{out}/strip-q23zpair-13.chromium.png", 1.0)
q = [m for m in m13 if m.get("set") == "q24" and m.get("file")]
grid([(plain(m["label"]), fix(own, m)) for m in q if ok(m)], 4, f"Icons at nine tenths in a rounded-square button (question 24), on {BUILD}: the grid and the pencil, each hovered and current, enlarged, light and dark; and the current Grid beside a hovered Layers with 11.4.0's 10 px card corner set on the page. A button follows the dock's corner less its padding, never under the 6 px corner every other button gets. Chromium.",
     f"{out}/strip-q24-13.chromium.png", 1.0)
td = [m for m in load(f"{today}/owner12.today.chromium.json") if m.get("set") == "q21"]
items = [(m["label"], os.path.join(today, os.path.basename(m["file"]))) for m in td if ok(m)]
q = [m for m in m13 if m.get("set") == "q21" and m.get("file")]
items += [(plain(m["label"]), fix(own, m)) for st in (10, 8, 7) for m in q if m["step"] == st and ok(m)]
grid(items, 3, f"The selected tab in dark (question 21): top, today's dock (11.0.2); then {BUILD} with the current highlight at 10 % (as built), at 8 % (question 21's default) and at 7 %. Each current word is read by two readers on the same frame; 4.5:1 is the floor for words. Chromium.",
     f"{out}/strip-q21-13.chromium.png", 0.5)

# ---- per engine: q19, q20, q31, q33, row184 ----------------------------------------------------------------------------
for E in ("chromium", "webkit"):
    EN = ENAME[E]
    o12 = load(f"{own}/owner12.build.{E}.json")
    def relab(m):
        lab = m["label"]
        if m.get("set") == "q19" and m.get("foldMs") is not None:
            lab = re.sub(r"the dock has folded by itself and landed, [\d.]+ s after that press \([^)]*\)", f"the dock has folded by itself {m['foldMs'] / 1000:.1f} s after that press; a hover opened it, and a dock a hover opened waits 2.4 s", lab)
        if m.get("set") == "q20":
            lab = lab.replace("folded to one round button", "folded to one button")
            if m.get("foldMs") is not None: lab = re.sub(r"it folds again after [\d.]+ s", f"it folds again {m['foldMs'] / 1000:.1f} s after the pointer leaves (the pointer opened it: a 2.4 s wait)", lab)
        return lab
    items = [(relab(m), fix(own, m)) for m in o12 if m.get("set") == "q19" and ok(m)]
    grid(items, 3, f"A dialog opened from the dock (question 19), on {BUILD}: a press on the dimmed page closes the dialog, and the dock stays open for the wait its opening set (2.4 s after the pointer leaves a dock a hover opened, 6 s for one a press opened), then folds. A press outside a menu closes the menu and the dock together. Each fold time is read in its frame's own run. {EN}.",
         f"{out}/strip-q19-13.{E}.png", 0.5)
    items = [(relab(m), fix(own, m)) for m in o12 if m.get("set") == "q20" and ok(m)]
    grid(items, 3, f"The controls dock on a desktop (question 20), on {BUILD}: with four controls it rests folded at 1440 and at 390 and opens under the pointer; it folds again 2.4 s after the pointer leaves, as any dock a hover opened does (3 s after a press opened it). With one control it is that control. {EN}.",
         f"{out}/strip-q20-13.{E}.png", 0.5)
    recs = load(f"{own}/q31.{E}.json")
    for w in ("360", "390", "430", "440"):
        items = [(r["text"], r["file"] if os.path.isabs(r["file"]) else fix(own, r)) for r in recs if r["set"] == "q31" and str(r["w"]) == w and ok(r)]
        grid(items, 3, f"The dock on a phone (question 31) at {w} px, on {BUILD}. Left to right: (a) 44 px pages, (b) 48 px pages, (c) 11.2.2 as published; page 1, page 3 and the last page current, light then dark. Each label gives the whole pages that show and any page the edge cuts. Each piece of glass draws its own shadow, so no pale band shows beside the glass. The day-and-night button carries its new coloured face. {EN}.",
             f"{out}/strip-q31-{w}-13.{E}.png", 0.5)
    w13 = load(f"{own}/w-{E}/owner12w.{E}.json")
    items = [(r["label"].replace("The light toggle is today's; the release carries the coloured face.", "The day-and-night button carries its new coloured face."), fix(f"{own}/w-{E}", r)) for r in w13 if r["set"] == "q31cap4"]
    grid(items, 2, f"The dock on a phone with four buttons in its capsule (question 31), on {BUILD}: at 320 px the row has no room for a whole page beside them, and at 360 room for one; the row scrolls inside the glass. {EN}.",
         f"{out}/strip-q31-cap4-13.{E}.png", 1.0)
    W33 = {"home": "Home", "dock-separator": "the divider", "face": "the current page", "song": "the song", "theme": "day and night"}
    def p33(lab):
        a, sep, b = lab.partition("it shows: ")
        return lab if not sep else a + sep + ", ".join(W33.get(t.strip(), t.strip()) for t in b.rstrip(".").split(",")) + "."
    items = [(p33(r["label"]), fix(f"{own}/w-{E}", r)) for r in w13 if r["set"] == "q33"]
    grid(items, 2, f"The folded dock with Home kept in it (question 33), on {BUILD}: (A) as built, and (B) where the site gives the dock a folded face of its own, that face alone until the dock opens; folded on the left, open on the right, at 390 px. Open, the current page is marked. Each label names what the frame shows: the pages wholly inside the row, and Home, the divider and the capsule's buttons inside the glass. {EN}.",
         f"{out}/strip-q33-13.{E}.png", 1.0)
    # row184: the 184 px route on this build, frozen at fixed times after the press (m13m/row184m.mjs), the dock whole
    rf = f"{logs}/m13m/row184m.{E}.json"
    if os.path.exists(rf):
        ts = json.load(open(rf))["takes"]
        items = []
        for t in ts:
            z = t["frozen"]; p = os.path.join(logs, "m13m", "row184m", os.path.basename(t["dock"]))
            what = (f"a moving seat's fill over a leaving icon by {z['overlap']:.1f} px" if z.get("found") else "no moving seat's fill over a leaving icon")
            items.append((f"{z['t']:.0f} ms after the press: {what}", p))
        grid(items, 2, f"A row of nine buttons loses its last four, on {BUILD}, frozen at six moments after the press: the four leaving buttons fade first, and the five that stay slide to the middle only once those icons have faded, so no icon passes over a fading one. {EN}.",
             f"{out}/strip-row184-13.{E}.png", 1.0)
    else: refused.append(f"row184 {E}: no frames")
print("refused:", refused or "none")
print("wrote", len(wrote), "strips")
