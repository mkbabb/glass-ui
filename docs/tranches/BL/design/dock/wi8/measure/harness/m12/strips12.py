# strips12.py <owner-dir> <plate-shots-dir> <logs-dir> <out-dir> <sha> [<q31-dir>] [<owner12w-dir>]: MEASURE-12 part H.5, the
# owner's strips for the twelfth build (the measure seat composes them on the merged build; this seat builds the tool).
# m11/strips11.py with these changes:
#   - frames from m12/owner12.mjs (owner12.<label>.<engine>.json); strips written as strip-*-12.<engine>.png;
#   - q19 (RU-263): a frame owner12 refused (the title not at full strength in the frame, or out of the crop) is printed
#     beside the strip's frames, never labelled;
#   - q23 (RU-266): "a hovered button" in the title, with the grid-light frame (RU-305) where owner12 shot it;
#   - q25 (RU-264): each label is owner12's, which reads the corner it shows;
#   - q31 (RU-303, R6): every q31 title carries q10's sentence, "The light toggle is today's; the release carries the
#     coloured face", and the two capn=4 frames from m12/owner12w.mjs (RU-289, R3) join as strip-q31-cap4-12;
#   - q33 (RU-299, C4): the (A) and narrow (B) frames from owner12w (strip-q33-12);
#   - q24t (RU-304): today's toggle beside glyphs at nine tenths and the toggle drawn from BM-1's specification
#     (strip-q24t-12), each label owner12w's.
# strips11's header:
# strips11.py <owner-dir> <plate-shots-dir> <logs-dir> <out-dir> <sha> [<q31-dir>]: MEASURE-11 part H6, the owner's strips
# for the eleventh build (the measure seat composes them; this seat builds the tool). m10/strips10.py with these changes:
#   - frames from m11/owner12.mjs (owner12.<label>.<engine>.json); strips written as strip-*-11.<engine>.png;
#   - q18 (RU-202): "a hovered button", since Home is a worded tab;
#   - q14 (RU-193, RU-250): question 29's pair, captioned "a dock left in a row with no lift (atlas's production lifts it)";
#   - q23 (RU-201): one current seat on canvas tools; q23z, the grid and the pencil hovered and current, enlarged;
#   - q24 (RU-212): the folded vertical disc beside the folded pill;
#   - q31 (RU-224) and q33 (ORCH-LINES-10 item 13) from m11/q31strip11.mjs's frames (<q31-dir>/q31.<engine>.json).
# strips10.py's header:
# strips10.py <owner-dir> <plate-shots-dir> <logs-dir> <out-dir> <sha>: MEASURE-10 part H9, the owner's strips for the
# tenth build. m9m/stripsm.py with these changes, the rest unchanged:
#   - frames from m10/owner10.mjs (owner10.<label>.<engine>.json); question 10's from the plate logs PLATE names
#     (default m8-plate-m10-q10*); the strips are written as strip-*-10.<engine>.png;
#   - q5 (RU-135): the rounded dock has a face (w-roundf); the title names the card, the faced rounded dock and the pill;
#   - q14 (RU-136): the title says in how many frames the legend moves on the open and on the fold, from owner10's
#     q14frames rows, and "in one frame" when it is one (question 29's fact);
#   - q23 (RU-132): 5 % beside 6.5 % hover in light on nav, action-row, canvas-tools and dials (warm field);
#   - q25 (RU-126, choice 37): w-tall and w-xf at its two-line face, the build's one-row corner beside the full stadium;
#   - the names table (RU-157): a commit is "this build"; only v11.1.0 is "11.1.0" (stripsm labelled any commit 11.1.0);
#     its log is NAMES (default <logs>/m10-names.txt);
#   - RU-134: TOGGLE=today adds "today's toggle; the release carries the coloured face" to question 10's titles.
import sys, os, json, glob, re
from PIL import Image, ImageDraw, ImageFont
owner, shots, logs, out, sha = sys.argv[1:6]
ENG = {"chromium": "Chromium", "webkit": "headless WebKit without blur"}
CHROMIUM_ONLY = {"q5", "q10", "q14", "q18", "q21", "q23", "q23z", "q24", "q25"}
TOGGLE = " The light toggle is today's; the release carries the coloured face." if os.environ.get("TOGGLE") == "today" else ""
DARK = os.environ.get("DARK", "0.7")
FONT = "/System/Library/Fonts/Helvetica.ttc"
f13 = ImageFont.truetype(FONT, 13); f15 = ImageFont.truetype(FONT, 15)
refused = []
USED = set()  # every frame a strip draws, written to <logs>/pm-strip-frames.txt so the rest can be deleted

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

def grid(items, cols, title, dest, scale=0.5, minw=300, first_scale=None):
    ims = []
    for n, (lab, p) in enumerate(items):
        if not p or not os.path.exists(p): continue
        sc = first_scale if (first_scale and n == 0) else scale
        USED.add(os.path.abspath(p)); im = Image.open(p).convert("RGB"); im = im.resize((max(1, round(im.width * sc)), max(1, round(im.height * sc))), Image.LANCZOS)
        ims.append((lab, im))
    if not ims:
        print("nothing for", dest); return
    cw = max(max(i.width for _, i in ims) + 16, minw)
    labs = [wrap(lab, cw - 12, f13) for lab, _ in ims]
    lh = 16 * max(len(l) for l in labs) + 6
    ch = max(i.height for _, i in ims) + lh + 14
    rows = -(-len(ims) // cols)
    tl = wrap(title, max(cols * cw, 700) - 12, f15)
    th = 20 * len(tl) + 14
    Wd = max(cols * cw + 8, 700); Ht = th + rows * ch + 8
    c = Image.new("RGB", (Wd, Ht), "white"); dr = ImageDraw.Draw(c)
    for j, l in enumerate(tl): dr.text((8, 8 + j * 20), l, fill="black", font=f15)
    for k, ((lab, im), ll) in enumerate(zip(ims, labs)):
        x = 8 + (k % cols) * cw; y = th + (k // cols) * ch
        for j, l in enumerate(ll): dr.text((x, y + j * 16), l, fill=(40, 40, 40), font=f13)
        c.paste(im, (x, y + lh))
    c.save(dest, optimize=True); print("wrote", dest, c.size)

STEP = {"today": "today's dock (11.0.2)", "1": "firmness 1 of 5, the clearest", "0.85": "firmness 2 of 5", "0.7": "firmness 3 of 5", "0.55": "firmness 4 of 5", "0.4": "firmness 5 of 5, the firmest"}
GROUND = {"grid": "a near-black grid page with text under the dock (its white twin in light)", "field": "a warm figure page", "daraksha": "daraksha's ground"}
POST = {"open": "open", "folded": "folded", "rest": "open"}
os.makedirs(out, exist_ok=True)
for engine in ("chromium", "webkit"):
    E = ENG[engine]
    rows = []
    TODAY_SEEN = set()
    for f in sorted(glob.glob(f"{logs}/{os.environ.get('PLATE', 'm8-plate-m10-q10*')}.{engine}.json")):
        d = json.load(open(f))
        for c in d.get("cells", []):
            for r in c.get("docks", []):
                fr = r.get("frame")
                if not fr: continue
                m = {"set": "q10", "file": os.path.join(shots, fr["file"]), "scheme": fr.get("schemeAtShot"), "posture": fr.get("postureAtShot"), "wanted": r.get("postureAsked")}
                default = (c["scheme"] == "light" and c["rung"] == "1") or (c["scheme"] == "dark" and c["rung"] == DARK)
                pv = r.get("plateVsField"); sh = r.get("show")
                who = {"nav": "a page dock", "pill": "a round dock"}.get(c["page"], c["page"])
                m["label"] = (f'{STEP.get(c["rung"], c["rung"])}{" (the new default)" if default else ""}: {who}, {POST.get(r.get("postureAsked"), r.get("postureAsked"))}; '
                              f'it stands {pv:.2f}:1 off the page' + (f', and {sh:.2f} of the grid shows through it' if sh is not None and c["ground"] == "grid" else "") + f'; {c["scheme"]}')
                if not ok(m): continue
                order = (["grid", "field", "daraksha"].index(c["ground"]) if c["ground"] in ("grid", "field", "daraksha") else 9, ["dark", "light"].index(c["scheme"]), c["page"], r.get("postureAsked") or "", ["today", "1", "0.85", "0.7", "0.55", "0.4"].index(c["rung"]) if c["rung"] in STEP else 9)
                if c["rung"] == "today":
                    if (c["ground"], c["scheme"]) in TODAY_SEEN: continue
                    TODAY_SEEN.add((c["ground"], c["scheme"]))
                rows.append((order, c["ground"], m["label"], m["file"]))
    rows.sort()
    for ground in ("grid", "field", "daraksha") if engine == "chromium" else ():
        items = [(lab, fl) for o, g, lab, fl in rows if g == ground]
        grid(items, 6, f"A firmer dock (question 10), on {GROUND[ground]}: today's dock, then five firmnesses from the clearest to the firmest, dark then light; a page dock open, then a round dock folded and open. "
             f"Beside each frame: how far the dock stands off the page (1:1 is not at all), and on the grid page how much of the grid shows through it (1 is all of it). {E}; build {sha}.{TOGGLE}",
             f"{out}/strip-q10-{ground}-12.{engine}.png", 0.5)
    by = {}
    GROUND14 = {}
    FRAMES14 = {}
    for src in sorted(glob.glob(f"{owner}/owner12.*.{engine}.json")):
        lab_of = os.path.basename(src).split(".")[1]
        for m in json.load(open(src)):
            if m.get("set") == "q14frames" and lab_of == "build": FRAMES14.setdefault((m["phase"], m["scheme"], m.get("row")), m)
            if not m.get("file") or not ok(m): continue
            if m.get("set") in CHROMIUM_ONLY and engine != "chromium": continue
            if m.get("set") == "q19" and "landedMs" in m and m.get("landedMs") is None:
                refused.append(f'q19 {os.path.basename(m["file"])}: not shot after the fold landed'); continue
            if m.get("set") == "q14":
                g0 = GROUND14.setdefault(engine, m.get("ground"))
                if m.get("ground") != g0:
                    refused.append(f'q14 {os.path.basename(m["file"])}: ground {m.get("ground")}, the strip\'s is {g0}'); continue
            by.setdefault((m["set"], lab_of), []).append((m["label"], os.path.join(owner, os.path.basename(m["file"]))))
    def frames14(phase):
        rs = [FRAMES14[k] for k in sorted(FRAMES14) if k[0] == phase]
        if not rs: return f"the {phase} was not read per frame"
        n = sorted({r["frames"] for r in rs}); big = max(r["largest"] for r in rs)
        if n == [0]: return f"on the {phase} the legend does not move"
        if n == [1]: return f"on the {phase} the legend moves in one frame, {big} px"
        return f"on the {phase} the legend moves over {n[0]}{'' if len(n) == 1 else f' to {n[-1]}'} frames, at most {big} px in one"
    if engine == "chromium": grid(by.get(("q14", "build"), []) + by.get(("q14", "proto"), []), 3,
         f"A dock that sits in a row with other things (question 29, which question 14 is closed into): a dock left in a row with no lift (atlas's production lifts it), on this build, light then dark, folded, open, 1 s after the pointer leaves, and folded again by a press outside. The opening dock pushes the legend beside it and covers none of it. Read in every frame: {frames14('open')}; {frames14('fold')}. {E}; build {sha}.",
         f"{out}/strip-q14-12.{engine}.png", 0.5)
    if engine == "chromium": grid(by.get(("q18", "build"), []), 2,
         f"How a hovered button differs from the current page's (question 18): the pointer rests on Home; Reports is the current page, its highlight 10 % of the dock's text colour. Hover at 5, 6.5 and 8 % (this build's is 6.5 % in light and 5 % in dark), and 10 %, the current page's own step, for reference. Light on the left, dark on the right. {E}; build {sha}.",
         f"{out}/strip-q18-12.{engine}.png", 0.5)
    grid(by.get(("q19", "build"), []), 3,
         f"A dialog opened from the dock (question 19): a press on the dimmed page closes the dialog and the dock stays open for its usual pause; a press outside a menu closes the menu and the dock together. {E}; build {sha}.",
         f"{out}/strip-q19-12.{engine}.png", 0.35, first_scale=0.6)
    grid(by.get(("q20", "build"), []), 3,
         f"The controls dock on a desktop (question 20): with two or more controls it folds at every width after its short pause; with one control it is that control. {E}; build {sha}.",
         f"{out}/strip-q20-12.{engine}.png", 0.5)
    if engine == "chromium": grid(by.get(("q21", "today"), []) + by.get(("q21", "build"), []), 3,
         f"The selected tab in dark (question 21): top, today's dock; below, this build. Each label gives how well the selected item's words read on its highlight (4.5:1 is the floor for words) and how far the highlight stands off the dock. {E}; build {sha}.",
         f"{out}/strip-q21-12.{engine}.png", 0.5)
    if engine == "chromium": grid(by.get(("q5", "build"), []), 2, f"A folded card, rounded dock or pill (question 5): each folded, then open, with its corner in px; the rounded dock shows one icon when folded, as every folding dock should; a folded dock is a disc when its corner is half its side. {E}; build {sha}.", f"{out}/strip-q5-12.{engine}.png", 0.6)
    if engine == "chromium": grid(by.get(("q23", "build"), []), 2,
         f"A hovered button against the current page's, in light (question 23): on four docks on the warm figure page and, last, the navigation dock on the white grid page, the pointer rests on the seat beside the current one. Left, hover at 5 %; right, 6.5 %, this build's. Each label gives the hover against the current highlight and against the dock behind it; a hover needs 1.1 against the dock to show at all. {E}; build {sha}.",
         f"{out}/strip-q23-12.{engine}.png", 0.5)
    if engine == "chromium": grid(by.get(("q25", "build"), []), 2,
         f"A dock taller than one row (question 25): a dock with a tall row, then a crossfading dock showing a two-line panel. Left, as this build rests them, with a one-row dock's corner; right, the full stadium 11.1.0 drew, its corner half its height and its content padded in at each end, which makes it wider. {E}; build {sha}.",
         f"{out}/strip-q25-12.{engine}.png", 0.5)

    # MEASURE-11: q23z, q24 (owner11's sets), q31 and q33 (q31strip11's frames)
    if engine == "chromium": grid(by.get(("q23z", "build"), []), 4,
         f"The grid and the pencil, enlarged (question 24): each hovered, then current, on canvas tools in light. An icon button's fill is now the whole button, a 40 px disc around its 36 px icon; a square icon's corners reach the disc's edge. {E}; build {sha}.",
         f"{out}/strip-q23z-12.{engine}.png", 1.0)
    if engine == "chromium": grid(by.get(("q24", "build"), []), 2,
         f"A folded dock as a disc (question 24): the vertical dock folds to a 64 px disc and the horizontal one to 56, each around a 36 px icon, light then dark. {E}; build {sha}.",
         f"{out}/strip-q24-12.{engine}.png", 0.6)
    q31dir = sys.argv[6] if len(sys.argv) > 6 else None
    if q31dir and os.path.exists(f"{q31dir}/q31.{engine}.json"):
        recs = json.load(open(f"{q31dir}/q31.{engine}.json"))
        for w in (360, 390, 430, 440):
            items = [(r["text"], r["file"]) for r in recs if r["set"] == "q31" and r["w"] == w]
            if items: grid(items, 3, f"The dock on a phone (question 31) at {w} px. The light toggle is today's; the release carries the coloured face. Left to right: (a) this build with 44 px pages, (b) with 48 px pages, (c) 11.2.2 as published; page 1, page 3 and the last page current, light then dark. Each label gives the whole pages that show and any page the edge cuts. {E}; build {sha}.", f"{out}/strip-q31-{w}-12.{engine}.png", 0.5)
        items = [(r["text"], r["file"]) for r in recs if r["set"] == "q33"]
        if items: grid(items, 2, f"The folded dock with Home kept in it (question 33): (A) as built, Home and its divider beside the current page; (B) the current page alone, Home outside the persistent region. At 390 px, light then dark. {E}; build {sha}.", f"{out}/strip-q33-12.{engine}.png", 0.6)

    # MEASURE-12: owner12w's sets (q31's capn=4 frames, q33's (A) and narrow (B), q24t's toggle strip)
    w12 = sys.argv[7] if len(sys.argv) > 7 else None
    if w12 and os.path.exists(f"{w12}/owner12w.{engine}.json"):
        recs = json.load(open(f"{w12}/owner12w.{engine}.json"))
        items = [(r["label"], r["file"]) for r in recs if r["set"] == "q31cap4"]
        if items: grid(items, 2, f"The dock on a phone with four buttons in its capsule (question 31): at 320 and 360 px the row has no room for a whole page beside them, and it scrolls as it does today, inside the glass. The light toggle is today's; the release carries the coloured face. {E}; build {sha}.", f"{out}/strip-q31-cap4-12.{engine}.png", 0.6)
        items = [(r["label"], r["file"]) for r in recs if r["set"] == "q33"]
        if items: grid(items, 2, f"The folded dock with Home kept in it (question 33): (A) as built, and (B) where the site gives the dock a folded face of its own, that face alone until the dock opens; folded on the left, open on the right, at 390 px. {E}; build {sha}.", f"{out}/strip-q33-12.{engine}.png", 0.6)
        items = [(r["label"], r["file"]) for r in recs if r["set"] == "q24t"]
        if items: grid(items, 2, f"The light toggle's weight (question 24): today's face beside a Home glyph and a note glyph, each at nine tenths of a 44 px button, and the new face the release carries, drawn from its specification, light then dark. {E}; build {sha}.", f"{out}/strip-q24t-12.{engine}.png", 0.8)

# question 12: the name table, as text
names = os.environ.get("NAMES", os.path.join(logs, "m10-names.txt"))
if os.path.exists(names):
    import json as _j
    KIND = {"component": "components", "function": "functions", "prop": "props", "slot": "slots", "exposed": "exposed methods", "emit": "events", "attribute": "attributes"}
    def plain(l):
        # the counter's lines in a visitor's words: no git ref names, no JSON
        m = re.match(r"^(v11\.1\.0|HEAD|[0-9a-f]{7,40}): (\d+) names\s+(\{.*\})$", l)
        if m:
            # RU-157: only the release tag is 11.1.0; HEAD or a commit is this build
            who = "11.1.0" if m.group(1) == "v11.1.0" else "this build"
            parts = ", ".join(f"{n} {KIND.get(k, k) if n != 1 else KIND.get(k, k).rstrip('s').replace('exposed method', 'exposed method')}" for k, n in _j.loads(m.group(3)).items())
            return f"{who}: {m.group(2)} names ({parts})"
        m = re.match(r"^(?:HEAD|[0-9a-f]{7,40}) against v11\.1\.0: \+(\d+) -(\d+) net -(\d+)$", l)
        if m: return f"this build against 11.1.0: {m.group(1)} added, {m.group(2)} deleted, {m.group(3)} fewer in all"
        m = re.match(r"^\s+([+-]) (\w+) (.*)$", l)
        if m: return f"   {'added  ' if m.group(1) == '+' else 'deleted'}  {m.group(2)}  {m.group(3)}"
        return l
    txt = [plain(l) for l in open(names).read().strip().split("\n")]
    head = ["Delete what no site uses, now (question 12): the names a site can use on the dock,", f"counted on build {sha} against 11.1.0. Fewer than 80 is the bound.", ""]
    lines = head + txt
    Wd = 1100; Ht = 30 + 17 * len(lines)
    c = Image.new("RGB", (Wd, Ht), "white"); dr = ImageDraw.Draw(c)
    mono = ImageFont.truetype("/System/Library/Fonts/SFNSMono.ttf", 12)
    for j, l in enumerate(lines): dr.text((10, 10 + j * 17), l[:150], fill="black", font=f15 if j < 2 else mono)
    dest = f"{out}/strip-q12-names-10.png"; c.save(dest, optimize=True); print("wrote", dest, c.size)
open(os.path.join(sys.argv[3], "m10-strip-frames.txt"), "w").write("\n".join(sorted(os.path.relpath(u, sys.argv[3]) for u in USED)) + "\n")
print("frames drawn:", len(USED))
print("refused by the scheme and posture checks:", len(refused)); [print("  ", r) for r in refused]
