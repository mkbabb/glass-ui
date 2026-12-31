# Stops: a Slider that shows its stops, and a Chip that says some

31 December 2026, 08:06 EST. Design seat, claude-fable-5-2. Nothing is built and no browser was started. Each number is a sum from `python3 -I figure.py`, which also draws the figure. Lines under `src/` are release/11.5.0's head, `6fa4f4390` (`git -C /Users/mkbabb/Programming/.glass-release-1150 show 6fa4f4390:src/<path>`), and `S/` is `components/slider/`, which has no README; the head is `88d748fe6` since, with none of the files cited here changed (`git diff --stat 6fa4f4390 88d748fe6`). `BM/` and `BL/` are in `docs/tranches/`; `O/` is `/Users/mkbabb/Programming/sci-report/atlas/docs/tranches/U/design/owner-1230/`; SURFACES.md is `~/.dev-logs/glass-studies-1230/SURFACES.md`. B22 is the 4 December design this replaces, `BM/design/b22/discrete-slider/DESIGN.md`.

![Today's Slider beside one with stops, the three sizes, words, the held view, and the Chip's three signs, in light and in dark](figure.svg)

Drawn from the token values, one unit a CSS pixel. It is not a picture of the build.

## 1 The Slider with `stops`

A thicker band, a length set by its stops, a dot at every stop, and a fill that rests only on a stop. All else is the Slider's own.

| px | sm | md | lg | |
|---|---|---|---|---|
| band today | 12 | 20 | 28 | `styles/tokens/sizing.css:327-331` |
| band with stops | 20 | 28 | 36 | today's plus `--slider-expand-outset`, 8 |
| dot | 4 | 6 | 8 | md's is `--value-mark-size` |
| a stop every | 14 | 20 | 26 | half the band plus a dot |
| long at 5, 12, 16 stops | 76, 174, 230 | 108, 248, 328 | 140, 322, 426 | `H + (n − 1) · pitch` |
| held | 36 | 44 | 52 | its ground 8 out, as today (`S/styles.css:640-659`) |

- **Where.** Stop *k* of *n* is centred `H/2 + k·(W − H)/(n − 1)` along the band, the centre of the fill's cap at that value (`S/styles.css:266-271`). So cap and stop share a centre at every value, and the next dot stands half a dot off the cap. Right to left, inverted and vertical turn the stops as they turn today's marks.
- **How long.** `inline-size: H + (n − 1)·pitch`, `max-inline-size: 100%`; a site may set `--slider-stop-pitch`. In a narrower row the stops close up, and closer than half the band plus half a dot (12, 17, 22), where a dot would touch the cap, no dot is drawn (a `clamp()` on the root's own container, `S/styles.css:297`; B22 §2). Sixteen stops at md are 328 in the 326 of a 390 px phone's card.
- **Two inks.** Ahead of the value a dot is `--foreground`, as today's marks are (`S/styles.css:336-342`): 5.1 to 1 on the light track and 5.0 on a card, 11.0 and 7.1 in dark. On the fill it is the page's colour at 64%: 7.5 and 4.5, or 3.3 and 4.4 on SURFACES.md's bronze and amber. The stop under the cap keeps its dot, so the light dots count the value; a knob covers its own. A site with a pale fill sets `--slider-stop-passed`.
- **Passing.** A dot's colour runs between the two inks over `--duration-fast` (200 ms, 150 under Reduce Motion: `styles/tokens/scheme-motion.css:101, 275`), one declaration both ways.
- **Travel.** Today a dragged value lands in one frame (`S/styles.css:288-289`), and with stops that frame is a whole stop. So `[data-stops]` takes the spring's length as `[data-travel]` does (`:332-334`, `:1054-1067`), and the cap travels to each stop crossed (BM's choice 22 B, `BM/waves/BM-14.md:18`).
- **Held.** The expanded view is unchanged. The dots stay on the band and do not grow.
- **A changed count.** The box takes its new length in one frame, before a grow and after a shrink, and the painted end rides the ground's `clip-path` for 200 ms (B22 §4).
- **Forced colours.** A dot is `CanvasText` ahead and `HighlightText` on the fill.

## 2 The prop, the threshold, and what a stop carries

| `stops` | |
|---|---|
| unset, `false` | today's Slider. The default in every 11.x |
| `"auto"` | stops where the Slider is a scrubber, `step` cuts its range into whole steps, and it has 16 stops or fewer. **12.0.0's default** |
| `true` | stops whatever the count |
| `"fill"` | stops spread over its row's whole length: atlas's question (`BM/answers/atlas-2026-11-27.md:12`), answered yes |

The count is `(max − min)/step + 1`, rounded within 1e-6, since 0 to 1.5 by 0.1 gives 15.000000000000002. Sixteen fits a phone's card at md and takes in color's two counts, 12 and 16. A spectrum never takes the form, and `marks` draws nothing on a Slider with stops.

- **`#stop="{ value, index, passed, current }"`, a mark in the dot's seat** (/eddiediff's G2, `O/eddiediff/PLAN.md:156`). The seat is 12, 16 or 20 px, and a stop then comes every 22, 30 or 38. Glass sets `color` to the dot's ink, so a mark drawn in `currentColor` changes as a dot does.
- **`#word="{ value, index, current }"`, a word under the stop.** 14 px (`--type-caption`), one line, `--muted-foreground`: 5.2 to 1 on the page and 5.1 on a card, 7.7 and 5.4 in dark. The value's word is `--foreground`, a stroke heavier at the same width (`components/toggle-group/styles.css:91, 195`). Each is centred on its stop, the first and last flush with the band's ends, 14 px under the band and so 6 clear of the grown ground. The row lies in the root's block-end padding, because the floating body lies on the root's content box (`S/Slider.vue:1045-1051`). With words a stop comes every 4.5rem: three stops are 172 px, five 316. A slot that renders nothing leaves its stop bare. In development glass warns when `#word` has no `valueText` beside it. With every word drawn no readout shows while held (`S/styles.css:893-905`).
- **No two words meet** (round 2). Glass reads the words' widths and stands the stops as far apart as the widest pair needs to be 12 px clear, never under 4.5rem. In a narrower row, at a site's own `--slider-stop-pitch` or with `"fill"` they may close to 8. Closer than that it keeps every second word, or every third, and so on, with the last always, and says the value over the Slider while it is held. The set follows the row's width and not the value, so no word comes or goes under a drag. A word that goes leaves in one frame, since its neighbour is by then too near; one that comes back fades in.
- **A tap is the band's** (round 2). A thumb's touch target is 44 px and a stop comes every 14, 20 or 26, so with stops a tap goes to the band at the finger's point. A slide keeps its grab.

## 3 The Chip that says some

- **Value.** A selectable Chip's `modelValue` takes `"indeterminate"`, the Checkbox's third value (`components/_shared/selection.ts:12`), and its button says `aria-pressed="mixed"` and `data-state="indeterminate"`. reka's Toggle writes `aria-pressed` from a boolean (`components/chip/Chip.vue:98-113`), so the Chip writes it itself. A press on some emits `true`. Only the site sets some.
- **Sign.** A new prop, `sign`, gives a selectable Chip a leading seat 1.15em wide, 16 px at md, that is never empty: a plus for none of its group, a minus for some, a tick for all, a 2.25 line in the word's ink, `aria-hidden` (/eddiediff's G3, `PLAN.md:157`; `O/LANGUAGE.md:136`). So the word and the Chip's width never move. The types refuse `"indeterminate"` without `sign` (`components/chip/types.ts:27-35`).
- **Looks.** None is the Chip at rest. Some and all are the chosen Chip's band and ink (`styles/glass/glass-chip.css:59-66`), told apart by the sign's shape. No colour, ring or edge is added (SURFACES.md rule 3), and no half strength, which on atlas means a value not in force (`LANGUAGE.md:369`). The minus and the tick read 11.1 to 1 on the light band and 7.3 on the dark, its flood left out of the sum; the plus 5.1 and 5.4 on a card.
- **Change.** The old sign fades as the new one fades in and grows from 0.6, in place, on the clock of the Chip's fill (`glass-chip.css:166-168`). Under Reduce Motion it only fades.
- **Forced colours.** The sign is drawn in `currentColor`, so the three shapes stay. Some takes the 2 px `Highlight` edge that glass gives a pressed part there (`styles/accessibility.css:55-68`), so it stands with all and apart from none.

## 4 What turns it on, and 12.0.0

In 11.x nothing changes until a site writes `stops`, `sign` or `"indeterminate"`. 12.0.0 changes one line: the Slider's default goes from `false` to `"auto"`, and `:stops="false"` keeps a slider as it is. `sign` stays a prop. The sliders that flip are B22's census (its §8), read again then; color's Vividness (16 values, in tenths) and the house's rails are the two to ask.

color writes `stops` in place of `size="lg"`, `:marks` and its 16rem cap (value.js `demo/workbenches/generate/GenerateControls.vue:427-438, 485-487` at `b447e4304`). /eddiediff writes `stops`, `size="lg"`, `#stop` and `--slider-stop-pitch: 2.75rem`, which make 36 by 168 where its drawing has 32 by 176 (`O/eddiediff/eddiediff.html:2269-2315`). atlas's RangeFacet takes `stops="fill"` with `#word`, and keeps its two knobs.

## 5 Gates

Each is one test, run once, at 390, in Chromium unless it names another, through `guarded --exclusive glass`.

1. **Off is off** (unit, no browser). Without `stops` a Slider writes no `data-stops` and no stop node, without `sign` a Chip has no seat, and `tests/components/slider.contract.test.ts` and `chip.contract.test.ts` pass unedited.
2. **Boxes.** At md, 5 stops, 12 stops, and 3 with words are 28 by 108, 248 and 172 to 0.5 px, with 5, 12 and 3 dots of 6 px. The cap is centred on its stop at the first, the fifth and the last. The end words are flush with the band's ends.
3. **Stops.** Two arrow keys, a press on the ninth dot and a touch drag over three stops: every `update:modelValue` is a stop, each gesture ends in one `valueCommit`, and in the drag the fill's transition is the spring's, not 0 s.
4. **Ink.** After one arrow key a dot's colour at the start, the middle and the end is three colours, and three again going back. From computed colours both inks read 3 to 1 or more, in light and in dark.
5. **Held, in WebKit** (`--exclusive webkit`), with words. The band's box is where it was to 0.5 px, its ground is 44 tall and 6 px or more above the words, no dot has moved, and the page's scroll width is the same.
6. **Some.** The accessibility tree gives a button named by its word, pressed mixed. The word's left edge and the Chip's width are the same in the three states. A press on some emits `true` once. Under forced colours the sign is the system's text colour.

**Not read:** what VoiceOver and NVDA say for `aria-pressed="mixed"`; the bytes, which the build prices against `.bundle-ratchet`.

**Decided here, his to turn.** B22 asked him whether a stop the fill has reached still shows (its §9), and his word's cell is empty (`BM/FINAL.md:113`). Here it shows: his words are "its stops shown as dots", BM-14 asks how a dot's ink changes "as the value passes it" (`BM-14.md:19`), the ChatGPT slider he named for the grow keeps them (`BL/design/slider/MEASURE.md:182`), and a site's mark has to read on the fill. `--slider-stop-passed: transparent` hides them again.
