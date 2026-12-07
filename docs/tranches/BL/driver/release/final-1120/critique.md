# 11.2.0's close: critique

## Round 1

Critic: claude-opus-5-5, 2026-12-06, from before 07:15 (my first log) to 07:52. I did not write the seat's record or patches.

Read: `RECORD.md`, `LETTERS.md`, `version.patch`, `specs.patch`, `docs.patch` and `precepts-p5.patch`, whole. There is no `LANDING.md` in the folder; the record's "For the orchestrator" stands in for it.

Base: release/11.2.0 at 24cb192d1 (= v11.2.0-rc.5), read with `git -C` on `~/Programming/.glass-release-1120`. Three trees under `trees/`, each its own git root, deleted at 07:42 and 07:50 with lines in `DELETED.tsv`, the `trees` folder with them:
- `critic-r1`: a `git archive` of 24cb192d1 with the docs CI reads, `node_modules` linked, the three patches applied with `git am`.
- `critic-sci`: sci-report a881a81c's dashboards (no `.env`), built on rc.4 and on the candidate, `node_modules` cloned from `.u-build/o45-sci`.
- `critic-atlas`: atlas b5fbdd4's `scripts/box-identity` with playwright 1.60.0.

Logs, probes and scripts: `~/.dev-logs/glass-1120/final-1120/critic-r1/`.

### Verdict: does not hold

The three release patches apply, and the pack, the unit suite and the docs read as the record says. Two of the four spec changes do what they claim in both engines. The close does not hold as written:
- G-4 reads a real consumer regression as sampling spread. On atlas's sci dashboards 11.2.0 drops a phone's captions from 14 px to 12.2 px.
- One spec change loses its test's teeth.
- The precepts commands stop halfway, after the push.
- One letter and one SITES line state a false fact about gaggle, and two letters ask for changes their sites already made or do not have on the line named.

### Blocking

**C1. G-4: /bead's difference at 390 is a change, and a regression: the sci dashboards' phone captions fall from 14 px to 12.2 px.**
- The record (G-4, lines 264 to 280) reads /bead's touch-390 difference as a sampling effect: the list collapses by 311 px against 369, and the card's breadcrumb rungs show on release. It says "a ±1 or 2 count cannot be split here into a change and run-to-run spread", and concludes "no box moves on the candidate that does not move on rc.4".
- A-B-A, with the gate as run.mjs calls it (`shift-gate.mjs <url>/bead --cell touch390 --root main --cap 60`). rc.4 and the candidate alternated three times each, one preview server at a time (`bead-aba.sh`, `bead-{rc4,cand}-{1,2,3}.log`):
  - rc.4, three times: 19 shifts, no rungs, list −369.
  - The candidate, three times: 21 shifts, rungs on release, list −311.
  - No spread.
- At rest in the same cell (`bead-root.mjs`, `bead-root.log`), `(pointer: coarse)` and `(width < 768px)` both match on both builds. `--type-caption-floor` reads `.875rem` on rc.4 and `.75rem` on the candidate.
- The root (`bead-critical-slice.txt`):
  - sci's build inlines a critical slice of the entry sheet in `index.html` (`dashboards/vite/critical-css.mjs`). The inline sits after the linked sheet in `<head>`, inside the same `@layer atlas.recipes`, so a token it carries beats the linked sheet's.
  - Since sci-report b343b924 (G7, R-303) the slice carries glass's coarse block, so that a phone keeps the coarse tokens. It finds that block by `COARSE_MEDIA = /^@media\s*\(\s*(?:any-)?pointer\s*:\s*coarse\s*\)$/` (line 205).
  - rc.5 moved `--type-caption-floor: 0.875rem` out of that block into a new `@media (pointer: coarse), (width < 768px)` in `light-dark.css`, compiled `@media(pointer:coarse),not (min-width:768px)`. The slice does not carry the new block.
  - The slice still carries `sizing.css`'s plain `--type-caption-floor:.75rem`, so on a phone the inline pins 12 px on every sci route. rc.4's inline carries both declarations, the 14 px one inside the coarse block.
- What changes for a reader: at 390, `--type-caption` is 12.2 px (0.71rem + 0.21vw) where rc.4 painted 14 px, and under a coarse pointer `--control-text-sm` follows it. The atlas letter promises "captions and small controls at 14 px below 768 px under any pointer"; on sci they get smaller. The state list 58 px shorter and the tap that lands on the map's "South" both come from this.
- The compiled rule itself is sound. Alone in a page (`mq-floor.mjs`, `mq-floor-chromium.log`), it matches at touch 390 and in a 600 px mouse window, and not at 1440.
- Read in Chromium only. The cause is source order inside one layer, which does not depend on the engine.
- Two cures, for the orchestrator to pick one or both:
  - (a) glass keeps the touch floor inside the coarse block, where a known consumer's slice looks for it, and the new block carries only `(width < 768px)`. Phones on sci return to 14 px with no atlas change. A narrow mouse window on sci still reads 12 px until the slice learns the narrow block.
  - (b) the atlas letter asks sci's slice to carry the floor's block as it carries the coarse one.
- Either way, G-4's conclusion and the atlas letter change, and the record names the regression.

**C2. specs.patch: the return-focus wait stops at the first hand-back and no longer sees a late one.**
- The 20 ms wait it replaces covered the close's later ticks. `vi.waitFor(() => expect(calls.length).toBeGreaterThan(0))` returns at the first `focus()` call, and `spy.mockRestore()` follows. A focus that lands later in the same close, after reka's FocusScope `setTimeout(0)` say, is never checked for `preventScroll`.
- The plant: a bare `focus()` after a `setTimeout(0)`, behind the quiet one in `focus-return.ts`.
  - The 20 ms form fails: "focus options: expected undefined to match object { preventScroll: true }" (`late-plant-old.log`).
  - The patch's form passes (`late-plant-new.log`).
- The record's two plants (`@close-auto-focus` removed; the sheet query broken) make the first hand-back bare, so both forms fail on them. That is why its four-way reading missed this.
- The cure, tried: keep the patch's wait, and add a second wait on the event that closes the window. reka clears `data-focus-scope-unmounting` on the scope in the same timeout as its deferred focus.

  ```ts
  const scope = document.querySelector<HTMLElement>(".t-sheet")!; // before the close
  // … the close and the patch's wait …
  await vi.waitFor(() => expect(scope.hasAttribute("data-focus-scope-unmounting")).toBe(false));
  spy.mockRestore();
  ```

  It fails on the plant (`late-plant-cure.log`). It passes clean 3 of 3, run with `sheet-plate.test.ts` (`cure-clean-{1,2,3}.log`).

**C3. The precepts commands stop at release/11.2.0's commit, after the push.**
- Record lines 306 and 307: `update-index --cacheinfo "160000,$NEW,docs/precepts"`, then `git -C "$W" commit … -- docs/precepts`.
- In `~/Programming/.glass-release-1120`, `docs/precepts` is inside the sparse set (`/*`, `!/docs/tranches/` and five files). It is an empty, uninitialised submodule directory: `git ls-files -t` reads `H docs/precepts`.
- I rebuilt that state in a scratch repo: a gitlink, a no-checkout worktree, the same sparse pattern, the empty directory. `update-index` succeeds. The pathspec commit stops with "error: 'docs/precepts' does not have a commit checked out / fatal: updating files failed", because a commit with a pathspec re-reads the path from the work tree.
- Under `set -euo pipefail` the script ends there. Precepts' `main` is already pushed (line 303), and the gitlink is staged but not committed on release/11.2.0.
- The cure, tried in the same scratch repo: check that the index holds only that path, then commit without a pathspec. HEAD's gitlink is then the new commit.

  ```bash
  test "$(git -C "$W" diff --cached --name-only)" = docs/precepts
  git -C "$W" commit -q -m "chore(precepts): P5 names the table's fold (D7)"
  ```

- The master line (309) commits from the main checkout. There the submodule is checked out, so the pathspec form reads its HEAD.

**C4. The gaggle letter and `ports-1112/SITES.md:92`: the freshness readout is not a sheet on desktop, and the line read is not gaggle's newest.**
- The letter ("From 11.1.2 on") and SITES:92, as this seat rewrote it: "The freshness sheet in `Lamp.vue` stays a bottom sheet with its one snap point at every width, so the first point holds for it on desktop too."
- origin/site-redesign 15780887 (29 Nov 22:08, pin 11.1.0), `dashboard/src/report/kit/Lamp.vue`:
  - `const narrow = useMediaQuery("(max-width: 767px)")` (22);
  - `<Popover v-if="!narrow">` with `PopoverContent side="top"` (44, 48);
  - the `SheetContent side="bottom" :detents="[0.5]"` (61) only in the narrow arm.
  - So from 768 px it is a popover.
- origin/site-r-w6 e76a0294 (1 Dec 13:36, pin 11.1.1) and origin/site-deploy-1129 0033fa86 (pin 11.1.1):
  - site-r-w6 is 55 commits past the merge base 576762d70; site-redesign is 1 past it.
  - Lamp.vue is a hover `Popover` (31), with no sheet.
  - `dashboard/src` has no "Go to today", which the letter's 11.2.0 list names.
- The fix: on site-redesign the freshness readout is a popover from 768 px and a one-point bottom sheet below that. The letter also names the line it read against site-r-w6 at 11.1.1, or the orchestrator picks gaggle's line first.

**C5. Two asks the sites do not need as written.**
- atlas. The letter: "Your VizPlate spec needs one change. "P2A-04" … asks the close for at least 10 sizes, gone in 150 to 450 ms … Could you lower them to about 6 sizes and 100 ms".
  - atlas 37f58ec (3 Dec 04:54, "the enlarged figure's close floors are 100 ms and 6 sizes, under the 450 ms ceiling") already made the change.
  - It is on u/rc4-atlas (the letter's "your rc.4 line"), on u/o45-atlas b5fbdd4 and on the three newer `u/` lines: `toBeGreaterThanOrEqual(6)`, `(100)`, `toBeLessThanOrEqual(450)`.
  - The paragraph goes, or becomes one line saying the floors already match.
- Home Assistant. The letter: "I read the house at your local `master`, on 11.1.4", then "delete `ownPress` in `frontend/src/cards/glass-day/phases.ts` and turn the two `test.fails` tripwires into plain tests".
  - Local master (9f8ab52e8, 5 Dec 03:19) has neither.
  - Both are on apx/ui-r16 (5 Dec 03:51, 33 commits not on master): `ownPress` at `phases.ts:179` and `:319`, and `test.fails` at `day_menu.component.ts:214`, in a loop over two held states.
  - The letter names that branch, or says "when apx/ui-r16 lands".

### Should fix (not blocking)

1. `RECORD.md:108` says the WebKit ground "differs by up to 6 per channel". The patch's comment and the banked captures read 6 summed over the three channels, which is the sum `plateOf` compares against 8. Per channel the sum could reach 18, which 8 would not clear. The margin is 2.
2. The CHANGELOG puts `data-slot="modal-scrim"` in the sheet's item. `ModalScrim.vue` renders it under every modal overlay, DialogContent's too, so the line belongs where Dialog's readers find it, or names both.
3. `LETTERS.md`: the slides and dns-analysis letters use `## ` headings inside a letter ("## 11.2.0", "## 12.0.0", "## What you'd do", "## Questions", "## What you'd gain"). That is the level that separates letters, so a reader or a script that splits at `## ` cuts the slides letter into seven parts. Use `###` or bold leads inside a letter.
4. Every visual run's web server logs "Failed to run dependency scan. Skipping dependency pre-bundling", because the demo stories import `@mkbabb/glass-ui/*`. A dependency found at runtime reloads the page, the likely source of the reloads `sampleAcrossReload` now absorbs. The guard is a sound harness fix; the scan failure needs its own row, so the retry does not stand in for the cause.
5. The record's own "not run" list stays open before the tag: the integration critic; the release battery (pixel floors, gate:exits, A-B-A, the demo probe); the full `test:browser` on the candidate.
6. atlas's own `build/critical-css.mjs` (u/o45-atlas) defers every `@media` block. If its slice carries glass's plain `:root` tokens, the out-ordering in C1 has held on atlas's site since before 11.2.0. I did not read further.

### Held

- The four patches' sha256 prefixes match the record, and they apply in order with `git am` on an archive of 24cb192d1.
- The published rc.5 tarball equals the seat's rc.5 rebuild byte for byte, and the candidate's pack differs only in `package.json`'s version. No `11.2.0-rc` string is left outside the CHANGELOG's history.
- The two changed unit files pass on the candidate (2 files, 6 tests). The doc-reading gates pass (17 files and 1 skipped; 290 passed, 2 expected fail).
- The `__frames` guard, in Playwright WebKit 2287 with a planted one-shot reload (`wk-plants.log`):
  - The old spec fails the four fold cells: "Cannot read properties of undefined (reading 'some')".
  - The new spec passes them with `reloads: 1`.
  - A second reload during the retry fails by name in Chromium: "the page reloaded under the frame sampler twice" (`twice2-ch.log`).
- `plateOf` passes on the candidate in Chromium, light and dark, at 1440 and 390. A `border-radius: 50%` plant fails all four cells in Chromium (`plate-ch.log`) and all four in WebKit (`wk-plants.log`).
- docs.patch:
  - DESIGN.md's held-slider exception and the keep-dock-open contract match `Slider.vue` (INTENT_PX 10, the press hold's `enabled` condition) and `useDockHold` (button 0; contextmenu ends the hold unless prevented). No Slider version had a `keepDockOpen` prop.
  - The PagerDots README matches its `:side` binding.
- precepts-p5.patch's bullet is atlas-minor `DESIGN.md` §9 word for word, and it applies to an archive of 2daa6ac.
- The hairline reading: there are 58 relative colours at v11.1.4 and at the base. The `firefox114` floor against Firefox 128 stands as a reading, and its choice is routed to 11.2.1.
- D12: no non-docs commit on master is missing from release/11.2.0, and v11.1.4 and release/11.1.2 are inside it.
- The new barrel names are in the CHANGELOG. The two removed CSS properties (`--slider-range-origin`, `--smear`) were never documented.
- The caption figures in the letters match `scale.css` and `light-dark.css`, outside the sci slice of C1: 14 px at the least on touch and below 768 px, then 13.0 px at 768, 13.5 px at 1024, and 14 px from about 1258.
- The phone-register and repin-leave SITES corrections, and m1-asks SITES:7's WebKit condition.
- Letter references read on the sites' lines:
  - atlas: `site-transition.ts:92`, the drawer spec, EntityDetail, FilterPanel.
  - value.js: `PaletteInspector.vue:531`, `BrowsePane.vue:155`, `Dock.vue:316`, `AdminNamesPanel.vue:28`.
  - keyframes: `SpringPhysicsFacet.vue:532`, `ChannelOptions.vue`.
  - The pins: keyframes and fourier 11.1.0, daraksha 11.0.2, slides 10.1.4, Home Assistant master 11.1.4.

## Round 2

Critic: claude-opus-5-5, 2026-12-06, from before 21:33 (my first log) to 22:49. I did not write the seat's record or patches. A first round-2 critic seat stopped at about 10:26 and left no critique. It did leave an archive tree and a floor probe. I checked that tree commit by commit against the five patches and reused it, and I ran the probe again on my own builds.

Read: `RECORD.md`, `LETTERS.md`, the five patches and `precepts-p5.patch`, whole, and round 1 above. There is no `LANDING.md`; the record's "For the orchestrator" stands in for it. The six sha256 prefixes match the record's table.

Base: release/11.2.0 at 24cb192d1 (= v11.2.0-rc.5), the same in the main repo, in `~/Programming/.glass-release-1120` (read with `git -C` only) and on origin. There is no v11.2.0 tag. npm reads `latest` 11.1.4 and `next` 11.2.0-rc.5. Three trees under `trees/`, each its own git root:
- `critic-r2`: a `git archive` of 24cb192d1 with `node_modules` linked to the main checkout's, and the five patches applied with `git am` in the record's order.
- `critic-r2-sci`: sci-report a881a81c's dashboards (no `.env`), with `node_modules` cloned from `.u-build/o45-sci`. Built three ways: on rc.4 as installed, on the published rc.5 tarball, and on the candidate's pack.
- `critic-r2-atlas`: atlas b5fbdd4's `scripts/box-identity` with its playwright.

All three were deleted at 22:48 with lines in `DELETED.tsv`, the emptied `trees` folder with them. Logs, probes and scripts are in `~/.dev-logs/glass-1120/final-1120/critic-r2b/`. No run was refused or stopped, and zone.log read about 162,000 elements throughout.

### Verdict: holds after fixes

The record's cures stand:
- C1 to C5 and round 1's six should-fix items are met as the record says.
- The candidate builds, tests, packs and verifies as it says.
- The touch floor is back on the sci dashboards in Chromium and WebKit.

One defect sits outside 11.2.0's own files. `specs.patch` removes a test helper that the 11.2.1 menus lane's patch calls, and that patch still applies clean over the candidate. The record does not name it. Three letter passages and one orchestrator line can be tightened. The /usf-integrity reading the record leaves open reads as run-to-run spread over 12 more runs.

### Blocking

**B1. `specs.patch` breaks the 11.2.1 menus lane's patch, which still applies clean over it.**
- `design/menus-1121/cure.patch` (round 3, cut over 24cb192d1) applies to the candidate under `git apply --check`. Its `LANDING.md` says the lane rebases onto v11.2.0 once that is tagged.
- Its new case in `tests/components/select/sheet-plate.test.ts` ("the Select sheet form opens without the hover scroll buttons", `cure.patch:1393` and `:1395`) calls `settleOpen()`. `specs.patch` removes that helper: it becomes `settle()`, and the open wait moves into `openPlate(slot)`.
- Stacked (`stack-menus.sh`: the file's hunk alone over the candidate, restored with `git -C` after):
  - vitest: "ReferenceError: settleOpen is not defined", 1 failed and 5 passed (`stack-menus-unit.log`);
  - `vue-tsc --noEmit -p tsconfig.test.json`: "TS2304: Cannot find name 'settleOpen'" at 141,15 and 143,15 (`stack-menus-tsc.log`).
- A rebase reports no conflict. Only the lane's own test run or CI would find this.
- Two fixes; either is enough:
  - "For the orchestrator" names it, and the lane's re-cut on v11.2.0 calls `settle()` and then waits for the open list (`openPlate("select-content")`). Nothing in 11.2.0 changes.
  - `specs.patch` keeps a `settleOpen()` that runs `settle()` and then the open wait.

### Should fix (not blocking)

1. **Atlas's critical-CSS question.** The atlas letter asks whether a page of atlas's builds with `build/critical-css.mjs`. Atlas's own tree answers it:
   - At b5fbdd4 nothing imports the script. `git grep critical-css` finds only the file and two comments (`build/postcss-custom-media.mjs:7`, `src/design/foundations/breakpoints.css:23`).
   - Atlas's `build` script runs `vite build -c vite.lib.config.mts`, `vue-tsc` and `scripts/build-styles.mjs`, and builds no page.
   - The letter can say this in one line, or ask only about a page built outside that tree.
2. **The colour letter's cost.** The letter asks "Can your budget carry those 25 or so long tasks per pick". It leaves out two sentences of `blob-1112/SITES.md:36` that bound that cost:
   - "Under reduced motion it still lands in one frame."
   - "Load is unchanged as long as the hero's colour and ramp are settled by the time it parks, two frames after it's ready…"

   I did not read either in a browser.
3. **The release battery and the tag.** "For the orchestrator" says `release.sh` "can run as one command". The script stops on an unclean tree, and once every step passes it ends with `git tag -a "$VERSION"`. So that one command also makes the tag. The line can say so.
4. **The /usf-integrity reading.** This round's 12 runs settle it (G-4 below). The atlas letter's "One reading I couldn't settle … in two of four runs on 11.2.0 and in none of four on rc.4 or rc.5" can give the totals, 2 of 10 against 0 of 8 and 0 of 6, or go. The record's open reading in "For the orchestrator" closes the same way.

### Notes

- **C2's second wait.** It reaches past reka's timeout only by `vi.waitFor`'s 50 ms poll. I planted a bare `focus()` at 0 ms, 15 ms, one frame and 35 ms after the quiet one. The cure fails all four. rc.5's 20 ms clock misses the 35 ms plant (`up-focus-{t0,t15,raf,t35}-{new,old}.log`). So the cure catches more than the clock it replaces, though its reach is the poll's, not the unmount event's.
- **An edge in `sampleAcrossReload`.** No run here reached it.
  - A reload's load event can land between two samples, before the next sample reads `before`. That sample then runs on a page that `ready()` has not seen.
  - The sampler takes its `roots` list once, at its start. If the dock has not mounted, every frame reads "", and the cell passes with nothing sampled.
  - Returning null when `roots` is empty would send that sample to the retry.
- **The dependency-scan row for 11.2.1.** 88bb811f3 (3 December, on the base since rc.4) already starts the demo's scan from `index.html`. What still fails in round 1's `plate-ch.log` is the stories' `@mkbabb/glass-ui/*` imports, which do not resolve in an archive tree whose `node_modules` is linked. The row can start from there. I did not read it in a real checkout.

### G-4, followed

**/usf-integrity by mouse at 1440, A-B-A** (`usfi-loop.sh`). Atlas's gate is `shift-gate.mjs <url>/usf-integrity --cell fine --root main --cap 60`. Each run had its own guarded call and one preview server, stopped before the next. The "69%" numeral cell's hover, focus and press either move four boxes by 4 px (five lines) or show the scroll-size change alone:

| | this round | the record | together |
| --- | --- | --- | --- |
| the candidate | 0 of 6 | 2 of 4 | 2 of 10 |
| rc.5's build | 0 of 4 | 0 of 4 | 0 of 8 |
| rc.4 | 0 of 2 | 0 of 4 | 0 of 6 |

- Every run of mine read 60 exercised and 30 shifts, the record's count.
- At 1440 under a mouse, rc.5's sci build and the candidate's run the same program:
  - their scripts are identical once the bundler's chunk names are normalised;
  - their lazy CSS is identical;
  - the entry sheets differ only in the floor's two media blocks, and neither block matches at 1440.
- So the 4 px lines appear in 2 of 10 runs of a build that computes as rc.5's does at that width, and in no run of rc.5's build. That is run-to-run spread, not a change. The record's open reading can close (should-fix 4).

**/bead by touch at 390, once each** (the same loop): rc.5's build read 21 shifts, the card's rung line on release, and the list −311. The candidate read 19 shifts, no rung line, and −369. Both match the record's table.

**The floor in the dist tokens** (`probe/floor-probe.mjs`, `floor-{chromium,webkit}.log`):
- Set-up: `sizing.css`, `scale.css` and `light-dark.css` linked, alone (whole) and with a sci-shaped slice inlined after them. The slice is the plain `.75rem` floor and the build's own `(pointer: coarse)` block.
- One headless browser per engine, a context per cell. Chromium ran under the guard, WebKit under `--exclusive webkit`.
- Each figure is `var(--type-caption)` and `var(--control-text-sm)`, which matched in every cell. Each is the same in both engines and in light and dark (40 readings per engine).

| | touch 390 | touch 1024 | mouse 600 | mouse 800 | mouse 1440 |
| --- | --- | --- | --- | --- | --- |
| rc.5, whole | 14 px | 14 px | 14 px | 13.04 px | 14.38 px |
| the candidate, whole | 14 px | 14 px | 14 px | 13.04 px | 14.38 px |
| rc.5, slice | 12.18 px | 13.51 px | 12.62 px | 13.04 px | 14.38 px |
| the candidate, slice | 14 px | 14 px | 12.62 px | 13.04 px | 14.38 px |

- On a page that loads the whole sheet, the candidate computes as rc.5 does in every cell.
- With the slice, the touch floor holds on a phone and on a tablet held in the hand. The narrow mouse window stays at 12.62 px, as the record and the atlas letter say.

### Held

- **The patches and the readings.**
  - The patches apply in order with `git am`.
  - `read.sh` ran 21:33:54 to 21:37:52, each step under the guard. Build, demo build, typecheck, unit, pack and `verify:package` all returned 0.
  - Unit: 345 files and 3,015 tests. The JSON report shows 3,014 passing (3,009, plus the 5 expected fails, which it counts as passes) and 1 skipped, the record's figures.
  - Pack: 927 entries, 1,171,039 B, unpacked 3,233,910 B, version 11.2.0. `verify:package` reads CLEAN against the rebound ratchet.
  - `version.patch` changes only the root version in `package.json` and in two places in `package-lock.json`.
- **C1.**
  - The floor tests bite. On rc.5's `light-dark.css`, the two floor cases and `proportion-register`'s width-query count fail (3 failed, 29 passed). On the candidate, 32 pass (`up-floor-on-{rc5,cand}.log`).
  - On sci, the candidate's inline critical slice is rc.4's byte for byte; rc.5's lacks the floor.
- **C2.** As in Notes. Clean 5 of 5 with `sheet-plate.test.ts`, 6 of 6 each run (`up-clean-*.log`).
- **C3.** The commands' preconditions held at 22:49, all read-only. I did not run the commands.
  - Precepts was on `main` at 2daa6ac, with origin's `main` the same.
  - The release worktree's gitlink was 2daa6ac, and its index was empty.
  - The patch applies under `--check`.
  - Neither glass-ui nor precepts has a hook that would run.
- **C4.**
  - gaggle b4ebd351 is 61 commits past `origin/site-r-w6` e76a0294, which pins 11.1.1.
  - The place seat's label is "Back to today" (`DockSteps.vue:18`), and the letter names no "Go to today".
- **C5.**
  - Home Assistant: `ownPress` is at `phases.ts:179` and `:319` on `apx/ui-r16` (a67ecc175, 33 commits past `master` 9f8ab52e8), and is not on `master`. The `test.fails` is at `day_menu.component.ts:214`. Both lines pin 11.1.4.
  - Atlas's P2A-04 floors are as the record says.
- **The letters.**
  - `LETTERS.md` has eleven `## ` headings for eleven letters. Each opens "Hi" and ends "Thanks,\nMike".
  - The slides letter's references hold on `npig` 3cec2cb: `package.json:25` (10.1.4), `DeckView.vue:164`, `HomeView.vue:27` and `Slide01.vue:35`.
  - The register lint finds nothing.
- **The CHANGELOG.**
  - It has one `## 11.2.0 — 2026-12-06` section, and no rc string is left in the file.
  - No line passes 90 columns, and the register lint and the id families find nothing.
  - Two names in the rc sections are not in the fold, `--sheet-fade` and `leave-finished`. Both are in 11.1.4's own entry.
  - Against 11.1.4's declarations, the only new name in the root barrel is `useRootScrollLock`, and the section names it. The 64 subpaths are 11.1.4's, and `.published-roster` is unchanged from 11.1.4.
- **The width block.** `dist/styles/tokens/light-dark.css` ships `(width < 768px)` as written. Range syntax is inside the build's floor (`chrome120`, `firefox114`, `safari16.4`, `ios16.4`).
- **D12.**
  - The only commit on master outside release/11.2.0 that touches anything outside `docs/` is the merge 1483be54e, and its 11.1.1 side is inside release/11.2.0.
  - `git diff release/11.2.0...master -- . ':!docs'` is empty.
  - `.glass-release-1112` is on `release/11.1.2` at 7d760cd54 (= v11.1.4), left in place.

## The publish check

Checker: claude-opus-5-5, 2026-12-06 23:57 to 2026-12-07 00:02 EST (from `date`). I did not release 11.2.0. Read: `PUBLISH.md` whole, `RECORD.md` whole and rounds 1 and 2 above. Only reads: `git log`, `git show`, `git ls-remote`, `gh run view`, `npm view`, `curl` of the public registry, and the seat's logs in `~/.dev-logs/glass-1120/rel-final/`. No build, test or browser.

One slip of mine: a `git fetch` of the tag wrote a local ref `v11.2.0-checkfetch` (at the same tag object, 560a98be1). I deleted it with `git tag -d` a minute later. Nothing was pushed, and the local tags read as before.

### Verdict: clean

Every claim in `PUBLISH.md` that I could read against GitHub, npm and this Mac holds. Nothing blocks.

### Read against the world

- **The tag and the branch** (`git ls-remote origin`):
  - `refs/tags/v11.2.0` is tag object 560a98be18075a09b3d7b9cebe00486e25a3274c, peeling to 8c931641b0098ad654a4b094968f5968977a7ef9.
  - The message is `glass-ui v11.2.0`, the form of `release.sh`'s `git tag -a "$VERSION" -m "glass-ui $VERSION"`.
  - `refs/heads/release/11.2.0` is 8c931641b. `v11.2.0-rc.5` still peels to 24cb192d1.
- **The history past rc.5.** `24cb192d1..8c931641b` holds six commits and no others: a61d52bcb, dc0ea61fe, a8fac8d6e, 12946ea5a, 336dc0630 and the gitlink 8c931641b.
  - Each of the five has the stable patch-id of its patch (floor, version, specs, docs, ratchet, in that order).
  - The six patches' sha256 prefixes match RECORD's table.
  - 8c931641b changes `docs/precepts` alone, 2daa6ac to 576ef9d.
- **Precepts.** origin's `main` is 576ef9d74f674f5018f4ca7b48607cc43fc97498, equal to the release head's gitlink and master's. Its one commit over 2daa6ac has `precepts-p5.patch`'s patch-id and touches `motion-canon.md` only.
- **Private paths.** I grepped every pushed diff and message for `O41`, `O62`, `daraksha`, `/Users/`, `.dev-logs` and token shapes. That covers the six commits, precepts' commit and the tag object. No hit.
- **ci.yml run 47751383471**: push on release/11.2.0 at 8c931641b, success, 04:44:31Z to 04:47:16Z.
- **release.yml run 47751750698**: on `v11.2.0` at 8c931641b, success on every step, 04:47:46Z to 04:51:04Z.
  - Its log reads "publishing 11.2.0 as latest (registry latest: 11.1.4)". That matches `dist-tag.mjs`'s rule: latest only when the version is above the registry's latest.
  - The publish line is `npm publish --ignore-scripts --access public --provenance --tag "latest"`. The log shows shasum 515cbc77…, 927 files, the signed provenance statement and logIndex 4285610746, then "+ @mkbabb/glass-ui@11.2.0".
- **The registry** (`npm view` and the registry document):
  - `latest` 11.2.0, `next` 11.2.0-rc.5, `release-10` 10.1.6.
  - 11.2.0's integrity is `sha512-WFzm4OXu…T21thJg==`, its shasum 515cbc77cf0e97e808d801096f202b65bebd2295, fileCount 927, unpackedSize 3233910 and gitHead 8c931641b. Its time is 2026-12-07T04:53:40.142Z.
- **The attestations**, decoded:
  - one npm publish v0.1 statement and one SLSA provenance v1 statement;
  - both name `pkg:npm/%40mkbabb/glass-ui@11.2.0` with a sha512 that is the integrity's (585ce6e0…);
  - the provenance names `release.yml` at `refs/tags/v11.2.0`, `gitCommit` 8c931641b0098ad654a4b094968f5968977a7ef9 and run 47751750698 attempt 1, with logIndex 4285610746.
- **The tarball** (downloaded to my own folder):
  - 200, 1,170,703 B; its sha1 and sha512 equal the shasum and integrity.
  - 927 entries and 3,233,910 B unpacked, RECORD's pack. `package.json` reads 11.2.0, and `dist/index.d.ts` is there.
  - Its contents equal the round-2 candidate pack (`final-1120/r2/cand2-pack/`) file for file.
  - Against the published rc.5 tarball, only `package.json`'s version and `dist/styles/tokens/light-dark.css` differ. The touch floor is back in the `(pointer: coarse)` block, and the second block is `(width < 768px)` alone: floor.patch and nothing more.
- **The CHANGELOG.** glass-ui packs `dist` and `MIGRATION.md` only (`files`). Neither 11.1.4's nor rc.5's tarball has a CHANGELOG, so the section is read in the tagged tree. At 8c931641b it has one `## 11.2.0 — 2026-12-06` section (lines 3 to 457), no `11.2.0-rc` string, and no line over 90 characters.
- **deploy-demo.yml run 47752120254**, success, 04:51:07Z to 04:54:50Z.
  - Its headSha reads origin's master (468f382cf), as a workflow_run does. Its log checks out `ref: 8c931641b…` with `TAG: v11.2.0`, and "HEAD is now at 8c93164".
  - It waited ten tries for "npm latest = 11.2.0: deploying v11.2.0", then deployed.
  - It read "lineage PASS: a Production deployment references 8c93164." and "served-build PASS: https://glass.babb.dev/ serves the built asset set".
- **master.**
  - The merge commit a3e3a91ea has parents f88eb16b4 and 8c931641b.
  - `git diff release/11.2.0 master -- src package.json CHANGELOG.md tests` is empty, and so is the diff outside `docs/`.
  - f88eb16b4 changes `docs/precepts` alone, and master's gitlink is 576ef9d. The merge base is 82d8691c8, with 345 paths on the release side, as recorded.
  - origin's master is still 468f382cf (1 December), an ancestor of local master, 300 commits behind it. Neither a3e3a91ea nor f88eb16b4 is the tip of any remote head.
  - The three modified SITES files stay modified and uncommitted.
- **The release worktree.** It is on `release/11.2.0` at 8c931641b, level with origin. Nothing is untracked, and none of the three wrappers is on disk, ignored or not. Only `dist/`, `dist-demo/`, `node_modules`, `tests-visual/.cache/` and `tests-visual/test-results/` are ignored, as `PUBLISH.md` lists.
- **Left running.** No process names `.glass-release-1120`, `rel-final` or `glass-1120`, and port 64565 is free. The node listeners on the Mac belong to sci-report's pages-serve, the wedding servers and an atlas vitest run, none the seat's.
- **Deleted and left.**
  - `rel-final/vite-cache-final` is gone, with its line in `DELETED.tsv` (23:56:10, 10948K).
  - `.glass-release-1112` is on `release/11.1.2` at 7d760cd54, clean, left. `rel5/` is untouched.
- **The battery**, read from the seat's logs, not rerun:
  - chain-a: all six steps rc 0. Unit: 345 files, 3,010 passed and 5 expected fails. Browser: 3 files, 42 passed. `verify:package`'s JSON: `terminal` CLEAN, ratchet 3233910 `equal: true`, roster 292.
  - The three pixel-floor verifiers read GREEN and twice "the floors bite". The renderer reads Chrome for Testing 149.0.7827.55 on ANGLE Metal.
  - The 16 exits parts each rc 0, totalling 498 passed and 90 skipped. Every part's count equals rc.5's table (`rc5/RECORD.md` 3c), and `tests-visual/release-11-1-1*` has no change from rc.5 to v11.2.0.
  - The demo probe: 11 routes, each 200 with no console error, page error or warning; 15 canvases, all drawing.
- **The letters and the record.**
  - The register lint finds nothing in `LETTERS.md`, `RECORD.md` or `PUBLISH.md`.
  - The four round-2 notes are in place: the atlas letter's `build/critical-css.mjs` answer (lines 206 to 208); the colour letter's reduced-motion and settle-by-park sentences (416, 423); RECORD's "run as one command it also makes the tag" (380 to 383); the 2 of 10, 0 of 8, 0 of 6 totals (atlas letter 264 to 266, RECORD 393 to 397).
  - The head says 11.2.0 is published, and each of the ten letters that names 11.2.0 opens "11.2.0 is out".

### Note (not blocking)

`PUBLISH.md`'s tarball line puts the gap between the published 1,170,703 B and the local pack's 1,171,039 B down to release.yml packing its own build. The contents are the same file for file, so the gap is in the compression alone. rc.5 shows the same gap: 1,171,040 B packed here, 1,170,705 B published.
