
# Round 1

Critic, model claude-opus-5-6, 2026-12-24 04:40. Read: LANDING, ROOT, CHANGELOG, MIGRATION, SITES, docs.patch, cure.patch and the witness. The library and demo code of the four rows holds up; one behaviour of the bar and four statements to the sites do not. Verdict: holds after fixes.

## Checked and good

- cure.patch and the four rows apply to v11.4.0 and rebuild the same tree (`e76c38cd`); its `src`, `demo`, `tests-visual` and `scripts` are the lane's own cure tree. The builds the witness read predate only an edit to `tabs-keys.spec.ts`.
- The library typechecks. The motion, tabs, styles and FadingScroll units pass but for two that need `dist/` or `docs/`.
- Merges with today's minor patches are as LANDING says: material and a11y clean, defaults two files, parts one. upkeep was not tried here either.
- The banked logs agree with the table: cure 136 green in each engine; base 84 red in Chromium, 108 in WebKit, whose run includes the 28 `sites` cells.
- I did not re-run the lane's witness. I ran three probes of my own on its builds (`tools/critic/`).

## Blocking

1. **speedtest loses the fade its letter promises.** `SurveyWizard.vue:57-61` puts the port (`h-full`) in a Card with `overflow-hidden` and no padding of its own. The end feather reaches 16 px past the port's place, so the Card cuts it off. Probe 1, both engines: port foot 516, Card foot 500, and the last 20 px of the Card solid ink (20 20 20 20 20). With `margin-block: 0; box-sizing: border-box` the foot fades (20 42 116 189 248). The letter says "The bottom keeps its fade". The `survey` cell missed it: its host does not clip, and the cell is exempt from "the port stays in its plate". Fix the letter, clip the harness host, drop the exemption. The letter also says the feather no longer moves; on this port `card-scroll-host` still runs `gl-fade-end-out` on the scroll, as `getAnimations()` shows.

2. **The bar writes more than once a change of direction near the top.** `pastTop` flips at 8 px with no hysteresis while `direction` stays "down". Probe 1, both engines: scroll 4, 13, 7, 9, 7, 9, 7, 9 gives seven writes, and 13, 6, 12, 6, 12 gives five, with no turn of 8 px. Each write starts the bar's change again. The row, the CHANGELOG ("turns once") and the MIGRATION say once per change of direction. The sketch does not do this: reaching the top sets its direction to "up", so the next collapse needs 8 px down. Do the same, and turn round the unit case that now asserts the re-collapse at 12 ("expands at the top on a step too short to be a turn"). Add the walk to the `bar` cell.

3. **MIGRATION and CHANGELOG name a type that never shipped.** They remove `UseFadingScrollReturn`. v11.4.0 exports `UseFadingScrollControls` (`fading-scroll/index.ts:5`). Fix both.

4. **sci-report's letter asks for a line it has.** It says to add `inline-size: max-content` to `.svf-strip--narrow` (`YearTimeline.vue:319`). Line 321 has it at both refs, `6944eca90` and `0e29a45c0`. Remove that request, keep the gutter check, and correct the census cell that says the year strip needs a look for it.

5. **A Command list with padding of its own is faded at rest, and atlas has one.** The list's feather is `--overlay-pad`, 12 px, whatever its padding. atlas sets `padding: 0.25rem 0.5rem 0.5rem` (`DockSearchPalette.vue:287`). Probe 3, Chromium, at rest with that padding: content from 4 px to 12 px is part faded on the cure and whole on the base. In atlas's palette that band holds the group's own padding, so little shows today, but SITES says atlas sets nothing that changes, and MIGRATION has no line for it. Either draw the feather from the padding the list has (one property that sets both), or give MIGRATION the line (`--overlay-pad` on the list, not `padding`) and atlas a letter.

## Notes

- A Select's feather falls from 16 px to 4 px at both ends, close to a hard edge, and the phone sheet relies on a cut row to say there is more. The CHANGELOG states the 4 px; the owner should see it beside the Command's 12.
- keyframes.js's letter covers its fold landings. Its other two ports (`KeyboardShortcutsModal.vue:144`, `MatrixEditor.vue:54`) are counted in the census and not named. Say they need nothing, or what they need.
- The bar drops the sketch's dim and rise. LANDING puts it up for a ruling, which is right; it stays open.
- The package check stops at the bundle ratchet on the cure, which asks for a rebind down. The landing must carry it.
- `dock/styles/run.css:1077` names `gl-fade-start-in`, which leaves. LANDING's merge note lists two dock comments, not this one.
- `supportsViewTimeline` has no reader in the library now. It is public, so its removal needs a row of its own.

# Round 2

Critic, model claude-opus-5-6, 2026-12-24 05:00 to 05:40. Read: LANDING, ROOT, CHANGELOG, MIGRATION, SITES, docs.patch, cure.patch, row 2, the witness and its pages, and each site's cited lines. The code holds. One letter and one MIGRATION statement do not. Verdict: holds after fixes.

## Checked and good

- `cure.patch` and the four rows apply to a new archive of v11.4.0 and rebuild one tree (`45e13f81`). Its `src`, `demo`, `tests` and `tests-visual` are the lane's cure tree. The demo build the witness read has every `src` edit; only a unit test came after it.
- The library typechecks. Units over motion, styles, design and FadingScroll: 704 pass, and what fails needs `dist/` or `docs/`.
- The witness, run again. Chromium: cure 124 of 124 green in `sites`, `bar`, `quiet` and `fade`; base 18 of 20 red, light at 390. WebKit 26.5: cure 13 of 13 green in `sites` and `bar`, light at 390; base 6 of 6 red in `bar` and `quiet`, dark at 1440. Reduce Motion is in both. `strip` was not run again.
- Round 1's five points are answered: speedtest's foot fades in a card that clips, the bar writes twice on both walks, the type's name is right, sci-report's extra line is gone, and a list with its own padding rests whole.
- Merges under this patch: material, a11y and upkeep have no conflict; defaults conflicts in two files and parts in one, as LANDING says.
- No leftover reader of a removed name in `src`, `demo`, `scripts` or the tests, apart from the old dock's comments LANDING lists.

## Blocking

1. **value.js's specimen strip needs a change, and its letter says it needs nothing.** `EasingSpecimenStrip.vue:71-78` brings the chosen tile to the port's edge by `getBoundingClientRect()`. The port's edge is now 1rem further out and always feathered, so a chosen first or last tile comes to rest under the feather. `tools/critic-r2/probe.mjs`, Chromium, with that arithmetic: on the base the last tile rests whole (20 across all of it, scroll 508 of 508); on the cure it stops 16 px short (492 of 508) and its last 16 px fade from 20 to 248. The first tile does the same at the other end (scroll 16). The lines are the same at `val-431` and master. The letter must ask for the clear edges: `pr.left` plus the port's `paddingInlineStart`, `pr.right` less its `paddingInlineEnd`. MIGRATION's row on `clientWidth` and `clientHeight` must name `getBoundingClientRect` too. sci-report's `PlaceField` insets by 20 px already, and its year strip centres, so neither needs it.

2. **MIGRATION says "change nothing" where the page moves.** It says so for "a column whose gap is at least the feather". A Tailwind `space-y-4` column has a 16 px gap and sets both block margins on every child but the last, from the utilities layer, so it takes the port's negative margins away. Same probe, a `y` port first in such a column: its content drops 16 px and the next block 32 px (136 to 168). Any margin of the site's own on the scroll axis does the same. The table also omits the other axis: a `y` port with `w-full` and side padding of 16 px goes from 300 to 332 px wide in a 300 px host, and an `x` port of height 48 with 8 px of block padding from 48 to 64. No site read today has either shape on a port its letter leaves alone, but the package's own `ConfiguratorLayer` body is a `space-y-2` column. Add two rows: a margin or `space-y-*`/`space-x-*` on the scroll axis (use `gap`, or wrap the port), and a set size with padding or a border on the other axis (`box-sizing: border-box`). Put both in the README.

## Notes

- The `fade` cell's red on the base is mostly geometry: it samples the feather outside the port's place, where the base never drew one. The base does fade midway. The proof that the script leaves is the `quiet` cell. LANDING should say so beside "48 red".
- With `box-sizing: border-box` and no margin of 0, a port's content still rests in place but its size counts the feathers. The rows above should say which of the two a site needs.
- The Select's 4 px feather, and the bar without its dim and rise, still wait on the owner.
- The bundle ratchet still needs its rebind down at landing, and `drive-tokens` needs `docs.patch`.
- My probe ran in Chromium on both builds. Its WebKit run was refused at 05:32 (disk at 29 GB free) and was not tried again. Both findings are layout arithmetic.

# Round 3

Critic, model claude-opus-5-6, 2026-12-24 08:39 to 09:04. Read: LANDING, ROOT, CHANGELOG, MIGRATION, SITES, docs.patch, cure.patch, the witness, its pages and the round's logs, and each site's lines that this round's letters cite. The library's code holds. One letter gives a wrong result and one paragraph of the README is false. Verdict: holds after fixes.

## Checked and good

- `cure.patch` on my archive of v11.4.0 gives the lane's cure tree, file for file. It typechecks. Units over `useScrollChrome`, FadingScroll, tabs and styles: 540 pass, and the 2 that fail need `dist/` or `docs/`.
- Round 2's two points are answered. value.js's letter gives the clear edges, and its real row (`inline-flex`, 2 px of padding, a port with `container-type`) rests whole at its end in both engines. MIGRATION and the README have the rows for margins, sizes and measuring.
- The witness, run again. Chromium: cure 48 of 48 green over all six cells, light at 390; base 18 of 20 red in `bar`, `quiet` and `fade`, dark at 1440. WebKit 26.5: cure 27 of 27 green in `rules`, `sites`, `bar` and `quiet`, dark at 1440.
- The WebKit gap over paths-1200 is part closed: `fade`, `quiet` and `strip` 25 of 25 green, light at 390.
- Merges against today's patches, names-1200's of 08:25 among them, conflict in the files LANDING names and no others: names two, paths one, defaults two, parts one, material and a11y none.
- sci-report's year strip: the seats' `offsetLeft` is measured from `.svf-strip`, so the clear width in the letter centres them.

## Blocking

1. **keyframes.js's rail jumps when it switches a feather, and its letter says it holds still.** The rail binds `fadeEnd` off while a surface rests at its top on a row's foot, and on again at the first px of scroll; `fadeStart` the same at the end (`ControlsPaneWrapper.vue:117-118`, `:176`; `useFoldLanding.ts`, `onScroll`). Each switch now adds or drops a feather of padding and of margin. The surface stands under a written `max-block-size`, which the letter makes `border-box`, so its box cannot answer, and the ribbon under it moves instead. `tools/critic-r3/switch.mjs`, the same shape on both builds:

   | Switch | Base, Chromium | Cure, both engines |
   |---|---|---|
   | `fadeEnd` on again at the first scroll | nothing moves | the ribbon jumps up 16 px |
   | `fadeStart` off at the end | nothing moves | the ribbon and the rows jump down 16 px |

   At a feather of 0.5rem both are 8 px, so the letter's narrower feather does not cure it, and the spring's sliders (`SpringPhysicsFacet.vue:97`) switch the same two props. The move takes one frame, against the owner's rule that nothing changes instantly. The letter says "move the padding and the margin together, so the rows hold still". Give the rail a way that holds: the room must not change when the feather does. Read every switch in the witness, both props, on and off, on arriving at an end and on leaving it. A margin of 0 stops the ribbon but may still move the rows when `fadeStart` comes back on, so read it before the letter asks for it. MIGRATION and the README need a row for a port that switches `fadeStart` or `fadeEnd` while it is on the page. If no site CSS can hold it, the cure belongs in the recipe.

2. **The README says something false about Safari, and LANDING says the opposite.** The README in `cure.patch` (row 1) says Safari leaves the port's end padding out past an `inline-flex`, `inline-grid` or `inline-block` child, and tells a site to change its row. LANDING says the padding "is kept in both engines". `tools/critic-r3/endpad.mjs`, WebKit 26.5 and Chromium 149, on the built recipe and on a plain page with a doctype: 16 px kept for all three, before and after a resize. value.js's strip and both of sci-report's chip rows are `inline-flex`, so the paragraph would send them to change rows that work. Take it out. Then record what LANDING leaves out: `rules` read 8 red in WebKit at 06:28 (`readings/r3/cure-a-webkit.json`, the last tile faded with no scroll left), the paragraph came from that reading, and `tools/join.py` drops the four `inline` cells that went with it. Say what in the harness changed to turn them green.

## Notes

- LANDING says the cure "was rebuilt and read whole". The build is of 06:57. WebKit's `sites`, `bar`, `fade`, `quiet` and `strip` were read before it, at 06:27 to 06:46, and Chromium's from 05:57. Only the README changed between, so the figures stand; the sentence should say so.
- `tools/endpad.mjs` sets its page without a doctype, so it reads quirks mode. Its figures for flex and grid rows hold in standards mode too.
- names-1200's Configurator sheet over this patch is still unread by eye, as LANDING says.
- The Select's 4 px feather, and the bar without its dim and rise, still wait on the owner. The bundle ratchet and `docs.patch` still go with the landing.
- `trees/critic` (31 MB) is mine and holds the cure as a commit. It is kept for the next round.
