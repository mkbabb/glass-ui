# The M1 ports: the landing

Seat: claude-opus-5-5, BUILD round 3, 2026-12-02. Base: release/11.2.0 at `2ffa97b9e` (11.2.0-rc.2), its head when the round started and the head round 2's critic read. The roots and readings are in `ROOT.md`; what each site sees is in `SITES.md`.

Each row is its own patch, cut from one tree, so any part of the list can land. A patch named `.over-X` is the same row cut over another lane's patch, for when that lane lands first. M-11 is two patches: the container with the shared origin module, which needs nothing, and the Dialog's half, which follows atlas-minor's M-4.

## Patches

| Patch (sha256) | Row | State | Stacks with |
| --- | --- | --- | --- |
| `M-8.patch` (f8a045aa) | StillConstellation and `StillPoint`, inked by atlas's line's two rules; the falloff law shared with the live lattice | ready to land | Applies on rc.2 alone and in any order with the other five. No other lane touches `constellation/`. Round 3 changed one comment (the shared law no longer says the two registers draw one material). |
| `M-9.over-dock-frames.patch` (306cee2f, unchanged) | GlassDock `run="plain"` | ready to land | rc.2 carries dock-frames, so this is the cut that lands; `M-9.patch` (bdeefdbb) is for a tree without dock-frames and does not apply on rc.2. Applies before or after the dock-and-rail lane's `cure.patch` (f654aed3), the hover lane's `cure.patch` (5545b990) and `press-idle.patch` (5d5173cf), and M-10 in either order. |
| `M-10.over-dock-frames.patch` (3c4c7bb1, unchanged) | GlassDock `hoverIntent` | ready to land | The cut that lands on rc.2 (`M-10.patch`, 27f92f2a, needs a tree without dock-frames). m1-asks' `M-13.over-M-10.patch` (3b500563) lands after it. `M-10.over-M-13.patch` (e8daf603) is for the other order and does not apply over the current `M-13.patch`: stale, kept only as the record of that order. The hover lane's `cure.patch` does not apply after M-10 and M-13 (`useDockState.ts:66`), nor M-10 after it (`:534`); see "For the orchestrator". |
| `M-11.patch` (0d7f6460, unchanged) | ExpandableContainer `origin`, `@settle`, `data-phase`, `moved`; the shared `_shared/overlay/origin.ts` | ready to land | Needs nothing. Applies over and under atlas-minor's M-5 and `5-M-4.over-phone` and in any order with the other five. Round 3 changed only what SITES says of its close (R2-B1). |
| `M-11-dialog.patch` (310d8f8d, unchanged) | The Dialog reads the shared origin module | waits for M-4 (atlas-minor, in review); lands right after it | After `4-M-5.patch` and `5-M-4.over-phone.patch`, over rc.3's stack. Until it lands, the Dialog and the container compute the same frame from two copies of the same arithmetic. If M-4's `DialogContent.vue` changes when R8-1 is cured, its three hunks are cut again on it. |
| `M-12.patch` (8e11a13e) | The Command field (with the Select trigger's ring), the palette at 18dvh, held to the room below its seat, the empty row | ready to land | Applies on rc.2 and in any order with the other five. Ports' `146 ... .over-M-12.patch` (a2a03eb2) applies after it. Ports' 146 (bb2cbdb7) and M-12 edit the same lines of `command/styles.css`: M-12 lands first and 146 takes its over-M-12 cut. |
| `M-12.over-ports-45.patch` (d60670e0) | the same row over ports' 45 | ready to land where ports' 45 lands first | Recut with round 3's bound. Applies after ports' 45 (33d253ae), and 146's over-M-12 cut applies after it. |
| (none) | M-12's held height while open (atlas's G8) | routed: it rests on a height follower the base does not have, held behind a layout-cost reading. The height through the exit already holds on the base (round 1's reading). It rides the minor that ships the follower. | the follower's patch |
| `M-25.patch` (55ec73ce) | PagerDots names each dot from `slideLabel`; the name sits above a row and to the left of a column; a long press's lift selects nothing, a key always selects; the Tooltip's 16 px gutter | ready to land | Applies on rc.2, in any order with the other five, and before or after ports' 54 and 57 (`PagerDots.vue`). |

"Ready to land" means: the row's witnesses in ROOT.md read GREEN in Chromium and Playwright WebKit on the six rows over rc.2; each reads RED on the base where the base lacks the behaviour, and the cells that guard a base behaviour the row must keep (rmswitch, round 2's expand under Reduce Motion, and WebKit's pagerkey, where the base sends no click) read GREEN on both, as ROOT's tables say; and the rows' unit suites pass alone and on the stacks named.

## Landing order (11.2.0-rc.3)

1. On release/11.2.0 at rc.2, in any order: `M-8`, `M-9.over-dock-frames`, `M-10.over-dock-frames`, `M-11`, `M-12` and `M-25`. atlas needs M-8 to M-11 for its build.
2. m1-asks' `M-13.over-M-10.patch` after M-10, and the slider lane's `G-RC1-7.patch` (3252ce2a) in any order with the six.
3. The dock-and-rail lane's `cure.patch` and the hover lane's `press-idle.patch` apply after rc.3's stack.
4. `M-11-dialog.patch` right after atlas-minor's M-4, not in rc.3 unless M-4 is.
5. Ports' 146 takes its over-M-12 cut; ports' 45, if it lands after M-12, needs a cut over M-12 (M-12's over-45 cut is for the other order).

## Stack checks

`harness/r3/apply-r3.sh` (`readings/r3/apply-r3.txt`) reads each chain in a scratch index over rc.2, with every patch's hash. Each patch applied in turn:

| chain | result |
| --- | --- |
| each of the six alone on rc.2 | applies |
| the six in order, and reversed | every patch applies |
| the six, `M-13.over-M-10`, `G-RC1-7` (rc.3) | every patch applies |
| `G-RC1-7`, then the six | every patch applies |
| rc.3, then the dock-and-rail `cure.patch` | every patch applies |
| rc.3, then `press-idle.patch` | every patch applies |
| rc.3, then the hover lane's `cure.patch` | the cure fails at `useDockState.ts:66` |
| rc.3, atlas-minor's `4-M-5`, `5-M-4.over-phone`, then `M-11-dialog` | every patch applies |
| M-12, then ports' 146 over M-12 | applies |
| ports' 146, then M-12 | M-12 fails at `command/styles.css:13` |
| ports' 45, `M-12.over-ports-45`, then 146 over M-12 | every patch applies |
| M-12, then ports' 45 | 45 fails at `CommandInput.vue:41` |
| ports' 54 and 57, then M-25; M-25, then 54 and 57 | every patch applies |
| repin-leave's release cut, alone or after M-12 | fails at `DialogContent.vue:19` on rc.2, before any row |

The six round-3 patches applied in order on rc.2 give the `cure` branch's tree exactly (tree `175bdf11`).

## For the 11.2.0 CHANGELOG

- New: `StillConstellation` and the type `StillPoint` on `/constellation`. They draw a still constellation from your own points as one SVG, with no canvas and no frame loop. Edges take `--constellation-edge`, else the text colour; nodes take `--constellation-node`.
- New: GlassDock `run="plain"` and its type `DockRun`. The run lays its seats out as a plain row that never scrolls, so no layer of the dock is a scroll container, and a swipe that starts on the dock moves the page.
- New: GlassDock `hoverIntent` sets the hover's wait in ms (default 60).
- New: ExpandableContainer `origin`, `moved`, `@settle` and `data-phase`.
  - With `origin`, the panel grows from that element or rect on the dock's spring and returns to it on the overlays' exit (about 130 ms on the exit curve), fading in as it grows and out as it returns, by the same rule a Dialog's `origin` uses. Under Reduce Motion, read at the open and at the close, it fades in place.
  - `moved` lets content that redraws at its new size finish before the panel comes in.
  - `@settle` fires once per open and per close, when the motion has finished.
- Changed: an inline CommandInput is now a field, on the Select trigger's look: its paper, rim, height, rounded ends and focus ring. In a CommandDialog the search row is the palette's header.
- Changed: the command palette hangs from 18% of the screen's height instead of centring, so its field stays put as the results change. The plate stops 1rem above the screen's bottom edge, and the list scrolls in what is left, whatever bound the list is given.
- Changed: inline, "no results" is a quiet caption at the field's text inset instead of a centred block.
- Changed: a Dialog's centring is in its stylesheet rather than in utility classes, so a class that places the dialog always wins.
- Changed: PagerDots with `slideLabel` names each dot in a tooltip and reads "<name>, n of N". The name sits above a horizontal rail and to the left of a vertical one (the other side where there is no room). A touch or pen press held half a second shows the name without selecting.
- Changed: tooltips keep 16 px from the screen's edge, as menus and popovers do.

## For the orchestrator

- **The hover lane (11.1.4) and M-10 with M-13.** As cut, the hover lane's `cure.patch` and M-10/M-13 cannot both apply (above). rc.3 lands M-10 and M-13 now, since atlas needs them; the hover lane then cuts 11.1.4's forward merge into release/11.2.0 over rc.3. Its own ROOT names the merge: M-10's wait moves into the cure's `startHoverIntent` (one line), and M-13's gate sits before `followHover`, with the point taken from `pointerenter`. Both lanes' dock suites are read on that tree before it merges. If 11.1.4 is merged forward first, M-10 and M-13 each need a new cut over it, and none exists.
- **Repin-leave's release cut** does not apply on rc.2 (`DialogContent.vue:19`), before any of these rows. M-12 also changes `DialogContent.vue` (its class string, at `:232`), so that lane's recut on rc.2 is read over M-12 if both go into one candidate.
- **Row 130 (G2's gutter, B6, 11.2.1).** M-25 gives every glass Tooltip the family's 16 px collision padding in 11.2.0, which is row 130's fix with no prop. B6's brief can drop G2's gutter, and M-18's default is in place without its prop.
- **atlas's P2A-04.** The figure's close is the family exit, about 130 ms, as CLASSIFY row 74 rules, so atlas's spec's floors (150 ms, 10 sizes) fail in both engines; SITES asks atlas to lower them. A slower return for the figure alone would reverse row 74 and needs the owner's ruling.
