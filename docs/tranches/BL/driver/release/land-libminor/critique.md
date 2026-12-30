# 11.5.0, part 1 of 2: the critic's record

## Round 1

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-24, 11:13 to 11:18.
- Verdict: **holds after fixes**. No fault found in the code. Two rows block, and both are in the record.
- Tree: `trees/critic1`, a `git archive` of `release/11.5.0` at `517321067` without `docs/`.
- **No browser ran in this round.** The low-disk flag has been up since 11:02 (27 GB free; it clears above 40), and the guard refused my first heavy run, the whole unit suite. I didn't try it again. So everything painted below is read from the seat's logs and code, and not taken again.

### Blocking

1. **The words LANDING gives part 2 for `--focus-ring-reach` are wrong twice** ("For part 2", item 1, the tile and upkeep line).
   - "Set it yourself only to give another room." A ToggleGroup with a `shape` now declares the token on itself (`toggle-group/styles.css`, 51), so a value set on `:root` or on any box round the group no longer reaches it. On the tile lane's patch it did. Only a value on the group itself, by a utility or an unlayered rule, gives it another room.
   - "`--focus-ring-reach` follows `--focus-ring-offset` on the page, on a group or round it." The group does. The token on any other box follows the page's offset alone, as the README and `scale-paper.css` say. A site that clips and follows this line pads too little.
   - The fix: write that a group with a `shape` works out its own room from the offset it sees; that the token elsewhere follows the page's; that another room for a group is set on the group. Put the same sentence in the group's README, which doesn't say that a value set round the group is not read.
2. **"Every lane's witnesses pass on the head in both engines" is more than was read.** Parts' `routes` (60 cells) was never run in WebKit, here or in its lane. The table leaves it out without a word. Upkeep's `hydrate` is 48 cells of 320 there. `edge` can't run there, since that engine doesn't emulate forced colours, and `render` needs no engine, but LANDING says neither. The brief asks for each lane's witnesses in both engines. Run `routes.mjs --eng webkit` on the head, which the script already takes, or name it as unread in State and give it to part 2. Say why the other two are absent.

### Notes, not blocking

1. LANDING's row for `90de32718` says the page's level doesn't reach a *dark* shadow root in WebKit 2370. The log shows that it reaches neither: `material-r4-2370.log`, "on the page, no line", has a blur of 16 in light and in dark. Ruling 3 has it right.
2. The primary Button now takes 58% of the house warm in light, where the lane had 24%, and 50% in dark, where 11.4.1 had 16%. I found no site that sets `--glass-capsule-warm` on the refs I searched, so each one gets the honey and the brown over its own colours. The readings are over the demo's grounds only. Fourier has about ten primary Buttons, value.js four and keyframes.js two. Part 2's site builds should capture one for each, and their letters should say it even where they name no fill today.
3. In dark the primary and the secondary are 0.017 apart at the closest place on the page. It was 0.006 on 11.4.1. The rule asked for is met; the two still look alike there.
4. A bare `isLive` stops at a shadow root: `closest("[inert]")` doesn't see an inert box round the host. No site is known to do that.
5. `perf:count` rounds, so half a pass a frame can hide under a budget. That is what the brief asked for.
6. The whole browser suite last ran before `537580540` and `517321067`; the two files that failed were run again. Part 2's exit gate has to run it whole, in both engines.
7. gaggle's `origin/master` is from May and holds no site, so the branches the seat read are the right ones. LANDING could say so.

### What held

- **The merge drops nothing.** I took every line each lane's patch adds (upkeep, material, accessibility, tile `cure.patch`; defaults, parts `cure-on-lanes.patch`) and looked for it at the head. 49 of 7,455 are absent, and each one is replaced by a later lane's ruling or by one of the cures. The resolutions in LANDING's table account for the source lines.
- **It removes nothing.** No custom property declared on 11.4.1 is gone from the sheets, and the only line `package.json` loses is the private script `profile:bundle`.
- **The witnesses bite.** With one source file at a time put back to its state before the cure, the unit files read: the drag 6 red of 15, the link 2 of 15, `useHydrating` 1 of 6, the crowd 4 of 10, the route 1 of 19, the demo's server render 1 of 1. On the head all of them pass.
- **The entry names and the types** pass on the head, with the seat's own `dist` beside my tree. The seat's scratch tree equals the branch in `src`, `demo`, `tests`, `scripts` and `package.json`.
- **The drag's order is right.** The speed is held while the drag is on, the flag falls, and `commitIfSettled` runs once after it, so a release that has already settled still reports. The early return with no spring clears the flag.
- **The place of the Buttons**, from the seat's JSON: 60 of 60 and 6 of 6 in each theme, as LANDING says. The hovered destructive label in dark, 4.02 and 3.86, is the same on 11.4.1. In the captures of the Buttons page the primary stands out, in light and in dark.
- **The chosen row under more contrast**: the inset edge takes no room, the keyboard's ring is an outline and still draws, and forced colours keep their own rule.
- **The counts**: 53 commits; `perf:count` 13 of 13; 3,832 units pass and one fails, the boot ceiling; the material lane's sixteen reds are all `one-field`, and its second reading with the width back has none.
- LANDING, ROOT and `sites.txt` pass the register lint.

### Not taken

- Any cell in Chromium or WebKit, the whole unit suite, `npm run payload`, and a build.
- No site was built. I searched their refs for the names above.

### Left on disk

`trees/critic1` (32 MB) and five small `trees/critic1-*` files. The permission check refused their deletion, and I did not try another way, so `DELETED.tsv` has no line from me. Nothing reads them.


## Round 2

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-24, 12:20 to 13:15.
- Verdict: **clean**. Both of round 1's blocking rows are cured, and nothing new blocks.
- Tree: `trees/critic2`, a `git archive` of `release/11.5.0` at `ef67abfac` without `docs/`. The disk flag was down, so browsers ran. Logs and the probe: `readings/critic-2/`.

### Round 1's two rows

1. **`--focus-ring-reach`: cured.** The three parts in "For part 2" match `toggle-group/styles.css` and `scale-paper.css`, and the group's README says the same. The commit changes the README alone.
2. **`routes` in WebKit: cured.** Its two logs give 26 of 28 and 31 of 32. The three failing cells and their counts of boxes (43, 12, 12) are Chromium's. The five `hydrate` logs add up to 320. LANDING names `edge` and `render` and says why each is absent.

### What I ran on the head

| run | Chromium | Playwright WebKit |
| --- | --- | --- |
| the whole browser suite | **554 of 554**, the first whole run since the last two cures | 181 of 181 in 8 of its files (the docks, the press, the Slider's touch target, the Sheet's flip, veil, presence) |
| a probe of my own | 72 of 72 | 68 of 72 on 2311; the four are my probe's, since that engine has no `Touch` constructor |
| the Buttons' place | read from the seat's log | 60 of 60 and 6 of 6 in each theme, on my own build, equal to the seat's figures |

- **The build is the seat's.** My library and demo match its `dist` and `dist-demo` file for file, so its readings are readings of this head.
- Types pass and `verify:package` is clean. In the unit suite the one real red is the boot ceiling. 30 more failed in my tree for want of `docs/` and a commit, and passed once it had them. `payload` names 29 entries, as LANDING says.
- The probe asks what the seat's cells don't, light and dark, 1440 and 390:
  - a link to a field two regions deep, both closed before, twice over, and one in a single Accordion with another item open above it;
  - a tab drag cancelled twice in a row, the second taken up while the first returns, then a release, from the first and the middle tab, in left-to-right and right-to-left pages;
  - a hidden neighbour that is shown later: the area is whole, and is cut at the next touch (Chromium);
  - the arrow keys of a line, a cell and a plain group, and of a Slider, in both directions;
  - a chosen Select row with and without more contrast: every row stays 32px tall, and the edge shows inside it.
- I looked at the primary Button in light, in dark, in a dark box on a light page, at a level of 0 and with more contrast. It stands out from the secondary in each.

### Notes, not blocking

1. fourier has 15 primary Buttons in 12 files on `origin/master`, not "about ten". Its letter should say 15.
2. "The browser suite last ran whole before `537580540`" is now out of date for Chromium. WebKit still owes the files I didn't take.
3. A link followed 90ms into a region's close, with the opt-in on, puts the focus on the trigger and the region stays shut. The region isn't findable until it has closed, so the browser announces nothing. No row claims otherwise.
4. `isLive` still reads `closest("[inert]")`, which stops at a shadow root. As in round 1, no site is known to need more.

### Not taken

- WebKit: my first run of its browser files, a larger set, was stopped by its own 9-minute limit before it printed a result. I ran 8 of them again with a line for each test, and they passed in 4.4 minutes. The rest are the exit gate's.
- The lanes' own witnesses, which I read from the seat's logs, and any site build.

### Left on disk

`trees/critic2` (593 MB), its `trees/critic2-*` logs, and `readings/place/critic2-webkit.json`. The permission check refused the deletion of the tree, and I did not try another way, so `DELETED.tsv` has no line from me. Nothing reads them.


# 11.5.0, part 2 of 2: the critic's record

## Part 2, round 1

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-29, 10:29 to 10:59.
- Verdict: **holds after fixes**. The Button cure, the bounds and the census hold. value.js breaks on the head, two sentences are untrue, and the gate is owed again.
- Tree: `trees/critic3`, a `git archive` of `release/11.5.0` at `222fe6487` without `docs/`. Its `dist` and `dist-demo` equal the seat's file for file. Logs, scripts and pictures: `readings/critic-3/`.
- **No WebKit cell ran.** My one WebKit run waited over twenty minutes for the lock and never started, so I stopped it. Everything about WebKit below is read from the seat's logs.

### Blocking

1. **value.js's needle leaves its thumb, with a mouse and on touch, and the offered patch cures only the mouse.** Read in Chromium on the seat's own builds of `val-431`, light and dark (`needle-chromium.log`, `needle-chromium-*.png`). The needle is the 1px mark in the middle of each channel thumb.

   | value.js's build | left, top of the mark, mouse | touch |
   | --- | --- | --- |
   | at its pin, 11.1.0 | 10px, 10px: the middle | 10px, 10px |
   | on 11.5.0 | -2px, -2px: the thumb's corner | -2px, -13px, and moved a further 0 to 16px by the value: above the track |

   - LANDING says the needle moves "whenever glass's sheet loads second". In value.js's build it does, so this is a fault on that page and not a chance of one. No letter or CHANGELOG line names it.
   - With `land-1142/rows/1-mark-on-1150.patch` on the head, a mark drawn by the same rule reads 16, 16 in a 36px thumb with a mouse (right), and -2, -6 with a shift by the value on touch (still wrong): `needle-patched-chromium.log`. The patch covers the `not (pointer: coarse)` block alone. The coarse rules are older (11.3.1 has them) and outweigh the site's rule in either order. value.js comes from 11.1.0, so it meets both in this move.
   - The fix: land the patch; cure the coarse rules the same way, or give value.js's letter the edit that keeps its mark on touch; add a touch cell to the witness; read value.js's build again in both engines.
2. **The CHANGELOG's Select sentence is untrue.** "At the usual sizes every height is the one you had: 40px, or yours, whether you set it by class (`h-8`), in CSS (`height: 32px`)…". A trigger with block padding of its own grows, since `min-block-size: fit-content` counts the padding (`c3-chromium.log`, mouse):

   | class | 11.4.1 | the head |
   | --- | --- | --- |
   | `h-8 py-2` | 32 | 40.9 |
   | `h-7 py-1.5` | 28 | 36.9 |
   | `h-9 p-2` | 36 | 40.9 |
   | `height: 32px` in CSS, with `py-2` | 32 | 40.9 |

   "Two cases aren't covered" leaves this third one out. The 11.4.2 landing found it and cured it on its own branch, so 11.5.0 would also undo what 11.4.2 fixes. Take that cure, or write the case down. I found no site at the refs read that sets both.
3. **"The letters say it" is untrue of the quiet Button.** Its words take another ink in light wherever a site has one. The letters to keyframes.js (16 quiet Buttons in its templates), speedtest (14, which take its own strong ink) and the invitation (8 outside the admin, which sets both inks) don't mention it. value.js's (26) says it only as a reason under Increase Contrast. Add the line to those four, and correct LANDING.
4. **The gate and the site builds are owed again.** Item 1 changes a built file, as LANDING says of both patches. The row-4 patch (a DataTable's keys move the focus off the screen) should go in the same step, since 11.4.2 will have it and this minor would lose it. On the final head: the exits gate, the browser suite in both engines, `payload`, the pack, and the builds of the sites that moved. `u/school-grades-sci` and `apx/press-w9` were built at older commits than their letters cite. atlas (`u/o95-r13-atlas`), sci-report (`u/o95-r13-sci`) and Home Assistant (`master` `9986dcb76`) have newer refs of 29 December that were neither built nor read.

### Notes, not blocking

1. webkit-phone part 2 failed once and passed once: a 40ms gap in a film where 33 is allowed. The next whole gate reads it again. If it fails there, read it on 11.4.1 beside the head.
2. The boot ceiling stands 511 B over the graph, so the two patches may pass it. Rebind it in the commit that already does so, or say why it moves twice.
3. On value.js and keyframes.js the honey is a colour neither palette has (`captures/sites/sheet.png`). LANDING puts it to the owner as a question, which is right. Show him that sheet first.
4. LANDING says the sweeps of the motion gates in WebKit lost two of 136 pages on 11.4.1. The comparison there is 84 and 85 against 86 and 88, so it isn't a like count.

### What held

- **The Buttons' words**: 4,640 of 4,640 in Chromium on my own build, the same lows as the seat's. A page of my own, with and without more contrast, on the page and in a `.dark` box on a light page, at rest, hovered and pressed under Reduce Motion: nothing under 4.5:1. The two WebKit logs read 2,320 each. The lows before the cure are in the seat's logs.
- **The unit cases bite**: with the Button's sheet of `ef67abfac` put back, 3 of 135 fail; on the head all pass.
- **The census**: my own read of the sources finds no custom property gone and no entry gone, and the same dependencies as 11.4.1.
- `payload`: 74 inside their bounds. `verify:package`: `CLEAN`, 11.5.0. Types pass. The boot ceiling, the entry names and the server render pass.
- **The gate's counts add up**: 554 in each engine over the same 22 files, and sixteen exits parts with a passing run each.
- The commits are four, by explicit path, each what its message says. Nothing is tagged or pushed.
- LANDING, SITES, ROOT and the CHANGELOG's section pass the register lint.

### Not taken

- Any WebKit cell, the exits gate, the whole unit suite, and any site build of my own. I used the seat's built copies.
- I spot-checked the letters' claims and read the script; I did not check each of the 744.

### Left on disk

`readings/critic-3/` and `readings/contrast/critic3-chromium.json`. `trees/critic3` and `trees/critic3-base` are deleted, with a line each in `DELETED.tsv`.

## Part 2, round 2

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-29, 18:07 to 19:05.
- Verdict: **holds after fixes**. Round 1's needle and quiet Button rows are cured, and its padding cases too. The head isn't ready to tag: it has a Slider fault it adds itself, and a part of the record is out of date.
- Tree: `trees/critic4`, a `git archive` of `release/11.5.0` at `071c5df3b` without `docs/`. Its `dist` equals the seat's file for file. Logs and scripts: `readings/critic-4/`.
- **No WebKit cell ran.** I queued for the lock for about half an hour in all, behind runs that had waited over an hour, and withdrew. The low-disk flag also stopped browsers from 18:08 to 18:28. What is said of WebKit is read from the seat's logs.

### Blocking

1. **A range with close ends moves the wrong end under a mouse.** LANDING says so itself, and I read it again: 4 of 4 close-ends cells fail in Chromium, light and dark, 1440 and 390 (`chromium.log`: a press on the lower end leaves it, and moves the upper from 56.1 to 50). 11.4.1 doesn't do this.
   - The cure is ready. `land-1142/rows/1-press-on-1150.patch` has been there since 14:26, applies to this head, and passes: 22 of 22 in the Slider's three browser files in Chromium (`chromium-patched.log`). LANDING doesn't name it. It hasn't run in WebKit anywhere.
2. **A nested dock speaks one press twice, with the old name.** It was ruled into this branch at 10:40, and it isn't here. Nobody had reproduced it; I did, in the unit environment (`nested-dock.test.ts.txt`, `nested-dock.log`). A press on a seat that goes from Play to Pause gives "Play" from the inner dock and "Play" from the outer. It wants the cure in `useDockRun.ts` and a browser cell in both engines. It is older than this branch.
3. **A Select in large type grows from 40px to 102, 97 or 168 with a long value, and 11.4.2 has cured that.** The CHANGELOG now says so truthfully, but if 11.4.2 goes first, as planned, this minor undoes a fix. Fit `49c7f253d` to this branch's touch heights and take the lines out of the CHANGELOG and MIGRATION, or rule that the minor means it. Its diff doesn't apply as it stands.
4. **LANDING says 11.4.0 and 11.4.1 aren't on npm and that only the owner can renew the token. Both are live**, since 15:27 and 15:33 today, through npm's trusted publisher. The registry gives 11.4.1 as `latest`. That was over two hours before LANDING was last written. Correct "What the release seat takes", and take the npm row out of the owner's questions: it asks him something he has already done.
   - `v11.4.1` is on `c7432612c`, which dates its CHANGELOG 2026-12-29. That commit isn't in this branch, whose 11.4.1 heading says 2026-12-24. Take the date.
5. **atlas's and sci-report's letters and builds are at older refs than those sites' newest.** The brief asks for the newest by commit time.
   - atlas's is `u/o95-r13-latch-atlas` `4d63055b`, on **11.4.1** since 17:29. sci-report's latch branch, `ff4f32c8f` when I read it, has been on **11.4.1** since 17:36. Both letters open with an older pin, and both say "11.4.0 with it, which none of the sites has yet", as every letter does. That is untrue now.
   - With `tools/letters.py` pointed at the two refs, 8 claims miss: atlas's three lines in `containers.css` and its pin; sci-report's two in `grades-tokens.css`, `MapLegend.vue` 89 and its pin (`letters-newest.txt`).
   - LANDING knew of the side branches and built none. Build both, and read both letters again there.
6. **The whole gate is owed again** on the head that has 1, 2 and 3, in both engines, with `payload`, the pack and the site builds. That round should read the parts that hold a Slider or a Select in WebKit too: after round 2's cures the lanes' witnesses were read in Chromium alone.

### Notes, not blocking

1. Home Assistant's `master` moved again at 18:12, to `08a183792`, whose message names the engine only. Its branch `apx/union-w12` is on 11.3.1 and moves 20 of the letter's claims. Read the letter again when that merges.
2. Two WebKit cells of `dialog-leave` ("opened again mid-fade") failed once and passed once. The 11.4.2 seat saw the same cell fail once in Chromium. That agrees with the seat's reading, a wait with too little room, but it now has two sightings. Have the cell press on a state it reads and not after 70ms.
3. On touch a Slider's value now lays out one unseen box a frame. The seat's figure, 9.9ms over 240 frames, is from a desktop engine and not from a phone.
4. On value.js the honey still reads as a colour from another palette (`captures/sites/sheet.png`). It is put to the owner, which is right.

### What held

- **The needle**: in the seat's pictures of value.js it stands in the thumb's middle, light and dark, mouse and touch, in both engines. The thumb's change from a circle to a rounded square is in the letter.
- **On the head in Chromium**: `mouse-target`, `slider.touch-target`, `enlarged-text`, `key-row` and the 24px cells, 92 of 92.
- `payload`: 74 inside their bounds. `verify:package`: `CLEAN`, 11.5.0. Types pass.
- **The unit suite**: 3,797 pass. The 33 that fail all want `docs/`, a built demo or a commit, which my tree doesn't have. The seat's own run is 3,834 with none.
- **The letters** at the refs they name: 791 of 791, my own run of the script.
- The key row's code: the header's room, a box's padding, a tall row and a fixed ancestor are each handled, by reading.
- `071c5df3b` changes the CHANGELOG and MIGRATION alone, and the gate's lines add up to what LANDING says. Nothing is tagged or pushed.
- LANDING, SITES, ROOT and the CHANGELOG's section pass the register lint.

### Not taken

- Any WebKit cell, the exits gate, a demo build, and any site build of my own.

### Left on disk

`readings/critic-4/`. `trees/critic4` is deleted, with its line in `DELETED.tsv`.
