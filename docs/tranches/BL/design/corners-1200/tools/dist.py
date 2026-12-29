#!/usr/bin/env python3
"""dist.py <trees/lib-label>: what a built library declares and reads: each removed name, each Tailwind-named size, and bytes."""
import gzip, pathlib, re, sys
S = pathlib.Path(__file__).resolve().parent.parent
d = S / "trees" / sys.argv[1]
css = {f.relative_to(d): re.sub(r"/\*.*?\*/", "", f.read_text(), flags=re.S) for f in sorted(d.rglob("*.css"))}
js = {f.relative_to(d): f.read_text() for f in sorted(d.rglob("*.js"))}
dts = {f.relative_to(d): re.sub(r"/\*.*?\*/", "", f.read_text(), flags=re.S) for f in sorted(d.rglob("*.d.ts"))}
assert css and js and dts, f"no built library at {d}"
bad = 0
def look(name, rx, files, forbid=True):
    global bad
    hits = [f"{f}:{len(re.findall(rx, t))}" for f, t in files.items() if re.search(rx, t)]
    if forbid and hits: bad += 1
    print(("red  " if forbid and hits else "ok   ") + f"{name}: {', '.join(hits[:9]) or 'none'}")
both = {**css, **js}
for n in "bar badge tab button dialog strip panel".split(): look(f"--radius-{n}", rf"--radius-{n}(?![-\w])", both)
look("rounded-panel/badge/button/dialog/tab/bar/strip class", r"(?<![\w-])rounded-(?:panel|badge|button|dialog|tab|bar|strip)(?![-\w])", both)
look('data-shape="bar"', r'data-shape=\\?["\']?bar', both); look("useBarShape", r"useBarShape|dataShape:\s*.bar", {**js, **dts})
look("glass-chip--pill", "glass-chip--pill", both); look("a Chip's data-mode", r"glass-chip\[data-mode|\"data-mode\":\s*[\"'](?:selectable|action|removable)", both)
look("ChipMode, CardCorner", r"\bChipMode\b|\bCardCorner\b", dts)
S_ = "2xs|xs|sm|md|lg|xl|2xl|3xl|4xl"
look("Tailwind radius and shadow sizes declared outside the dock's four", rf"--(?:radius|shadow-(?:{S_})|radius-(?:md|xl|2xl|4xl))\s*:", css)
look("the dock's four, at Tailwind's own values", r"--radius-(?:xs|sm|lg|3xl)\s*:[^;}]*", css, False)
# paths-1200's foundation names each theme value the parts read, the dock's among them, in one list
FOUR = r"var\(--radius-(?:xs|sm|lg|3xl)\)(?= var\(|[;}])"
both = {f: re.sub(FOUR, "", t) if str(f) == "styles/components.css" else t for f, t in both.items()}
look("read outside the dock", rf"var\(--(?:radius|(?:radius|shadow)-(?:{S_}))\s*[,)]", {f: t for f, t in both.items() if "dock" not in str(f) and "theme/radius" not in str(f)})
for n, x in (("css", css), ("js", js)):
    raw = "".join(f.read_text() for f in sorted(d.rglob("*." + n)))
    print(f"{n} {len(raw.encode())} bytes, gzip {len(gzip.compress(raw.encode(), 9))}")
print("GREEN" if not bad else f"RED {bad}"); sys.exit(bool(bad))
