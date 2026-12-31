# Stops, as built

31 December 2026, 11:26 EST. Build seat, claude-opus-5-6, round 2. DESIGN.md is what was built. `stops.patch` is 18 files, 907 lines added and 26 removed. `tools/mkpatch.sh` makes it from release/11.5.0 at `850158320` and applied it to that branch's files at `5e6dfe3a9`. `ready/index.html` is one file that opens by itself: a slider of 5 stops, of 12, of 3 with words, of 3 with longer words and of 4 with marks, each beside today's, and three group Chips in a filter row, in light and in dark. It is a build of the patch. Pictures: `shots/page-1440.png`, `shots/page-390.png`.

## Round 2: the critic's two blocks

1. **A tap on the dot beside the value takes it.** The thumb's touch target is 44 px and the dots stand 14, 20 and 26 apart, so the tap landed on the thumb, and a thumb takes no value from a tap. With stops, `onIntentEnd` in `Slider.vue` now hands a tap to the track at the finger's point (`stopTrack`). A slide from the same dot still takes the thumb by where it was touched. A mouse press past the cap's own edge goes to the track too, since on a touch screen the wide target catches the mouse as well. Read at 5 of 12, at three sizes: a tap on the sixth dot gives 6, on the fourth 4, on the fifth nothing, one commit each, in Chromium (`gates/look.log`) and in WebKit (`gates/taps-webkit.log`). In Chromium a slide of three stops from the sixth dot gives 8. The first cure committed a tap twice, which the browser showed and the unit test did not.
2. **No two words meet.** Glass reads the words' widths and spaces the stops for them, 12 px clear and never under 72 a stop (`wordPitch` in `stops.ts`). In a narrower row they may close to 8, and closer than that it leaves words out evenly, the last always kept (`fitWords`). A `ResizeObserver` on the row and on each word reads again when either changes size. "Elementary", "Middle school", "High" are 268 px long with 12.3 px between the nearest two. Three sets of words, one of them right to left with `"fill"`, were read at 21 row widths from 326 down to 86, just after the frame of each change: the least gap was 8.9 px. The development warning about overlap is gone, since there is nothing left to warn of.

From the critic's notes: some now has the same edge as all under forced colours (`accessibility.css`), by the rule and not by a picture. CHANGELOG.md says that a width class on a Slider with stops does nothing. With 0.25 by 0.5 the first stop is 0.3 because reka rounds every value to the step's decimals (`roundValue` in `reka-ui/dist/Slider/SliderRoot.js`), so the dot is where the Slider rests.

## What is where

| | |
|---|---|
| the stops, `"auto"`'s threshold, the words' spacing | `src/components/slider/stops.ts` |
| the prop, the slots, the tap, the drag's travel, a changed count | `src/components/slider/Slider.vue`, `types.ts` |
| the band, the length, the two inks, the words | `src/components/slider/styles.css`, "THE STOPS" |
| `sign` and `"indeterminate"` | `src/components/chip/Chip.vue`, `types.ts`; `src/styles/glass/glass-chip.css`, "THE SIGN" |
| what a site reads | CHANGELOG.md, README.md, DESIGN.md, `chip/README.md`, and a row on each demo page |

12.0.0's one line is `stops: false` in `Slider.vue`'s defaults, to `"auto"`.

## Gates

All 29 lines of `gates/look.log` pass, in one Chromium run on the GPU lane at 390.

| | | |
|---|---|---|
| 1 | Off is off | Passes, in happy-dom: 21 files, 138 tests, the slider's and the Chip's. `slider.contract.test.ts` is unedited |
| 2 | Boxes | Pass: 28 by 108, 248 and 172; `"fill"`, a row too narrow for dots, right to left and vertical |
| 3 | Stops by key, press and touch | Pass. A stop crossed by a drag travels for 200 ms, not in one frame |
| 4 | A dot's ink | Passes: 26 or 27 colours on the way, each way. Ahead 16.8 to 1 in light and 15.9 in dark, on the fill 7.5 and 4.5. DESIGN.md's figures for the ink ahead are lower |
| 5 | Held, in WebKit with words | Passed in round 1 (`gates/held-webkit.log`) and not run again |
| 6 | Some | Passes: a button named Schools, pressed mixed; the word and the width hold in three states |

A changed count passes as well: the end rides to its new length and the neighbour is held. `vue-tsc -p tsconfig.test.json` gives the same two errors as before, in `FourierField.smoke.test.ts`, which wants a `dist`. In `tests/styles` two tests fail, one for want of a `dist` and one for a docs file this tree does not hold.

## Where the build differs from DESIGN.md

- **Travel is marked at each stop crossed**, by the `data-travel` a key step uses, and `[data-stops]` holds no standing duration (section 1, "Travel"). `translate` is worked out from the row's width, so a standing 200 ms would also have set the fill travelling whenever its row changed width.
- **A press on the band hands reka the grab's offset at once.** reka reads that offset from the thumb at the first move (`reka-ui/dist/Slider/SliderHorizontal.js`, `getValueFromPointerEvent`), when the thumb is still travelling to the press, so by the code a press and a quick drag would land stops away. The code path is the same on today's Slider, which this patch leaves alone.
- **A changed count.** The band's end rides on a layer of its own, since a clip on the track would cut the focus ring, and a shrinking box holds its old length as a margin for 200 ms. The count lands at once on a vertical Slider, with `"fill"`, and while the Slider floats.
- **Words are a horizontal Slider's.** On a vertical one `#word` draws nothing.

## Open

- **A finger that lands while a mouse rests on the Slider** loses its grab as the slide starts (`gates/dbg.log`: `release` right after `grab`). The values and the one commit are right, but the fill jumps from stop to stop. It takes a mouse and a finger at once. Which event ends the grab was not found, and today's Slider was not read for it.
- **Today's Slider has a fault this patch leaves alone.** A press at 80% moved 3 px at once gives 82 and then 20, the value it had (`gates/look.log`, "same press on today's Slider"). With stops it is cured. The cure would serve every Slider, and is a lane of its own.
- In a narrow row the word left out can be the value's own. It is said over the Slider while held, and not at rest.
- What VoiceOver and NVDA say for "mixed", and the bytes each entry gains.
- The wider unit run on the release's new head. No person's finger has used it.
