# Critic, round 1 (2026-12-31 14:12, claude-opus-5-6)

Verdict: holds after fixes. One blocks. Read on `mkbabb-glass-ui-12.0.0-dock.2.tgz` (sha256 246346f3), which `site/` holds file for file.

## What I did

- Put the packed file in a copy of the trial's patched daraksha (`critic/dk`): types pass, it builds (`critic/dk-build.log`).
- Drove that and `site/` in headless Chromium on the GPU at 1440, light and dark, with every painted frame's values and pictures (`critic/drive.mjs`, `drive.log`, `drive-2.log`, `drive-3.log`, `critic/sheets`, `critic/shots`). For a comparison, the same page with 12.0.0-dock.1 from npm (`critic/site1`).
- Read `lens.ts`, `useDockLens.ts` and `useDockGlass.ts` as they stand, the join of the still rail line by line against its patch, and the CHANGELOG and MIGRATION against the source.

## Blocks

1. **At every landing the chosen mark goes out in one frame and fades back in.** Let the lens go over a place that stays, or press the chosen place and let go. The lens lands on the grey disc; at about 400 ms the disc is gone in one frame and the icon drops to the quiet ink. Both come back over the next 100 ms (`critic/sheets/d2-land-site-light.png`, 397 to 507 ms; `land-rail-d2-d1.png`; the press in both themes in `cure.png`, rows 3 to 6). It is in dock.1 too, so it is not from this round's commits. It is seen each time the owner uses the lens on a row that stays, and neither the CHANGELOG nor RC2.md names it.
   - Cause: `run.css:599-612` hides the seats' own marks with `transition: none` while `data-lensed` is on. When the lens goes, that rule goes, and the seat's ordinary transition runs from nothing.
   - Cure: keep the seats' transitions off for the frame or two in which `data-lensed` comes off (`useDockLens.ts:97`, `drawn`). I tried it in the page from outside. The disc then stands unbroken through the change in both themes (`critic/sheets/cure.png`, rows 1 and 2). One test: the chosen seat's fill in the first frame after the lens goes is its resting fill.

## Notes

- **A dock folded with the lens landing and opened again about 90 ms later drops the chosen icon for some 70 ms.** The lens is laid for the folded dock and is not laid again: it jumps 161 px to the left, out of the glass, while its mask still covers the seat (`critic/sheets/site-foldopen-light.png`, 171 to 233 ms; `drive.json`, `lensAt` 534.7 then 373.1). I reached it by calling `collapse()` and `expand()`. A site that folds its dock on the choice, with the pointer staying or moving on it, does not: the dock stays folded (`drive-2.log`, "choice-folds"). A side dock does not either.
- **A page that shows its tools and goes back 40 ms later** lays the leaving lens between two other icons for three frames, and what stands after the group ("Rotations") goes at once and comes back from above the bar (`site-tools-back-light.png`, 63 to 85 and 260 to 325 ms). A redirect could do this. Dock.1 was not read for it.
- **A chosen seat that itself pulses for ever** (an endless opacity animation on the seat) would leave the lens waiting on a clock that never ends, and that dock's lens would not lift again (`lens.ts`, `withRow` copies the timing and `leave` waits for `finished`). By reading alone; no site here does it.
- **CHANGELOG, SegmentedTabs:** "the lens fades out" is so for a strip that loses its value. In an unmounted strip the lens stays as drawn and goes with whatever fades the strip (`lens.ts`, `unmount`); with no leaving transition both go at once. Say the two apart.

## Held as read

- **Daraksha, the fault this version is for: cured.** Motion to Portraits, let go at rest and while moving, light and dark: the lens fades with the row and is gone at 155 to 159 ms, the row at 166 to 169, never 0.15 stronger than it (`critic/sheets/dk-rest-light.png`, `dk-moving-dark.png`). Same with a layer in the plain page, gone at 88 ms, where dock.1 stood at full strength to 399.
- A fold asked for while the hand holds the lens waits, and comes at the letting go. The side dock then folds round the new place, and the lens lifts again afterwards.
- The side dock opened by a pointer: five icons at five places. Folded, it stands at the chosen place; given another while folded, it goes there. Opened by Enter, the focus is on the chosen place.
- The dock with no folded face is one round button, and opens and folds back to it, light and dark.
- The join of the still rail: the same lines as the patch in every source file under `src/components/dock`; the README's paragraph is wrapped otherwise, and `useDockLens.ts` has one condition more, for the run itself.
- "No name is added or removed": the custom properties in `src` at 9b6c8143a and here are the same set. MIGRATION's 120 ms and 3 s are `density.css:250-251`; its edges, shadows and toggle are as the tokens have them. `tools/gone.py`: 112 gone, none missing.
- `rows/lens-leaves-1150.patch` applies to 5b473187d.

## Not read

A phone, the simulator, any Safari by me (the build seat's WebKit run was read, not repeated), 390 px by me, and the units, build and verify runs beyond their logs.

# Critic, round 2 (2026-12-31 14:31, claude-opus-5-6)

Verdict: holds after fixes. One line blocks. This round read the cure of round 1's block, on 250f13898 and `mkbabb-glass-ui-12.0.0-dock.2.tgz` (sha256 f51b16b6); `site/` holds that file's contents, and its `dist` is the worktree's.

## What I did

- Put the new file in the copy of daraksha and built it again (`critic/dk-build-r2.log`, exit 0).
- Drove both pages in headless Chromium on the GPU at 1440, light and dark, with every frame's marks on every seat of the row, and pictures (`critic/drive-r2.mjs`, `drive-r2.log`, `drive-r2b.log`, `critic/sheets/r2-*.png`).
- Read the diff a4bdd5628..250f13898 and its CHANGELOG lines against `lens.ts` and `run.css`.

## Blocks

1. **With Reduce Motion on, the chosen mark still goes out at each landing.** The lens fades in on the new place and has its full disc at 149 ms. At 167 ms the disc is gone and the icon is back to the quiet ink; both take some 200 ms to return (`critic/sheets/r2-reduced-light.png`; `drive-r2.log`, `r2-reduced-light` and `-dark`: 25 states of the seat after the lens, the first with no fill). It is the fault of round 1, and CHANGELOG.md says it is cured at every landing.
   - Cause: under Reduce Motion `src/styles/utilities/a11y-overrides.css:108-131` gives every dock seat `transition: var(--_transition-reduced)` from the `reduced-motion` layer, which comes after `components`. The new rule at `run.css:614-620` is a normal `transition: none` in `components` and loses to it.
   - Cure: `transition: none !important` in that rule. I added that rule to the page, in `@layer components`: the seat has one state from the first frame after the lens, in both themes (`critic/sheets/r2-redcure-light.png`, `drive-r2b.log`).
   - `rows/mark-lands-1150.patch` has the same normal rule, and `.segmented-tab` is in the same reduced list there. By reading; it wants the same word.
   - One test: the case "the lens lands on a place that stays" once more with `reducedMotion: "reduce"`.

## Notes

- **A select in the same run dims while the lens is up.** "Rotations" goes from full ink to 0.7 in one frame at the lift, and comes back over about 0.1 s after the landing (`critic/sheets/r2-lift-light.png`, `r2-land-light.png`; `drive-r2b.log`, "select ink"). `run.css:603-613` quiets every seat of the run, and a select is no place of the lens's row. RC2.md names this for a toggle by reading. The rule is in dock.1 too. Quieting only the row's own places would end both.

## Held as read

- **Round 1's block is cured with motion on**, light and dark: a drag let go at rest, one let go moving, the side dock, a hand that leaves the seat as the lens lands, a site that refuses the press (the lens goes back at about 2.3 s), and daraksha's chosen place pressed. The chosen seat has one state in every frame after the lens, its icon's weight with it, and no transition is running on it. `data-lensed` is never left behind.
- **The lens still leaves with its row** on the final file: daraksha to Name and to Portraits, at rest and moving, and the plain page's tools. Gone at 89 to 156 ms, the row 9 to 11 ms after, and never 0.15 stronger than it.
- CHANGELOG's two SegmentedTabs lines are as `unmount` and `leave` in `lens.ts` have them. The new known fault is round 1's first note.
- The logs of typecheck, build, `verify:package` (second run, 3,427,320 equal), demo and units (3,496 pass) say what RC2.md says.

## Not read

A phone, the simulator, any Safari by me, 390 px by me, and Reduce Motion in WebKit. The side dock's fold and the dock with no face were read in round 1 and not again.
