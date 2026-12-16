#!/usr/bin/env python3
"""changelog.py <release worktree> <date>: the 11.3.1 section. The dock row wrote the heading,
the opening line and the Dock section; this dates the heading and puts the WCAG lane's two
blocks (design/wcag-1131/CHANGELOG-11.3.1.md) in their places, as the lane's closing ruling
corrects them: N2's "4.6:1 or more" in light, and the press step under Reduce Motion that the
landing built. 11.3.0's section stays as published."""
import pathlib
import sys

W, date = pathlib.Path(sys.argv[1]), sys.argv[2]
p = W / "CHANGELOG.md"
s = p.read_text()

head = "## 11.3.1 — unreleased\n\nA patch on 11.3.0. Nothing is removed or renamed.\n\n### Dock\n"
assert s.count(head) == 1

summary = """These defaults change how a page looks without you doing anything, and each has its own
entry below:

- the selected segment of `SegmentedTabs` draws a darker edge where it drew a lit rim;
- a `DataTable`'s header row and its card labels draw a darker muted ink, on desktop
  tables as well as phone cards;
- a field's placeholder draws the muted ink made for the field's fill;
- in light, the error red is darker, as text and as a fill;
- a destructive `Button` in a glass emphasis draws its words in your page's ink in light,
  and in a lighter red in dark;
- in light, a glass Dialog draws its error red darker still, over a red you set.
"""

colour = """### Colour and contrast

- **The selected segment shows without colour.** The selected pill of a `SegmentedTabs`
  stood off its track by its fill alone, 1.0:1 to 1.6:1. Its 1 px rim, a light top line
  and a shaded bottom one, is now one edge drawn from `--foreground`: at the 3:1 rung a
  checkbox's edge uses in dark, and a darker share in light, where a glass Dialog's plate
  is darker than the page. It stands at 3.3:1 or more against the track in light and
  4.0:1 or more in dark, on the page, a card and a glass Dialog. The pill keeps its size,
  its label and its motion. The underline variant is unchanged.
- **Table headers and card labels are darker.** A `DataTable`'s header cells and the field
  labels on its phone cards draw the strong muted ink, where they drew the muted ink. The
  header read 4.27:1 on glass's own page and a card's labels 4.03:1 on a tinted page; they
  now read 6.48:1 and 5.43:1 there. The header row is the desktop table's as well, so
  desktop table headers darken slightly too. A column's `headerClass` still sets its
  header's colour, and a stylesheet rule of yours on the header cells still wins, so a
  header you colour yourself keeps your colour.
- **Placeholders read on the field's fill.** The placeholder of `Input`, `Textarea` and
  `NumberField` draws `--on-glass-muted`, the muted ink made for the field's fill, where
  it drew the muted ink of the surface around the field. It reads 5.6:1 in light and
  6.0:1 in dark, resting, hovered and focused, where it read as low as 4.35:1. If you set
  `--on-glass-muted`, your placeholders now draw it. A `Command` whose input is a field (a
  `Command` outside a `CommandDialog`) sits on a see-through fill, so its placeholder
  draws the strong muted ink of the surface under it: 4.2:1 becomes 6.4:1 on the light
  page. A `CommandDialog`'s input is unchanged.
- **The error red is darker in light.** `--destructive` in light is
  `oklch(0.48 0.19 27.5)`, the same hue a step darker than `hsl(0 72% 50%)`. A field's
  error line read 3.6:1 on a glass card and 3.3:1 in a popover; it now reads 4.6:1 or more
  on the page, a card and a popover, on glass's paper and on a warm cream one. Everything
  glass draws in the red darkens with it: the destructive `Badge`'s fill, whose cream
  label goes from 4.7:1 to 6.9:1; the glyph of a destructive `Alert`; the tint, rim and
  glyph of a destructive `Toast`; the plate and edge of a destructive `Button`; and the
  red words of a quiet or text `Button`. The dark red is unchanged. If you set
  `--destructive` yourself, this entry does not reach you.
- **A destructive glass Button's words are legible on its plate.** A destructive
  `Button` in the secondary (the default) or primary emphasis drew its words in the red
  over a plate tinted with the same red: 1.4:1 to 3.3:1 in light and as low as 3.6:1 in
  dark once hovered. Its words now draw your page's ink in light, and in dark the red 30%
  of the way to that ink, the colour a quiet destructive `Button` already draws while
  hovered. Under Reduce Motion a press steps the plate rather than squishing the Button,
  and the words held down step with it: in light your page's ink 45% of the way to black,
  in dark the red 60% of the way to your ink. They read 4.6:1 or more in light and 4.5:1
  or more in dark, at rest, hovered and held down, on the page, a card and a glass Dialog,
  at glass's own veil; a deeper `--glass-veil-base` darkens the plate under them. The
  plate and its edge keep the red. The quiet, text and chromeless emphases are unchanged.
- **A light glass Dialog seats its own error red.** The light glass Dialog's plate sits
  over the scrim, so it is darker than the page, and it already seats a deeper muted ink.
  It now seats the error red beside it, `oklch(0.36 0.13 27.5)`, so an error line in a
  light Dialog reads 5.4:1 or more, where it read 2.3:1. The firm plate a Select or a dock
  menu takes at phone width does the same. The red is set on the Dialog itself, so it also
  stands over a `--destructive` you set on your root; to keep yours there, set it on
  `[data-slot="dialog-content"]` as well.

"""

new_head = (
    f"## 11.3.1 — {date}\n\nA patch on 11.3.0. Nothing is removed or renamed.\n\n"
    + summary
    + "\n"
    + colour
    + "### Dock\n"
)
s = s.replace(head, new_head)
p.write_text(s)
print("11.3.1 section written, dated", date)
