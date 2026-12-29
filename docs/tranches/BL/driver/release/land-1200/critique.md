# Critique of the 12.0.0 landing, part 1, stage A

## Round 1

Critic: `claude-opus-5-6`, asserted from its own system identity. 2026-12-29, 12:07 to 13:51. Read at `3f849818a` over `release/11.5.0` at `222fe6487`, in archives of both.

**Verdict: holds after fixes. Two points block.** The merge itself is sound: I found no line of the minor's lost where it was meant to stay, and the branch builds, typechecks and passes the package check in a tree of my own. What fails is one ruling that was taken as proved, and one cure that doesn't cure.

### Blocking

**1. keyframes.js's rail, with both feathers left on, fades the row its fold lands on and puts the ribbon over it.** The letter, MIGRATION's row, the README's "Set each side once" and LANDING's scroll 1 all say there is nothing left to switch for, and that no row at rest is faded. The new `rail` cell doesn't read the case the switch is for. It reads the first row at the top and the last row at the end of the scroll. The site turns `fadeEnd` off while the port rests at its **top** with more below, and its fold stands on a whole row's foot (`footed`), and `fadeStart` off at the end, where the top edge stands between two rows (`headed`). There the feather lies over content, not over the port's padding.

`tools/critic-1/fold.mjs` runs the site's own `landFold` and `landStart` (`origin/master`) on a rail of its shape: a fixed column, rows 8 px apart, an opaque ribbon under the port. "After" has the letter's `box-sizing: border-box` and both feathers on. Chromium 149 and WebKit 26.5, light and dark, four heights, and one under Reduce Motion. Every cell agrees between the schemes:

| | Row the fold lands on, at the top | The ribbon | First row at the end |
|---|---|---|---|
| 11.5.0's feather, with the site's switch | whole | 8 px under the row | whole |
| the head, 1rem | **its last 7 px faded** | **covers 8 px of it** | **its first 7 or 8 px faded** |
| the head, 0.5rem | whole | **on the row's edge**, no gap | faded 7 px at one height of four |

The site's comments name these faults and say the switch was made for them (KF-C25-01, KF-C3R-01, KF-C8-01). The brief says what to do when the proof fails: the room must not depend on the feather.

It may not need the recipe to change. The room follows the attributes and the mask follows `--fade-start` and `--fade-end`. So a site can keep both props on and set `--fade-end: 0px`, or `--fade-start: 0px`, on the port at a landed edge: the feather goes and its room stays. With `--fade-scroll-width: 0.5rem` and `margin-block-end: 0` as well, every row is whole, the ribbon keeps its 8 px, and the last row doesn't move as the start feather goes, at all four heights in both engines (`held` in the readings). Both properties are registered, so the site can ease them. I did not read the feather's return at the first px of scroll, nor the site itself.

To do: rewrite the letter's paragraph, MIGRATION's row, the README's section and LANDING's scroll 1 and its row for `63c0859ab`; add a cell that lands a fold on a row in the middle of the content and reads that row and the ribbon, at both ends. The README's reason, that a feather "fades content only once it has scrolled past that end", is untrue of the end side while there is more below. If the site's way is not wanted, the recipe needs one.

**2. An invalid control that is also chosen still loses its red edge under more contrast.** LANDING says the merge "also cures a fault in 11.5.0" here and that its seat should hear of it, and `9dab64815`'s message says such a control "keeps its red edge". It doesn't. The `:not()` went into a `:where()`, but the `:is()` before it holds `[aria-current]:not([aria-current="false"])`, and an `:is()` weighs as much as its heaviest entry: (0,2,0), against (0,1,0) for the invalid rule. `tools/critic-1/contrast.mjs` on the built `accessibility.css`, in both engines, light and dark: `aria-invalid="true" aria-pressed="true"` draws `currentColor` on 11.5.0 and on the head. With that `:is(` written `:where(`, the same button draws `--destructive`, and a chosen control that is not invalid keeps its 2 px edge. Make that change in `src/styles/accessibility.css` with a test that computes the edge, correct LANDING, and say in it that the commit's message is wrong, since commits are not amended. If 11.5.0's seat has been told, tell it the right cure.

### Checked, and it holds

- **The merge.** Every line the minor added over v11.4.0 in `src`, `scripts` and the `vite.*` files was looked for on the head. Those missing are the ones the lanes remove or restate, and LANDING names them or they follow from what it names. `docs-canon.patch` is on the branch, though LANDING doesn't say so.
- **The build.** Library build, `npm run typecheck` and `verify:package` pass. Tests under styles, gates, Select, Chip and Dialog: 871 pass, and 30 fail in `boot-graph`, `ci-sparse-checkout`, `comment-ratio` and `gate-register`, which read the demo's build, `docs/tranches` or the history my archive lacks. I did not run the whole suite.
- **What leaves and what is new.** From the declarations of both packages: every export, type, custom property and data attribute that left is named in MIGRATION's 12.0.0 section, but for the parts of the two entries that leave whole. New names are `CardPad`, `HarmonicTerm`, the two side-offset tokens and the 52 `styles/<part>` exports, all said in the CHANGELOG or MIGRATION.
- **Plain Node.** Exactly nineteen entries stop that did not, and they are MIGRATION's. LANDING had this from the first commit only.
- **Names that left the theme.** With 11.5.0's roster the check names nothing (298 names before, 285 now).
- **Layers and base size.** No part's sheet has a rule in bare `components`, and the one unlayered rule is the dock's token block. No `rem` escapes `--ui-base-size` that did not before.
- **Witnesses run again.** Chromium: `rail` and `bar` 16 of 16, overlay's `box` 84 of 84.
- **WebKit, cells the landing left unread,** on its own pages: overlay's `host` 46 of 46 (LANDING says 23 were left); the exits' `standing` 44 passed on the phone form, 27 passed and 17 skipped on the desktop; corners' `theme` 4 of 4. corners' `open` 4 of 4.
- keyframes.js's, value.js's and Home Assistant's lines in the carried items are where the letters say. Home Assistant's `u2_marks.ts` is on its local `master`; `origin/master` is of 5 July and doesn't hold it.

### Notes, not blocking

1. Nine rows of MIGRATION's older list of types still give `/sidebar` as their home (`ClickDelegateOptions`, `LazyLoaderOptions`, `ScrollToOptions`, `ScrollTrackerOptions`, `SidebarIndexEntry`, `SidebarSection`, `SidebarState`, `TreeIndexEntry`, `TreeNode`). names-1200 marked its own rows as removed; these need the same.
2. The Configurator's 16 px of new room at its foot is in LANDING and not in the CHANGELOG. The table "Defaults this stage changes" holds overlay's alone: the Select's 4 px feather, the bar and Tailwind's sizes are defaults too.
3. The Select's value lines moved from utilities to `components.glass`. A site's own `flex` on a span in the trigger now beats the clamp, where the clamp won before. That is by the source, and I found no site that has one; LANDING should say it.
4. `docs/canon/conventions.md` (58, 61), `deps-currency.md` (13), `dependencies.md` (35) and `motion-system.md` (52) still name `--focus-ring-shadow`, `tw-animate-css`, HandMark and `useLiquidReveal`. `Toast.vue:120` and `transitions.css:105` name `tw-animate-css`.
5. The overlay across a shadow boundary, the one-Button page's 1,485 B, the boot ceiling and sixteen payload rows are stated as open. They are the later stages' to close, and none is hidden.

### Not read

paths' `parts.mjs` in WebKit; corners' `twelve` there; the demo build; the browser suite; the whole unit suite; any site built on this head. atlas's six Popover lines were not checked, since atlas's `origin/master` is of 16 July and holds none of those files.

### Left on disk

My two archives (1 GB) are deleted and logged. Kept: `tools/critic-1/` and `readings/critic-1/`. `contrast.mjs` reads `trees/c1base` and `trees/c1`, so to run it again put 11.5.0's and the head's builds there. The readings labelled `c1-spot`, `c1-theme` and `c1-open` under `w/` are mine too.

## Round 2

Critic: `claude-opus-5-6`, asserted from its own system identity. 2026-12-29, 15:18 to 16:25. Read at `5d01bf65a`. The tree I built was that head merged with `release/11.5.0` at `eb35d64db`, since that is what the next stage will stand on.

**Verdict: clean. Nothing blocks.** Both blocking items of round 1 are cured, and four notes are left for the stage that merges 11.5.0 and sends the letters.

### Round 1's items

1. **keyframes.js's rail: cured.** The letter, MIGRATION, the README, the CHANGELOG and the recipe's comment now say the same thing, and it is true: the attribute makes the room, the property makes the feather. `:117`, `:176`, the facet's `:100-101`, the `.controls-surface` rule at `:209` and `ROW_MAX_FADES` at `:74` are where the letter puts them on `origin/master`, and the three keys are the ones the script writes. I ran `fold` again in Chromium: 92 of 92. The WebKit log reads 100 of 100 with `rail`; I did not run it again.
2. **The red edge: cured.** The new test passes on the merged tree in Chromium and, by the log, in WebKit. With `3f849818a`'s sheet put back it fails on all six chosen states, light and dark. The rule weighs nothing now, so I looked for an `!important` border it could lose to: only the invalid edge and a closed disclosure's, and both should win. `for-1150/contrast.patch` applies to `eb35d64db`.
3. **Notes 1 to 4: done.** No removed name I searched for is left in `docs/canon`. The only leftovers are the dock comments LANDING lists.

### The merge with 11.5.0, built

`git merge-tree` meets the one conflict LANDING names. With `dark-mode-toggle` at 12,288 and `data-table` at 19,712, the build, the types and the package check pass, and so do that branch's new browser tests for the Select, the Slider and the DataTable, with the new edge test: 90 of 90 in Chromium.

The unit suite has 30 red. Twenty-nine read `docs/tranches`, the history or a demo build, none of which my tree had. **One is real**, note 1 below.

atlas's six Popover lines are right on `u/o95-r12-atlas`, which round 1 did not reach.

### Notes, not blocking

1. **LANDING's account of that merge is short by one line.** `tests/composables/motion/latch-pointer.test.ts:61`, new on 11.5.0, looks for `@layer components { [data-latch="out"]`. Here the layer is `components.glass`, so the test goes red after a merge that shows no conflict there. With the one word changed it passes. Add it to "Not finished" beside `payload.json`.
2. **The feather comes and goes in one frame.** A port at a landed edge reads `--fade-end` 0 and then 16 in the next frame, at the first px of scroll (`readings/critic-2/feather-chromium.log`). It is no regression: on 11.5.0 the site's own switch does the same. But the README and MIGRATION now teach this, the owner's rule is that nothing changes at once, and LANDING doesn't mention it. A site can't ease it alone, since a `transition` of its own replaces the one that carries the port's focus ring.
   - The likely cure is `--fade-start` and `--fade-end` in the recipe's `transition` and its reduced twin. The width then runs from 0 to 16 over the 100 ms I set for `--duration-instant`.
   - **It is not safe by itself.** With it, 12 of 92 `fold` cells went red (`fold-eased-chromium.log`), against none in the control run. The site lands again on any `transitionend` in the rail, so the feather's own ease makes the port 44 px shorter mid-scroll. The letter would need `useFoldLanding.ts` to pass over a `transitionend` whose `propertyName` starts with `--fade-`.
   - The brief rules that the recipe doesn't change, so this is a ruling for the orchestrator. Put it in LANDING as open.
3. That same listener means any transition that ends in the rail, a button's hover among them, can land the port again while the reader is mid-scroll. By the source this is so on `origin/master` today and is not glass's. One sentence in the letter would help the site.
4. Still open, and said so in LANDING: the overlay across a shadow boundary, the one-Button page, the payload rows, the boot ceiling and the final lock.

### Not read

`feather.mjs` in WebKit: it waited for the lock from 15:39 and never got it, so note 2 is Chromium's alone. The whole browser suite on the merged tree. Any site built on this head. Home Assistant's lines, which round 1 read. paths' `parts.mjs` in WebKit.

### Left on disk

`trees/c2` (578 MB), `trees/c2p` (84 KB) and `trees/c2page` (3.8 MB) are mine and no longer needed. Their removal was refused by the permission check, so I did not try again and logged nothing; they are for a person to delete. Kept: `tools/critic-2/`, `readings/critic-2/`, and `c2-eased-chromium.json` and `c2-control-chromium.json` in `readings/scroll/`.
