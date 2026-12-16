# strips12m.py: m12/strips12.py's arguments. MEASURE-12 part M's strips: m12/strips12.py run as written, with the
# titles and labels corrected to what the twelfth build's frames show. The default shape is now rounded (S4) and the demo's
# w-pill cell sets no shape, so it rests on the rounded 16 px corner; owner12's q24 labels say "disc" whatever the
# corner is. Each replacement must match once, or the run stops.
import sys, os, re
here = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(here, "..", "m12", "strips12.py")).read()
FIX = [
    # labels: every frame's own label goes through relabel(), and a frame relabel() drops is not drawn
    ('by.setdefault((m["set"], lab_of), []).append((m["label"],',
     'if not relabel(m): continue\n            by.setdefault((m["set"], lab_of), []).append((relabel(m),'),
    # q10: the folding dock rests on the rounded corner on this build (S4), so it is not "a round dock"
    ('"pill": "a round dock"', '"pill": "a folding dock"'),
    ('a page dock open, then a round dock folded and open.', 'a page dock open, then a folding dock folded and open.'),
    # q14 and q29 (RU-265, verify-11's 12): question 29's pair, frame beside frame
    ('if engine == "chromium": grid(by.get(("q14", "build"), []) + by.get(("q14", "proto"), []), 3,',
     'if engine == "chromium": grid([x for pr in zip(by.get(("q14", "build"), []), by.get(("q29", "build"), [])) for x in pr], 2,'),
    ("A dock that sits in a row with other things (question 29, which question 14 is closed into): a dock left in a row with no lift (atlas's production lifts it), on this build, light then dark, folded, open, 1 s after the pointer leaves, and folded again by a press outside. The opening dock pushes the legend beside it and covers none of it. Read in every frame:",
     "A dock that sits in a row with other things (question 29), on this build. Left, a dock left in the row with no lift: it pushes the legend beside it. Right, atlas's figure header as production builds it, where the dock lifts out of the row and nothing beside it moves. Each folded, open, 1 s after the pointer leaves and folded again by a press outside, light then dark. On the left, read in every frame:"),
    ('strip-q14-12.{engine}.png', 'strip-q29-12.{engine}.png'),
    # q20: the folded controls dock is a rounded square on this build
    # q25 (closed by the owner's order of 15 December): only the build's own frames; the "full stadium" twins also rest at 16 px here
    ("A dock taller than one row (question 25): a dock with a tall row, then a crossfading dock showing a two-line panel. Left, as this build rests them, with a one-row dock's corner; right, the full stadium 11.1.0 drew, its corner half its height and its content padded in at each end, which makes it wider.",
     "A dock taller than one row (question 25, closed by your order of 15 December): a dock with a tall row, and a crossfading dock showing a two-line panel. Both rest on the same rounded corner as a one-row dock."),
    # q24
    ('A folded dock as a disc (question 24): the vertical dock folds to a 64 px disc and the horizontal one to 56, each around a 36 px icon, light then dark.',
     'A folded dock (question 24): the vertical dock folds to a 64 px square and the horizontal one to 56, each on the rounded corner every dock now takes by default, around a 36 px icon, light then dark. A dock set to the pill shape folds to a disc.'),
    ('    q31dir = sys.argv[6] if len(sys.argv) > 6 else None',
     """    if engine == "chromium": grid(by.get(("q23zpair", "build"), []), 2,
         f"The current tool beside a hovered one (question 24): Grid is the current tool and the pointer rests on Layers, in light; left with a hover at 6.5 %, this build's, right at 5 %. {E}; build {sha}.",
         f"{out}/strip-q23zpair-12.{engine}.png", 1.0)
    q31dir = sys.argv[6] if len(sys.argv) > 6 else None"""),
    ('a folded dock is a disc when its corner is half its side.',
     "a folded dock is a disc when its corner is half its side. The demo's pill dock sets no shape, so on this build it takes the default rounded corner."),
    # q31, cap4, q33: the pale band beside the glass, named where it shows (the root's cast is drawn around its full box)
    ('Each label gives the whole pages that show and any page the edge cuts. {E}; build {sha}.", f"{out}/strip-q31-{w}',
     "Each label gives the whole pages that show and any page the edge cuts. In light, (a) and (b) show a pale band between the glass and the dock's shadow at each end: a fault of this build. {E}; build {sha}.\", f\"{out}/strip-q31-{w}"),
    ('at 320 and 360 px the row has no room for a whole page beside them, and it scrolls as it does today, inside the glass.',
     'at 320 px the row has no room for a whole page beside them, at 360 px it has room for one, and it scrolls as it does today, inside the glass.'),
    ('items = [(r["label"], r["file"]) for r in recs if r["set"] == "q33"]\n        if items: grid(items, 2, f"The folded dock with Home kept in it (question 33): (A) as built, and',
     'items = [(plain33(r["label"]), r["file"]) for r in recs if r["set"] == "q33"]\n        if items: grid(items, 2, f"The folded dock with Home kept in it (question 33): (A) as built, and'),
    ('that face alone until the dock opens; folded on the left, open on the right, at 390 px.',
     "that face alone until the dock opens; folded on the left, open on the right, at 390 px. Open, a pale band shows between the glass and the dock's shadow at each end: a fault of this build."),
    ('items = [(r["label"], r["file"]) for r in recs if r["set"] == "q24t"]',
     'items = [(r["label"].replace("drawn from BM-1\'s specification (not yet built)", "drawn from its written design (not yet built)"), r["file"]) for r in recs if r["set"] == "q24t"]'),
    ('dest = f"{out}/strip-q12-names-10.png"', 'dest = f"{out}/strip-q12-names-12.png"'),
]
for a, b in FIX:
    n = src.count(a)
    if n != 1: sys.exit(f"strips12m: {n} matches for {a[:60]!r}")
    src = src.replace(a, b)
def relabel(m):
    """The frame's label as this build's frame shows it, or "" where the frame is not what its set asks for."""
    lab, st = m["label"], m.get("set")
    if st == "q24": lab = lab.replace(" px disc,", " px square on the rounded corner,")
    if st == "q5" and lab.startswith("a pill dock"): lab = lab.replace("a pill dock", "the demo's pill dock (no shape set, so rounded)", 1)
    if st == "q20": lab = lab.replace("folded to one round button", "folded to one button")
    if st == "q14": lab = lab.replace("atlas's figure header, this build:", "a dock left in a row with no lift:", 1)
    if st == "q25" and "drawn as a full stadium" in lab: return ""  # this build rests it on 16 px as well, so it is no stadium
    if st == "q23" and m.get("ground") == "grid":
        # RU-305: the grid behind splits the fill across the reader's colour bins (1.00:1 printed), so the two buttons
        # are read by the median colour of each button's own box in the frame, and the label says so
        hc, hg = gridread(m["file"])
        lab = re.sub(r"it stands [\d.]+:1 from the current highlight and [\d.]+:1 from the dock behind it",
                     f"by the middle colour of each button, it stands {hc}:1 from the current highlight and {hg}:1 from the dock behind it", lab)
    return lab
def plain33(lab):
    w = {"home": "Home", "dock-separator": "the divider", "face": "the current page", "song": "the song", "theme": "day and night"}
    a, sep, b = lab.partition("it shows: ")
    if not sep: return lab
    return a + sep + ", ".join(w.get(t.strip(), t.strip()) for t in b.rstrip(".").split(",")) + "."
def gridread(f):
    from PIL import Image
    import statistics
    im = Image.open(os.path.join(sys.argv[1], os.path.basename(f))).convert("RGB")
    def med(x0, x1, y0, y1):
        px = [im.getpixel((x, y)) for x in range(x0, x1) for y in range(y0, y1)]
        return tuple(statistics.median(p[i] for p in px) for i in range(3))
    def lum(c):
        g = lambda v: v / 255 / 12.92 if v / 255 <= .04045 else ((v / 255 + .055) / 1.055) ** 2.4
        return .2126 * g(c[0]) + .7152 * g(c[1]) + .0722 * g(c[2])
    cr = lambda a, b: round((max(lum(a), lum(b)) + .05) / (min(lum(a), lum(b)) + .05), 2)
    cur, hov, dock = med(248, 404, 72, 136), med(436, 580, 72, 136), med(660, 744, 60, 76)  # Reports, People, the glass beside People
    return cr(hov, cur), cr(hov, dock)
exec(compile(src, os.path.join(here, "..", "m12", "strips12.py"), "exec"), {"__name__": "__main__", "relabel": relabel, "plain33": plain33})
