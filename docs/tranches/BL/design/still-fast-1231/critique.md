# Critique, round 1

claude-opus-5-6, 2026-12-31 11:06 EST. Scripts are in `critic/`, readings in `critic/r1/`. Everything here is Chromium's headless shell on the GPU. No WebKit run was made this round: the build seat's of 07:58 is the only one.

**Verdict: holds after fixes. One thing blocks row 1. Rows 2 and 3 have nothing that blocks.**

## Blocks

**B1. The moon and the gear appear on the folded rail when another place is chosen.** Fold the rail, press `}` (next category). The glass goes 48 px down to the new icon, and for about 270 ms the moon rides over that icon at full strength with the gear below it, on the bare page, outside the glass. Then both vanish in one frame. The head does not do this: its folded face stays where it is.

- Filmed in `ready/`, the build meant for the owner's demo: 1440 dark and 1024 light, both ways (`}` and `{`). `critic/r1/choose-folded-head-over-cure.png`, the head above and the cure below. Moon and gear 48 px, strength 1 from the first frame to the last (`arm-dark-1440-choose.json`, 592 to 789 ms, gone by 865).
- In every other side dock tried that stands and has a capsule: wrapped, two groups with a divider, 300, 341 and 440 px high, a label face, right to left, a badge (`shapes.txt`, "chosen while folded"). With a label face the sun covers the words (`stills/label-choose.png`).
- Chosen 70 ms into a fold, both are drawn again later and go 526 px (`batch2.txt`). That one was read as numbers, not seen in a picture.
- Why: `capsule.css` hides a folded dock's capsule only while the dock is not `[data-carried]`. `go()` sets `data-carried` for every travel (`useDockGlass.ts:428`), and a choice made while folded is now a travel. The branch that cuts the capsule by its glass runs only when the posture changes (`key === "capsule" && swaps`), so here the capsule falls to the branch that rides, with no cut and no fade.
- Done when: a choice while folded, and one made in mid-fold, draw no icon of the capsule on any frame, in a rail and in the 300 px one. A test should hold it. `film-away.txt` missed it.

## Row 1, what held

| Film of the demo's rail | Frames | Furthest any icon went |
|---|---|---|
| Head, dark 1440, slow over every icon, in and out | 1,151 | 6 px across and up; moon and gear 367 px |
| Cure, dark 1440: slow, fast in and out three times, a press, the theme's press | 3,633 | 0 |
| Cure, light 1024: slow, fast | 2,378 | 0 |

- I saw the owner's fault on the head: the chosen icon at the head of the rail thin and unfilled, then a second one filled in its own place. In the cure it is one drawing at one weight (2.6) and full strength on every frame of the slow and fast films.
- With the lens lifted, the run's icons stand still. The lens's own copies move with the hand, as they should.
- Chosen by a press, an icon's weight changes over several frames, 0.11 at most in one.
- In the phone's Sheet (390) the rail does not fold; two places tapped, 0 px.
- Other shapes, open, fold and turned round, 0 px: no capsule, wrapped, two groups, short windows, label, words under icons, a drawing with its own id, a badge, right to left, no place chosen, a row with a capsule. A place under a folded rail does not take the pointer.
- A dock with a region that stays still carries that region's button, 134 px here. STILL-FAST.md says so and leaves it as a design choice. It is the owner's to make; he has not been shown it.
- `ready/` is the patch's own build, file for file. The patch gives the build seat's source exactly.

**Not blocking**

- N1. A face that is not the chosen icon (a label, a drawing with its own id) shows over that icon for 4 or 5 frames as the dock opens, both past 0.15 (`stills/label-open.png`). Letting the face go first would end it. The match is on the drawing's markup, so an icon with a gradient id never matches itself: worth a line in the README.
- N2. A face that grows too wide for the dock drops it to the old fold, and it does not come back when the face is narrow again: `stand()` removes `data-stands`, and nothing in the patch puts it back. Read in the code, not filmed.
- N3. The recorder gives no picture for about 250 ms at each fold, in the head and in the cure alike, though the page's own frames come every 8 ms and the fold drawn at a tenth of its speed shows every step. I did not find why. It is no difference between the two builds.

## Row 1 for 11.5.0

It applies on release/11.5.0 at f56e7e1bf. The step of 3 px is in `film-1150.txt` and gone in `film-1150-after.txt`; I read those and did not film it again. The second copy of the chosen icon stays in 11.5.0, as STILL-FAST.md says, so the owner will still see part of his fault there.

## Row 2, the Slider

My own reading: three runs, slowed four times, medians (`critic/slider.mjs`, `slider.txt`).

| | Layouts | Layout ms | Style ms | All ms |
|---|---|---|---|---|
| 11.4.2, 31 | 32 | 47 | 49 | 293 |
| 11.5.0, 31 | 2 | 37 | 56 | 293 |
| 11.4.2, 100 | 101 | 103 | 133 | 685 |
| 11.5.0, 100 | 2 | 47 | 149 | 646 |

- The cause and the cure stand. At 31 the whole time does not change; at 100 it falls 6 %. The CHANGELOG line should claim the layouts and no speed.
- The names held: none at rest; two in use at once had two names; a Slider moved 60 px in the page while in use, and 20 more mounted, left none off its place and none named twice.
- Not tried: two copies of glass on one page. Each counts from 1 (`Slider.vue:22, 910`), so one Slider in use from each could share a name. Hydration was read in the seat's test, not run again. The patch applies on f56e7e1bf.

## Row 3, the map

Checked against the source: WebKit's list of what qualifies has no `clip-path` (`AcceleratedEffect.cpp`); the 60 a second preference and the high rate for iOS are where it says (yaml 5446 and 6997) with those defaults; `useSidebarFollow.ts:110` writes `scrollTop` and no part uses it; `useLeadTrail.ts:230` is right. One line is wrong in its weight:

- N4. "The arm's specular writer" is fifth in the order as something that costs. No part of glass calls it in the arm; it is only exported, and it runs only where a site puts `v-specular`. The same is true of `useDragVelocity`. Say so, or drop them from the order.

## Not read

WebKit this round; 1440 light and 1024 dark in the film; Reduce Motion; 200 % text; frame times.

# Critique, round 2

claude-opus-5-6, 2026-12-31 11:41 EST. From this round I read the cures alone (HOUSE-FIRST.md). Scripts and readings are in `critic/r2/`. Chromium's headless shell on the GPU; no WebKit.

**Verdict: clean. B1 is cured, and nothing new blocks.**

The patch laid on the base gives `trees/arm` in `src`, `demo` and `tests`, file for file, and `ready/` is that tree's build (`diff -rq`).

## B1, the capsule on a folded dock

| `ready/`, the demo's rail, every frame | Frames | Furthest any icon went | Moon or gear drawn |
|---|---|---|---|
| Light 1440, chosen while folded, both ways | 436 | 0 | none |
| Dark 1024, the same | 436 | 0 | none |
| Light 1440, slow over every icon | 1,144 | 0 | as it should be |
| Dark 1024, fast in and out three times | 1,258 | 0 | as it should be |

Round 1 had not filmed light at 1440 or dark at 1024 (`film.txt`).

Then I interrupted the new travel, in six docks: a rail, one 300 px high, a side dock with a word for its face, a row, a row with a word, and the rail under Reduce Motion (`turns-chromium.txt`). Chosen while folded; chosen again 60 ms later; opened 60 ms after a choice; place and word changed 70 ms into a fold; the same, and opened again. The capsule never came back on a dock that stayed folded. In mid-fold it finished its fade in a few frames. In the plain rail and under Reduce Motion the dock did not open 60 ms after the choice, so that case was not read there: see N9.

## Not blocking

- **N5. Two discs of glass for about three pictures, 50 ms, when the page changes under a folded rail** (`choose-folded-frames.png`). The icon stays single. The page's own cross-fade holds a picture of the old dock while the live one has set off, 28 px lower. It is seen on a key or a link that changes the category while the rail is folded, not on hover, fold or open. The cause is read from the pictures and from `composables/motion/route/useRouteTransition.ts`, not tested by turning the cross-fade off. Starting the glass once that picture has gone would end it.
- **N6. A rail longer than its window, chosen while folded, where the run must scroll:** the old icon goes in one frame, from full strength, and the glass is empty for about 50 ms before the new one fades in. `go()` fades the old one only where the run did not scroll. STILL-FAST.md says the place "is brought there while nothing shows"; the icon was showing. A word for a face goes in one frame in the same way.
- **N7. The 300 px rail, chosen in mid-fold and opened at once:** the run scrolls 48 px over 80 ms with the chosen icon drawn, since the new place was out of sight. Without that scroll the chosen place would stay hidden. STILL-FAST.md should name it as the one case where an icon in a short rail moves.
- N8. A row with a word that changes in mid-fold: the moon and gear step 13 px in one frame at 0.07 to 0.26 of their strength.
- N9. In the rail, a pointer that reaches the new place before the glass does (60 ms after a choice three places away) and then stops leaves the dock folded for as long as it rests, 1.5 s here. Two pixels more opens it, and from 200 ms on it opens by itself (`rest.txt`).
- N1 and N2 of round 1 stand as they were; the seat lists both as open.
- An empty folder, `demo/shell/`, was left beside the patch at 11:22.

## Rows 2 and 3, and row 1 for 11.5.0

Both 11.5.0 patches still apply, on f56e7e1bf and on 5e6dfe3a9 (`git apply --check`). N4 is cured: MOTION-MAP.md says that no part of glass calls the specular writer or `useDragVelocity`, and a search of the arm's `src` finds only their own files, the exports and two comments.

## Not read

WebKit: queued at 11:24 (`turns.mjs`, three docks) and taken off the line unread. The build seat's was left unread too, so **no Safari engine has seen this build**; its last film there was of 07:58's. The run on the assembled release should hold a fold, an open and a choice while folded. Also not read: two copies of glass on one page with a Slider in use in each, 200 % text, frame times.
