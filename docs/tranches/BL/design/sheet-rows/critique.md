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

## Round 2 (2026-12-04, independent critic)

Model: claude-opus-5-5 (Opus). I did not write the rows.

**Verdict: holds after fixes.** Round 1's three blockers are cured in what I ran: the exits
gate's 120 ms press is green on the cure in both engines (4 Chromium turns, 1 WebKit turn, every
tap that landed on the close closed the sheet); a rung written during the open no longer steps
the dim (its largest change in a frame 0.023 against the base's 0.036 to 0.042 in Chromium,
0.044 to 0.047 against 0.042 to 0.048 in WebKit, where round 1's cure read 0.187 to 0.255); a
press during the open holds the dim, in both engines. G-HS-3 now reaches a button in an open
shadow root, and G-HF-SCROLL-1 holds as in round 1. No new blocker. One item in the code, two in
the record and one for the owner, before landing:
- S1, MB-08: a rung written while a press holds the open drops the hold, so the box moves under
  the press and the click is lost, where ROOT, SITES and the changelog line say the sheet holds
  until the press ends (the base loses that click too);
- S2, the record's base: `release/11.2.0` has moved twice since `88bb811f3`;
- S3, SITES's Home Assistant line numbers;
- S4, the new members on `useSheetDetents`'s public type want the owner's ruling before landing.

### How it was read

- **Base.** `release/11.2.0` at `64ba4a8df`, read at 01:10 on 2026-12-04: two commits past the
  record's `88bb811f3` (`2f2050b53`, the springs' arrival clocks, tokens only; `64ba4a8df`, the
  overlay's anchor), neither touching a file these rows touch. My tree `trees/critic2`, a
  `git archive` of it without `docs/`, its own git root, `node_modules` a link to the main
  checkout's (`critic2/setup.sh`), with phone-register's `cure.patch` (`ae79b66d…5cdf`, round 4)
  as the base. At 02:20 the branch had moved again, to `1520836d4` (three slider commits, no
  file in common).
- **Apply** (`critic2/setup.sh`, `critic2/readings/setup.log`):
  - every sha256 in LANDING matches the file;
  - on the base each row applies alone, and `cure.patch` applies, tree `067cb4dd`; the three
    orders of LANDING (the second of G-HS-3 and MB-08 with `-3`) each give `067cb4dd`;
  - on `88bb811f3` with phone-register's patch, `cure.patch` gives `43beb3fd`, the record's;
  - on `1520836d4` with phone-register's patch (a throwaway index over the main checkout's
    objects), every row and `cure.patch` apply clean, tree `67748ad9`.
- **Stacking.** No dock-rail patch (`rows/GM-4b`, `GM-5`, `GM-8`, `GM-12`, `cure.patch`,
  `o29/GM-5.patch`) touches the sheet's or the scrim's files; of ports-1112's patches only 49, 55
  and 56 do, and they are in the base. LANDING's account stands.
- **Units** (`critic2/unit.sh`, `tests/components/sheet` and `tests/components/dialog`, two
  workers): the cure 21 files and 142 tests, the base 19 and 124, all passed. The cure's
  `sheet-detents.test.ts` and new `sheet-wheel.test.ts` run on the base's source
  (`critic2/red.sh`, `readings/red-on-base.log`): 7 of 18 fail, G-HS-3's cell and 6 of the 8
  wheel cells, and the tree was put back clean. The typecheck (`vue-tsc`, the source and test
  projects; `critic2/tc.sh`) reads the same two errors on base and cure, both in
  `FourierField.smoke.test.ts`, a self-import of `@mkbabb/glass-ui/fourier-math` with no `dist/`
  in my tree; the rows add none.
- **Witness.** `critic2/app/Page.vue`, built at the base and the cure (`critic2/build.sh`), and
  `critic2/probe.mjs`; one browser per run, a context per cell; Chromium 149 and WebKit 26.5:
  - `head`: a modal bottom sheet at 0.6 of `[0.3, 0.6, 0.9]` whose `DialogHeader` holds a title,
    a `<button>` Clear, a component whose `<button>` is in its open shadow root, a
    `div role="button"`; a `<button>` in the body. Mouse in both engines at 320, 390, 430 and 390
    dark; touch (CDP) in Chromium.
  - `hold`, `holdtouch`: the same sheet opened from closed, a press at open plus 90 or 160 ms on
    Clear or on the body's button, held 250 ms, by mouse (and a press dragged 150 px up off
    Clear, a press with a rung written 60 ms into it, dark, Reduce Motion), and by touch in
    Chromium. Real input, every frame filmed (the box's top, the scrim's computed opacity).
  - `sdet`: a modal detented side sheet, `[0.35, 0.7]` at 0.7, right and left, at 1024: open,
    close at rest, close reversed 8 frames in, close 5 frames into the open, Reduce Motion, a
    drag to the edge.
  - `wheel`: round 1's non-modal side and detented bottom sheets at 1440, and a new `nest`: a
    sheet whose region scrolls (30 rows) around an inner list (150 px tall); the inner list with
    room, the inner list at its end with the outer room, both at their ends, the inner list wheeled
    up; the sheet closed mid-wheel (three wheels, Escape, thirteen more).
  - `ha`, `grab`, `rev`: round 1's cells (Home Assistant's sheet with the fit at frame 6 or 12 of
    the open; a press on the title at frame 4, 7 or 12; the reversed and early closes).
- **The exits gate** (`tests-visual/release-11-1-1.spec.ts -g "sheet · "`, `critic2/gate.sh`,
  `critic2/gates.sh`; `readings/gate/`): private Vite caches, one worker, no retries; four
  chromium-phone turns (base, cure, base, cure) and one webkit-phone turn of each, read with the
  record's `r2/taps.py`.
- **Leave cells** (repin-leave's `lf`, `wait`, `kwait`, and `reopen` and `early` on the detented
  sheet, its page and probes unchanged, built at base and cure; `critic2/build-rl.sh`,
  `critic2/run-rl.sh`; `readings/rl/`), Chromium only.
- **Consumers**, from git only: atlas at `u/o45-atlas` (`62e5631`, 02:34), Home Assistant at
  `master` (`3ca193d60`; `frontend/src/tiles/sheet.ts` last changed at `77f1ce6fd`),
  keyframes.js, value.js and daraksha at `origin/master`.

### Blocking

None.

### Should fix

**S1. MB-08: a rung written during a held press drops the hold.** Every way a rung write takes
the open (the re-aim through `slide()`, the rung leg through `settle()` and `takeOver()`) goes
through `stopSlide()`, which calls `releaseHold()` (`use.ts` 339 to 345 and 437 to 469 on the
cure), so the box moves on under the press. Chromium, mouse, Clear pressed at open plus 90 ms
and held 300 ms, `[0.3, 0.9]` and 0.3 written 60 ms into the press (`hold clear-press-write`):

| build | the box under the press (largest minus smallest top) | the click |
| --- | --- | --- |
| base | 179.97 px | lost |
| cure | 65.88 px | lost |

Pressed and held the same way with no write, the cure holds the box to 0 px and the click lands.
ROOT ("holds the open slide where it stands until the press ends"), SITES (its opening list,
item 3, and atlas's note: "holds the drawer where it stands until the press ends") and
LANDING's changelog line all state it without the exception, and Home Assistant's `fit` is the
case: it writes the ladder from a `ResizeObserver` as the body lays out, a body loaded on demand
included, during the open. Not a regression; the base moves 180 px.
Cure at the root: while a hold stands, the detent watch keeps the rung and leaves the box held,
and the press's release runs the open on toward that rung (the re-aim from where the box holds,
or the rung leg when the box is past it). Failing that, say in the three places that a rung
written during the press moves the sheet on.

**S2. The record's base.** LANDING (lines 3 to 11) and ROOT name `88bb811f3` as `release/11.2.0`
"as it stood at 13:53 … and still stood at 23:04". It stood at `64ba4a8df` at 01:10 and at
`1520836d4` at 02:20; every row and `cure.patch` apply on both (above). Name the branch's head at
landing and the trees there.

**S3. SITES: Home Assistant's lines.** At `master` (`3ca193d60`), `sheet.ts`'s header with Back
is lines 367 to 396 (SITES: 366 to 394), `fit` is 263 to 277 (261 to 275), and the observers that
run it are made at 176 and 182 (174 and 180). Each line SITES quotes for atlas reads true at
`62e5631` (`FilterPanel.vue` 25, 486, 495 to 497, 503; `EntityDetail.vue` 20, 465;
`usePageHold.ts` 67 to 93; `SelectionDrilldownPanel.vue` 67, 357; `site-transition.ts` 92, 211).

**S4. Semver: three members on a public type.** `useSheetDetents` is reachable through the
`./sheet` subpath, and the rows give its options `parts` and `scrim` and its return `floor`.
LANDING states it and leaves it to the owner; its first line ("Fixes only. No export, prop, slot,
event or token is added") reads past it. 11.2.0 is a minor, so optional members are within semver;
the brief's rule is no new public name. Either the owner rules the three in before the rows land,
or `SheetContent.vue`, the one caller, hands the parts and the floor through a path that is not
the composable's public options and return.

### Notes

- **A swipe from a header control.** By touch in Chromium, a swipe starting on Clear moved the
  base's sheet to 0.9 and leaves the cure's at 0.6 (0 px), and by mouse in both engines the same;
  a swipe from the title moves both. ROOT names the trade and the slop alternative (lines 156 to
  160), and the `div role="button"` that still drags (163). The owner's call.
- **Atlas's 400 ms cap.** In my Chromium leave cells the detented sheet's `leave-finished` came
  413 to 425 ms after a close at rest on the cure (Reduce Motion 226 to 247) and 368 to 398 on
  the base (227 to 264). So atlas's wait before a page change (`LEAVE_WAIT_CAP_MS`,
  `site-transition.ts` 92) now ends at its cap on every such close, where the base's event came
  first; `reopen` and `early` read 5 of 8 on the cure against 7 of 8 on the base, each red cell
  the cap ending the wait 0 to 30 ms before the sheet's last painted frame. `lf`, `wait` and
  `kwait` read 16 of 16, 28 of 28 and 28 of 28 on both. SITES's atlas note covers it.
- **The hold's other ends.** A press whose `pointerup` never reaches the window (a native
  `<select>` popup opened by the press) holds the open until that pointer's next `pointerup` or
  `pointercancel`. Not read.
- **The wheel listener on a modal sheet.** It is bound on every sheet; under a modal sheet's
  root lock it changes nothing visible and costs every wheel in the sheet a main-thread listener
  (ROOT 274). Binding it only when the sheet is not modal would leave modal sheets as they are.
  In that sense SITES's "none of the three fixes reaches it" for value.js and daraksha holds in
  effect; the listener does run there.
- **Reduce Motion and a rung write.** Under Reduce Motion the box jumps 211 px in one frame when
  Home Assistant's fit lands, on both builds. It is the base's own and outside these rows.
- **The first frame.** The slide starts one 60 Hz frame into its curve (`FIRST_FRAME_MS`), to
  match the base's rise and the gate's 120 ms read. On a 120 Hz screen its first painted frame is
  half a frame further on than the base's spring would draw it. Not read on such a screen.
- **The scripted grab's own frame.** The `grab` films show, in the frame of the scripted press,
  the box and dim at rest (337.61 px, 0.544): the sample in the press's own callback reads the
  style before Vue's render. The frames either side are 797 and 776 px, and no real-input film
  (the `hold` cells, a drag catch among them) has such a frame, so I read it as the film's. The
  same frame is in WebKit's `grab` films.

### What holds

**G-HS-3.** A mouse click (the counts after the click):

| engine | viewport | Clear, base | Clear, cure | shadow root's button, base | cure |
| --- | --- | --- | --- | --- | --- |
| Chromium | 320, 390, 430, 390 dark | 0 of 4 | 4 of 4 | 0 of 4 | 4 of 4 |
| WebKit | 320, 390, 430, 390 dark | 0 of 4 | 4 of 4 | 0 of 4 | 4 of 4 |
| Chromium, a tap | 390 | 1 | 1 | 1 | 1 |

In every cell of both builds and engines, a drag from the grip and from the title moved the sheet
to 0.9, and the close closed it. Clear pressed and moved 160 px up: the base's sheet to 0.9, the
cure's not at all.

**MB-08, the hold** (390; the box's spread between the press and the release; Chromium unless
named):

| cell | base | cure |
| --- | --- | --- |
| mouse on Clear at +90 ms | 151 px, no click | 0 px over 28 frames; the click on what the press hit |
| mouse on Clear at +160 ms | no click | 0 px; Clear clicked |
| touch on Clear at +90 ms | 185 px, no click | 0 px; Clear clicked |
| touch on the body's button at +90 ms | caught, to 0.3; no click | 0 px; clicked; on to 0.6 |
| mouse on the body's button at +90, +160 ms (a drag catch on both) | caught; to 0.3, 0.6; no click | the same |
| Reduce Motion, the body's button | clicked, 0 px | the same |
| WebKit, mouse on Clear at +90 ms | 220 px, no click | 0 px over 14 frames; the click on what the press hit |
| WebKit, Reduce Motion, the body's button | clicked, 0 px | the same |

The box's largest step in a frame in these films: 26 to 40 px on both builds, all during the
open before the press, and 49 px in one cure cell across a dropped frame (130 to 146 ms); the
dim's 0.047 to 0.059 on both, 0.083 in that same frame. In the rung-write cell the cure's box
then glides from 525 to 591 px under the press, the dim from 0.446 to 0.412, with no step. In
WebKit the press at +160 ms and the rung-write press landed on the header and on the body's
button, a drag catch on both builds, so S1 rests on Chromium.

**MB-08, the dim** (the largest change of the scrim's opacity in one frame; Chromium's films run
at about 8 ms a frame, WebKit's at about 16, so the engines' figures differ by that):

| cell | Chromium, base | cure | WebKit, base | cure |
| --- | --- | --- | --- | --- |
| `ha`, the fit at frame 6, 12; none | 0.036, 0.042; 0.027 | 0.023, 0.023; 0.026 | 0.042, 0.048; 0.046 | 0.044, 0.047; 0.046 |
| `ha` at frame 6, dark | 0.036 | 0.024 | 0.042 | 0.044 |
| `grab` at frame 4, 7, 12: the dim held through the catch at | 0.055, 0.153, 0.374 | 0.085, 0.198, 0.415 | 0.120, 0.375, 0.492 | 0.185, 0.425, 0.503 |
| `rev`: reopen at 8, early close at 5, close at rest | 0.014, 0.028, 0.048 | 0.014, 0.033, 0.043 | 0.064, 0.074, 0.077 | 0.076, 0.085, 0.075 |
| `rev`, dark | 0.014, 0.032, 0.044 | 0.013, 0.033, 0.044 | 0.059, 0.089, 0.078 | 0.081, 0.100, 0.080 |
| `rev` under Reduce Motion, the box still on both | 0.024 to 0.029 | 0.024 to 0.030 | 0.052 to 0.075 | 0.052 to 0.075 |

The cure's box keeps 506 px on every frame of the three `rev` cells in both engines, light and
dark; the base's shrinks. In `ha` the box glides on both builds in both engines (its largest
step 23 to 48 px on the base, 25 to 49 on the cure), the part past the screen's edge taking the
new size.

**MB-08, the side sheet** (unread in the record; 1024, both engines): the cure's box keeps 717 px
on every frame of the open, the close at rest, the close reversed at 8 frames and the close 5 frames
into the open, on both sides, and leaves the screen whole (its last frame 0 px on screen), where
the base's grows from its 42 px strip and shrinks back through it; under Reduce Motion both hold
717 px and fade. A drag to the edge closes both.

**The exits gate's sheet cells:**

| engine | turns | base | cure |
| --- | --- | --- | --- |
| chromium-phone | 4 (01:41 to 01:49) | the rise and both let-go cells passed in each of its 2 turns | the same, 2 turns |
| webkit-phone | 1 each (02:30 to 02:34) | the rise passed; let-go skipped | the rise passed; let-go skipped |

The 120 ms presses (`r2/taps.py`): in Chromium 27 and 27 taps for 20 on time on the base, 31 and
27 on the cure, every one on time closing; in WebKit 20 for 20 on both, every press 0 px off
the close and every one closing, the cure's at 120 to 123 ms after the open and the base's at 124
to 142. Every 190, 250 and 400 ms press landed and closed, the rise held one block size (spread
0), and its largest one-frame share of the travel read 0.099 on the cure and 0.101 to 0.197 on
the base.

**G-HF-SCROLL-1** (Chromium and WebKit alike): as round 1 on the side and bottom sheets, the page
0 px on the head, a list at its end, the strip, the padding, the foot and the close, a list taking
its wheel to its end, the page +200 beside the sheet. The nested lists:

| cell | base | cure |
| --- | --- | --- |
| the inner list with room | the inner +120, the page 0 | the same |
| the inner at its end, the outer with room | the outer +50, the page 0 | the same |
| both at their ends | the page +120 | cancelled, 0 |
| the inner wheeled up from its top | 0 everywhere | the same, not cancelled |
| three wheels, Escape, thirteen more | the page moves throughout | cancelled while open, then the page's |

### Not read

- iOS Safari, an iPhone, Firefox, a trackpad, a 120 Hz screen; a finger in WebKit.
- A press that opens a native popup during the open (the hold's other end).
- Atlas's, Home Assistant's and keyframes.js's own pages: copies stand for them.
- repin-leave's leave cells in WebKit: the record's readings stand for them.

### Runs stopped, and what overlapped

- My first WebKit run (`readings/w-all.log`) stopped answering at its first cell of the cure's
  holds: two `page.goto` waits ran out at 30 s each and the browser then refused to close its
  context. I stopped its probe at 01:41; its file holds the 91 cells it read (every base cell and
  the cure's header cells). The cells it had not reached went to a second run (02:44 to 02:46,
  `readings/w-cure2.json`, `w-nest.json`, with the corrected nest page), which read them all,
  the cells that had hung included.
- Its first half-minute overlapped my last Chromium chunk (`c-ha-grab-rev`, to 01:28:23), two
  runs of this seat at once.
- The typecheck of the base ran while the WebKit gate's base turn started on the same tree, both
  on the same branch; no file changed.
- `git fetch -q origin` ran once in `~/Programming/sci-report` by mistake; it moved that repo's
  remote refs only.

### The critic's trees

`trees/critic2` (28 MB), `trees/critic2-dist` and `trees/critic2-dist2` (6.4 MB each),
`trees/critic2-rl` (6.5 MB), and the gate's caches `trees/.c2-vite-base` and
`trees/.c2-vite-cure` (10 MB each) are left in place: the permission check refused the first
removal, and none was tried again. Each is logged as not deleted in `DELETED.tsv`. The page,
scripts and readings are in `critic2/`.

## Round 3 (2026-12-04, independent critic)

Model: claude-opus-5-5 (Opus). I did not write the rows.

**Verdict: does not hold.** MB-08 is the one row open. Most of what round 3 claims holds where I
read it:
- a single press on a control during the open holds the box 0 px under the press, and its click
  lands, in Chromium and WebKit;
- a release toward the edge that the host refuses springs back to its rung;
- the close and a close reversed mid-way keep one box size;
- the exits gate's sheet cells pass on it as on the base;
- the units pass, and the typecheck reads as the base's.

One blocker, in the hold itself:
- **B1.** A second press during the open freezes the sheet partway in, with its foot past the
  screen's edge and the dim short of its rest. The second press can be a second finger while the
  first is down, or one pointer pressing again before the first press's resume frame. No later
  tap moves it on. The base reaches its rung in every such cell.

Four more before landing:
- S1, SITES: atlas's own HF-9 spec goes red on MB-08, and the note does not say so;
- S2, the order with the surfaces lane: LANDING's stack rests on cuts that lane has withdrawn;
- S3, Reduce Motion: on its own, MB-08 jumps a refused release 497 px in one frame, so it
  can land only with row 203;
- S4: `useSheetDetents` called alone now cuts its open and close, which needs the owner's
  ruling.

### How it was read

- **Base.** `release/11.2.0` at `b3939cbb8`, read at 05:38, local and on `origin` (the record's
  base). My tree `trees/critic3` is a `git archive` of it without `docs/`, made its own git root,
  with `node_modules` a link to the main checkout's (`critic3/setup.sh`,
  `readings/setup.log`). Its branches:
  - `rel`: the base, tree `6a198149`.
  - `mb08`: `rows/mb-08.patch`, tree `35bbcbce`, the record's.
  - `mb08r203`: `mb08` with `rows/r203.over-mb-08.patch`, tree `6cfe6ddd`, the record's.

  Every sha256 in LANDING matches its file, and `cure.patch` is `rows/mb-08.patch` byte for
  byte. phone-register's `cure.patch` and round 2's G-HS-3 and G-HF-SCROLL-1 each reverse clean
  on the base. repin-leave's `landing.patch` neither applies nor reverses, since the merge holds
  its landed form, as LANDING says.
- **Witness page.** `critic3/app/Page.vue`, built at each branch (`critic3/build.sh`), run with
  `critic3/probe.mjs`: one browser per run and a context per cell. The engines are Playwright's
  Chromium and WebKit, light and dark, under Reduce Motion where motion is read. Input is the
  mouse in both engines and CDP touch in Chromium. Every frame is filmed: the plate's box, the
  scrim's computed opacity, the plate's animations' play state, and on `mb08r203` the plate's
  opacity.
  - The sheets:
    - a modal bottom sheet with detents `[0.3, 0.6, 0.9]` at 0.6, at 390 × 844;
    - the same sheet not modal;
    - a right sheet with detents `[0.35, 0.7]` at 0.7, at 1024, modal and not.
  - The bottom sheet's `DialogHeader` holds a title and a `<button>` Clear. Its body holds a
    `<button>` Act, a native `<select>` and rows.
  - The host answers a close in one of three ways:
    - it refuses (`no`);
    - it refuses and sets the lowest rung, as keyframes.js's rail does (`park`);
    - it refuses and then closes 150 ms later, as Home Assistant's held act does (`later`).
  - Groups:
    - `freeze`: a press during the open, alone or with a second press;
    - `refuse`: a drag from the grip to the edge, let go;
    - `rev`: a close at rest, reversed 8 frames in;
    - `select`: a press on the native select during the open.
- **Units** (`critic3/units.sh`, `tests/components/sheet` and `tests/components/dialog`, two
  workers): MB-08 alone passes 144 tests in 21 files (`readings/units-mb08.log`). The typecheck
  (`vue-tsc`, both projects) reads the same two errors on MB-08 and on the base, both a
  self-import of `@mkbabb/glass-ui/fourier-math` in `FourierField.smoke.test.ts`, which a tree
  with no `dist/` cannot resolve (`readings/typecheck-rel.log`); MB-08 adds none.
- **The exits gate** (`tests-visual/release-11-1-1.spec.ts -g "sheet · "`, `critic3/gate.sh`,
  `readings/gate/`): private Vite caches, one worker, no retries; one chromium-phone turn (base,
  then MB-08) and one webkit-phone turn (MB-08, then base), read with the record's `r2/taps.py`.
- **Stacking** (`critic3/stack.sh`, `readings/stack.log`): every apply in a private index over
  my tree's objects.
- **Consumers**, from git only:
  - atlas at `df36993` (`u/o45-atlas`, its line on 11.2.0-rc.3; its `origin/master` is a July
    line on glass 6.0.0);
  - Home Assistant at its local `master` (`8d76c2d6e`; its `origin/master` is a July line);
  - keyframes.js (`64535530`), value.js (`b447e4304`) and daraksha (`2ae018b`) at
    `origin/master`.

### Blocking

**B1. A second press during the open freezes the sheet partway in.** The sheet's rest top at
390 × 844 on its 0.6 rung is 337.61, with the dim at 0.544. Each cell below opens the sheet, then
presses Clear at the open plus `lead` ms. Each figure is the box's top 1.6 s after the open
(6 s where marked).

| cell | engine | lead | base | MB-08 | MB-08 with row 203 |
| --- | --- | --- | --- | --- | --- |
| `two`: a mouse press on Clear, then a CDP touch on Act 60 ms in, all lifted | Chromium | 220 | 337.61 | 378.18, paused (372.69 at 6 s) | 372.40, paused |
| the same | Chromium | 150 | 337.61 | 337.61 (the first press met the header, so nothing held) | 435.58, paused |
| two fingers by CDP touch, Clear then Act 60 ms later, lifted together (`diag-twotouch.mjs`) | Chromium | 180, 220, 260 | 337.61 each | 405.88, 373.14, 356.87, each paused | |
| `dbl`: one pointer down, up, down, up on Clear in one task | Chromium | 150, 220 | 337.61 each | 461.41 and 383.72, paused (383.65 at 6 s) | 435.05 and 377.83, paused |
| the same | WebKit | 150, 220 | 337.61 each | 490.90 and 397.76, paused | 498.84 and 410.95, paused |
| `busy`: a real mouse down, up, down, up on Clear queued behind a 150 ms task | Chromium | 220 | 337.61 | 371.55, paused, Clear clicked twice | 368.67, paused |
| the same | Chromium | 150 | 337.61 | 337.61 (the presses met the header) | 383.58, paused |
| `two`, with the second pointer scripted on Act | WebKit | 220 | 337.61 | 382.87, paused | 392.47, paused (434.00 at 150) |

In the frozen cells the plate's animations stay `paused` and the dim stays short of its rest
(0.464 to 0.534 where read on MB-08). The sheet's foot is 19 to 161 px past the screen's edge, so its last rows and its footer stay
out of reach. On the base each cell reaches 337.61 and 0.544. A single press holds and resumes
on MB-08 (`ctl`: 337.61 in every cell, and Clear clicked once wherever the press met it, where
the base loses that click), so the fault is the second press alone. Readings are in `readings/freeze-summary.txt`,
`c-freeze.json`, `w-all.json`, `diag-twotouch.log`, `c-203-summary.txt` and
`w-203-summary.txt`.

The cause is in `holdSlide` (`detents/use.ts` 463 to 497 on MB-08):

```ts
releaseHold();
if (!mine.hold()) return;
```

`releaseHold()` takes off the first press's `pointerup` and `pointercancel` listeners and
cancels its resume frame if one is pending. Then `travel.hold()` refuses, because the travel is
already held: `if (stopped || held || kick) return false;` (`travel.ts` 326). `holdSlide`
returns with the slide paused and nothing left to resume it. Every later press takes the same
path, so no tap moves the sheet on. Reading the code, the sheet moves only on a drag on the grip,
a rung written by the host, or a close. Round 2's `holdSlide` had the same two lines.

The two cells in `critic3/hold-second-press.cells.ts`, appended to `sheet-travel.test.ts`'s
harness (its first 130 lines) and run by `critic3/unit-witness.sh`, show the cause:
- "runs the open on once both presses of two pointers have ended";
- "runs the open on after one pointer's press, its end and a second press, all before a frame".

Both fail on MB-08 with `[true, 1]` against `[false, 2]`: the first slide is still paused and no
second slide began (`readings/unit-witness-mb08.log`).

The cure is for a press that finds the slide held to join the hold, not replace it. Keep the
pointers that hold the travel. A new press adds its pointer and cancels a resume frame that is
pending. The open runs on once the last of them has ended. The two cells above can go into
`sheet-travel.test.ts`.

### Should fix

**S1. SITES, atlas: the HF-9 spec goes red.** The atlas note tells atlas that the Filters box no
longer shrinks before it leaves. It does not say that atlas's own spec reads that shrink.
- `tests/browser/filter/ui/FilterPanel.drawer.browser.spec.ts` at `df36993`, line 563, in "HF-9:
  the phone Filters sheet leaves without a still tail", at 320 and 390:
  `expect(frames.some((f) => Math.abs(f.h - rest.height) > 4), "the sheet moves before it leaves").toBe(true)`.
- On MB-08 the box keeps its height through the close, so that line fails at both widths.
- The same file's "slides in and out at 390 with one box size throughout" (line 370) asks for one
  height on the close and turns green.
- `EntityDetail.exit.browser.spec.ts` line 106 reads top, left and height, and holds.
- The note should tell atlas to read the top (or the top and the height) on line 563, as its
  entity spec does. The rest of SITES's atlas, Home Assistant and keyframes.js lines read true
  at the commits above, the line numbers included.

**S2. The order with the surfaces lane.** LANDING's stack uses the surfaces lane's over-sheet-rows
cuts of rows 68 (`bdc44fdf`), 85 (`b3743b84`) and 167 (`62a9d102`). Those three apply on MB-08
with r64c, r65 and r71, tree `2da395b0`. The surfaces lane's LANDING, written at 05:44 after the
record's last read of the base at 05:36, withdraws those cuts:
- row 203 lands first, by the orchestrator's ruling at 04:00;
- the one cut it asks for is MB-08 over `release/11.2.0` with rows 85, 68, 203 and 167 landed.

Neither of round 3's cuts applies there:
- `rows/mb-08.patch` and `rows/mb-08.over-r203.patch` each conflict in `SheetContent.vue` and
  `detents/use.ts` over the surfaces lane's order (85, 67, 65, 71, 68, 203, 167, 218, 86);
- on MB-08 first, rows 68 and 167 as they stand conflict, in `SheetContent.vue` and in
  `detents/use.ts`.

That lane's row 167 also changes a test this lane landed: it moves `sheet-detents.test.ts`'s
press past the 6 px slop before the capture is read. It asks sheet-rows to agree or name the
reading it wants, and the record gives no answer. The next cut of MB-08 should be made over the
stack as it then stands on the branch, and should answer row 167.

**S3. Reduce Motion: MB-08 lands only with row 203.** A drag to the edge, refused, under Reduce
Motion:

| build | Chromium | WebKit |
| --- | --- | --- |
| base | the box fades to nothing while the sheet stays open | the same |
| MB-08 | the box jumps 497.38 px back to its rung in one frame, while it shows; dim step 0.259 | 434.99 px, dim step 0.227 |
| MB-08 with row 203 | the box fades out where it was let go (plate opacity to 0), takes its rung unseen, and fades back in. Its largest step while it shows is 62.18 px, the drag's own; dim step 0.052 | the same: 63.00 px while it shows, dim step 0.053 |

LANDING says row 203's test fails on MB-08 alone and that MB-08 "lands with row 203". Its table
still lists `rows/mb-08.patch` and `cure.patch` as applying on the head with no condition. The
table should say that MB-08 does not land before row 203, which matches the surfaces lane's
order.

**S4. `useSheetDetents` called alone has no slide.** LANDING names this. Through the `./sheet`
subpath the composable's open and close now land at once, where the base ran its spring. That is
against the rule that nothing changes instantly. No consumer calls it: atlas, Home Assistant,
value.js and daraksha have no line naming it, and keyframes.js names it in comments only. Its
types are the base's. Either the composable keeps a spring on the scalar when it has no parts, or
the owner rules the standalone form out. It wants that ruling before landing, not after.

### Notes

- **The scrim is found by adjacency.** The slide finds the scrim as the plate's parent's previous
  sibling, if that sibling carries `data-slot="modal-scrim"` (`SheetContent.vue` 179 to 190 on
  MB-08). A composition that puts anything between them gets a slide with the scrim left out,
  with no error. I read this from the code only; every glass sheet I ran found its scrim.
- **The gate's taps** (`r2/taps.py`):
  - chromium-phone: the base passed 3, with 25 taps for 20 at 120 ms, all closed, and 20 of 20
    at 190, 250 and 400 ms. MB-08 passed 3, with 30 taps for 20 at 120 ms, all closed, and 20 of
    20 at the rest. The rise's height spread was 0 on both.
  - webkit-phone: each build passed 1 and skipped 2, the spec's own skip for drags ("Playwright
    WebKit's touchscreen can tap but not drag"). At 120 ms MB-08 took 22 taps for 20, all closed,
    with presses up to 26 px from the button's centre. The base took 20 for 20.
- **dock-rail.** `rows/GM-12.patch` and `cure.patch` there are now `c5ed2db6…`; the record names
  `f5b8b78c…` and `997e1da4…`. `GM-5` is `6372b3b2…` as named. Each applies plain on MB-08, and
  none touches a sheet, dialog or scrim file.
- **The leave cells.** The record's own readings (`r3/readings/rl/`) match LANDING and SITES:
  every red cell is the 400 ms cap, and its 500 ms ask stands.
- **A catch during the open.** In two WebKit cells on `mb08r203` the press met the plate, not a
  control. The press caught the box at 508.92, and the release, with no motion, seated it on the
  0.3 rung at 590.81, its nearest. The base's and MB-08's catches at 462 to 464 went to 0.6, their
  nearest, so I read this as the catch's rule, not a change.
- **For 11.2.1.** The record's `keepWheel` follow-up for modal sheets stands as written.
- **Harness.** In Chromium three of five of MB-08's `rev` cells lost their page context during
  an `evaluate` held across frames, with no navigation (`readings/diag-rev-mb08*.log`). Set up in
  the page and returned at once, all ten read (`c-rev2.json`). It was the harness, not the cure.

### What holds

- **The single press.** A press on Clear during the open holds the box. The top's spread under
  the press is 0 px over 15 to 38 frames in Chromium and 7 to 17 in WebKit. Clear is clicked once
  on a release over it, where the base loses the click. A press on Clear dragged 150 px up off it
  holds the box and resumes on release, with no click, in both engines.
- **The refused release** (`refuse=no`):
  - Mouse in both engines, light and dark, and touch in Chromium: back to the rung, 337.61.
  - Its largest step after the release is 37 px in Chromium and 71 to 81 px in WebKit. The
    drag's own moves are 62 to 63 px.
  - The dim's largest step is 0.02 in Chromium and 0.04 in WebKit.
  - The base stays at 844, open, with a 171 px box.
  - Not modal: back to the rung (the base: at the edge). The right sheet: back to 307.2 (the
    base: a 42 px strip at 982).
- **`park`:** 590.81 on both builds; the right sheet not modal, 665.61 on both.
- **`later`:** MB-08 leaves from mid-spring-back. `leave-finished` comes 430 ms after the host's
  close in Chromium and 442 in WebKit (the base: 5 ms, from the edge).
- **The reversed close:** the box keeps 506.39 px on every frame. Its largest step is 24 to 26 px
  in Chromium and 50 to 56 in WebKit, the same as the base's. The right sheet keeps 716.8 px,
  where the base's narrows. Under Reduce Motion it does not move.
- **Semver:** `sheet/index.ts` on MB-08 exports `useSheetDetents` as before, and nothing
  re-exports `useSheetSlide` or `travel.ts`. `data-past-edge` and `data-slot="modal-scrim"` are
  named in no consumer at the commits above. I did not rebuild the declarations; the record's
  `r3/readings/dts.log` stands for them.
- **Consumers:** only detented sheets take the slide (`SheetContent.vue` 104 and 180).
  value.js's version drawer and daraksha's picker and leaf sheets have no detents, so MB-08 does
  not reach them.

### Not read

- iOS Safari, an iPhone, Firefox; two real fingers on glass; a finger in WebKit.
- A native select's popup. In headless Chromium the select's `pointerup` reaches the window and
  the hold ends, so the case where the popup keeps that `pointerup` was not reproduced.
- A tree with every surfaces patch and MB-08 built together: no cut of MB-08 applies over them
  yet (S2).
- Atlas's, Home Assistant's and keyframes.js's own pages: copies stand for them.

### Runs stopped, and what overlapped

- A heavy-pool build of `mb08r203` (a 2 s Vite build) waited in the guard's queue from 06:31 to
  06:42 with no slot. I stopped it and ran it once under `--light`.
- The first run of the unit witness left a wrapper mounted when a cell failed, which broke the
  next cell's teardown. The cells were wrapped in `try`/`finally` and run again.
- No run was refused.

### The critic's trees

`trees/critic3` (29 MB, the archive with the branches `rel`, `mb08` and `mb08r203`),
`trees/critic3-dist` (9.6 MB, the page built at each branch), and the gate's caches
`trees/.c3-vite-rel` and `trees/.c3-vite-mb08` (10 MB each) are left in place. The permission
check refused the removal at 06:46 and again with the paths written out, and I did not try a
third time. Each is logged as not deleted in `DELETED.tsv`. The page, the scripts and the
readings are in `critic3/`.

## Round 4 (2026-12-04, independent critic)

Model: claude-opus-5-5 (Opus). I did not write the rows.

**Verdict: does not hold.** Round 3's blocker is cured. A second press during the open joins the
hold: on the current head every cell that froze on round 3 reaches its rung in Chromium with the
box still under the presses, and in WebKit a press in the right sheet's header holds the box and
its click lands. The engine on its own keeps its motion. Every cut applies where LANDING says, the
units pass, and the exits gate's sheet cells pass with MB-08 over the current head in both
engines. One new blocker, in the close:

- **B1.** A close leaves its fade on the scrim. The close plays the scrim's fade with
  `fill: "both"` and nothing lifts it. The plate and its frost sampler go with the box, so they
  take theirs with them; the scrim does not always go. A `Dialog` root with `unmount-on-hide`
  false (a prop of glass's `Dialog`) keeps its scrim, hidden, across the close. On every later
  open the dim reaches its rest during the slide, then drops from 0.544 to 0 in one frame, the
  frame the open lands, and the sheet rests with no dim. The head keeps 0.544.

Two more before landing:
- S1, LANDING: `cure.patch` is listed as landing on the head as it is, but it is `rows/mb-08.patch`,
  which LANDING itself says must not land before row 203; and the surfaces lane's LANDING still
  names the old over-row-203 cut;
- S2, the hold has no end if the press's release never reaches the page.

### How it was read

- **Base.** `release/11.2.0` at `908a3d985`, read at 08:30 and again at 09:01, local and on `origin`: the record's
  last read. My tree `trees/critic4` is a `git archive` of it without the top-level `docs/` (a
  pathspec exclude, so `tests/docs/` stays), its own git root, `node_modules` a link to the main
  checkout's (`critic4/setup.sh`, `readings/setup.log`). Its branches:
  - `rel`: the head, tree `b94ee249`;
  - `mb`: `rows/mb-08.patch` (= `cure.patch`), tree `4afe4e0f`;
  - `r203`: the surfaces lane's `r203.patch` (`200cf0db…`);
  - `mbo`: `r203` with `rows/mb-08.over-r203.patch`, the cut that lands, tree `c35d8f2d`;
  - `st`: the surfaces lane's nine in their order (85, 67, 65, 71, 68, 203, 167, 218, 86);
  - `mbs`: `st` with `rows/mb-08.over-surfaces.patch`.

  Every patch applied plain. Every sha256 in LANDING matches its file.
- **Stacking** (`critic4/stack.sh`, `readings/stack.log`, each check in a private index over my
  tree's objects):
  - phone-register's `cure.patch` (`ae79b66d…`) reverses clean on `rel` and on `mbo`;
  - repin-leave's `landing.patch` neither applies nor reverses, as LANDING says;
  - round 3's `r203.over-mb-08.patch` (`ee5b5852…`) on `mb` gives `mbo`'s tree to the byte, so the
    two orders meet;
  - dock-rail's `rows/GM-12.patch` and `cure.patch` (both `e13f30fb…`) apply on `rel`, `mb` and
    `mbo`; GM-4b, GM-5 and GM-8 reverse clean on all three;
  - ports-1112's sheet rows 49, 55 and 56 neither apply nor reverse on any of them, as LANDING
    says (their landed forms differ);
  - on `mbo`: rows 67, 65, 71, 218, 86 and 64c apply plain, 85 three-way, and 68 and 167
    conflict, as LANDING says; the stack's cut takes them.
- **Witness page** (`critic4/app/Page.vue`, built at `rel` and `mbo` into `trees/critic4-dist`
  by `critic4/build.sh`; `critic4/probe.mjs`, one browser per run, a context per cell). Round 3
  critic's page and groups, with `&uoh=1` (the root's `unmount-on-hide` false) and these groups
  added:
  - `uoh`: open, close, open, close, open, reading the scrim (shown, computed and inline opacity,
    its animations) after each, and filming the second open;
  - `sidehold`: a press on Clear in the right sheet's header during its open;
  - `holdesc`: a press on Clear held during the open, Escape under it, then let go;
  - `flip`: a close at rest reversed 8 frames in, closed again 6 frames into the reopen;
  - `wheel`: a non-modal right sheet at 1440 opened by a mouse click, with no touch, a wheel on
    its head, foot and body and beside it, during the open, and after it has gone;
  - `wclose`: the same sheet, modal and not, at rest, wheeled over its title while the host
    closes it.

  Chromium (`readings/c-uoh.*`, `c-all.*`, `c-wheel.*`, `c-wclose.*`) and WebKit (`w-all.*`,
  `w-2.*`, `w-sel.json`, `w-uoh-cure4.json`, `w-wclose.*`), light, dark and Reduce Motion where the cell moves.
- **Units** (`critic4/units.sh mbo`, the whole suite, two workers;
  `readings/units-mbo-whole.log`), the typecheck, and my unit witness for B1
  (`critic4/close-lifts-scrim.cells.ts`, run by `critic4/unit-witness.sh`).
- **The exits gate** (`tests-visual/release-11-1-1.spec.ts -g "sheet · "`, `critic4/gate.sh` on a
  clone `trees/critic4g` with the private Vite cache's two files, one worker, no retries;
  `readings/gate/`, read with the record's `r2/taps.py`).
- **Consumers**, from git only: atlas at `df36993` (`u/o45-atlas`, its newest line;
  `u/lv-atlas` is at `d581ebb`, older), Home Assistant at its local `master` (`8d76c2d6e`), and
  keyframes.js, value.js, daraksha, fourier-analysis and gaggle at `origin/master`.

### Blocking

**B1. A close leaves its fade on the scrim, and a scrim the root keeps loses its dim.**
`playTravel` (`detents/travel.ts`) plays a close with `fill: "both"` on the plate, the sampler
and the scrim, so the box shows wholly past its edge until it goes. When the close lands, `land(0)`
(`detents/use.ts`) sets `travel = null` and lets the mount go; it never calls the leg's `stop()`,
whose `lift()` cancels the animations. The plate and the sampler are under the sheet's root
`v-if="present"`, so they leave the document with their animations. The scrim is under
`ModalOverlay`'s `Presence`, which reka force-mounts when the root's `unmountOnHide` is false
(`ModalOverlay.vue` 89 to 93): the scrim stays, hidden, with the close's fade still filling its
last keyframe, opacity 0. The next open plays its own fade over it (`fill: "backwards"`) and, at
rest, cancels it. The old close's fill is then the top of the scrim's stack again, and it wins over
the inline opacity.

The cells (`uoh`, a modal sheet opened, closed and opened twice more, 1.4 s apart):

| build | engine | cell | scrim after the second and third opens | dim's largest step in a frame on the second open |
| --- | --- | --- | --- | --- |
| head | Chromium, WebKit | `uoh=1`, light, dark, right sheet | 0.544 (0.588 on the right sheet), no animation | 0.047 to 0.107 |
| MB-08 | Chromium, WebKit | the same | **0**, inline 0.544, one finished `fill: both` animation | **0.544** (0.588), at the frame the open lands: 440 ms into it in Chromium |
| MB-08 | both | `uoh=1`, Reduce Motion | 0.544 (nothing slides) | 0.048, 0.052 |
| MB-08 | both | the root's default | 0.544 (the scrim unmounts) | 0.047, 0.102 |

The box itself rests where it should (337.61), so the sheet looks open on an undimmed, live-looking
page, and the dim's change is one frame. That breaks "nothing changes instantly" and leaves a modal
sheet without the scrim that says it is modal. No consumer I read sets `unmount-on-hide` on a
sheet's root (atlas, Home Assistant, value.js, keyframes.js, daraksha), but it is a prop of the
package's `Dialog`, and `useKeyboardShortcuts.ts` 412 names it as a supported way to keep content
mounted.

The unit witness, appended to `sheet-travel.test.ts`'s harness, mounts the harness's sheet under
`<Dialog :unmount-on-hide="false">`, opens, closes and lets the close land. It finds the plate gone,
the scrim kept, the close's fade on that scrim with `fill: "both"`, and that fade not cancelled.
It fails on `mbo` on that last line (`readings/unit-witness-mbo.log`).

The cure is to lift a close's animations once the box has gone. As a trial only, I changed
`land(0)` on a branch of my own tree to stop the landed leg after the render that lets the box go
(`const leg = travel; …; if (leg) void nextTick(() => leg.stop());`, `critic4/try-cure.sh`). On
that branch:
- the witness passes (`readings/unit-witness-cure4.log`);
- the sheet and dialog folders pass, 148 tests in 22 files
  (`readings/units-cure4-sheet-dialog.log`);
- in Chromium the `uoh` cells rest at 0.544 (0.588 on the right sheet) after the second and
  third opens, with no animation left on the scrim, and the `flip` cells read as on `mbo`
  (`readings/c-uoh-cure4-summary.txt`);
- in WebKit the same five cells read the same: 0.544, 0.588 on the right sheet, 0.544 under
  Reduce Motion and on the root's default, no animation left (`readings/w-uoh-cure4.json`).

Once the fade is lifted, the hidden scrim's own opacity is 0.28 (the law at 0, since `land(0)`
seats the floor at 0), where the head leaves 0. Nothing shows it: the scrim stays hidden until
the next open's fade covers it, in the same task. A film that reads the scrim's computed opacity
does see 0.28 on the frame before a reopen. The build seat should choose the form, and may want
the scrim to read 0 once the sheet has gone. The cell can go into `sheet-travel.test.ts`.

### Should fix

**S1. LANDING: the combined cure.** LANDING's table gives `cure.patch` as "the head, plain | the
combined cure". It is the same bytes as `rows/mb-08.patch`, which the row above says "does not
land before row 203". A reader who takes the combined cure as the thing to land lands the jump
round 3 found under Reduce Motion (it reads again here in WebKit: 497.99 px in a frame on MB-08
alone; over row 203 the jump comes while the plate's opacity is 0, and the largest step while it
shows is 63 px, the drag's own). Either make `cure.patch` the cut that lands
(`rows/mb-08.over-r203.patch`), or mark its row as the plain cut for the checks, not for landing.

The surfaces lane's LANDING, rewritten at 08:18, still names MB-08's over-row-203 cut as
`71c5bb4b…` (113,838 bytes, 06:57) and the stack's as `9e4894cc…`. Those are now
`rows/49cc730ea/`, and they do not apply over `237e9fa69` or the current head. The cuts that land
are `41795921…` and `f0aeaef6…`. The orchestrator should take the hashes from this lane's
LANDING, not that one.

**S2. The hold has no end if the press's release never reaches the page.** `holdSlide` ends only
on a `pointerup` or `pointercancel` for each pointer it holds, read on the window. A native
`<select>` on a desktop browser opens its menu on the press, and the menu keeps the release, so
the page never sees it. A press on a select in the sheet during the open then holds the sheet part
way in, its foot past the edge, until that pointer's next release anywhere on the page: the next
click for a mouse. A touch whose release is lost is never ended, since a new touch has a new
pointer id; a second press joins the hold and does not end it. The head starts nothing on a press
on a control (`onControl`), so nothing in it waits for that release. I read this from the code; in
headless engines the select's menu does not keep the release, as round 3 found, so I could not
film it. In WebKit (`readings/w-sel.json`) the release of a press on the select 150 ms into the
open reached the page 86 ms after the press; on both builds the box stood still for those frames,
the head's too, and went on to 337.61 once the press was let go. The record lists it as not read.
A select needs no hold (its menu opens on the press, so no click has to find the box), so the
narrowest cure is to leave a press on a select to the slide; a hold that also ends on the
control's `click` or `change` would cover the rest.

### Notes

- **SITES, atlas.** The note opens "three of your sheet stopgaps can go … and one number should
  change", and then asks for two lines of the HF-9 spec as well. Name the spec in that first line.
  value.js's, daraksha's and gaggle's lines are notes with no greeting or sign-off; if they go out
  as messages, they want both. Every line number I checked reads as SITES gives it at the commits
  above: FilterPanel.vue 25, 486, 495 to 497, 503; EntityDetail.vue 20, 465; usePageHold.ts 67 to
  93; SelectionDrilldownPanel.vue 67 and 357; the drawer spec 370, 563 and 565; the entity exit
  spec 106; site-transition.ts 92; Home Assistant's sheet.ts 176, 182, 263 to 277, 317 to 322,
  367 and 487 to 491; keyframes.js's OrbitalDrag.vue 420.
- **SITES, the gate's count.** The atlas note says the exits test closed the sheet on every timed
  tap "in four runs in Chromium and one in WebKit". ROOT's table and LANDING give three
  chromium-phone turns and two webkit-phone turns over row 203, and one Chromium turn each on
  MB-08 alone and over the stack. Take the figure from there.
- **Atlas's `atRest`** (`tests/browser/at-rest.ts`) counts a running animation on the box as
  motion, so it waits out the slide, and reads `--detent-t`, which MB-08 holds at the rung during
  the slide. It stays correct. A paused hold reads as rest; only a spec that presses during the
  open would meet that.
- **Bytes.** MB-08 adds 13,151 bytes to the unpacked package by the record's reading at
  `49cc730ea`, against 11,850 on round 3. That is a large figure for a fix; the brief keeps the
  slide, so I do not block on it.
- **The whole suite** on `mbo`: 2,798 passed. The 39 that failed are in 12 files, and every one of
  them reads a file the archive leaves out: the gate register's and the docs' rows under `docs/`,
  and the dist arms that want `dist/` or `dist-demo/` built. None is a sheet, dialog, overlay or
  slider test. I did not run the suite on `rel`. The typecheck: the source passes, and the test
  project reads the two `FourierField.smoke.test.ts` self-import errors the record names.

### What holds

- **B1 of round 3, the second press.** Chromium, the critic's cells on the current head
  (`readings/c-hold.txt`): `ctl`, `two`, `dbl`, `busy` and `offdrag` at 150 and 220 all rest at
  337.61 with the dim at 0.544. Under the presses the box moves 0.0 px over 16, 26 to 27 and 39
  frames, where the head moves 33.7 to 110.6 px. Clear is clicked once in `ctl` at 150 and 220
  (the head: none), twice in `busy`; Act once in `two`. In `offdrag` the press is dragged 150 px
  off Clear before it is let go: the box holds 0.0 px over 39 frames, nothing is clicked, and the
  sheet then goes on to its rung.
- **The hold on a side sheet.** A press on Clear in the right sheet's header 220 ms into its open:
  in WebKit the box holds 0 px and Clear is clicked, where the head moves 56 px and loses it. At
  150 ms, and in Chromium at both leads, the press met the header's bare surface and the sheet
  went on as a catch. `dbl` on the side sheet rests at 307.2 on both builds.
- **A close under a held press.** Escape while a press holds the open: the sheet leaves from
  where it held, and `leave-finished` comes 413 to 434 ms after the Escape on MB-08 (the head 396
  to 412), in both engines. Nothing is left held.
- **One box size through a turn.** `flip` and `rev`: the bottom sheet keeps 506.39 px and the
  right sheet 716.8 px wide on every frame, in both engines, light, dark and not modal, and ends
  gone or at rest; under Reduce Motion nothing moves. The head's height changes on each.
- **The refused release in WebKit** (not read by the record this round): back to 337.61 in light,
  dark and not modal, and to 307.2 on the right sheet; `park` 590.81 and 665.61; `later` leaves 421
  ms after the host's close. Under Reduce Motion, see S1.
- **G-HF-SCROLL-1 on MB-08** (a non-modal right sheet at 1440, opened by a mouse, no touch): a
  wheel on the head, the foot, and the sheet 90 ms into its open moves the page 0 px; the body's
  region scrolls from 200 to its end (310 in Chromium, 309 in WebKit) and then holds with the page
  at 0; a wheel beside the sheet moves the page 200; after the sheet has gone, a wheel where it was
  moves the page 200. The same on the head, light and dark, both engines.
- **A sheet closing mid-wheel** (`wclose`, `readings/c-wclose.*` and `w-wclose.*`, both engines):
  the right sheet at rest at 1440, a wheel of 40 px every 30 ms over its title, the host closing it
  after the fifth wheel, about 220 ms in. Before the close every wheel is kept. From the close on,
  the wheels pass to the page, the closing sheet taking no pointer: behind a non-modal sheet the
  page scrolls from the first wheel after the close, behind a modal one from the leave, when the
  lock goes. After the sheet has gone every wheel scrolls the page. Nothing stays kept. The head
  does the same, and so does Reduce Motion, where the sheet fades in place.
- **The exits gate's sheet cells** on the current head (`readings/chain.log`,
  `readings/gate/c1-taps.txt`):
  - chromium-phone, one turn (08:47 to 08:51): MB-08 over row 203 passed 3, its 120 ms press 20 of
    20 in 27 taps; the head passed 3, 20 of 20 in 25 taps. The 190, 250 and 400 ms presses landed
    20 of 20 on both. The rise kept one block size, and its largest one-frame share was 0.099 and
    0.107.
  - webkit-phone, one turn on MB-08 over row 203 (08:56 to 08:57,
    `readings/gate/w1-mbo-webkit-phone.*`): the rise passed and the two drags were skipped, as
    in the record's webkit-phone turns; the 120 ms press closed the sheet 20 of 20 in 20 taps, and
    the 190, 250 and 400 ms presses 20 of 20. The rise kept one block size; its largest share 0.099.
    I did not run the head in WebKit.
- **The engine alone, semver.** `sheet/index.ts` exports what the head does; `travel.ts` is
  re-exported by nothing; no file outside `src/components/sheet`, `ModalScrim.vue`, the sheet's tests
  and `tests/setup.ts` changes. No consumer names `useSheetDetents` in code, `data-past-edge` or
  `modal-scrim`.

### Not read

- iOS Safari, an iPhone, an iPad, Firefox; two fingers on glass; a finger in WebKit.
- A native select's menu keeping the release (S2): not reproducible headless.
- The leave cells (repin-leave's `lf`, `wait`, `kwait`, `reopen`, `early`) on the current head:
  the record ran them over `49cc730ea` on the same MB-08 code.
- `mbs`, the cut over the surfaces lane's stack, in a browser: applied and not run.
- Home Assistant's fit during the open, and atlas's own pages: read from their code.

### Runs stopped, and what overlapped

- The guard refused nothing and stopped nothing: no run ended 124 or 137.
- Every WebKit run waited first for the machine's one WebKit lock, held by other lanes' runs (the
  dock-rail critic's among them). While one batch waited I cancelled it, so the Chromium cells,
  the units and the Chromium gate could run one at a time, and queued it again; it ran from 08:55
  to 08:57 (`readings/wk-batch.log`). The WebKit `wclose` run waited for the lock behind the
  surfaces lane's critic and ran from 09:02 to 09:03.
- The first WebKit run's two `dbl` cells on the right sheet failed on my page, which lacked the
  double press. I added it, built both branches again, and ran them in `w-2`.
- The first wheel run read 0 beside the sheet on both builds: on a touch page, a sheet opened
  with no pointer yet seen holds the page's scroll as on touch. The wheel cells now run with no
  touch and open the sheet with a mouse click.

### The critic's trees

Removed once their readings were taken, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`
at 09:01 and 09:03: `trees/critic4` (28 MB), `trees/critic4g` (22 MB), `trees/critic4-dist`
(16 MB), and the gate's caches `trees/.c4-vite-rel` and `trees/.c4-vite-mbo` (10 MB each). No
removal was refused. The page, the scripts (the trial cure in `critic4/try-cure.sh`) and the
readings are in `critic4/`. The other trees under `trees/` are earlier rounds' and the build
seat's; I left them.

## Round 5 (2026-12-04, independent critic)

Model: claude-opus-5-5 (Opus). I did not write the rows.

**Verdict: holds after fixes.** Both of round 4's findings are cured, in both engines. A close
that has landed leaves no fade on a scrim the root keeps: every later open rests at the dim, as on
the head. A press whose release the page never sees ends on its click, by mouse in Chromium and
WebKit and by touch in Chromium, and a mouse's press on a native select is not held. The cut that
lands is `cure.patch`, byte for byte `rows/mb-08.over-r203.patch`, and it cannot land before row
203. A reopen at the very frame a close lands, which no round read, slides in from the edge in
both engines. The units pass, and the exits gate's sheet cells pass on the cut in chromium-phone
and webkit-phone.

One fix before landing (S1): the hold still has no end when both the press's release and its
click are lost, as a context menu on a macOS Control-click keeps them. Nothing blocks.

### How it was read

- **Base.** `release/11.2.0` at `908a3d985`, read with `git -C ~/Programming/.glass-release-1120`
  at 09:50 and again at 10:15, local and on `origin` (`ls-remote`): unchanged, the head the record
  names. My tree `trees/critic5` was a `git archive` of it without the top-level `docs/`, its own
  git root, `node_modules` a link to the main checkout's (`critic5/setup.sh`,
  `readings/setup.log`). Branches: `rel` (the head, tree `b94ee249`), `mb` (`rows/mb-08.patch`,
  `e8b4c1a8`), `r203` (the surfaces lane's `r203.patch`, `98e2fb83`), `mbo` (`r203` with
  `cure.patch`, `e0e60f25`), `st` (the surfaces lane's nine, `ddcdc91c`), `mbs` (`st` with
  `rows/mb-08.over-surfaces.patch`, `42663c13`), and `mbo4` (`r203` with round 4's
  `r4/rows/mb-08.over-r203.patch`, `c35d8f2d`). Every tree is the one ROOT names. Every sha256 in
  LANDING matches its file, and `mbo4` to `mbo` is `r5/round5.diff` to the line.
- **Stacking** (`critic5/stack.sh`, `readings/stack.log`, each check in a private index):
  phone-register's `cure.patch` (`ae79b66d…`) reverses on `rel`, `mb` and `mbo`; repin-leave's
  `landing.patch` neither applies nor reverses anywhere; dock-rail's `cure.patch` and
  `rows/GM-12.patch` (both `4fea6c25…`, as LANDING reads them) apply on all four cuts, and GM-4b,
  GM-5 and GM-8 reverse on all four; `cure.patch` applies only over row 203, `rows/mb-08.patch`
  only on the head, `rows/mb-08.over-surfaces.patch` only over the nine. Capsule-slot's new
  `rows/M-26.patch` touches no sheet, dialog or overlay file.
- **Units** (`critic5/units-br.sh`, two workers; `readings/units.log`): the sheet, dialog,
  slider and `_shared` folders and `public-surface.spec.ts` on `mbo` (330 passed), `mb` (329),
  `mbs` (358) and `rel` (311). Each fails the same seven: the dist arms of `public-surface.spec.ts`,
  which want a built `dist/`. Round 5's test file over round 4's source (`critic5/red.sh mbo mbo4`,
  `readings/red-on-mbo4.log`): its three new cells fail there (the lift, the select, the click) and
  the other 22 pass.
- **Witness page** (`critic5/app/Page.vue`): round 4's critic's page, with the frost sampler's
  edge filmed beside the plate's every frame, and two reopen hooks: `&relf=1` sets the page's
  `open` in the sheet's own `leave-finished` listener, `&remo=1` once the plate has left the
  document. `critic5/probe.mjs` is the build seat's `r5/probe.mjs` with three groups added:
  - `reopen`: the sheet at rest, closed, and opened again by those hooks at the close's landing;
    the reopen filmed, then closed and opened once more and read at rest; bottom and side, the
    root's default and `unmount-on-hide` false, light, dark and Reduce Motion;
  - `losttouch` (Chromium, CDP touch): a tap on Clear during the open, its `pointerup` eaten by a
    page listener ahead of the sheet's;
  - `lostall`: a mouse press on Clear during the open whose `pointerup` and `click` the page both
    eats, then a click on the page 1.2 s later.

  Built at `rel` and `mbo` (`critic5/build.sh`); one browser a run, a context a cell. Chromium:
  `reopen`, `losttouch`, `lostall`, `uoh`, `lost` (`readings/c-a.*`). WebKit: `reopen`, `lostall`,
  `uoh`, `lost`, `sel2` (`readings/w-a.*`). Printed by `critic5/sum.py`.
- **The exits gate's sheet cells** on `mbo` (`tests-visual/release-11-1-1.spec.ts -g "sheet · "`,
  `critic5/gate.sh` on a clone with the private Vite cache's two files, one worker, no retries;
  `readings/gate/`, read with `r2/taps.py`).
- **Consumers**, from git only: atlas at `df36993` (`u/o45-atlas`, still its newest line;
  `origin/master` `e46ec71`), Home Assistant at its local `master`, keyframes.js, value.js and
  daraksha at `origin/master`.

### Blocking

None.

### Should fix

**S1. The hold has no end when the press's release and its click are both lost.** Round 5 ends a
hold on `pointerup`, `pointercancel` or the press's `click`. Where the page sees none of the
three, the hold stands until that pointer's next release anywhere. On macOS a Control-click is a
left press that opens the context menu: the menu keeps the release and no click follows. The same
can hold for a link or an image dragged off by the native drag in WebKit. Headless engines show
neither menu nor drag, so `lostall` stands for them by eating both events:

| engine | head | this cut |
| --- | --- | --- |
| Chromium | the box goes on under the press to 337.61 within 200 ms | **held at 377.97** for 1.2 s, the foot past the edge, until the next press on the page (which, the sheet being modal, closed it) |
| WebKit | the same, 337.61 | **held at 385.14** for 1.2 s, the same |

This is round 4's S2 narrowed: a select no longer starts a hold, and a lost release with a click
ends one. The cure is small: end the hold whole on a `contextmenu` or a `dragstart` from the
sheet, beside the three it reads, whatever pointer they name, since an engine may send either
as a `MouseEvent` with no `pointerId`. Add a unit cell for each. I read the macOS menu and the native drag from the engines' documented
behaviour, not from a run.

### Notes

- **The frost sampler in WebKit.** On the cut, in Playwright's WebKit, the sampler's box reads
  2.2 to 3.0 px ahead of the plate's on the bottom sheet, and up to 4.2 px on the right sheet, in
  the slide's fastest frames, open and close alike (`readings/order2-webkit.log`). The two
  animations report the same start and current time, and the plate read twice in one callback
  reads the same, so the read order is not the cause. The gap is 0 while a hold pauses them, 0 in
  Chromium, and 0 on the head. A frame there moves the box up to 52 px (the right sheet 71), so
  the gap is about a twentieth of one frame's travel. I did not capture paint, so whether WebKit draws the gap is not
  read. `travel.ts` says the two "move as one"; that holds in Chromium, and in WebKit to within
  4 px of computed style.
- **ROOT and LANDING: "reverses clean … on every cut".** phone-register's `cure.patch` does not
  reverse on `mbs` (`styles.css:712`). It fails the same way on `st`, the surfaces lane's nine
  without MB-08, so the change is that lane's row, not MB-08's. Say "the head, the plain cut and
  the cut over row 203".
- **The surfaces lane's LANDING** (08:46) still names `71c5bb4b…` and `9e4894cc…`, which do not
  apply over the head. This lane's LANDING says to take the hashes from here, which is right.
- **The 150 ms `lost` cells.** In both engines the press met the header's bare surface, not Clear,
  so it started a drag, and the page ate the drag's own release: the box stayed mid-drag (Chromium
  435.7, WebKit 464.13; the head in WebKit 460.73). The record does not count it, and neither do
  I: a page that eats a drag's release strands the head's drag the same way.
- **SITES.** Every atlas line it gives reads as it says at `df36993`: `FilterPanel.vue` 25, 486,
  495 to 497 and 503; `EntityDetail.vue` 20 and 465; `usePageHold.ts` 67 to 93;
  `SelectionDrilldownPanel.vue` 67 and 357; the drawer spec 370, 563 and 565; the entity exit
  spec 106; `site-transition.ts` 92 (`LEAVE_WAIT_CAP_MS = 400`). "HF-9" in the atlas note is
  atlas's own spec title, quoted so atlas can find it; no glass id is in any note. The register
  lint finds nothing in ROOT, SITES or LANDING, and no id or lint hit in the cut's source lines.

### What holds

- **B1, the landed close** (`uoh`, three opens 1.4 s apart, the scrim read after each):

  | engine | cell | head | this cut |
  | --- | --- | --- | --- |
  | Chromium | default; `uoh` light, dark, Reduce Motion; `uoh` right sheet | 0.544 (0.588) after each open; hidden scrim 0, inline 0, no animation; dim step 0.047, 0.086, 0.047, 0.028, 0.051 | the same; 0.047, 0.049, 0.047, 0.044, 0.051 |
  | WebKit | the same five | the same; 0.096, 0.096, 0.101, 0.053, 0.103 | the same; 0.095, 0.096, 0.100, 0.053, 0.102 |

- **A reopen at the close's landing** (`reopen`, not read before): opened in the sheet's own
  `leave-finished` (Chromium 412 to 421 ms after the close, WebKit 427 to 430), or once the plate
  has left the document. On the cut, in both engines, light and dark, bottom and right, with the
  root's default and `unmount-on-hide` false, the box's first frame is at the edge (844, the right
  sheet 1024) with the dim at 0, it slides in, and it rests at 337.61 (307.2) with the dim at
  0.544 (0.588), no animation on the scrim and the sampler on the plate. Closed and opened once
  more, it rests the same. Under Reduce Motion it fades in place. The head's shape is the same.
- **S2, the hold's ends.**
  - `lost` at 220 ms, mouse: Chromium, the box held at 377.97 from the press to its click, Clear
    clicked once, rest 337.61; WebKit, held at 383.58, Clear clicked once, rest 337.61. On the
    head Clear got no click in either engine.
  - `losttouch`, CDP touch in Chromium: the tap's click is a `PointerEvent` naming the touch's
    pointer (2), and with the `pointerup` eaten the hold ends on it: Clear clicked once at 150 and
    at 220 ms, rest 337.61. On the head the box moved under the tap, and at 220 ms its click
    landed on Act.
  - `sel2` in WebKit: at 300 ms the press met the select, and the plate's animation ran through
    the press (`running` on every frame) to 337.61. At 220 ms it met the body on both builds.
- **The exits gate's sheet cells on the cut**: chromium-phone 3 passed (10:10 to 10:12; 120 ms
  20 of 20 in 26 taps, 190, 250 and 400 ms 20 of 20; the rise one block size, first head 945, rest
  106); webkit-phone 1 passed and the two drags skipped by the spec's rule (10:13 to 10:14; 120 ms
  20 of 20 in 20 taps, the others 20 of 20; the rise the same).
- **Semver.** `sheet/index.ts` exports `useSheetDetents` from `detents/use`, as on the head;
  `useSheetSlide`, `SheetSlide` and `travel.ts`'s names are module exports that no index
  re-exports. No consumer reads `data-past-edge` or `modal-scrim`.

### Not read

- iOS Safari, an iPhone, an iPad, Firefox; a finger in WebKit; a desktop select's menu, a macOS
  context menu and a native drag (S1).
- Paint in WebKit for the sampler's gap (notes).
- The leave cells (`lf`, `wait`, `kwait`, `reopen`, `early`): not run again. Round 5 sends
  `leave-finished` where round 4 did, in `land(0)` as the mount goes, and the lift comes after it,
  so I take the build seat's readings.
- `mbs` in a browser, the whole unit suite, the typecheck and the bundle figure.

### Runs stopped, and what overlapped

- Thirteen guarded runs from 09:51 to 10:15, each ended 0: none was refused or stopped, and none
  left a process for the guard to kill. Each WebKit run took the machine's one WebKit lock with no
  recorded wait.
- Two light git-only runs (the gate's clone and the stack check) ran beside the Chromium probe.
  No two heavy runs of this seat ran at once.

### The critic's trees

Removed once their readings were taken, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` at
10:15: `trees/critic5` (28 MB), `trees/critic5g` (22 MB), `trees/critic5-dist` (9.7 MB) and the
gate's cache `trees/.c5-vite-mbo` (10 MB). No removal was refused. The page, the scripts and the
readings are in `critic5/`. The other trees under `trees/` are earlier rounds' and the build
seat's; I left them.

## Round 7 (2026-12-04, independent critic)

Model: claude-opus-5-5 (Opus). I did not write the rows.

**Verdict: holds after fixes.** The cut lands as LANDING says: `cure.patch` (`631a185f…`) applies
on `release/11.2.0` at `b172fbfed` and gives tree `d72a7f3a`. Its units, the exits gate's sheet
cells, the bundle figure and the surface spec read as round 6 says. Round 6's cure holds: a native
drag that nobody cancels no longer strands the open in WebKit. I read in a browser, for the first
time over this head, the cells round 6 left at round 5's base: `refuse`, `rev`, `flip`, `holdesc`,
the side sheet's held press, `select`, `wheel` and `wclose`. Each holds on the cut in Chromium and
WebKit, and so does G-HS-3 at rest. Nothing blocks.

One fix before landing (S1): the new `contextmenu` and `dragstart` listeners end the hold even when
the page cancels the event. A page that cancels either keeps the press's release, and in
WebKit after a cancelled menu its click too. The cut then lets the box move under that press as the
head does, where round 5's cut held it. Under Notes, three changes are asked of SITES and LANDING.

### How it was read

- **Base.** `release/11.2.0` read at 11:57 with `git -C ~/Programming/.glass-release-1120`: the
  local ref, its `origin` ref and `ls-remote` all `b172fbfedf44fcc394e6ac935fb716e2c2da26fb`,
  the head round 6 names. My tree `trees/critic7` was a `git archive` of it without the top-level
  `docs/`, its own git root, `node_modules` a link to the main checkout's (`critic7/setup.sh`,
  `readings/setup.log`). Branches: `rel` (the head, tree `4b2c7209`), `mb` (`cure.patch`,
  `d72a7f3a`), `mb5` (round 5's `r5/rows/mb-08.over-surfaces.patch` on this head, `a604d556`),
  and `mbt` and `mbx` for S1 below. Each tree is the one ROOT names. `cure.patch`,
  `rows/mb-08.patch` and `r6/rows/908a3d985/mb-08.over-surfaces.patch` are all `631a185f…`.
- **Stacking** (`critic7/stack.sh`, `readings/stack.log`, `git apply --check` on `rel` and `mb`):
  phone-register's `cure.patch` (`ae79b66d…`) and repin-leave's `landing.patch` (`4e1fb13f…`)
  neither apply nor reverse on either; dock-rail's `cure.patch` and `rows/GM-12.patch` (both
  `5d289cf5…`) apply on both, and GM-4b, GM-5 and GM-8 reverse on both; capsule-slot's `M-26.patch`
  (`28efbdb6…`) shares no file with the cut. The surfaces lane's nine reverse on the head; on the
  cut rows 68, 85, 167 and 203 no longer reverse, since the cut rewrites their lines.
- **Witness page** (`critic7/app/Page.vue`): round 6's page, with the link's click counted and
  two page habits: `&nodrag=1` cancels every `dragstart` and `&noctx=1` every `contextmenu`, each
  from a bubble-phase listener on the document, as a page's own handler would be.
  `critic7/probe.mjs` is round 6's with five groups added (`dragcancel`, `linkplain`,
  `ctxcancel`, `sideref`, `hs3`; `longpress` gave nothing, below). Built at `rel`, `mb5` and `mb`
  (`critic7/build.sh`); one browser a run, a context a cell. Printed by `critic7/sum.py` and
  `critic7/sum2.py`.
- **Consumers**, from git only: atlas at `df36993` (`u/o45-atlas` and `u/dp1-atlas`; its newer
  `u/svf-tool-t0-atlas` descends from it and leaves the files SITES names alone), Home Assistant
  at its local `master` (`662d56d3c`), keyframes.js, value.js, daraksha, fourier-analysis and
  gaggle at `origin/master`.

### Blocking

None.

### Should fix

**S1. A menu or a drag the page cancels still ends the hold.** Round 6 ends every press of a hold on
`contextmenu` or `dragstart`, read in the capture phase on the window, before the page's own
handlers. ROOT justifies it this way: "A `contextmenu` the page cancels still ends the hold … a
Control-click sends no click to land on the box either way", and "ending too early never strands
the sheet". The first half does not hold in WebKit, and the second misses what the hold is for. A
page that cancels the event keeps the pointer stream, so the press's release comes, and the cut has
already let the box run on under it.

`dragcancel`: a real press on the body's link during the open, moved 40 px across and let go, on a
page that cancels `dragstart`. The box's movement from the press to its release, and where the
release met the sheet:

| engine | lead | head | round 5's cut (`mb5`) | this cut |
| --- | --- | --- | --- | --- |
| Chromium | 150 | 87.36 px; the link not clicked | **0.00; the link clicked** | 98.07; the link not clicked |
| | 220 | 35.02; not clicked | **0.00; clicked** | 30.32; not clicked |
| | 300 | 7.89; clicked | **0.00; clicked** | 6.45; clicked |
| WebKit | 220 | 56.53; the release met a body row | **0.00; the release met the link** | 43.74; the release met a body row |
| | 300 | 12.97; the link | **0.00; the link** | 10.35; the link |

In Chromium the link's click came where the release met the link. Playwright's WebKit sent no
click after a cancelled drag on any build, so there the release's target is what was read. At 150
ms in WebKit every build's press met a paragraph, not the link.

`ctxcancel`: a real Control-press on Clear at 220 ms, nothing eaten, on a page that cancels
`contextmenu` (a page with its own menu). In WebKit the page then sees the release **and a click**:

| engine | head | round 5's cut | this cut |
| --- | --- | --- | --- |
| WebKit | 36.53 px; the release met Act, the click went to their common parent | **0.00; Clear clicked once** | 14.53; the release and the click met the header |
| Chromium | 15.82; no click | 0.00; no click | 6.90; no click |

The cut is never worse than the head in these cells. It gives back, for a page that cancels either
event, the loss MB-08's hold was made to cure: a press during the open whose target moves away
under it. None of the consumers read cancels either event inside a sheet (keyframes.js cancels
`contextmenu` on its scene, outside its sheet), so no site sees this today.

The cure: end the presses only when the page has not cancelled the event, read once its dispatch
is over. A cancelled one leaves the press to its release or its click. A sketch, for the reading
only (`critic7/sketch.py`, `readings/sketch.diff`):

```ts
function endPresses(event: Event) {
    const mine = holding;
    setTimeout(() => {
        if (event.defaultPrevented || !mine || holding !== mine) return;
        pressing.clear();
        if (!resume) resume = requestAnimationFrame(runOn);
    }, 0);
}
```

Two unit cells (`critic7/cells.py`, after round 6's drag cell: a cancelled `dragstart`, and a
cancelled `contextmenu`, each followed by the press's release) fail on the cut and pass on the
sketch. Round 6's two cells and the other 25 pass on both (`readings/cells.log`: `mbt` 2 failed,
27 passed; `mbx` 29 passed). Choosing between the cure and the sketch is the build seat's.

### Notes

- **SITES, Home Assistant.** The note reads HA at `8d76c2d6e`; HA's local `master` is now
  `662d56d3c`, 27 commits on, and `frontend/src/tiles/sheet.ts` changed. The watch is now at lines
  315 to 320 (was 317 to 322), the header with Back at 365 to 394 (was 367 to 396) and
  `onUpdate:open` at 489 to 493 (was 487 to 491); the fit (263 to 277) and the observers (176,
  182) did not move. HA now reports its close on glass-ui's `leave-finished` (`onLeaveFinished:
  report`, line 425), and returns focus to the opener after it. On the cut that event comes later
  than on the head in every close I read: 423 ms after a refused drag's later close against 399
  (Chromium) and 427 against 408 (WebKit); 431 and 451 ms after a reopen's second close against 377
  and 401. HA has no cap on it (1,200 ms only for a hidden page), so nothing breaks. The note
  should name the new lines and say the report and the focus return come that much later.
- **LANDING, what stacks.** The surfaces lane's `r64c.patch` (`c69c8c52…`, waiting on LF-9 there)
  changes `sheet/styles.css` and applies on the head and on the cut, alone and with `cure.patch`;
  LANDING names the nine and not it. ports-1112's `57-pager-end-dot-whole.patch` applies on the
  head and the cut, so "all on the head … apply to neither" is not true of that row; it touches
  no sheet file.
- **The side sheet's refused drag in Chromium.** In my first run, the cut's two side-sheet
  `refuse` cells (modal `no`, and non-modal `park`) asked the host nothing and rested at the 0.35
  rung, where the head's asked. The machine was loaded, and the 8-step drag took 360 to 465 ms
  instead of 112, so the release's speed varied. Four repeats each (`sideref`, every move marked):
  the head asked in 3 of 4 and rested at 0.35 once, the cut the same. In WebKit both asked in
  every cell. That is load, not the cut, and earlier rounds read one such cell the same way
  (`r4/readings/c-refrev.json`, `mb4`).
- **Long press.** A CDP touch held 800 ms on the link sent no `contextmenu` in headless Chromium,
  so those cells read nothing about a long press (`readings/c-new.json`, `longpress`). Android's
  long press is still not read.
- The register lint finds nothing in ROOT, SITES or LANDING or in the cut's added lines. No id
  sits in the cut's source comments.

### What holds

- **Round 6's cure** (`linkplain`, a link dragged during the open with nothing cancelled): in
  WebKit round 5's cut strands the open at 386.72 to the end of the film, and this cut rests at
  337.61, as the head does. In Chromium the drag sends `pointercancel` and all three rest.
- **Over this head, the cells round 6 did not run again** (`readings/c-reg*`, `w-reg-summary.txt`;
  Chromium 12:07 to 12:10, WebKit 12:11 to 12:17):
  - `refuse`, bottom sheet, light, dark and Reduce Motion, modal and not, mouse and (Chromium)
    touch: the host was asked once, and the sheet springs back to 337.61 431 to 455 ms after the
    release (the head 428 to 455), or fades out and back in under Reduce Motion (231 to 255 ms);
    it parks at 590.81 under `park`; and under `later` it slides out at the size it had reached
    (in Chromium 450.5 and 440.95 px tall) where the head shrinks to 171. The dim follows the slide frame by
    frame; its largest step (0.074) is on a frame where the box moved 38 px.
  - `rev` and `flip` (light, dark, Reduce Motion, non-modal, side): one size on every frame (506.4,
    the side 716.8), where the head's shrank to 214 to 367 px tall (the side sheet to 42 to 279 px
    wide) before it turned. Each rests at 337.61 (307.2), or leaves.
  - The side sheet's held press at 220 ms: the box moved 0 px under it and Clear was clicked once,
    in both engines; on the head it moved 66 and 65 px and Clear was not clicked.
  - `holdesc`: Escape under a held press closes the sheet, and it slides out under the press, in
    both engines, as on the head.
  - `select`: a mouse's press on the select is not held (the plate's animation runs through it).
  - `wheel` (a non-modal right sheet at 1440): the page moves 0 px under a wheel during the open,
    on the head, on the foot and on the list past its end (318 px in Chromium, 317 in WebKit), 200
    px beside the sheet and 200 px once it has gone, on the head and the cut alike. `wclose` (a
    wheel every 30 ms on the title, the host closing 150 ms in): the 5 wheels before the close
    were kept and every wheel after it passed to the page, on both builds, since the closing
    sheet is inert on the head too; none was kept once the plate had gone.
- **G-HS-3 at rest on the cut** (`hs3`, Chromium mouse and CDP touch): a press on Clear dragged
  150 px up moves the box 0 px and clicks nothing; a tap clicks Clear once; the title and the grip
  each drag the sheet up a rung to 84.41 (0.9). Same as the head.
- **Units** (`critic7/units.sh`, two workers, `readings/units.log`): the head 344 passed, the cut
  364, each with the same seven `public-surface.spec.ts` cells that want a built `dist/`. Round
  6's file over round 5's source on this head: its two new cells fail, the other 25 pass.
- **Bytes and surface** (`critic7/bytes.sh`, `readings/bytes.log`): the cut packs 3,190,754, 13,601
  over the committed 3,177,153, and the verifier passes it at its own figure; with that `dist/`,
  `public-surface.spec.ts` passes 100 of 100. The commit that lands the cut must rebind the
  ratchet, as LANDING says.
- **The exits gate's sheet cells on the cut** (`critic7/gate.sh` on `trees/critic7g` with the
  private Vite cache's two files, one worker, no retries; `readings/gate/`, read with
  `r2/taps.py`): chromium-phone 3 passed (12:21 to 12:23; 120 ms 20 of 20 in 22 taps, 190, 250
  and 400 ms 20 of 20; the rise one block size, first head 945, rest 106).
  webkit-phone 1 passed, the two drags skipped by the spec's rule (12:42 to 12:44; 120 ms 20 of
  20 in 21 taps, 190, 250 and 400 ms 20 of 20; the rise one block size, first head 945, rest
  106). No cell failed, so no base turn was needed.
- **Semver.** `sheet/index.ts` exports `useSheetDetents` by name; `useSheetSlide`, `SheetSlide` and
  `travel.ts` are re-exported by nothing. No consumer reads `data-past-edge` or `modal-scrim`.
  Atlas's `atRest` (`tests/browser/at-rest.ts`) reads the inline `--detent-t`, which the cut holds
  at the rest size through the slide, but it also counts a running finite animation as motion, and
  the slide is one, so its waits still end at rest.
- **SITES, atlas.** Every line it gives reads as it says at `df36993`.

### Not read

- iOS Safari, an iPhone, an iPad, Firefox; Android's long press; macOS's own menu and drag in a
  shipping browser.
- The leave cells (`lf`, `wait`, `kwait`, `reopen`, `early`): not run again. The tree is byte for
  byte the one round 6 read them on. The closes I filmed above give `leave-finished` on the cut
  19 to 54 ms after the head's, in line with SITES' figures for atlas.
- The typecheck and the whole unit suite.

### Runs, stopped runs, and the trees

- Nine guarded runs from 12:01 to 12:44, each ended 0: none was refused or stopped by the guard,
  and none left a process for it to kill. No run of this seat overlapped another. Plain git
  reads, the apply checks and the Python summaries ran outside the guard.
- I stopped two WebKit runs of my own (`readings/w-new.stopped.log`) while each waited for the
  machine's WebKit lock, at about 12:03 and 12:07. Neither had started, so the guard logged no
  start and nothing was left behind. I stopped them so that my Chromium runs would not run beside
  a WebKit run once the lock came free. All their cells then ran in one WebKit run from 12:11.
  The webkit-phone gate waited from 12:23 to 12:42 for the lock, while the machine's load stood
  at 37 to 74, then ran.
- One light run (`critic7/cellrun.sh`, the unit cells for S1) ran at 12:03, beside no browser run.
- My trees were removed once their readings were taken, each logged in
  `~/.dev-logs/disk-reclaim/DELETED.tsv`: `trees/critic7` (28 MB) and `trees/critic7-dist`
  (9.7 MB) at 12:26, `trees/critic7g` (22 MB) and its gate cache `trees/.c7-vite-mb` (10 MB) at
  12:44 (`readings/reclaim.log`). No removal was refused. The page, the scripts and the readings
  are in `critic7/`. The other trees under `trees/` are earlier rounds' and the build seat's; I
  left them.

## Round 9 (2026-12-04, independent critic)

Model: claude-opus-5-5 (Opus). I did not write the rows.

**Verdict: holds after fixes, and the fixes are two lines of SITES.** `cure.patch`
(`5d200f87…`) lands as it is. It applies on `release/11.2.0` at `b172fbfed` (unchanged from
14:11 to 14:42) and gives tree `7ad07dc8`. The change from round 6's cut is `r9/round9.diff` byte
for byte. Its two unit cells fail over round 6's source and pass on the cut. The bytes, the
surface spec and the typecheck read as ROOT says. The exits gate's sheet cells pass in both
engines. The round-7 critique's S1 change (a menu or a drag the page cancels leaves the press to
its release) holds in Chromium and WebKit, in more places than the build seat read:
- the menu at 150 and 300 ms;
- dark, and not modal;
- the side sheet, modal and not;
- a control that cancels its own menu;
- a window listener that cancels the menu before the sheet hears it;
- the drag cancelled dark, not modal and on the side sheet.

In every one of these the box moved 0.00 px under the press and the release met what was
pressed. An uncancelled menu or drag still ends the hold, in both engines. Round 5's and round 6's
cells, G-HS-3 at rest and G-HF-SCROLL-1's wheel cells all hold on the cut. Nothing blocks.

Two letters in SITES should change before they go out (L1, L2): keyframes.js's says something
about its scene that cannot happen, and Home Assistant's leaves out that its own sheets hold
controls that cancel the menu. Neither touches the cut.

### How it was read

- **Base.** `release/11.2.0` read at 14:11 and again at 14:42 with
  `git -C ~/Programming/.glass-release-1120`. The local ref, the `origin` ref and `ls-remote` all
  gave `b172fbfedf44fcc394e6ac935fb716e2c2da26fb`. My tree `trees/critic9` was a `git archive`
  of it without the top-level `docs/`, its own git root, with `node_modules` a link to the main
  checkout's (`critic9/setup.sh`, `readings/setup.log`). Its branches:
  - `rel`, the head, tree `4b2c7209`;
  - `mb6`, round 6's cut `r6/rows/b172fbfed/mb-08.patch` (`631a185f…`), tree `d72a7f3a`;
  - `mb9`, `cure.patch`, tree `7ad07dc8`.

  Each tree is the one ROOT names. `git diff mb6 mb9` equals `r9/round9.diff`. `cure.patch` and
  `rows/mb-08.patch` are both `5d200f87…`, 126,222 bytes.
- **Stacking** (`critic9/stack.sh`, `stack2.sh`, `readings/stack.log`; `git apply --cached
  --check` in a private index):
  - phone-register's `cure.patch` (`ae79b66d…`) and repin-leave's `landing.patch` (`4e1fb13f…`)
    neither apply nor reverse on the head or the cut.
  - The slider press row (`b83fefdf…`), dock-rail's `cure.patch` and `rows/GM-12.patch`
    (`5d289cf5…`), the surfaces lane's `r64c.patch` and `lf2.patch`, and ports-1112's `57` apply
    on both, and the cut applies over each.
  - The surfaces lane's rows 68, 85, 167 and 203 reverse on the head and not on the cut; 65, 67,
    71, 86 and 218 reverse on both.
  - slider-1112's `149-touch-intent` (both forms) touches `use.ts` and neither applies nor
    reverses. Its change is a comment, landed on the head as `48226de2a`, which the cut carries
    as context.
  - capsule-slot's `M-26.patch` now reads `6af83e43…` (written 14:07; LANDING names `28efbdb6…`).
    It still shares no file with the cut, and neither applies nor reverses.
- **Units** (`critic9/cells.sh`, light, two workers, `readings/cells.log`):
  - `sheet-travel.test.ts` on the cut: 29 of 29 pass.
  - The same file over round 6's source: the two new cells fail (`[true, true, 2]`); the other
    27 pass.
  - The sheet and dialog folders: 188 pass on the cut and 166 on the head.
- **Bytes and surface** (`critic9/bytes.sh` inside one heavy run, `readings/allheavy.log`). The
  cut packs 3,190,840, with the build's generation `97b02a1c…`, the same as round 9's. The
  verifier fails it at the committed 3,177,153 and passes it at 3,190,840. With that `dist/`,
  `public-surface.spec.ts` passes 100 of 100. `vue-tsc --noEmit` on the source exits 0.
- **Witness cells** (`critic9/app/Page.vue`, the build seat's `r9/app` with two more page habits,
  and `critic9/probe.mjs`, `r9/probe.mjs` with two more groups). The habits:
  - `&ctxbtn=1`: Clear cancels its own `contextmenu`, as `@contextmenu.prevent` would.
  - `&ctxwin=cancel`: a window capture listener, added at load and so before any the sheet adds,
    cancels every menu and stops it there.
  - `&ctxwin=stop`: the same listener stops the menu without cancelling it.

  The groups: `ctxmore`, the Control-press at 150 and 300 ms, and at 220 ms dark, under Reduce
  Motion, not modal, on the side sheet modal and not, and under each habit above; and `dragmore`,
  the cancelled drag dark, under Reduce Motion, not modal and on the side sheet.

  Built at `rel`, `mb6` and `mb9`, one browser a run and a context a cell. Chromium ran 14:24 to
  14:30 and WebKit 14:35 to 14:40, the WebKit run under `--exclusive webkit`. They gave 42 S1
  cells, 42 more cells, and on the cut the regression groups (55 cells in Chromium, 47 in WebKit).
  No cell errored and no page threw. Tables: `readings/c-s1-table.txt`, `c-more-table.txt`,
  `w-s1-table.txt`, `w-more-table.txt` (`critic9/s1tab.py`, round 9's table made side-aware),
  and `c-reg-summary.txt`, `w-reg-summary.txt` (`sum2.py`).
- **The exits gate's sheet cells** on `trees/critic9g` at `mb9` through the private Vite cache,
  one worker, no retries (`critic9/gate.sh`, `readings/gate/`, read with `r2/taps.py`).
- **Consumers**, from git only:
  - atlas at `2a548b3` (`u/svf-tool-t0-atlas`, its newest ref, which descends from `df36993`);
  - Home Assistant at its local `master` (`e149ce61e`);
  - value.js (`b447e4304`), keyframes.js (`fae4b7c4`), daraksha (`2ae018b`), fourier-analysis
    (`8fa4188`) and gaggle (`648b2b05`) at `origin/master`.

### Blocking

None.

### Should fix

These are record fixes only: `cure.patch` and its hash do not change.

**L1. SITES, keyframes.js: the scene's menu.** The letter says: "Your scene cancels the context
menu (`OrbitalDrag.vue` line 425). A press on a control in the sheet while it slides in still
holds it until that press lifts; a menu your scene cancels does not cut that hold short." The
listener at line 425 is on the scene's own surface (`useEventListener(surface, "contextmenu",
…)`, the surface CubeTarget hands it). The controls sheet is a `SheetContent` in
`ControlsPaneWrapper.vue` (line 252), and its plate is portalled to the body, outside that
surface. So the scene never sees, and never cancels, a menu raised in the sheet. A Control-click
on a control in the sheet while it slides in opens an uncancelled menu, which ends the hold as
on any page. The sentence suggests the scene's habit reaches the sheet; it does not. Either drop
the bullet or say that the scene's listener sits outside the sheet and plays no part in it.

**L2. SITES, Home Assistant: its sheets hold controls that cancel the menu.** The round-7 critique
said no consumer cancels either event inside a sheet. Home Assistant's do:
- `frontend/src/tiles/gesture.ts` lines 125 to 128: `onContextmenu` calls `preventDefault()` and
  runs the tile's `hold`.
- The plant group sheet renders `PlainTile` rows (`frontend/src/cards/glass-plant/group_sheet.ts`
  line 297), which bind those listeners (`frontend/src/tiles/capsule.ts` line 73).
- The light sheet renders `ControlRow` (`frontend/src/tiles/light_sheet.ts` line 298;
  `frontend/src/tiles/tile.ts` line 225).

On the cut, a press on such a row while the phone sheet slides in holds the sheet. If the press
becomes a Control-click (a mouse in a window 600 px wide or less) or an Android long press, the
menu that follows is cancelled by HA, so the sheet keeps holding until the finger or button
lifts. HA's own `hold` opens its sheet in the meantime. Round 6's cut would have let the sheet
run on at the menu. Nothing breaks, but this is the one site where the round's change is live.
The HA letter should say so in a line.

### Notes

- **LANDING, capsule-slot.** `M-26.patch` is `6af83e43…` now, not `28efbdb6…`; it still shares no
  file with the cut. Name the new hash, or "as read at 13:02" as now.
- **A menu the page stops at the window before the sheet hears it** (`&ctxwin=stop`). A page
  listener added before the hold, at window capture, that stops the menu without cancelling it
  hides the menu from the sheet. In WebKit the release never comes, so the hold lasts until the
  next press: the box held at 390.71 (round 6's cut 385.93) until the page click, about 1.4 s
  later. In Chromium the release came and ended it. Round 6's cut does the same, so this round did
  not cause it, and it needs a page that both stops the menu at the window and leaves it
  uncancelled. With `&ctxwin=cancel` (stopped and cancelled) both cuts hold at 0.00 and the
  release ends the hold in both engines. The 11.2.1 item in LANDING about the armed press is the
  same family; this one could go beside it.
- **Uncancelled Control-press in headless Chromium.** With nothing cancelled, the menu ends the
  hold and the box runs on, and headless Chromium still sends the release. At 150 and 220 ms the
  release met Act or the header (round 6's cut the same), and Chromium sent no click. A shipping
  Chrome on a Mac keeps that release for its menu. That is the design, and it is not a defect.
- The register lint finds nothing in ROOT, SITES or LANDING, or in the cut's added lines. No id
  sits in the cut's source comments.

### What holds

**The round-7 S1 cells over the head**, the box's movement from the press to the release, in px
(my runs; the build seat's figures agree within a few px):

`dragcancel` (the body's link pressed during the open, moved 40 px across, on a page that cancels
every `dragstart`):

| engine | lead | head | round 6's cut | this cut |
| --- | --- | --- | --- | --- |
| Chromium | 150 | 98.10; the release met a paragraph | 98.08; a paragraph | **0.00; the link, clicked** |
| | 220 | 30.32; a paragraph | 34.96; a paragraph | **0.00; the link, clicked** |
| | 300 | 5.21; the link, clicked | 7.91; the link, clicked | **0.00; the link, clicked** |
| WebKit | 150 | 128.09; the press met a paragraph | 0.00; the press met a paragraph | 0.00; the same |
| | 220 | 52.25; a paragraph | 44.87; a paragraph | **0.00; the link** |
| | 300 | 10.46; the link | 8.73; the link | **0.00; the link** |

`ctxcancel` (a real Control-press on Clear at 220 ms, on a page that cancels every menu):

| engine | head | round 6's cut | this cut |
| --- | --- | --- | --- |
| Chromium | 15.89; the release met Act, no click | 7.95; Clear, no click | **0.00; Clear, no click** |
| WebKit | 33.56; Act, the click on their parent | 13.79; the header, the header clicked | **0.00; Clear, Clear clicked** |

The further cells (`ctxmore`, `dragmore`), each on the cut. Where a figure shows the head or
round 6's cut moving, it is the box's movement under the same press there.
- The menu at 150 and 300 ms: 0.00 in both engines (the head 44.17 and 6.39 in Chromium, 86.33
  and 8.90 in WebKit). At 150 the press met Act in Chromium and a bare part of the sheet in
  WebKit, and the release met the same.
- Dark, and not modal: 0.00 in both engines. The release met Clear, and in WebKit Clear was
  clicked. The head moved 20 to 35 px.
- The side sheet, modal and not: 0.00, measured on its left edge, in both engines; the release
  met Clear. The head moved 37 to 61 px, and round 6's cut up to 19.
- Clear cancelling its own menu (`ctxbtn`): 0.00 in both engines (round 6's cut 9.70 and 14.53).
- A window listener that cancels and stops the menu (`ctxwin=cancel`): 0.00 on both cuts, since
  the sheet never hears the menu, and the release ended the hold.
- The drag cancelled dark, not modal and on the side sheet: 0.00 in both engines, where the head
  moved 10 to 71 px and round 6's cut 30 to 63.
- Under Reduce Motion nothing slides, so the hold never starts: the box stood at its rest on all
  three builds, and in WebKit Clear was clicked.

Every open came to rest at 337.61 (the side sheet at 307.2). The cancelled menus on the cut
rested 441 to 531 ms after the press in Chromium and 481 to 516 in WebKit, and the cancelled
drags 791 to 867 and 766 to 797. The press is held to its release, about 85 ms in for the menu
and 400 ms for the drag.

**An uncancelled menu or drag still ends the hold.** In Chromium, `ctrlfree` at 150, 220 and 300
ms rested at 337.61 442, 423 and 369 ms after the press (round 6's cut 414, 432 and 372), and
`lostall` with the menu, the drag and a real Control-press 431, 463 and 427. In WebKit, which
sends no release after the menu, the box rested 431, 414 and 480 ms after the press (round 6's
cut 432, 414 and 464), and a link dragged at 220 rested at 548 (the same). `lostall` as the
round-7 critic wrote it (release and click eaten, nothing else) holds until the page click on
both cuts, as round 9 reads.

**Over the cut, the cells this round's change does not reach** (`*-reg-summary.txt`):
- `freeze`, `sidehold`, `lost`, `losttouch`: the box moved 0.00 under every press that met
  Clear, Clear was clicked where it was pressed, and in `two` the second pointer's Act was
  clicked in Chromium. A press that met the header's bare surface and moved 150 px up dragged
  the sheet, in WebKit at 150 ms (135 px), as ROOT says.
- `holdesc`: Escape under the press closes the sheet, and it slides out.
- `select` (Chromium): a mouse's press on the select is not held. In WebKit the press met a
  paragraph, so that cell read nothing there.
- `refuse`: the host was asked once. The bottom sheet sprang back to 337.61 428 to 455 ms after
  the release in Chromium and 439 to 450 in WebKit, and the side sheet to 307.2 at 470 and 421.
  It parked at 590.81 under `park`, and under `later` it slid out. Under Reduce Motion the one 497 px jump lands on a frame at opacity 0, as
  on the head.
- `rev` and `flip`, light, dark, Reduce Motion, not modal and on the side sheet: one size on every
  frame (506.4; the side sheet 716.8).
- **G-HS-3 at rest** (`hs3`, by mouse in both engines and by CDP touch in Chromium): Clear dragged
  150 px up moves the box 0 px and clicks nothing, and a tap clicks Clear once. The title and the
  grip each drag the sheet up a rung, to 84.41 (0.9).
- **G-HF-SCROLL-1** (`wheel`, a non-modal right sheet at 1440, light and dark): the page moved
  0 px under a wheel during the open, on the head and on the foot. The list scrolled to its end
  (318 px in Chromium, 317 in WebKit) and then the page held still. A wheel beside the sheet, and
  one once it had gone, moved the page 200 px.
- `wclose` (a wheel every 30 ms while the host closes the sheet, Reduce Motion too): 5 wheels
  kept before the close, 45 passed after it, and none kept once the plate had gone.

The largest one-frame steps in Chromium's side-sheet cells (178 to 295 px) are the head's and
round 6's cut's too under this load (`critic7/readings/c-reg-summary.txt`: 179 to 422). WebKit's
are 70 to 112.

**The exits gate's sheet cells on the cut:**
- chromium-phone, 14:30 to 14:32: 3 passed. The 120 ms presses closed the sheet 20 of 20 in 25
  taps; at 190, 250 and 400 ms 20 of 20 each; the rise kept one block size (first head 945, rest
  106).
- webkit-phone, 14:40 to 14:42: 1 passed and 2 skipped by the spec's own rule. 120 ms 20 of 20 in
  21 taps, 190, 250 and 400 ms 20 of 20, and the same rise.

No cell failed, so no base turn was needed.

**Semver.** `sheet/index.ts` exports `useSheetDetents` by name only. The package's 70 exports
reach `sheet` through `./sheet` alone, so `useSheetSlide`, `SheetSlide`, `SheetSlideReturn` and
`travel.ts` are reachable by no import. No consumer's source reads `data-past-edge`,
`modal-scrim` or either name; Home Assistant's hits are its built bundle under `www/glass/`.

**SITES, the rest.**
- Every atlas line it names reads as it says at `2a548b3`, as at `df36993`:
  - `FilterPanel.vue` 25, 486 and 495 to 503;
  - `EntityDetail.vue` 20 and 465;
  - `usePageHold.ts` 67 to 93 (`src/platform/chrome/surfaces/`);
  - `SelectionDrilldownPanel.vue` 67 and 357;
  - `site-transition.ts` 92;
  - the drawer spec's 370, 563 and 565, and `EntityDetail.exit.browser.spec.ts` 106.
- Atlas's `src` cancels neither event, so "your drawer cancels neither" holds.
- Home Assistant's lines (176, 182, 199, 263 to 277, 315 to 320, 365 to 394, 404 to 409, 425, 489
  to 493) read as SITES gives them at `e149ce61e`. Its `leave-finished` still comes before reka's
  close-auto-focus on the cut: `useHeldLeaveFinished` sends it from a synchronous watch on
  `present`, before the render that unmounts the content. So HA's `reported` guard is set when
  focus goes back.
- value.js's and daraksha's sheets are modal and have no detents.

### Not read

- iOS Safari, an iPhone, an iPad, Firefox; Android's long press; a shipping browser's own menu
  and drag.
- The leave cells (`lf`, `wait`, `kwait`, `reopen`, `early`). The tree is byte for byte the one
  round 9 read them on, and they close with no press held, so the change cannot reach them.
- The whole unit suite, and the test project's typecheck.
- Prettier on the two changed files (not in `node_modules`, as round 9 found).

### Runs, stopped runs, and the trees

- Five guarded runs, each ended 0. None was refused or stopped, and none left a process for the
  guard to kill (`~/.claude/guard/log/guarded.log`). No two of them overlapped:
  - 14:15 to 14:16 `critic9/cells.sh` (light);
  - 14:22 to 14:23 `critic9/allheavy.sh` (heavy: the witness builds, the bytes, the surface spec,
    the typecheck);
  - 14:24 to 14:30 the Chromium cells (browser);
  - 14:30 to 14:32 the chromium-phone gate (browser);
  - 14:35 to 14:42 `critic9/wk.sh` under `--exclusive webkit`: the WebKit cells and the
    webkit-phone gate. It waited for the lock from 14:32.
- The guard printed its zone warning on the WebKit run (in use 60,185, far below its line); it
  refused nothing. No run of mine was stopped.
- Plain git reads, the private-index apply checks, the consumer reads and the summaries ran
  outside the guard. One shell line that removed a private index file was refused by the
  permission check. I wrote the check again as `critic9/stack2.sh`, which rewrites the index with
  `read-tree` and removes nothing.
- My trees were removed once their readings were taken, each logged in
  `~/.dev-logs/disk-reclaim/DELETED.tsv` (`critic9/reclaim.sh`, `readings/reclaim.log`):
  - `trees/critic9` (29 MB) at 14:32;
  - `trees/critic9g` (22 MB), `trees/critic9-dist` (9.7 MB) and `trees/.c9-vite-mb9` (10 MB) at
    14:42.

  No removal was refused. The page, the scripts and the readings are in `critic9/`. The other
  trees under `trees/` belong to earlier rounds and the build seat; I left them.
