# Sheets for 11.2.1: landing (round 3)

`release/11.2.0` read `24cb192d1c9a67ec7dcd33c3240bb11a473122ba` (11.2.0-rc.5) at the start
(04:07) and again at 04:34 on 2026-12-06: no `v11.2.0` tag, the dwell fold not landed. The lane
rebases on `v11.2.0` when it tags: read the head's log first and check each patch with
`git apply --check` over it. Every patch is source and tests only and applies with `git apply`
from the repo root. Nothing is committed.

## The cut

| patch | sha256 | bytes | state | stack |
| --- | --- | --- | --- | --- |
| `rows/sheet-wheel.patch` | `fe18d9eff219d502f7981d0c3e63a0a9dc6ac64801d8976ee636088706f23b49` | 4,284 | **ready alone** (unchanged since round 1) | first |
| `rows/armed-ctx.patch` | `c717a9bba4e4bdf26345ac584e7f60f3ddd412aa5b2ced4331a6e7edaed34d73` | 7,504 | **ready alone** (unchanged since round 2) | second |
| `rows/off-scrim.patch` | `a32de016fe137ff3f01b4afdc2bbdbe7bcd4ab6ae97056935937056f85dcaf35` | 4,350 | **ready alone** (unchanged since round 2); the owner's ruling named below | third |
| `cure-without-d15.patch` | `f310ee719df24f767f468db2b2ac939fe8d3d13a47413e64b1e6c60c24925101` | 16,138 | the three, **ready** | tree `16768dae18f1` on the base, the same as the three rows applied in turn |
| `rows/d15-handover.patch` | `da9bcd255d00eb897e14d09d7494601b07da1b20fb23dc10cb1ef473544b1752` | 17,975 | **held by D15** (re-cut; the code ready, in review); the iPhone read named below | alone on the base, or over the armed press or the scrim |
| `rows/d15-handover-stacked.patch` | `70af52b100d07fe6ffcd43f5f991bd583790b21026944f31674fad70c2f43318` | 18,014 | the hand-over over the three; held with it | fourth; gives the cure's tree |
| `cure.patch` | `3f2edd4ab8f078f2b32e9059580d95eb6be215adc98f7b04ad6778e4345d42a0` | 33,145 | the four; held with the hand-over | tree `b68c68730d6a` on the base |

What lands in 11.2.1 now is `cure-without-d15.patch`, or the three rows in turn. Round 1's cuts
are in `rows/r1/` and round 2's hand-over cuts in `rows/r2/`, for the reads that show each blocking
item red on the cut it was found on.

On the cure: 454 of 454 units in the sheet, dialog, `_shared` and select folders, the slider files
and `public-surface.spec.ts` over a built `dist/` (rel 423 of 423, the three 436 of 436, the
hand-over alone 441 of 441); `vue-tsc` clean over the source and the tests. The packed library:
rel 3,233,902 bytes, exactly `.bundle-ratchet`; the three 3,233,449 (−453), under it; the cure
3,234,564 (+662; the hand-over is +1,115 over the three), so with the hand-over the ratchet is
rebound after a committed-tree build, as the release does (`readings/r3/heavy.log`; rel and the
three in `readings/r2/heavy-rel.log`, `heavy.log`).

## The hand-over's hold (D15)

RELEASE-TRAIN's D15 holds `detents.patch`, of which this row is the re-cut, until atlas's (d) is
rooted: atlas's trace showed its filter list standing at 150 px before and after a finger swipe
that followed a mouse wheel. What the lane shows: on a copy of atlas's drawer (its working
branch's rests, `90dvh` cap and non-modal dialog) the engine never takes a press on a list that
has scrolled, and a 150 px wheel and then a 220 px swipe take the list from 150 to 579 px on rel,
on round 2's cut and on this one (`readings/r3/c3.json`, `drawer2`). That excludes glass on the
copy; it does not root (d), because only atlas's trace can say whether 150 px was the list's whole
range.

How the hold is met, and where the row goes:

1. **atlas reads the list's scroll range in its trace** (`scrollHeight - clientHeight`). SITES'
   atlas note asks for it and goes now. If it reads 150 px, the wheel had carried the list to its
   end, (d) is rooted with no defect, and the row is ready alone for the 11.2.1 close (as the
   fourth, by its stacked patch). If it reads more, the trace is the next read and the row rides
   the first release cut after (d) is rooted, as D15 says.
2. **The owner rules the lane's exclusion enough** to lift the hold. Then the row is ready alone
   for 11.2.1 on the same terms.

Until one of these, 11.2.1 carries the three rows; the CHANGELOG's fourth line and the SITES
versions that name the swipe change wait with the row.

## How the critic's three were cured

| item | cure | witness, red on round 2's cut and green on this one (rel as the base) |
| --- | --- | --- |
| B1, the cap read from its text | the box is laid out at the top rung (its `height`, or `width` on a side sheet, set inline to the rung's pixels), its size read, and the inline value put back, in one task; the cap reads in any form | a 95% cap at 0.6, mouse 120 px up: drags to 0.9 in both engines (round 2: no drag; rel drags); by finger (Chromium) the box runs to 80.13, rests at 0.9 (round 2: never moves). atlas's drawer shape under `calc(100% - 10vh)`: the first finger swipe scrolls the list 438 px and the rung stays 0.9 (round 2: 0 px, the rung to 1; rel 429 px, the rung to 1); by mouse the rung stays 0.9 in both engines (round 2 and rel: to 1). A right sheet at 0.35 under `max-inline-size: 95%`: drags to 0.7 (round 2: no drag). No filmed frame shows the box at the top rung's size (`spill`, both engines) |
| B2, the direction rules on a mouse | direction is read only for a finger or a pen; a mouse's press is read along the axis as the base reads it, keeps the drag held at the top rung, and under a site's cap waits, so the rung stays and a move back down drags | 8 px across and 4 px up, then 116 px up: drags to 0.9 in both engines (round 2: no drag). At the top rung, 12 px up then 300 px down: drags down, rests at 0.3, both engines (round 2: no drag, the selection scrolls the list 343 px in Chromium). Under a cap at the rung, 12 px up then 300 px down: drags down and closes, as rel, both engines (round 2: no drag) |
| B3, the record | LANDING names D15's hold, how it is met and where the row goes (above); SITES keeps a version of each 11.2.1 note without the swipe change, and the atlas note goes now | LANDING, SITES |

The critic's notes: the hand-over's listener is named below and its cost goes into the iPhone read
(note 1); the tween law stands as named (note 2); this round read the release checkout with
`rev-parse`, `log` and `ls-remote` only (note 3). The critic's own unit file, run as it is, passes
2 of its 4 cells on the cure because happy-dom lays nothing out; with only a laid-out stand-in
added it passes 4 of 4 (ROOT.md).

## The hand-over's cost

It binds one non-passive `touchmove` on every detented sheet, modal ones included (rel binds
none; every other touch listener glass binds is passive). A finger scroll that starts inside a
detented sheet now waits on the page's thread for its first `touchmove` before the browser scrolls,
which is the wait the wheel row removes for wheels. It cannot be bound only while a press is
armed: the browser decides at the touch's start whether its moves can be cancelled. Headless
Chromium shows no difference (the critic's round-2 `block` cells: with a 300 ms task on the
thread, CDP's first touch takes 269 to 272 ms to return on every branch, the plain sheet included),
so the cost is a phone's to read.

## For the owner

1. **Motion off and the tween law.** The off-scrim row makes a motion-off Dialog's or sheet's
   scrim stand and go with its plate, as a cut, where it faded in over about 530 ms and out over
   about 200 ms after the plate. The law of 2026-11-12 asks that a cure deleting an animation
   leave an eased change behind; under `motion="off"` the plate already cuts, and the row makes
   the scrim agree with it. The other reading is one short fade for both, as reduced motion has.
   No consumer sets `motion="off"` on a sheet or a Dialog today. The row lands as cut unless the
   owner rules for the fade.
2. **D15's hold on the hand-over.** Whether the lane's exclusion (above) is enough to lift it
   before atlas reads its trace.
3. **The iPhone read of the hand-over**, once it lands or on a build of it. On a phone, at the
   middle rung of a detented sheet: a quick swipe up on the body raises the sheet and leaves the
   list still; at the top rung it scrolls the list; a swipe across a row of chips in the body pans
   the row; a fast swipe down from the middle rung may close the sheet, where the base set it on
   the low rung (the throw reads the finger's speed to the lift); and a scroll inside a
   full-height sheet while the page is busy starts as promptly as before. Playwright WebKit cannot
   move a finger. If Safari ignores the cancel, the sheet and the list move together, as they do
   today. A desktop tablet's pen is read as a finger here; whether it pans on the owner's tablet is
   unread.
4. **W7 (a).** Whether the detented sheet's close takes the brisker exit the plain sheet has
   (the numbers are in ROOT.md).

## Routed

| item | to | why |
| --- | --- | --- |
| D15: atlas's (d) | atlas (SITES' atlas note, now), or the owner's ruling | only atlas's trace roots it; the lane excludes glass on the copy |
| The frost sampler parts from the plate in WebKit's painted frames (15 to 30 px going up, up to 58 px going down; 0 in Chromium) | the owner (a Safari or iPhone look at a glass sheet's open and close), then a later round for the root | Playwright WebKit's screenshot is not Safari's compositor; the 11.2.1 notes say nothing about it |
| Row 180, the side sheet's open on the compositor (with row 77's paint and O-349 (1)) | a later lane | a build of its own: the plain sheet's slide onto the detented sheet's compositor travel |
| W7 (b), the slide's spring that runs under motion off, read by nothing | a later patch | booked, not built |
| G-MB128-2 (the scrim tap), G-CH-3 (the keyboard), O-405 (the scroll's feel), the hand-over's touch half and its listener's cost | the owner's iPhone | device readings |
| O-216 in Firefox | closed for 11.2.1 | the gripless side sheet is only on the carousel integration branches; the item travels with that merge, and a Firefox look is the owner's |
| W7 (d)'s Safari pass | the owner | the same pass as the ledger's Safari row |
| G-R2-1 (one Escape, one surface), row 182's dock cell, the foot dock's seating question | the dock lane | dock code |

## CHANGELOG and SITES

The 11.2.1 entries are in `CHANGELOG.md`, one a row; the hand-over's goes in only with its row.
`SITES.md` holds five notes: atlas's goes now; Home Assistant's and value.js's go when 11.2.1 is
published, each in the version that matches whether it carries the swipe change.
