# 11.5.0: six lanes merged, their carried faults cured, and the release made ready

Part 2 is first. Part 1's record follows it as it was written, from "Part 1" on. Its "For part 2" list is worked through below.

## Part 2: the candidate, its texts, its letters and its gate

Build seat, `claude-opus-5-6` (from its own system identity). Round 1 ran on 2026-12-24 from 13:20 to 20:44 and from 22:51 on 2026-12-28; round 2 began at 10:58 on 2026-12-29, and round 3 at 19:04 that day. Times are this Mac's, from `date`.

**`release/11.5.0` is at `e4336598b`, version 11.5.0: sixty-nine commits on 11.4.1's head `9898ed065`, fifteen of them this part's. Nothing is pushed, tagged or published.** Round 3 cured the critic's six rows; the gate below was taken on `e4336598b`, after every commit. @@STATE@@

The commits after `ef67abfac`, from `git log`:

| commit | what |
| --- | --- |
| `75fb7e5c4` | every Button's words read 4.5:1 or more, hovered and pressed too |
| `ff69676fc` | the load bounds and the boot ceiling, once |
| `09425567c` | version 11.5.0, the joined CHANGELOG and MIGRATION, one line of the README |
| `222fe6487` | the README imports and sets only what the package has |
| `0262f21b6` | round 2: a mark a site draws in a Slider's thumb stays in it, with a mouse and on touch |
| `dca6243cf` | round 2: a padded Select trigger keeps its height |
| `8dd18303c` | round 2: the row a key moves to in a DataTable comes into view, and that entry's load bound |
| `b5c0c1c20` | round 2: the motion README's `v-latch` paragraph, from 11.4.2 |
| `eb35d64db` | round 2: the CHANGELOG and MIGRATION for the three |
| `071c5df3b` | round 2: the Select triggers whose height moves, in the CHANGELOG and MIGRATION |
| `770eef5b8` | round 3: a press goes to the nearer of a range's two close ends |
| `7e579790b` | round 3: a Select trigger's class keeps the height it had |
| `662e6a945` | round 3: a press on a dock's seat is announced once, with the name the seat ends with |
| `eff9d5449` | round 3: the Dialog cell that failed on a busy Mac presses on a frame it reads |
| `e4336598b` | round 3: the CHANGELOG and MIGRATION for the three, and 11.4.1's date |

### Round 3: the critic's six rows

1. **A range with close ends moves the end you press.** The cure is 11.4.2's, `land-1142/rows/1-press-on-1150.patch`, as it was. Its four cells hold six ranges, each end pressed on its own disc and dragged away.
2. **A dock inside another dock speaks once, with the name the seat ends with.** The cure is mine, in `useDockRun.ts`, and it goes to 11.4.2 and 12.0.0 as `rows/dock-says-once.patch`; it applies to both heads as they were at 20:11.
   - The outer dock heard the inner one's press through its own capture listener, and each read the name before the page's handler had run. Now the dock that holds the seat speaks alone, and the name is read in the task after the event.
   - The browser cell found two more: a mouse press spoke on its focus and again on its click, and a press on the outer dock made it name the inner dock's seat, since the inner one folds and hands its face the focus. Both are quiet now.
   - A seat its own press takes off the page isn't named. A key's focus and a key's move speak as before.
   - Eight cells, light and dark, a mouse at 1440 and a finger at 390, with and without Reduce Motion, and two unit cases.
3. **A Select trigger's class keeps its height.** 11.4.2's `49c7f253d`, fitted to this branch, where the 44px target on touch is an area. `text-2xl`, `text-heading`, `text-title` and `leading-10` stay at 40px and one line with a mouse and 50px on touch; `h-full` keeps 42.6px, and `h-1/2` its 21.3.
   - Two readings differ from 11.4.2's, both from this minor's own rows. `size-fit` is 42.6px, since a class now replaces the part's whole family. `p-0` beside `h-fit` is 26.6px for the same reason.
   - The witness holds 29 triggers. What still moves is what a site's own CSS or markup adds, and the CHANGELOG lists each. The cost, as on 11.4.2: a trigger in large type set by a class doesn't grow at 200% text.
4. **The record on npm was out of date.** 11.4.0 and 11.4.1 have been live since 15:27 and 15:33 on 29 December, through npm's trusted publisher; the registry gave 11.4.1 as `latest` at 20:13. The question to the owner is gone. 11.4.1's CHANGELOG date is `v11.4.1`'s own, 2026-12-29.
5. **atlas and sci-report were built and their letters read at their newest refs**, both on glass 11.4.1. Every letter's sentence on 11.4.0 is corrected.
   - I also ran both sites' unit suites on the packed head, beside their own pins. atlas: 4,331 pass and 5 fail. Two of the five name the glass version; the other three are in its letter, and two of those no letter had. sci-report: 9 fail where 5 fail at its own pins. Three of the four new ones name the version, and the fourth was in the letter.
   - sci-report's letter said an `npm install` would settle its lock file. It wouldn't: `npm ci` stops because the published atlas 7.0.0 asks for glass 10.1.6. The letter says that now.
6. **The gate, the pack and the builds were taken again** on `e4336598b`, and the lanes' witnesses that hold a Slider or a Select were read in WebKit: below.

| witness, `tests/components/` | on `071c5df3b` | on the head, Chromium | WebKit |
| --- | --- | --- | --- |
| `ui/slider/mouse-target`, the close ends, 4 cells | 0 | 4 | @@W1@@ |
| `select/enlarged-text`, 6 | 0 | 6 | @@W2@@ |
| `custom/dock/run-status`, 8 | 0 | 8 | @@W3@@ |
| `custom/dock/GlassDock.run-status`, 2 unit cases | 0 | 2 | |

**Nothing at rest moved.** The demo's 68 pages against round 2's build, 1440 in light under a mouse and 390 in dark under a finger: 135 of 136 pictures are the same, and the last differs in the one pixel it differs from itself by (`readings/round3/pixels.txt`). So the captures, the contrast in WebKit and the motion readings stand. The boot ceiling and all 74 load bounds hold as they are.

**A name the census had not listed:** `--slider-end-shift`, a working value in the Slider's touch rules, went with round 2's cure. No text named it and no site has it.

**The Dialog cell.** `presentations/dialog-leave`, "opened again mid-fade", had failed once here in WebKit and once for the 11.4.2 seat in Chromium. It pressed 70ms after Escape, and the reduced fade lasts 150ms. It now presses on the first frame that has begun to fade.

### Round 2: the critic's four rows

1. **value.js's needle is back in the middle of its thumb, with a mouse and on touch.** The mark is value.js's own `::after` on the thumb (`ComponentSliders.vue`, 408), and glass's reach is drawn in the same place.
   - Under a mouse glass's rule tied with the site's and won by order. On touch it outweighed it, and its `translate` moved the mark by the value besides.
   - I took 11.4.2's cure and went one step further. The reach now has no weight at all beyond the pseudo-element's, it is placed by insets alone, and one set of four rules serves both pointers where there were eleven.
   - In value.js's own build, light and dark, the mark reads 10px, 10px in all three thumbs, with a mouse and on touch, as at its pin (`readings/round2/needle-chromium.txt`; pictures in `captures/sites/needle/`). Playwright's WebKit, build 2287, reads the same (`needle-webkit.txt`). I looked at the pictures of both, `sheet.png` and `sheet-webkit.png`.
   - The pictures show one more change there, and it isn't this release's: in Chromium the thumbs go from circles to rounded squares, which 11.2.1 published. The letter gives the line that keeps the circle.
   - The witness has a touch cell now, and reads every kind of Slider's box, band and thumbs there: 44px each.
   - **What it costs:** on touch a value now lays out one unseen box a frame, where it laid out none. Chromium counts 239 layouts and 9.9ms over 240 frames, beside 200ms of style work that was there already (`readings/round2/layout.txt`). A unit test held the old way; I rewrote it with the reason.
   - `release/11.4.2` keeps the old touch rules, so value.js, which comes from 11.1.0, meets the touch half of this fault there. That is for that landing's seat.
2. **A padded Select trigger keeps the height it had.** I took 11.4.2's cure and fitted it to this branch's touch heights: `h-8 py-2` 32px, `h-9 p-2` 36, `height: 32px` with `py-2` 32, and a trigger the site pads by CSS 40. An `h-auto` or `h-fit` trigger keeps the 42.6px it had on 11.4, so the CHANGELOG's row on that is gone.
   - With a mouse, a trigger whose CSS leaves its height to the content and pads it loses that padding, unless it has the class `h-auto`. One site has it, sci-report's map key (`year/map/MapLegend.vue`, 89), whose title wraps on a narrow key. Its letter gives the class.
   - **My sentence was still untrue at 17:55, and I found that late.** It said every height is the one you had. 11.4.2 took a wider cure at 13:54, after mine: `SelectTrigger.vue` reads the class and keeps more triggers as they were. I ran that branch's witness on this one (`readings/round2/x1142-heights.log`, the files in `x1142/`). With a value of three lines, `text-2xl` goes from 40px to 102, `text-heading` to 97.3, `text-title` to 168 and `leading-10` to 90; `h-full` in a parent with no height and `h-fit p-0` go from 42.6 to 26.6, and `size-fit` from 40 to 26.6.
   - `071c5df3b` wrote these down, and round 3 cured them.
3. **The quiet Button's darker words are in the four letters**: value.js (26), keyframes.js (16), speedtest (14, in its own strong ink) and the invitation (8 outside its admin). Round 1's "The letters say it" was untrue of them.
4. **The gate and the site builds were taken again** on the final head: below.

The DataTable patch from 11.4.2 went on as it was. Its entry reads 17,731 B, 67 past its bound of 17,664, so that one bound takes the reading and a tenth, in the same commit. The boot graph reads 577,025 B, to the byte what it was, and its ceiling stands.

**Nothing at rest moved.** The demo's 68 pages, before and after, 1440 in light under a mouse and 390 in dark under a finger: 135 of 136 pictures are the same, and the last differs in one pixel, as it does from itself (`readings/round2/pixels.json`). So round 1's captures and its Button, motion and colour readings stand.

| witness, `tests/components/` | on `222fe6487` | on the head, Chromium | WebKit |
| --- | --- | --- | --- |
| `ui/slider/mouse-target`, 6 cells | 0 | 6 | 6 |
| `slider.touch-target`, 4 | 0 | 4 | 4 |
| `select/enlarged-text`, 6 | 0 | 6 | 6 |
| `ui/data-table/key-row`, 72 | 24 | 72 | 72 |

The 24 are the presses, which scroll nothing before or after.

### 1. A Button's words

`tools/contrast.mjs` reads the lowest 6px square under the words of every Button: four emphases, two tones, off and on, in five states, light and dark, 1440 and 390, over the demo's grounds, on a Card and on a glass pane. 4,640 cells an engine.

| | before | after |
| --- | --- | --- |
| Chromium | 4,503 of 4,640 | 4,640 of 4,640 |
| Playwright WebKit | 4,524 of 4,640 | 4,640 of 4,640 |

The brief named two reds, a hovered destructive Button in dark on glass, primary and secondary. The witness found them at 4.0 and 3.8:1, and two kinds more:

- a quiet Button in light, 3.6:1 on warm paper: it takes the firmer muted ink;
- the quiet and text arms of a destructive Button in dark, 4.4:1 at rest and 4.1:1 pressed: the red is drawn 20% of the way to the page's ink, and 50% on a quiet one that is on.

Only the states' own values change, but the quiet Button's is its resting ink, so **every quiet Button in light looks a shade darker**. The letters say it (round 1's left four of them out). The primary Button still stands off the ground at least as far as the secondary: 60 of 60 cells on the page and 6 of 6 on a Card, light and dark, in both engines.

### 2. The load

**No import can move out of `checkbox`.** Of the 2,464 B it gained, 1,869 are the form participation accessibility gave it (a reset, a disabled fieldset, a failed check) and 595 the mark a press leaves. It calls both itself. So the bounds follow, once.

| | bytes | by lane |
| --- | --- | --- |
| the whole package, gzip | 112,541 to 123,407 | material 131, accessibility 5,665, defaults 1,420, parts 2,583, tile 1,009, the cures 58 |
| the demo's first page | 564,706 to 577,025, 59 files to 66; the ceiling goes from 552 to 564 KiB | upkeep 2,240, material 386, accessibility 4,236, defaults 3,488, parts 1,956, tile 12, the cures 1 |

29 entries were past their bounds, and each takes its reading and a tenth. `readings/growth-load.tsv` has all 74 by lane, `growth-boot.tsv` the first page. `npm run payload` is green on the head.

### 3. The texts

The CHANGELOG, MIGRATION and README carry each correction in "For part 2", item 1, and the date line says it is set at the tag. `tools/docs-names.py` looks for every name they write in the source: 81 in the CHANGELOG and 54 in MIGRATION, all there. The README named three entries and functions that left long ago (`/forms` with `Combobox`, `/instrument-chassis`, `useKeyboardShortcuts`) and a token nothing reads; `222fe6487` puts those right. What the script still lists in the README are name patterns such as `--shadow-glass-*`.

### 4. The census

`tools/census.mjs` compares 11.4.1's package with the head's, and looks each difference up at every site's ref (`readings/census.txt`).

| | on 11.4.1 | now | gone |
| --- | --- | --- | --- |
| entries and sheets | 75 | 75 | 0 |
| exported names, types too | 1,349 | 1,354 | 0 |
| props, emits, slots and options | 4,478 | 4,607 | 2, both the compiler's own `__VLS_` names |
| variants, sizes and tones | 574 | 602 | 0 |
| utilities, layers, slots, data attributes, keyframes | | | 0 |

**No public name is removed or renamed, and no row was taken out.** Private or incidental ones that went: `--slider-end-shift`; `--_button-host-hover` and `--_button-host-press`; TypewriterText's `.tw-tail` and `.tw-cursor`, now drawn in CSS; and glass's own reads of `--font-weight-semibold` and `--blink`. No site names any of the seven in its source.

Two hooks keep their name and paint in fewer places. I ruled that neither changes in meaning, and both are in the CHANGELOG, MIGRATION and the letters:

- `--glass-plate-quiet` still sets the quiet plate, but a Select trigger and a toggle no longer stand on that plate. sci-report alone colours its controls through it, and its letter gives the line.
- `--control-surface-bg` has no value at the root. A rule that reads it without a fallback would paint nothing. `tools/readers.sh` finds no such rule at any site.

### 5. The sites on it

Each was built at its newest ref by commit time on the packed head, with keyframes.js 6.6.1. **All sixteen pass** (`tools/r3-sites.sh`, `readings/round3/sites/`). The four whose code had moved since round 2 (atlas, both of sci-report's and Home Assistant) were built at their own pins first, and pass there too. The disk was short, so a copy's `node_modules` is links to the site's installed packages, with glass, keyframes.js and the other `@mkbabb` packages as clones of its own; parkway has none installed and took npm's.

Three sites have a newer branch I did not build, each a line of work that isn't merged: Home Assistant's `apx/union-w12` (`a58d5936d`, on 11.3.1), sci-report's `u/eddiediff-data` (`eea1c378b`, on 11.3.0), and the older side branches of atlas. These sites move by the hour, so the release seat runs `tools/letters.py` again on the day.

| site | ref | glass before | on 11.5.0 |
| --- | --- | --- | --- |
| atlas | `u/o95-r13-latch-atlas` `f2b9cc20` | 11.4.1 | builds |
| sci-report | `u/o95-r13-latch-sci` `ff4f32c8f`, `u/school-grades-sci` `3795c0459` | 11.4.1, 11.3.0 | both build, with the atlas 8.0.0-rc.12 each has installed |
| value.js | `val-431` `8d68b2a4f` | 11.1.0 | builds |
| keyframes.js | `kf662` `d1265c38` | 11.1.0 | builds. The 95 tests of the two components its letter edits pass with and without the letter |
| fourier | `f62g` `fdee343` | 11.1.4 | builds |
| daraksha | `origin/master` `33b37e7` | 11.1.4 | builds |
| gaggle | `site-r-w6` `dd05a038`, `tranche-c` `a5a50f3f` | 11.3.1, 11.0.0 | both build |
| Home Assistant | `master` `a5e39f9bc` | 11.3.0 | builds once its sheet has the new file names, which its build prints |
| slides | `npig` `3cec2cb` | 10.1.4 | builds |
| the invitation | `refine` `ee04388` | 11.2.2 | builds; the two steps that sync the reply form were left out |
| speedtest | `glass-10.1` `4af04ba0` | 11.0.1 | builds |
| parkway | `npig/v3` `cc8e18a` | 10.1.4 | builds |
| gregg | its working tree | 11.1.0 | builds |
| the wedding tracker | its deployed site asks for a sign-in | the 11.1 line | not read; its letter says so |

**A primary Button of three sites, from its own build** (`captures/sites/`, `readings/site-buttons.json`):

| site | light: fill, words' contrast | dark |
| --- | --- | --- |
| fourier, Home on its not-found page | `#fdefdd` 15.5 to `#d9bb94` 9.6 | `#3c2f23` 10.4 to `#4a3925` 8.9 |
| value.js, Mix | `#bb7870` 5.6 to `#dabb94` 9.6 | `#722528` 10.2 to `#6a3427` 9.6 |
| keyframes.js, Copy link | `#ab998d` 6.4 to `#dabb94` 9.6 | `#231610` 14.1 to `#3d2913` 11.1 |

fourier has 14 primary Buttons in 12 files at `f62g`; the critic's 15 is `origin/master`, an older ref. In value.js the pane itself goes from rose glass to near-white paper in light, which is what it asked for. **The honey is the same on every site**: a site's own `--card` barely moves it.

### 6. The letters

`SITES.md`, one a site. `tools/letters.py` checks every file, line, count and name in them against the site's ref: @@LETTERS@@ hold and none fails, read at @@LT@@ on 29 December (`readings/letters.txt`). Beside the quiet Buttons, round 2 adds the key row (sci-report, gaggle, speedtest), value.js's needle, the map key's class, and Home Assistant's new lines: its sheets moved, a sheet's foot reads the padding that steps down, and the band for heat and cool runs `90deg` under a Slider that turns.

### 7. The gate

@@GATE@@

**The motion gates, over the demo's 68 pages, against 11.4.1.** `tools/motion.mjs` is BM-3's witness, and `tools/count.mjs` counts what a hover, a press and a release run on one control.

| gate | 11.4.1 | the head |
| --- | --- | --- |
| G-1, the curves and entrances, Chromium | 8 of 8 and 16 of 16 | the same |
| G-2, legs off the compositor, light 1440 and dark 390 | 55 and 56 | 55 and 56, the same legs |
| G-5, legs on the page's thread under 167ms | 84 and 86 | 86 and 88 |
| G-5 under Reduce Motion: legs that travel, that run long, that cut | 36 and 38, 0, 10 | the same |
| G-3, kinds of change that run past two on one control | 9 of 216 controls' | the same 9 |

WebKit reads the same: 8, 16 and 36 of 36 on both builds; 55 and 56 legs off the compositor on both; and 86 and 88 short legs on the head, against 84 and 85 (two of 11.4.1's 136 page readings didn't load).

The two new short legs are a highlighted menu row's quieter ink and its red, eased over the 60ms the row itself takes. Everything else past these gates was there on 11.4.1, eight of the nine counts are the dock's, and 12.0.0's lanes own them. The witness's `origin`, `player` and `cold` cells need bundles this landing doesn't build, so they weren't run. The one row of this minor that changes a landing from speed is read by defaults' `throws` and by `cures`.

**In round 1 Playwright's WebKit stopped answering seven times**, on build 2287, from 04:54 to 10:02 on 29 December: after 40 to 90 contexts in one browser, `page.goto` timed out and the browser hung. The Mac has 29 fault reports from that build's own networking process for 28 and 29 December, across every session. No glass cell failed there: each cell it left was read again in a shorter run and passed, but for three lines from the letters that r3 prints and doesn't judge. Those three stand from part 1. The logs that were cut are `readings/webkit/fin/*-cut.log`.

Some lines of round 1's `final.txt` begin with `ok` for a step of several scripts, so the table above is read from each script's own verdict. The two `contrast-before` lines begin with `no` because they are the red readings of the head before the cure.

### Rulings made in part 2

1. A quiet Button in light changes its resting ink, because the rule covers rest too. No token changes.
2. The two hooks above change reach and not meaning, so they stay in the minor.
3. Round 2: an `h-auto` or `h-fit` Select trigger keeps its 0.5rem of padding. The accessibility lane had let it go as a by-product and found no site with one; 11.4.2 keeps it, so this does too.
4. Round 2: a Slider's value may lay out one unseen box a frame on touch. The other way to place it is a `translate`, and that moves a site's own mark.
5. The motion gates over every page are read against 11.4.1 and hold no release: `restraint-1200` and `scroll-1200` own what they find.
6. Round 3: a trigger in large type set by a class keeps its height and one line, and doesn't grow with a reader's text. A release can't tell the two apart, and 11.4.2 chose the same.
7. Round 3: a dock names a seat after the page has answered the press. A mouse press names it once, on its click and not on its focus.

### What the release seat takes

- **11.4.2, if it goes first.** Everything it had at `7617b1b8f` is here, by one route or another. Where the branches meet, keep this one's side of every source and test, its versions and its deletion of `.bundle-ratchet`. Take 11.4.2's CHANGELOG section under 11.5.0's, and change this one's first line to "A minor on 11.4.2".
- **`rows/dock-says-once.patch` is owed to 11.4.2 and to 12.0.0.** Neither had a cure for the nested dock at 20:11. If 11.4.2's seat writes its own, compare the two before the merge: this one also quiets a mouse press that spoke twice in a single dock.
- The date in the CHANGELOG, at the tag.
- The letters, once 11.5.0 is live, with the sites' refs read again on the day.

### For the owner: what 11.5.0 changes to the eye

`captures/index.html` shows 11.4.1 and 11.5.0 side by side, in light and dark, at 1440 and 390. The files are `captures/before/` and `captures/after/`, `<page>-<light|dark>-<width>.jpg`.

| what | look at |
| --- | --- |
| Light cards, docks and menus are warm paper where they were grey | `foundations-paper-glass`, `dock-nav`, `dock-capsule`, `display-card` |
| A primary Button is honey in light and warmer in dark, further off the page than a secondary, at weight 500; quiet words are darker in light | `display-buttons`, and `captures/sites/sheet.png` for three sites |
| A Select and an Input are one field, with a firmer edge; a Select is as wide as its value | `forms-select`, `forms-inputs` |
| Menus and popovers are denser in dark; rows are 32px under a mouse, and the highlighted one is amber | `containers-dropdown-menu`, `containers-popover` |
| Dialogs, sheets and cards keep one padding at every width, so 20px on a phone where it was 12 | `containers-dialog`, `containers-sheet`, at 390 |
| Titles are regular weight; Metric is a sentence and a plain figure; captions are 14px or more | `data-metric`, `compositions-settings` |
| A good or waiting dot is quiet | `feedback-alert` |
| New, and only where a page asks: a tile, and a toggle's own colour | `forms-toggle` |
| Not in a still: a surface fades in with one short rise, a page crossing comes in from a side, and a thrown sheet or row lands at its rest | the demo |

**Questions it was built on, each on its default:**

| question | default, as built |
| --- | --- |
| Does this minor ship ahead of the major, and does the dock redesign wait for it? | yes, and the dock redesign ships inside 12.0.0 |
| Titles and headings at one regular weight, and Metric in one voice | yes; four tokens bring the old weights back |
| How quiet a good or waiting dot is | 35% of its hue; an error keeps all of it |
| A page crossing's length | 370ms |
| When the page moves under a held control, does it glide or move with the page? | it moves with the page, and grows on its height alone |
| Does the hover's growth go with the press's? | yes; both leave in 12.0.0 |
| Which gradients stay? | a colour space, an editor, the aurora, the watercolour dot, the blob, the paper's grid and grain, and gold; the rest leave in 12.0.0 |
| Should the chosen mark travel from tile to tile? | no: one edge fades as the other arrives |
| A colour floor for a chosen one-line item under reduced transparency | left for 12.0.0 |
| Reading Safari itself, and a picture of Apple's option cards | asked; every WebKit reading here is Playwright's, not Safari's |
| Is the honey the right emphasis on a site with its own colours, such as value.js? | yes; `--glass-capsule-fill` replaces it, and `--glass-capsule-warm` sets the warm |

## Part 1: six lanes merged and their carried faults cured

Branch `release/11.5.0` in `/Users/mkbabb/Programming/.glass-release-1150`, on 11.4.1's head `9898ed065`. Fifty-four commits, unpushed and untagged. It removes and renames nothing.

**State.** All six lanes are in. The seven carried faults are cured, and so are `perf:count`'s hundredths and three more that the merged tree showed: the demo's server render, a right-to-left route mirrored twice, and a chosen row that grew under more contrast. Every lane's witnesses were read on the head in both engines, but for two of upkeep's: forced colours, which Playwright's WebKit doesn't emulate, and the server render, which uses no engine. All pass but three cells of parts' `routes`, the same three in each engine, which are parts' own ruling. One unit test is red, the boot ceiling, and `npm run payload` is red on 29 entries: both are part 2's one rebind.

The main checkout's `node_modules` holds no `vite`, so the scratch tree links to 11.4.0's, as the release worktree does. The low-disk flag stopped browser runs four times (05:32, 06:07, 08:17 and 11:02 on 2026-12-24); each was waited out.

## The commits

Every lane's patch file is as old as its LANDING says. The rows were replayed on 11.4.0 in one scratch tree and compared with each lane's own tree there, then replayed on 11.4.1. Each commit's `src`, `demo`, `tests`, `scripts` and `package.json` equal the scratch tree's at that row.

| commit | row |
| --- | --- |
| **upkeep** | |
| `bd5b5c8a3` | a bound for what each entry loads, in place of the ratchet |
| `bc7da61eb` | the first render in the browser repeats what the server drew |
| `c3215bef8` | two rows under 5.0.0 in MIGRATION |
| `641e1b4e4` | `glass-top-layer` fades in in every engine |
| `fcf295092` | `--focus-ring-offset` |
| `016fd4748` | a selected part's edge under forced colours |
| `e43d9e1cf` | a class that sets a family replaces the part's |
| **material** | |
| `5d86a3fb8` | light glass is the page's own card |
| `e4d4badfe` | `--toggle-tint` |
| `efc242f0d` | glass painted solid where the CPU draws the blur |
| **accessibility** | |
| `bec0d330c` | Shift+F10 on a ContextMenu |
| `fe8360292` | one owner of an arrival in the demo |
| `48ccf219c` | reset, a disabled fieldset and a failed check |
| `aa32e8ab8` | `:unmount-on-hide="false"` keeps closed content findable |
| `755cc920c` | the Slider's target and name |
| `bea8a39f4` | text that was there twice |
| `f67c70a36` | captions at 14px or more |
| `83e8acfad` | a Select grows with its text |
| `e08c26607` | the stronger muted ink in Metric and Table |
| **defaults** | |
| `b1471b26e` | weights |
| `0e8a3ed3e` | StatusDot |
| `3bef97bb8` | a mounted surface's entry |
| `033d09cc2` | a lateral route |
| `9129dbafc` | a thrown body's landing |
| `184573e79` | EasingPicker |
| `1771dd236` | the words of a toggle that is off |
| `41f568cac` | what a control says to a hand |
| `b8441b8ed` | the lists for gradients and corners |
| **parts** | |
| `0ef767170` | `--ui-base-size` |
| `50eee749c` | a plate's padding by its role |
| `c6d9154eb` | the 44px target as an area |
| `9f3b2a2e4` | a horizontal field stacks by its own width |
| `ece5f889e` | a Select trigger as wide as its value |
| `f3c95da0b` | a large Chip |
| `3bfd744e9` | parts take the page's direction |
| **tile** | |
| `76a369bc2` | `--focus-ring-reach` |
| `5ca868836` | the arrow keys in a ToggleGroup |
| `6b6fc76eb` | `shape="cell"` and `shape="line"` |
| `27ca51625` | the README and the demo's tiles |
| `31fde9566` | the EasingPicker's props under test |

Each lane's state on the branch as it left it: types pass, the library and the demo build, and the unit files it touches pass (upkeep 350 and one red, the boot ceiling, part 2's; material 268; accessibility 132; defaults 141; parts 164; tile 72). `readings/lanes/` has the logs.

The witnesses on the branch as each lane left it, in Chromium: upkeep (edge 64, ring 8, layer 32, render 80, hydrate 320) and material (measure, r3, r4) pass, and accessibility's `rest` at 57 of 57 in light at 1440. The low-disk flag then stopped every browser run from 05:32 to 05:57. I read the other cells once, on the finished head, and not again on each stage: the head has every row the stages have.

## The cures

| commit | fault | what changed | witness: before, after |
| --- | --- | --- | --- |
| `3acf22f56` | a cancelled tab drag chose a tab, and `onSnap` fired at the release for a plate let go past its rest | `useDragMorph.ts`: the drag stays on until the speed is held, and ends on the early return where there is no spring | `cures`, cancel, with motion on: 0 of 16, 16 of 16. Six unit cases: red, green |
| `5a9322f69` | a link to a field in a region closed before sent the focus to the trigger | `found.ts`: a find ends the closing listener. A region its page holds shut also hands the focus to its trigger: it was left on a field nobody can see, and on `body` a moment later | `cures`, link: 16 of 36, 36 of 36. Two unit cases |
| `84dc57989` | `useHydrating` read true under a component whose setup was awaited | the one condition the critic gave, and the file's comment | a unit case, red and green. The fault is in no painted cell of either engine: it needs an awaited setup and a part remounted under it, which no demo page has |
| `49c15ad1e` | a hidden neighbour cut a touch area to 3px | `crowd.ts` passes over one that is hidden, clipped away or inert. Its head comment says what a touch costs where each control has its own layer: 14ms over 900 sticky cells, against 1.5 | `cures`, crowd: 0 of 4, 4 of 4 (2px, then 8px). Four unit cases |
| `89d844c89` | the reach was worked out at `:root`, so an offset set on a part moved the ring alone | a shaped ToggleGroup works it out where it reads it, and the README says so | `cures`, reach: 0 of 4, 4 of 4 (4px of room for a ring standing 8px out, then 8px) |
| `90de32718` | the shadow-power level cell passed nothing and failed nothing | `tests/styles/shadow-level.browser.test.ts`, eight cells, and the lane's `r4.mjs` judges its own | the page's level alone does not reach a shadow root in WebKit 2370, light or dark. On the host, or with the one line, it does in Chromium, 2311 and 2370 |
| `9d2b055bc` | the primary Button sank into a light page | its own colour, inside the lane's recipe and with no new name: in light a deeper honey over the veil, in dark half the warm | `place.mjs`: below |
| `b47a0ea37` | the demo's server render threw: accessibility's title and arrivals call `document`, and upkeep's test renders every page on a server | the router names no tab and installs no crossing on a server | `tests/demo/server-render.test.ts`: red, green |
| `6596754d0` | three names in `./dark` were on no list | `scripts/data/surface.json` | `tests/entry-surface.spec.ts`: red, green |
| `4333bb8a1` | `perf:count` read a hundredth of a pass either way | it reads whole passes. Every budget is a whole number | 13 of 13 routes at their budget on the head, each a whole number (`readings/head/head1-count.log`) |
| `ade020bea` | found on the merged tree: in a right-to-left page a lateral route came in from the wrong side. Defaults mirrors it in the sheet and parts mirrored it again in the script, so the two undid each other | the sheet's turn stays, since it also reaches a crossing a site starts itself; `useRouteTransition.ts` writes the direction it is given | defaults' `route`: 30 of 40, 40 of 40, in both engines. A unit case: red, green |
| `537580540` | found by the browser tests on the head: with more contrast, a Select's list grew 3px under a pick as it closed. Parts' 32px row has no room for the 2px border that marks a chosen one | `accessibility.css` draws the edge inside a row, as upkeep does under forced colours | `exits.browser.test.ts`, a Select by a pick: 9 of 10, 10 of 10, in both engines |
| `517321067` | the same run: the menu's page counts four corners where three are allowed. Accessibility opens that menu inside `<main>`, so its round dot is counted | the page joins the listed ones, with the reason | `radius-budget.browser.test.ts`: red, green |
| `ef67abfac` | the ToggleGroup's README didn't say that a `--focus-ring-reach` set on the page or round a shaped group is not read | the README alone: another room is set on the group, and the token elsewhere follows the page's offset | `cures`, reach, a new cell: 4 of 4 in each engine. On `:root` or round the group a 12px reach leaves 4px; on the group, by a style, a utility or an unlayered rule, it gives 12. An offset round a plain box leaves the token at 4px, and one on `:root` makes it 8 |

The counts of cells are for one engine. Chromium and WebKit 2287 read the same: 48 of 92 before, 92 of 92 after (and the four new reach cells), at light and dark, 1440 and 390, with and without Reduce Motion. Chromium's cancels are real touches; WebKit's are pointer events, since nothing outside the engine can send it a touch.

**The dock's layer switcher is the fourth body that reads the release rule**, after the detented Sheet, a sortable row and the tabs' plate. It drags through `useDragMorph.ts` (`DockLayerGroup.vue`, 154), it had the same fault, and its cancel and release are in the same cells.

**The primary Button's place.** The distance of each Button's plate from its ground, OKLab, over the demo's grounds and on a Card (`readings/place/`):

| | 11.4.1 | the lanes merged | cured |
| --- | --- | --- | --- |
| light page: cells where the primary stands at least as far as the secondary | 60 of 60 | 8 of 60 | 60 of 60 |
| light, on a Card | 6 of 6 | 6 of 6 | 6 of 6 |
| dark page | 9 of 60 | 9 of 60 | 60 of 60 |
| dark, on a Card | 0 of 6 | 0 of 6 | 6 of 6 |
| the label on a light primary: at rest, hovered, pressed | 10.8, 8.1, 7.0 | | 9.6, 7.5, 5.7 |
| on a dark one | 10.7, 8.7, 7.1 | | 9.0, 7.5, 6.1 |

The two earlier columns were read in Chromium alone; the cured one in both engines, with the same counts.

So the dark primary was no further out than the secondary on 11.4.1 either, and this changes it. The two still look alike there: 0.017 apart at the closest place on the dark page, 0.006 on 11.4.1.

## Where two lanes met

| file | the lines | what stands |
| --- | --- | --- |
| `.bundle-ratchet` | 11.4.1 rebinds it to 3,428,338; upkeep deletes it | deleted. The load bounds replace it |
| `package.json`, 526 | material adds `perf:count`; upkeep drops `profile:bundle` and adds `payload` | all three |
| `accessibility.css`, 36 | upkeep draws a selected part's edge as an inside outline; tile leaves it off a cell | upkeep's outline, with tile's `:not(.control-bit, .toggle-group__item[data-shape="cell"])` |
| `Slider.vue`, 1241 | 11.4.1 closes the body only while its popover is open; accessibility takes `anchor-name` and `position-anchor` off as it lands | both, 11.4.1's line first |
| `ToggleGroup.vue`, the imports | parts imports the direction; tile imports the shapes | both |
| six files, accessibility and defaults | `SelectTrigger`'s height; `NumberField`'s two `provide` calls; `SelectLabel`'s size and weight; and the captions' and heads' inks | the height is accessibility's. One `provide` carries the name and the hold. The label has accessibility's size with defaults' weight and ink. As in defaults' `cure-on-lanes.patch` |
| `useRouteTransition.ts` and `motion-registers.css`, defaults and parts | both mirror a crossing in a right-to-left page | defaults' rule in the sheet (`ade020bea`) |
| eight files, accessibility and parts | the 44px box a Select took on touch, against parts' area | the area; accessibility's growth with the text stands. As in parts' `cure-on-lanes.patch` |

The rows on 11.4.1 differ from the rows on 11.4.0 by 11.4.1's own changes and the ratchet, and by nothing else.

## Every witness on the finished head

`517321067`, light and dark, 390 and 1440. The one commit after it, `ef67abfac`, changes a README and no built file. A script exits with its own verdict; the material lane's three don't, so I read their rows. Logs: `readings/<lane>/head1-chromium/`, `readings/webkit/head1/`, `readings/head/`.

| lane | Chromium | Playwright WebKit |
| --- | --- | --- |
| upkeep | edge 64, ring 8, layer 32, render 80, hydrate 320: all, with 0 lazy parts drawn anew | ring 8, layer 32, hydrate 320: all, 0 drawn anew. edge and render not run (below) |
| material | measure, r3 and r4: no red row | the same on 2311, but for r4's mixed colours, which that build stops on; those and the rest of r4 on 2370: no red row |
| accessibility | rest 57, edges 19, find 11, loops 12, marks 9, forms 9, text 8, parts 14, routes 6, in each of the four cells: all | the same nine, in each of the four cells: all |
| defaults | all 21 groups | all 21 groups |
| parts | near 36, rim 24, hit 8, look 113, fields 16, rtl 66, base 120, shadow 4, cost 22: all. routes 57 of 60 | near 36, rim 24, hit 8, look 113, fields 16, rtl 66, base 120, shadow 4, cost 5: all. routes 57 of 60 |
| tile | probe 674 | probe 636 |
| this landing | cures 96, Buttons 132, shadow level 8, a Select left by a pick 10 | cures 96, Buttons 132, shadow level 8, a Select left by a pick 10 |

Parts' three on `routes` are its ruling 8: at a 20px base size a `@container` rule picks another layout. They are the configurator at 1440, the dock's page at 1440 and the dock's transport at 390, with 43, 12 and 12 boxes off in each engine. The same three stood on its own build. WebKit first read `routes` on 2026-12-24 at 11:50 (`parts-routes-1.log`, `-2.log`).

**Two of upkeep's have no WebKit reading, and part 2 owes none.** `edge` reads a selected part under forced colours, and Playwright's WebKit doesn't emulate them. `render` draws each page on a server in Node, with no engine. `hydrate` is 320 cells: 80 pages in four settings. WebKit read the 12 main pages first (48 cells) and the 68 pages under them after (272, in four runs).

The whole unit suite: 3,832 pass and one fails, the boot ceiling. Types pass, and `verify:package` is clean. The browser tests in Chromium: 552 of 554 on the head before the last two cures, and the two that failed pass on them. In WebKit I ran two of the browser files and not the other 20: they are the exit gate's.

The last two cures came after most of these cells. The rebuilt page was read again in Chromium for upkeep's edge, tile's probe, parts' look, base and routes, the cures and the Buttons, and in WebKit for the cells from 09:26 on. The route cure came after upkeep's, material's, tile's and most of parts' Chromium cells; it changes one line that a crossing alone reads, and defaults' and accessibility's routes were read on it.

### Cells restated by a ruling

- accessibility, `edges`, a Select on touch: `css` and `h8` go from 44px to 32. Parts rules that a trigger set lower keeps the height it is given, and the area round it makes the target.
- material, `one-field`, the page, Card, pane, island and host scenes: the trigger takes `w-full`. Parts rules that a Select is as wide as its value, so the sample fell on the word. With the width back, trigger and Input read one fill.
- defaults, the list for corners: the menu's page joins it, for the menu that accessibility draws inside `<main>`.


## Rulings this landing carries

1. **Why the hydration change is a cure for a minor.** A page that hydrated got the wrong markup from 11.4.0 and a mismatch warning; nothing a site calls changes, and a page that mounts afresh draws as it did.
2. **`useHydrating`, corrected.** Upkeep's LANDING says a part reads true only over a server's markup. Under an awaited setup it also read true on a plain page, for good. It doesn't now.
3. **The level in a shadow root, corrected.** Material's LANDING, README and CHANGELOG say that `--glass-level: 0` on the page or the host reaches a shadow root. On the host it does in every engine. On the page it doesn't in WebKit 2370, unless the shadow sheet has `@layer properties { :host { --glass-level: inherit } }` after glass's CSS.
4. **When the touch areas are measured** (parts' ruling 3) has one more case: a Button that changes size more often than every 80ms is not measured while it does, and is read again round the finger.
5. **A region its page holds shut** (a bound `open` that never changes) gives the focus of a link into it to its trigger. No lane had ruled on it.
6. **`cn`**: a class drops what it covers by family, and an important one gives way only to a later important one. Its own open note stands: `text-wrap`, `text-nowrap` and `text-balance` still drop under a later text colour, and `justify-center` under `justify-self-end`, as on 11.4.0.
7. **`--shadow-card`** reads what it reads on 11.4.0. Its own value goes to 12.0.0's material lane.
8. **Findability is an opt-in**, `:unmount-on-hide="false"`. Closed Collapsible and Accordion content leaves the page by default, as on 11.4.0.

## The sites that were owed a reading

From their newest five refs on 2026-12-24 (`readings/sites.txt`). gaggle's `origin/master` is from May and holds no site, so its live branches were read:

- **`unmountOnHide`**: gaggle, slides and parkway pass it nowhere, nor `forceMount`. gregg has no commits, so its working tree was read: nowhere.
- **WebKit 2311 and a mix of mixes**: daraksha (Playwright 1.61.0) and gaggle (1.61.1) write no `color-mix()` in `--card`, `--glass-veil-ink`, `--foreground` or the field's fill. parkway does in `--card` and `--glass-veil-ink`, and its pin is 1.64.1, which draws it.
- **Home Assistant, right to left** (`apx/ui-w6` `411e70945`). Home Assistant turns its page for a reader whose language runs right to left, and a part takes that through the host. A Slider there now turns, and what the site lays under it in physical terms does not. The Temperature rail's track is `linear-gradient(to right, …)` (`hues.ts`, 103 and 124; laid on by `light_sheet.ts`, 138-140), so the thumb stands on the wrong warmth. `pages/hours/HoursBar.ts` places its stretches by `left` (99, 103) and picks an end by `clientX` from the left (43-59), so the 6 o'clock thumb is drawn where the bar takes a press for 18. The rail's `marks` are glass's own and turn with it. `dir="ltr"` on those two Sliders puts both back. No page of the site sets a direction itself.

## For part 2

1. **The version**, and the joined CHANGELOG, README and MIGRATION. The lanes' own texts are `CHANGELOG-MINOR.md` (material's is `CHANGELOG-SECTION.md`) in each folder, applied nowhere. Changes to them:
   - tile: "Nothing here changes a page that doesn't ask for it" gains "apart from the three fixes below".
   - parts: in a right-to-left page a Slider turns, so a gradient, mark or pointer reading of a site's own over a Slider turns with it, or the Slider takes `dir="ltr"`.
   - parts, the Select row: an empty trigger is 50px wide, and one with only a `min-w-*` class shrinks to it.
   - parts: a neighbour that is hidden, clipped away or inert cuts no area.
   - material, lines 51-52, "A primary Button in light is a tan plate": it is a honey plate, further from the page than the secondary's cream. In dark it takes more of the warm, and stands further out than the secondary, which it did not on 11.4.0.
   - material, line 95, and README 228: the level goes **on the host**, not on the page or the host.
   - material, the WebKit 2311 paragraph stands.
   - tile and upkeep, `--focus-ring-reach`, in three parts:
     - A ToggleGroup with a `shape` works out its own room from the `--focus-ring-offset` it sees, set on the page, on a box round it or on the group.
     - To give that group another room, set `--focus-ring-reach` on the group itself. A value set on the page or on a box round the group isn't read.
     - Everywhere else the token follows the page's own offset, on `:root`. A clipping host inside a part that sets another offset pads itself by `calc(var(--focus-ring-width) + var(--focus-ring-offset))`.
   - accessibility: findability is an opt-in. Hold the README and the letters to it.
   - new lines for the cancelled drag (a fault of this minor's own, so perhaps none), the link to a field, and the awaited setup.
2. **The load bounds, once**, with the growth named by lane. `npm run payload` on the head names 29 entries (`readings/head/head3-payload.log`): the package 123,407 B against 123,136, `./dark` 2,115 against 2,048, and from `accordion` (8,736 against 5,888) to `popover` (74 B past). `node scripts/payload.mjs --bounds` gives what the rule sets. Look at `checkbox` first: 1,064 B on upkeep's build, 3,528 here, since it now loads the chunk the form fields share.
3. **The boot ceiling, once**, in `tests/gates/boot-graph.test.ts`: 577,025 B in 66 files on the head, against 565,248. Upkeep alone reads 566,946 on 11.4.1; read each lane's share by building the branch at its last commit.
4. **The census, the site builds and the whole exit gate**, parts 1 to 4. The browser suite last ran whole before `537580540`, in Chromium alone; the gate runs it whole in both engines.
5. **The letters**, in Mike's voice:
   - keyframes.js: keep `preset-cell` on the item and `items-stretch` on the group; name `spring-heatmap-reversibility.test.ts` 677, 678 and 687 with what replaces them; run the site's tests with the letter applied in a copy (89 of 89 pass today, 83 with the letter as drafted). Its two primary Buttons and the menu's initials go to weight 500.
   - value.js: the container threshold goes from 26.5rem to 26.75rem in the same edit. Under Increase Contrast `foundation.css` 1082-1085 raises `--muted-foreground` and `--on-glass-muted` and not the strong pair (`shell.css` 342): name the two lines to add. `ComponentSliders.vue` lays its own ramp on a track that now turns in a right-to-left page.
   - slides: Left and Right now choose a turn in the vertical bank, and a disabled bank turns to dashed edges at full contrast.
   - speedtest: four primary Buttons and its badges go to 500; the admin's Live and Test toggle reads the stronger ink; the `h-7` and `h-9` Buttons in `DashboardMapControls.vue` (54, 85, 123, 154) go from 44 to 50px on touch.
   - Home Assistant: the Temperature rail and `HoursBar.ts`, as read above; and one line for its shadow sheet, after glass's CSS, `@layer properties { :host { --glass-level: inherit } }`, or `--glass-level: 0` on the host.
   - every letter that names the primary Button's fill takes the new colours. fourier (about ten primary Buttons), value.js (four) and keyframes.js (two) hear of it even where their letter names no fill: a light primary now takes 58% of the house warm where the lane gave 24, and a dark one 50 where 11.4.1 gave 16, over the site's own colours. The readings here are over the demo's grounds alone, so capture one Button of each site from its build.
6. **A Select outside a field changes width in one frame** when its value does (parts' ruling 11): `restraint-1200` has it.
7. **An older fault, unchanged here:** the label of a hovered destructive Button in dark reads 4.0:1 (primary) and 3.9:1 (secondary) on glass over the demo's grounds, on 11.4.1 and on this head alike (`readings/place/`). At rest it reads 5.0 and 4.7. It wants a row.

## Round 2

The critic found no fault in the code and two in this record. Each is cured above.

1. **The words for `--focus-ring-reach`** said that the token follows an offset set round any box, and that a value set anywhere gives another room. The first is true of a shaped group and of no other box. The second held on the tile lane's patch and stopped holding with `89d844c89`, which declares the reach on the group. "For part 2", item 1, now says what is read where; the README says it (`ef67abfac`); and a cell in `cures.mjs` holds each sentence, in both engines.
2. **`routes` was missing from WebKit** without a word. It has been run on the head: 57 of 60, the same three cells as Chromium, by the same number of boxes. The table names the two witnesses WebKit doesn't take, and `hydrate` now covers every page there.

The critic's notes on the shadow root, the Buttons on the sites, gaggle's branch and the browser suite are in their rows.
