# Round 1

- Critic: `claude-opus-5-6`, 2026-12-29 03:26 to 03:35. Read against `cure.patch` `ce757ade864b…`, `cure-on-ahead.patch` `c44262b06969…` and the ten rows, on my own `git archive` of `222fe6487` without `docs/`.
- Verdict: holds after fixes. Eight blocking.
- **What I could not run.** The guard has held DISK-LOW since 03:13 (39 GB free; it clears above 40), so it refused every browser run and the full unit suite. I repainted no pixel in either engine. Contrast figures below marked "computed" are WCAG ratios of the shipped tokens over the shipped alphas. The rest was run or read.

## Blocking

1. **The stack it was proved on is out of date, and the patch doesn't apply to today's.** paths-1200's `cure.patch` was rewritten on 12-29 at 00:22:32, before `cure-on-ahead.patch` (01:56:33). The stack uses its 12-24 13:04 cut. The new cut puts every rule in `@layer components.glass`. I laid that change on the lane's own `ahead` branch: `git apply --check` gives 20 errors, and `--3way` leaves conflicts in six files: `menu.css`, `deep.css`, `grasp.css`, `rim.css`, `veil.css` and `tokens/glass.css`. Taking this lane's side leaves `@layer components {` in all six, and a rule there beats every part's sheet and every site rule in that layer that weighs less. sheets-1200 has had a `cure.patch` since 02:49:55, and LANDING, written at 03:26, says it had none. (This lane's patch applies clean over overlay-1200 and sheets-1200 on 11.5.0; no witness has run there.) Rebase, name the layer, run the witnesses again.

2. **Home Assistant's letter breaks its theme generator.** I ran `generateThemeYaml` from `apx/press-w9` against the cure's `dist`. As the site stands: `glass-ui defines no --input-on-glass`. With the letter's three lines: `glass-ui defines no --glass-level (via glass-well)`. The generator writes each bridged colour as a literal, and `--glass-well` holds `var(--glass-level)`, which glass only registers and never declares at `:root`. With the well's row taken out it completes. The letter needs a line that works, run through the generator.

3. **value.js's letter leaves its test red.** I made the letter's changes in `ink.ts` and `test/ink-real-composite.test.ts` (`val-431`) and ran the file: 10 of 16 fail. Eight are the browser pixels recorded on the old plate. Two are the headroom tests, which expect an ink that can't be reached on a light plate, and there is none now. The letter also leaves out `PRODUCER_BACKDROP_SATURATE = 1.5` in `ink.ts` (saturation is 1 now) and `test/ink.test.ts`, whose `veilCardBound` holds the old inks and which expects some light plate to turn its ink. I could not run that second file.

4. **Coloured words fail on two of the five rungs in dark, and no witness looks.** Row 7 lifts `--primary` and the error red inside `.glass-wash`, `.glass-quiet`, `.glass-overlay-plate` and a Select's list. `.glass-floating` stands at the wash's alpha and `.glass-overlay` at the quiet's, and neither is in the list. Computed over white: on floating, `--primary` 4.06:1 and red 3.53:1; on overlay and a Sheet, red 4.03:1. A Toast, the Configurator's panels, a Sheet and `<Surface tier="floating">` stand there. The CHANGELOG says both read 4.5:1 "on a dark plate over a white page", and the brief binds `--primary` to that. `extra.mjs` draws the words on a Card, a wash, a quiet plate and a Popover only.

5. **LANDING claims a reading nobody took.** "`--primary`, red and status words on plates: 84 of 84". The scene draws primary, red and quiet words; `--success`, `--warning` and `--info` are never drawn (7 words, 6 grounds, 2 themes make the 84). Computed over white in dark, `--info` reads 3.87:1 on wash and floating and 4.41:1 on quiet and overlay. In light over black all three read 2.6 to 3.3:1 on any rung, and 3.3 to 3.4:1 on the solid card, so there they are marks and not words. Read them and rule on them, or take the claim out.

6. **The pictures for question 3 don't show question 3.** The owner is asked to choose between two blurs. The left side is all of 11.5.0's material and the right all of 12.0.0's, so in dark the plate's colour and alpha change too, and LANDING says so itself. In `dark-1440-display-card.png` what moves is the plate's colour. The pair has to be the cure with 11.4.0's radii (10, 14, 16, 20 and 22px, saturation 1.5) beside the cure as built.

7. **A closing Toast draws a filter that shows nothing.** `glass/dissolve.css:49` starts `--vap-rest-blur` at `--glass-blur-floating-radius`, which is 0px now, and the saturation starts at 1. Both keyframes end at 0px and 1. So `.glass-vaporize[data-state="closed"]` holds `blur(0px) saturate(1)` for the whole exit, over a plate that had no filter at rest. This lane's own token comment says `blur(0px)` still costs a layer, and the CHANGELOG says none is left. `lenses.mjs` reads pages at rest and can't see it. The file's account of a backdrop that outlives the panel is untrue now too.

8. **Records that would mislead the landing and the sites.**
   - LANDING lists six visual specs to change. It leaves out `adaptive-glass`, `adaptive-glass-live`, `glass-depth`, `dark-material`, `button-glass` and `on-glass-fg`, which drive the `--glass-backdrop: light` bucket this lane deletes. `glass-depth` also wants the deep filter at level 0 and in that bucket.
   - `semanticTokens.material`, exported from `./tokens`, loses two names and gains `--glass-veil-tier`. MIGRATION doesn't say so. Nor does it give the new deep, grasp and `--top-layer-backdrop-blur` values, or the page-wide `::selection`.
   - atlas's letter doesn't settle the rest of its block: the chrome paper after it, `:is(.glass-floating, .glass-overlay):not([data-plate="firm"])`, and the two `--dock-plate-*-border` lines, each marked in atlas's file as deleted with the register. It says only "if you keep those".
   - The full lens run has no log for this patch's finder. LANDING says so. It is a gate, so it runs again before this closes.

## Smaller

- Deep glass grades backwards: 5.05, 7.05, 9.05, 2.1 and 3px from wash to overlay, so a deep menu is thinner than a deep wash, though the token's comment says a menu is thicker than a control. The test that held the order had its assertion taken out. `glass/deep.css` still prints the old table (10 + 1.75 to 27).
- The seated `--ink-perimeter: 0.55` that kept a field's edge at 3:1 under a theme with a lower rung is gone, with no word in MIGRATION. No site read here sets that token.
- In dark an open Dialog's veil is a filter over the whole window, on the no-GPU and opaque paths as well. The base filtered there too. `a11y-fallback.css` says no plate samples at rest on those paths.
- `useGlassBackdropLuminance` can still write `--glass-backdrop`, which no rule reads. That goes to dock-plate-1200 in writing.
- H1-G23 reads `.css` and `.vue` for `var(--glass-plate-*)`. A state written as `hover:bg-glass-quiet` or `bg-(--glass-plate-quiet)`, or in a `.ts` class string, passes it. None exists today.
- "A filter there could see only the plate it stood in" is Chromium's reading. No engine here has drawn it for Safari, so MIGRATION should say so.
- sci-report's `grades-tokens.css` (228) is the declaration on `u/school-grades-sci` and a comment on `u/school-grades-p3`, the branch the letter names. atlas's `containers.css` lines are one lower on its newest branch.

## What held

- The rows and `cure.patch` give one tree (`519a9fb163a8`) on `222fe6487`, and `src/` there is the same as at `09425567c`.
- The style, gate, Button and Surface tests on the cure: 606 pass and 2 fail, one for want of `docs/`, one for want of `dist/`. The 27 failures in its full run are the missing `docs/`.
- No removed name is read in `src/` outside the dock, and no dock file is edited.
- The route, and FL-16 kept to the dock, follow the records. W-H.6 with no code is allowed by its own section 7, on the Chromium reading.
- fourier's letter: every `.hue-chip` is a ToggleGroupItem, so `--toggle-tint` reaches it.
- The held plate no longer reaches a Slider: only the dock mounts the carriers, so Home Assistant can delete that rule.

# Round 2

- Critic: `claude-opus-5-6`, 2026-12-29 06:50 to 07:45. Read against `cure.patch` `5b56612b9935…`, `cure-on-ahead.patch` `a9c11542b755…` and the ten rows, on my own `git archive` of `222fe6487`, and on `release/12.0.0` at `3f849818a`.
- Verdict: holds after fixes. Three blocking, all small. Round 1's eight are closed but for the row's info, success and warning words in item 1 below and the stack in item 2.
- **What I could not run.** WebKit: my probe waited from 07:06 to 07:35 for the lock, which the dock's own runs held, so I stopped it. My figures are Chromium's. The disk flag held browsers back from 06:53 to about 07:00.
- My probe and logs are in `readings/critic2/`.

## Blocking

1. **A held Button and a warning word read under 4.5:1 on dark plates, and the records say none does.** `contrast.mjs` stands a Button on the page and on a Card. I stood all eight, off and on, on every rung, in a Popover and in a Sheet, over the page, black and white. In dark over white, a quiet Button that is on and is pressed fails:

   | Host | neutral | destructive |
   | --- | --- | --- |
   | wash | 4.33 | 4.14 |
   | floating | 4.33 | 4.14 |
   | Popover | 4.38 | 4.14 |

   Every other Button, Chip, Badge and toggle cell passes. A `--warning` word on a menu's highlighted row reads 4.22 over white; `--success` passes. The base was lower in each (a Popover 4.16 and 3.94, the row 4.04), so nothing got worse. But the brief binds every label, pressed included, in every cell. LANDING says "Every Button label, at rest, hovered, pressed, focused: 4,640 of 4,640", the CHANGELOG says `--warning` holds in dark, and MIGRATION says it needs no lift. Cure the seven cells and add the hosts and the row's three status words to the witnesses.

2. **The stacked patch is cut for a tree that has been replaced.** `release/12.0.0` has held paths, names, scroll, corners and overlay, merged over 11.5.0, since 05:40, before this round's 06:29 stack. LANDING doesn't mention it. `cure-on-ahead.patch` does not apply there: five files are refused. With the blobs at hand three conflicts are left, `package.json`, `music-staff/styles.css` and `utilities/base-misc.css`, one or two lines each. "The library doesn't build on it" and the two moved test titles are both already settled on that branch, so item 1 under "For the landing" sends the reader to do work that is done. Cut the patch on `release/12.0.0` with sheets-1200's newest (07:02) and rewrite that section. Two things to carry: keep `--radius-surface` in `music-staff`, and leave `prepare` out of `package.json`.

   I settled the three and ran the witnesses there, so the move is safe: the library and the demo build; the style, gate and component tests fail in the same six places as without the lane (they want a build) and in `dissolve.test.ts`, which passes with `docs-canon.patch`; `extra.mjs` and `measure.mjs` read as on the cure, with the same two known failures; `contrast.mjs` 4,640 of 4,640; 160 page loads and 49 kinds of lens, 0 dead. sheets-1200 was not in that tree.

3. **Three gaps in the records.**
   - The wedding tracker is one of the brief's sites, read from its deployed bundle through the wedding desk. No record names it, not even as unread. Read it, or say so and give it to the landing.
   - daraksha's page was the page the brief wanted O-338 read on. LANDING says it wasn't built and does not list it under "For the landing". List it.
   - MIGRATION says the *words* a site paints with `--primary`, `--destructive` or `--info` are lifted in a dark wash, quiet, floating or overlay plate. Fills made of them are lifted too, to lightness 0.8, and only the matching `-foreground` goes dark with them. White on `--primary` falls from 2.45 to 1.95:1, on `--destructive` from 2.81 to 1.98. I found no site that does it (a pattern search of thirteen refs), but the line has to say that a fill's words must be `--primary-foreground` and its kin.

## Smaller

- On the round's own stack 36 unit tests fail with or without the lane, among them the ones that check a menu row's transition list and the part sheets, which this lane edits. A fault of this lane's there would not have shown. On `release/12.0.0` they pass.
- "An opaque card still computes `blur(0px)`" in LANDING is the frame scene's `--glass-level: 0`. `.glass-opaque` and the opaque Surface compute `none`, which is what fourier's letter says. Name the one that was read.
- The frame rates, the count behind `budget.json` and `plate-reads-plant.log` are round 1's build (12-28, 23:40 to 23:53). The Card has not changed since, but the gate has gained its second rule, so its plant log is older than the gate. The record should date them.
- `liquid-fill.css`'s header has a line that ends in a colon and a space, with its sentence broken. That is the one trailing blank `git apply` warns of.
- `surfaces-pager.css:34` and `tokens/glass.css:111` still explain a `--glass-backdrop` query, and nothing reads one now.
- Three comments cite work items or sections (`WAVES:662` in `Toast.vue`, `§4b` in `animations.css`, `§7` in `liquid-fill.css`). They were there before and the lane rewrote the lines around them.

## What held

- The rows and `cure.patch` give one tree, and its files are the same as the lane's own.
- Home Assistant's letter: on `apx/press-w9` the generator throws as it stands and writes the theme with the letter's changes.
- value.js's patch applies to `val-431` and `origin/master`, and the three ink tests pass, 79 of 79, on this package.
- Every removed name found at thirteen site refs, atlas's newest branch among them, has its line in a letter or is a comment. `site-check.py` reads 136 lines and no file is missing.
- A closing Toast computes no filter, coloured words read 384 of 384, and the status marks 96 of 96, run again on `release/12.0.0`.
- Of my 3,060 cells over all hosts, no cell that read 4.5:1 or more on the base reads under it on the cure.
- No dock file is edited, and the question 3 pictures now differ only in blur and saturation.

# Round 3

- Critic: `claude-opus-5-6`, 2026-12-29 09:33 to 10:05. Read against `cure.patch` `9f2672c76967…`, `cure-on-ahead.patch` `ea71508b651c…` and the ten rows, on my own `git archive` of `222fe6487`, and on `release/12.0.0` at `3f849818a` with sheets-1200's 07:38 cut.
- Verdict: holds after fixes. Four blocking. Round 2's three are closed as written, but the cure for its first opened item 1 below.
- **What I could not run.** WebKit: my run waited for the lock from 09:47 to 10:02 behind a dozen others, and I stopped it. My figures are Chromium's. Round 3's inks are still unread in WebKit, as LANDING says. I didn't time a frame, and I built no site.
- My probe, its page and its logs are in `readings/critic3/`. It reads each row at rest, highlighted and pressed, with and without Reduce Motion, light and dark, over the page, black and white, at 1440.

## Blocking

1. **On a solid menu the coloured words vanish from the highlighted row.** Put `data-surface="opaque"` on a `DropdownMenuContent` in dark. On the highlighted row `--primary`, `--destructive`, `--info` and `--warning` words compute alpha 0 and paint nothing, over any page. 11.5's CHANGELOG (11.3.0's section, line 1391) tells sites to set exactly that attribute "on the content of a menu, popover, tooltip or select". On the base the red reads 6.93:1 there and the warning 5.81.

   The rule that defines `--_plate-red`, `--_plate-primary`, `--_plate-info` and `--_plate-warning` (`overlay-plate.css`) leaves out `[data-surface="opaque"]`. The rule that reads them on a highlighted row (`menu.css`) leaves out only `[data-plate="firm"]`. An undefined one makes the row's registered colour fall to its initial value, `transparent`. On the base both rules had one condition. It is the same on the lanes ahead. Make the two conditions one, and put a solid menu in `hosts.mjs`.

2. **A Command's highlighted row reads under 4.5:1 in dark, and on a solid plate it got worse.** `hosts.mjs` reads a DropdownMenu only. The lift for a highlighted row is keyed to `.glass-overlay-plate` and `select-content`. A Command stands on neither: its README says it holds no plate, the demo's snippet is `<Command class="glass-floating">`, and `CommandDialog` stands on a solid Dialog. Highlighted, in dark:

   | Command on | over | primary | red | info | warning |
   | --- | --- | --- | --- | --- | --- |
   | a Dialog (`CommandDialog`) | any page | 4.38 (6.18 on the base) | 3.81 (5.27) | 4.17 (5.89) | 5.81 |
   | a Card | the page | 4.45 (6.62) | 3.87 (5.64) | 4.24 (6.31) | 5.90 |
   | a Card | white | 4.05 | 3.53 | 3.86 | 5.38 |
   | `glass-floating` | white | 4.03 | 3.98 | 4.15 | 4.27 |
   | `glass-wash` | white | 3.98 | 3.94 | 4.10 | 4.22 |

   The first two rows are the ordinary dark page. The base's figures there are its own at the same cell. The CHANGELOG says these words hold "on every plate, light and dark, and on a menu's highlighted or held row", and MIGRATION says a Dialog and a Card need no lift. The lanes ahead read the same. The lift belongs to the row, whatever it stands on. Add the Command to the witness on all five rungs and in a `CommandDialog`.

   One more from the same probe: the red on a menu's current-page row (`aria-current="page"`) at rest reads 4.49 over white.

3. **The primary Button no longer stands off further than the secondary in dark over a white page.** The brief holds that order in every cell. LANDING says "still does", from 4 cells: the neutral pair at rest, on a Card, over the page. I read both tones on the page and on five rungs, at rest, hovered and pressed (18 cells for each tone, theme and ground):

   | dark | base | cure |
   | --- | --- | --- |
   | neutral, over the page and over black | 36 of 36 hold | 36 of 36 |
   | neutral, over white | 18 of 18 | 13 of 18 |
   | red, over white | 18 of 18 | 3 of 18 |
   | red, over the page and over black | 1 of 36 | 0 of 36 |

   Neutral loses on the page in all three states (0.570 against 0.583 at rest) and at rest on wash and floating (0.025 against 0.047). The red pair is close to one colour in dark, `#553c34` against `#563d34`, and was reversed on the ordinary page before this lane. Light reads as on the base. Either cure the pair, or rule in LANDING which grounds the order is held on and why, and take "still does" down to what was read. The red pair needs a line of its own in either case.

4. **An invalid field's placeholder falls under 4.5:1.** On the page in light over black, at rest, hovered and focused, it reads 4.21:1 (`#705942` on `#decbc7`). It read 4.88 on the base, where the fill was solid. The fill is see-through now and the red wash is mixed into it, and no witness reads an invalid field. In a plate, and in dark, it holds. Cure the ink or the wash on that state, and read the field's states: value and placeholder, valid and invalid, on the page and on each rung.

## Smaller

- "A filter there sees only the plate it stands in" (MIGRATION, README, the note in `veil.css`) is not true of a rung inside a floating or overlay plate. Those have no filter now, so they don't stop an inner one from seeing the page. I put `blur(8px)` inside an 89% plate over black and white stripes, and pixels moved by up to 14 in 255 (`nest.log`). Turning it off is a fair choice. The reason given for it is wrong for those two plates.
- `hosts.mjs` runs under Reduce Motion only. My probe ran both ways and found no cell that fails in one alone.
- atlas and sci-report have newer branches than the letters name (`u/o95-r13-atlas` 09:17, `u/o95-r13-sci` 09:07). In atlas's, every removed name is at the line its letter gives. In sci-report's, all are but `--glass-blur-quiet`, at 231 where the letter's branch has 234, and the letter gives that line for `u/school-grades-sci`.

## What held

- The ten rows in order and `cure.patch` give one tree (`d0f11438dcaa`). `cure-on-ahead.patch` applies clean to the branch with sheets-1200 on it and gives the lane's own tree (`4433aa442e19`), and the branch under it is `3f849818a` file for file. sheets-1200's cut has not changed since.
- `site-check.py` reads 136 lines and no file is missing. I read the ones it prints by eye, and each says what its letter says.
- On a DropdownMenu, on a firm one, and on a Command in a Sheet, every coloured word holds at rest, highlighted and pressed, but for the current-page red above. The seven cells of round 2 are cured.
- The style, gate, Button, menu, Command, Toast and Surface tests on the lanes ahead: 822 pass, 30 fail. I read the failing titles, and they are about files under `docs/`, a built `dist` or a built demo, none of which my tree had.
- Reduced transparency switched on over a drawing Aurora paints the page's ground, and the field comes back when it is switched off, with no error either way.
- No dock file is edited.

# Round 4

- Critic: `claude-opus-5-6`, 2026-12-29 12:16 to 12:40. Read against `cure.patch` `36722afad99a…`, `cure-on-ahead.patch` `fa2a0f1e5989…` and the ten rows, on my own `git archive` of `222fe6487`, and on `release/12.0.0` at `3f849818a` (still its head) with sheets-1200's 10:39 cut (`85326efa1d8a…`, still its newest).
- Verdict: holds after fixes. Two blocking, both about a filled mark on a row, and both have one cure. Round 3's four are closed as they were written.
- **What I could not run.** WebKit: my run waited for the lock from 12:17 to 12:38 and I stopped it. The inks of rounds 3 and 4 are still unread there, as LANDING says. I built no site, timed no frame and did not run the lens finder or the captures again.
- My probe, its scenes and its logs are in `readings/critic4/`. "The cure" below is the lanes ahead with this lane on them.

## Blocking

1. **A Badge's words vanish on a held row in light, under Reduce Motion.** Put `<Badge tone="info">`, `"success"` or `"warning"` in a `DropdownMenuItem` or a `CommandItem`, with glass's own theme, and hold the row. The plate and the words are both `#1c1917`: 1.00:1. It is so for all three tones and every Badge variant I read (default, secondary, outline), in a glass menu, a solid one and the palette. On 11.5.0 every one of those cells passes (`c4-base-badge.log`, `c4-stack-badge.log`).

   The held row sets `--info`, `--success`, `--warning` and `--primary` to `--accent-foreground` (`menu.css`, the `:active` rule under `prefers-reduced-motion`). Those tokens are fills as well as words, and in light the three tones' `-foreground` is the same dark ink as `--accent-foreground`. It came in with round 2's cure of the held row; no critic had put a fill on a row. `material-bound.test.ts` ("every ink a row carries takes the row's own while it is pressed") pins it, and `hosts.mjs` reads words on a row and never a fill. The brief holds 4.5:1 for every label at rest, hovered, pressed and focused.

2. **On a solid plate or a Card, the row lifts a fill and leaves its words behind.** The row takes `--primary`, `--destructive`, `--info` and `--warning` to lightness 0.87 in dark. Only the glass plates' own lift moves the matching `-foreground`, so where there is none, a theme whose dark `--primary-foreground` is white loses the label. With school-grades' dark pair (`#cc0000` under `#ffffff`, `grades-tokens.css`), a `--primary` fill with `--primary-foreground` words, on a highlighted row:

   | on | 11.5.0 | the cure |
   | --- | --- | --- |
   | a solid menu | 5.89 | 1.55 |
   | the palette | 5.89 | 1.55 |
   | a Command on a Card | 5.89 | 1.55 |
   | a glass menu | 5.89 | 11.12 |

   Held under Reduce Motion, the first three read 1.24. That breaks this round's ruling that no cell on a solid plate reads lower than on 11.5.0 unless it still passes. MIGRATION tells a site the matching token is what its words have to be, because it "goes dark with it"; on these rows it doesn't, and the bullet speaks only of the glass plates. Glass's own theme is safe here, since its dark `-foreground`s are dark already. I found no site that draws such a fill in a row today; the pair is a site's, the row is mine.

   One cure serves both: wherever a row moves one of these colours, it moves that colour's `-foreground` with it, on the same clock and from the same box, to a dark ink where the fill is lifted and to one that reads on `--accent-foreground` where the row is held. Then read a Badge of each tone, and a fill under a white `-foreground`, in `hosts.mjs`: in a glass menu, a solid one, the palette and a Command on a Card, at rest, highlighted and held, light and dark. Correct the MIGRATION bullet and the "held under Reduce Motion" one to say what the fills do.

## Smaller

- `witness/order.mjs` lists light over black at 36 of 42 in both tones. LANDING speaks of light over the theme's page only, which is right, but MIGRATION's and CHANGELOG's sentences on the order are headed "in dark", so nothing says light over another page isn't promised either.
- A site whose dark `--destructive-foreground` is white reads 2.81 on a red fill in a solid menu at rest, where it read 8.72 on 11.5.0. The solid menu no longer lifts the red, and that pair already fails on the page (2.87), so it is the site's own.

## What held

- The ten rows in order and `cure.patch` give one tree (`94bd0cd80185`), the one LANDING names. `cure-on-ahead.patch` applies clean to the lanes ahead and gives the lane's own tree (`41ec45cb3d41`). My archive of `3f849818a` without `docs/` is the tree they built on. No dock file is edited.
- Round 3's items 1 and 2: `hosts.mjs` on my own build, every new scene, light and dark, 1440: 4,566 of 4,566. No word computes clear. Checked and radio items, a highlighted row in a group, and motion on, read with my own probe, hold as well.
- Item 3: `order.mjs` on my build, 36 of 36 gated pairs. The words and the edge figures for a white page are the ones LANDING gives, and the three documents say the ruling.
- Item 4: a field in error holds in hosts the lane did not read: a Popover, a Sheet, a Dialog solid and glass, a NumberField, a Select's trigger and `.input-pill`, at rest, hovered, focused and both. The lowest field reading is 4.83, a valid placeholder in a Popover.
- The reason for one filter a plate is corrected in MIGRATION and the CHANGELOG.
- The style and gate tests on the lanes ahead: 694 pass, 30 fail. By title the failures want files under `docs/`, a built `dist` or a built demo, which my tree lacked. Types are clean.
- `site-check.py`: 162 lines, no file missing. I read the ones it prints, and each is what its letter says.
