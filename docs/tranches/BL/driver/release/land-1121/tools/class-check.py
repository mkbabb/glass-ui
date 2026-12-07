#!/usr/bin/env python3
"""The classes a witness page names in its own source that its built CSS never styles.

usage: class-check.py <page source dir> <head css dir> [<reference css dir>]

A page built in a folder the tree's git excludes is not scanned by Tailwind, so a utility
only the page names is left out of its CSS. Each static class token in the page's .vue,
.ts and .html files is looked for, CSS-escaped, in the built CSS; a token the reference
build styles in more rules than the head build is printed as FEWER, with both counts (a
utility whose `data-[state=open]:` rules are gone still matches its bare selector).
"""
import pathlib
import re
import sys

src, head = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
ref = pathlib.Path(sys.argv[3]) if len(sys.argv) > 3 else None


def css(d):
    return "".join(p.read_text(errors="replace") for p in d.rglob("*.css"))


def esc(tok):
    return re.sub(r"([^A-Za-z0-9_-])", r"\\\1", tok)


toks = set()
for p in src.rglob("*"):
    if p.suffix not in (".vue", ".ts", ".html") or "node_modules" in p.parts:
        continue
    for m in re.finditer(r'\bclass="([^"]+)"', p.read_text(errors="replace")):
        toks.update(t for t in m.group(1).split() if not t.startswith(("{", "$")))
h = css(head)
r = css(ref) if ref else None
miss = []
for t in sorted(toks):
    pat = re.escape("." + esc(t)) + r"(?![A-Za-z0-9_\\-])"
    nh = len(re.findall(pat, h))
    nr = len(re.findall(pat, r)) if r is not None else 1
    if nh < nr:
        miss.append((t, nh, nr))
print(f"{len(toks)} tokens; {len(miss)} styled in fewer rules in the head build" + ("" if r is None else " than in the reference"))
for t, nh, nr in miss:
    print(f"FEWER {t} head {nh}" + ("" if r is None else f" reference {nr}"))
