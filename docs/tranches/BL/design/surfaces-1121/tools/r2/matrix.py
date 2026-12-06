# matrix.py: for each project, how many cells of each witness group fail on the base and on the
# cure, read from the run logs' failure lists (readings/r2/<tree>-<project>[-extra].log).
import re, sys, os
R = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/readings/r2"
GROUPS = [
    # (row, group, title regex, cells)
    ("nonmodal", "focus outside", r"^focus outside ·", 4),
    ("nonmodal", "focus back (guard)", r"^focus back ·", 4),
    ("nonmodal", "close button (guard)", r"^close button ·", 2),
    ("83", "card listen", r"^card listen ·", 1),
    ("83", "shrink-lost", r"^shrink-lost ·", 1),
    ("83", "shrink-late (guard)", r"^shrink-late ·", 1),
    ("82", "title glide (one line)", r"^title glide ·", 2),
    ("82", "two-line md/sm", r"^two-line · a (md|sm) card", 4),
    ("82", "reduce", r"^reduce ·", 1),
    ("O-100", "card anchor", r"^card anchor ·", 1),
    ("O-213", "floor inside (345 and 288 with margins)", r"^floor · .* (345|288) px (block|column) with 16 px margins \(inside\)", 4),
    ("O-213", "floor beside 1fr (gridsib)", r"^floor · .* gridsib \(floor\)", 1),
    ("O-213", "shell floor 345 (r1 cell)", r"^shell floor · a detached Configurator with 16 px", 1),
    ("O-213", "floor guards (row 288, column 288, rowsib)", r"^floor · .* (288 px row \(|288 px column \(|rowsib)", 4),
    ("O-213", "shell floor keeps (guard)", r"^shell floor · the studio keeps", 4),
    ("80", "bottom toasts", r"^toast · a (bottom toast|bottom-left|bottom-center)", 3),
    ("80", "top toast (guard)", r"^toast · a top toast", 1),
    ("227", "truncate", r"^truncate ·", 1),
    ("181", "opaque light and dark", r"^opaque( dark)? ·", 2),
    ("181", "tier light and dark", r"^tier ·", 2),
    ("185", "card press", r"^card press ·", 1),
]
FAIL = re.compile(r"^\s+\d+\) \[[^\]]+\] › [^›]+› (.*?)\s*$")
def failed(path):
    if not os.path.exists(path): return None
    out = set()
    for line in open(path, errors="replace"):
        m = FAIL.match(line)
        if m: out.add(m.group(1))
    return out
LOGS = {"focus outside": "S1 focus-outside", "focus back (guard)": "S1 focus-back", "close button (guard)": "C1 close-button",
        "card listen": "S1 card-listen", "shrink-lost": "R2 shrink-lost", "shrink-late (guard)": "C1 shrink-late",
        "title glide (one line)": "S1 title-glide", "two-line md/sm": "R2 two-line", "reduce": "R2 reduce ",
        "card anchor": "S1 card-anchor", "truncate": "S1 truncate", "card press": "S1 card-press",
        "opaque light and dark": "C1 opaque dark", "tier light and dark": "R2 tier", "bottom toasts": "C1 toast bottom-left",
        "top toast (guard)": "S1 toast top-right"}
def logged(paths, name):
    key = LOGS.get(name, "R2 floor" if "floor" in name else None)
    if key is None: return True
    return any(os.path.exists(x) and any(l.startswith(key) for l in open(x, errors="replace")) for x in paths)
projects = sys.argv[1:] or ["webkit-phone", "webkit-desktop", "chromium-phone", "chromium-desktop"]
for p in projects:
    print(f"== {p}")
    for tree in ("base", "r2"):
        pass
    fb = failed(f"{R}/base-{p}.log"); fc = failed(f"{R}/r2-{p}.log")
    xb = failed(f"{R}/base-{p}-extra.log"); xc = failed(f"{R}/r2-{p}-extra.log")
    for row, name, rx, n in GROUPS:
        r = re.compile(rx)
        def count(main, extra):
            if main is None: return "-"
            fs = {t for t in main if r.search(t)}
            if extra is not None and rx in (r"^tier ·", r"^two-line · a (md|sm) card", r"^reduce ·"):
                fs = {t for t in extra if r.search(t)}
            return str(len(fs))
        nb = "" if logged([f"{R}/base-{p}.log", f"{R}/base-{p}-extra.log"], name) else " (base: not run)"
        nc = "" if logged([f"{R}/r2-{p}.log", f"{R}/r2-{p}-extra.log"], name) else " (cure: not run)"
        print(f"  {row:8} {name:48} base red {count(fb, xb)}/{n}   cure red {count(fc, xc)}/{n}{nb}{nc}")
