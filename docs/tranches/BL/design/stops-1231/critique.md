
## Round 1

31 December 2026, 10:17 EST. Critic seat, claude-opus-5-6. Verdict: holds after fixes. Two block.

`stops.patch` applies whole to release/11.5.0's files at `2cf870eca`. The page was built from that tree (`crit/build.mjs`) and read once in Chromium's GPU lane (`crit/look.mjs`, output in `crit/look.log`, pictures in `shots/crit/`).

### Blocks

1. **On a touch screen, a tap on the dot next to the value does nothing.** At 5 of 12, a tap on the centre of the sixth dot leaves 5, and so does a tap on the fourth. From 1, a tap on the second leaves 1. All three sizes do it; two dots away works (`crit/look.log`, the `tap stop` lines). The thumb's touch target is 44px (`src/components/slider/styles.css`, `--slider-target-floor`), so it reaches 22px or more toward the next dot, and the dots stand 14, 20 and 26px apart. `onPress` in `Slider.vue` hands such a tap to the thumb, which takes no value. "Colors 5" to 6 is this tap. With stops, a tap that ends without a slide should go to the track at the finger's point; a drag from the same place should keep its grab.
2. **Words of ordinary length print over each other at the default spacing.** "Elementary", "Middle school", "High" overlap by 36px (`shots/crit/crit-390.png`, sixth slider). By the font's widths "Elementary", "Middle", "High" overlap by 12px too, because the first word starts at the band's end and runs toward the second. In production nothing guards it, and the development warning reads once, at mount (`warnWords`), so a row that narrows later says nothing. No two words should ever be drawn over each other, at any width: wrap a word inside its share, widen the stops to the words, or leave out a word that does not fit.

### Holds

- Light and dark at 1440 and 390: thicker, shorter, dots readable on both sides of the value, one flat fill, no shadow. The Chip's minus, tick and plus are told apart by shape.
- The cap sits on its stop to 0.01px in eight sliders: whole, tenths, quarters below zero, inverted, right to left, marks, a range over a full row.
- 0 to 1.5 by 0.1 draws 16 stops, and keys go 0.3, 0.4, 0.5. Arrow keys turn with right to left and with `inverted`.
- A count changed 12, 5, 3, 12 ends at 108, 68 and 248px with the right dots, and the page gains no sideways scroll.
- Held by touch with five words: the ground grows, the words stay clear and in place, and the value moves a stop at a time.
- The accessibility tree reads a button "Schools", pressed mixed, true and false. The Chip is 116.28px wide in all three.
- Forced colours: dots, marks and the three signs stay.

### Notes

- Under forced colours "all" has an edge and "some" has none, so "some" looks nearer to off; the minus alone parts them (`shots/crit/forced.png`).
- `max-inline-size: 100%` sits outside every layer, so a site's `max-w-*` class on the Slider stops working once stops are on. At 12.0.0 that reaches sliders that never asked. The migration should say so, or the rule should yield.
- With `min` finer than `step` (0.25 by 0.5) `resolveStops` puts the first stop at 0.3, by the code; not run.

### Not read

A dot's colour between its two inks, a press followed at once by a drag, the frames of a changed count, a count changed while held, a vertical Slider, touch in WebKit, and any screen reader.

## Round 2

31 December 2026, 11:30 EST. Critic seat, claude-opus-5-6. Verdict: clean. Both blocks are cured and nothing new blocks.

`stops.patch` applies whole to release/11.5.0 at `5e6dfe3a9`. The page was built from that tree and read once at 390 by touch in Chromium's GPU lane (`crit/round2.mjs`, output in `crit/round2.log`, pictures `shots/crit/round2-390.png`, `agree-2.png`, `forced-chip-2.png`). The build seat's 1440 and 390 pages were looked at in light and dark.

### The two cures

1. **A tap takes the dot it lands on.** The neighbour is taken at md, on a range by the nearer end, upright, right to left, inverted, by tenths, by quarters and with marks. A finger rested 700 ms takes it too. On the range each tap commits once. Two taps 60 ms apart end on the second. A disabled Slider takes nothing.
2. **No two words meet.** "Elementary", "Middle school", "High" stand 12.3 px or more apart. Words changed for longer ones, a count cut from 5 to 3, and a Slider first shown late are each laid out again, 12 px or more apart, and the page stays 390 wide.

A count cut from 12 to 5 under a held finger ends at 108 px with 5 dots and the view closed. Under forced colours some and all have the same edge and none has no edge.

### Notes

- **The value's own word can be the one left out.** At 390, "Strongly disagree" to "Strongly agree" shows the first, third and fifth. With the value on "Disagree" no word is lit (`agree-2.png`); it is said only while the Slider is held. A site with such words should print the value beside the Slider, or glass could keep the value's word and drop its neighbours. CHANGELOG.md says words are left out, but not that the value's can be.
- One word wider than its whole row runs past the band's far end: 55 px, for a word of 62 letters.
- By the code, new words change the band's length in one frame: only a changed count sets `data-recut` (`Slider.vue`, the watch on `stopList`). Not filmed.

### Not read

WebKit by this seat (the build seat's `gates/taps-webkit.log` has the taps), the mouse with a finger at once, any screen reader, and the unit tests on this head.
