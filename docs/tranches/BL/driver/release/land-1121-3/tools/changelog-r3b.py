# changelog-r3b.py <CHANGELOG.md>: round 3's second cure of 11.2.1's section (the round-2
# critic's notes N1 and N2). Each old text must occur once, above "## 11.2.0".
import sys
import textwrap

p = sys.argv[1]
s = open(p).read()
cut = s.index("\n## 11.2.0")
head, tail = s[:cut], s[cut:]

EDITS = [
    # N1: a held control mounts the grasp carrier at the plate's level 1, so the claim holds
    # at rest.
    (
        "  veil, and nothing in it samples a backdrop;\n",
        "  veil, and at rest nothing in it samples a backdrop;\n",
    ),
    # N2: 4.6:1 is an untoned Chip's figure; a toned one reads 3.9 to 4.7:1 on a light card.
    (
        "  and its words read 4.6:1 on a card. An icon Chip's",
        "  and an untoned Chip's words read 4.6:1 on a card. An icon Chip's",
    ),
]
for old, new in EDITS:
    n = head.count(old)
    if n != 1:
        sys.exit(f"expected one match, found {n}: {old[:60]!r}")
    head = head.replace(old, new)


def rewrap(text, heading):
    a = text.index(heading)
    b = text.index("\n\n", a)
    words = " ".join(line.strip() for line in text[a:b].split("\n"))
    body = textwrap.fill(
        words[2:], width=88, initial_indent="- ", subsequent_indent="  ",
        break_on_hyphens=False, break_long_words=False,
    )
    return text[:a] + body + text[b:]


# The Chip entry's second line grew; it holds no code span with a space in it.
head = rewrap(head, "- **In light a `Chip` rests on the quiet glass with no lift,**")
open(p, "w").write(head + tail)
print("ok", len(EDITS), "edits")
