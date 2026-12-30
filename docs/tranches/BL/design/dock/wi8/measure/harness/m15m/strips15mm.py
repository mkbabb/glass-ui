# strips15mm.py <owner-dir> <today-dir> <logs-dir> <out-dir>: MEASURE-15 part M, the owner's strips of the one build (RU-462 as
# amended R14-7; RU-436, RU-439, RU-440; the build is A, so question 29's strips are this build's own, with no B).
# m14m/strips14mm.py's checks and grid, and m15/labels15.py's check() on every label against its own cell's fields: a frame whose
# ground, shape, side, scheme or posture is not its label's is refused, and so is a Chromium frame without an ANGLE Metal
# renderer or a blur figure under the bound. The ground and the shape are written from the cell (words()). Titles and labels are
# in a visitor's words. Writes <out>/strip-<q>-15.<engine>.png and prints what it refused.
import sys, os, json, re
from PIL import Image, ImageDraw, ImageFont
own, today, logs, out = sys.argv[1:5]
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'm15'))
import labels15
FONT = "/System/Library/Fonts/Helvetica.ttc"
f13 = ImageFont.truetype(FONT, 13); f15 = ImageFont.truetype(FONT, 15)
BLUR_MAX = 0.05
refused, wrote = [], []
ENAME = {"chromium": "Chromium, ANGLE Metal, with blur", "webkit": "headless WebKit without blur"}
def side(m):
    f = m.get("file") or ""
    for p in (f, os.path.join(own, os.path.basename(f))):
        s = p + ".blur.json"
        if p and os.path.exists(s):
            d = json.load(open(s)); m = dict(m); m.setdefault("renderer", d.get("renderer")); m.setdefault("blur", d.get("figure")); m.setdefault("blurOk", d.get("ok"))
            if d.get("drawn"): m.setdefault("drawn", d["drawn"])
            return m
    return m
def ok(m, scheme=None):
    m = side(m)
    words = re.findall(r"\b(light|dark)\b", m.get("label", "") or m.get("text", ""))
    if scheme is None and words and m.get("scheme") not in (None, words[-1]):
        refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: label says {words[-1]}, the page was {m.get("scheme")}'); return False
    want = m.get("wanted")
    if want and m.get("posture") and m["posture"] != want and not (want == "open" and m["posture"] == "rest"):
        refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: label says {want}, the dock was {m["posture"]}'); return False
    if m.get("refused"): refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: refused by its tool ({m.get("why")})'); return False
    if ".chromium." in os.path.basename(m.get("file", "")):
        if "Metal" not in (m.get("renderer") or ""): refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: its run did not record an ANGLE Metal renderer ({m.get("renderer")})'); return False
        b = m.get("blur")
        if not (m.get("blurOk") or (b is not None and b < BLUR_MAX)): refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: its blur figure {b} shows no blur'); return False
    bad = labels15.check({k: v for k, v in m.items() if k != 'text'})
    if bad: refused.append(f'{m.get("set")} {os.path.basename(m.get("file", ""))}: ' + '; '.join(bad)); return False
    return True
def shp(m):
    d = side(m).get('drawn')
    return {'round': 'a round button', 'capsule': 'a dock with round ends', None: ''}.get(labels15.shape(d) if d else None, f"a dock with a {labels15.shape(d)}" if d else '')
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
        if p == "": ims.append((lab, None)); continue
        if not p or not os.path.exists(p): refused.append(f"missing {p}"); continue
        im = Image.open(p).convert("RGB"); im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
        ims.append((lab, im))
    real = [i for _, i in ims if i is not None]
    if not real: print("nothing for", dest); return None
    ims = [(lab, i if i is not None else Image.new("RGB", (real[0].width, real[0].height), (238, 238, 238))) for lab, i in ims]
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
    return dest
def beside(a, b, dest, gap=24):
    if not a or not b or not os.path.exists(a) or not os.path.exists(b): refused.append(f"beside: missing {a} or {b}"); return
    A, B = Image.open(a).convert("RGB"), Image.open(b).convert("RGB")
    c = Image.new("RGB", (A.width + gap + B.width, max(A.height, B.height)), "white"); c.paste(A, (0, 0)); c.paste(B, (A.width + gap, 0))
    c.save(dest, optimize=True); wrote.append(dest); print("wrote", dest, c.size)
PAGE = {"nav": "The page dock", "action-row": "The action row", "canvas-tools": "The canvas tools", "dials": "The dials"}
def seen(m):
    g = labels15.GROUND[(m["ground"], m["scheme"])]; lab = plain(m["label"])
    lab = re.sub(r"^(nav|action-row|canvas-tools|dials)( on [a-z ]+page)?: the pointer on ([^,]+), (.+?) current\.", lambda x: f"{PAGE[x[1]]} on {g}: the pointer on {x[3]}, to the {m['side']} of {x[4]}, the current one.", lab)
    # the owner shooter reads the edge in a fixed column, which on the dials falls beside the line; the judged reading is
    # edge15n's strongest column (RU-437), so the dials' caption takes that
    if m["page"] == "dials":
        e = next(c for c in load(f"{logs}/m15m/edge15n.chromium.json")["cells"] if c["page"] == "dials" and c["scheme"] == m["scheme"] and c["dpr"] == 2)["sides"]["right"]
        lab = re.sub(r"[\d.]+:1 against the dock, [\d.]+:1 against the hovered button", f"{e['dock']:.2f}:1 against the dock" + ("" if m["scheme"] == "light" and m["pct"] == 5 else f", {e['hover']:.2f}:1 against the hovered button"), lab)
    return re.sub(r"(\d+\.\d\d)\d+", r"\1", lab)
def plain(lab):
    lab = re.sub(r"\d+\.\d{3,}(?=:1)", lambda m: f"{float(m.group(0)):.2f}", lab)
    return re.sub(r"\ba (8|11|18)\b", r"an \1", lab)
def load(p):
    return json.load(open(p)) if os.path.exists(p) else []
fix = lambda d, m: os.path.join(d, os.path.basename(m["file"]))
os.makedirs(out, exist_ok=True)
BUILD = "this build"

# ---- q29: this build's bare row and atlas's header; the bare row's first four painted frames of the open and the fold ----
m15 = load(f"{own}/owner13.m13.chromium.json"); a15 = load(f"{own}/owner13.build.chromium.json")
def q29(row): return [m for m in a15 if m.get("set") == "q29" and m.get("row") == row and "lift=none" not in (m.get("url") or "")]
MOM = ["folded", "open", "1 s after the pointer leaves", "folded again by a press outside"]
items = []
for scheme in ("light", "dark"):
    cols = [(who, [m for m in q29(row) if m["scheme"] == scheme]) for who, row in (("A row whose dock stays in it", "w-atlas"), ("The figure header, whose page lifts the dock", "w-films"))]
    for i in range(4):
        for who, rec in cols:
            m = rec[i] if i < len(rec) else None
            lab = f"{who}: {MOM[i]}; {scheme}"
            if m and ok({**m, "label": lab}, scheme): items.append((lab, fix(own, m)))
            else: items.append((f"{lab}: not drawn", ""))
grid(items, 2, "A dock that sits in a row with other things (question 29), on this build, as today. Left: the dock stays in its row, takes its open width there and pushes what sits beside it. Right: atlas's figure header as production builds it, whose page lifts the open dock out of the row, so the title and the legend stay still. Each folded, open, 1 s after the pointer leaves, and folded again by a press outside; light, then dark. Chromium, ANGLE Metal, with blur.",
     f"{out}/strip-q29-15.chromium.png", 0.5)
qf = load(f"{own}/q29first.chromium.json")
items = []
ORD = {1: "first", 2: "second", 3: "third", 4: "fourth"}
for scheme in ("light", "dark"):
    for phase in ("open", "fold"):
        for f in [x for x in (qf.get("frames") if isinstance(qf, dict) else []) if x["scheme"] == scheme and x["phase"] == phase]:
            lab = f"{phase}, {ORD[f['k']]} frame; {scheme}"
            m = {"set": "q29first", "file": f["file"], "renderer": f.get("renderer"), "blur": f.get("blur"), "blurOk": f.get("blurOk"), "scheme": scheme, "label": lab}
            if not f.get("reached"): refused.append(f"q29first {scheme} {phase} {f['k']}: the frame was not reached"); continue
            if ok(m, scheme): items.append((lab, fix(own, m)))
grid(items, 4, "The dock that stays in its row, on this build, in the first four frames it paints as it opens by a hover and as it folds by a press outside; light, then dark. Chromium, ANGLE Metal, with blur.",
     f"{out}/strip-q29-first-15.chromium.png", 0.5)

# ---- q23 beside q21, q24 beside q23zpair -----------------------------------------------------------------------------
q = [m for m in m15 if m.get("set") == "q23" and m.get("file")]
order = [("light", 6.5), ("light", 5), ("dark", 5)]
pages = [("nav", "field"), ("action-row", "field"), ("canvas-tools", "field"), ("dials", "field"), ("nav", "grid")]
items = []
for pg in pages:
    for sc, pc in order:
        m = next((m for m in q if m["page"] == pg[0] and m["ground"] == pg[1] and m["scheme"] == sc and m["pct"] == pc), None)
        if m and ok({**m, "label": seen(m)}): items.append((seen(m), fix(own, m)))
        elif m: items.append((f"{PAGE[pg[0]]} on the warm figure page, {sc}, hover at {pc} %: not shown, because the card behind this dock is too plain to prove its blur; the current one's edge there reads 6.26:1 against the dock and 5.44:1 against the hovered button", ""))
s23 = grid(items, 3, "A hovered button beside the current page (question 23), on this build: the current page carries a 1 px edge a hover does not. Left, light with the hover at 6.5 % (the default); middle, light at 5 %; right, dark at 5 % (the default). Rows: the page dock, the action row (its Format switched on), canvas tools and the dials on the warm figure page, and the page dock on the grid page, white in light and dark in dark. Chromium, ANGLE Metal, with blur.",
     f"{out}/strip-q23-15.chromium.png", 0.5)
td = [m for m in load(f"{today}/owner12.today.chromium.json") if m.get("set") == "q21"]
items = [(m["label"], os.path.join(today, os.path.basename(m["file"]))) for m in td]
q = [m for m in m15 if m.get("set") == "q21" and m.get("file")]
for st, word in (("build", "this build's selected fill in dark"), (10, "the last build's fill, a step stronger")):
    for m in q:
        if m["step"] == st and ok(m):
            pg = "the dials" if m["page"] == "dials" else "the page dock"
            gr = "the dark grid page" if m["ground"] == "grid" else "the warm figure page"
            lab = f"{pg} on {gr}: {word}; dark"
            if ok({**m, "label": lab}): items.append((lab, fix(own, m)))
s21 = grid(items, 3, "The selected tab in dark (question 21, a notice). Top: today's dock (11.0.2), as shot for the last build. Then this build's selected fill in dark, which takes a hovered button's fill so its words read at least 4.5 to 1, beside the last build's stronger fill. The two look the same; the current page shows by its thin edge (question 23). Chromium, ANGLE Metal, with blur.",
     f"{out}/strip-q21-15.chromium.png", 0.5)
beside(s23, s21, f"{out}/strip-q23-beside-q21-15.chromium.png")
q = [m for m in m15 if m.get("set") == "q23zpair" and m.get("file")]
sz = grid([(plain(m["label"]), fix(own, m)) for m in q if ok(m)], 3, "The current tool beside a hovered one (questions 23 and 24), on this build: Grid is the current tool, with its edge, and the pointer rests on Layers; light at 6.5 % and 5 %, then dark at 5 %. Chromium, ANGLE Metal, with blur.",
     f"{out}/strip-q23zpair-15.chromium.png", 1.0)
q = [m for m in m15 if m.get("set") == "q24" and m.get("file")]
s24 = grid([(plain(m["label"]), fix(own, m)) for m in q if ok(m)], 4, "Icons at nine tenths in a rounded-square button (question 24), on this build: the grid and the pencil, each hovered and current, enlarged, light and dark; and the current Grid beside a hovered Layers with 11.4.0's 10 px card corner set on the page. The grid icon draws its own frame, so where it is current its frame sits inside the current page's edge; hovered, with no edge, it shows one frame. Chromium, ANGLE Metal, with blur.",
     f"{out}/strip-q24-15.chromium.png", 1.0)
beside(s24, sz, f"{out}/strip-q24-beside-q23zpair-15.chromium.png")

# ---- q10: the grid page in dark, and the third dark step beside the second on the warm page -----------------------------
def q10(tag, who, rung="today"):
    f = f"{logs}/m8-plate-m15m-{tag}.chromium.json"; its = {}
    if not os.path.exists(f): refused.append(f"q10 {tag}: no record"); return its
    for c in json.load(open(f)).get("cells", []):
        if str(c.get("rung")) != rung: continue
        for d in c.get("docks", []):
            fr = d.get("frame")
            if not fr: continue
            p = os.path.join(f"{logs}/m15m/q10-shots", fr["file"])
            m = {"set": "q10", "file": p, "scheme": fr.get("schemeAtShot"), "posture": fr.get("postureAtShot"), "wanted": d.get("postureAsked"), "ground": c["ground"]}
            lab = f"{who}: {shp(m)} on {labels15.GROUND[(c['ground'], 'dark')]}, {fr.get('postureAtShot')}; dark"
            if ok({**m, "label": lab}): its[(c["page"], fr["postureAtShot"])] = (lab, p)
    return its
_t, _b = q10("today-grid", "today's dock (11.0.2)"), q10("build-grid", "this build")
grid([x for k in _t if k in _b for x in (_t[k], _b[k])], 2, "The dock on the grid page in dark (question 10): today's dock (11.0.2) on the left and this build on the right. On this build about a tenth of the grid and its words show through the glass, so it reads as smoked glass. Chromium, ANGLE Metal, with blur.",
     f"{out}/strip-q10-grid-15.chromium.png", 0.5)
_t, _b, _s = q10("today-field", "today's dock (11.0.2)"), q10("build-field", "the third step, this build"), q10("build-field", "the second step", "0.85")
grid([x for k in _b if k in _s and k in _t for x in (_b[k], _s[k], _t[k])], 3, "How firm the dock is in dark (question 10), on the plain warm page. Left, the third of five steps, as this build has it; middle, the second step; right, today's dock (11.0.2). The third stands further off the page and reads closer to a brown card; the second reads more like glass there and is fainter. Chromium, ANGLE Metal, with blur.",
     f"{out}/strip-q10-warm-15.chromium.png", 0.5)

# ---- per engine: q19, q20, q31, q33, row184 --------------------------------------------------------------------------
fade = {}
try:
    for l in open(f"{logs}/m15m/seatset14.txt"):
        mm = re.search(r"p10-seatset184-fine (chromium|webkit) .*?last under 0\.1 ([\d.]+) ms", l)
        if mm: fade.setdefault(mm.group(1), float(mm.group(2)))
except FileNotFoundError: pass
for E in ("chromium", "webkit"):
    EN = ENAME[E]
    o12 = load(f"{own}/owner12.build.{E}.json")
    items = [(m["label"], fix(own, m)) for m in o12 if m.get("set") == "q19" and ok(m)]
    grid(items, 3, f"A dialog opened from the dock (question 19), on this build: a press on the dimmed page closes the dialog, and the dock stays open for the wait its opening set (2.4 s after the pointer leaves a dock a hover opened, 6 s for one a press opened), then folds. {EN}.",
         f"{out}/strip-q19-15.{E}.png", 0.5)
    q20 = [{**side(m), "label": m["label"].replace("one round button", "one button").replace("a figure's controls dock", "A figure's controls dock")} for m in o12 if m.get("set") == "q20"]
    q20 = [{**m, "label": re.sub(r"; (light|dark)$", lambda x: f" ({shp(m)}); {x[1]}", m["label"])} for m in q20]
    items = [(m["label"], fix(own, m)) for m in q20 if ok(m)]
    grid(items, 3, f"The controls dock on a desktop (question 20), on this build: with four controls it rests folded at 1440 and at 390 and opens under the pointer; it folds again 2.4 s after the pointer leaves (3 s after a press opened it). {EN}.",
         f"{out}/strip-q20-15.{E}.png", 0.5)
    recs = load(f"{own}/q31.{E}.json")
    for w in ("360", "390", "430", "440"):
        rr = []
        for r in recs:
            if r["set"] != "q31" or str(r["w"]) != w: continue
            lab = r["text"].replace(", the default 10 px corner", " in a dock at the default corner") + f"; {shp(r)}"
            lab = re.sub(r"; (light|dark); (.*)$", r"; \2; \1", lab)
            if ok({**r, "label": lab}): rr.append((lab, fix(own, r)))
        KEY = {"a": 0, "b": 1, "c": 2, "d": 3}
        items = [x for x in rr if x[0][1] != "d"] ; dd = [x for x in rr if x[0][1] == "d"]
        items += dd + ([("", "")] * (-len(dd) % 3) if dd else [])
        grid(items, 3, f"The dock on a phone (question 31) at {w} px, on this build. Top to bottom: (a) 44 px pages, (b) 48 px pages, (c) 11.2.2 as published, each in light and then dark, and last (d), 44 px pages in a dock at the default 10 px corner, light and dark. Across: page 1, page 3 and the last page current. The docks in (a), (b) and (c) keep round ends, which a site gets by setting the dock's corner token. Each label gives the whole pages that show and any page the edge cuts. {EN}.",
             f"{out}/strip-q31-{w}-15.{E}.png", 0.5)
    w14 = load(f"{own}/w-{E}/owner12w.{E}.json")
    items = [(r["label"].replace("The light toggle is today's; the release carries the coloured face.", "The day-and-night button carries its new coloured face."), fix(f"{own}/w-{E}", r)) for r in w14 if r["set"] == "q31cap4" and ok({**r, "file": fix(f"{own}/w-{E}", r)})]
    grid(items, 2, f"The dock on a phone with four buttons in its capsule, on this build: at 320 px the row has no room for a whole page beside them, and at 360 room for one; the row scrolls inside the glass. {EN}.",
         f"{out}/strip-cap4-15.{E}.png", 1.0)
    W33 = {"home": "Home", "dock-separator": "the divider", "face": "the current page", "song": "the song", "theme": "day and night"}
    def p33(lab):
        a, sep, b = lab.partition("it shows: ")
        return lab if not sep else a + sep + ", ".join(W33.get(t.strip(), t.strip()) for t in b.rstrip(".").split(",")) + "."
    items = [(p33(r["label"]), fix(f"{own}/w-{E}", r)) for r in w14 if r["set"] == "q33" and ok({**r, "file": fix(f"{own}/w-{E}", r)})]
    grid(items, 2, f"The folded dock with Home kept in it (question 33), on this build: (A) as built, and (B) where the site gives the dock a folded face of its own, that face alone until the dock opens; folded on the left, open on the right, at 390 px. {EN}.",
         f"{out}/strip-q33-15.{E}.png", 1.0)
    rf = f"{logs}/m15m/row184m.{E}.json"
    if os.path.exists(rf):
        ts = json.load(open(rf))["takes"]; fe = fade.get(E)
        items = []
        for t in ts:
            z = t["frozen"]; p = os.path.join(logs, "m15m", "row184m", os.path.basename(t["dock"]))
            when = f"{z['t']:.0f} ms after the press"
            what = ("the four leaving buttons fading" if fe is None or z["t"] < fe else f"their fade has ended (about {fe:.0f} ms) and the glass closes over the stretch they left")
            if z.get("found"): what += f"; a moving fill over a leaving icon by {z['overlap']:.1f} px"
            m = {"set": "row184", "file": p}
            if ok(m): items.append((f"{when}: {what}", p))
        grid(items, 2, f"A row of nine buttons loses its last four, on this build, frozen at eight moments after the press: the four leaving buttons fade first, and once their fade ends the glass and the five that stay close over the stretch they left, so no icon passes over a fading one. {EN}.",
             f"{out}/strip-row184-15.{E}.png", 1.0)
    else: refused.append(f"row184 {E}: no frames")
print("refused:", refused or "none")
print("wrote", len(wrote), "strips")
