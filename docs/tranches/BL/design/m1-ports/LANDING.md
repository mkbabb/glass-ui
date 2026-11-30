# The M1 ports: the landing

Seat: claude-opus-5-5, BUILD round 1, 2026-11-29. Base: release/11.1.2 at `980ecba68`, its head when the round started; release/11.2.0 is cut from it at the Nov 30 18:00 freeze, and round 2 rebases on that. Specular landed during the round (`697e7b750`); every patch below applies on it unchanged. The roots and readings are in `ROOT.md`; what each site sees is in `SITES.md`.

Each row is its own patch, cut from one tree, so any part of the list can land. The six base patches apply together in any order on the base. M-9 and M-10 were cut apart on purpose: they declare their props in different places so they never share a hunk. A patch named `.over-X` is the same row cut over another lane's patch, for when that lane lands first.

## Patches

The `Stacks with` column says which other patches each row has been checked with.

| Patch (sha256) | Row | State | Stacks with |
| --- | --- | --- | --- |
| `M-8.patch` (ae5112f9) | StillConstellation and `StillPoint`. The falloff law is shared with the live lattice. | ready to land | Applies on the base and on every stack read here. No other lane touches `constellation/`. |
| `M-9.patch` (a76ba4fe) | GlassDock `run="plain"` | ready to land on the base. Over dock-frames, use `M-9.over-dock-frames.patch` (a05aac34). | Ports' 51 (`run.css`): applies over it as it stands, and the dock suites pass on ports' stack with all rows. Dock-frames' `cure-11.1.2.patch` (ed2e5cf3): the plain cut misses on `GlassDock.vue` context, so the over-cut is a three-way merge of the same lines, with dock suites green. M-10, in either order. The dock lane's GlassDock rows: round 3. |
| `M-10.patch` (27f92f2a) | GlassDock `hoverIntent` | ready to land on the base. Over M-13, use `M-10.over-M-13.patch` (fb37c3d7). Over dock-frames, use `M-10.over-dock-frames.patch` (3c4c7bb1). | m1-asks' `M-13.patch` (4c922473): the timer moved into `startHoverIntent`, so the over-cut replaces `HOVER_INTENT_MS` in that one line. The same cut applies on the round's newer `M-13.patch.new` (1c76015e), with dock suites green on both. Dock-frames: three-way, dock suites green. M-9, in either order, and M-9 with M-10 over dock-frames (35 files green). |
| `M-11.patch` (81e0ae53) | ExpandableContainer `origin`, `@settle`, `data-phase`, `moved`, and the shared `_shared/overlay/origin.ts` | ready to land after the atlas minor | atlas-minor's `cure.patch` (d8b0a0e3): built over it, because it moves that patch's origin reader and frame into the shared module and edits its `dialog-attrs.test.ts` origin case. It does not apply without it. Its `expandable-container/` files apply over dock-frames, which changes only the scrim's clock there. If the atlas minor's `DialogContent.vue` changes in its next round, this patch's three `DialogContent.vue` hunks are rebased onto it. |
| `M-12.patch` (f1c29cb9) | The Command field, the palette at 18dvh, the empty row | ready to land on the base. Over ports' 45, use `M-12.over-ports-45.patch` (6861df85). | Ports' 45 (`CommandInput.vue`): the template meets 45's comment and its `data-control-target`; the over-cut keeps both. The atlas minor (`DialogContent.vue`): applies over it and under M-11. Ports' `2d263a48c` is in the base as `c61bad04b`. |
| (none) | M-12's held height while open (atlas's G8: the plate eases its height as the rows change) | routed: it rests on a height follower that 11.1.2 does not have, held behind a layout-cost reading (at most 0.94 ms at 4x in Chromium, at most one frame in ten over 20 ms in WebKit). The height through the exit already holds on 11.1.2 (ROOT.md M-12). Built in round 2 if the follower lands; otherwise it rides the minor that ships the follower. | the follower's patch |
| `M-25.patch` (fabed510) | PagerDots names each dot from `slideLabel` in a Tooltip. The Tooltip takes the family's 16 px collision padding. | ready to land | Ports' 54 and 57 (`PagerDots.vue`): applies over both as they stand. Also applies over dock-frames and on `697e7b750`. |

"Ready to land" means every witness in ROOT.md reads RED on the base and GREEN on the row in Chromium and in Playwright WebKit, and the unit suites for the row pass alone and on the stacks named. None of these patches has been read by a critic yet; round 1's critic reads them next.

## Landing order

1. On release/11.2.0, after the atlas minor (its `cure.patch`, round 5 or 6) and ports' early five.
2. Then M-8, M-9, M-10, M-11, M-12 and M-25, in that order. Any order works except that M-11 follows the atlas minor.
3. Over dock-frames, M-9 and M-10 take their `.over-dock-frames` cuts. Over ports' 45, M-12 takes its over-45 cut. Over M-13, M-10 takes its over-M-13 cut.
4. Where two lanes land, for example M-13 and dock-frames, M-10 is cut once more over both, from the tree's branches. That is a one-line change in `useDockState.ts` and the three-way merge in `GlassDock.vue`.

## Stack checks

Each check is `git apply --check` on a branch of the tree that carries the other patch as read:

| Over | M-8 | M-9 | M-10 | M-11 | M-12 | M-25 |
| --- | --- | --- | --- | --- | --- | --- |
| base `980ecba68` | ok | ok | ok | needs atlas minor | ok | ok |
| `697e7b750` (specular) | ok | ok | ok | atlas minor ok on it | ok | ok |
| atlas minor `d8b0a0e3` | ok | ok | ok | built over it | ok | ok |
| atlas minor + M-11 | ok | ok | ok | — | ok | ok |
| ports 45, 51, 53, 54, 57 | ok | ok | ok | needs atlas minor | over-45 cut | ok |
| dock-frames `ed2e5cf3` | ok | over-cut | over-cut | its container files ok | ok | ok |
| m1-asks `M-13.patch` | ok | ok | over-cut | — | ok | ok |

The atlas minor does not apply over dock-frames as it stands (`exitClock.ts`, `useSpringMount.ts`), which is that lane's own rebase.

## For the 11.2.0 CHANGELOG

- New: `StillConstellation` and the type `StillPoint` on `/constellation`. They draw a still constellation from your own points as one SVG, with no canvas and no frame loop.
- New: GlassDock `run="plain"`. The run lays its seats out as a plain row that never scrolls, so no layer of the dock is a scroll container, and a swipe that starts on the dock moves the page.
- New: GlassDock `hoverIntent` sets the hover's wait in ms (default 60).
- New: ExpandableContainer `origin`, `moved`, `@settle` and `data-phase`.
  - With `origin`, the panel grows from that element or rect and returns to it, by the same rule a Dialog's `origin` uses.
  - `moved` lets content that redraws at its new size finish before the panel comes in.
  - `@settle` fires once per open and per close, when the motion has finished.
- Changed: an inline CommandInput is now a field, on the Select trigger's look: its paper, rim, height and rounded ends. In a CommandDialog the search row is the palette's header.
- Changed: the command palette hangs from 18% of the screen's height instead of centring, so its field stays put as the results change.
- Changed: inline, "no results" is a quiet caption at the field's text inset instead of a centred block.
- Changed: a Dialog's centring is in its stylesheet rather than in utility classes, so a class that places the dialog always wins.
- Changed: PagerDots with `slideLabel` names each dot in a tooltip and reads "<name>, n of N". A touch or pen press held half a second shows the name without selecting.
- Changed: tooltips keep 16 px from the screen's edge, as menus and popovers do.

## WebKit

Playwright WebKit read every witness the same as Chromium: RED on the base and on the atlas minor, GREEN on the six rows, at 1440 and 390, light and dark, with Reduce Motion on the motion cells (`readings/webkit-table.txt`; the numbers are in ROOT.md). Its 390 long press is dispatched pointer events, since it has no touch-down input. So "ready to land" holds in both engines.
