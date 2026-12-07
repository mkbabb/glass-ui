# The 11.2.1 rings lane: critique

## Round 1

Critic, 2026-12-06 10:09 EST. Model `claude-opus-5-5`. Verdict: **does not hold**. Five blocking items, six should-fix items, eight notes.

### How it was read

- Base: release/11.2.0 at 24cb192d1, unchanged since the build. I made my own archive tree (docs/ left out) and rebuilt the stack from each lane's own patches: menus-1121 less 190 (16 rows in LANDING order), `dock-linger/cure.patch`, reduced-1121 rows 01-06 and 08-13, and sheets-1121's `cure-without-d15.patch`. Every tree hash equals the seat's (`845ea83`, `1c8fa99`, `0611759`, `3bdf065`, `41446c7`).
- The twelve row patches applied with `git am` over the stack, and `cure.patch` applied alone, give the same tree, which is also the seat's `trees/cure` head. Every sha256 in LANDING matches.
- I read LANDING, ROOT, SITES, the CHANGELOG lines and all twelve patches in full.
- Witnesses are mine: `critic-r1/w/mounts/crit.vue` and `critic-r1/probe.mjs`, built from the stack and from the cure. Each ran in Chromium 149 and Playwright WebKit 26.5, light and dark, and again under Reduce Motion. Readings are in `critic-r1/readings/`. Two small reads ran on the seat's own builds: `chipborder.mjs` and `quieton.mjs`.
- Units: vitest `--maxWorkers=2` over the 82 test files that read a touched file. 1,084 pass and 9 fail, all on the seat's base failure list (docs/ and dist/ absent). `vue-tsc --noEmit` passes on the cure.
- My tree (33 MB) is deleted and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. To re-run the probes, rebuild a tree as above.

### Blocking

**B1. Row 137: a selected DataTable card shows no keyboard focus.**

- What happens: 137 moved the selected card's mark from `box-shadow` onto `outline` (`data-table/styles.css`, `.data-table-card.data-table-row-interactive[data-state="selected"]`, specificity 0,3,0). A selectable card also carries `.focus-ring` (`DataTable.vue:344`), and `.focus-ring:focus-visible` (0,2,0) is in the same layer, so it loses. On a selected card, focus and selection now share one outline.
- Reading (`chromium.json` and `webkit.json`, cells `selectedCard` and `otherCard`): a keyboard focus on the selected card changes 1,680-1,684 px on the base and 0 px on the cure, in both engines and both schemes. An unselected card still changes 1,688-1,697 px.
- Under forced colours, 235's Highlight arm paints the same single line.
- Cure: keep the selection mark off the focus channel (an inset `box-shadow` or the border, at its 3:1), or give the selected card its own `:focus-visible` arm that restates the house ring outside the selection line.

**B2. Row 236: under Reduce Motion the house ring still cuts.**

- The `reduced-motion` layer sets `transition-duration: 0s` on every element, and restores colour legs only through `--_transition-reduced` on its list (`a11y-overrides.css:95-111`).
- `.focus-ring` and `.button` are not on that list. `.control-surface`, `.interactive-item` and the menu rows are on it, but their reduced lists carry no `outline-color`.
- Reading (`chromium-reduced.json` and `webkit-reduced.json`): the Button's ring goes 0 → 1 in one frame on focus and 1 → 0 in one frame on blur, in both engines. The field's ring still fades under Reduce Motion (0, 0.01, 0.06 … in Chromium; 0, 0.06, 0.32 … in WebKit), so its fade is the model to follow.
- A ring's colour fade moves nothing, so it belongs under Reduce Motion as the field's does. LANDING read 236 without Reduce Motion.
- Cure: an `outline-color` leg in each reduced list the row's rings ride, with `.focus-ring` and the triggers added to the restore list (or given a reduced list of their own).

**B3. Row 236 claims every ring, but leaves most of them cutting.**

- Placement row 236 says: "The row claims every rule that restates the ring, not `.focus-ring` alone." The build covers `.focus-ring`, the disclosure trigger and `.menu__trigger`.
- After 137, 139 and 140, these rules each restate the ring and have no clear resting outline, so they still cut in and out: the Switch, Checkbox and Radio face (`control-bit.css`), the Slider's track and thumbs, the sortable handle, the Timeline mark, SegmentedTabs, FadingScroll, `.card[role="option"]`, the command field and palette, the Dialog's close, the popover plate, the input bar, DarkModeToggle and `.interactive-item`.
- Reading (`chromium.json` and `webkit.json`), in both engines and both schemes: the Switch, Checkbox, Slider and tab rings go 0 → 1 in one frame on focus and 1 → 0 in one frame on blur. The Button fades in about 6 frames.
- The outward text claims more than the build:
  - keyframes' note: "Every focus ring fades in and out over 100 ms";
  - daraksha's note: "Rings fade in and out … instead of cutting";
  - the CHANGELOG line opens with "A focus ring fades in and out".
- Cure: either give each restater the resting clear outline and its leg, or narrow the row's claim, book the rest as a named rider, and correct the two notes and the CHANGELOG line.

**B4. Row 142: a disabled Switch's thumb changes in one frame.**

- The thumb's transition list is `translate` alone (`switch/styles.css`), so the new `background-color` and `box-shadow` on `:disabled` land at once.
- Reading (`disable` cell): over 16 frames after `disabled` flips, the thumb shows one value from the first frame, both ways, in both engines and both schemes. The face's fill, by contrast, tweens on its own list.
- Nothing changes instantly. Cure: add `background-color` and `box-shadow` legs to the thumb's list.

**B5. Row 144: a quiet toggle that is on does not answer hover or press.**

- The on rule (0,4,0) comes after the quiet hover and `:active` arms, which have the same weight. Its fill is `--fill-selected`, the same value the press uses.
- Reading (`quiet-on.json`, Chromium, light, Reduce Motion): the on toggle reads alpha 0.12 at rest, under the pointer and held down on the cure. On the base it read 0, 0.05 and 0.12. The off toggle is unchanged.
- Under Reduce Motion there is no squish, so an on toggle shows nothing at all. That breaks the breath-of-life edict and the aim of 147 next to it.
- Cure: an on arm that still steps past `--fill-selected` on hover and on press.

### Should fix

**S1. Row 147 copies derived values.**

- The light press spells `var(--glass-veil-resting) * 1.1` again. That is `--button-hover-veil`'s own value, which exists only under `(hover: hover)` and `:hover`. Declare the step once, on `.button`, and read it in both arms.
- The dark press at 16 % leaves the dock seat's ladder (hover 8 %, press 11 %, selected 14 %). Specular's ROOT ties this press to that ladder. Name the rung: the seat's 14 % if it reads, or state why 16 %.

**S2. Row 141 repeats the firm plate's literal.** `--muted-foreground: hsl(28 25% 22%)` repeats `glass/surface-axis.css:115` word for word. The Dialog also sets its own levels (0.5, 0.3, 0) beside the firm plate's (0.25, 0.1). Take the firm plate's seat, or share one token for the ink.

**S3. G-SD1 is not closed.**

- The pill Chip's border is 0 px in both schemes (`chip-border.json`).
- `--accent-edge` has one reader, the selected Chip's `border-color`, and paints nothing. The same is true of the `prefers-contrast: more` border-color arm.
- `glass-chip.css` still says the border carries the selection. `accent-tone.css` still offers `--accent-edge-strength` as a rim knob.
- Give the edge a channel, or record the dead knob as a rider. If `--accent-edge-strength` is public, removing it is not a patch change.

**S4. "The W-K.4 rider has no library sites" does not hold.** `.input-pill:focus-visible` (`control-surfaces.css:139-147`) still draws `outline: none` with a 2 px shadow at 30 % of `--focus-ring-color`. That is the 1.91:1 recipe, spelt inline where 137's grep does not see it. No src component and no consumer markup composes `.input-pill`. Name it as the rider, or retire it.

**S5. The site notes miss changes that show.**

- keyframes (KeyboardShortcutsModal, MbabbMenu's confirm) and fourier (AdminTokens, PaperSearchModal, ConfirmDialog, ExportModal, VisualizationView) use the default glass Dialog. Their notes do not mention 141's lighter light plate.
- atlas: `dashboards/vft-germination/styles/vft-tokens.css:56` sets `--focus-ring-color: var(--vft-accent)`. Every glass ring there now takes the vft accent at full strength, so the note's line "in light the ring is the same ink as before" is wrong for that dashboard.
- value.js (five demo rules) and keyframes (three demo rules and a contract test) draw their own rings from `--focus-ring-shadow`. Those stay a 30 % shadow beside glass's full rings. daraksha's note says this; theirs do not.
- keyframes' Reverse and preview toggles keep their fills, but their glyphs take the full ink when on.
- The fade lines go with B3.

**S6. Row 145 overrides a documented knob on the Slider.** `--value-mark-color: var(--foreground)` on `.glass-slider` shadows the register's documented `--value-mark-color` (`value-marks.css:27`) for any site that sets it higher up. No consumer sets it today. Say so in the comment, or move the Slider's ink into the register's default path.

### Notes

- N1, row 140's look: the light ring is now hsl(24 10% 10%) at full strength, 8.5 to 15.7:1 where 3:1 is owed. Every site's rings go from half-strength to full ink in a patch. The token reason in ROOT holds, but the weight is the owner's call; put it beside riders 1 and 9.
- N2: 145's disabled ink is a literal 0.6 beside the shared `--opacity-disabled`. Other disabled controls stay at the shared rung.
- N3, 144 with 145: a pressed destructive quiet Button inks `--button-tone` (the full-chroma `--destructive`), not 145's darkened quiet ink. Read its words in light.
- N4: dock-1112's `cure.patch` moved after the build. It was ea84a77 at 10:01, where LANDING records 10aa775. It still applies with this cure in both orders, and all four beside lanes applied before this cure apply too. Update LANDING.
- N5: the pager dot's ring is round around the 24 px hit cell (44 px on a coarse pointer), not around the pip, as its new comment says.
- N6: the correction to specular ROOT:108-109 sits in this lane's ROOT. It needs routing to specular's record, since the lane cannot write there.
- N7, unread in paint: under forced colours, `.tl__mark:focus-visible { outline-color: Highlight }` (0,2,0) loses to the scoped `.tl__mark[data-v-…]:focus-visible` (0,3,0) in the same layer. The ring still shows in a forced system colour, but it may not be Highlight as LANDING says.
- N8: 64 (d), the toned Chip's ink, the Timeline and hue two-tone rings and the forced range end are recorded as owner questions and riders, as the brief allows.

### What held

- The O-225 census: the nine rules on the base that read `var(--focus-ring-shadow`, comments excluded, are all moved. `--focus-ring-shadow`, `--shadow-focus-ring` and `--dock-ring` stay defined, and no live rule reads them.
- No new public name, no new export and no new custom property, so semver holds for 11.2.1.
- The Button's ring fades in and out over about 6 frames with no motion preference, in both engines and both schemes. An unselected card's ring shows.
- Row 139's hand-back holds: a key in the list (`SelectContent`'s keydown) re-marks keyboard, so the ring comes back. `focusVisible` is typed in TypeScript 6.0.3.
- Row 210: CSP15's assertions (a thumb or track outline after two arrows under forced colours) match what the lane read on the glass Slider.
- The scoped `:not(.dark *)` in LabeledField emits as written. atlas's Badges are `sm`, so 145's `md` step does not reach them.
- The four beside lanes apply with this cure in either order. The records pass the register lint, and the added src lines carry no ids.
- The lane's figures for 141 and the palette ring are in its readings as quoted.

## Round 2

Critic, 2026-12-07 from 04:30 EST, written at 05:40. Model `claude-opus-5-5`. Verdict: **does not hold**. Three blocking items, two should-fix items, seven notes.

### How it was read

- Base: release/11.2.1 at `ac9de04cd`, still its head at 04:54. My tree (`trees/crit2`, its own git root) holds `git archive ac9de04cd` less `docs/` as branch `base` (tree `3266284f`, the same tree as the seat's `e8514c2`). The twelve row patches applied with `git am` give tree `71fa4d6c`, and `cure.patch` applied alone gives the same tree, which is also the seat's cure. Every sha256 in LANDING matches.
- Each "alone" and "on" claim in LANDING's table was checked against a scratch index: each "alone" row applies on the base by itself, and each stacked row applies on the rows it names and not without them.
- I read LANDING, ROOT, SITES, the CHANGELOG lines, round 1's critique and all twelve patches in full.
- Beside lanes: dock-1112's `cure.patch` (`fa3e18683…`), capsule fission's `cure-over-1121.patch` (`388f38e08c9a…`) and sci70-1121's work in progress (its tree's diff over `9fee803`, which touches the Slider's sheet and `SelectContent.vue`) each apply with this cure in both orders.
- Witnesses are mine, in `critic-r2/`. The page is the seat's `tools/w` with its `r2`, `dialog` and `chips` mounts, plus three of mine:
  - `crit2.vue`: a pager dot, a removable Chip, a selectable Chip, an invalid Input, a Checkbox given `data-invalid`, two disabled Switches, Buttons disabled by `aria-disabled` and natively, a destructive primary, a secondary with a host fill, a text Button, a destructive quiet toggle, the three Badges, a spectrum Slider and a selectable DataTable in table form;
  - `crit3.vue`: a destructive quiet Button and a toned static Chip, each on the page and on a light card;
  - `crit4.vue`: selected Chips with a concrete tone (green `oklch(0.62 0.17 150)`, a lamp's amber `oklch(0.82 0.14 80)`) and an untoned one, on the page and on a card;
  - `crit5.vue`: selected Chips with the demo's `var()` tones, on a card.
- `probe.mjs` focuses every focusable on the `r2` and `crit2` mounts by keyboard and reads each candidate outline (the element, four ancestors, its descendants, the Slider's track, the command field's `::after`) frame by frame on focus and on blur. `summ.py` flags a ring that cuts in or out, and a ring whose offset or width changes while it is still inked. `rows2.mjs` reads a list's rows by their words as the keyboard takes over; `inks.mjs`, `inks2.mjs` and `inks3.mjs` read words against the painted pixel beside them.
- Chromium 149.0.7827.55 and WebKit 26.5 (Playwright 1.61.1), headless, one browser per run, a fresh context per tree and scheme, everything closed in `finally`. Readings are in `critic-r2/readings/`. Every WebKit read ran in one hold of the WebKit lock (`wk.sh`): it was queued at 05:02 behind another session's batch and ran 05:34 to 05:38. WebKit was read with motion on; Reduce Motion and forced colours were read in Chromium only.
- My first chain read the `r2` mount's dark pass in light: the mount's DarkModeToggle resets `.dark` from the system scheme. With the context's scheme set, dark was read again (`chromium-dark.json`, `chromium-reduced-dark.json`); the light passes of the first chain stand (`chromium.json`, `chromium-reduced.json`).
- Units: the seven test files the cure touches pass on the cure (73 of 73), and the cure's versions of those files over the base's `src` fail 9 tests in 6 files. The full suite on the cure (`vitest run --maxWorkers=2`, `critic-r2/readings/unit-full-cure.log`): 3,038 pass and 39 fail, and the 42 failing lines are the seat's base and cure fail sets line for line (`readings/r2/unit-failset-*.txt`).
- My tree (39 MB) is deleted and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. To read again, rebuild it from `git archive ac9de04cd` and `rows/`, and build the page with `critic-r2/build.sh`. The probes and mounts stay in `critic-r2/`.
- Consumers, read only: atlas `bbcbd503`, value.js `b447e4304`, keyframes `fae4b7c4`, fourier `8fa4188` and daraksha `2ae018b` at origin/master. gaggle's origin/master (`648b2b05`, May) has no glass; its live branch `origin/tranche-c` was read for its Chips. Home Assistant's origin/master (`a820751bb`, July) has no frontend; its live line is `hassos/master` (`e191ce167`, 2026-12-04, glass pinned at 11.1.4).

### Round 1's items

- B2, B3, B4 and B5 hold in my reads (below). B1 holds in the code: the selected card's mark is its border and an inset band (`data-table/styles.css:359-363`), and the outline is the ring's alone. I took the selected card's pixel counts from the seat's reads and did not read them again.
- S1, S2, S5 and S6 are cured as ROOT says. S3 and S4 are booked as riders 5 and 6. N3, N4, N5 and N7 are cured; N7 holds in paint (forced colours, below).

### Blocking

**K1. Home Assistant is not read, and SITES has no note for it.**

- Home Assistant's frontend builds every device tile, bubble and power disc from glass's exported recipe: `chipVariants({ interactive: true, shape, size: "lg" })` in `frontend/src/tiles/chip.ts:34`, read by `tile.ts:154` and `:189`, `car.ts:118`, `sheet_head.ts:137` and `capsule.ts:58`. A lit one sets `--tone`, `--glass-fill-tint` (the lamp's colour) and `--glass-fill-strength: 12%` inline. Every tile carries `focus-ring` through the recipe, and eleven of its files put the class on a control by hand (the dials, the slide, the colour pad, the schedule keys, the day's focus and the cells' names). Its sheets are adopted into shadow roots, with each bare `:root` paired with `:host` (`frontend/src/core/sheet.ts:31`).
- What reaches it, read from the code (not in paint):
  - 143: in light every tile rests on the quiet rung with no lift.
  - 143: a lit tile's lamp tint now paints, in both schemes, over the selected band. On the base `--glass-fill-tinted` was declared on `:root` alone, so it resolved against the root's empty tint and no Chip's own tint reached its plate. The dark band strength in `frontend/src/tiles/css/rows.css:245` (`--accent-band-strength: 12%`) was set where "the brightest pixel under the words reads 4.5:1" for every lamp's colour, measured with no tint over the band.
  - 236: the resting outline and its fade reach every one of those rings. Under Reduce Motion they still cut there: the reduced ring rule hangs from `:where(:root:not(…))`, which matches nothing inside a shadow root, and the sheet rewrite pairs only a bare `:root` with `:host`. The base's `--_transition-reduced` rule has the same limit.
  - Not reaching it: the new glyph rule and the icon shape's padding (its sheets are unlayered and size the glyph and the bubble), and, as far as I can read, the move of `text-muted-foreground` off the recipe (a lit tile's words already take `--accent-ink` by its own rule, `rows.css` LF-43).
- Cure: read a lit and an unlit tile against the cure in light and dark (the words over the band and the new tint), and add a Home Assistant note to SITES.

**K2. 145 and 143: in dark, a selected Chip with a concrete tone loses its words.**

- 145 drops `text-muted-foreground` from the recipe, so a selected Chip's words take `--accent-ink`. For a concrete tone that ink is `useAccentTone`'s solve, which works against the light `--card` unless a surface is passed (`src/composables/color/useAccentTone.ts`, option `surface`), and `src/components/chip/Chip.vue:60` passes none. On the base the recipe's muted ink outranked it, so the light-only ink never showed.
- Reading (`inks2-chromium.json`, words against the painted pixel 7 px inside the Chip's edge):

| Selected Chip | Light, base / cure | Dark, base / cure |
|---|---|---|
| green tone | 8.87 / 5.74 | 4.78 / 1.12 |
| amber tone | 8.87 / 5.30 | 3.73 / 1.14 |
| no tone | 8.57 / 16.91 | 4.19 / 5.17 |

  In dark the cure draws the words in `rgb(0 117 52)` and `rgb(141 100 0)` over a band of `rgb(69 102 61)` and `rgb(144 110 65)`. The page and the card read the same. WebKit reads the same (`inks2-webkit.json`): 4.78 and 3.70 on the base, 1.11 and 1.16 on the cure, in dark.
- A `var()` tone skips the solve and takes the CSS fallback ink, so it does not fall this way: the demo's three selected tones on a card read 8.82-8.87 / 17.17-17.18 in light and 3.78-4.46 / 3.81-4.72 in dark (`inks3-chromium.json`, mount `crit5`). Two of those three are under 4.5:1 in dark on both trees.
- LANDING read the selected Chip in light only. No consumer passes a concrete tone to `<Chip>` today (value.js, keyframes and gaggle pass none; Home Assistant uses the recipe and the CSS fallback ink), but `tone` takes any colour.
- Cure at the root: solve the ink for each scheme (for example `light-dark()` of the two solves in `--accent-ink-resolved`), or keep the CSS fallback in dark until the solve is per scheme. The tint over the band (143) should be in the same read.

**K3. 236: after a pointer opens a Select, the first key cuts the row's ring in.**

- The pointer arm writes `outline: none` (`src/components/_shared/menu/menu.css:78`), so the focused row's outline style is `none` and its colour resets to the words' ink. When a key flips the list to keyboard, the style returns to `solid` in one frame.
- Reading (`rows-chromium.json`, `rows2-chromium.json`):
  - Shift (a key that moves nothing): the row's ring is at full alpha from the first frame, in the words' ink, then turns to the ring's ink over 100 ms (dark: `rgb(233 230 226)` to `rgb(186 183 171)`). In light the two inks are the same colour, so it is a plain cut.
  - ArrowDown: the row that had focus shows a full ring for one frame, then fades out over 11 frames while the next row's ring fades in. WebKit reads the same (`rows2-webkit.json`): the row that had focus is at 1 on the first frame and fades over five, in light and dark. On the base it stays at `none`.
  - The cause is the same in both: `outline: none` sets the colour to the words' ink, so when the style turns `solid` the colour fades from that ink, not from clear.
- Nothing changes instantly. Cure: `outline-color: transparent` in place of `outline: none`, which keeps the row's resting outline, so the first key fades the ring in. The forced-colours arm below it writes its own Highlight outline already.

### Should fix

**S1. 145: a light destructive quiet Button's words fall back under 4.5:1 while hovered.** The quiet hover arm sets `--button-ink: var(--button-tone)` (`src/components/button/styles.css:310`), the full-chroma `--destructive`, over the 5 % fill. Reading (`inks-chromium.json`, light): at rest 6.24 on the page and 4.75 on a card; hovered 4.06 and 3.12, the base's figures. The words also lighten under the pointer. 145's claim covers rest only. Cure: let the hover keep the tone's quiet ink where the tone names one, as the on rule does with `--_button-on-ink`.

**S2. The outward text claims more than the build.**

- The CHANGELOG line for 140 says the rings read "4.5:1 and up in dark". LANDING's own table has a range's end at 3.80-5.08 (Chromium) and 3.78-4.84 (WebKit), and riders 3 and 4 have the Timeline ring at 1.26 and the hue thumb's at 1.00 to 1.42 where they cross a fill. "3:1 and up" holds for every plain ground.
- The CHANGELOG line for 236 and the notes to value.js, daraksha and keyframes say every ring fades "over 100 ms". The switch family's face fades over 120 ms and 200 ms (`control-bit.css:270`, `:300`) and the field on its own clock (`control.css:143`). Under forced colours the rings rest at `none` and appear at once, which is right, since a clear outline would be forced visible; the line should say so.
- The CHANGELOG line for 143 says "a static Chip with a `tone` paints its tone". Every toned Chip now paints its tint, a selected one over its band (K2).
- value.js's note does not name its Chips: the palette browser's tag and filter Chips and the API status chip rest on the quiet glass with no lift in light. Home Assistant has no note (K1).

### Notes

- N1. The base is release/11.2.1, not the brief's release/11.2.0. ROOT gives the reason (11.2.1 carries the brief's stack and the beside lanes), and the rows say where they go if 11.2.1 ships first.
- N2. W-R.1's G2 and K2 are met on the base and the record does not say so: `TooltipContent.vue:46` has `collisionPadding: 16`, and `usePicker.ts:277` seeds by name.
- N3. 137: the selected DataTable card's border takes `--focus-ring-color` (`data-table/styles.css:360`), so selection reads the focus token. Where a site sets that token (atlas's VFT dashboard, value.js's accent) the selected card's border takes the site's accent. Name the channel, or say so in the notes.
- N4. 147's host press relies on `--_button-host-press` turning invalid when `--glass-capsule-fill` is unset, so the fallback in `var(--_button-host-press, var(--glass-capsule-rest))` paints. It works in both engines; the comment should say that is the switch.
- N5. Rider 2 stands: the toned static Chip's words on a light card read 3.74 on the base and 3.89 on the cure in my read (`inks-chromium.json`), at a different sample point from the seat's 4.2.
- N6. Not read by me: the Dialog's close (the seat read it, with the 40 ms frame caveat), Constellation, the music staff's window and the enlarged view's trigger.
- N7. Artefacts in my reads, not findings: the radio group forwards focus to an item, so its blur leaves the item focused; and ArrowDown in the DropdownMenu moved no focus within 20 frames in my harness, so that cell says nothing.

### What held

- 236: all 46 focusables on the `r2` and `crit2` mounts rest with a clear `solid` outline and fade in and out, light and dark: in Chromium over 8-12 frames in and 8-15 out (8 ms frames), and 8-10 under Reduce Motion; in WebKit over 4-9 frames each way (17 ms frames, `webkit.json`). No ring changes offset or width while it is inked. On the base no ring fades out, and eight focusables draw no ring (a single-thumb Slider, the hue Slider, both sortable handles, the Timeline mark, DarkModeToggle, the popover plate and the input bar).
- The additions on `crit2` hold the same way: the pager dot, the Chip's remove button, a selectable Chip, the invalid Input and Checkbox (their rings in the destructive ink), the `aria-disabled` Button, the destructive primary, the host-filled secondary, the text Button, the destructive quiet toggle, the hue thumb and the table-form rows.
- Forced colours (Chromium, `chromium-forced.json`): every ring on the cure rests at `none` and draws `solid` Highlight under focus, light and dark, the Timeline mark included. The command field draws CanvasText (rider 16). On the base the handles, the Timeline mark, the popover and the input bar draw nothing, and the tabs and FadingScroll draw `auto`.
- B4: the disabled Switch's thumb takes 13-16 distinct values over 16 frames after `disabled` flips, both ways, light and dark, in both engines, and in Chromium under Reduce Motion (1 on the base).
- B5: the quiet toggle that is on reads fill alpha 0.12, 0.17 and 0.24 at rest, hovered and held, in both engines and both schemes, and in Chromium under Reduce Motion, where off reads 0, 0.05 and 0.12. The fill is the scheme's foreground (oklab L 0.216 in light, 0.926 in dark).
- 145: Badge `md` is 27.6 px tall in both engines (23.6 on the base); `sm` and `lg` are unchanged. A light destructive quiet Button's resting words read 6.24 on the page and 4.75 on a card (4.40 and 3.34 on the base).
- O-225: no rule under `src` reads `var(--focus-ring-shadow)`; the token and its aliases stay. The four new custom properties are private, `useLeavingPopper`'s `quiet` option is internal, and no export changes, so 11.2.1 (or 11.2.2) holds as a patch.
- The consumer notes for keyframes, fourier, daraksha and atlas match what I read: fourier's pressed like button is unlayered and outranks the new fill, and atlas's VFT dashboard sets the ring token to its accent.
- The records pass the register lint, and the added `src` comments carry no ids.

## Round 3

Critic, 2026-12-07, browser reads 06:31 to 06:40 EST, written at 06:46. Model `claude-opus-5-5`. Verdict: **does not hold**. One blocking item, two should-fix items, seven notes.

### How it was read

- Base: release/11.2.1 at `fb4c2e290`, still its head at 06:44 and not tagged. My tree (`trees/crit3`, its own git root) holds `git archive fb4c2e290` less `docs/`, with `tests/docs` put back, as branch `base`: tree `7942b921`, the seat's base tree. The twelve rows applied with `git am` (branch `cure`) and `cure.patch` applied alone (branch `whole`) both give tree `51103043`, the seat's cure tree. Every sha256 in LANDING matches; `cure.patch` is 48 files, 767 +, 262 -.
- Each "alone" and "on" claim in LANDING's table was checked by applying the row on the base and on the rows it names. All hold, except N1.
- I read LANDING, ROOT, SITES, the CHANGELOG lines, rounds 1 and 2 of this file and all twelve patches in full.
- Beside lanes: chip-flood-1121 now has `cure.patch` (`a0be17f9…`) and a re-cut over this cure, `rows-over-rings/0001-…` (`9a96052662c1…`). The re-cut applies over this cure; the base cut and this cure conflict in both orders (N2). sci70-1121 applies with this cure in both orders.
- Witnesses are in `critic-r3/`. The page is the seat's `tools/w`, copied to `critic-r3/w/`, with one mount of mine, `c3.vue`:
  - Home Assistant's capsules as `hassos/master` (`e191ce167`, 2026-12-04) draws them: built from `chipVariants`, in a shadow root that adopts the page's sheet with the house's bare-`:root` rewrite and `.dark` on a box inside the root, each lead holding a stroked glyph in `currentColor`. Cells: a lit light with a lamp tone (`oklch(0.840 0.115 64.3)`), a lit fan with no tone, an unlit capsule, a lit icon bubble, and a grow-light tile under the plant edge (`plants.css:130`, `.plant-room .tile[data-edge]:not(:focus-visible)`: a 2 px outline at `-2px`);
  - FadingScroll over solid blocks;
  - a destructive quiet Button with `aria-pressed="true"`, on the page and on a light card, read at rest, hovered and held, with the words' ink also computed at 30 to 50 % toward the page's ink against the painted grounds.
- `c3probe.mjs` reads those cells. `seat-r2-probe.mjs` and `seat-r3-probe.mjs` are the seat's probes pointed at my builds, for the cells the guard refused the seat at 06:04: Chromium's ring cells with motion on, under Reduce Motion and under forced colours; Home Assistant under Reduce Motion with the `:host` pair; WebKit's final inks and Home Assistant cells; WebKit's rows and Home Assistant cells under Reduce Motion.
- Contrast is read from pixels: the words are made clear (transitions off, then a 150 ms wait) to read the ground under them, and the figure is the minimum ratio over those ground pixels.
- Chromium 149 and WebKit 26.5 (Playwright 1.61.1), headless, one browser per run, a fresh context per tree and scheme, everything closed in `finally`. Readings are in `critic-r3/readings/`. WebKit ran in one hold of the WebKit lock (`wk.sh`, 06:32:56 to 06:37:56). Chromium ran in a queue (`cr.sh`, done 06:39:53). The WebKit hold started while one Chromium run (Reduce Motion, from 06:31:51) was still reading, so two browser runs of mine overlapped for about 3 minutes.
- `c3-chromium.json` is not used: its toggle cells read the ground while the words' colour was still tweening. `c3-chromium-2.json` is the same read with transitions off.
- Units (`unit.sh`, `vitest run --maxWorkers=2` over the test files the cure touches, 59 listed in `touched-tests.txt`, 57 taken by the unit config): 692 pass on the base and 693 on the cure, with 2 expected fails on each. The one failing file on both is `tests/design/drive-tokens.test.ts`, which reads `docs/design/tunable-anim.md`, absent from my tree. `vue-tsc` passes on the cure. (`readings/unit-*.log`, `unit-failset-*.txt`, `typecheck-cure.log`.)
- Consumers, read only at origin/master: value.js `b447e4304`, keyframes `fae4b7c4`, fourier `8fa4188`, daraksha `2ae018b`, atlas `e46ec71`, gaggle `648b2b05`. None uses a destructive quiet Button as a toggle. fourier's gallery card has a destructive quiet icon Button (`GalleryCard.vue:193`), a glyph, which needs 3:1.

### Round 2's items

- K1: Home Assistant is read and SITES has its note. Two of the note's lines do not hold (S1, S2).
- K2: cured as ROOT says. A selected Chip's words lie above the flood and take the page's ink in dark. In WebKit, light reads 5.84 and 5.31 (concrete tones) and 17.49 (`var()` tone, no tone); dark against the brightest pixel reads 4.36, 3.34, 4.11 and 3.83, which is rider 17 (the chip-flood lane).
- K3: cured. In WebKit under Reduce Motion a pointer-opened row rests `solid` and clear; Shift fades it in (0, 0.05, 0.34 … 1); ArrowDown fades the next row in while the prior row stays at 0. The forced-colours arm restates `2px solid Highlight` for the same selector (read in the code; Playwright WebKit does not force the palette).
- S1: cured for a Button that is off. My computed 30 % column against the painted grounds matches LANDING's within 0.02. A Button that is on is the blocking item below.
- S2: cured, except N3.

### Blocking

**B1. 144 and 145: a destructive quiet toggle that is on reads under 4.5:1, in light on a card and in dark under the pointer.**

- 144 gives every quiet toggle that is on a fill in its tone, 0.12 at rest, 0.17 hovered and 0.24 held (`button/styles.css:348-382`). 145 gives the light destructive tone its hover and on ink, `--_button-tone-ink`, 30 % toward the page's ink (`:228-234`). Its comment says "it reads 4.7:1 and up, under the hover's fill on a light card included", and the CHANGELOG line says the words "keep that ink under the pointer and while on, so they read 4.7:1 and up". LANDING's table reads a Button that is off (fills 0 and 0.05); its "Not run" says the on words were read only in round 2, at 25 %, on the page.
- In dark the destructive tone has no tone ink, so hover and on draw the full `--destructive` over the new fill.
- Reading (`c3-chromium-2.json`, `c3-webkit.json`; rest / hovered / held):

| On toggle | Chromium, base | Chromium, cure | WebKit, base | WebKit, cure |
|---|---|---|---|---|
| light, page | 4.40 / 4.06 / 3.66 | 5.55 / 5.18 / 4.65 | 4.40 / 4.09 / 3.65 | 5.57 / 5.19 / 4.67 |
| light, card | 3.34 / 3.12 / 2.82 | **4.35 / 4.08 / 3.71** | 3.36 / 3.16 / 2.81 | **4.29 / 4.06 / 3.73** |
| dark, page | 5.43 / 5.10 / 4.51 | 4.57 / **4.20 / 3.68** | 5.43 / 5.07 / 4.57 | 4.57 / **4.17 / 3.68** |
| dark, card | 5.68 / 5.34 / 4.69 | 4.75 / **4.36 / 3.82** | 5.70 / 5.34 / 4.77 | 4.77 / **4.38 / 3.85** |

  The base has no on fill, so its toggle reads as an off Button. In light the cure improves on the base but a toggle at rest on a card, a steady state, reads 4.35. In dark 144's fill takes the words from 5.10 and 4.51 to 4.20 and 3.68 on the page.
- A Button that is off, held on a light card, sits on the same 0.12 ground with the same ink: 4.31 in Chromium and 4.29 in WebKit, computed against the painted held ground. The comment's "4.7:1 and up" covers the hover, not the press.
- Cure at the root: name the ink for the ground it sits on, in both schemes. Computed against the painted grounds:
  - light, the tone ink at 45 % toward the page's ink: card 5.38 / 5.04 / 4.58 (WebKit 5.30 / 5.03 / 4.61), page 6.86 / 6.40 / 5.75. At 40 % the held card falls to 4.27.
  - dark, a tone ink for the destructive tone at 30 % toward the page's ink: page 5.99 / 5.50 / 4.83, card 6.23 / 5.72 / 5.01 (WebKit within 0.05).
  - Then read the on words in both engines and both schemes, and set the comment, the CHANGELOG line and LANDING's "Not run" line to what is read.

### Should fix

**S1. SITES, Home Assistant: "A lit capsule looks as it does now, in both schemes", and "Your words, lead glyphs and lamp discs … don't change".**

- The lead glyph of every lit capsule, and of a lit bubble with no fill or lamp, steps from the muted ink to the words' ink. The glyph strokes in `currentColor`, which it takes from the Chip. On the base the recipe's muted ink set that colour; 145 moves the muted ink off the recipe, so the selected Chip's own ink reaches what it holds.
- Reading (`c3-*.json`, cell `ha`, the glyph's ink against the brightest ground pixel; base → cure):

| Lead glyph | Light | Dark |
|---|---|---|
| lit, lamp tone | rgb(91 70 51) 8.87 → rgb(28 25 23) 17.49 | rgb(213 208 200) 4.73 → rgb(233 230 226) 5.84 |
| lit fan, no tone | 8.58 → 16.92 | 5.04 → 6.22 |
| lit bubble | 8.85 → 17.46 | 4.41 → 5.45 |
| unlit | 5.60 → 6.44 (same ink) | 9.83 → 9.83 |

  WebKit reads the same within 0.03. The words read as the note says (17.49 in light; 4.92 to 5.01 in dark, 6.6 at the edge).
- It reads better, but the site is told nothing changes. The note should say a lit capsule's and a lit bubble's glyph now takes the words' ink, near-black in light and the page's ink in dark.

**S2. Home Assistant's grow-light plant edge now steps out of the capsule on its way out.**

- `plants.css:130` draws a 2 px green outline 2 px inside a grow-light capsule while `data-edge` is set (a Today row under the pointer). On the base it cuts in and out in one frame.
- On the cure it fades in at `-2px` over the ring's clock, which is right. On its way out, the first frame moves it from 2 px inside the capsule to 2 px outside at full strength (offset `-2px` → `2px`, alpha 1), and it then fades there: Chromium 0.98 to 0 over 11 frames of 8 ms, WebKit 0.92 to 0 over 6 frames of 17 ms, light and dark (`c3-*.json`, `plantOut`). For about 100 ms a green ring sits outside the tile where the focus ring goes.
- The cause is the cure's resting outline (236): the Chip now has a clear `solid` outline at the ring's offset and an `outline-color` leg in its transition list. The site's rule sets the offset only while `data-edge` is set, so the offset returns at once and the colour fades.
- Glass's change is right; the site needs the line. The Home Assistant note should name it and give the site its choice, for example `outline-offset: -2px` on `.plant-room .tile:not(:focus-visible)` (the edge then fades out where it was drawn), or no `outline-color` leg on the edge (the cut stays).

### Notes

- N1. LANDING lists 236 as "on 137, 138, 140, 139, 142, 144 and 235", but row 0012 also applies on rows 0001 to 0010 without 0011 (235), checked in a scratch index. Either the stack drops 235 or the record says why it names it.
- N2. LANDING's beside section says chip-flood-1121 had no patch at 06:10. It now has `cure.patch` and `rows-over-rings/`, which applies over this cure; `cure.patch` and this cure conflict in both orders. LANDING should name the order: this cure, then the re-cut.
- N3. 140's CHANGELOG line opens "Every focus ring is drawn in `--focus-ring-color` at full strength", and 137's says "like every other ring". `.input-pill` still draws the 30 % shadow (rider 6), the music staff's window draws `--music-staff-accent`, and the Blob's ring is a gradient. 236's line names the Blob and the dock; 140's should too, or say "most rings".
- N4. SITES, Home Assistant, "I haven't read that change yet": it is read now, in Chromium (`seat-r3-chromium-reduced-pair.json`). Under Reduce Motion, with `:host` paired in the reduced gate, the lit and unlit rings fade (8 to 9 mid frames) in light and dark, and the base still cuts. Not read in WebKit. The line can say it was read.
- N5. `value-marks.css:27-29` documents `--_value-mark-default` as a default "a composer may seat". If only the Slider sets it, say so; if a site may set it, it is a public name and goes to 11.3.0 without the underscore.
- N6. The correction to specular's ROOT (lines 108 and 109, ROOT.md:169-173 here) is still not in specular's record.
- N7. Not read by me: WebKit under forced colours (Playwright WebKit does not force the palette), the `:host` pair in WebKit, Constellation, the music staff's window and the enlarged view's trigger, and Home Assistant in its own build.

### What held

- 236, Chromium with motion on (`seat-r2-chromium.json`): 28 of 28 rings fade in and out in dark, and 27 of 28 in light, where the Dialog's close reads 0, 0, 1, 1 under its blur (the frame-spacing artefact round 2 describes). On the base 0 of 28 fade.
- 236 under Reduce Motion: 28 of 28 fade in Chromium and in WebKit, light and dark (`seat-r2-chromium-reduced.json`, `seat-r2-webkit-reduced.json`).
- Forced colours, Chromium (`seat-r2-chromium-forced.json`): every ring rests at `none`, and 26 of 27 draw Highlight under focus; the command field draws CanvasText (rider 16). The base draws 19 of 27.
- Home Assistant, WebKit (`seat-r3-webkit.json`, `seat-r3-webkit-reduced.json`): lit words 17.49 in light, 4.92 to 5.01 in dark against the brightest pixel and about 6.6 at the edge; unlit words 5.62 → 6.44 in light. The rings fade with motion on and cut under Reduce Motion without the pair, as the note says.
- FadingScroll: the resting pixels are the same on both trees in both engines. Focused, the cure draws the 2 px ring band inside each edge; after blur the pixels match the base again.
- O-225: no rule under `src` reads `var(--focus-ring-shadow)`, and the token and its aliases stay defined. The only new names are underscored custom properties, so 11.2.1 (or 11.2.2) holds as a patch, N5 aside.
- The chip-flood re-cut composes over this cure; sci70 applies in both orders.
- The records and my files pass the register lint, and the added `src` comments carry no ids.

### Trees

- The permission check refused `rm -rf` on my tree at 06:46, so it remains: `trees/crit3`, 37 MB (its own git root with branches `base`, `cure`, `whole`, `seat-base` and `seat-cure`, `node_modules` as a link, and the two page builds `w-dist-base` and `w-dist-cure`). No process holds it. It is not logged in `DELETED.tsv`, since it is not deleted. Whoever clears lane trees can remove it; to read again, rebuild it from `git archive fb4c2e290` and `rows/`, and build the page with `critic-r3/build.sh`.
- `critic-r3/` (788 KB) stays: the probes, scripts, mount and readings.

## Round 4

Critic, 2026-12-07 from 07:30 EST, written at 08:40. Model `claude-opus-5-5`. Verdict: **does not hold**. Two blocking items, three should-fix items, four notes.

### How it was read

- Base: release/11.2.1 at `3198525fd`, its head at 07:30 and not tagged. In `trees/crit3` (round 3's critic tree, reused, its own git root) branch `base4` is `fb4c2e290` less `docs/` with the diff to `3198525fd` (less `docs/`) applied. Its top tree equals `git ls-tree 3198525fd` less `docs`, and it is the tree of the seat's `trees/base` branch `r4` (`4dd34aab`).
- The twelve row patches applied with `git am` (branch `cure4`) and `cure.patch` applied alone (branch `whole4`) both give tree `252b2917`. My base-to-cure diff equals the seat's `3f4ec68..r4` diff. Every sha256 in LANDING matches; `cure.patch` is 48 files, 783 +, 263 -.
- Each stack in LANDING's table was checked in a scratch index over `base4`: each row applies on the rows it names, and fails with any one of them dropped. The landing order holds over `3198525fd`: the Chip flood's `cure.patch` (`820f8097…`) applies after this cure and not alone or before it; item 70 (`6a3d937f…`) applies alone, before, after, and after either order of the two (`critic-r4/readings/applycheck.log`).
- I read LANDING, ROOT, SITES, the CHANGELOG lines, rounds 1 to 3 of this file and all twelve patches in full. Round 4 changed two files against round 3's cure, `button/styles.css` and the comment in `value-marks.css` (`git diff r3 r4` in `trees/cure`).
- Witnesses are in `critic-r4/`. The page is the seat's `tools/w` with one mount of mine, `c4.vue`:
  - `dlg`: the glass Dialog over a page of cards (as `dialog.vue` draws it), holding a destructive quiet Button that is off, one that is on, and a destructive text Button;
  - `dlg2`: the same plate with a site's confirm footer, a neutral text Cancel and a destructive Button at the default emphasis, as value.js's delete dialogs draw them;
  - `txt`: a destructive text Button on the page and on a light card, and a destructive quiet Button on the card, at rest and held;
  - `tw`: each animation frame's ink and fill for 700 ms as a pointer enters, presses, releases and leaves a destructive quiet Button, as `aria-pressed` flips on and off on a destructive quiet toggle (pointer away), as a secondary Button is pressed from its hover, and as a destructive text Button is pressed; `twc`, the press from rest on a coarse pointer (Chromium's mobile emulation), neutral and destructive;
  - `dps`: a live destructive primary and secondary Button on the page and on a light card, at rest, hovered and held; on the third builds `dlg2` also holds a destructive primary in the footer;
  - `fc`: forced colours (Chromium), a quiet toggle that is on beside one that is off, each box's painted pixels with its words made clear.
- `seat-r4-probe.mjs` is the seat's `tools/r4/probe.mjs` pointed at my builds, for its `q` and `qc` cells.
- Contrast is the seat's method: the words made clear with transitions off, and the lowest ratio of their computed ink over every ground pixel.
- Chromium 149 and WebKit 26.5 (Playwright 1.61.1), headless, one browser per run, a fresh context per tree, scheme and cell, everything closed in `finally`. Chromium ran 07:42 to 07:50 in two guarded runs (`reads.sh`, then the seat's cells), and again 08:06 to 08:08 for `dps` (`reads-c.sh`, with its two page builds). My first chain queued WebKit first at 07:38; it waited for the lock behind other sessions and was stopped at 07:43 before it was admitted, so that Chromium could run first with nothing of mine overlapping. The second wait (07:47 to 08:05) was stopped the same way, before admission, to fold `dps` in; WebKit was queued again at 08:09 (`reads-wk.sh`). WebKit was admitted at about 08:36 and ran to 08:39 (`readings/reads-wk.log`).
- Units (`vitest run --maxWorkers=2` over the 57 files round 3's critic listed as reading a touched file, guarded light, on `cure4` over `3198525fd`): 693 pass and 2 expected fails; the one failing file is `tests/design/drive-tokens.test.ts`, which needs `docs/`. That is the seat's fail set. `vue-tsc --noEmit` passes on `cure4` (`readings/unit-cure4.log`, `typecheck-cure4.log`).
- Consumers, read only at origin/master: value.js `b447e4304`, keyframes `fae4b7c4`, fourier `8fa4188`, daraksha `2ae018b`, atlas `bbcbd503`; gaggle `origin/tranche-c` (`7183cdee`); Home Assistant `hassos/master` (`e191ce167`).

### Round 3's items

- B1: cured. My read of the seat's `q` and `qc` cells on my builds over `3198525fd` (`readings/seat-q-chromium.json`) gives LANDING's Chromium figures to the hundredth: a destructive toggle that is on reads 5.75, 5.40 and 4.90 on a light card (rest, hovered, held) and 5.99, 5.50 and 4.83 on a dark page; held on a coarse pointer, the same; a disabled toggle that is on 9.36 to 12.80. My own `txt` cell agrees: a destructive quiet Button off on a light card reads 5.10 at rest and 5.70 held. The comment, the commit message and the CHANGELOG line say what is read, on a page or a card (but see S1 for the 5.1:1 line).
- S1 (the glyph note) and S2 (the grow-light edge): SITES says both as read.
- N1 to N5: as ROOT says. N1: 236 applies on its six rows and needs each of them; 235 is not among them. N6: the correction text is in ROOT; specular's record still does not carry it, which only whoever keeps that record can change.

### Blocking

**B1. Under Reduce Motion a Button's ink and fill change in one frame, and 144, 145 and 147 add four such steps.**

- The reduced-motion layer zeroes every clock and gives a colour fade back only to the members of its list, each through `--_transition-reduced` (`a11y-overrides.css`). The reduced lane's row 06 put the controls on it (a control surface, a menu row, the dock's controls, the switch family, a field, a tab), and this lane's 236 gave every ring an `outline-color` leg there, on the reason its CHANGELOG line gives: "a fade moves nothing". `.button` is on neither list. Its own `transition` loses to the layer, and the ring rule that matches it through `.focus-ring` sets `transition: outline-color` alone. So a Button's background and colour change at once under Reduce Motion.
- On the base that already cuts a Button's hover and press fills. This cure adds steps that only cut:
  - 145: a destructive quiet Button's ink steps from the resting ink to the engaged one as a pointer enters, presses or leaves, and as it turns on;
  - 144: a quiet toggle's on fill as `aria-pressed` flips, both ways;
  - 145: a quiet Button held on a touch screen takes the engaged ink (the neutral tone's muted ink to the full ink);
  - 147: the reduced-motion press, whose whole purpose is a step a person can see, is a bigger step from the hover that lands in one frame.
- Reading (`tw` and `twc`, each frame's computed ink and fill; frames between the first value and the last):

| Step | Chromium, motion on, base / cure | Chromium, Reduce Motion, base / cure | WebKit, motion on, base / cure | WebKit, Reduce Motion, base / cure |
|---|---|---|---|---|
| a destructive quiet Button's ink as the pointer enters (145) | no step / 21-22 | no step / one frame | no step / 11 | no step / one frame |
| its ink as the pointer leaves (145) | no step / 21 | no step / one frame | no step / 10 | no step / one frame |
| a destructive quiet toggle's fill as it turns on (144) | no step / 22 | no step / one frame | no step / 11 | no step / one frame |
| its ink as it turns on (145) | no step / 21-22 | no step / one frame | no step / 10-11 | no step / one frame |
| its fill as it turns off (144) | no step / 21 | no step / one frame | no step / 10 | no step / one frame |
| its ink as it turns off (145) | no step / 21 | no step / one frame | no step / 10 | no step / one frame |
| a neutral quiet Button's ink held on a touch screen (145) | no step / 18 | no step / one frame | not read (no coarse pointer) | not read (no coarse pointer) |
| a destructive one's (145) | no step / 21-22 | no step / one frame | not read (no coarse pointer) | not read (no coarse pointer) |
| a secondary Button's fill pressed from its hover (147) | no step / no step | one frame / one frame | no step / no step | one frame / one frame |
| a destructive quiet Button's fill as the pointer enters (older) | 22 / 22 | one frame / one frame | 11 / 11 | one frame / one frame |

  Light and dark read the same. With motion on, each new step fades over 18 to 22 frames in Chromium and 10 or 11 in WebKit; under Reduce Motion each lands in one frame on the cure in both engines, and the base's fills land in one frame too.
- The owner's rule is that nothing changes instantly, and after 11.2.1 the Button would be the one control whose colours still cut under Reduce Motion, beside the controls row 06 fades.
- Cure at the root, in two files the cure already touches: give `.button` its `--_transition-reduced` (background-color, colour, border-colour and shadow on the control clock, `outline-color` on the ring's, no `scale`), and put `.button` on the layer's list in `a11y-overrides.css`. Then read the hover, the press, the on flip and the coarse press frame by frame under Reduce Motion in both engines and both schemes, and say in 147's line that the press step fades.

**B2. 145 leaves half of its item unread: a destructive primary or secondary Button's words read under 4.5, in both schemes.**

- Row 145 is O-379 (b), (c) and (e) (`RELEASE-TRAIN.md`, row 145: "disabled and destructive ink"). O-379 (c) reads: "destructive quiet and text 4.28 and 4.27 in light (primary and secondary need a re-measure off the rim)". The lane read the quiet and text arms and the disabled Buttons (`tools/w/mounts/inks.vue`); no reading in the record has a live destructive primary or secondary. The commit's subject says the destructive words read.
- I read them (`dps`, `readings/chromium-3.json` and `webkit-2.json`). At those emphases the words are `--destructive` at full chroma over the capsule mixed toward the tone, red on red glass. Rest, hovered and held, on the cure; the base reads the same but for the light Dialog, whose plate 141 lightens:

| Destructive Button | Chromium, light | Chromium, dark | WebKit, light | WebKit, dark |
|---|---|---|---|---|
| primary, page | 2.49, 1.88, 1.88 | 4.43, 3.57, 3.57 | 2.50, 1.87, 1.87 | 4.47, 3.60, 3.60 |
| secondary, page | 2.84, 2.18, 2.19 | 4.28, 3.45, 3.48 | 2.88, 2.19, 2.19 | 4.32, 3.47, 3.47 |
| primary, card | 1.63, 1.29, 1.32 | 4.73, 3.81, 3.81 | 2.00, 1.54, 1.54 | 4.62, 3.75, 3.75 |
| secondary, card | 1.85, 1.48, 1.50 | 4.58, 3.72, 3.67 | 2.27, 1.78, 1.78 | 4.49, 3.62, 3.62 |
| primary, Dialog | 2.59, 2.34, 2.36 (base 1.43, 1.58, 1.61) | 4.96, 3.95, 3.99 | 2.43, 2.24, 2.24 (base 1.28, 1.44, 1.44) | 4.88, 3.90, 3.90 |
| secondary, Dialog | 2.77, 2.51, 2.51 (base 1.36, 1.51, 1.51) | 4.81, 3.93, 3.93 | 2.56, 2.32, 2.32 (base 1.21, 1.37, 1.37) | 4.79, 3.84, 3.84 |

- These are the confirms the consumers draw: value.js's five `<Button tone="destructive">` at the default secondary (BrowsePane, PalettesPane twice, AdminFlaggedPanel, AdminNamesPanel), keyframes' MbabbMenu and fourier's ConfirmDialog at primary.
- It is older than this lane, but 145 is where its item lands, and with half of (c) unread the row cannot close it.
- Cure: either seat these words as 145 seats the quiet ones, or narrow 145 to the quiet and text arms and book the primary and secondary half as its own row with these reads in it. For the first, by my arithmetic over the grounds above (not a reading): in dark `--_button-tone-ink` (30 % toward the page's ink) reads 4.5 to 5.8 over every one of these plates; in light only the page's ink does (4.6 hovered on a light card, 5.8 at rest), while the 50 % ink reads 2.6 there. Then read them on a page, a card and the Dialog in both engines and both schemes.

### Should fix

**S1. 145's light line holds on a page or a card, not on the light glass Dialog.**

- The CHANGELOG line, the commit message and the light arm's comment say a destructive quiet or text Button's words "read 5.1:1 and up at rest" in light, with no ground named. On the glass Dialog's light plate (141's, at level 0.5) they read under 4.5 (`dlg`):

| On the light Dialog | Chromium, base / cure | WebKit, base / cure |
|---|---|---|
| quiet, off | 1.07, 1.09, 1.11 / 3.46, 4.31, 3.99 | 1.07, 1.08, 1.12 / 3.50, 4.40, 4.02 |
| quiet, on | 1.07, 1.09, 1.11 / 3.99, 3.80, 3.54 | 1.07, 1.08, 1.12 / 4.02, 3.85, 3.57 |
| text | 1.07, 1.07, 1.08 / 3.46, 3.46, 3.26 | 1.07, 1.07, 1.08 / 3.50, 3.50, 3.30 |

- The cure lifts them from about 1.1, since 141 lightens the plate, but they stay under 4.5. Dark reads 5.06 and up on both trees, in both engines.
- No consumer draws a destructive quiet or text Button in a Dialog today: value.js, keyframes and fourier put their destructive confirm in a Dialog at the secondary or primary emphasis, and fourier's destructive quiet Button sits on its gallery card.
- Cure: name the ground in the line and the comment ("on a page or a card", as the line's second clause does), and book the Dialog's toned inks; or seat the destructive inks on the light glass Dialog as 141 seats the muted ink.
- The same plate under a site's confirm (`dlg2`): the neutral text Cancel reads 8.07 at rest and 7.43 held in light on the cure (3.33 and 3.12 on the base), and 7.14 and 6.59 in dark, and the red confirm beside it is B2's. The notes to value.js, fourier and keyframes say their dialogs' words read 8:1; while B2 stands, each should say the red confirm reads under 3:1 in light.

**S2. 144 under forced colours: a quiet toggle that is on paints as one that is off.**

- The on fill is the tone at 0.12 alpha; forced colours paint it as Canvas at that alpha, over Canvas. In `fc` (Chromium) the on toggle computes `rgba(255, 255, 255, 0.12)` in light and `rgba(0, 0, 0, 0.12)` in dark, and its box's mean pixel is (231, 231, 232) beside the off Button's (230, 230, 230) in light, and (25, 28, 28) beside (30, 30, 30) in dark. The base draws no on fill, so it reads the same.
- The CHANGELOG line says the fill is there "so a toggle that is on looks on". Under forced colours it does not.
- Cure: a forced-colours arm for a quiet toggle that is on, for example a `SelectedItem` fill under `SelectedItemText`, or a `Highlight` edge, read in Chromium in both schemes. Or narrow the line and book it.

**S3. SITES gives the touch-screen press to fourier and Home Assistant only.** A quiet Button held on a phone now steps its muted words to the full ink (3.53 to 9.41 held on a light card, `qc`). value.js has 26 quiet Buttons, keyframes 16 and atlas one (`CensusBrush.vue`), and their notes do not say so. One line each.

### Notes

- N1. LANDING says a neutral quiet toggle that is on "reads 7.43 and up on the cure under every fill, in both schemes", and ROOT says the same twice (round 4's B1 and rider 19). In dark it reads 6.24 held on the page and 6.52 on a card, 7.82 and 8.21 hovered (`seat-q-chromium.json`). 7.43 is light's floor.
- N2. `button/styles.css`'s header says three hue seams belong to `[data-tone]`. The destructive tone now sets a fourth, `--_button-tone-ink`, which the quiet arms read. The header should name it.
- N3. A quiet toggle that is on and carries `data-loading` draws neither the on fill nor the on ink, since both rules leave it out, so while it loads it reads as off. No consumer sets both today. Say so in 144's comment, or keep the fill.
- N4. Not read by me: a coarse pointer in WebKit, WebKit under forced colours (it does not force the palette), the 28 rings frame by frame on this round's cure (round 4 changed no ring), and Home Assistant in its own build.

### What held

- The hashes, the two trees' identity, every stack in LANDING's table, and the landing order with the Chip flood and item 70, over `3198525fd`.
- 145's engaged inks with motion on: each new step fades in both schemes, in Chromium over 18 to 22 frames (and in WebKit over 10 or 11). A destructive text Button reads 6.71 at rest and 6.20 held on a light page, 5.10 and 4.74 on a light card, and 5.07 to 5.68 in dark; WebKit reads within 0.06 of each.
- The disabled toggle that is on keeps the fill under the disabled ink (9.36 to 12.80).
- Semver: the cure declares four new custom properties, all private (`--_focus-ring-rest`, `--_button-host-press`, `--_button-tone-ink`, `--_value-mark-default`), and changes no export. 11.2.1, or 11.2.2, holds as a patch.
- The records and my files pass the register lint, and the added `src` lines carry no ids.
- Consumers: none sets `--button-ink`, `--button-quiet-ink` or `--_button-tone-ink`. fourier's tool rows set `--button-tone`, so a held row on a touch screen takes the tool's ink, as a hover does with a mouse. Home Assistant's sheets use quiet Buttons (its confirm's "Not now"), so its note's touch line holds; none of its Buttons is destructive.

### Trees

- I reused `trees/crit3` rather than make a tree. It gained branches `base4`, `cure4` and `whole4`, and six page builds: `w-dist-base4` and `w-dist-cure4` (the `c4` page), `w-dist-base4b` and `w-dist-cure4b` (with `dlg2` and `fc`), and `w-dist-base4c` and `w-dist-cure4c` (with `dps`). Its round 3 builds `w-dist-base` and `w-dist-cure` remain.
- A build step's inline `rm -rf` was refused by the permission check at 07:41, so I built into new folder names. The only thing removed was the tree's 92 KB copy of the page source, `w-src`, which `build.sh` replaces on each build; no tree was deleted, and nothing of mine is logged in `DELETED.tsv`. `trees/crit3` (about 45 MB) can go whenever lane trees are cleared; `critic-r4/build.sh` rebuilds the pages from its branches.
- `critic-r4/` keeps the mount, the probes, the scripts and the readings.

## Round 5

Critic, 2026-12-07 from 09:33 EST, written at 10:00. Model `claude-opus-5-5`. Verdict: **holds after fixes**. One blocking item, a false sentence in LANDING; every ruling on round 4's items is carried out as ruled, in both engines and both schemes. Two should-fix items, five notes.

### How it was read

- Base: release/11.2.1 at `63f2dc716`, its head at 09:33. It is three commits past the seat's `c19ea82d7`: a dock fix in `useDockClickIntegrity.ts` and `capsule.css` with its test, a CHANGELOG line and a ratchet rebind. None of them touches a file this cure touches. In `trees/crit3` (the critics' tree, reused), branch `base5` is `base4` with the diff `3198525fd..63f2dc716` less `docs/` applied; its tree equals `git ls-tree 63f2dc716` less `docs` (`460f9dae`).
- The twelve row patches applied with `git am` (branch `cure5`) and `cure.patch` applied alone (branch `whole5`) give the same tree (`0d27e9ea`). My base-to-cure diff is byte for byte the seat's `r5~12..r5` diff. Every sha256 in LANDING matches. `git range-diff` against round 4 marks 144, 147 and 145 changed and the other nine `=`, as LANDING says.
- Each stack in LANDING's table holds over `63f2dc716` in a scratch index: 147 applies on 142 and not alone, 145 on 144 and not alone, 236 on its six rows and not without 142 or 144, 140 on 137 and 138, 138 on 137, 235 on 137, 138 and 139, and 137, 139, 141, 142, 143 and 144 alone.
- The landing order holds over `63f2dc716` with the Chip flood's `cure.patch` as it now stands (`21f804df…`, rewritten by its lane at 09:01): it fails alone and before this cure, and applies after it. Item 70 (`6a3d937f…`) applies alone, before, after, and in each place among the three.
- I read LANDING, ROOT's round 5 sections and riders 20 and 21, SITES, the CHANGELOG lines, round 4 of this file, and rows 144, 147 and 145 in full. The nine unchanged rows I took by `range-diff` against round 4's, which the round 4 critic read in full.
- Witnesses are in `critic-r5/`. The page is the seat's `tools/w` with one mount of mine, `c5.vue`, built from `base5` and `cure5` (`build.sh`). Cells (`probe.mjs`):
  - `rm`, under Reduce Motion: each animation frame's computed ink and fill for 700 ms as a pointer enters and leaves a destructive quiet Button; as `aria-pressed` flips on and off on a neutral and a destructive quiet toggle (pointer away); as a secondary Button is pressed and released from its hover (fill and `scale`); as a primary Button is disabled and enabled; and a keyboard ring, by a key and a script focus (in WebKit the script focus did not match `:focus-visible`, so the ring there is `probe-ring.mjs`'s);
  - `mo`, the same with motion on;
  - `fc`, forced colours (Chromium): the top four pixel rows and the middle row of a quiet toggle that is off, one that is on, a destructive one that is on and a plain quiet Button.
  - `probe-ul.mjs`: a destructive text Button's hover underline, each frame's `text-decoration-line`, motion on and Reduce Motion.
  - `probe-ring.mjs`: a secondary Button's keyboard ring in WebKit, moved there by Alt+Tab with no pointer used.
- Chromium 149 and WebKit 26.5 (Playwright 1.61.1), headless, one browser per run, a fresh context per tree, scheme and cell, everything closed in `finally`. Chromium ran 09:38 to 09:40 (`rm`, `mo`, `fc`) and at 09:45 (`probe-ul`). WebKit was queued at 09:38, admitted within a few minutes and ended at 09:45 (`rm`, `mo`); the ring read was queued at 09:45:46 (`webkit-ring.json`; it waited for the lock until about 09:59 and ended at 10:00:05). No run was refused.
- Units (`vitest run --maxWorkers=2` over the 57 files round 3's critic listed, guarded light, on `cure5` over `63f2dc716`): 693 pass and 2 expected fails; the one failing file is `tests/design/drive-tokens.test.ts`, which needs `docs/`. That is the seat's fail set (`readings/unit-cure5.log`). Round 5 changed no TypeScript or Vue file.
- Consumers, read only at origin/master: value.js `b447e4304`, fourier `8fa4188`, keyframes `fae4b7c4`.

### Round 4's items

**B1: cured.** `.button` states its own `--_transition-reduced` and joins the controls' list; under Reduce Motion a Button's computed list is `background-color, color, border-color, box-shadow` at 0.12 s and `outline-color` at 0.1 s, where the base's was every leg at 0 s. The list carries no `scale`, and no Button rule sets `opacity`, so nothing the list leaves out has a state to step. Mid frames under Reduce Motion, base / cure (`readings/chromium.json`, `webkit.json`, cell `rm`):

| Step | Chromium, light | Chromium, dark | WebKit, light | WebKit, dark |
|---|---|---|---|---|
| destructive quiet, pointer enters: ink, fill | no step, cut / 14, 15 | no step, cut / 15, 15 | no step, cut / 7, 7 | no step, cut / 7, 7 |
| the same, pointer leaves | no step, cut / 14, 14 | no step, cut / 14, 14 | no step, cut / 7, 7 | no step, cut / 7, 7 |
| neutral quiet toggle on, then off: ink | no step / 13, 12 | no step / 13, 12 | no step / 6, 6 | no step / 6, 6 |
| its fill | no step / 15, 14 | no step / 15, 14 | no step / 8, 7 | no step / 8, 7 |
| destructive quiet toggle on, then off: ink | no step / 14, 14 | no step / 15, 14 | no step / 7, 7 | no step / 8, 7 |
| its fill | no step / 15, 14 | no step / 15, 14 | no step / 8, 7 | no step / 8, 7 |
| secondary pressed, then released from its hover: fill | cut, cut / 14, 14 | cut, cut / 14, 14 | cut, cut / 7, 7 | cut, cut / 7, 7 |
| primary disabled, then enabled: ink | cut, cut / 15, 15 | cut, cut / 15, 15 | cut, cut / 8, 8 | cut, cut / 8, 8 |
| keyboard ring in, then out | appears, goes in one frame / 10, 11 | appears, goes in one frame / 9, 12 | the ring by Alt+Tab (`webkit-ring.json`): appears, goes in one frame / 5, 5 | the ring by Alt+Tab: appears, goes in one frame / 5, 5 |

- On the cure each step runs about 100 to 135 ms from its first changed frame to its last, in both engines. `scale` does not step on the press under Reduce Motion on either tree, so the press keeps its size.
- With motion on (`mo`) the computed list is the base's plus 236's `outline-color` leg, and each fill fades over 21 or 22 frames in Chromium and 10 or 11 in WebKit on both trees; the cure's new ink steps fade over 18 to 22 and 9 to 11. Round 5's change reaches Reduce Motion only.
- The disabled step is a fade the record does not name: a Button's words fading to the disabled ink. It is a gain.

**B2: carried out as ruled.** 145's subject, message and CHANGELOG line speak of the quiet and text arms; the message says a destructive primary or secondary Button's words are not changed here. That holds in the code: the light arm re-points `--button-quiet-ink`, `--button-accent` and `--_button-tone-ink`, which only the quiet and text arms read; primary and secondary words read `--button-tone`, which no row changes. The half is booked as rider 20 and LANDING's "booked row", with the round 4 critic's readings copied faithfully and the arithmetic marked as computed. value.js's six destructive Buttons are as the row says (BrowsePane, PalettesPane twice, the flagged, names and tags panels; round 4 said five, missing the tags panel). But see S2 for fourier.

**S1: narrowed and booked as ruled.** The CHANGELOG line, 145's message and the light arm's comment say "on a page or a card"; the light glass Dialog is rider 21 with its readings and arithmetic.

**S2: the mark is there, and the round 4 critic's read was wrong.** `styles/accessibility.css` gives every `[aria-pressed="true"]` a 2px Highlight edge under forced colours, `!important`, on the base. The round 4 critic's crop was inset 4px and read only the inside. Read again (`fc`, Chromium):

| Under forced colours | Light, base and cure | Dark, base and cure |
|---|---|---|
| quiet toggle off: edge | 1px, (0, 0, 0); row 1 the page | 1px, (255, 255, 255); row 1 the page |
| quiet toggle on: edge | 2px, rows 0 and 1 (55, 51, 109), computed `rgba(5, 0, 73, 0.8)` | 2px, rows 0 and 1 (21, 188, 204), computed `rgba(26, 235, 255, 0.8)` |
| destructive toggle on: edge | the same as the neutral | the same as the neutral |
| the inside, middle row, off / on | (219, 219, 219) / (218, 218, 218) | (44, 44, 44) / (44, 44, 44) |

The two trees paint the same pixels. The cure's on fill computes `rgba(255, 255, 255, 0.12)` in light and `rgba(0, 0, 0, 0.12)` in dark and paints nothing that shows. 144's comment and message now say the mark is that edge. No rule was needed, and none was added.

**S3: done.** SITES gives value.js, keyframes and atlas the touch-press line.

**N1 to N3: done.** The neutral toggle's dark floor reads 6.24 in LANDING and ROOT; the header names four hue seams; 144's comment and message say a loading toggle reads as off.

### Blocking

**B1. LANDING's "Not run" says the `ring` cell read a Button's ring fade under Reduce Motion in WebKit. It read nothing there.**

- The third bullet under "Not run" ("Round 2's ring tweens on round 5's cure") ends: "`ring` read a quiet Button's ring fade in and out under Reduce Motion in both engines."
- The seat's own `readings/r5/webkit-reduced.json` has the `ring` cell with no element focused (`focused: ""`) and no step, on both trees and both schemes. LANDING says so twice ("The ring cell read nothing in WebKit", and the bullet "A Button's ring in WebKit under Reduce Motion" just above), and so does ROOT ("the Button's ring under Reduce Motion was read in Chromium only").
- My `probe-ring.mjs` read it (`readings/webkit-ring.json`). With focus moved by Alt+Tab and no pointer used, the secondary Button matches `:focus-visible`; on the cure its ring fades in and out with 5 mid frames each way (17 ms frames), light and dark, under Reduce Motion and with motion on. On the base it appears and goes in one frame, at the 48 % mix. So the fade is there in WebKit, but the seat's cell did not read it.
- Cure: make the sentence say Chromium, as the other three places do, or cite this read.

### Should fix

These read the same on the base.

**S1. A text Button's underline appears in one frame as a pointer enters, with motion on and under Reduce Motion.** `.button[data-emphasis="text"]:hover` sets `text-decoration: underline`, and a line's on and off do not interpolate. In Chromium (`readings/chromium-ul.json`), a destructive text Button's `text-decoration-line` goes from `none` to `underline` between two frames on both trees, light and dark, motion on and Reduce Motion, while its colour does not change. The fix the owner's rule points to is to keep the line drawn and fade its colour: `text-decoration-line: underline` at rest with `text-decoration-color: transparent`, `currentColor` on hover, and a `text-decoration-color` leg in both of the Button's lists. Book it.

**S2. fourier's gallery batch delete is a red confirm the booked row and fourier's note leave out.** `GalleryView.vue:613` draws `<Button emphasis="primary" tone="destructive" size="sm">` in the gallery's batch action bar. It is the same Button as rider 20's primary on a page (2.49, 1.88, 1.88 light; 4.43, 3.57, 3.57 dark in Chromium; not read on fourier's own page). Add it to rider 20's list and to the last bullet of fourier's note ("ConfirmDialog's red confirm and the user list's red batch delete").

### Notes

- N1. release/11.2.1 moved on at 08:55 to `63f2dc716`. The rows, the stacks and the landing order hold over it and the units read the same; LANDING and ROOT name `c19ea82d7`.
- N2. LANDING and ROOT name the Chip flood's `cure.patch` as `77d876e8…`; its lane rewrote it at 09:01 (`21f804df…`). The order holds with the new one (above).
- N3. LANDING's B2 bullet says the destructive primary and secondary words "read the same on the base as on the cure". On the light Dialog the cure reads higher (141's plate); the booked row's table and ROOT say "but for the light Dialog". The bullet can say so too.
- N4. Under forced colours the pressed edge paints Highlight at 0.8 alpha, (55, 51, 109) on white where Highlight is (5, 0, 73), on both trees. It comes from outside this lane.
- N5. Not read by me: the coarse pointer (the seat read it in both engines), a disabled toggle under forced colours, WebKit under forced colours (Playwright WebKit does not force the palette), and the destructive inks this round (their rows' diffs are unchanged).

### What held

- The hashes, the identity of the rows and `cure.patch`, every stack in LANDING's table and the landing order, over `63f2dc716`.
- B1 in both engines and both schemes, under Reduce Motion and with motion on (above).
- S2's edge, both schemes, both trees.
- Semver: round 5 adds no name; `--_transition-reduced` on `.button` is the layer's existing private name. 11.2.1, or 11.2.2, holds as a patch.
- The CHANGELOG lines for 144, 147 and 145 say what the code does and what was read. The SITES lines added this round (the Reduce Motion fade, the red confirm in value.js's, fourier's and keyframes' notes, the touch press for value.js, keyframes and atlas) hold, but for S2's omission. value.js's, keyframes' and fourier's red confirms are at the secondary or primary emphasis, on a page, a card or the Dialog, where their light words read 1.63 to 2.88 at rest (round 4's reads), under 3:1 as the notes say.
- Home Assistant's note says a Button's colours still cut inside its cards under Reduce Motion: the controls' rule is anchored on the document root, which a shadow root's sheet does not match until it pairs `:host`.
- The records pass the register lint, and the added `src` lines carry no ids.

### Trees

- I reused `trees/crit3` rather than make a tree. It gained branches `base5`, `cure5` and `whole5`, and is checked out on `cure4` again, as round 4 left it.
- My two page builds (`w-dist-base5`, 488 KB, and `w-dist-cure5`, 500 KB) and their copy of the page source (`w-src5`, 20 KB) were deleted at 10:00:26 once the readings were taken, and each is a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The rounds 3 and 4 critics' builds in the tree were left alone.
- `trees/crit3` (45 MB) can go when the lane's trees are cleared. `critic-r5/build.sh` rebuilds my pages from its branches, and `critic-r5/` keeps the mount, the probes and the readings.
