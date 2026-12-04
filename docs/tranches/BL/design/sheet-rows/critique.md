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
