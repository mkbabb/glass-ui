#!/usr/bin/env python3
"""changelog.py <CHANGELOG.md>: 11.2.1's section takes the capsule fission's and the dock
lane's lines, from each lane's "For the changelog", with the rulings' corrections:
- the capsule's folded posture heads the defaults list and the Dock section;
- the capsule takes any number of seats (11.2.0's published section stays as published);
- a press between seats is held only where it can do nothing but move focus, and a press
  in a capsule's or a persistent region's padding still moves focus to the page;
- the pager-dots and LabeledSwitch rows go under Controls."""
import sys

p = sys.argv[1]
s = open(p).read()
head, sep, rest = s.partition("## 11.2.0")
assert sep and head.startswith("# Changelog\n\n## 11.2.1")


def edit(old, new):
    global head
    assert head.count(old) == 1, old[:70]
    head = head.replace(old, new)


# The defaults list: the capsule first, then the dock's other changed defaults.
edit(
    """has its own entry below:

- a dock that a hover or focus opened waits""",
    """has its own entry below:

- a folded dock hides its `#capsule`, which buds from the dock's trailing end as it
  opens and merges back as it folds, and a dock with a capsule needs a folded face of
  its own;
- a mouse press between a dock's seats leaves focus where it was, an open dock folds
  when a press goes into a frame on the page, a finger resting on a dock's control holds
  it open, and on a touch screen tab seats, layer tabs and a dock-size theme toggle are
  44px;
- a dock that a hover or focus opened waits""",
)

DOCK = """### Dock

- **A folded dock hides its capsule, which parts from the dock as it opens.** Folded,
  `GlassDock`'s `#capsule` slot takes no room in the dock, and its seats are hidden and
  out of the tab order and the accessibility tree. On an expand the capsule buds from the
  dock's trailing end: its corners round and its gap opens as the dock grows, and its
  seats come in as it parts. A fold runs the same way back, and a reversal continues from
  where the dock is. With Reduce Motion on, the capsule's seats fade in where they land
  and out where they stood. A popover, menu or tooltip opened from a capsule seat closes
  as the dock folds, as one opened from a run seat does; a browser popover
  (`popovertarget`) on a capsule seat is the page's to hold open or hide. Focus on a
  capsule seat, or inside what it opened, moves to the folded face, and Escape on a
  capsule seat folds the dock and moves focus there. A capsule seat pressed as the dock
  folds keeps its click, as a run seat does. The capsule holds any number of seats; where
  the run and the capsule outgrow the open dock, the run gives way and scrolls. A dock
  with a capsule needs a folded face of its own: a `collapsed` face or a persistent seat.
  The capsule alone no longer puts `data-persistent` on the root.

- **A capsule dock keeps its own corners under a site's corner.** A `border-radius` set
  on `.glass-dock` stays on the dock's root. The dock's own plate and the capsule's plate
  take the dock's corner at rest, folded and through the morph, for every shape, so the
  seam end stays round where a 999px host corner made it square. A rounded or card
  capsule dock no longer steps its corners in one frame as it folds and opens, while its
  seats fit or its run sits at its start: on a card the capsule buds from the corner the
  folded dock shows. Its stylesheet is smaller too: its plate runs the dock's own cut-cap
  keyframes.

- **A mouse press between the seats of a dock's run or a layer's face leaves focus where
  it was.** Before, it focused the run or the layer's face, and a key after it drew a
  ring around the whole run. A press on text the browser edits in the dock still puts the
  caret there. Only a press that can do nothing but move focus is held: a middle press,
  which starts autoscroll on some systems, a press on or inside a draggable element, an
  image or a link, and a press on text a site lets the reader select keep their
  defaults, so a drag or a selection that starts between seats still starts. A press in
  the padding of a capsule or a persistent region still moves focus to the page, as
  before. A keyboard user's focus on the run, where no seat can take it, keeps its ring.

- **An open dock folds when a press goes into a frame on the page** (a map, a video, an
  embed): after a tap on a touch screen, and after a mouse press on a dock that opens on
  press. A frame inside a shadow root counts too.

- **A finger resting on an open dock's control holds the dock open**, as a resting mouse
  does. After the lift the dock behaves as after any tap.

- **On a touch screen, tab seats, layer tabs and a dock-size theme toggle are 44px**, as
  the dock's other controls are. Tab seats were 38px, layer tabs 28px, and the toggle
  outside a dock 40px.

- **`data-reserve` passes presses through only on an element that holds a dock.** A
  page's own `data-reserve` elsewhere keeps its presses.

- **Dock separators have round ends, and a tab seat's icon stands 4px off its word.**

- **A dock no longer waits on `document.fonts.ready` where a ResizeObserver runs**, which
  saves forced layouts in Chromium after web fonts land.

- **A dock waits by how long you used it.**"""
edit("""### Dock

- **A dock waits by how long you used it.**""", DOCK)

# Controls: the two rows that are not the dock's.
edit(
    """- **`PagerDots`' window slide carries each dot on from where it is drawn,**""",
    """- **A bare `PagerDots` rail whose parent squeezes it draws its end dot whole.**

- **A `LabeledSwitch` no longer reads its label's text while it mounts**, a read that
  laid out the page. Its accessible name is unchanged.

- **`PagerDots`' window slide carries each dot on from where it is drawn,**""",
)
open(p, "w").write(head + sep + rest)
