# changelog-r3.py <CHANGELOG.md>: round 3's cure of 11.2.1's section (the critic's round-2 B1
# and B2, and its N4). Each old text must occur once, above "## 11.2.0"; the file is rewritten
# in place.
import sys

p = sys.argv[1]
s = open(p).read()
cut = s.index("\n## 11.2.0")
head, tail = s[:cut], s[cut:]

EDITS = [
    # B1: the lead names most rings, not every one.
    (
        "- every focus ring is an outline in `--focus-ring-color` at full strength, and it fades in\n"
        "  and out;\n",
        "- most focus rings are outlines in `--focus-ring-color` at full strength, and they fade\n"
        "  in and out;\n",
    ),
    # B2: the disabled words and the marks move toward the page's ink in both schemes.
    (
        "- a quiet `Button` with `aria-pressed=\"true\"` shows a fill, a disabled `Switch`'s thumb\n"
        "  and face recede, `Badge`'s `md` size is 28 px tall, and a disabled `Button`'s words, a\n"
        "  destructive quiet or text `Button`'s words in light and a `Slider`'s marks are darker;\n",
        "- a quiet `Button` with `aria-pressed=\"true\"` shows a fill, a disabled `Switch`'s thumb\n"
        "  and face recede, `Badge`'s `md` size is 28 px tall, a disabled `Button`'s words and a\n"
        "  `Slider`'s marks are darker in light and lighter in dark, and a destructive quiet or\n"
        "  text `Button`'s words are darker in light;\n",
    ),
    # B1: the reduced-motion lead names the ring on a dock's plate, as its entry does.
    (
        "  `ExpandableContainer`, a deck's turn and a dock's ring fade where they cut.\n",
        "  `ExpandableContainer`, a deck's turn and a ring on a dock's plate fade where they cut.\n",
    ),
    # N4: the shadow rings' heading is plural; its list names them.
    (
        "- **A focus ring drawn as a faint shadow is an outline.** The rings that were drawn as a\n"
        "  faint shadow (the `Slider`'s track",
        "- **The focus rings drawn as a faint shadow are outlines.** The rings that were drawn as\n"
        "  a faint shadow (the `Slider`'s track",
    ),
    # B1: the fade entry's heading drops "Every"; its body names the two that still cut.
    (
        "- **Every focus ring fades in and out,** where it appeared and vanished in one frame: most\n"
        "  over 100 ms, a `Switch`'s, `Checkbox`'s or `Radio`'s face over 120 or 200 ms, and a\n"
        "  field on its own spring. It still fades with reduced motion on, since a fade moves\n"
        "  nothing.",
        "- **Glass's focus rings fade in and out,** where they appeared and vanished in one frame:\n"
        "  most over 100 ms, a `Switch`'s, `Checkbox`'s or `Radio`'s face over 120 or 200 ms, and\n"
        "  a field on its own spring. They still fade with reduced motion on, since a fade moves\n"
        "  nothing.",
    ),
    # B2: the controls entry says which way each ink moves.
    (
        "- **Disabled, destructive and muted words read.** A disabled `Button`'s words,\n"
        "  `LabeledField`'s description in light and a `Slider`'s marks are darker, each reaching\n"
        "  the contrast its kind needs. A destructive",
        "- **Disabled, destructive and muted words read.** A disabled `Button`'s words take more\n"
        "  of the page's ink and a `Slider`'s marks take all of it, so both are darker in light\n"
        "  and lighter in dark, and `LabeledField`'s description is darker in light, each\n"
        "  reaching the contrast its kind needs. A site's `--value-mark-color` still sets the\n"
        "  marks. A destructive",
    ),
]

for old, new in EDITS:
    n = head.count(old)
    if n != 1:
        sys.exit(f"expected one match, found {n}: {old[:60]!r}")
    head = head.replace(old, new)

# The two entries whose first lines changed length are wrapped again at 88 columns, as the
# section is. Neither holds a code span with a space in it.
import textwrap


def rewrap(text, heading):
    a = text.index(heading)
    b = text.index("\n\n", a)
    words = " ".join(line.strip() for line in text[a:b].split("\n"))
    body = textwrap.fill(
        words[2:], width=88, initial_indent="- ", subsequent_indent="  ",
        break_on_hyphens=False, break_long_words=False,
    )
    return text[:a] + body + text[b:]


head = rewrap(head, "- **The focus rings drawn as a faint shadow are outlines.**")
head = rewrap(head, "- **Disabled, destructive and muted words read.**")

open(p, "w").write(head + tail)
print("ok", len(EDITS), "edits")
