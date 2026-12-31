The dock's commit: cb37ffb674f05fe2ef4047bdd4057596ae0b75a6 on release/12.0.0-dock, version 12.0.0-dock.3, not pushed, tagged or published.
The patches, in `rows/`, in order:
11.6.0: grow-1150.patch cae0a4cbecf6dcb8522053da13ca762e3b3e5dcd7a7f5fb6edb189de25d5991c, family-1160.patch 5d5e6db1e3a10c551d471aef1ec9c6f02a019f2a5cd081f7a8ba4c1e78c34319, changelog-1160.patch bfed2fdce6c4e7da408e9bf1efcdd0927f4b430d304322df430ba33969c70607
v11.5.0: grow-1150.patch (the same file), family.patch 8bff9cc67e83929ef9ddaf94a1526e74039694c5dcc2b2c974b31c2a601f8dca
12.0.0-dock.2, already committed: grow-dock.patch b72f197bfc33505e77ca7b558370942bdde277b05e666159a1e4b4004bbfe54c, family-dock.patch ffba6a91077894a9a53030e77ce6069d0b169a10a2413550ccb3dab4d3a358ad

# The growing, closed: build, round 2

2026-12-31 15:32 EST. Build seat, claude-opus-5-6 by its own system identity. It cures the one blocking item of `critique.md`, Round 3.

**A short menu from a button at its left had its line 20 px to the right of its glass.** `go()` in `GrowPlate.vue` moved the close to the button's side and measured the trip in one task. The move takes 20 px off the name's padding, and it was drawn only afterwards, so the line was cut for a plate 150 wide that then stood at 130. `go()` now waits for that draw (`await nextTick()`, in the same frame), and stops if the menu was closed meanwhile.

| | Before (`critic/r3/side.log`) | After (`r4/side.log`) |
|---|---|---|
| Early in the opening | 31 ms: glass 114.3, line 134.1 | 28 ms: glass 118.3, line 118.1 |
| Later | 248 ms: glass 130.2, line 150 | 245 ms: glass 130.2, line 130.0 |
| Most apart in any of 86 frames | not taken | 0.19 px |

- Read on the packed 12.0.0-dock.3 of the new head, in Chromium's GPU lane at 1440: `node r4/side.mjs`. Films at a fifth of the speed, out and back: `r4/z-white.png`, `r4/z-dark.png`. One outline, on the glass, in every frame looked at. A press on the close picks nothing, and Escape right after the press leaves nothing behind.
- A unit test holds it (`grow.contract.test.ts`, "draws the head as it stands before the trip is measured"). It fails with the wait taken out: "end" where "start" is expected.
- `GrowPlate.vue` is the same bytes on 11.5.0, 11.6.0 and the dock. `grow-1150.patch`, `grow-dock.patch` and `changelog-1160.patch` are cut again; the three family patches are unchanged. All apply with `-F0` and no reject on clean trees of 5fd06aea8, 551e81916 and a558b6453.
- On `release/12.0.0-dock`, two commits on top: 3c262f8b9 (the cure, its test, one CHANGELOG sentence) and cb37ffb67 (the bundle ratchet, 3494569 to 3494628, by `last.sh`). `last.sh dock3-2` (`r3/last-2.log`): types, build, demo and units exit 0, 3531 of 3531, four of them expected failures; verify passes after the ratchet.
- CHANGELOG said of a Dialog "Its title comes first". At 390 the critic read only part of the title at first, so it now says "It opens from its title down". The behaviour at 390 is as it was.
- `ready/index.html` was built again and is the same bytes: it has no menu in it. The menus are in `ready/menu.html`, the packed build; "Tools" at the left is the one cured. `?theme=white` gives it in white.

Not read in this round: WebKit (the film of 15:03 is of the Menu panel, whose plate has no head and skips the wait), 390, and right to left for this menu; the whole suites on 11.5.0 and 11.6.0. The critic's other notes, not blocking, are open: the glyph 10 px off the centre in a trigger that keeps its chevron, and the focus ring that comes up before the plate has left the button.

# Round 1

2026-12-31 15:04 EST. Build seat, claude-opus-5-6 by its own system identity. `rows/ORDER.md` is for the lane that joins 11.6.0. `ready/index.html` is made again and is the page to show; its Ground switch has Dark.

## 1. The rest of glass

`grow.ts`, `grow.css`, `GrowPlate.vue`, `grow-host.ts` and `grow-away.ts` are the same bytes on 11.5.0 and in the new dock (`tools/rows.sh` compares them).

| Asked | Done | Read |
|---|---|---|
| In dark a Dialog or a Sheet is half clear while it grows | The plate no longer thins itself to match the button's ground (`matched` is gone from `grow-away.ts`). It is whole as its cut opens | Dialog, 1440: 0.68 at 25 ms, where it stands 21 px past its first box, and whole at 38 ms; the way back the same (`r3/film.log`). Sheet, row, and 390 alike |
| No words on the page's words | What the plate holds waits until the pressed thing's words are at a tenth (`says`) | `r3/b-dialog-zoom.png`; before that edit both were faintly there, `r3/a-dialog-zoom.png`. A unit test holds it |
| The title first, at 1440 | A Dialog is carried by its head, as a side Sheet was (`heads` in `DialogContent.vue`) | "Delete this view?" and the row's "Edgecombe" are the first words, `r3/a-dialog.png`, `r3/w-all.png` |
| A Select loses its value at a fifth of the speed | The hold follows the speed (the dock lane's cure), and a list that leaves early ends its trip (`left` in `select/grow.ts`) | "2023" is back at a fifth, and with the list taken away 300 ms into the close (`r3/film2.log`) |
| WebKit in dark | | Dialog, Sheet, row, Select and card, out and back at a fifth, 1440: `r3/w-all.png`. Nothing left behind (`r3/wk.log`) |
| Right to left | No change needed | Select, Dialog and Sheet in Chromium: `r3/c-rtl.png`, `r3/c-rtl-select.png` |
| The suites | | command, dialog, expandable-container, menu, popover, select, sheet and grow: 439 pass on 11.5.0, 418 on the new dock |

**A theme pressed in an open panel:** the glass now turns in one frame with the words. The turn is read where it is written, on the root or on `body`, and fills and inks in the panel that ease by themselves are ended there. Easing both would have passed them through one grey. No empty frame, White to Dark and back: `r3/a-theme-dark.png`, `r3/a-theme-white.png`. A turn by the system's own setting, or on a box further in, is still a frame late.

**Changed besides:** a trip ends when its box is there (`arrival` in `grow.ts`, which the menu already did). The Dialog and the Sheet stayed in the page after that, with the page's scroll held. The Select's copy of its value is `.grow-value`; its old name, `.grow-held`, is a part of the menu's plate now.

## 2. 12.0.0-dock.3

Five commits over a558b6453, by explicit path, none amended: the menu, the family, the version with CHANGELOG and MIGRATION, the bundle ratchet by `last.sh` (3427331 to 3494569), and the boot ceiling (562 to 588 KiB).

- The family is in. Four hunks were placed by hand (`tools/dock-hand.py`), and the five parts were filmed on that tree in Chromium, dark (`r3/d-all.png`).
- `last.sh dock3-1` (`r3/last-1.log`): types, build, demo pass; verify passes after the ratchet; units 3529 of 3530, four of them expected failures. The one was the boot ceiling: the demo's boot is 601,175 B, 26,697 more. The ceiling follows it, and that file passes, 14 of 14. The whole suite was run again in round 2 and passes.
- **WebKit, the packed build,** in a site made from MIGRATION's own lines (`site12/`), dark, 390, springs three times slower: dock 314 16 374 76, panel 16 16 374 781, the close on the bars' centre, focus to the close and back to Menu, no console line, round out and back (`r3/w-menu.png`, `r3/menu-film.log`).
- `grow` is written by the site there too. `dock/grow-1231/RULINGS.md`, 3, has a dock's trigger grow unasked in 12.0.0; that is not in this prerelease.

## Not read

A phone's Safari or a finger; Reduce Motion, forced colours and the turned-in-flight trips in a browser after these edits (the unit tests cover the turns); a card right to left; the theme press in WebKit; frame times.
