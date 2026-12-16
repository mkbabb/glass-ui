#!/usr/bin/env python3
"""b2-text.py <release worktree>: the dock row's B2 wording (mix-crash-1131's closing ruling,
item 1). "Holds a mix" also names a relative colour of currentcolor and a light-dark() whose
arms hold a mix; the ink sentence names a root --foreground of either form."""
import pathlib
import sys

W = pathlib.Path(sys.argv[1])


def rep(path, old, new):
    p = W / path
    s = p.read_text()
    assert s.count(old) == 1, (path, old[:70])
    p.write_text(s.replace(old, new))


rep(
    "CHANGELOG.md",
    """  2311), the page crashes when both colours hold a `color-mix()` or `currentcolor`, on
  load or at a theme turn that makes them so. A registered `<color>` or a relative colour
  made from a mix holds one. Glass writes its two rings as relative colours of the root's
  `--foreground`, so a root `--foreground` that is a `color-mix()` makes both rings mixes,
  and a live dock's page crashes there with neither knob set. Chromium and the WebKit
  builds of Playwright 1.60 and of 1.62 to 1.66 draw these pages.""",
    """  2311), the page crashes when both colours hold a `color-mix()` or `currentcolor`, on
  load or at a theme turn that makes them so. A colour holds one when it is one, or when
  it is a relative colour, a registered `<color>` or a `light-dark()` made from one: so
  `rgb(from currentcolor r g b / 0.5)` holds `currentcolor`, and a `light-dark()` holds a
  mix when either arm does. A `light-dark()` of plain colours holds neither. Glass writes
  its two rings as relative colours of the root's `--foreground`, so a root `--foreground`
  that holds a `color-mix()`, as a mix or a `light-dark()` of mixes does, makes both rings
  hold one, and a live dock's page crashes there with neither knob set. Chromium and the
  WebKit builds of Playwright 1.60 and of 1.62 to 1.66 draw these pages.""",
)
rep(
    "CHANGELOG.md",
    """  1.61, move them to 1.62 or later, or keep your root's `--foreground` free of a mix and
  at most one of the four colours a mix or `currentcolor`. The dock's README names the
  colours the edge mixes in each state.""",
    """  1.61, move them to 1.62 or later, or keep your root's `--foreground` free of a mix and
  at most one of the four colours holding a mix or `currentcolor`. The dock's README names
  the colours the edge mixes in each state.""",
)
rep(
    "src/components/dock/README.md",
    """`--glass-border-dock` alone. Glass writes both rings as relative colours of the root's
`--foreground`, so a root `--foreground` that is a `color-mix()` makes both of them mixes.
The WebKit build that Playwright 1.61.0 and 1.61.1 install crashes the page when both
colours the edge mixes hold a `color-mix()` or `currentcolor` (a registered `<color>` or a
relative colour made from a mix holds one); the builds of Playwright 1.60 and of 1.62 to
1.66 draw it.""",
    """`--glass-border-dock` alone. Glass writes both rings as relative colours of the root's
`--foreground`, so a root `--foreground` that holds a `color-mix()`, as a mix or a
`light-dark()` of mixes does, makes both of them hold one. The WebKit build that
Playwright 1.61.0 and 1.61.1 install (build 2311) crashes the page when both colours the
edge mixes hold a `color-mix()` or `currentcolor`. A colour holds one when it is one, or
when it is a relative colour, a registered `<color>` or a `light-dark()` made from one, so
`rgb(from currentcolor r g b / 0.5)` holds `currentcolor`; a `light-dark()` of plain
colours holds neither. The builds of Playwright 1.60 and of 1.62 to 1.66 draw it.""",
)
print("b2 text written")
