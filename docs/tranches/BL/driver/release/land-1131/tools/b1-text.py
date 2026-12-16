#!/usr/bin/env python3
"""b1-text.py <release worktree>: the critic's round-1 B1. "A light-dark() holds a mix when
either arm does" named pages that draw as pages that crash. A light-dark() holds a mix or
currentcolor only in a scheme whose arm does. The CHANGELOG's Dock bullet and the dock
README's paragraph take the rule; each is rewrapped at 90 by rewrap.py's greedy rule, so
the lines before the edit stay as they were."""
import pathlib
import re
import sys

W = pathlib.Path(sys.argv[1])


def wrap(lines, width=90):
    first = re.match(r"^(\s*(?:[-*] )?)", lines[0]).group(1)
    cont = re.match(r"^(\s*)", lines[1]).group(1) if len(lines) > 1 else " " * len(first)
    text = " ".join(l.strip() for l in lines)
    if first.strip():
        text = text[len(first.strip()) :].strip()
    tokens = re.findall(r"(?:`[^`]*`|[^\s`])+", text)
    out, cur = [], first
    for t in tokens:
        cand = (cur + " " + t) if cur.strip() and not cur.endswith(" ") else cur + t
        if len(cand) > width and cur.strip():
            out.append(cur.rstrip())
            cur = cont + t
        else:
            cur = cand
    out.append(cur.rstrip())
    return out


def fix(path, start, old, new):
    """Replace old with new in the paragraph that starts with the line `start`."""
    p = W / path
    lines = p.read_text().split("\n")
    a = [i for i, l in enumerate(lines) if l.startswith(start)]
    assert len(a) == 1, (path, start)
    a = a[0]
    b = a
    while b + 1 < len(lines) and lines[b + 1].strip() and not lines[b + 1].lstrip().startswith(("- ", "#")):
        b += 1
    para = lines[a : b + 1]
    joined = " ".join(l.strip() for l in para)
    assert joined.count(old) == 1, (path, old)
    # The paragraph must already be the greedy wrap of itself, so only the edit moves lines.
    assert wrap(para) == para, (path, "not in greedy wrap before the edit")
    edited = joined.replace(old, new)
    indent = re.match(r"^(\s*)", para[1]).group(1)
    first = re.match(r"^(\s*(?:[-*] )?)", para[0]).group(1)
    # wrap() reads the second line for the continuation indent only.
    body = wrap([first + (edited[len(first.strip()) :].strip() if first.strip() else edited), indent])
    lines[a : b + 1] = body
    p.write_text("\n".join(lines))
    print(f"{path}: lines {a + 1}-{b + 1} -> {len(body)} lines, widest {max(len(l) for l in body)}")


fix(
    "CHANGELOG.md",
    "- **Playwright 1.61's WebKit crashes a page whose dock edge mixes two mixes.**",
    "holds `currentcolor`, and a `light-dark()` holds a mix when either arm does.",
    "holds `currentcolor`, and a `light-dark()` holds one only in a scheme whose arm does,"
    " so the crash comes on load in that scheme or at the turn to it.",
)
fix(
    "src/components/dock/README.md",
    "The plate's edge mixes two colours by how far the dock is open.",
    "holds `currentcolor`; a `light-dark()` of plain colours holds neither.",
    "holds `currentcolor`, and a `light-dark()` holds one only in a scheme whose arm does;"
    " a `light-dark()` of plain colours holds neither.",
)
