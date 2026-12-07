#!/usr/bin/env python3
"""changelog.py <CHANGELOG.md>: extend 11.2.1's section with the third part's rows, and narrow
the capsule's press sentence. 11.2.0's section and every earlier one are left as they are."""
import sys, textwrap

p = sys.argv[1]
s = open(p).read()
head, sep, tail = s.partition("\n## 11.2.0 — ")
assert sep, "no 11.2.0 section"
sec = head


def entry(text: str) -> str:
    return textwrap.fill(text, 90, initial_indent="- ", subsequent_indent="  ",
                         break_on_hyphens=False, break_long_words=False)


def para(text: str) -> str:
    return textwrap.fill(text, 96, break_on_hyphens=False, break_long_words=False)


def replace_once(old: str, new: str) -> None:
    global sec
    assert sec.count(old) == 1, old[:80]
    sec = sec.replace(old, new)


def rewrap_bullet(start: str, edit) -> None:
    """Find the bullet that starts with `start`, unwrap it, edit its text, wrap it again."""
    global sec
    i = sec.index("- " + start)
    j = sec.index("\n\n", i)
    raw = sec[i + 2:j]
    text = " ".join(line.strip() for line in raw.split("\n"))
    sec = sec[:i] + entry(edit(text)) + sec[j:]


# ── the lead's defaults ──
replace_once(
    "- a dock that a hover or focus opened waits half the time it was used, from 0.4 to six\n"
    "  seconds, before it folds, and Escape folds it from its persistent controls too;\n",
    "- a dock that a hover or focus opened waits half the time it was used, from 0.4 to six\n"
    "  seconds, before it folds, and Escape folds it from its persistent controls too;\n"
    + entry("in a dock with `backdrop-mode=\"static\"` the controls rest on the card, with no "
            "second veil, and nothing in it samples a backdrop;") + "\n"
    + entry("every focus ring is an outline in `--focus-ring-color` at full strength, and it "
            "fades in and out;") + "\n"
    + entry("one Escape closes only the top layer, and marks the key for the page;") + "\n",
)
replace_once(
    "- a tooltip stands above a popover, a Dialog and a toast (`--z-tooltip` is 170);\n",
    "- a tooltip stands above a popover, a Dialog and a toast (`--z-tooltip` is 170);\n"
    + entry("a glass `Dialog` over a light page is frosted halfway toward the card;") + "\n",
)
replace_once(
    "- a `Button`'s press is one uniform shrink from the scale it is drawn at, and a loading\n"
    "  `Button` opens and closes a slot for its mark;\n",
    "- a `Button`'s press is one uniform shrink from the scale it is drawn at, and a loading\n"
    "  `Button` opens and closes a slot for its mark;\n"
    + entry("a quiet `Button` with `aria-pressed=\"true\"` shows a fill, a disabled `Switch`'s "
            "thumb and face recede, `Badge`'s `md` size is 28 px tall, and a disabled "
            "`Button`'s words, a destructive quiet or text `Button`'s words in light and a "
            "`Slider`'s marks are darker;") + "\n"
    + entry("in light a `Chip` rests on the quiet glass with no lift, and a selected `Chip` is "
            "lit evenly from end to end, less brightly in dark;") + "\n"
    + entry("on a touch screen every `Slider` thumb is a 44 px target;") + "\n",
)
replace_once(
    "- under reduced motion a Dialog, a sheet, a tooltip, a popover and a menu fade over 150\n"
    "  ms, and controls, an Aurora, an `ExpandableContainer`, a deck's turn and a dock's ring\n"
    "  fade where they cut.\n",
    entry("under reduced motion a Dialog, a sheet, a tooltip, a popover and a menu fade over "
          "150 ms, and controls, a `Button`'s fill and words, a `Chip`'s selection, an Aurora, "
          "an `ExpandableContainer`, a deck's turn and a dock's ring fade where they cut.") + "\n",
)

# ── Dock: the capsule's press sentences, narrowed (the parity holds with motion on) ──
OLD_PRESS = ("While a hover is still opening the dock, a press where the pointer rested reaches "
             "no capsule seat: its click is dropped, as a run seat's is, and a menu or select in "
             "the capsule stays shut. A press after the pointer moves reaches the seat under it.")
NEW_PRESS = ("While a hover is still opening the dock, and with Reduce Motion on while the "
             "capsule's seats fade in, a press where the pointer rested reaches no capsule seat, "
             "so a menu or select in the capsule stays shut; with motion on its click is dropped, "
             "as a run seat's is. A press after the pointer moves reaches the seat under it, and "
             "so does a finger's tap on a dock a long press opened.")


def press(text: str) -> str:
    assert text.count(OLD_PRESS) == 1
    return text.replace(OLD_PRESS, NEW_PRESS)


rewrap_bullet("**A folded dock hides its capsule, which parts from the dock as it opens.**", press)

# ── Dock: the static dock, at the section's end ──
STATIC = entry(
    "**In a static dock the controls rest on the card.** In a dock with "
    "`backdrop-mode=\"static\"`, a `SegmentedTabs` track, a `Select` trigger and every other "
    "control's resting fill is the card under the dock's ink, where each painted a second veil "
    "over the plate, and nothing in the dock samples what is behind it. With a page's ink set to "
    "the card the wells match the plate; with glass's own ink they read a step lighter than it. "
    "A hover, a press and a choice still show.")
replace_once("\n### Menus, Select and Command\n", "\n" + STATIC + "\n\n### Menus, Select and Command\n")

# ── Dialog, sheets and overlays ──
ESCAPE = entry(
    "**One Escape closes only the top layer.** A `Select`, a `Popover` (opened by a click or a "
    "hover), a menu, a submenu, a `Command` list and a `Tooltip` now mark the key handled before "
    "any `window` listener on the page hears it, so a page panel that closes on an unhandled "
    "Escape stays open, and a tooltip over a popover closes alone.")
DIALOG = entry(
    "**A glass `Dialog` over a light page reads.** It is frosted halfway toward the card, so its "
    "words read 8:1 and its muted line 5.3:1, where they read 3.4:1 and 1.3:1. With more contrast "
    "requested it firms further, and with reduced transparency or forced colours it is opaque. "
    "Dark is unchanged.")
replace_once(
    "### Dialog, sheets and overlays\n\n- **A tooltip stands above a popover, a Dialog and a toast.** `--z-tooltip` moves to 170,\n"
    "  and a site element set on `var(--z-tooltip)` moves with it.\n",
    "### Dialog, sheets and overlays\n\n" + ESCAPE + "\n\n"
    "- **A tooltip stands above a popover, a Dialog and a toast.** `--z-tooltip` moves to 170,\n"
    "  and a site element set on `var(--z-tooltip)` moves with it.\n\n" + DIALOG + "\n",
)

# ── Focus rings, a new section before Reduced motion ──
RINGS = "\n\n".join(entry(t) for t in [
    "**A focus ring drawn as a faint shadow is an outline.** The rings that were drawn as a faint "
    "shadow (the `Slider`'s track and hue thumb, `SortableList`'s handle, `Timeline`'s marks, a "
    "selected `DataTable` card, a focused popover, the input bar and `DarkModeToggle`) are "
    "outlines now, so they show under forced colours and read at full strength. A selected "
    "`DataTable` card is marked inside its edge, by its border in `--focus-ring-color` and a band "
    "just inside it, so it still shows the keyboard ring when focused. A shadow layer that sat "
    "beside the ring stays. `--focus-ring-shadow`, `--shadow-focus-ring` and `--dock-ring` are "
    "still defined for sites that read them.",
    "**A `PagerDots` dot's focus ring is round,** where it drew a square around the dot, and a "
    "`Timeline` mark is round before it is focused, so focus no longer changes its shape.",
    "**Glass's focus rings are drawn in `--focus-ring-color` at full strength.** Before, most "
    "mixed the page's ink at 48 % and read about 2.6:1 to 3:1; now they read 3:1 and up on "
    "paper, cards, tinted cards and glass in both schemes, and 8.5:1 and up in light. A site "
    "that sets `--focus-ring-color` now colours them, the dock's included; in light the default "
    "is the same ink as before, and in dark it is the token's mid-tone. Three rings keep their "
    "own ink: the `.input-pill` class's, still a faint shadow; the music staff's window, in the "
    "staff's accent; and the Blob's painted ring.",
    "**A tab's and a scroller's focus ring show whole.** `SegmentedTabs` draws its focus ring "
    "just inside the focused tab, where the strip's edge used to cut it, and `FadingScroll` draws "
    "its ring inside the scroll port, clear of its fade. After a `Select`'s option is picked "
    "with a pointer, focus returns to the trigger without a keyboard ring; a key pressed in the "
    "list brings the ring back. A Select opened from a dock trigger does the same.",
    "**Every focus ring fades in and out,** where it appeared and vanished in one frame: most "
    "over 100 ms, a `Switch`'s, `Checkbox`'s or `Radio`'s face over 120 or 200 ms, and a field on "
    "its own spring. It still fades with reduced motion on, since a fade moves nothing. Under "
    "forced colours a ring appears at once, in the system colour. In a `Select` or menu opened "
    "with a pointer, the focused row rests with a clear ring, so the first key fades it in. The "
    "dock's ring and the Blob's ring are unchanged and still appear at once.",
    "**Under forced colours a `Button` disabled with `aria-disabled` shows as disabled** "
    "(GrayText), as a natively disabled one does, and the rings that lacked a forced-colours "
    "colour take Highlight. A focused tab's ring steps inside the selected tab's forced edge so "
    "both show.",
])
replace_once("\n### Reduced motion\n", "\n### Focus rings\n\n" + RINGS + "\n\n### Reduced motion\n")

# ── Reduced motion ──
replace_once(
    "Under reduced motion most changes now fade in place, over 150 ms at most, and nothing travels,\n"
    "grows or blurs. A few still change in one frame: glass's view transitions, a CardHeader's title\n"
    "and a Switch's thumb. A later release fades them.\n",
    para("Under reduced motion most changes now fade in place, over 150 ms at most, and nothing "
         "travels, grows or blurs. A few still change in one frame: glass's view transitions, a "
         "CardHeader's title, a Switch's thumb as it slides and a text Button's hover underline. "
         "A later release fades them.") + "\n",
)
RM = "\n\n".join(entry(t) for t in [
    "**A `Button`'s fill and words fade.** With reduced motion on they fade over 120 ms as they "
    "change, as the other controls' do, where they changed in one frame: its hover, its press, a "
    "toggle's on fill and a quiet Button's words. Its press still keeps its size, and a primary "
    "or secondary Button's press shows as a clear step in its fill, from the hover and, on a "
    "touch screen, from rest. A primary with its own fill (`--glass-capsule-fill`) steps that "
    "fill.",
    "**A `Chip`'s fill and ink, and a selected Chip's light, fade.** Under reduced motion they "
    "changed in one frame; they now fade over 120 ms.",
])
replace_once("\n- **An `ExpandableContainer` fades in at home.**",
             "\n" + RM + "\n\n- **An `ExpandableContainer` fades in at home.**")

# ── Controls ──
CHIPS = "\n\n".join(entry(t) for t in [
    "**In light a `Chip` rests on the quiet glass with no lift,** closer to the dark Chip, and its "
    "words read 4.6:1 on a card. An icon Chip's glyph fills its box at every size, where at the "
    "larger sizes it was squeezed to a sliver. A static Chip with a `tone` paints its tone; a Chip "
    "a person can press still shows its tone only as its selected band.",
    "**A selected `Chip` is lit evenly from end to end.** The light over a selected Chip was "
    "brightest at its centre, so in dark a long Chip read brighter in its middle than at its "
    "ends. It is now one even wash, on a pill, a cell and an icon Chip of any length, and it "
    "still fades in and out just after the fill. In light it keeps the strength its centre had "
    "and lies inside the Chip's rim, so a selected Chip is white inside a rim that reads whole. "
    "In dark it is a quarter of the band and covers the rim, whose lit edge stays, so the words "
    "read 4.5:1 or more with no tone and with a tone as light as a pale green or amber (oklch "
    "lightness 0.85), where at the centre's strength they read 3.1 to 3.8:1.",
    "**A disabled `Switch` looks disabled.** Its thumb fades and loses its lift, and its off "
    "track fades, so it no longer looks live; the change eases both ways. An unchecked disabled "
    "`Checkbox`'s box fades the same way.",
    "**A quiet `Button` with `aria-pressed=\"true\"` shows a fill in its tone,** so a toggle that "
    "is on looks on, and it still answers a pointer and a press with a step past that fill. A "
    "disabled one keeps the fill and draws the disabled words. A `DataTable` sort header answers "
    "a mouse with a fill and full-strength words.",
    "**`Badge`'s default `md` size is 4 px taller (28 px),** so it no longer draws the same box as "
    "`sm` on a wide window.",
    "**Disabled, destructive and muted words read.** A disabled `Button`'s words, "
    "`LabeledField`'s description in light and a `Slider`'s marks are darker, each reaching the "
    "contrast its kind needs. A destructive quiet or text Button's words in light are drawn 30 % "
    "toward the page's ink, and read 5.1:1 and up at rest on a page or a card. A quiet Button's "
    "words step toward the page's ink while it is hovered, held or on, as a neutral one's muted "
    "words step to the full ink, and a touch screen's press now takes that step too; a "
    "destructive one's words go to 50 % in light and 30 % in dark, so they read 4.8:1 and up "
    "over the fill under them, on a page or a card, in both schemes. A selected Chip's words lie "
    "above its glow, which washed them to about 3:1 in light; they take the tone's ink in light "
    "and the page's ink in dark.",
])
replace_once(
    "  `role=\"status\"`. A role that names a control (`button`, `checkbox`, `combobox`, `tab`\n"
    "  and the like) is still dropped.\n",
    "  `role=\"status\"`. A role that names a control (`button`, `checkbox`, `combobox`, `tab`\n"
    "  and the like) is still dropped.\n\n" + CHIPS + "\n",
)
THUMB = entry(
    "**On a touch screen every `Slider` thumb is a 44 px target.** Its target is 44 px wide and "
    "as tall as the slider at every point of its travel, a range's ends included, and its painted "
    "size is unchanged. When a range's two ends sit close, a tap goes to the nearer one.")
replace_once(
    "- **A finger's tap leaves no hover paint on a `Slider`.** On a screen that both hovers\n"
    "  and takes touch, the hover returns once a mouse or pen moves over it.\n",
    "- **A finger's tap leaves no hover paint on a `Slider`.** On a screen that both hovers\n"
    "  and takes touch, the hover returns once a mouse or pen moves over it.\n\n" + THUMB + "\n",
)

open(p, "w").write(sec + sep + tail)
print("ok")
