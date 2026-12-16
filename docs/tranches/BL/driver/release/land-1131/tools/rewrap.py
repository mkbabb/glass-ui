#!/usr/bin/env python3
"""rewrap.py <file> <first line no> <last line no> [width]: rewrap one Markdown paragraph or
bullet (1-based, inclusive) at the width (90 by default), keeping its first line's indent
and bullet, the continuation indent of its second line, and each `code span` whole."""
import re
import sys

path, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
width = int(sys.argv[4]) if len(sys.argv) > 4 else 90
lines = open(path).read().split("\n")
block = lines[a - 1 : b]
m = re.match(r"^(\s*(?:[-*] |\d+\. )?)", block[0])
first = m.group(1)
cont = re.match(r"^(\s*)", block[1]).group(1) if len(block) > 1 else " " * len(first)
text = " ".join(l.strip() for l in block)[len(first.strip()) :].strip() if first.strip() else " ".join(l.strip() for l in block)
tokens = re.findall(r"(?:`[^`]*`|[^\s`])+", text)
out, cur = [], first
for t in tokens:
    lead = cur if cur.strip() else cur
    cand = (cur + " " + t) if cur.strip() and not cur.endswith(" ") else cur + t
    if len(cand) > width and cur.strip():
        out.append(cur.rstrip())
        cur = cont + t
    else:
        cur = cand
out.append(cur.rstrip())
lines[a - 1 : b] = out
open(path, "w").write("\n".join(lines))
print(f"rewrapped {path}:{a}-{b} into {len(out)} lines, widest {max(len(l) for l in out)}")
