# sheet-rows: critique

## Round 1 (2026-12-03, independent critic)

Model: claude-opus-5-5 (Opus). I did not write the rows.

**Verdict: does not hold.** G-HS-3 and G-HF-SCROLL-1 hold, each with one item to fix, and can
land alone. MB-08 blocks on three items, each a step or a miss the base does not have:
- the exits gate's press at open plus 120 ms reds in webkit-phone on the cure and not on the base
  (the record's own reading, left open there);
- a rung written while the sheet comes in steps the dim, in Home Assistant's shape, where the
  base glides (both engines);
- a press on the sheet while it comes in steps the dim to the law's floor in one frame, where the
  base holds it (both engines).

The last two come from one cause: the re-cut removes the base's floor, and the script's scrim
that takes over from the slide is the law with no ramp below the lowest rung.

### How it was read

- **Base.** `release/11.2.0` at `d515ec44b` (11.2.0-rc.3), its log read at 08:23 and again at
  11:06: unchanged, the merge of 11.1.4 not landed. My tree `trees/critic1`, a `git archive` of
  it without `docs/`, its own git root, `node_modules` a link to the main checkout's
  (`critic1/setup.sh`):
  - repin-leave's `landing.patch` (sha256 `4e1fb13f2041…5151`), then phone-register's
    `cure.patch` as it stands (`ae79b66d2487…5cdf`, round 4): the base;
  - `rows/g-hs-3.patch` (`21501a5b…b3`), `rows/g-hf-scroll-1.patch` (`146a0be2…74fb`),
    `rows/mb-08.patch` (`d99af1e4…76b3`) each alone on the base, and `cure.patch`
    (`45d4b7a8…7038`), whose tree is `eed2cdf5`, the record's.
- **Apply** (`critic1/apply.sh`, `apply-m953.sh`; `critic1/readings/apply*.log`):
  - the three rows in the orders hs3-wheel-mb08, mb08-wheel-hs3 and wheel-mb08-hs3 each give
    `eed2cdf5`; the second of G-HS-3 and MB-08 needs `-3`, the shared hunk in `onPointerdown`;
  - on rc.3 with the landing form and without phone-register's patch, `cure.patch` applies, and
    phone-register's patch after it gives `eed2cdf5` again, so the two lanes land in either order;
  - on rc.3 alone G-HS-3 applies and the other two and `cure.patch` fail, as LANDING says;
  - on dock-hover's merge tree `953beac7` with phone-register's patch (a throwaway index over
    `merge-r3`'s objects), every row and `cure.patch` apply clean;
  - `slide.patch` fails on the base, as stated.
- **Witness.** `critic1/app/Page.vue`, built at the base and the cure (`critic1/build.sh`), and
  `critic1/probe.mjs`; one browser per run, a context per cell:
  - `head`: a modal bottom sheet at 0.6 whose `DialogHeader` is the region's first child, with
    a title, a `<button>` Clear, a component whose `<button>` sits in its open shadow root, and a
    `div role="button"`;
  - `wheel`: a long page and a non-modal right sheet (`side`) or detented bottom sheet (`det`) at
    1440, opened by a mouse, holding a header, a sideways strip, a list of 40 rows with no
    `overscroll-behavior` of its own, a textarea and a foot; every wheel's `defaultPrevented` is
    read on `window` after the sheet has had it;
  - `ha`: Home Assistant's phone sheet, detents `[0.55, 1]` at 0.55; at frame 6 or 12 of the open
    the host writes `[0.3, 1]` and 0.3, as its `fit()` does; every frame filmed (the scrim's
    computed opacity, the plate's box);
  - `grab`: the same modal sheet as `head`, a mouse press on the title at frame 4, 7 or 12 of the
    open, let go 24 frames later;
  - `rev`: a close reversed 8 frames in, a close 5 frames into the open, a close at rest.
  Chromium 149 (`head-chromium.json`, `wheel-chromium.json` with `ha` and `rev`,
  `grab-chromium.json`) and WebKit 26.5 (`all-webkit.json`, `grab-webkit.json`,
  `rest-webkit.json`), light and dark, Reduce Motion where a motion is read, 320, 390 and 1440.
  The film samples each frame at the start of its callback; the sample taken in the same
  callback as a scripted step reads the style before Vue's render and is not what is painted, so
  each step is read from the frame before it to the frame after it.
- **The guard.** My first WebKit run waited about an hour for the WebKit lock and was stopped by
  the guard at its 30 minute limit (`KILLED: timeout after 30 min`) after 62 of its cells; its
  file holds those 62. It was not run again. A second run, of the cells it had not reached (the
  grab cells, the cure's HA and reverse cells), ran whole.
- **Units** (`critic1/unit.sh`, `tests/components/sheet` and `tests/components/dialog`, two
  workers): the cure 21 files and 137 tests, all passed. The base failed 4 in
  `modal-root-lock.test.ts` (a 10 s timeout at a load near 30, then its knock-ons); alone it
  passes 7 of 7, so I read it as load on the base's spring close, which runs on real time in
  happy-dom where the cure's slide lands at once.
- **Consumers**, read from git only: atlas at `u/o45-atlas` (`ed1c6ea`), Home Assistant at its
  `master` (`802bc318a`), value.js, keyframes.js and daraksha at `origin/master`.

### Blocking

**B1. MB-08: the exits gate's press at open plus 120 ms reds in WebKit on the cure.** The record
reads it in three turns each: the base green 3 of 3, the cure red at t1 (18 of 20) and t3 (8 of
20). Its own reading puts the cause in the patch: the press lands on the ✕, and WebKit hit-tests
the click that follows against the compositor slide where it has moved, 2 to 11 px on. A release
gate cell the base passes and the cure fails is the patch's, and the record leaves it open. I did
not run the gate again: the WebKit lock was held by other seats for most of the round.

The press on the ✕ is a control's press, so the engine returns before `takeOver()` and the slide
runs on under it. Of the record's two ways, holding the slide still under a press on the sheet
(and leaving the press to the control) is the one that answers the gate. It must not take the
script's scrim as it stands (B3).

**B2. MB-08: a rung written while the sheet comes in steps the dim, where the base glides.** rc.3
carries the phone lane's eighth-round floor: a lower rung lowers the scrim's floor on a spring, so
the dim goes on without a step. The re-cut removes the floor whole and keeps the slide's re-aim,
whose scrim ramps against the new, lower rung from the frame of the write. Home Assistant's
phone sheet writes its ladder from a `ResizeObserver` and a `MutationObserver` on its body
(`frontend/src/tiles/sheet.ts` 173 to 190 and 256 to 274), so a body whose content arrives or
grows during the open writes it then.

The scrim's largest change in one painted frame, two runs each:

| engine | cell | base | cure |
| --- | --- | --- | --- |
| Chromium | no write | 0.027, 0.027 | 0.022, 0.035 |
| Chromium | write at frame 6 | 0.036, 0.035 | 0.036, 0.052 |
| Chromium | write at frame 12 | 0.042, 0.042 | **0.124, 0.113** (0.107 to 0.230, 0.108 to 0.221) |
| WebKit | no write | 0.046, 0.079 | 0.049, 0.049 |
| WebKit | write at frame 6 | 0.042, 0.043 | **0.255, 0.248** (0.146 to 0.400); a second run 0.192, 0.187 |
| WebKit | write at frame 6, dark | 0.042, 0.049 | 0.189, 0.187 |
| WebKit | write at frame 6, Reduce Motion | 0.072, 0.072 | 0.054, 0.052 |

The cure's box holds its place through the write (its top moves no more than the open does),
where the base's top moves 40 px in Chromium's write frame against 25 on an open without one;
on the cure the dim is what steps. The record calls this the phone
lane's limit 29 and leaves it, and SITES tells Home Assistant "That step is ours to fix, and it
is not fixed yet". The phone lane's eighth-round critic asked that 11.2.0 cure it rather than
state it, and this round's base already has no such step. A re-cut that removes a cure the base
carries cannot land under "nothing changes instantly". Cure: the re-aimed slide's scrim starts
from the floor the running leg used and lowers it on the leg's clock (or the floor spring stays,
fed by the slide), and the HA cells above read no step past the base's in both engines.

**B3. MB-08: a press on the sheet while it comes in steps the dim to the law's floor.** A press
that starts a drag during the open calls `takeOver()`: the slide's animations are cancelled and
the box goes back to the script, whose scrim is `scrimDetentOpacity(t)`, the law, with no ramp
below the lowest rung. Caught low, the dim goes from the slide's ramp (near 0) to 0.28 or more in
one frame. The base holds the dim, since its floor is the ramp's.

A mouse press on the title (the header's bare surface, a drag handle), the dim from the frame
before the press to the frame after:

| engine | press at | base | cure |
| --- | --- | --- | --- |
| Chromium | frame 4 | 0.055 to 0.055, 0.051 to 0.051 | **0 to 0.280, 0 to 0.282** |
| Chromium | frame 7 | held (0.372, 0.321) | **0.014 to 0.295, 0.015 to 0.295** |
| Chromium | frame 7, dark | held (0.238, 0.243) | **0.030 to 0.303, 0.057 to 0.316** |
| Chromium | frame 12 | held (0.537, 0.523) | 0.238 to 0.379, 0.230 to 0.379 |
| WebKit | frame 4 | held (0.116, 0.133) | **0.055 to 0.326, 0.025 to 0.307** |
| WebKit | frame 7 | held (0.381, 0.375) | 0.287 to 0.403, 0.287 to 0.403 |
| WebKit | frame 12 | held (0.493, 0.492) | 0.479 to 0.491 |

The box itself holds under the press in both builds (its top within the open's own pace). The
same code runs for a finger that catches a closing sheet below its lowest rung, read from the
code and not run. The phone lane's fifth-round critic read this press for the box, not the dim.
The cure is the same as B2's: the script's scrim keeps the ramp's floor while the sheet has not
yet reached its lowest rung, as the base's does.

### Should fix

**S1. G-HS-3: a control inside an open shadow root in the header still loses its press.** The
engine tests `event.target`, which at the sheet's listener is the shadow root's host, so
`closest(INTERACTIVE)` misses a `<button>` inside a component's root. The wheel row walks the
composed path for this very case. A mouse click on such a button in the header:

| engine | viewport | base | cure |
| --- | --- | --- | --- |
| Chromium | 390, 320, 390 dark | 0 of 1 each | 0 of 1 each |
| WebKit | 390, 320, 390 dark | 0 of 1 each | 0 of 1 each |
| Chromium, a tap | 390 | pressed | pressed |

No consumer has the shape: Home Assistant's Back is glass's `Button`, in the light tree of its
card. Cure: look for `INTERACTIVE` along `event.composedPath()` up to the sheet, as `keepWheel`
does, before the grip's test; or name the case in ROOT's "what it does not reach" beside the
`div role="button"`.

**S2. ROOT, two lines that read wrong.**
- "Home Assistant's tiles are Lit components": its cards are Vue custom elements
  (`defineCustomElement`, `frontend/src/core/define.ts`), and its sheet's content is Vue inside
  the card's own tree. The composed-path walk is right for any component with a root of its
  own; the reason given should be that.
- "A sheet inside a scrolling container of the site's own (the walk stops at the sheet, so a
  site's scroller outside it is the page's to take)": the walk cancels the wheel, so no scroller
  outside the sheet takes it. Say so.

### Notes

- **G-HS-3's trade.** A press on a header control that then moves no longer drags the sheet:
  Clear pressed and dragged up 160 px by mouse moved the base's sheet to 0.9 and the cure's 0 px
  in both engines, and a finger's swipe from Clear in Chromium the same. The record states it.
  The cause is that the engine takes pointer capture on the press; capture taken once the drag
  has travelled past a slop would leave a press that does not move to the control and let a drag
  from it move the sheet, as iOS does. The brief's wording is met either way; it is a choice for
  the owner.
- **The wheel during the leave.** A wheel on a sheet that is leaving goes to the page (the
  leaving sheet is inert); it is cancelled while the sheet is open and passes once it has gone.
  The same in both engines.
- **A sideways wheel** on a sheet that nothing in it can move sideways is now cancelled, so a
  sideways trackpad swipe over a sheet no longer reaches the page or the browser's back gesture.
  Not read with a trackpad.
- **Semver.** No export moves. `data-slot="modal-scrim"` is new and `data-past-edge` (on the
  sheet since 11.1.2) goes; README names neither, and no consumer reads either (atlas, Home
  Assistant, value.js, keyframes.js and daraksha: 0 lines).
- **Atlas's lines** in SITES read true at `ed1c6ea`: `FilterPanel.vue` 25, 486, 495 to 497 and
  503; `EntityDetail.vue` 20 and 465; `usePageHold.ts` 67 to 93 (`scrollsWithin` 68,
  `containWheel` 90); `SelectionDrilldownPanel.vue` 67 and 357; `site-transition.ts` 92 and 211.

### What holds

**G-HS-3.** A mouse click on Clear (a `<button>` in the header):

| engine | viewport | base | cure |
| --- | --- | --- | --- |
| Chromium | 390, 320, 390 dark | not pressed | pressed |
| WebKit | 390, 320, 390 dark | not pressed | pressed |
| Chromium, a tap | 390 | pressed | pressed |

In every cell of both builds and engines a drag from the grip and from the title moved the sheet
from 0.6 to 0.9 (its top 337.6 to 84.4), the ✕ closed it, and the element under each press was
the one aimed at. The `div role="button"` pressed nothing by mouse on either build, as stated.

**G-HF-SCROLL-1.** At 1440, a 200 px wheel, non-modal, both sheet shapes; Chromium and WebKit
read the same in every cell:

| part | base | cure |
| --- | --- | --- |
| the title, the textarea that fits, the foot | the page +200 | cancelled, the page 0 |
| the list 50 px from its end | the list to its end, the page 0 | the same, not cancelled |
| the list at its end; diagonally (40, 200) at its end | the page +200 | cancelled, 0 |
| the list 30 px from its top, wheeled up | the list to 0, the page 0 | the same |
| the sideways strip, sideways; at its end | the strip +200; nothing | the same; cancelled |
| the strip, wheeled down | the page +200 | cancelled, 0 |
| beside the sheet | the page +200 | the page +200 |
| three wheels, Escape, thirteen more | the page moves throughout | cancelled while open, then the page's |

**MB-08's slide.** Chromium and WebKit, light and dark: the cure's box keeps its 506.39 px on
every frame of the close at rest, the close 5 frames into the open and the close reversed 8
frames in, with no frame faster than the slide's own pace; the base's box shrinks to 171 px.
Under Reduce Motion both builds hold the box still and fade, the dim's largest step 0.023 to
0.075 on both.

**The record's figures** I read again: every sha256, every apply claim and the cure's tree, and
the units on the sheet and dialog files.

### Not read

- The exits gate and repin-leave's `lf`, `wait`, `kwait`, `reopen` and `early` cells: the record's
  readings stand for them here.
- A real finger in WebKit, Safari, an iPhone, Firefox; a trackpad's wheel.
- The 11.1.4 merge tree built or run (read by `git apply --check` only).
- A press on a closing sheet below its lowest rung (B3's other half), and a header control
  inside a closed shadow root.

### The critic's trees

`trees/critic1` (28 MB), `trees/critic1-dist` and `trees/critic1-dist2` (6.4 MB each) are left in
place: the permission check refused their removal, and it was not tried again. Each is logged as
not deleted in `DELETED.tsv`. The page, scripts and readings are in `critic1/`.
