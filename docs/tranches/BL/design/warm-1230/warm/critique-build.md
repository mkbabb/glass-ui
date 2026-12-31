# The build, read by its critic

## Round 1

31 December 2026, 00:03, claude-opus-5-6. Verdict: holds after fixes. Six things block.

All twenty-three patches applied in order to a clean copy of release/11.5.0 at 4da7093f5 with `patch -F0`, and the result equals `trees/proto/src`. From it and from the head I built glass's own demo site (`npm run demo:dist:build`) and a page of my own, `critic/demo/Crit.vue`: the controls over eight grounds, and tall, wide, wrapped and nested parts. Read in Chromium's GPU lane at 390 and 1440, light and dark. The scripts are in `critic/tools/` (`read.mjs`, `demo.mjs`, `sheet.mjs`), the readings in `critic/read.log`, the pictures in `critic/shots/` (not in git). Paths below start at `src/` in the patched tree. No WebKit run of mine: I read the build seat's.

### Blocks

1. **A secondary Button and every field lose their words over a ground that is not the theme's.** Row 15's patches 15 and 21 made both fills a 10% and a 6 or 7% tint with nothing under them (`components/button/styles.css:221-223`, `styles/tokens/on-glass-fg.css:37`, `styles/tokens/dark-arm.css:318`). The word's contrast, head then rows (`critic/read.log`):

   | Ground | secondary, light | field, light | secondary, dark | field, dark |
   |---|---|---|---|---|
   | navy `#14304f` | 14.19, 1.31 | 14.91, 1.32 | 10.69, 8.03 | 9.37, 8.75 |
   | black | 13.86, 1.18 | 14.91, 1.19 | 15.55, 14.41 | 9.37, 15.30 |
   | red `#b3261e` | 14.38, 3.33 | 14.91, 3.55 | 5.07, 3.46 | 9.37, 3.53 |
   | grey green `#7f8a7a` | 14.87, 4.21 | 14.91, 4.46 | 4.04, 2.56 | 9.37, 2.66 |
   | tan `#d9c3a0` | 15.36, 8.54 | 14.91, 9.26 | 2.17, 1.33 | 9.37, 1.34 |
   | white | 15.87, 14.26 | 14.91, 15.51 | 1.38, 1.21 | 9.37, 1.22 |

   A light Button or a search field over a map, a photograph or a coloured band was readable on the head and is gone now (`shots/crit-new-1440-light.png`, rows 4 to 8; `crit-head-1440-light.png` beside it). Dark secondary Buttons were already weak on white and tan; a field was not. The gates read the page and a Card alone. Cure: lay the same tint over the part's own plate, `color-mix(in oklab, <the tint's colour> 10%, var(--glass-veil))` for the Button and an opaque mix over `var(--card)` for the field, and add these grounds to gate 26.

2. **The controls went grey, on the page the owner asked to have warmed.** In light a secondary Button on the page is 228,228,224 where the head has 255,242,227; a field is 238,236,233 where it was 243,236,226; the marks of a toggle and a tab are 214,212,209 or darker. They stand beside a cream Chip and a honey Button and read as switched off (`shots/rows/page-1440-light.png`, right column). `rows/ROWS.md` says so itself and leaves it to be asked for; `OWNER-READ.md` does not mention it. Nothing in the law asks for a neutral: its ink is the brown `#2D1F16`, the library's is `hsl(24 10% 10%)` (`styles/tokens/color-radius.css:59`). Cure: mix the Button's fill, the field's, the strip's track and mark and a toggle's mark from one warm ink, such as row 7's `oklch(from var(--glass-capsule-warm) … h)`, and the dark ones from a warm ivory. The cure of 1 brings part of it back, since the plate is cream.

3. **A second mark has appeared in every vertical dock.** A bar now stands to the left of the chosen icon: x 17, y 327 to 353 in `shots/demo-dock-chrome-1440-light-new.png`; the head has none (`…-light-head.png`). The bar is old CSS (`components/dock/styles/controls/touch-floor.css:130-146`) that the head never showed, because the shared `::before` rule held it at opacity 0. Patch 14 deleted that rule for dock controls (`styles/glass/material.css:120-126`). One mark is the owner's order, and the law strikes "a coloured stripe down one side". Cure: delete the bar's rule, and look for any other `::before` the deleted rule was hiding. `PROTOTYPE.md` says no dock was drawn, which is how it got through.

4. **A toggle item that is off still draws a pill.** The CHANGELOG says it has "no fill and no frame". Its colour is clear, but `.control-surface` keeps `backdrop-filter: var(--control-surface-blur)` (`styles/glass/control-surfaces.css:113`), so over anything but one flat colour the blur and its saturation paint a peach or orange capsule: Day, Month, Year, I, U and Declines in `shots/demo-forms-toggle-1440-light-new.png`, rust in dark. A tile already sets `backdrop-filter: none`. Cure: the same on an item that is off, and on one that is on.

5. **The Command's field has no line at its two top corners.** The field's corner is 16 and the bare Command clips at 20 (`components/command/styles.css:7-10, 49`), so the outline breaks for about 10 px at each (`shots/find-warm-light.png`; it shows in the simulator too, `shots/rows/sim-warm-light.png`). The head had a shorter break, 6 inside 10 (`shots/find-today-light.png`); the rows made it easy to see. That line is the one that tells the field, at 3:1. Cure: a Command with no plate of its own takes the field's corner, or does not clip at the top.

6. **A set of icons lost what tells the choice.** Patches 17 and 18 took the 3:1 rim away because the chosen word is heavier. The weight is `-webkit-text-stroke`, which does nothing to an SVG, and no rule thickens one (`grep -rn stroke-width src/components/toggle-group src/components/tabs src/styles/glass` finds none). An icon item is told by a tint of 1.42:1 in light and 1.32 in dark and by a small step of ink. The law's own row says the glyph is filled where there is no word. `ROWS.md`'s "a mark under 3:1 is told by its weight" is untrue there. Cure: a heavier `stroke-width` on the chosen icon, eased, or keep the rim on an item that holds only an icon.

### To correct in the same pass

- `MIGRATION.md:58` says a dark Card is "`var(--card)`, solid". The rule is 97% (`components/card/styles.css:114-120`) and the CHANGELOG says 97%.
- `ROWS.md` and `PROTOTYPE.md` should say that the dark Card stops being glass over a picture. In `shots/demo-dock-figure-tools-1440-dark-{head,new}.png` three cards that showed the ground's red and amber are flat brown. It is the orchestrator's ruling of 19:31 and question 1's default, so it does not block, but `OWNER-READ.md` speaks only of a card on black. He should see this pair.
- The knob of a range in dark is 1.95:1 off its own fill (`gates/law-chromium.log`). It stands 13.8 off the Card, so its ends can be found; name it.
- `OWNER-READ.md` still shows and describes the morning's prototype.

### Holds

- **Corners.** Nothing square is left but the 4 px tick box and keycap, and no part draws an ellipse. A Button wrapped to ten lines, 60 x 120 or 120 x 120 draws 20; a Chip 219 px tall 17.5; a Badge of fourteen lines 16; Cards nested three deep 20, 16, 16; a 728 px Button is a capsule, by question 3's default.
- **Light.** No pillow, lit top, pool or halo on any page I opened. The preset chips' cut stamps are the head's and wait for the owner.
- **Boxes.** On eleven demo pages at both widths and in both themes only the Alert changes: its sign is 24 px and its text 8 px narrower, as the CHANGELOG says. A wrapped Button is 12 px taller, also said.
- **A light menu over a light Card** can be told by its line.
- **Names.** `critic/names.sh`: two tokens glass set for itself are gone, `--field-control-well` and `--sheet-edge-direction`, no class is, and no `export` line changed. The failing unit tests want a `dist/` or a `docs/` the tree lacks, as `gates/vitest-parts.log` shows.
- **Not read by me:** hover and press frames (the build seat's gates 24 and 26 cover them), WebKit, any site built on the tarball. Gate 16 is still open, and finding 1 is what it would have met.

## Round 2

31 December 2026, 02:39, claude-opus-5-6. Verdict: holds after fixes. Four things block. All six of round 1 are cured.

All twenty-four patches applied in order to a clean `git archive` of 4da7093f5 with `patch -F0`, and the result's `src` equals `trees/proto/src`. From it I built glass's demo site and two new pages, `critic/demo/Crit2.vue` (every control inside a Card on six grounds, grown and wrapped parts, a site's own overrides) and `Crit3.vue` (chosen Chips in nine tones, Buttons that turn on). Chromium's GPU lane. I opened thirty demo pages nobody had compared, at 390 and 1440, light and dark. Scripts are in `critic/tools/` (`read2.mjs`, `demo2.mjs`, `on.mjs`, `fill.mjs`), readings in `critic/r2/`, pictures in `critic/shots/r2/` (not in git). Paths start at `src/` in the patched tree. No WebKit run of mine.

### Blocks

1. **A chosen Chip with a colour of its own loses its word in light.** Word against fill, `critic/r2/on-head.log` and `on.log`:

   | `tone` | Head, in every state | Rows: rest | pointer | press |
   |---|---|---|---|---|
   | `#2f7d4f` | 6.07 | 3.70 | 2.88 | 2.19 |
   | `#b3261e` | 6.54 | 3.74 | 2.92 | 2.23 |
   | `#1f5fbf` | 6.18 | 3.62 | 2.82 | 2.15 |
   | `#d97706` | 5.67 | 3.90 | 3.00 | 2.26 |
   | `#7c3aed` | 6.08 | 3.65 | 2.82 | 2.15 |
   | `#e8c547` | 5.16 | 4.24 | 3.24 | 2.40 |
   | `oklch(0.7 0.15 150)` | 5.47 | 4.02 | 3.07 | 2.30 |

   For a plain colour the word is worked out in script, against a fill of 18% of the tone (`composables/color/accent-tone-solve.ts:48-56`). Patch 08 made the fill 32% (`styles/glass/glass-chip.css:46`) and patch 11 then darkens it under a hand. The gates read only `tone="var(--rainbow-green)"`, which skips the script and takes the page's ink. Cure: in light a chosen Chip's word takes the page's ink, as it does in dark (`glass-chip.css:66-68`); with `var()` tones that reads 13.81, 10.56 and 7.91. Add three plain colours to gate 24.

2. **A secondary Button in light is lost on a warm page.** On glass's own demo page, on its peach ground, it is 234,219,205 on 243,219,193: **1.01 to 1.02:1**, where the head has 1.23 to 1.34 and a shadow besides (`critic/r2/fill.log`; `shots/r2/c-buttons.png`, lower half, the row "Sizes"). It is less coloured than the ground, chroma 0.025 on 0.044, so it reads as a pale grey smudge. The same is true of "Archive" on the Toast page and the four arrows on the Tooltip page. Round 1's cure gave the fill a plate, and a fill that does not follow its ground must meet a ground of its own lightness somewhere. So `components/button/styles.css:220`, "told from a page … 1.22:1 or more", and `OWNER-READ.md:17`, "told by its fill", hold on glass's near-white page and not on a tan or peach one. Cure: give a secondary the hairline every Chip has, by taking it out of the rule at `button/styles.css:214-216`; one even line where an edge needs one is what the order allows. Add the demo's peach, 243,219,193, to gate 26's grounds.

3. **A glass Button that is on or open does not answer a pointer.** On, then the pointer laid on it: 0.0% of its pixels change, light and dark, secondary, primary and a menu's trigger (`critic/r2/on.log`). On the head 94% change, by 33 of 255. Patch 14 gave "on" the same step as the hover (`button/styles.css:345-357`), so the two are one picture. Cure: on and hovered is two steps, and read the word at that step. In the same line look at the hue: that step goes toward the near-neutral ink and "Follow" is 206,194,183, a grey beside the warm "Map" next to it (`shots/r2/crit2-r2-1440-light.png`).

4. **A NumberField's step buttons break its line.** Each button is now a full circle as tall as the field, laid over a border whose corner is 16 px. It wipes the line for 11 px above it, 11 below and about 10 at the end, and leaves the corner standing between the gaps (`critic/tools/zoom.mjs`; `shots/r2/c-num-zoom.png` at 10x, `c-num-l.png`, `c-num-d.png`). On the head the square buttons covered the whole of each end, a longer gap that read as the button's own edge; now it reads as a line with holes in it. That line tells the field, at 3:1, and this is the fault round 1 found on the Command. Cure: stand each button 4 px inside the line, or draw it with no fill, as a sign in the field. Neither the build's gate page nor its twenty-one demo pages has a NumberField.

### To correct in the same pass

- A ToggleGroup item whose words wrap has its first and last lines on its edge, and the foot of a "y" outside it (`crit2-r2-1440-light.png`, "Charters and other"). The head does this too. Row 2 gave the Button a pad for it; the item can take the same one.
- `README.md:224` still says a toggle's own colour paints "the rim at 55%", and that an item with none takes the page's ink for its fill. `components/tabs/README.md:64, 72` still has 6 px corners, `--radius-bar` and an inset recess. No patch touches either file.
- An icon a site draws thin, `:stroke-width="1.25"`, goes to 2.75 when chosen, more than twice its line. `--glyph-stroke-on` turns it down. MIGRATION.md does not name it.
- `OWNER-READ.md:23` says every word on a button reads at 4.5:1. That is so for Buttons and fields. He will take a Chip for a button, and a dark Chip over white is 1.34 (`ROWS.md` says so). Name it there.

### Holds

- **Round 1's six.** A secondary's word is 13.04 at rest and 10.01 hovered in light and 8.03 and 6.68 in dark, in a Card on every ground. An item that is off draws nothing. No bar in a vertical dock, and the Command's line is whole.
- **Corners.** Nothing square is left and nothing is an ellipse: an item of six lines draws 20, a Button stacked in a column 20, a vertical strip 20 with 16 inside, a Textarea 16.
- **Light.** No pillow, lit top or glow on the thirty pages. What stays soft is the stamp and the drawn fields that `SHADING-GLASS.md` names.
- **Boxes.** On those thirty pages, both widths and themes, only the Configurator's sections change, 2 px wider and 1 px shorter, as row 14 says (`critic/r2/demo.log`).
- **Overrides.** A site's `--glass-capsule-fill`, `bg-red-300` and `shadow-lg` on a Button still draw.
- **More contrast and forced colours** bring back an edge on every chosen part (`shots/r2/contrast.png`, light).
- **Names.** `critic/r2/names.sh`: the same two private tokens are gone, no class is, no `export` line changed.
- **Not read by me:** WebKit, a dock control's own hover, the browser tests, any site built on the tarball. Gate 16 is open still.

## Round 3

31 December 2026, 08:34, claude-opus-5-6. Verdict: holds after fixes. Two things block, both small. Round 2's four are cured, and so is the owner's clipped field.

**The rows are already on the branch.** They landed as 326358655 at 07:29 while this round was being read, and release/11.5.0 stands at 88d748fe6. I applied the twenty-six patches in order to a clean `git archive` of 4da7093f5 with `patch -F0`: no fuzz, and `src`, `tests` and `demo` equal `trees/proto`. Then I compared that `src` with the branch's. The files the rows change are the same there, but for the strip's lens, the dark toggle, the Select's framed list and other lanes' work. So both findings are in the release as it stands, and the cures go on the branch.

From my tree I built one new page, `critic/demo/Crit4.vue`: controls holding something taller than a word, bare and plated Commands, eight odd tones, three field rings, Cards nested three deep. I opened thirty-one of glass's demo pages at 1440 light and 390 dark, most of them new to this file, and in both themes a Select's list, a dock's menu at 390, and a dock button and a toggle under a pointer. Those used the build seat's demo build, made at 03:53:47 from the same source. Chromium's GPU lane. Scripts are `critic/tools/read4.mjs`, `demo3.mjs` and `open3.mjs`, readings are in `critic/r3/`, pictures in `critic/shots/r3/` (not in git). No WebKit run of mine.

### Blocks

1. **A one-row control grows when what it holds is taller than about 65% of it, and the CHANGELOG says it does not.** `CHANGELOG.md:213` on the branch: "On one row its height is as it was." Head, then rows, at 1440 (`critic/r3/read4.log`):

   | On one row | sm | md | lg |
   |---|---|---|---|
   | ToggleGroup item, an Avatar | 42, 52.8 | 42, 54 | 44, 55.2 |
   | ToggleGroup item, a 32 px swatch | 36, 44.8 | 40, 46 | 44, 47.2 |
   | ToggleGroup item, a 28 px swatch | 36, 40.8 | 40, 42 | 44, 44 |
   | ToggleGroup item, an icon at its own 24 px | 36, 36.8 | 40, 40 | 44, 44 |
   | Button, a 32 px and a 28 px swatch | | 40, 46 and 40, 42 | |

   The cause is the block pad of patch 02 (`components/button/styles.css`, `components/toggle-group/styles.css:74`). A Button was given a rule for an Avatar (`button/styles.css:125`); the item took the same pad in round 3 and not the rule. A `sm` item with a stock icon is an ordinary thing to write. BUILD.md, row 2, asked for this to be read first. Items of one group then stand at different heights, and a chosen one shows it. I found no site that has this today: fourier-analysis, slides, speedtest, value.js and keyframes.js put words or 16 px icons in theirs, or set a pad of their own. Cure: give the item the Button's Avatar rule, give an `svg` and an `img` the same in both, and have the CHANGELOG say that anything else taller than 70% of the size less its border grows the control.

2. **Glass's own Shadows page now shows three identical boxes.** `/foundations/shadows` says "The three elevations a surface can sit at" (`demo/stories/foundations/routes.ts:13`) over cards named Resting, Floating and Overlay. With no soft shadow left they cannot be told apart, light or dark (`shots/r3/c-found.png`, top row, the head on the left). The page is false and looks broken, and it goes out with the tag. Neither the rows nor the landing touched it. Cure: show what is left to show, the hard stamps and the one edge, under a line that says so, or take the page out of the list.

### To correct in the same pass

- `OWNER-READ.md` says "Nothing is on the branch yet", and `PROTOTYPE.md` that 4da7093f5 is "still its head". Neither is so since 07:29.
- A Command that a site plates with its own classes, `border bg-card` say, no longer clips. The field stands over the plate's line at both top corners, so that line breaks there (`shots/r3/c-cmd.png`, 5x, the head first). `CHANGELOG.md` says that only `glass-floating`, `glass-overlay` and the dialog clip; add that such a plate takes `glass-floating`, or a pad of its own. speedtest's one Command has no field, and fourier-analysis's stands in a dialog, so neither shows it.
- The Radii page shows 4, 6, 10, 12, 16, 24 and full. The corners glass draws now are 8, 16, 20 and 28.

### Holds

- **Round 2's four.** A chosen Chip's word is the page's ink for a plain, a see-through, a named and a missing tone. A secondary has its line on peach. A Button that is on steps again under a pointer. The NumberField's line is whole. The figures are the build seat's (`gates/round3-chromium.log`); I looked at its pictures and at my own of the Chips.
- **The clipped field.** Line and ring are whole, light and dark (`shots/rows/owner-6-find-field.png`). A bare Command held to 220 px still scrolls its thirty rows inside itself.
- **A field's ring.** It is drawn on the edge. A class of a site's own and `--field-ring-offset: 2px` both bring back the outer one.
- **Corners.** Cards three deep are 20, 16 and 16. On those demo pages nothing wider than 20 px has a corner between 0 and 8 but the Radii page's own samples, and I saw no ellipse.
- **Light.** On the thirty-one pages I saw no soft shadow, lit top or glow outside the Blob's own drawing, and the only gradients set on a part are a colour slider's and the scroll ring's.
- **Boxes.** On those pages only the Configurator changes, as row 14 says.
- **Names.** `critic/r3/names.sh`: the same two private tokens are gone, no class is, no `export` line changed.
- **Tests.** The three browser logs add to 650 passed, as `ROWS.md` says. I did not run them again, and none was run on the merged branch by this lane.
- **Not read by me:** WebKit, the lens and the dark toggle that landed beside these rows, a Dialog or a Sheet opened on the demo (my script did not find their buttons; the build seat's `over-*` pictures show both), any site built on the tarball. Gate 16 is open still.

Left on disk by the critic: `critic/trees` 95M, `critic/shots` 340M, of which this round's are 20M and 171M.
