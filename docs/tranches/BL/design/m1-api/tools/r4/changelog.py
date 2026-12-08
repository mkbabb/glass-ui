# The round-4 CHANGELOG lines, applied to the 11.3.0 section in the file given (the tree's
# CHANGELOG.md, or the record's CHANGELOG-11.3.0.md).
import sys
p = sys.argv[1]
s = open(p).read()
rep = [
("""  query changes, a row that stays glides to its new place, a row or the empty row that
  arrives or leaves fades, and the list's height eases between the two. Under Reduce Motion
  nothing travels: a row whose place changes fades out where it was and in where it lands.
""",
"""  query changes, a row that stays glides to its new place, and a row or the empty row that
  arrives or leaves fades. A list that shrinks keeps its height until what leaves has
  faded, then eases to the new one, so no fade is cut by its edge. Under Reduce Motion
  nothing travels: a row whose place changes fades out where it was and in where it lands,
  and a list takes its new height once what leaves has faded.
"""),
("""  (80 %). A weight changed on an open modal cross-fades, under Reduce Motion too. In
  light, the strong scrim firms a glass Dialog's or Sheet's plate, as a request for more
  contrast does, so its words and muted lines keep the text contrast floor. The content
  carries its weight as `data-scrim`. Its type, `DialogScrim`, is on `/dialog` and the
  package root.
""",
"""  (80 %). In light, the strong scrim firms a glass Dialog's or Sheet's plate, as a request
  for more contrast does, so its words and muted lines keep the text contrast floor. A
  weight changed on an open modal cross-fades the scrim, and the plate fades to its new
  level and ink on the same clock, under Reduce Motion too. A modal's content carries its
  weight as `data-scrim`; a non-modal surface has no scrim, and `scrim` changes nothing on
  it. Its type, `DialogScrim`, is on `/dialog` and the package root.
"""),
("""  renders a title only a screen reader reads, and labels the surface by it, for a surface
  that shows no `DialogTitle`.
""",
"""  renders a title only a screen reader reads, and labels the surface by it, for a surface
  that shows no `DialogTitle`. Given beside a `DialogTitle`, the dev build warns.
"""),
("""- **`TooltipContent` takes `collisionPadding`** (default 16, the edge a menu, a select
  and a popover keep), one number or one per side, and **`reference`**: an element or a
  virtual element to place the hint against instead of a trigger, as `PopoverContent`
  does.
""",
"""- **`TooltipContent` takes `collisionPadding`** (default 16, the edge a menu, a select
  and a popover keep), one number or one per side. It also declares **`reference`**, an
  element or a virtual element to place the hint against instead of a trigger, as
  `PopoverContent` does. A `reference` passed before already reached the placement and
  placed the hint the same way; the prop's type and its README line are what is new.
"""),
]
for a, b in rep:
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b)
open(p, "w").write(s)
