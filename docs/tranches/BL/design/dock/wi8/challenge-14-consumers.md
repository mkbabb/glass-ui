# Challenge to RULINGS-14: consumer impact

**Seat.** An adversarial challenger, `claude-opus-5-6` (asserted from its own system identity), on Opus by the owner's order of 2026-11-19. Written 2026-12-24, 00:13 (`date`). I wrote none of RULINGS-14, the harness, the source or the measure. I ran no browser and no build, changed no source and staged nothing. This file is my only write.

**Read.** In full: `RULINGS-14.md`, `ORCH-LINES-13.md`, `challenge-13-consumers.md`, the dock README on `bl/dock/wi8`, `design/v1200/PLAN.md` section 7. In part: `verify-14.md`, MEASURE-14 (H1, H2, H5), the first 1,200 to 1,500 characters a line of `challenge-14-restraint.md` and `challenge-14-measurement.md`, PLAN sections 0, 1.3 to 1.5, 3.20 and 4.5, `IDIOM-TOPBAR.md`. Searched, not read through: `USAGE.md`, `SURFACE.md`, `COMPOSITIONS.md`, `PLACED.md`, and the INBOUND rows from O-354 on (each row's opening, and the dock rows of December). Source at `2abc8c061`: `useDockBody.ts`, `dock.css`, `useDockRun.ts:85-140`, `GlassDock.vue`'s exposed members.

**Sites** (`git show` and `git grep`, no checkout, no fetch): atlas `u/o95-r12-atlas` `be90b8da` (12-22); the atlas dashboards, sci-report `u/school-grades-sci` `6944eca90` and `u/o95-r12-sci` (12-22); gaggle `site-r-w6` `fde26852` and `tranche-c`; Home Assistant `master`, `apx/home-w7` and `design/real-card` (12-23); the invitation `gallery-paper-1219`, `refine`, `notes-1223` `7b61aea` (12-23); value.js, keyframes, fourier `f62g`, daraksha, speedtest, slides, parkway at their newest; gregg's working tree. The wedding tracker's folder is closed to this seat, so its letter is unchecked.

*Source* quotes code, *Record* quotes a file, *Hypothesis* has no reading behind it.

## Blocking

None. No removal here breaks a site at the move without a letter, and 12.0.0 is not tagged on the ready commit. Objections 1 to 4 should be settled before the fifteenth pass, because they decide what H builds and what the letters say.

## Major

### C14-1. The atlas letter describes a site dock atlas replaced on 21 December. Its new dock, three glass docks in one plate on every page but the home, is in no cell and no letter.

**Ruling.** RU-433 cites atlas at `be90b8da` for the lift. The letter (`:328`) says "Your seven docks already ask for `shape="rounded"` (… `Dock.vue:624` and `:717`)" and "nothing you see changes". RU-460 names "rows in one plate" only as a later feature.

**Evidence.**
- *Source*, `be90b8da`: `f4912617` and `d0cf919b` (21 December) add `DockDesk.vue` and `components/DockPlate.vue`. `Dock.vue:298-318` mounts `DockDesk` or `DockPhoneBar` wherever the home isn't shown. `DockPlate.vue:107-150` is a `GlassDock` whose run holds up to three more, all `run="plain"`, static and never folding. `Dock.vue` has 2 glass docks, at `:320` and `:362` (their `shape` at `:326`, `:368`), and is 408 lines long. The old lines match `3ee117a7` (`:624`, `:717`), the ref MEASURE-14's census read.
- *Record*: glass itself gave atlas this form, on 11.3.1 (`design/atlas-r12/ANSWER-2-ROWS.md`), with host rules on `.dock-plate` and on the root's shadow. A search of MEASURE-11 to 14 and RULINGS-10 to 14 finds no cell for it.
- **A second shadow, by source.** At v11.3.1 the root casts the dock's shadow (`shell.css:240-242`), and `DockPlate.vue`'s own rule replaces it: `.dock-glass.glass-dock { box-shadow: rims, var(--dock-paper-shadow) }`. On wi8 `.dock-plate` casts the rims and `--shadow-dock-collapsed`. atlas's root rule still paints, and `--dock-paper-shadow` holds the same `--shadow-dock-collapsed` (`elevation.css:21`). So every atlas page but the home gets the shadow twice. The Home Assistant and invitation letters name this; atlas's doesn't.
- **Two clocks (*Hypothesis*).** atlas writes the second row's height every frame on its own `useSpring` (`DockPlate.vue`, `secondStyle`), and the phone bar tweens a seat's width (`DockPhoneBar.vue`, `turn`). wi8's carrier observes the root and the seats, and on a changed box sets each edge to painted minus layout and glides it (`useDockBody.ts:884-897`, `:1008-1016`). The glass would then trail atlas's content. The letter reports that effect for the rail: "the glass trails your width mid-fold".
- **Lines about a rail that is gone.** "Your section rail" (`:334`, `:337`): the only rail left is the home's (`usf-dock--home`), folding from 768 to 1023 px.
- **The edge.** "A segmented control set in a dock draws the same edge": atlas's recipe sets `.segmented-indicator { box-shadow: none }` in a later layer (`recipes/containers.css`, section 3). Its header records the owner's words of 17 December ("too many containers here") and rules that what sits in a dock "draws no edge". glass's edge would still draw on PlateDock's Table button (`:active="view === 'table'"`), and the letter doesn't set the two side by side.

**Remedy.**
- H adds one cell, atlas's `DockPlate` with its own CSS, at 1440 and 390: the second row in, out and reversed, a phone seat leaving, the shadow counted, the loop-error reader on. It is read with atlas's spring in and out. The carrier's own height glide may retire that spring, which would be the workaround this addition retires.
- The letter is rewritten from `be90b8da`: `DockPlate`, the shadow moved to `--shadow-dock-override` on the plate's dock, the home rail alone, `--dock-active-shadow: none` offered against the owner's rule, and every line re-read.
- The ready list names the cell.

### C14-2. The atlas letter says no atlas dock asks for the pill. atlas's dashboards ask for it 18 times, more than every other site together.

**Ruling.** The letter covers "your seven docks". VEHICLES 7: "a site that wants round ends sets one corner token". No letter goes to the dashboards and the atlas letter doesn't mention them.

**Evidence.**
- *Source*, sci-report `u/school-grades-sci`: 18 `GlassDock`s in 12 files, each with `shape="pill"`: `home/hero/HeroStage.vue:136`, `sci/update/parts/UpdateFrontMatter.vue:81`, `svf/report/ReportBody.vue:239`, and 15 under `svf/tool/` (`ToolBody.vue:371`, `ChangesSection.vue:265`, `:301`, `ChecksSection.vue:234`, `:269`, `ToolDocks.vue:253`, `:280`, `:337`, `OverridesView.vue:159`, `:172`, `TableDock.vue:58`, `ChangeTable.vue:309`, `YearChart.vue:274`, `ToolMap.vue:789`, `YearDock.vue:166`). The same 18 stand on `u/o95-r12-sci`.
- *Record*: PLAN's row for the pill (`:358`) says "sci 16 docks". Its count is two short, but it knew the site.
- None of the 18 folds (`:collapse="false"`), so the change is one attribute out of each. atlas's recipe layer already sets the root's corner, so what is seen may not change. That isn't read.

**Remedy.** The atlas letter gains a bullet for the dashboards: take `shape="pill"` out of 18 docks in 12 files, with the files named. VEHICLES 7 names them too (restraint's objection 7 asks for its site list back).

### C14-3. gaggle's report dock draws its shadow on the root of a capsule dock, the fault two other letters warn of. Its own letter says nothing needs doing.

**Ruling.** The gaggle letter: "Each of its two plates now draws its own shadow instead of one shadow around the whole dock" (`:534`), and "The report dock keeps its one shadow in its fixed seat" (`:539`).

**Evidence.**
- *Source*, `site-r-w6` `dashboard/src/report/styles/dock.css:101-113`: "The pair casts one shadow, on the root", then `.r-dock-seat .r-dock.glass-dock { box-shadow: var(--elev) }`, and in light a second rule for `.collapsed` with a ring and a deeper shadow. `DockMain.vue` fills `#capsule`.
- *Record*: this file's invitation letter on the same form: "yours on the root is a second shadow around the whole pair, and in my last test it brought the pale strip back". The Home Assistant letter says the same.
- *Source*: `scripts/test/report/rw13dock.test.ts` ("the pair casts one shadow, on the root") asserts the root rule, so the fix edits a test as well.

**Remedy.** The letter asks gaggle to move both values to `--shadow-dock-override` on the dock, folded and open, and names the test. The sentence at `:539` goes. The step-10 grep adds `box-shadow` on `.glass-dock` or on a site's own dock class, at every site.

### C14-4. RU-469's form cannot work as the letter gives it: gaggle's crossfade sits inside the element the site fades to nothing and makes inert while the search is up.

**Ruling.** RU-469 and the letter (`:540`): "mount `DockSearch.vue` as one more face of the `DockCrossfade` your dock already has (`DockMain.vue:146`) … Your search button in the capsule and your page's hold on the dock stay as they are."

**Evidence.**
- *Source*, `DockMain.vue:145-146`: `<div ref="runEl" class="r-dock-run" :inert="searching || undefined" :aria-hidden="searching || undefined"><DockCrossfade …>`. A face of that crossfade is inert and hidden from assistive technology whenever `searching` is true.
- *Source*, `PageDock.vue`, `openSearch`: it awaits `fadeRun(true)`, then sets `searching`. `fadeRun` takes `runEl` to opacity 0 and clears it only on the way back. So the bar would be invisible, and its `field.focus()` on mount would do nothing.
- The site mounts the bar through its own `Transition` and slot, so its enter and leave functions change too.
- Tests pin the slot: `rw10dock.test.ts:111`, `:120`, `:123` and `rw13dock.test.ts:94-95`.
- *Record*: the bar is the owner's ask of 4 December, as RU-469 says. A cell that lays a clean crossfade would hold and prove nothing about gaggle's.

**Remedy.** The cell copies gaggle's `DockMain` and `PageDock` structure: the wrapper, the fade, the lazy part, the hold, the capsule's button turned to a close. Its steps then say that `inert`, `aria-hidden` and the `fadeRun` calls leave the wrapper, that the crossfade carries the change, that the `Transition` goes, and which five test lines change. This is a rewrite of the site's search, not one line, so the letter says so and the slot's removal waits for the cell (restraint's objection 3 covers the order and the tokens).

## Minor

### C14-5. atlas's lift is kept on a signal whose meaning widens

- *Source*: at v11.3.1 only a fold or an open sets `data-morphing` (`useDockMorph.ts:94`). wi8 sets the same empty value for any change of box or seats (`useDockBody.ts:1014`). atlas's lift matches exactly that value, and its comment says why: "a resize morph is `"resize"`" (`ChartFrame.css:468-473`; also `PlateDock.vue:176`, `:641`, `StoryCard.vue:391`).
- *Record*: INBOUND's G-RC1-8 (`:450`) booked that `"resize"` form as the redesign's input. No ruling or letter tells atlas the value isn't coming.
- *Hypothesis*: a resting figure dock whose Table seat arrives with the data, or whose dials fold as the row narrows, now lifts out of its row for the glide, and `readRest` skips its reading until the landing. The seat's held width keeps the row still meanwhile, then takes the new width in one frame. A dial's pick doesn't reach this: the dial holds its widest choice.
- **Remedy.** H's atlas header cell adds a seat arriving in the folded dock. The letter says the attribute has one value for every travel.

### C14-6. RU-452's keyframes line would leave each assertion written twice

- *Source*, `dock-context-slot-resolution.test.ts:120-121`, `:125-126`: each `graspHeld` line is followed by the same line for `isHeld`. "Please read `isHeld` there" duplicates both.
- **Remedy.** "Delete lines 120 and 125, and the comment's clause at 115. `seen.held` on the line above still covers the grasp." The removal stands: no other site read here names `graspHeld`.

### C14-7. parkway has two pill docks and no letter

- *Source*, `npig/v3`: `KeyDock.vue:75` and `ParkDock.vue:128` pass `shape="pill"`, on glass 10.1.4. PLAN lists the site (`:136`, `:358`). RU-464's drafts and VEHICLES 7 don't.
- **Remedy.** One line in the record: parkway takes the shape line out when it next moves, or it stays on 10.1 by choice.

### C14-8. Draft facts that have moved or are missing at the sites' current refs

- **atlas.** `PlateDock.vue:465` is `:441`; `PlateControls.vue:158` is `:161`; `StickyScene.vue:200` is `:211`; `EntityDetail.vue:889` is `:988` and `:1675` is `:1895`; the rail's row tween is `Dock.css:184-212`, not `:207-247`. `MembraneTitleLozenge.vue` isn't in the tree, so it sets nothing.
- **The invitation.** The `shape` line is `SiteDock.vue:783`. The root shadow is `styles.css:2879` on `gallery-paper-1219` and `:2932` on `notes-1223`, not `:2868`. The reel now holds "the eight pages", so "with seven buttons" is out of date.
- **Home Assistant.** On `design/real-card` (12-23) the `shape` line is `:303`.
- **Home Assistant, a dead line.** `scale.css:155` sets `--dock-search-field-gap`, read only by the deleted `search.css` (v11.3.1 `:40`). It can join "Lines that can go".
- **gaggle, dead lines.** `report/styles/dock.css:60-87` times the two faces on `--dock-morph-t`. wi8 writes each face's opacity inline (`useDockBody.ts:1383`), which wins over those rules, so they do nothing; `rw13d.test.ts:33-34` pins them. The letter should say they can go and that the hand-over is glass's.
- **Remedy.** RU-464 says the drafts are re-read at the refs of the day they are sent, and MEASURE-15's census takes the refs above.

## Dropped on the second reading

- *RU-432 returns a push that some site shows.* gregg's hero dock has no reserved seat (`--dock-seat` is `Figure.vue`'s alone). It stands beside its caption only from 60rem, and its script gives the open run's room there as enough not to fold (364 px of caption at 960, over its floor). Under 60rem the caption has its own row. daraksha's phrase dock stands alone in `.tray-dock`. The 18 dashboard docks don't fold. "None of your sites shows that" holds by source.
- *RU-433 leaves gregg without its deletion.* gregg's own note (`dockFold.ts:32-37`) schedules it, and the letter asks for it.
- *RU-460's inert seat has no site.* atlas's phone bar sets `el.inert = true` on a seat as it leaves the run (`DockPhoneBar.vue`, `seatOut`).
- *`--dock-morph-t` leaves daraksha's neck still.* wi8 writes it through a fold and an open, and `follow()` falls back to 0 or 1 otherwise.
- *RU-456 without a tag strands a site.* It merges published cures or their patches; the sites get 11.4.1 on its own.

## Removals and changed defaults, by site

| ruling | what changes | sites it reaches | at the move |
|---|---|---|---|
| RU-432 | B out (never published) | none against 11.3.1 | nothing |
| RU-452 | `graspHeld` not exposed | keyframes, one test | two lines deleted (C14-6) |
| RU-459, RU-469 | the `#search` slot, `useDockSearch`, two tokens | gaggle; the tracker by the record; no site read here sets the tokens | gaggle rewrites its search (C14-4) |
| RU-451 | no page shown where none fits | none | nothing |
| RU-437 | the segment indicator's box, or the dark edge's step | every SegmentedTabs user, or every dark dock with a current seat | restraint's objection 1 |
| VEHICLES 7 | `shape="pill"` | dashboards 18, gregg 3, gaggle 3, parkway 2, fourier, Home Assistant, the invitation, speedtest 1 each | one attribute a dock; dashboards and parkway untold (C14-2, C14-7) |
| the shadow on the plate (earlier ruling, letters here) | a root `box-shadow` becomes a second shadow | atlas's `DockPlate`, gaggle's report dock, the invitation | atlas and gaggle untold (C14-1, C14-3) |
| `data-morphing` on content changes (earlier, letters here) | the signal widens | atlas's lift | C14-5 |

## Additions, and the workaround each retires

| ruling | workaround | told? |
|---|---|---|
| RU-433, the README's sentence | none retired; it describes atlas's lift | yes |
| RU-435's README cell | value.js's in-row docks may use it | yes |
| RU-460, the inert seat | atlas's `useRowStops` stays, since the Tab stop on focus is deferred | the letter doesn't say the deferral; one line would |
| the carrier's height and seat glide | atlas's `useRailResize` (told); `DockPlate`'s spring | no (C14-1) |

## INBOUND

- Atlas's eight dock rows of 21 December are all placed by RU-460: two taken, one already so, five deferred by name.
- O-364 (1), O-366, O-411, O-415 and O-427 (2) keep the answers earlier passes gave; nothing in RULINGS-14 reverses them.
- G-RC1-8 is answered in substance, but atlas isn't told that its `"resize"` value was not built (C14-5).
- I found no other dock ask dropped silently. My pass over O-354 to O-435 read each row's opening and not its whole text, so this is a weaker claim than challenge-13's trace of the same range.
