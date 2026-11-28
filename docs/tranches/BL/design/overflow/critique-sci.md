# Critique of v7: round 3's answers and atlas's GL-16

Written 2026-11-27 by claude-opus-5-5, an adversarial reading of `cure.patch` (v7), `STUDY.md`, `SWEEP.md` §8, `SITES.md` and `check-overflow.mjs` against release/11.1.1.

## Verdict: holds after fixes

The three blocking items of the third critique and atlas's GL-16 are cured at the root. Each witness I read bites on the base and holds on v7 in Chromium by touch, and Playwright's WebKit computes the same styles and sizes. One item blocks: three sentences the patch writes into source say things my readings contradict. Two findings are major: the strip's inline cap takes a vertical strip's pill out from under its labels, and a strip that scrolls hides its selected tab at rest.

## How I read

- **Tree.** `trees/critic-sci-c`: a `git archive` of release/11.1.1 at 871be44bc, without `docs/` and `tests-visual/`, its own git root, `node_modules` a link to the main checkout. Its `src`, `tests` and `demo` match 4f1fa667e. `git apply --check cure.patch` is clean. I built `dist-base`, applied the patch and built `dist-cure`, both with one witness page of my own (`/sci.html`). The tree is deleted. The readings are in `record/inspect/critic-sci3.{chromium,webkit}.json` and `critic-sci3-b.{chromium,webkit}.json`; the page, the probes and the check's two readings (`check-base.chromium.json`, `check-v7.chromium.json`) are in `record/inspect/critic-sci3/`.
- **Engines.** Chromium is Playwright 1.61.1's headless shell 149.0.7827.55, at 390×844 with touch, `isMobile` and scale 2, and at 1440×900. WebKit is Playwright's WebKit 26.5, not Safari, read under the WebKit lock for computed styles and sizes only, since it takes no touch input. Safari and an iPhone were not run.
- **Gestures.** CDP touch events in Chromium's 390 cell, 12 moves 16 ms apart, the Sheet's drag 30 moves. A strip gesture starts on a tab that is not selected, as SWEEP §8 does. One browser per run, a context per cell and build, closed in `finally`; the previews were children of each guarded call.
- **The cells.**
  - In-flow GlassDocks: three seats that fit; three seats in a host 2, 4, 8 and 12 px narrower than the dock asks; eight seats.
  - Three 200 px `overflow-y: auto` columns, each with one ConfiguratorLayer: an open layer holding a full-width selected Chip, an open layer holding a 491 px `nowrap` line of CSS, and a closed layer holding a 300 px box.
  - Strips: three tabs in a 358 px `touch-action: none` box; eight tabs in a 267 px `none` box; eight tabs in a plain 267 px box; a vertical strip of eight in a 100 px box; eight tabs in 267 px with the last one selected at load.
  - A bottom detented Sheet (rungs 0.4, 0.7 and 1) whose DialogHeader holds a three-tab and an eight-tab strip.
- **Also run.**
  - `check-overflow.mjs` on 12 demo routes, base then v7, Chromium, 390 touch and 1440 light: the configurator, sheet, tabs, springs, labeled-field, toggle, timeline, nav, rail and chrome dock, aurora and blob pages.
  - vitest with two workers on 21 files: every gate and component test that names a file the patch touches, `overfit-structure`, `comment-ratio`, `type-hygiene` and `tabs-seam` among them. 236 passed and 2 expected fails.
  - `vue-tsc --noEmit -p tsconfig.src.json` on the patched tree: clean.

## Blocking

### S1. Three source comments state what the readings contradict

1. **`run.css`, the GL-16 rule.** The comment says "on a run whose seats all show (`data-run-fits`) there is nothing to pan". A run flagged as fitting keeps a range of its overrun.
   - Chromium, a host 2, 4 and 8 px narrower than the dock asks: v7 reads 196/194, 196/192 and 196/188 at 390 touch, and 213/211, 213/209 and 213/205 at 1440, each with `data-run-fits` set.
   - WebKit, the 8 px squeeze: 196/188 and 213/205, flag set.
   - The same file says so at `:386-395`: a run whose seats show "scrolls at most twice the ring's reach".
   - STUDY's GL-16 row repeats the claim: "A run that hides nothing has no range, so nothing is lost".
   - The behaviour holds (below). The sentence should say that a flagged run can keep up to the two reserves' range, which a horizontal swipe still pans.
2. **`useStripOverflow.ts`.** The comment says "A tab is never narrower than its label (`nowrap`, and no clip on the tab), so the tabs' span is the content's". That is false on the vertical arm, where a stretched tab takes the capped strip's width (M1).
3. **`segmented.css`, the `[data-overflow]` comment.** It says "a selected tab scrolls itself into view (`useSelectionGroup`)". `useSelectionGroup.ts:200` scrolls a tab into view when it is pressed or keyed. At load and after a resize the selected tab stays out of view (M2).

The fix is wording, unless M1 or M2 is taken, which would change what the second and third sentences describe.

## Major

### M1. The strip's inline cap takes a vertical strip's pill out from under its labels

`segmented.css` gives every `.segmented-tabs` `max-inline-size: 100%` and `min-inline-size: 0`, the vertical arm included. A vertical strip is a flex column whose tabs stretch to its width. So in a box narrower than its widest label, the capped strip narrows its tabs below their labels, and the labels run out of the pill.

Chromium, a 100 px box, the eight measure labels, vertical:

| | 390 touch | 1440 |
|---|---|---|
| base | strip 107.9 px, every label inside it | strip 142.3 px (42 px past the box), every label inside it; text 26.3 px past the box |
| v7 | strip 100 px, tabs 94 px, "Transportation" 81.9 px of text: fits | strip 100 px, tabs 92 px, "Transportation" 110.3 px of text, **26.3 px past its tab and the pill**; no `data-overflow`, no scroller |

The text runs past the box by the same 26.3 px on both builds. v7 bounds the pill and leaves the label outside it. This is a new failure shape, not a new overflow.

No site sets a vertical strip this narrow. atlas's `PlateDial` turns to the vertical strip only when the horizontal row passes its seat's cap of `min(28rem, 100vw - 2rem)`. value.js, keyframes, fourier and daraksha set no vertical SegmentedTabs.

Two forms would read clean:
- keep the cap and the zero minimum on the horizontal strip only (`:not(.segmented-tabs--vertical)`), where F1 lives;
- or let a vertical tab wrap its label between words.

Either way, comment 2 in S1 needs to change. WebKit reads the same: at 1440 the base strip is 142.4 px with every label inside it, and v7's is 100 px with 92 px tabs and "Transportation" (110.4 px) 26.4 px past its tab; at 390 the label fits on both builds.

### M2. A strip that scrolls hides its selected tab at rest

Eight tabs in a 267 px box, the last selected at load (Chromium; WebKit reads the same offsets, 582 and 763 px, and the same 0 % on v7 at load and after the resize):

| | 390 touch | 1440 |
|---|---|---|
| base | strip 654 px, the tab 582 px in: past the box and off the 390 viewport | strip 858 px, the tab 763 px in: past the box, on screen |
| v7 at load | flag set, `scrollLeft` 0, **the selected tab 0 % inside the strip**, the indicator with it | the same |
| v7, box widened to 1200 px and back to 267 | flag cleared, then set; `scrollLeft` 0; the tab 0 % inside | the same |

For atlas this is no regression. In its drawer the base's tab ran past the sheet, where paint containment cut it, and on v7 a sideways pan reaches it. But the strip is the cure's new scroller, and the dock run it is modelled on brings its open seat into view at rest (`useDockRun`'s reach). The letters say "A selected tab glides into view".

atlas's VizOptionsBand and YearScrubber strips hold labels from data, and the choice is kept in the URL. On a phone such a strip can open with its choice out of view. The cure would reveal the active tab when the flag rises and at mount: without motion at mount, gliding after.

## Notes

- **N1. R4-3 exposes consumer rows, as intended.**
  - The nowrap line in an open layer: the base reads 200/200 and cuts it. v7 reads 491/200, and a 150 px sideways swipe pans the column 217 px (Chromium 390). At 1440 it reads 564/200. WebKit reads the same sizes and computes `visible`/`clip`.
  - The selected Chip reads 200/200 on both builds: the body's inline padding holds its scale.
  - The closed layer adds nothing to the column on v7 (200/200).
  - Glass's own Configurator pages read the same on both builds in the check: /containers/configurator, /motion/springs, /substrates/aurora and /substrates/blob.
  - Consumer layers were not read on 11.1.2: seven in keyframes, among them KeyframeTimeline, whose toolbar row holds `shrink-0 whitespace-nowrap` labels, and six in fourier. The value.js letter names the change and asks for the check. atlas has no ConfiguratorLayer.
- **N2. R4-2's residual stands.** The brief's form leaves the eight-tab strip beside a one-word heading at 446/358, where the base read 743/358. I found no site composition that meets it:
  - atlas's FilterRow is a flex column;
  - its VizOptionsBand strip sits in a LabeledField grid;
  - EasingPicker's switch is already `shrink-0` in a wrapping row.
- **N3. An overflowing strip in a `none` box still lifts it.** In Chromium a 240 px swipe up from a tab scrolls the page 378 px on v7, against 0 on the base. STUDY says so. No site sets `touch-action` in a file that holds a SegmentedTabs; I searched value.js, keyframes, fourier, daraksha and atlas.
- **N4. The check reports glass parts on glass's own pages, at v7 as at the base.** On the 12 demo routes it gives 20 readings, the same on both builds box for box, and each names a glass part:
  - the Timeline's marks list, `ul.tl__marks`: 278/256 at 390 and 924/912 at 1440. The F4a reserve moved the plate, not the list; SWEEP §1.4 says the list still spills.
  - the layers box of the demo's sidebar dock (+4) on every 1440 route, and the layers box of /dock/chrome's dock at both widths. In each, the summary layer reads 12 px past and the run's handed-back reserve 4 to 4.5 px past.
  - two dock triggers on /dock/chrome at 390;
  - the Blob canvas bleed, which STUDY lists as meant.

  The letters ask the sites to send any reading that names `dock-` or a glass class. They will get these from glass's Timelines and docks. Either the check passes a spill held inside an ancestor's padding, and a summary layer at rest, or the letters say these readings are known.
- **N5. The atlas letter.** "A dock whose seats all show has no sideways scroll." In Chromium a dock 2 to 8 px narrower than it asks keeps that range while every seat shows. The value.js letter says so; the atlas letter's first sentence does not.
- **N6. The letters carry internal paths** (`docs/tranches/BL/…/check-overflow.mjs`). The sites need the path, so this is a nit.

## What holds

- **R4-1, the strip's touch-action** (Chromium 390 touch, from a tab that is not selected).
  - Three tabs in a `none` box, 240 px up: base 0 with 12 moves and no cancel; v7 0 with 12 moves.
  - The detented Sheet, a slow 70 px drag down from the three-tab header strip: the sheet follows 70 px in 30 moves on both builds.
  - The eight-tab header strip, which scrolls on v7 (`data-overflow`, `overflow-x: auto`, 654/364): the sheet follows 70 px in 30 moves with no cancel on both builds.
  - Computed `touch-action`, the same in WebKit: `pan-x` on both header strips and their tabs, `none` on the header. In both engines the flag is set at 390 and absent at 1440, where the sheet holds the tabs.
- **GL-16, a vertical swipe on an in-flow dock** (Chromium 390 touch, from the second seat, 240 px up).
  - Three seats that fit: base 0, with 12 moves and no cancel, for 0, 16 and 48 px of drift. v7 scrolls the page 373, 365 and 366 px, a cancel after 1 move each time, and the run moves 0 px sideways.
  - Squeezed by 2, 4 and 8 px, where the flag stays set and the run keeps a range: base 0 in all nine gestures; v7 scrolls the page 346 to 390 px, and the run moves 0 px sideways with 16 and 48 px of drift. My concern was that `pan-x pan-y` on a run with a range would let a drifting vertical swipe pan it. It did not.
  - Squeezed by 12 px, a long run with no flag: `pan-x` stays and the page 0 on both builds.
  - WebKit computes `pan-x pan-y` on every flagged run and `pan-x` on the long one.
  - F8 stands: three seats read 196/192 → 196/196 (390) and 213/209 → 213/213 (1440) in both engines.
  - WebKit's squeeze band is choice 7 as STUDY states it: 2 and 4 px read 194/194 and 192/192 on v7, against 196/190 and 196/188 on the base.
- **R4-3.** The wrapper computes `visible`/`clip` in both engines (base `hidden`/`hidden`). A closed layer hides its body and adds no width.
- **R4-4.** Not read again; the record's both-engine readings stand. The rule's selectors exist at 11.1.1: `.disclosure-group-trigger` (`AccordionTrigger.vue:48`), `.glass-menu-row` (the menu and Command rows), `[data-slot="select-trigger"]`.
- **The third critique's notes.**
  - Choice 7 in WebKit is called worse than 11.1.1 in STUDY and in both letters.
  - The WebKit ring sentence matches SWEEP §7.1 and §8.6.
  - "The owner" is gone from the letters.
  - `put()` restores with `behavior: "instant"` (`check-overflow.mjs:227`, `:229`).
- **The owner's laws.**
  - Nothing in v7 changes instantly: the strip glides, and its flag flips only when the scroll range is already 0.
  - No clip is added, and one is removed.
  - Each item is cured where it starts.
  - The new scroller is the strip whose tabs run past it.
- **Consumers.**
  - atlas (`.u-build/lv-atlas`) puts no strip in a detented header. FilterPanel's header holds the title and Clear. EntityDetail's holds a mark and text. GlossaryDialog's holds an Input, which the header rule leaves at `none` (`pan-x` meets the header's `none`).
  - atlas's strips sit in the drawer body (VizOptionsBand in a LabeledField; YearScrubber in FilterRow, a flex column) and in PlateDial's popover, which sets its own `max-inline-size: 100%`.
  - No dock in value.js, keyframes, fourier, daraksha or atlas sits inside a `touch-action: none` box. keyframes' cube and orbit stages are `none` and hold no dock.
- **Writing law.**
  - The register lint finds nothing in STUDY.md, SWEEP.md, SITES.md or this file.
  - The patch's added comments carry no ids.
  - Both letters are signed "Thanks,\nMike".

## Not read

- Safari and an iPhone. WebKit by touch.
- R4-2, R4-4 and the side sheet. The record's readings stand: both engines for R4-2 and R4-4, Chromium for the side sheet.
- Consumer pages on 11.1.2.
- The build targets' scrollbars (`::-webkit-scrollbar`).

---

# Critique of v8: the fourth critique's answers

Written 2026-11-27 by claude-opus-5-5, an adversarial reading of `cure.patch` (v8), STUDY.md ("v8: the fourth critique"), SWEEP.md §9, SITES.md and `check-overflow.mjs` against release/11.1.1.

## Verdict: holds after fixes

v8 answers the fourth critique as STUDY says:
- The vertical strip is as on 11.1.1.
- A strip that scrolls opens at its selected tab.
- The three source comments now match the readings.

One item blocks, and it is older than v8. R4-3's wrapper (`min-h-0 overflow-y-clip`) gives up two things the old `overflow-hidden` gave: the inline clip, as meant, and the zero minimum width of a grid item that is a scroll container, which no reading looked for. Every ConfiguratorLayer now floors at its body's min-content. Rows that fit the layer at 11.1.1 by shrinking now hold it open, and the column around it pans sideways:
- glass's own ConfiguratorRow, with its truncated label, sub-label and token name;
- a truncated label;
- a value that `break-word` breaks;
- a SegmentedTabs strip.

One class fixes it, and I read the fix in both engines.

## How I read

- **Tree.** `trees/critic-sci-d`: a `git archive` of release/11.1.1 at 871be44bc without `docs/` and `tests-visual/`, its own git root, `node_modules` a link to the main checkout. `git apply --check cure.patch` is clean. Three builds, each with my witness page `/sci4.html`:
  - `dist-base`;
  - `dist-v8`, after `git apply cure.patch`;
  - `dist-alt`, which is v8 with `min-w-0` added to the layer's wrapper (`min-h-0 min-w-0 overflow-y-clip`) and nothing else.

  The base build waited in the heavy queue. v8 and alt were built in one `guarded --light` call, since each build took 6 s and 0.8 GB. The tree is deleted.
- **Engines.** Chromium is Playwright's headless shell 149.0.7827.55, at 390×844 with touch, `isMobile` and scale 2, and at 1440×900. WebKit is Playwright's WebKit 26.5, read under `guarded --exclusive webkit` for sizes, computed styles, offsets and frames; it takes no touch input. Safari and an iPhone were not run. One browser per run, a context per cell and build, closed in `finally`; the previews were children of each guarded call.
- **Gestures.** In Chromium's 390 cell, a 150 px sideways CDP touch swipe on each layer's column, 12 moves 16 ms apart.
- **The cells.**
  - Five 200 px `overflow-y: auto` columns, each holding one open ConfiguratorLayer: a ConfiguratorRow (label "Specular intensity", sub "the catch-light", name `--glass-specular-intensity-hover`); a flex row with a `min-width: 0` truncated label and a button; a `dt`/`dd` pair whose `dd` holds a 46-character CSS value under `overflow-wrap: break-word`, as keyframes sets its stop summary; the eight-tab strip; and the 300 px box of the earlier rounds.
  - The eight-tab strip, last tab chosen: inline in a 267 px block box, widened to 1200 px and back; right to left; in a box whose width animates from 267 to 200 px over 400 ms.
  - The eight-tab strip, first tab chosen: panned to 300 px by script, then the sixth tab's label changed.
  - The vertical strip in a 100 px box.
  - The three-seat dock.
- **Record.** `record/inspect/critic-sci4/`: `Sci4.vue`, `probe-sci4.mjs`, `build.sh`, `run.sh`, `sci4.{chromium,webkit}.json` and the run logs.

## Blocking

### B1. ConfiguratorLayer floors at its body's min-content (R4-3)

**Source.**
- The region is a grid with one implicit `auto` column (`ConfiguratorLayer.vue:189-198` at 11.1.1), and the wrapper is its only grid item.
- At 11.1.1 the wrapper's `overflow: hidden` made it a scroll container, and a scroll container's automatic minimum size is 0. So the column took the layer's width, and the body laid out at that width.
- `overflow-y: clip` beside a visible inline axis is not a scroll container. The wrapper's automatic minimum is then its content's min-content, and the `auto` column floors there.
- Min-content does not shrink a truncated label, a word `break-word` breaks, or a strip whose `max-inline-size: 100%` is a cyclic percentage in its contribution. It counts each of them at full width. This is the grid blowout that `min-width: 0` exists for.
- SWEEP §8.3 read only a fixed 300 px box, which has no smaller min-content, so the readings could not show it.

**Measurement.** Each 200 px column holds one open layer. The column is read as `scrollWidth`/`clientWidth`, and the pan is from a 150 px sideways swipe (Chromium 390 touch). Chromium and WebKit agree to 1 px in every cell.

| the layer holds | base | v8 | v8 + `min-w-0` |
|---|---|---|---|
| a ConfiguratorRow | 200/200; label, sub and name truncated (39, 31 and 72 px of 118, 91 and 217 px); pans 0 | **483/200** (501 at 1440); nothing truncated, the row 442 px wide; **pans 208 px** | as the base |
| a truncated label beside a button | 200/200; 121 of 386 px shown | **464/200** (532); the label whole; **pans 208** | as the base |
| `dt` + a `break-word` `dd` | 200/200; the `dd` 62 px wide on 6 lines | **426/200** (488); 289 px on 2 lines; **pans 215** | as the base |
| the eight-tab strip | 200/200; the strip 654 px, cut at the layer's edge (F1, hidden by the clip) | **695/200** (899); the strip 654 px, not flagged, no scroller; **pans 208** | 200/200; the strip 158 px, flagged, scrolling its 654 px of tabs |
| the 300 px box | 200/200; 121 px cut | 341/200; pans 141, to the box's end | 321/200; pans 121, to the box's end |

**Why it blocks.**
- Each of the first four rows fit at 11.1.1 and makes a 200 px column pan about 210 px sideways on v8. That is the fault the owner asked to cure, now in content that had none.
- The ConfiguratorRow cell is glass's own composition: the row is built to truncate inside a layer.
- Inside every layer, F1's cure does not hold: the strip is not bounded and does not scroll. The layer runs as wide as the tabs, and the column pans instead.

**Consumers, from source.** atlas has no ConfiguratorLayer. keyframes sets one in 7 source files and fourier in 5. keyframes has rows of these kinds inside a layer:
- KeyframeTimeline's stop summary (`timeline-stop-summary`: `dd.min-w-0` under `break-words`, holding CSS values) sits in its Timeline layer.
- ChannelOptions' layer entry is a Button with a truncated value.
- EasingSidebar's Easing layer holds EasingPicker.
- The value.js letter names a 120 px column in keyframes' Controls sheet.

I did not read fourier's layers for such rows.

Whether a given row is wider than its layer depends on the page. I did not load the sites. glass's own demo routes read the same on the base and v8 in the record's check (STUDY, "The check and the tests on v8"), because the demo's rows fit at the widths the check reads.

**The fix.** `min-w-0` on the wrapper: `<div class="min-h-0 min-w-0 overflow-y-clip">`.
- The column takes the layer's width again, as at 11.1.1, and the body lays out at it.
- Truncation, `break-word` and the strip's bound all hold.
- The strip pans its own tabs.
- A row with a fixed width wider than the layer still shows past the layer's edge, and the column pans to its end. That is the behaviour R4-3 is for, and I read it on alt in both engines.
- The closed layer is unchanged, since the block axis still clips.
- The source comment should say why the wrapper keeps a zero minimum width. The STUDY row and SWEEP §8.3 should carry a row that shrinks as well as the fixed box.
- The value.js letter's Configurator paragraph is true once the fix is in, and understates v8 without it.

## Notes

- **N1. The atlas letter's panned strip.** "A strip you've panned by hand stays where you left it until one of those happens" (a change of choice, or of the strip's width). A change to another tab's size brings it back too.
  - Read in both engines at both widths: the first tab chosen, the strip panned to 300 px, then the sixth tab's label changed. The strip glides back to 0, and the chosen tab is whole again.
  - The source comment says this ("or it or one of its tabs resizes"); the letter does not.
  - Either the letter says it, or the reveal runs only on the strip's own resize and on a change of choice. A font landing after mount also resizes every tab.
- **N2. "The items beside it give way."** Both letters say that a strip with no room in a row takes the row's width "and the items beside it give way". R4-2's own reading says an item that cannot shrink does not: a one-word heading and the gap run 88 px past the row (446/358). The letters should say that such an item runs past the row.
- **N3. Two owners scroll a strip on a press.**
  - `useSelectionGroup`'s `scrollIntoView` (`useSelectionGroup.ts:200`), which also scrolls every outer scroller. atlas's GL-18 is about this call, and 11.1.2 takes GL-18 as its own row.
  - v8's watch on the choice.
  
  Both glide to the same place today, and the readings show one curve. GL-18's cure should leave one of them. `segmented.css` names "a press's `scrollIntoView`", so that comment changes with GL-18.
- **N4. The header rule's `pan-x` on every box.** A box in a detented Sheet's header that scrolls vertically (a textarea, a list) loses its vertical touch scroll. No site sets one; the comment says "every box", so this is a note.
- **N5. Nit.** In `segmented.css`'s `[data-overflow]` comment, the line "from a tab. A scroller clips at its padding box. The pill's trim holds a focused tab's ring," runs past the file's wrap width.

## What holds

Read in both engines at both widths unless named.

- **R5-M1.** The vertical strip in a 100 px box reads as on the base: 107.9 and 142.3 px in Chromium, 108 and 142.4 in WebKit. Its `max-width` is `none`, "Transportation" ends 10 and 12 px inside its tab, and no flag is set.
- **R5-M2.**
  - The last tab chosen in a strip set inline in a 267 px block box: `scrollLeft` 387 and 591 (WebKit 388 and 591), the whole tab in view. Widened to 1200 px, the flag clears; back at 267 px, the same.
  - **Right to left** (not read before): `scrollLeft` −387 and −590 (WebKit −388 and −591), the whole tab in view. The reveal's arithmetic holds with a negative scroll origin.
  - **A box whose width animates** from 267 to 200 px over 400 ms (STUDY: "not read"): the chosen tab stays at least 99 % inside the strip in every frame. `scrollLeft` moves at most 2 px a frame in Chromium (3 to 4 in WebKit) and reaches 454 and 658. It glides with the box and never jumps.
  - The flag flipping changes no height: the inline strip's box is 50 px at 390 and 42.6 px at 1440 with and without the flag, so a strip in a line box does not move what follows it.
- **R5-S1.** The three comments now say what the readings show. `run.css`'s GL-16 comment matches the dock: 196/196 and 213/213 flagged, `pan-x pan-y`. The base reads 196/192 and 213/209 with `pan-x`. GL-16's touch cells were not driven again; two critics drove them on v7, and v8 does not change the rule.
- **The patch** applies to the 871be44bc archive, and its added lines carry no ids. `check-overflow.mjs` restores with `behavior: "instant"`.
- **Writing law.** The register lint finds nothing in STUDY.md, SWEEP.md, SITES.md or this file. Both letters are signed "Thanks,\nMike".

## Not read

- Safari and an iPhone, and WebKit by touch.
- Consumer pages on 11.1.2; the consumer rows in B1 are from source.
- The record's vitest and `vue-tsc` runs were read from their logs, not rerun.
- R4-1, R4-2, R4-4 and the side sheet; the record's readings and the fourth critique's stand.

---

# Critique of v9: the fifth critique's answer

Written 2026-11-28 by claude-opus-5-5, an adversarial reading of `cure.patch` (v9), STUDY.md ("v9: the fifth critique"), SWEEP.md §8.3 and §10, and SITES.md against release/11.1.1.

## Verdict: holds after fixes

v9 cures the fifth critique's B1 at its root. `min-w-0` gives the wrapper back the minimum width of 0 that its old clip gave it. In every container I tried, in Chromium and in Playwright's WebKit, the layer lays out exactly as on 11.1.1:
- the fifth critic's five columns;
- a column that narrows from 360 to 200 px while the layer is open;
- a layer inside a layer;
- three layers sized by their content: a flex item, a grid `auto` column, a fit-content box;
- a layer bounded in height, as keyframes bounds its panes.

Only a row that cannot shrink shows past the layer, which is what R4-3 is for. The witness the brief asked for now exists in both engines. B1's cells are RED on v8 and GREEN on v9, and every cell of the fifth critic's page outside a layer reads the same on v8 and v9.

One item blocks, and it is wording. The value.js letter's Configurator paragraph, which the brief asked the seat to make true, still says a tab strip in a layer "looks as it did". At 11.1.1 the layer cut the strip off at its edge. On v9 the strip is the layer's width and pans its own tabs.

## How I read

- **Tree.** `trees/critic-sci-e` is a `git archive` of release/11.1.1 at f4a6ccaca, today's tip (the CHANGELOG cut). Its `src`, `tests` and `demo` match 4f1fa667e, 871be44bc and 118e24778. It leaves out `docs/` and `tests-visual/`, is its own git root, and links `node_modules` to the main checkout.
  - `git apply --check cure.patch` is clean, and the tree's `git diff` of `src` and `tests` matches `cure.patch` line for line.
  - One script (`build-all.sh`) built three dists: `dist-base`, `dist-v8` (from `cure-v8.patch`) and `dist-v9` (from `cure.patch`).
  - Each dist carries three pages: the fifth critic's `/sci4.html` and the build seat's `/sci9.html`, both unchanged, and mine, `/crit5.html`.
  - The wrapper's class as it stands in each bundle: `min-h-0 overflow-hidden`, `min-h-0 overflow-y-clip`, `min-h-0 min-w-0 overflow-y-clip`.
  - I added the dists to the tree's `.gitignore`, so Tailwind did not scan one build's output into the next.
  - The tree is deleted.
- **The disk guard.** `DISK-LOW` was set when I began (31 GB free; it cleared at 11:47).
  - Under it the guard refused one call of mine. That call was a JSON comparison whose argument named a `probe.chromium.json` file, so the guard counted it as a browser run. I ran the comparison with plain node.
  - The builds ran as one guarded light call, as this item's earlier seats ran theirs (about 6 s each). A heavy call before it waited behind 16 tickets and was stopped before it started.
  - Every browser run below began after the flag had cleared.
- **Engines.**
  - Chromium: Playwright's headless shell, at 390×844 with touch, `isMobile` and scale 2, and at 1440×900.
  - WebKit: Playwright's WebKit, at the same sizes, under `guarded --exclusive webkit`. It was read for sizes, computed styles, frames and wheel pans, and takes no touch input.
  - Safari and an iPhone were not run.
  - Each run used one browser, with a context per cell and build, both closed in `finally`. The previews were children of each guarded call.
- **Probes.** The fifth critic's `probe-sci4.mjs` and the build seat's `probe-v9.mjs`, both unchanged, and mine, `probe-crit5.mjs`. Each ran on all three builds in both engines.
- **My cells** (`Crit5.vue`; each layer holds a ConfiguratorRow, a truncated label beside a button, a `dt` with a `break-word` `dd`, and in the first three cells the eight-tab strip):
  - one 200 px column holding all four rows in one layer;
  - a column that narrows from 360 to 200 px over 400 ms while open, read in every frame;
  - a layer inside a layer, in a 200 px column;
  - a layer in a flex item (`flex: 1 1 0%`, automatic minimum) beside a 160 px box in a 360 px row;
  - a layer in a grid's `auto` column beside a `1fr` column, 360 px;
  - a layer in a `fit-content` box capped at 220 px;
  - a layer bounded in height as keyframes' `.pane-bounded` layers are: the layer a flex column with `min-block-size: 0` on it and its region, the body `flex flex-col max-h-full min-h-0`, and an inner `overflow-y: auto` port holding eight rows, in a 220 × 260 px column;
  - a closed layer holding the 300 px box, and the open one for reference.
- **Also run.**
  - vitest, one guarded light run per file: `ConfiguratorLayer.model.test.ts` (10 passed) and `configurator-recursion.spec.ts` (1 passed).
  - `vue-tsc --noEmit -p tsconfig.src.json` on the tree at v9: clean.
- **Record.** `record/inspect/critic-sci5/`: the page, the probe, `build-all.sh`, `run.sh`, `probe-{crit5,sci4,v9}.{chromium,webkit}.json` and their logs.

## Blocking

### B1. The value.js letter's Configurator paragraph is still not true of a tab strip

SITES.md, the value.js letter: "A Configurator layer clips only its height while it opens and closes. It lays out its rows as 11.1.1 does, at the layer's width, so a row that shrinks to fit (a truncated label, a value that wraps, a tab strip, which then pans its own tabs) looks as it did."

- **A tab strip in a layer did not shrink to fit at 11.1.1.**
  - In the 200 px column the base strip is 654 px (858 at 1440). It runs past the layer, and the layer's clip cuts it.
  - With its last tab chosen at load, that tab sits past the cut, out of sight. This holds in both engines (`cfg-tabs`; `strip in a layer, last chosen`).
- **On v9 the strip is 158 px, flagged, and pans its own tabs.** With its last tab chosen it opens at its end (496 / 700 in Chromium, 497 / 700 in WebKit), with the tab whole. That is F1's cure reaching the inside of a layer, and it looks different on purpose: the pill ends inside the layer, and the chosen tab shows. The truncated label and the wrapped value do look as they did.
- **"Clips only its height while it opens and closes."** The wrapper clips its height at all times.
  - On a layer whose height is its content's, the clip shows only during the motion.
  - A layer bounded in height clips at rest: keyframes' `.pane-bounded` layers in MatrixEditor and SpringPhysicsFacet.
  - There the body is a FadingScroll, so nothing is lost, and the block axis is as on 11.1.1. In my bounded cell the port reads 187/539 (187/564 at 1440) and the wrapper 203.2 px on base and v9, in both engines.
- **The fix** is two clauses. One form, in the letter's voice: "A Configurator layer clips only its height, which is how it hides a closed layer's rows. It lays out its rows at the layer's width, as 11.1.1 does, so a truncated label or a value that wraps looks as it did. A tab strip in a layer is now as wide as the layer and pans its own tabs, where 11.1.1 let it run past the layer and cut it off at the edge."

STUDY's R6-B1 row says the same in its fault column: "a row that shrinks to the layer at 11.1.1 (… a SegmentedTabs strip)". The fifth critique's B1 said it too. The strip shrinks only under 11.1.2's cap, so that is a record nit beside the letter.

## Notes

- **N1. A stale comment on the layer's clip, older than v9.**
  - `ConfiguratorLayer.vue:105` at 11.1.1 says that the `overflow: hidden` clip "come[s] from the scoped `.configurator-layer` rule in configurator.css".
  - `configurator/styles.css:145-146` says "NO `overflow: hidden` on the card". The readings agree: the open 300 px box shows to 321 px.
  - The patch's new comment, eighty lines below, says that a row that cannot shrink shows past the layer's edge. The file now disagrees with itself.
  - The comment block that v9 rewrites (`:182`) and the file's header (`:22`) still name `transition-[grid-template-rows]`, a utility the template does not use; the transition is the scoped rule at the foot of the file.
  - Both are one-line fixes.
- **N2. In WebKit, a layer whose column narrows while it is open keeps its old height, and the body's lower rows sit under the block clip.** Base and v9 read the same, so this is not v9's doing.
  - My narrowing cell, at 200 px after the 400 ms transition: the region's wrapper stays at its 360 px height, 227.8 px at 390 and 239.1 at 1440.
  - The same rows laid out at 200 px from load need 299.8 and 434.3 px. Chromium reads 299.9 and 434.5 after the same narrowing.
  - So in WebKit about 72 px of rows (195 at 1440), the strip among them, are cut at the bottom where nothing can reach them. The column reads 285/285 and 296/296 with no range.
  - I read it once, about 300 ms after the transition ended, and did not read it further. A host that resizes an open layer (a side sheet that changes its rung, a pane that resizes) would meet it in Safari if Safari reads as Playwright's WebKit does. It wants its own row.
- **N3. v9's own check and the full vitest set are still unread.** The build seat could not run them under `DISK-LOW`; the flag has cleared, and I did not run them either. My cells read the layer exactly as on the base, which is the reason the record gives for skipping the check.
- **N4. One row of my probe is void.** `gestures.colStrip` began its touch 40 px past the visible part of the tab, outside the strip, so it met the layer's body. At 1440 the strip lay below the column's visible 360 px, so the wheel met nothing there. The build seat's `probe-v9.mjs`, run on my builds, reads the strip's own gesture (below). WebKit's 390 cell, by wheel, read the strip 150 px and the column 0.
- **N5. The base hash.** release/11.1.1 is now at f4a6ccaca. Its `src`, `tests` and `demo` are the same as 118e24778's, and the patch applies cleanly there. The STUDY header names neither commit.

## What holds

Read in both engines at both widths unless named.

- **R6-B1, the fifth critic's five columns** (`probe-sci4.mjs` on my builds):

  | the layer holds | base | v8 | v9 |
  |---|---|---|---|
  | a ConfiguratorRow | 200/200; label, sub-label and token name truncated (39, 30 and 72 px of 118, 91 and 217) | 483/200 (502 at 1440), nothing truncated; a sideways touch swipe pans the column 226 px | as the base, every field |
  | a truncated label beside a button | 200/200; 121 of 386 px shown | 464/200 (532); pans 213 | as the base |
  | `dt` + a `break-word` `dd` | 200/200; the `dd` 62.3 px on 6 lines | 426/200 (488); 289 px on 2 lines; pans 219 | as the base |
  | the eight-tab strip | 200/200; the strip 654 px (858), cut by the layer's clip | 695/200 (899); not flagged; pans 196 | 200/200; the strip 158 px, flagged, `overflow-x: auto` |
  | the 300 px box | 200/200; 121 px cut | 341/200; pans 141 | 321/200; pans 121, to the box's end |

  - WebKit reads the same sizes, to 1 px: v8 483, 464, 426, 696 and 341 px (501, 532, 488, 899 and 341 at 1440); v9 as the base, with the strip 158 px and flagged.
  - The wrapper computes `hidden`/`hidden` with `min-width: auto` on the base, `visible`/`clip` with `auto` on v8, and `visible`/`clip` with `0px` on v9.
  - The pans are Chromium's 390 touch cell. They differ from the record's (194 to 204 px) only by momentum.
- **My cells.** v9 reads as the base in every field (layer, body, wrapper and part widths, the `dd`'s box, the port), and v8 does not.
  - All four rows in one layer: 200/200 on both, v9's strip 158 px and flagged. v8 695/200 (899), and a sideways gesture on the row pans the column 215 px by touch or 150 by wheel; on v9 it pans 0.
  - A layer inside a layer: 200/200; the inner layer 158 px, its strip 116 px and flagged on v9. v8 737/200 (941); a gesture on the inner row pans the column 220 px or 150; on v9, 0.
  - The flex item: the layer 192 px, the row 360/360. v8 484 px (533), the row 652/360 (701).
  - The grid `auto` column: the layer 350 px, 360/360. v8 484 px, 494/360 (543).
  - The fit-content box: 220/220. v8 483/220 (532).
  - The bounded layer: 220/220, the port 187/539, the wrapper 203.2 px. v8 496/220 (515), the port the same.

  These three content-sized cells are the test of STUDY's sentence that the wrapper "has the same minimum and the same min-content contribution as at 11.1.1". It holds. A layer sized by its content is as wide on v9 as on the base.
- **The narrowing column.** On v9 the column has no sideways range in any frame: 87 and 90 frames in Chromium, 44 and 46 in WebKit, 360 down to 200 px. Its strip is flagged throughout and narrows from 318 to 158 px. The base has no range either, since its clip cut the strip; v8 keeps 495 px (699 at 1440) in every frame.
- **The closed layer** holding the 300 px box reads 200/200 on all three builds in both engines, so a closed layer adds no range that nothing on screen accounts for.
- **The build seat's cells** (`probe-v9.mjs` on my builds):
  - The strip in a layer: a touch swipe begun on the second tab pans the strip 228 px and the column 0 (v8: the column 208, the strip 0). A 150 px wheel at 1440 pans the strip 150 and the column 0 in both engines (v8: the column 150).
  - Its last tab chosen: the strip is at its end, the tab whole.
  - The closed layer opened by its trigger: 200/200 on v9 (v8 695/200 (899)).
  - The ConfiguratorRow in a 120 px column: 120/120 on the base and v9 (v8 483/120 (502)).
- **The rest of the fifth critic's page** reads the same on v8 and v9 in both engines: the strip set inline in a block, the strip panned before a label changes, right to left, the vertical strip in a 100 px box, and the three-seat dock. The box whose width animates differs only in where the sampled frames caught the glide (98 or 99 % of the tab inside in the worst frame).
- **v9 against the alt build.** The fifth critique's WebKit readings of v8 with `min-w-0` match my WebKit readings of v9 to 0.1 px. The v8-to-v9 delta is that class and comments. Each word the new comment adds that could name a utility (`inline`, `visible`, `container`, `shrink`) is already in 18 to 75 other files under `src`, so Tailwind's scan adds no utility. The library's utility emit reads class strings from the built render functions, so `min-w-0` and `overflow-y-clip` reach the sites with the component.
- **Consumers, from source.**
  - atlas: no file in `.u-build/lv-atlas/src` names a Configurator.
  - keyframes: seven files set a layer. Its CSS keys on the region (`.pane-bounded > [role="region"]`) and on the trigger, never on the wrapper. Its bounded layers are the shape of my bounded cell. No layer file sets `sticky`, which the wrapper's no longer being a scroll container would have changed.
  - fourier: five files set a layer. Its CSS keys on `.configurator-layer` and the heading.
  - value.js: only an end-to-end spec names it. daraksha and gaggle: none. The Home Assistant lab: vendored type declarations only.
  - Every consumer layer lays out as on 11.1.1. Only a row that cannot shrink now shows, which the letter asks them to read.
- **The owner's laws.**
  - Nothing changes instantly. v9 adds no motion. A strip in a closed layer is already at its chosen tab, so opening the layer moves nothing (496 / 700 before and after).
  - No masking. v9 adds no clip; `min-w-0` is a size floor.
  - The cure is at the root: the wrapper's automatic minimum.
  - No sideways scroll. v9 takes away the pan that v7 and v8 gave every row that shrinks, and the strip pans its own tabs. A row that cannot shrink pans the column, as R4-3 rules.
- **The fifth critique's notes**, as STUDY says:
  - The atlas letter names a tab's resize.
  - Both letters say an item that cannot shrink runs past the row.
  - The press's two owners go to GL-18.
  - The Sheet header comment names a vertical scroller's loss.
  - `segmented.css`'s added lines are 89 columns at most.
- **Writing law.**
  - The register lint finds nothing in STUDY.md, SWEEP.md, SITES.md, the patch's added lines or this section.
  - The added source comments carry no ids.
  - Both letters are signed "Thanks,\nMike". The letters still carry the check's internal path; the fourth critique's N6 ruled to keep it.

## Not read

- Safari and an iPhone, and WebKit by touch.
- `check-overflow.mjs` on v9, and the full vitest set.
- v8's own page (`/sci.html`: the docks, the strips in `none` boxes, the Sheet's header strips) on v9 in WebKit. The record read it on v9 in Chromium, and v9 adds one class, to the layer's wrapper, which those cells do not hold.
- Consumer pages on 11.1.2.
- N2 past one reading.

---

# Critique of v10: the sixth critique's answers

Written 2026-11-28 by claude-opus-5-5, an adversarial reading of `cure.patch` (v10), STUDY.md ("v10: the sixth critique"), SWEEP.md §8.3, §11 and §12, and SITES.md against release/11.1.1.

## Verdict: holds after fixes

v10 does what STUDY says.
- Its source differs from v9 only in three comments in `ConfiguratorLayer.vue`, and each now says what the file does.
- Its build differs from v9's in the three files the record names.
- B1's cells read RED on v8 and GREEN on v10 in Chromium and in Playwright's WebKit. Every earlier cell I ran again reads on v10 as the record reads it, apart from frame timings, momentum, and one box whose width animates (N3), which reads the same on v8.
- The layer lays out as on 11.1.1 in four more sizings that read its min-content: a `min-content` box, an auto table cell, a float and an absolutely placed box.
- The library build of v10 ships both of the wrapper's new classes to the sites.

One item blocks, and the fix is in the letter and the record. The inline clip R4-3 lifted hid paint as well as boxes. In Chromium, when a layer's body has no inline padding, a part that moves or grows past the body now shows past the layer, and while it does, the scroller around the layer has a sideways range. keyframes' Keyframes pane is such a layer: its body is `p-0`, and on a parse error it shakes the code well 10 px each way. The value.js letter says only that a row which cannot shrink shows past the layer.

## How I read

- **Tree.** `trees/critic-sci-f`: a `git archive` of release/11.1.1 at 82d8691c8, today's tip, whose `src`, `tests` and `demo` match f4a6ccaca. It leaves out `docs/` and `tests-visual/`, is its own git root, and links `node_modules` to the main checkout.
  - `git apply --check cure.patch` is clean, and the tree's `git diff` of `src` and `tests` at v10 matches `cure.patch` apart from its `index` lines.
  - `build-all.sh` built `dist-base`, `dist-v8`, `dist-v9` and `dist-v10` from the patches. Each dist carries five pages: the four earlier witness pages, unchanged, and mine (`/crit6.html`).
  - `same-dist.mjs` finds that `dist-v9` and `dist-v10` differ in the three files STUDY names: ConfiguratorLayer's script and CSS by their scoped id (`data-v-fe623d10`, `data-v-c8c3a99b`), and the demo's CSS by its `.transition-[grid-template-rows]` rule.
  - Then `vite build` built the library on the tree at v10 (`lib-v10.log`).
  - The permission system refused my deletion of the tree, so it is still there: 38 MB, with `node_modules` a link that nothing was installed into. It can be removed with the rest of `trees/`.
- **Engines.** Chromium is Playwright's headless shell, at 390×844 with touch, `isMobile` and scale 2, and at 1440×900. WebKit is Playwright's WebKit at the same sizes, run under `guarded --exclusive webkit`. I read it for sizes, computed styles, offsets, frames and wheel pans, since it takes no touch input. Safari and an iPhone were not run. Each run used one browser, with a context per cell and build, both closed in `finally`. The previews were children of each guarded call.
- **Probes**, on the base, v8 and v10 in both engines: the fifth critic's `probe-sci4.mjs`, `probe-v9.mjs`, the sixth critic's `probe-crit5.mjs`, and v8's `probe.mjs` and `probe-v8.mjs`, all unchanged, and mine, `probe-crit6.mjs`.
- **My cells** (`Crit6.vue`), each an open layer:
  - keyframes' Keyframes pane, built from its source: a layer whose body is `flex grow flex-col space-y-0 p-0`, flush in an unpadded section in a 300 px vertical scroller, holding a well that the probe shakes for 1 s with the keyframes of keyframes.js's `shake` preset (`translateX` to ±10 px);
  - a full-width selected Chip in a 200 px column, once in a body set to `p-0` and once in the body as glass pads it;
  - a sticky row in a layer inside a 200 px tall scroller;
  - a button at the end of a 300 px row in a 200 px column, focused from script and by Tab;
  - the sixth critic's four rows that shrink (`MixedBody`) in a `min-content` box, in the auto cell of a 200 px table, in a float and in an absolutely placed box inside 200 px;
  - a right-to-left 200 px column holding the 300 px box, the eight-tab strip with its last tab chosen, and a ConfiguratorRow;
  - a layer in a `touch-action: pan-y` box, which is what keyframes' controls pane sets, and a layer in a `touch-action: none` box.
- **Also run.** vitest with two workers on `ConfiguratorLayer.model.test.ts`, `configurator-recursion.spec.ts` and the comment-ratio gate, on the tree at v10, as a guarded light run: 25 passed and 1 expected fail.
- **Record.** `record/inspect/critic-sci6/`: the page, the probe, `build-all.sh`, `run.sh`, `run-debug.sh` and `debug-rtl.mjs`; each probe's `.{chromium,webkit}.json` with its log; the four build logs, `lib-v10.log`, `lib-v10-emit.txt` and `vitest-v10.log`.

## Blocking

### B1. The open inline axis shows paint that moves past a padless body, and the letter names only rows

**What changes.** At 11.1.1 the wrapper clipped both axes. That cut a row that is too wide, and it also cut the paint of a part that is the right size but moves or grows past the body. On v10 both show. In glass's own body the inline padding (`--configurator-pad-inline`, 20 px) holds a part's growth. `bodyClass` can take that padding away, and keyframes does.

| cell | base | v8 | v10 |
|---|---|---|---|
| keyframes' Keyframes pane: the well shaken ±10 px for 1 s, its 300 px scroller read in every frame (Chromium, 390 touch / 1440) | the well's paint 9 px past the layer, cut there; no range in any frame (133 / 130 frames) | 9 px of range in 56 of 136 frames | **9 px of range in 57 of 135 / 133 frames**; 300/300 again at rest |
| a selected Chip, full width (drawn at `scale` 1.074), body `p-0` (Chromium) | 200/200; 6.3 px of the Chip cut on each side; a sideways gesture pans 0 | 206/200; pans 6 | **206/200; a touch swipe at 390 and a wheel at 1440 each pan the column 6 px** |
| the same Chip in the padded body (Chromium) | 200/200 | 200/200 | 200/200 |

Playwright's WebKit does not count either part's transform in the scroller's range here. Both cells read 200/200 and 300/300 with no range on all three builds, while the paint shows past the layer on v8 and v10. So the range is Chromium's (Chrome and Edge on the desktop, Chrome on Android), not Playwright WebKit's.

**Why it blocks.**
- It is a sideways range where 11.1.1 had none, in a site value.js speaks for. The owner's rule is no sideways scroll.
- By the study's own rule, a clip may hide paint when the box is right. Here it is: the well and the Chip are the body's width, and only their paint passes it.
- The record never read paint in a layer. R4-3's and R6-B1's rows, SWEEP §8.3 and the letter speak only of rows. The fourth critic read the selected Chip in the padded body only.

**The consumer, from source** (keyframes, origin/master 2a11fb1f).
- `KeyframesStringControls.vue` gives the pane's layer `body-class="flex grow flex-col space-y-0 p-0"`.
- Its well (`editorWellRef`) is the target of `shakeEditorWell()`, which plays keyframes.js's `shake` preset on a parse error. The preset is `classic-data.ts`'s `shakeKeyframes`: `translateX` to −10, +10, −10, +10, −5 and +5 px.
- The section around the layer (`.panel-content`) sets no padding.
- On the desktop rail the pane's scroller is glass's FadingScroll (`.controls-surface`, `axis: 'y'`), whose inline axis computes to `auto`. There a trackpad or wheel can pan it during the shake. On the phone sheet the scroller (`.controls-pane`) is `overflow-x-hidden`, so the range is there but cannot be panned.
- I did not load keyframes. My cell is built from those rules.
- No other layer in keyframes, fourier, value.js, daraksha, gaggle or glass's demo takes away the body's inline padding.

**The fix.** It is wording, and the cure is keyframes' to choose. A cure in glass would bring back the inline clip that R4-3 took away on purpose.
- The value.js letter's Configurator paragraph gains a sentence. One form, in its voice: "The layer no longer cuts anything off at its sides, so a part that moves or grows past the layer's edge shows past it too, and in Chrome the scroller around the layer can pan by that much while it does. The layer's own side padding holds a selected Chip's growth; a body you set to `p-0` doesn't. In keyframes' Keyframes pane, the shake on a parse error moves the code well 10 px past the layer, and on the desktop rail the pane can pan 9 px sideways for that second. Some side padding on that body, or shaking what's inside the well, would keep the pane still."
- R4-3's row in "Every fault" and SWEEP §8.3 name moving and scaled paint beside the two kinds of row.

## Notes

- **N1. A sticky row in a layer now sticks to the scroller outside it.**
  - The wrapper is no longer a scroll container, so `position: sticky` inside a layer binds to the next scroller out.
  - My 200 px tall scroller, scrolled 150 px: on the base the row stays in the flow, at −86.2 px, because the hidden wrapper held it. On v8 and v10 it sticks at 0. Both engines read the same.
  - No file that sets a layer in keyframes, fourier, value.js, daraksha, gaggle or glass's demo sets `sticky`.
  - STUDY says the wrapper "has the same minimum and the same min-content contribution as at 11.1.1, so every row lays out as it did there". That is true of sizes. A line beside it could name what else changes now that the wrapper no longer scrolls: this, and N2.
- **N2. A focused control past the layer's edge no longer drags the body sideways.** This is a gain, and the record does not have it.
  - A button at the end of a 300 px row in a 200 px column, focused from script: the base scrolls the hidden wrapper 122 px. The whole body then sits 121 px left of its layer, and no swipe or wheel brings it back.
  - v8 and v10 scroll the column 121 px instead (v8 141), and the body stays where it is.
  - Both engines read this from script. By Tab, Chromium reads the same. Playwright's WebKit does not move focus to a button by Tab, so its Tab rows are void.
  - At 11.1.1 the same would happen to a strip in a layer whose chosen tab lies past the edge, when a press or a key scrolls that tab into view.
- **N3. In Chromium at phone width, the glide trails a box whose width animates.**
  - I ran the fifth critic's probe unchanged on my builds. Its animated box reads a worst frame with 83 % of the chosen tab inside the strip at 390 touch, on v8 and v10 alike, and 100 % at 1440 and in WebKit. The record and the fifth and sixth critics read 98 to 99 %.
  - The strip's `scrollLeft` trails the box's narrowing in every sampled frame, by up to 17 px. No step jumps (the largest is 5 px), and the strip ends with the whole tab in view (`scrollLeft` 454).
  - The reveal starts a new smooth scroll at each resize reading, so how far it trails depends on frame timing. My runs were at a load near 20.
  - This comes from v8, not v10. The sentence "keeps its selected tab in view" holds at rest, not in every frame of a width animation.
- **N4. The sixth critic's "never on the wrapper" does not hold for keyframes.**
  - `ControlsPaneWrapper.css:247` keys on it: `.controls-surface :deep(.rail-fill > [role="region"] > div) { display: flex; flex-direction: column }`. That applies to the Keyframes and Stagger layers, which carry `rail-fill`.
  - The rule sets neither a width nor an overflow, so it does not meet v10's two classes. The body still stretches across the wrapper as before.
  - This reading is from source; I did not build that composition.
- **N5. SWEEP §12's steps for reading v8 and v9 again name the wrong patch.** They build `dist-v8` and `dist-v9` from `cure.patch`, which is now v10, where they mean `cure-v8.patch` and `cure-v9.patch`. `tools/plans/v10/build-all.sh` uses the right ones.
- **N6. The card comment v10 rewrote still says "the scoped `.configurator-layer` rule in configurator.css".** The rule is in `styles.css`, in `@layer components`, and is not scoped. The folder's comments call `styles.css` "configurator.css" throughout (nine times in `Configurator.vue`), so the file name follows the folder's habit. "Scoped" is the one wrong word.
- **N7. One gesture row of my probe is void.**
  - `gestures.rtlStrip` began after `rtlBox` had panned the column, so the strip's tabs had left the column and the gesture began outside them.
  - `debug-rtl.mjs` read the strip alone on v10 (Chromium, 1440): a 150 px wheel on a tab of the right-to-left strip pans it 150 px each way (−699 → −549 → −699).
  - On v8 the same gesture pans the column 150 to 215 px instead, in both engines.

## What holds

Read in both engines at both widths unless named.

- **R7-B1, the letter's Configurator paragraph.** Each clause reads true.
  - The layer clips its height only. On v10 the wrapper computes `visible`/`clip` with `min-width: 0px`; on the base it computes `hidden`/`hidden` with `auto`.
  - A truncated label and a value that wraps look as on the base. In a 200 px column, 121 of 386 px of the label shows (116 of 449 at 1440), and the `dd` is 62.3 px wide on 6 lines (47.9 × 279.1 px), on the base and on v10.
  - A tab strip in a layer is as wide as the layer and pans its own tabs. On the base it is 654 / 858 px, cut by the clip. On v10 it is 158 px, flagged and `overflow-x: auto`. A 150 px touch swipe begun on a tab pans the strip 208 px and the column 0, and a wheel at 1440 pans them 150 and 0. With its last tab chosen at load, it opens at its end (496 / 700; WebKit 497 / 700) with the tab whole.
  - A row that cannot shrink shows past the edge, and the column pans to it. The 300 px box reads 200/200 on the base and 321/200 on v10, and a swipe pans the column 121 px, to the box's end.
- **R7-N1, the three comments.**
  - The header and the reveal's comment name the scoped rule at the file's foot. That rule is the only one that transitions `grid-template-rows` (`ConfiguratorLayer.vue:246-248` on v10).
  - The card comment no longer names a clip. `configurator/styles.css:145-146` says the card has none, and the open 300 px box shows to 321 px.
- **B1's cells, RED on v8 and GREEN on v10.** These are the fifth critic's five 200 px columns. The table is Chromium at 390 touch / 1440; the pans are 150 px touch swipes.

  | the layer holds | base | v8 | v10 |
  |---|---|---|---|
  | a ConfiguratorRow | 200/200; its label, sub-label and token name truncated (39, 30 and 72 px of 118, 91 and 217) | 483/200 / 502/200; nothing truncated; pans 201 | as the base |
  | a truncated label beside a button | 200/200; 121 of 386 px shown | 464/200 / 532/200; pans 200 | as the base |
  | `dt` + a `break-word` `dd` | 200/200; the `dd` 62.3 px on 6 lines | 426/200 / 488/200; 289.4 px on 2 lines; pans 186 | as the base |
  | the eight-tab strip | 200/200; the strip 654 / 858 px, cut | 695/200 / 899/200; not flagged; pans 193 | 200/200; the strip 158 px, flagged, `overflow-x: auto` |
  | the 300 px box | 200/200; 121 px cut | 341/200; pans 141 | 321/200; pans 121, to the box's end |

  WebKit reads the same sizes to 1 px: v8 reads 483, 464, 426, 696 and 341 (501, 532, 488, 899 and 341 at 1440), and v10 reads as the base, with the strip 158 px and flagged.
- **The library ships the wrapper's classes** (`lib-v10-emit.txt`).
  - The configurator chunk of v10's `dist/` holds `min-h-0 min-w-0 overflow-y-clip`.
  - `dist/styles/components.css` holds `.overflow-y-clip{overflow-y:clip}` and `.min-w-0{min-width:0}`. `dist/styles/index.css` imports that file into `layer(components)` and adds `@source "../*.js"` for a site's own Tailwind build.
  - No other file in `src` uses `overflow-y-clip`, so this is the reading that the class reaches the sites.
  - The demo's lost `.transition-[grid-template-rows]` rule touches no site. The library's chunk carries no comment text. keyframes, the one site that sets the class (`TimelineTrack.vue`), builds it from its own source.
- **Every sizing that reads the layer's min-content.** v10 reads as the base and v8 does not, in both engines:
  - in a `min-content` box, the layer is 42 / 46 px on the base and v10, and 484.4 / 533.1 px on v8 (WebKit 483.7 / 533.2);
  - in the auto cell of a 200 px table, the cell is 200 px and the rows truncate as in a column; on v8 it is 484.4 / 533.1 px;
  - in a float inside 200 px and in an absolutely placed box inside 200 px, it is 200 px; on v8 it is 484.4 / 533.1 px.

  With the sixth critic's flex item, grid `auto` column and fit-content box, I know of no sizing left that would read the wrapper's minimum width differently.
- **Right to left.**
  - v10: the 300 px box shows to the left, and the column reads 321/200. A gesture pans the column −121 px to the box's end, by touch and wheel in Chromium and by wheel in WebKit. The base reads 200/200, with the box cut.
  - The strip is 158 px and flagged, and opens at its end (`scrollLeft` −496 / −699; WebKit −497 / −700) with the chosen tab whole. The ConfiguratorRow truncates as on the base.
  - v8 reads 695/200 / 899/200 (WebKit 696/200).
- **`touch-action` boxes** (Chromium, 390 touch).
  - A vertical swipe begun on a row of a layer in a `pan-y` box scrolls the page on every build (346 to 404 px). In a `none` box it scrolls 0 on every build.
  - So the hidden wrapper did not end its ancestors' `touch-action` at 11.1.1, and v10 changes nothing there.
- **The rest of the record**, my runs against the record's v10 files.
  - WebKit, with the sampled frames and timings left out: every row is the same in each of the five probes (`probe-sci4.mjs` 66 rows, `probe-v9.mjs` 24, `probe-crit5.mjs` 72, `probe.mjs` 78, `probe-v8.mjs` 96).
  - Chromium: `probe-v8.mjs`'s 96 end states are the same.
  - Chromium, `probe.mjs`: the same moves and cancels, with 30 of 123 rows differing by momentum only.
  - Chromium, `probe-v9.mjs`: 22 of 24 rows the same, and 2 differ by momentum.
  - Chromium, `probe-crit5.mjs`: 65 of 72 rows the same. The 7 others are the narrowing column's frame timings and v8's momentum; the column has no sideways range in any frame on v10.
  - Chromium, `probe-sci4.mjs`: 56 of 66 rows the same. The 10 others are v8's momentum and the animated box (N3).
- **The owner's laws.**
  - v10 adds no motion, no clip and no rule.
  - B1 is R4-3's cost, set against "no sideways scroll", and it is unread until now.
  - Nothing in v10 masks.
  - The cure for R6-B1 stays at its root, the wrapper's automatic minimum.
- **Consumers, from source.**
  - atlas has no layer.
  - keyframes: B1, and N4's rule. No file that sets a layer sets `sticky`.
  - fourier: five files set a layer, and none sets `bodyClass`. Its F-207 test skips the wrapper (`f-w14u-eq.spec.ts`). On v10 its body buttons' shadows show at the layer's sides, where the wrapper used to cut them.
  - value.js: only an end-to-end spec names the layer. daraksha and gaggle: none. The Home Assistant lab: vendored type declarations only.
- **The value.js letter's sentence on keyframes' Controls sheet.** keyframes' `.labeled-field-grid` subgrids each `.labeled-field` into a `1fr` value track, but it leaves glass's `.labeled-field-control` grid alone. So V2's `minmax(0, 1fr)` reaches the Select there, as the letter says. This reading is from source.
- **Writing law.**
  - The register lint finds nothing in STUDY.md, SWEEP.md, SITES.md, the patch's added lines or this section.
  - The added source comments carry no ids.
  - Both letters are signed "Thanks,\nMike".

## Not read

- Safari, an iPhone, and WebKit by touch. In WebKit, the strip's right-to-left pan and the Tab rows.
- keyframes' pane itself; B1's cell is built from its source. A desktop scrollbar shown during the shake was not read: Playwright hides scrollbars.
- `check-overflow.mjs`, the full vitest set and `vue-tsc` on v10. I read the record's v10 logs: the typecheck exits 0, and the same 12 files fail the same 40 tests on the base.
- R7-N2 again.
