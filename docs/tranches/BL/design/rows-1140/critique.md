# The carousel rows for 11.4.0: critique

## Round 1

Critic: claude-opus-5-5, asserted from its own system identity. Begun 15:26 and written by
16:17 on 2026-12-15 (times from `date`). My own base: `git archive v11.3.0` (f4f316d1d)
without `docs/`, made its own git root at `trees/critic` with `node_modules` a link to the
main checkout's. Each patch went on its own branch there. The tree and its one harness
build were deleted once their readings were taken, and both deletions are logged in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. The main checkout was read with `git -C`, `git log`,
`git show` and `git archive` only. The consumers were read at the heads SITES names.

I read in full: LANDING, ROOT, SITES, the CHANGELOG lines, `cure.patch` and the eight row
patches, the build's `tools/` (`witness.mjs`, `judge.mjs`, `build.sh`, `film.sh`,
`bytes.mjs` and the harness) and its readings. I also read the train's F-13 to F-18 and
F-15 rows, TOTALITY row 28 and its item list, the carousel ROOT (§1, §1.2, §4 and §13),
`audit/hassio-r13/PLACED.md` (LF-20, LF-27, LF-35), `audit/triage-1119/PLACED.md` (G3),
INBOUND O-347, O-413, O-414 and the owner's no-trailing-zero ruling, and atlas's
`GLASS-RELAY.md` rows G-F1 and G-F3.

**Verdict: holds after fixes.** The rows do what LANDING says in both engines, and they
apply, stack and type-check as claimed. Three items block:

- B1, a regression: a lift that never reaches the strip freezes the Carousel's index.
- B2: SITES writes to atlas about a Carousel that atlas's live line does not have.
- B3: LANDING routes a dozen of this lane's rows to runs that do not exist.

### Blocking

**B1. A lift the strip never hears freezes the Carousel's index (F-17 with F-16).**

F-17 gates the IntersectionObserver's commit and `scrollsnapchange` on `!start`, beside
the `!start` gates v11.3.0 already had in `rest()` and `settle()`. `start` is cleared only
by a `touchend` or `touchcancel` that bubbles to the strip. A touch event goes to the node
the finger came down on, and if that node has left the document, the event never reaches
the strip. `start` then stays set, and the strip commits nothing more: not the drag's
landing, not a later wheel, trackpad stroke or keyboard scroll. That holds until the next
touch on the strip.

F-16 makes this reachable on purpose. Its slot prop changes under the finger, at the drag's
first scroll and again after 150 ms held still. A page that swaps a slide's content on it
removes the node under the finger, as in `<video v-if="active && !moving">` with a poster
`v-else`, which is the heavy-live-member case F-16 is for. On v11.3.0 the observer still
committed after such a lost lift.

- Paint, Chromium (`critique-r1/swap.chromium.json`): a build of the cure whose slide
  content is keyed on `moving` (`critique-r1/probe/carousel-hero.swap.vue`). A real CDP
  touch carries the hero 0.75 of the strip, holds 300 ms and lifts. In 8 of 8 cells (light
  and dark, 1440 and 390, motion allowed and reduced), the strip rests on member 1 with
  member 0 still active, so the caption and dots are wrong. A wheel of one pitch then takes
  the strip to member 2, and member 0 stays active.
- Logic (`critique-r1/probe/critic-r1.test.ts`, first test): the same lost lift, then a
  wheel's crossing and rest. It passes on v11.3.0 (index 2) and fails on the cure (index 0).

**Fix.** At `touchstart`, listen for `touchend` and `touchcancel` on the touch's own target
as well: a node that left the document still receives its touch events. Or treat `start`
as lifted once `start.target` is no longer inside the strip. Add the probe as a unit test,
and the swap cell to the films.

**B2. The atlas letter describes a home deck atlas's live line does not have (SITES).**

SITES reads atlas at `~/Programming/atlas` `u/lv-atlas` (d581ebb) and gives it "the home
deck (`HeroStage.vue`, the slides and the pager dock)". No `HeroStage.vue` exists on
`u/lv-atlas`, nor on atlas's four newest branches (`u/o82-int5-atlas`, `u/o82-int4-atlas`,
`u/o87-glass3-atlas`, `u/o87-reliable-atlas`). On `u/lv-atlas`,
`@mkbabb/glass-ui/carousel` is imported only by
`src/platform/chrome/DashboardPreview.browser.spec.ts`; the home's `DashboardHero.vue`
mounts no Carousel; the line pins glass 10.1.0. The study's hero mount names
"sci-report dashboards/home/hero/HeroStage.vue", an older home.

The letter's first three paragraphs, and its request to watch a drag on the deck, are
about a Carousel atlas does not ship today. Reread atlas's live line and rewrite the row
and the letter: what reaches it is the ✕ on its Sheets, the Cards inside them, and the
Carousel only where the preview spec puts one.

**B3. LANDING's "Not built" table sends rows to runs that do not exist.**

TOTALITY row 28 is the only taker of G-F1, F-15's rows, G-F3 and the no-trailing-zero read,
and its ledger says every item has one home. The table sends G-F1 and LF-16's feature part
to "a sheet lane", G11 to "a popover round", LF-23, LF-24 and LF-36 to "a design lane",
G14 with study G17 (a) to "a menus round", and study G7 to "a select round". Section 4.2 has no such run for 11.4.0:
`sheets-1121`, `b6-menus` and `b22-design` are 11.2.1's, or BM-14 and BM-15's. These rows
leave the ledger with no owner.

Two of these rows already have the owner's yes, from 2026-11-19 (INBOUND O-414): study
G7, a short select opening at its trigger (sent to "a select round"), and study G9, 1.25 as
the coarse default ("not reached"). G9 also decides the size LF-35's ✕ ships at on a phone: 24 px today, 20 px after
G9. Unless the two land together, every site sees the ✕ change twice.

**Fix.** Name this lane's round 2, or an existing run the orchestrator agrees to, for each
row, and land G9 with LF-35 or say why not.

These rows are scope, not a fault in the patches: the eight built rows can land once B1
is cured.

### Minor

**M1. A throw inside the dip leaves the strip held, or hidden (F-13).**

`dipTo()` raises `programmatic` before `el.animate()`. `reveal()` clears `dip` and lowers
`programmatic` before its own `el.animate()` and before `out.cancel()`. Neither curve
token has a fallback, by design, so an empty or invalid value throws a TypeError:

- `--ease-in`: the hold never drops, and the strip commits nothing again (logic probe,
  second test: index stays 2 after the reader moves the strip to 1 and it rests; v11.3.0,
  which has no dip, commits 1).
- `--ease-apple`: the out leg's `fill: "forwards"` leaves the strip at opacity 0 for good,
  and the seat never runs.

Failing loud is the owner's rule, and the error is loud. A dead or invisible Carousel is
more than the failure needs. Read both curves before any state changes.

**M2. Two reduced dips in one release (stacking).**

BM-3's `playSpring` (`docs/tranches/BM/build/bm-3/cure.patch`, `playReduced`) adds a 100 + 100 ms
reduced dip for any translate or scale it plays, on the `ease-in-out` keyword over the
whole 200 ms. F-13 reads `--ease-in` out and `--ease-apple` in, chosen by ROOT §13's P0a
table. LANDING's stacking does not name BM-3. One curve pair for both, or a stated reason,
keeps the owner from seeing two dips.

**M3. 205's line names only the Dialog case.**

On the page the root relay is `--radius-ctx: 16px` with `--radius-inset: 0px`. Every Card
now publishes `--radius-inset: var(--card-pad)`. A box inside a page-level Card that
derives its corner as `ctx − inset` goes from 16 px to 4 px at 1440 and 8 px at 390. The
build's own card cell reads it: `md` row 16 on RED, 4 on GREEN. That fits the pairing law,
and I found no consumer that derives inside a page-level Card without its own inset
(fourier's two readers set `--radius-inset: 1px`; Home Assistant's plates publish their
own). It is still something a site sees, and the CHANGELOG line and the letters should
say it.

**M4. LF-27's line and the Home Assistant letter give the wide-screen figures only.**

At 390 the space series transposes: a room Card pads 12 px (8 px at `sm`), and its row
draws 12 px, not 4. Say "one family step under the corner: 20 px on a wide screen, 12 px
on a narrow one".

**M5. F-16's line says `moving` falls "after 150 ms with no scroll where the browser sends
none".**

In code the 150 ms idle calls `rest()` in every engine, including under a finger held
still mid-drag. The swap cell removes 32 nodes in one drag, four for each of the 8
slides. So `:running="active && !moving"` starts the active slide's figure while a
finger holds the strip between two slides. ROOT §4 said so; the CHANGELOG line should too.

**M6. F-16 under Reduce Motion.**

The line says `moving` is true "from ... a press". Under Reduce Motion it rises at the
seat, 100 ms after the press, and in Chromium it never paints true (LANDING says so). The
build's `moving` judge skips the travel check under reduce. RED fails there only because
the slot passes no `moving` at all, so the reduce half proves that a boolean is passed,
not when it rises. State the reduced timing in the line, or judge the WebKit frame.

**M7. F-13 and F-17 also change `<DeckStage register="snap">`.**

DeckStage mounts the same arm, and `useDeckSnap()` (a public export of `/deck`) now
returns `moving`. The CHANGELOG names only the Carousel. No consumer mounts DeckStage or
calls `useDeckSnap`: I checked atlas `u/lv-atlas`, value.js, keyframes, fourier, daraksha,
Home Assistant `master` and the invitation. A line saying so is enough.

### Nits

- **F-38's read misses one text.** EasingPicker's `aria-valuetext` prints `toFixed(3)`
  ("x 0.250, y 1.000"), which is spoken, not seen. The visible readout already strips
  zeros with `+n.toFixed(3)`. Name it in the read, or strip it the same way. The rest of
  the read holds on source: NumberField, Metric, and Progress's and Timeline's rounded
  percents. The Slider prints only the page's `valueText`, and glass has no chart.
- **"D-68" is atlas's docket id** (`GLASS-RELAY.md:67`), not BL's. Glass's own hold is
  `audit/triage-1119/PLACED.md:24` (G3: "HELD: not built until atlas confirms after the
  owner's first preview").
- **"F-38" collides with BL `PLAN.md`'s F-38**, as LANDING notes. Take a free number.

### What held

- **Apply and identity.** All eight row patches and `cure.patch` apply alone on my archive
  of v11.3.0, and their sha256 prefixes match LANDING. The build's `trees/t` `master` has
  the tag's `src`, `tests` and `demo` tree hashes, and its `cure` diff equals my
  application of `cure.patch` byte for byte. So `trees/dist-red` and `trees/dist-green`
  (built 8 s after the cure's commit) are builds of exactly v11.3.0 and the cure, and I
  filmed on them.
- **Unit tests.** On the cure, the rows' files pass 62 of 62. The deck, carousel, card,
  dialog and sheet folders pass 307 of 309, and the two failures are my own probes. The
  cure's tests on v11.3.0's source fail 12: F-17 1, F-13 5, F-16 3, LF-20 1, 205 and LF-27
  2. Each row patch alone passes the deck, carousel and card tests: F-13 58, F-16 55,
  F-17 54, 205 52, LF-27 53.
- **Checks.** vue-tsc (`tsconfig.src.json`) is clean on the cure. Bytes match:
  `useDeckSnap` 1664 → 1983 B, card CSS 1068 → 1080 B.
- **The build's films, recounted** from each cell's `holds`: final Chromium 64 of 64,
  final WebKit 64 of 64, RED lift 8 of 16 in each engine (the 0.4 controls).
- **F-13's claims the build did not film** (`critique-r1/green.*.json`, Reduce Motion,
  light and dark, 1440 and 390):
  - Turn round (dot 1, then dot 0 40 ms later): no seat, rest on 0, active 0.
  - Retarget (dot 1, then dot 2): one seat, on 2.
  - A press in the in leg (dot 1, then dot 2 150 ms later): two seats, both at opacity 0,
    rest on 2.
  - A wheel 30 ms into the out leg: the strip fades back in from 0.52 to 0.69 and lands
    where the wheel takes it.
  - A short wheel, then a press: the press waits, then seats once at opacity 0.
  - A finger down and up 30 ms into the out leg (Chromium): no seat, rest on 0.
  - Results: WebKit 20 of 20, Chromium 24 of 24. Every seat the arm makes lands at opacity
    0. No member's ink moves more than 0.367 in a 60 Hz frame in any cell the arm drives;
    the wheel cells' larger steps are the wheel's own scroll. After each cell, a wheel of
    one pitch still commits (44 of 44).
- **F-17 in Chromium with real touch** (`critique-r1/red.chromium.json`,
  `green.chromium.json`):
  - A 0.3 flick: the coast commits member 1 about 85 to 110 ms after the lift, on RED and
    GREEN alike.
  - A 0.62 drag turned back 0.1 at the lift: at 1440 RED flicks the dots 0 → 1 → 0 across
    the lift (1 at 323 to 337 ms, 0 at 535 to 560 ms), and GREEN changes nothing.
- **LF-20 to its own witness** (PLACED.md: arrows choose nothing, Enter and Space one
  each). Two ArrowRights, Space, ArrowLeft, Enter: GREEN 8 of 8 (4 in each engine), with 0,
  0, 1, 1, 2 updates; RED 0 of 8.
- **LF-35 with the dock branch.** A three-way `git merge-file` of v11.3.0 + LF-35 against
  `bl/dock/wi8` (base 3dcbcec54) keeps `size-(--ui-glyph)` in both files. DialogContent
  merges clean. SheetContent's one conflict is 11.3.0's own `:weight` line against the
  dock's `portalAttrs`, not LF-35's. `size-(--ui-glyph)` already ships in Alert.
- **205's recipe.** The README's ruled Card draws on the Card's `::after`. Glass's rungs
  no longer claim it (the grain overlay is retired, `glass.css:56`), and the rung's
  `position: relative` holds the rule in place.
- **Consumers.** No site uses `corner="room"` (Home Assistant `frontend/src`, the
  invitation, atlas, value.js, keyframes, fourier, daraksha), so LF-27's padding change
  reaches none today. Home Assistant's `frontend/src/tiles/css/plate.css:17-23` sets the pair
  LF-27 makes redundant, and its comment dates the rule to LF-27's release. fourier's featured row is
  `projection="none"`, as its letter says.
- **Writing.** The register lint finds nothing in LANDING, ROOT, SITES, the CHANGELOG
  lines, or any line the patches add. No added source comment carries an id, and no letter
  carries an internal id.
- **Semver.** `moving` on `CarouselContext`, on the slot and on `useDeckSnap()`'s return is
  F-16's new API, which the train allows ("New API"). `activation` is LF-20's prop, placed
  as a feature. No other public name is added.

### Files

- `critique-r1/witness.mjs`: this round's films. One browser per run, a context per cell,
  each closed in `finally`, and its server stopped on exit.
- `critique-r1/swap.sh`: rebuilds the swap variant on a tree like mine and films the swap
  cell.
- `critique-r1/probe/critic-r1.test.ts`: the two logic probes, with how to run them.
- `critique-r1/probe/carousel-hero.swap.vue`: the hero mount with `swap=1`.
- Readings, each with its log:
  - `critique-r1/green.{chromium,webkit}.json`, `red.chromium.json`: the dip, flick and
    reverse cells.
  - `swap.chromium.json`: B1 in paint.
  - `toggle3-{red,green}.{chromium,webkit}.json`: LF-20's witness.
- Every run went through `guarded`; WebKit under `--exclusive webkit`. Unit runs and
  vue-tsc ran `--light`.
- On disk from this round: `critique-r1/` (about 120 KB). Neither of my trees remains.

## Round 2

Critic: claude-opus-5-5, asserted from its own system identity. Begun 16:52 and written by
17:56 on 2026-12-15 (times from `date`). My own base: `git archive v11.3.0` (f4f316d1d),
made its own git root at `trees/c2` with `node_modules` a link to the main checkout's, one
branch per row, `cure`, and one trial branch of my own. The tree and its three harness
builds were deleted once their readings were taken, and each deletion is logged in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. The main checkout was read with `git -C`, `git log`,
`git show` and `git archive` only. Consumers were read at the refs named below.

I read in full: LANDING, ROOT, SITES, the CHANGELOG lines, `cure.patch` and the ten row
patches, `tools/` (`witness.mjs`, `build.sh`, `film2.sh`, `bytes.mjs`, the harness entry and
the hero mount), `readings/SUMMARY-r2.md`, round 1's critique and probes. Also TOTALITY row
28 and its items, RELEASE-TRAIN's 11.4.0 rows F-1 to F-18, carousel ROOT §1.2, §4 and §13,
RULINGS-10 for the dock's Select and touch cells, and BM-3's `playReduced`.

**Verdict: holds after fixes.** Round 1's three blocking items are cured as LANDING says,
and the ten rows apply, stack, type-check and measure as claimed. Two items block:

- B1, a regression in F-17: a second finger anywhere on the screen hides the lift, and the
  Carousel's index freezes, as round 1's B1 did.
- B2: SITES reads the invitation on a line from 12-02. Its later lines put glass on the
  guests' pages, and the letter says the guests see nothing.

### Blocking

**B1. A second finger on the screen hides the lift, and the index freezes (F-17).**

`onTouch` takes `event.touches[0]` as the strip's finger and an empty `touches` as the
lift. `touches` lists every finger on the screen, wherever it came down. So when a second
finger is down anywhere when the strip's finger lifts, the arm hears no lift. When that
second finger then lifts off the strip, the strip never hears it. `start` stays set.

The same holds when the second finger comes down first: `start` is then that finger. v11.3.0
had the same reading, but a stuck `start` there held only `rest()`'s commit and a waiting
press, and the observer still committed. F-17 gates the observer and `scrollsnapchange` on
`!start`, so now nothing commits: not the drag's landing, a wheel, a trackpad or a keyboard
scroll. That lasts until the next one-finger lift on the strip.

Round 2's `hear()` listens only on the first finger's node, so two fingers on two slides
the page swaps out freeze it too. sci-report's newest home deck swaps a slide's plate for
its card as the strip moves (`useSlideMounts(..., strip.moving)`, `HeroStage.vue:48`).

- Logic (`critique-r2/probe/critic-r2.block.ts`, `probe.sh`). Three tests, each with
  identifiers and changed touches as a browser sends them:
  - a thumb resting outside the strip, then a drag and a wheel;
  - a thumb put down outside during the drag;
  - two fingers on two slides the page swaps out.
  
  All three pass on v11.3.0 and fail on the cure and on `rows/F-17.patch` alone
  (index 0 where the strip rests on 1, then 0 where a wheel takes it to 2).
- Chromium, a real two-point CDP touch (`critique-r2/witness2.mjs`, cells `thumb` and
  `thumb2`). Light and dark, 1440 and 390, motion allowed and reduced, then a wheel of one
  pitch.
  - RED (v11.3.0): 16 of 16.
  - GREEN (the cure): 0 of 16. The wheel takes the strip to member 1 and member 0 stays
    active.
  - The window's log (`green.chromium.json`, `thumb2`) shows why: the strip's finger lifts
    with `touches.length` 1, and the thumb lifts off the strip with 0.
- WebKit, the touch events in the page, as the lane's `swap` cell sends them:
  - RED: 16 of 16.
  - GREEN: 0 of 16. The strip rests on member 1 with member 0 active, and a wheel to
    member 3 leaves member 0 active.

**Fix.** Follow the strip's finger by its `identifier`: take `changedTouches[0]` at
`touchstart`, and read the lift as the event in which that identifier leaves `touches`.
`critique-r2/critic-trial.patch` (0598b7f277824c68, +8 −1 in `onTouch`) does this on the
cure. Results on the trial:

- my three probes: pass;
- deck and carousel unit tests: 50 of 50;
- vue-tsc (`tsconfig.src.json`): clean;
- Chromium `thumb` and `thumb2`: 16 of 16;
- the lane's own `lift` and `swap` cells, rerun on the trial (`critique-r2/readings/trial-lane.chromium.json`): 24 of 24;
- WebKit `thumb` and `thumb2`: 16 of 16.

The lane's unit helper `touchAt` sends neither identifiers nor `changedTouches`. The trial
falls back to `touches[0]` when `changedTouches` is empty, so those tests still pass. Add
the three probes as unit tests with identifiers.

**B2. SITES reads the invitation on a line from 12-02 (SITES, the invitation's row and
letter).**

`~/Programming/wedding` has no remote. Its `master` (5f77d43, 12-02) has no glass on the
guests' pages, and the letter rests on that: "Only the admin uses glass, so the guests'
pages see nothing from 11.4.0." Every newer line I read puts glass on the guests' pages:
`day-a-2005` (8908007, 12-10) and `extras-1214` (569f91e, 12-14). On `extras-1214`,
`package.json` pins glass 11.2.2. The guests' `src/` imports Button, Card, the dock, Input,
LabeledField, Popover, Textarea, ToggleGroup and the deck core (`useDeck` in
`src/deck/Deck.vue`), and sets no `--ui-coarse-scale`.

So G9 changes every guest's buttons, fields and glyphs on a phone, the ✕ is moot there, and
205 reaches the guests' Cards. This is round 1's B2 in another site.

**Fix.** Read the invitation at the line it serves (the newest is `extras-1214`; ask if
another is live). Then rewrite its row and its letter for the guests' pages.

### Minor

**M1. A flick turned back at the lift shows a member the strip leaves (F-17).**

`witness2.mjs` cell `reverse`, Chromium, 8 cells a build: a carry of 0.8 of the strip
forward, then 0.2 back in 36 ms, and a lift.

- GREEN: the lift commits the nearest member (1), active from 4 to 7 ms after the lift. The
  strip flings back to 0, and member 0 is active again 31 to 67 ms after the lift, a blink
  of 24 to 61 ms.
- RED: member 1 was active from 99 to 201 ms before the lift to 27 to 47 ms after.

Both make the same two changes, so this is no regression. GREEN's comes as a blink at the
lift: the dots, the caption, `v-model:active` and `change` twice within about 40 ms.

The train allowed "`scrollsnapchanging` or the nearest member read at `touchend`", and the
build chose the second. Either of two changes would avoid the blink:

- read the engine's chosen target at the lift where it has one;
- commit at the lift only on a still strip, as 11.1.2's lift line did, leaving a fling to
  the observer and the rest.

Say which in owner question 1, which today asks only whether the lift reads late.

**M2. The atlas letter's sheet corner is 20 px; it is 24.**

SheetContent publishes `--radius-ctx: var(--radius-3xl)`, which is 1.5rem, the same as
the Dialog. 20 px is the Sheet's `--radius-inset`. The atlas letter says "the Card's 16 px
rather than the sheet's 20". The CHANGELOG's "(24 px and 20 px)" reads the same way: give
the corner as 24 for both.

**M3. The atlas letter's restore line does nothing where it says.**

"If the larger size suits a panel better, `--ui-coarse-scale: 1.5` on its root brings it
back." `--ui-scale` is declared only on `:root` (`light-dark.css`), and every token derived
from it resolves there (`sizing.css`; `dock/styles/density.css` explains the freeze). So a
panel's own `--ui-coarse-scale` changes nothing; only `:root` does, for the whole site.
`sizing.css`'s "on `:root` or a scope" says the same, and is v11.3.0's.

**M4. G7 and the dock redesign's Select cells.**

LANDING says a short Select opened from the dock now opens anchored above it. The dock
run's witnesses that open a Select from a dock at 390 are not named:

- trig8's `select-touch` and `select-touch-item` (MEASURE-10 and -11, RULINGS-10:318);
- RU-241's "a dock Select's exit".

If those lists hold seven options or fewer, G7 changes the form they read. I did not find
that harness under BL's records, so I could not count its options. Name the cells in
Stacking for the dock run to reread.

### Nits

- G7 reads `optionsSet` from reka-ui's internal Select root context (2.10.1; glass's range is
  `^2.10.1`). Glass already reads `open`, `triggerElement`, `contentId` and `onOpenChange`
  there. A reka release that renames it throws in the open watcher: loud, as it should be.
  It is still worth a line in the comment.

### What held

- **Apply and identity.** The ten row patches and `cure.patch` apply alone on my archive of
  v11.3.0, and every sha256 prefix matches LANDING. My `cure` branch's `src` tree is the lane
  tree's `cure` (d2641a06) byte for byte.
- **Round 1's items.**
  - B1's single-finger swap is cured. The lane's `swap` and `lift` cells pass on my trial,
    which keeps round 2's `hear()`.
  - B2's atlas and sci-report reads hold: atlas `u/lv-atlas` is d581ebb, pins glass 10.1.0,
    and uses the Carousel only in `DashboardPreview.browser.spec.ts`. sci-report
    `u/o82-int5-sci` is 6ad67165, pins glass 11.3.0, and reads `strip.moving`.
  - B3's owners exist in section 4.2.
  - M1's order is right in code: each leg's `animate()` comes before the state it guards.
  - M3 to M7's lines are in the CHANGELOG.
- **Unit tests.**
  - The scoped files on the cure: 125 of 125.
  - The whole suite on the cure (`critique-r2/vitest-full-cure.txt`): 372 files pass;
    11 fail with 38 tests. The same 38 fail on v11.3.0
    (`critique-r2/vitest-failing-files-base.txt`), every one for `docs/` or a built `dist/`
    the archive lacks. So the whole suite, which LANDING lists as not run, adds no failure.
- **Bytes**, re-measured with `tools/bytes.mjs` on extracts of v11.3.0 and the cure:
  `useDeckSnap` 1664 → 2046 B, card CSS 1068 → 1080 B, SelectContent 2702 → 2757 B, tokens
  2052 → 2053 B. These are LANDING's figures.
- **Stacking.**
  - `cure.patch` applies over BM-5's and BM-6's cures.
  - Over BM-3's, only the comment hunk in `carousel/styles.css` is rejected. With it set
    aside, the deck, carousel, card, select and toggle-group tests pass 115 of 115 over
    BM-3.
  - BM-3 leaves `--ease-in` and `--ease-apple` as they are.
- **205.** Glass's own `ctx − inset` readers (the segmented track, the configurator's layer)
  publish their own pair. The ladder rungs read `--radius-ctx` alone, so inside a Card on
  the page they still read 16, and inside one in a Dialog 16 where they read 24, as the
  CHANGELOG says. The lane's card cell holds the Card's own corner at 16 in the Dialog on
  RED and GREEN.
- **F-89.** No visible face prints a fixed decimal. Every `toFixed` in `src` writes a motion
  variable, a CSS percent or EasingPicker's spoken text. LabeledSlider prints no value, and
  Metric's compact form keeps at most one place.
- **SITES' coarse-scale reads.** value.js, fourier, keyframes and daraksha each set 1.25 on
  `:root`, so G9 changes nothing there. fourier's coarse spec reads the resolved scale.
- **Writing.** The register lint finds nothing in LANDING, ROOT, SITES, the CHANGELOG lines or
  the patches' added lines, nor in this section.

### Notes

- The run's brief names G-F1, G-F3 and F-15's other rows. LANDING sends them to a third round
  of this run, which is the orchestrator's question 7, so `release-1140` should not start
  on round 2 alone.

### Files

- `critique-r2/probe/critic-r2.block.ts` and `probe.sh`: the three logic probes.
- `critique-r2/witness2.mjs`: cells `thumb`, `thumb2` and `reverse`. One browser per run, a
  context per cell, each closed in `finally`, and the server stopped on exit.
- `critique-r2/build.sh`: the builds, as the lane's `build.sh`, on the critic's tree.
- `critique-r2/tools/witness.mjs`: the lane's witness, copied unchanged so its readings land
  in `critique-r2/readings/`.
- `critique-r2/critic-trial.patch`: the identifier trial.
- Readings:
  - `{red,green,trial}.{chromium,webkit}.json`;
  - `readings/trial-lane.chromium.json`;
  - the film logs;
  - `vitest-full-cure.txt` and `vitest-failing-files-base.txt`.
- Every run went through `guarded`: browser runs in its browser pool, WebKit under
  `--exclusive webkit`, unit runs, the builds and vue-tsc `--light`. A whole-suite run on
  v11.3.0 waited for a heavy slot and was cancelled. The 11 failing files ran on v11.3.0
  instead.
- On disk from this round: `critique-r2/` (about 1 MB). `trees/c2` and its three builds are
  deleted.

## Round 3

Critic: claude-opus-5-5, asserted from its own system identity. Begun 23:01 and written by
23:41 on 2026-12-15 (times from `date`). A first round 3 critic seat began about 19:05 and
was cut off by the usage limit; it left `critique-r3/` (its tools, one probe, readings to 22:57) and
three trees: `trees/c3`, its own git root from `git archive v11.3.0` without `docs/` with
`node_modules` a link to the main checkout's, and the builds `trees/c3-red` and
`trees/c3-green`. I reused all three after checking them:

- `c3`'s `master` has v11.3.0's `src`, `tests` and `demo` tree hashes (f4f316d1d).
- Its `row-F-17`, `row-F-16`, `row-F-13`, `row-G7` and `cure` branches have exactly the trees of
  those patches applied to `master` (`git apply --cached` on a scratch index, tree hash
  against tree hash).
- `c3-red` carries the 1.5 coarse scale and no dip; `c3-green` carries `changedTouches`,
  `--ease-apple` in the Carousel's chunk and the 1.25 scale. Both were built after the branches
  were committed.

I reran the first seat's shadow cell myself and did not take its readings on trust. My files
sit beside its files under `c3b` names. The main checkout was read with `git -C`, `git log`,
`git show` and `git archive` only. The consumers were read with `git grep` and `git show` at
the refs named below.

I read in full: LANDING, ROOT, SITES, the CHANGELOG lines, `cure.patch`, the ten row patches
(their sha256 prefixes match LANDING, and each applies alone on v11.3.0, as does `cure.patch`),
the cure's `useDeckSnap.ts` and `SelectContent.vue` whole, `_shared/overlay/outside.ts`, the
lane's `tools/` and rounds 1 and 2's critiques. I also read TOTALITY row 28,
RELEASE-TRAIN's F-13 to F-18, RULINGS-10's Select and touch lines, and reka-ui 2.10.1's
`SelectRoot` and `SelectContent`.

**Verdict: holds after fixes.** Round 2's two blocking items are cured as LANDING says, and
the ten rows apply, measure and film as claimed. One item blocks:

- B1, a regression in F-17: a lift inside a slide's shadow root is still lost, and the
  Carousel's index freezes, as in rounds 1 and 2.

### Blocking

**B1. A lift inside a slide's shadow root is lost, and the index freezes (F-17).**

`hear()` listens on `event.target` as the strip's listener sees it at `touchstart`. For a
touch inside a shadow root, that target is the shadow host, not the node the finger came down
on. The lift goes to the inner node. If a component swaps that node inside its own shadow root
as the strip moves, the lift's path ends at the detached inner node and reaches neither the
host nor the strip. `start` then stays set, and the observer, `scrollsnapchange` and `rest()`
commit nothing: not the drag's landing, a wheel, a trackpad or a keyboard scroll. That holds
until the next touch on the strip. This is F-16's own case one level down: a web component
that draws a live canvas while `active && !moving` and a still image otherwise, swapped
inside its own shadow root.

- Paint, Chromium, a real CDP touch (`critique-r3/readings/c3b-{red,green}-shadow.chromium.json`,
  `critique-r3/tools/witness-c3.mjs`, cell `shadow`). An open shadow root fills the hero's
  slide on show, and its inner node is swapped at the drag's fourth move. The finger carries
  the strip 0.75 of a pitch, holds 300 ms and lifts, and then a wheel of one pitch follows.
  Light and dark, 1440 and 390, motion allowed and reduced:
  - RED (v11.3.0): 8 of 8.
  - GREEN (the cure): 0 of 8. The strip rests on member 1 with member 0 active, and the wheel
    takes it to member 2 with member 0 still active.
  - Each cell's log shows the lift heard by the inner node alone, out of the document.
- WebKit, the touch events in the page with identifiers and changed fingers, composed, as the
  lane's cells send them (`c3b-{red,green}-shadow.webkit.json`): RED 8 of 8; GREEN 0 of 8,
  resting on member 1 with member 0 active, and a wheel to member 3 leaving member 0 active.
- happy-dom does not retarget across a shadow boundary. The unit probe
  (`critique-r3/probe/critic-r3.test.ts`, second test) passes on the cure, so paint is this
  row's witness.
- The CHANGELOG line says "the lift counts even when the page has swapped out the element
  the finger came down on." It does not when that element is inside a component's shadow root.

**Fix.** Listen on the first node of the touch's path: `hear(event.composedPath()[0] ??
event.target)`. `critique-r3/critic-trial.patch` (+2 −1 on the cure, one line of code and one
of comment) does this. Results on the trial (built as `trees/c3-trial`, since deleted):

- shadow: Chromium 8 of 8, WebKit 8 of 8, committing member 1 at the lift and the wheel's
  member after it;
- `thumb`, `thumb2` and `swap2`: Chromium 24 of 24, WebKit 24 of 24;
- every cell of the lane's `witness.mjs`: Chromium 80 of 80, WebKit 80 of 80;
- the deck and carousel unit tests: every lane test passes (53), and so does the first
  seat's shadow probe;
- vue-tsc (`tsconfig.src.json`): clean;
- `useDeckSnap` 2094 → 2107 B.

A closed shadow root hides its nodes from `composedPath()`, and there the lift is still lost
until the next touch on the strip, which round 3's `touchstart` rule clears. LANDING should
say so beside the fix.

### Minor

**M1. `moving` stays false through the dip's out leg, so a heavy slide starts, stops and
starts again under Reduce Motion (F-16 with F-13).**

The press sets the index at once, and `dipTo()` does not raise `moving`. `seat()` raises it
100 ms later, and `rest()` lowers it. So the CHANGELOG's own recipe, `:running="active &&
!moving"`, reads true for the pressed slide at the press, false at the seat and true at rest.
With motion allowed it reads false, false, true, because `seat()` raises `moving` at the press.

- Logic (`critique-r3/probe/critic-r3b.test.ts`): reduced motion gives `[true, false, true]`;
  motion allowed gives `[false, false, true]`.
- For a slide that mounts a `<video>` or a canvas on that recipe, this is two mounts and an
  unmount per press under Reduce Motion, which is what F-16 is for preventing. The CHANGELOG
  states when `moving` rises under Reduce Motion, but the recipe it shows does not hold there.

**Fix.** Raise `moving` in `dipTo()`. Lower it in `reveal()` when no seat follows (a press
back to the member on show, a finger, a wheel), since no scroll would end it there. The
reduced clause in the F-16 line then goes.

**M2. SITES' invitation row and letter.**

- The served line moved after SITES was written. `refine` is now c7fa8a1 (23:03), which
  merges `extras-1214` and was shipped on the owner's word of 23:00. Its served build
  (`~/Programming/wedding/.worktrees/refine/dist`, 23:03) has the Extras page, and the RSVP card is off
  (`src/rsvp-on.ts`: `RSVP_ON = false`). The letter's ask, "tell me if the buttons and the
  RSVP card's choices still sit well", now points at a card guests do not see; the Extras
  viewer's buttons are what a guest meets.
- The RSVP form pins `--ui-scale: 1` on itself (`@utility rsvp-form`, `src/styles.css:2246`
  on b170528 and on c7fa8a1; the served CSS has `.rsvp-form{--ui-scale:1;…}`). Glass's field
  reads `--ui-scale` directly for its side padding and the textarea's padding
  (`_shared/field/control.css:111` and `:186-191`), so inside the form those read 1 on any
  pointer. The fields' side padding stays 12 px, and the note's height does not change. The
  heights come from tokens resolved on `:root` and do change: the large fields go from 66 px
  to 55 and the choices from 60 px to 50. The letter's "their side padding from 18 px to 15
  and the note a few pixels shorter" is wrong on both lines.
- The rest holds on the served line. The Extras viewer is the invitation's own scroll row,
  not glass's Carousel. `ExtrasPop.vue` takes glass's Button and Card, and `src/styles.css`
  still imports no Card sheet, so 205 does not reach the guests.

**Fix.** Reread the invitation at `refine` c7fa8a1. Drop the padding and note figures, and
point the ask at the Extras viewer's buttons and Home's.

**M3. "Under a finger nothing commits" overstates a hand-off between two fingers (F-17).**

When the strip's finger lifts while a second finger is still on the strip, the lift commits,
and the second finger's carry then commits as it passes the middle of a member.
`critique-r3/probe/critic-r3.test.ts`, first test, gives `[0, 1, 1]` against `[0, 0, 1]`,
on the cure and on v11.3.0 alike, so this is no regression. Either follow a finger that is
still on the strip, or say "the finger that came down on the slides" in the CHANGELOG line and
in the row's comment.

### Nits

- Stacking says `bl/dock/wi8` changes `DialogContent.vue` and `SheetContent.vue`. It also
  changes `SelectContent.vue` (a `hold` on the dock participation) and `tokens/sizing.css`
  (dock tokens). Three-way merges over their common base (v11.2.2, 3dcbcec54) leave no
  conflict from the rows in any of the four. SheetContent's one conflict is v11.3.0's own,
  and neither dock change meets G7 or G9. Name both files.
- RULINGS-10:556 (item 198) opens a popover, a menu and a Select from a dock seat at 1440 and
  390, and reads every other seat at 0 ± 0.5 px. G7 changes the form of that Select at 390 if
  it has seven options or fewer. Add it to the cells the dock run rereads.
- `CarouselContext` is a public type, and F-16 adds a required field to it. A page that builds
  the object itself (a test double, say) stops type-checking. No consumer at the refs below
  names it. A line in the F-16 entry is enough.
- SITES' heads have moved since 19:00: sci-report's newest line is e8c121b9 (a CSS change to
  the report's year control) and Home Assistant `master` is bb4dbe8a6 (no `frontend/`
  change). Their rows hold.
- LANDING's WebKit `dip`, 12 of 12, does not repeat. In two WebKit films GREEN held 11 of 12
  (`c3b-green-all.webkit.json`, `c3b-green-dip.webkit.json`). Each time one hero cell failed,
  a different cell each time, with an ink step of 0.428 and then 0.492 against the bound of 0.4.
  The trial, whose dip is the same code, held 12 of 12. Read from one frame to the next, the
  largest step in every WebKit dip cell is 0.339, and 0.221 in Chromium. After the seat, WebKit
  delivers frames 1 to 10 ms apart, and the judge's 17.5 ms window then spans two steps. The dip
  holds. Judge consecutive frames, or give the bound with that reading.
- The first seat's `hand` cell (two fingers on the slide, `critique-r3/readings/*-hand.*`)
  never moved the strip (`moved: false` in every cell), so it shows nothing. M3 rests on the
  logic probe instead.

### What held

- **Round 2's items.**
  - B1: the second-finger cells hold on the cure. Chromium `thumb`, `thumb2` and `swap2`:
    RED 24 of 24, GREEN 24 of 24 (`c3b-{red,green}-2f.chromium.json`). WebKit GREEN 24 of 24
    (`c3b-green-2f.webkit.json`).
  - B2 and round 2's M1 to M4 and nit: LANDING, SITES and the CHANGELOG carry them as LANDING
    says, apart from the invitation's figures in M2 above.
- **The lane's witness, on the first seat's builds.** Chromium RED 28 of 80 and GREEN 80 of
  80 (`c3b-{red,green}-all.chromium.json`). WebKit GREEN 79 of 80; the one miss is the
  judge's window, not the dip (Nits). Apart from that cell these are LANDING's figures.
- **Bytes** (`tools/bytes.mjs` on extracts of `master`, `cure` and `row-F-17`): `useDeckSnap`
  1664 → 2094 B (F-17 alone 1783), card CSS 1068 → 1080 B, SelectContent 2702 → 2757 B,
  tokens 2052 → 2053 B. These are LANDING's figures.
- **G7.** reka-ui 2.10.1 renders a closed Select's items into a `DocumentFragment`, so
  `optionsSet` is filled before the list opens. The outside layer is keyed on touch, not on
  width (`outside.ts`), so a short list anchored on a phone keeps it, as a menu does. Every
  plate rule keys on `data-form`.
- **LF-35.** `vite.utility-emit.ts` emits every class token in the built render chunks into
  the shipped `/styles`, and Alert already ships `size-(--ui-glyph)`, so the ✕ is sized in a
  consumer's build.
- **205.** The four ladder rungs read `--radius-ctx` alone (`ladder.css`), so inside a Card on
  the page they still read 16 px, and inside a Card in a Dialog they now read 16 where they
  read 24, as the CHANGELOG says. value.js and keyframes name `--radius-ctx` nowhere in their
  source.
- **F-13's curves.** `--ease-in` and `--ease-apple` resolve to cubic-beziers
  (`scheme-spring.css:187`, `:196`), within the 11.4.0 gate on spring tokens.
- **Consumers at their refs** (atlas `u/lv-atlas` d581ebb, sci-report `origin/master`
  bbcbd503, `u/lv-sci` 35ec72b3 and `u/o82-int5-sci` e8c121b9, value.js b447e4304, fourier
  8fa4188, keyframes fae4b7c4, daraksha 33b37e7, Home Assistant bb4dbe8a6, the invitation
  c7fa8a1 and 569f91e): none names `CarouselContext`, `useDeckSnap`, `DeckStage` or a
  ToggleGroup `activation`.
- **Writing.** The register lint finds nothing in this section, the trial patch or the probe.

### Notes

- G-F1 and G-F3 are in the brief and not built. LANDING sends them to a follow-on run, which
  is the orchestrator's question 7, as round 2's notes said.

### Files

- `critique-r3/tools/film-c3b.sh`: this seat's films on `trees/c3-{red,green,trial}`, by
  step. One browser per film, a context per cell, each closed in `finally`, and each film's
  server stopped on exit.
- `critique-r3/tools/witness-c3.mjs`: the first seat's `hand` and `shadow` cells, which I
  read before running.
- `critique-r3/critic-trial.patch`: the fix for B1, on the cure.
- `critique-r3/probe/critic-r3.test.ts` (the first seat's: the hand-off and the shadow root)
  and `critique-r3/probe/critic-r3b.test.ts` (mine: `moving` across a press).
- Readings: `critique-r3/readings/c3b-*.{chromium,webkit}.json`, their logs
  (`film-c3b-chromium.log`, `film-c3b-chromium-trial.log`, `film-c3b-webkit-{1,2,3}.log`) and
  `build-trial.log`.
- Every run went through `guarded`: films in its browser pool, WebKit under `--exclusive
  webkit`, the trial's build in the heavy pool, unit runs and vue-tsc `--light`.
- On disk from this round: `critique-r3/` (about 7 MB, the first seat's files with mine). Once
  the readings were taken I deleted `trees/c3`, `c3-red`, `c3-green` and `c3-trial` (about 34 MB),
  each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The lane's own `trees/t` is untouched.
  To film again: archive v11.3.0 without `docs/` into `trees/c3` as its own git root, apply
  `cure.patch` on a `cure` branch and `critique-r3/critic-trial.patch` over it on `trial`, then
  run `critique-r3/tools/build.sh` for each label and `film-c3b.sh`.
