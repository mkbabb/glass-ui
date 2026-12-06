# Sheets for 11.2.1: landing (round 2)

`release/11.2.0` read `24cb192d1c9a67ec7dcd33c3240bb11a473122ba` (11.2.0-rc.5) at the start
(03:01) and again at 03:27 on 2026-12-06: no `v11.2.0` tag, the dwell fold not landed. The lane
rebases on `v11.2.0` when it tags: read the head's log first and check each patch with
`git apply --check` over it. Every patch is source and tests only and applies with `git apply`
from the repo root. Nothing is committed.

## The cut

| patch | sha256 | bytes | state | stack |
| --- | --- | --- | --- | --- |
| `rows/sheet-wheel.patch` | `fe18d9eff219d502f7981d0c3e63a0a9dc6ac64801d8976ee636088706f23b49` | 4,284 | **ready alone** (round 1's, unchanged) | first |
| `rows/armed-ctx.patch` | `c717a9bba4e4bdf26345ac584e7f60f3ddd412aa5b2ced4331a6e7edaed34d73` | 7,504 | **ready alone** (re-cut: mouse and pen only) | second |
| `rows/off-scrim.patch` | `a32de016fe137ff3f01b4afdc2bbdbe7bcd4ab6ae97056935937056f85dcaf35` | 4,350 | **ready alone** (re-cut at `ModalOverlay`); the owner's ruling named below | third |
| `rows/d15-handover.patch` | `802195d46f27255d5ac0d0c41baf2d9c11c88a645a1296c62639fd900f7a3718` | 13,880 | **ready alone** (re-cut); the iPhone read named below | alone on the base |
| `cure-without-d15.patch` | `f310ee719df24f767f468db2b2ac939fe8d3d13a47413e64b1e6c60c24925101` | 16,138 | the three | tree `16768dae18f1` on the base, the same as the three rows applied in turn |
| `rows/d15-handover-stacked.patch` | `e0d3c140c8d6300ef60811df0b436eea0cd0e745bbef9a8fe30fd7e4bf3343e4` | 13,918 | the hand-over over the three | fourth; gives the cure's tree |
| `cure.patch` | `dd179de6ab86faea423a9b4d13523232a87346962ef41494eb71fd3882c5d79e` | 29,050 | the four | tree `6cec8caf5ce5` on the base |

Round 1's cuts are kept in `rows/r1/` for the reads that show each blocking item red on the old
cut. The plain hand-over patch applies over the armed press but not over the wheel row (a line
each, side by side, in `SheetContent`'s attribute object), so over the three it goes in as its
stacked patch (`readings/r2/seq.log`).

On the cure: 449 of 449 units in the sheet, dialog, `_shared` and select folders, the slider
files and `public-surface.spec.ts` over a built `dist/` (rel 423 of 423, the three 436 of 436);
`vue-tsc` clean over the source and the tests on all three trees. The packed library: rel
3,233,902 bytes, exactly `.bundle-ratchet`; the three 3,233,449 (−453), so they land under it;
the cure 3,234,383 (+481), so with the hand-over the ratchet is rebound after a committed-tree
build, as the release does (`readings/r2/heavy.log`, `heavy-rel.log`).

## How the critic's six were cured

| item | cure | witness, red on round 1's cut and green on this one |
| --- | --- | --- |
| B1, the motion-off scrim not at its root | the one line in `ModalOverlay` that turned a null alpha into the `sheet-animate` keyframe is deleted; null comes only from a motion-off Dialog or sheet. The round-1 change to `SheetContent` is gone | a Dialog with motion off: 24 frames of scrim after the close in Chromium and 13 in WebKit on round 1's cut, 0 on this one; the detented and side sheets 0; light and dark. `ModalOverlay.test.ts`'s null cell is turned |
| B2, the decision on the first sample | a body press is read where it first leaves the 6 px slop on either axis | a first move 1 px across, then 120 px by mouse (both engines) or 220 px by finger (Chromium): round 1's cut never moves; this one drags as rel does; the critic's six unit cells pass |
| B3, the header strip's pan | grip and header presses take the base's path; the stylesheet already holds their vertical pan, and the touchmove cancel applies only to a body press the sheet has taken | a 150 px finger swipe on a header strip of plain chips: 273 px on rel and this cut, 0 on round 1's |
| B4, a new public member | `onTouchmove` is on the unexported `SheetSlideReturn`; `UseSheetDetentsReturn` and `useSheetDetents` are as on the base | `git diff rel cure` does not touch either |
| B5, atlas's drawer | it lives in atlas's `src/filter/ui/FilterPanel.vue` on atlas's working branches (`u/lv-atlas` 2026-12-02 to `u/o45-atlas` 2026-12-05), not on its `origin/master`. Toward expansion the sheet takes a body press only while its box is below the top rung and below the cap its site sets, so on the drawer, which stands at its 90dvh cap at 0.9, a swipe up is the list's | the drawer's first finger swipe up: the list 0 on round 1's cut, 438 px on this one (429 on rel); by mouse, the rung no longer goes to 1 behind the cap |
| B6, SITES | rewritten to what lands: atlas's drawer is unchanged, Home Assistant and value.js are told what 11.2.1 carries, the motion-off line names the Dialog | SITES.md |

The critic's notes: the armed press binds its listeners only for a mouse or a pen (note 2), W7 (b)
is booked (note 3), O-216 travels with its merge (note 4), the finger swipe down that closes from
the middle rung goes into the iPhone read (note 5), and the 11.2.1 notes say nothing about the
frost sampler (note 6). ROOT.md has each.

## For the owner

1. **Motion off and the tween law.** The off-scrim row makes a motion-off Dialog's or sheet's
   scrim stand and go with its plate, as a cut, where it faded in over about 530 ms and out over
   about 200 ms after the plate. The law of 2026-11-12 asks that a cure deleting an animation
   leave an eased change behind; under `motion="off"` the plate already cuts, and the row makes
   the scrim agree with it. The other reading is one short fade for both, as reduced motion has.
   No consumer sets `motion="off"` on a sheet or a Dialog today. The row lands as cut unless the
   owner rules for the fade.
2. **The iPhone read of the hand-over.** On a phone, at the middle rung of a detented sheet: a
   quick swipe up on the body raises the sheet and leaves the list still; at the top rung it
   scrolls the list; a swipe across a row of chips in the body pans the row; and a fast swipe down
   from the middle rung may close the sheet, where the base set it on the low rung (the throw now
   reads the finger's speed to the lift). Playwright WebKit cannot move a finger. The base's
   behaviour is the worst case if Safari ignores the cancel: the sheet and the list move together,
   as they do today.
3. **W7 (a).** Whether the detented sheet's close takes the brisker exit the plain sheet has
   (the numbers are in ROOT.md).

## Routed

| item | to | why |
| --- | --- | --- |
| The frost sampler parts from the plate in WebKit's painted frames (15 to 30 px going up, up to 58 px going down; 0 in Chromium) | the owner (a Safari or iPhone look at a glass sheet's open and close), then a later round for the root | Playwright WebKit's screenshot is not Safari's compositor; the 11.2.1 notes say nothing about it |
| Row 180, the side sheet's open on the compositor (with row 77's paint and O-349 (1)) | a later lane | a build of its own: the plain sheet's slide onto the detented sheet's compositor travel |
| W7 (b), the slide's spring that runs under motion off, read by nothing | a later patch | booked, not built: no one sees it, and it is not this round's row |
| G-MB128-2 (the scrim tap), G-CH-3 (the keyboard), O-405 (the scroll's feel), the hand-over's touch half | the owner's iPhone | device readings |
| O-216 in Firefox | closed for 11.2.1 | the gripless side sheet is only on the carousel integration branches; the item travels with that merge, and a Firefox look is the owner's |
| W7 (d)'s Safari pass | the owner | the same pass as the ledger's Safari row |
| G-R2-1 (one Escape, one surface), row 182's dock cell, the foot dock's seating question | the dock lane | dock code |

## CHANGELOG and SITES

The 11.2.1 entries are in `CHANGELOG.md`, one a row; the hand-over's goes in only with its row.
The notes in `SITES.md` go out when 11.2.1 is published, each as written.
