# The sites for part 1's five lanes, as the rulings correct them

For part 2, which writes the 11.4.0 letters. Part 1 writes none. Each lane's SITES.md holds its
reading of every consumer and its notes and letters; this file names each one as read at this
landing and gives every correction its ruling makes, or that a fix built here makes. A site's
11.4.0 letter is one letter, built from the notes of every lane that reaches it, and three rules
hold across them, two from the rulings and one from the landing's critic:

1. **The keyframes.js floor goes first** (BM-3's ruling). glass 11.4.0's peer is
   `@mkbabb/keyframes.js ^6.6.1`, and npm refuses it where a site pins below. Every site's
   letter opens with its own pin and how to move it, as BM-3's letters already do per site
   (atlas, value.js, fourier, daraksha, gaggle, Home Assistant, the invitation; keyframes.js is
   the package itself).
2. **The veil's footprint is named as the largest change a phone sees** (BM-6's ruling,
   question 9): seated on the plate, the frost around a small Dialog is the plate plus a 7rem
   ramp, so at 390 the words 24 to 80 px above a default Dialog read 4.07 of their bare
   sharpness of 7.79, where 11.3.0's 26rem square read 0.04. Every letter to a site that opens
   a modal Dialog says so, with question 9's default (the plate's own size).
3. **The boot's extra script is named where the aurora's still ground draws at boot** (the
   landing critic's first note, taken in round 2). keyframes.js 6.6.1 pins value.js 4.3.0,
   whose colour conversions share a module with its CSS colour reader, so a page that draws
   the aurora's still ground at boot loads about 44 KB more script there (the demo's eager
   graph 517,246 B to 562,544). Part 2 reads each site at its origin/master for an aurora
   mounted at boot, and its letter names the cost with the owner's default (LANDING.md, the
   question under "The landing"): ship it, and a value.js leaf for the conversions as the
   next row.

## The lanes' sites, as read here

| Lane | File | sha256 (first 16) | Written |
| --- | --- | --- | --- |
| The carousel rows | `BL/design/rows-1140/SITES.md` | `f8e88c1c3780e142` | 2026-12-15 19:00 |
| BM-3 | `BM/build/bm-3/SITES.md` | `20d463de150bdc75` | 2026-12-15 18:27 |
| BM-13 | `BM/build/bm-13/SITES.md` | `5eefde0ad1aa2a4c` | 2026-12-05 23:51 |
| BM-5 | `BM/build/bm-5/SITES.md` | `e628d17454a2f8c0` | 2026-12-15 23:44 |
| BM-6 | `BM/build/bm-6/SITES.md` | `b43c36eda6bb4212` | 2026-12-16 00:29 |

Each was read in full at this landing. Each read its sites at the refs it names; part 2 reads
each site again at its own origin/master before a letter goes.

## The carousel rows

The ruling corrects no site line. Two fixes built here change what two notes say, and the
round 3 critic's second note, which the ruling does not take up, corrects the invitation's
row. Part 2 takes all three:

- **The lift (the ruling's B1).** sci-report's letter says the caption and dots change "when
  the finger lifts". They now change at the lift of the finger that came down on the deck,
  inside a component's open shadow root too; the home deck's dashboards mount none, so the
  letter needs no new sentence.
- **`moving` under Reduce Motion (the critic's note the ruling takes).** sci-report's letter
  offers `v-slot="{ active, moving }"`. Under Reduce Motion `moving` now rises at the press,
  so `active && !moving` starts a dashboard once a press lands, in both modes, and from round
  2 also when a second press comes while the first one's slide settles.
- **The invitation's served line moved.** Read again here with `git log` only: `refine` is
  `c7fa8a1` (2026-12-15 23:03), which merges `extras-1214` and is the line served since the
  owner's word of 23:00. `src/rsvp-on.ts` turns the RSVP card off, so the RSVP choices and
  fields are not on a guest's screen. The RSVP form pins `--ui-scale: 1` on itself
  (`src/styles.css:2246`), so its fields' side padding does not change in any case. In the
  row and the letter: drop the RSVP form's padding and note figures and the RSVP choices'
  heights; keep the icons (24 px to 20) and a Button's side padding (26 px to 21); and point
  the ask at Home's buttons and the Extras viewer's buttons. The Extras viewer is the
  invitation's own scroll row, not glass's Carousel, and its page imports no Card sheet, so
  the Card rows still do not reach a guest. It pins glass 11.2.2 exactly, so nothing reaches
  a guest until it moves.

## BM-3

The ruling: the peer bump needs every site's pin, so the letters say it first (rule 1 above).
Its letters already lead with it; in a combined letter it stays first. B9 and B10 change no
site line: no site mounts `playSpring` yet (BM-4 and BM-11's settles are its first readers),
and daraksha's letter, which offers it, may add that a settle keeps its end on a hidden part
and that a part with its own transition on the property rests where the settle left it. From
round 2 that holds under Reduce Motion too: a fade stopped while its part is off the page
keeps the opacity it had reached, and a `stop()` after it lands changes nothing.

## BM-13

No ruling; its SITES stands (slides and fourier). Its sites are read at 2026-12-05's refs;
part 2 reads them again.

## BM-5

**Item 1 of the list at the top** (line 7) gives a key step's glide as "about a third of a
second", 11.3.0's present clock. With BM-3 in the same release the present spring runs 200 ms,
so it reads "over 200 ms", as BM-3's own letters say of the present clock.

The ruling's second item restates the six texts that said the readout "stays inside" the
slider; three are in SITES.md:

- **Item 5 of the list at the top** (line 11). Read: "5. With `valueText`, a held or
  Tab-focused slider says its value in a small capsule above the end being changed. Where it
  fits the slider it rides the end inside the slider's own box, so at the minimum and the
  maximum it stops at the band's end. A capsule wider than its slider stands centred on the
  slider, held inside the slider's row and the screen, so it never runs off the screen. It
  fades in from 0.9 and fades out."
- **The header** (line 3): "the readout stays inside the slider's own box" becomes "the
  readout stays on the screen: inside the slider's own box where it fits, centred on the
  slider and held inside its row where it is wider".
- **keyframes' note and letter** (lines 102 and 114): "Each capsule stays inside its slider's
  width, so a long text at an end … stops at the band's end" and "kept inside the slider's
  width, so "500 milliseconds" at either end stays on a phone's screen" become "Each capsule
  rides inside its slider's width where it fits; one wider than its slider stands centred on
  it, held inside the slider's row and the screen, so "500 milliseconds" at either end stays
  on a phone's screen." value.js's direction slider (line 45), "inside the slider's width",
  and atlas's RangeFacet (line 22), "inside the facet's own width", take the same words.
- **atlas's top-edge line** (the round 4 critic's note, which the ruling does not take up).
  SITES says a facet near the Filters body's top edge has its growth "cut at the edge, because
  the body's mask paints only inside the body". That holds while `data-more-below` puts the
  mask on; without it the body is a plain port and the growth shows past its top edge. The
  atlas letter says it for the masked body only.

**The slider's row** (round 2's cure of the landing critic's third item). In each text above,
"the slider's row" is the nearest box round the slider with room for the capsule on the screen:
a slider in a card narrower than its capsule lends the capsule the row of cards, so it stays on
the screen. The texts stand as written.

**A slider the screen's edge cuts** (round 3's cure of the landing critic's round 2 item). Where
a held slider sits in a card that peeks past the screen's edge (a row that scrolls across, or a
page that clips its overflow), its capsule now stops at the screen's edge, where it ran off the
screen by the slider's cut part before. A capsule narrower than its slider stops there too, so
over a cut end it stands beside the thumb rather than above it. The texts above hold as written.
At their origin/master the sites that give a slider `valueText` are keyframes.js's timeline and
scrub, fourier's timelines, daraksha's docks, value.js's component sliders and sci-report's
census brush (the landing critic's `git grep`; their layouts are not read here). Part 2 reads
each when it reads the site, and a letter names the change only where such a slider can sit
past the screen's edge.

The ruling's notes change no site line: `portClip`'s skip of a `display: contents` or inline
ancestor reaches no site, since no site's template pairs either with an overflow (the critic's
read), and the press plate's 200 ms clock is named in no letter.

## BM-6

The ruling's notes: the column rule as the README states it, and question 9 in the letters.

- **The column.** Where a letter or the table says "a head row in the slot makes the panel a
  column", it reads: anything in `#fullscreen-chrome` other than a positioned
  `data-part="trigger"` makes the expanded panel a column, a site's own untagged close button
  included. No site fills the slot (the table's own reading), so no letter gains a sentence.
- **Question 9** (rule 2 above). Each letter to a site whose pages open a centred modal Dialog
  (BM-6's table: atlas, value.js, keyframes, fourier, daraksha, the invitation's admin) names
  the veil's footprint around a small Dialog on a phone as the largest change a phone sees.
- **The veil's seat on a resize**, built here, makes true the atlas letter's "The command
  palette's frost sits on the palette" through a change of the window's size as well. No
  sentence changes.
