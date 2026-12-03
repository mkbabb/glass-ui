# Phone register, round 2: the build

Model: claude-opus-5-5 (Opus). Atlas's hotfix rows for 11.2.0 (O-448): G-HS-2, G-HF-SCROLL-2,
G-SCROLL-1, and G-hover-1 with G-HF-MAP-1. Round 1 built them (2026-12-03, 00:10 to 01:45); its
critic found one blocking item and four to fix. Round 2 cures them, built and read on 2026-12-03
from 03:10.

## The base

- `release/11.2.0` at `d515ec44b` (11.2.0-rc.3), its log read at the round's start: unchanged
  since round 1. Round 1's two archive trees go on: `trees/base` (root `3a299fa`) and
  `trees/cure` (root `62f8f36`, round 1's four commits, then round 2's three). Each is its own git
  root without `docs/`, `node_modules` a link to the main checkout's.
- **The phone lane.** Its `cure.patch` (sha256 `6bc97806d45b…`, unchanged) applies neither way
  on the base: it is the pre-rebase form. Its `landing-1112.patch` (`15da229802d1…`) applies in
  reverse; it landed as `cec95c8e5`, an ancestor of the base, and this lane builds on it.
- **Dock-frames.** `cure-11.1.2.patch` (`89d20ea86351…`) and `cure-release-11.1.2.patch`
  (`b4e78f6fbdea…`, the file the brief calls repin-leave's) apply neither way; their landing,
  `0f76cef5b`, is an ancestor of the base. Neither shares a file with this lane.
- **Repin-leave.** `landing.patch` (`4e1fb13f2041…`) applies forward on the base. The leave fix
  landed on `release/11.1.2` as `c55b2add5` (11.1.4) and is not yet merged forward.

`readings/r2/apply-check.log` holds every check below. Each was a `git apply --check` against a
throwaway index of the base, so the base tree's files never changed.

## The critic's items

### B1 (G-HF-SCROLL-2): the root held past the lift when the pressed element leaves on the press

**Reading.** A site's view, held through `useRootScrollLock`, with its own `v-if` backdrop that
closes the view on `pointerdown`. A finger presses the backdrop and swipes. On round 1's cure the
root stayed `overflow: hidden` at the lift and 800 ms after it. The next swipe on the page moved
0 px, and the root let go only at that swipe's lift.

**Cause.** Round 1's `onPress` set `fingerDown` on the touch's `pointerdown`, and nothing else.
Between that `pointerdown` and the touch's `touchstart` the browser runs microtasks, and Vue's
flush takes the backdrop out of the page there. The touch's events still go to the node they
pressed, so its `touchstart` and `touchend` went to a node out of the page and never reached
`window`. Round 1 put the end listeners on the pressed element only from a `touchstart` that
`window` heard, so nothing cleared `fingerDown`.

**Cure** (`_shared/overlay/root-scroll-lock.ts`).
- The lock follows the pressed element from the press. `onPress` puts one-shot `touchstart`,
  `touchend` and `touchcancel` listeners on it (the path's first, so inside an open shadow
  root the element itself), through one helper, `follow`, that the touch's start also uses for
  its ends.
- `onTouch` does nothing while the root is not held. A one-shot listener can outlive its touch
  (the press's cancel listener, once the touch's end has fired), and once the root is let go it
  must count no finger. So `fingerDown` is false whenever the root is not held.
- The module comment names the case.

**Readings** (Chromium 149, CDP touch at 390, `readings/r2/chromium.json`, `backdrop:*`):

| cell | base | round 1 (the critic's) | round 2 |
| --- | --- | --- | --- |
| press on the backdrop, which closes the view and leaves with it | let go on the press | held | held |
| the swipe that press began (250 px) moves the page | 235 px | 0 | 0 |
| at the lift, and 800 ms later | let go | `hidden`, `hidden` | let go, let go |
| the next swipe on the page | 235 px more (470) | 0, let go only at its lift | 235 px |

- Reduce Motion reads the same on each tree.
- **Script order:** a touch `pointerdown`, a microtask and a task, then `touchstart` and
  `touchend` to the backdrop, out of the page by then (`backdrop:script`). The base lets go
  under the finger. Round 2 holds under the finger and lets go at the end. WebKit 26.5 reads the
  same (`readings/r2/webkit.json`). Its swipe is not read: Playwright WebKit has no touch move.
- **Units:**
  - The critic's `critic1/root-lock-backdrop.test.ts`, copied into the cure for the run, passes
    there (`readings/r2/unit-lock-verbose.log`). It also passes on the base, which lets go on
    the press, so it reads RED only on round 1's cure (`critic1/readings/unit-backdrop-cure.log`).
  - The lock's own file gains "hears a touch whose element left the page on its press, before
    the touch's start". Run against round 1's lock, it fails ("let go at the lift: expected
    'hidden' to be ''", `readings/r2/unit-lock-on-round1-lock.log`); against round 2's, all 16
    cases pass. Its last check is the leftover listener: a `touchcancel` reporting a finger,
    sent to the element after the let-go, does not stop the next hold from letting go at once.

**A limit, not cured.** The lock hears the press from its own capture listener on `window`, put
on when the root is first held. A site that closes its view from a `window` capture `pointerdown`
listener of its own, put on before that, runs first, and the lock lets go before it knows of the
finger, as the base does. This follows from listener order on one target and phase; I did not
build a witness. Atlas closes 32 ms after the press (its dismiss arbiter's timer), and a listener
on `document` or on an element runs after the lock's, so neither meets the limit.

### S1 (G-HS-2): the shared row keyed on any header in the region

**Cure** (`sheet/styles.css`). The shared row takes only a header that leads the sheet and shows:
a `DialogHeader` that is the region's first child, or the first child of the region's first child
(a site's block that wraps its head and body, as atlas's Filters does), and not `.sr-only`. The
gutter and the title's centring take the same header. The rule's comment states the limit.

**Readings** (Chromium 149, 390, `sheet:sr` and `sheet:deep`): an sr-only `DialogHeader` and a
header further down the body each keep the grip's row on the cure. The grid is `44px` and the
region, and the body's first line stands 58 px down the sheet, as on the base. Round 1 moved it to
14 px, under the ✕. WebKit 26.5 reads 58.92 px on both trees.

### S2: SITES' figures for atlas and Home Assistant

Round 1 gave the probe page's numbers. Round 2 reads copies of each site's head (the critic's
shapes, in `tools/r2/app/Page.vue`), and SITES gives those. See G-HS-2's table.

### S3: "the least a phone prints"

Gone from both comments (`tokens/light-dark.css`, `tokens/sizing.css`). The coarse arm's comment
now says the micro step under the caption keeps its 11 px. `--type-micro` still prints 11 px under
touch (Chip `xs` reads 11 on both trees). The micro step is outside this row's brief, and the
owner's "none at 11" study, booked for 11.3.0, is its place.

### S4: daraksha's bytes

- **What reaches daraksha.** Every daraksha route loads the lock: its shell's `FactsInfo.vue` and
  `Gloss.vue` import Popover, which reaches the lock chunk.
- **The JS budget.** This lane grows that chunk by 810 B raw, 308 B gzip on its own, so a route's
  eager set grows by at most 0.3 KB gzip, against caps of 125 KB a route (130 for Scripture) and
  490 KB in all.
- **The CSS.** The sheet's stylesheet grows by 1,580 B raw (145 B gzip), and daraksha's budget
  counts no CSS.
- **Not read.** daraksha's per-route totals on 11.2.0: its `origin/master` pins glass-ui 11.0.2,
  and I did not build daraksha. SITES asks daraksha to read them on the release candidate.

## G-HS-2: a bottom sheet's header shares the grip's row

**Cause.** A bottom sheet with detents is a grid of two rows: the grip's 44 px operable row, with
the ✕ at its end, then the region. A header in the region starts under that row, so the title sat
a whole row below the ✕: 59 px down the sheet on a phone, 67 px at 1440.

**Cure** (`src/components/sheet/styles.css`, CSS only). When the sheet's region leads with a
`DialogHeader` that shows:
- the grid is one row, and the grip leaves it for the plate's top padding. It becomes an absolute
  band across the plate's top, `--space-family` tall (12 px on a phone, 20 px above 768 px);
- the header reserves the ✕'s gutter, `calc(var(--touch-target) + var(--space-atom))`, as on a
  side sheet;
- a title that is the header's first child moves down by `(44px - 1lh) / 2`, so its first line
  is centred on the ✕'s row;
- the floor still counts 44 px, now the ✕'s row.

A sheet without such a header keeps the grip's row. The ✕'s rung (`z-index: 2`) now holds on every
sheet; `tests/components/sheet/sheet-close-rung.test.ts` reads the one rule. SheetContent.vue does
not change: the grip and the ✕ keep their DOM order, and the rows are the stylesheet's.

**Readings** (Chromium 149, `readings/r2/chromium.json`; a phone cell is 844 px tall with touch and
a mobile viewport, so `(pointer: coarse)` matches; 1440 is a mouse). Distances are from the
sheet's top; "to the ✕" is the title's middle minus the ✕'s middle (negative is above).

| cell | base | cure |
| --- | --- | --- |
| title, 320 / 390 / 430: top, to the ✕ | 59, 37 | 21.73, -0.27 |
| first body line: title only / title and description | 105.53 / 133.53 | 68.27 / 96.27 |
| a site's 44 px row (title, Clear 2): top, to the ✕, first body line | 68, 43.5, 119 | 24, -0.5, 75 |
| 1440: top, to the ✕, first body line | 67, 39, 127.5 | 27.25, -0.75, 87.75 |
| no header, sr-only header, header deep in the body: grid, first body line | 44 px + region, 58 | the same |
| atlas's Filters, phone block deleted: top, to the ✕, first body line | 68, 43.5, 102 | 24, -0.5, 58 |
| atlas's Filters, phone block kept: top, to the ✕, first body line | 56, 31.5, 78 | 12, -12.5, 34 |
| atlas's entity sheet: name's top, to the ✕, first body line | 64, 40.5, 133.5 | 20, -3.5, 89.5 |
| Home Assistant's head (title in `.sheet-head`): top, to the ✕, first body line | 59, 37, 105.53 | 15, -7, 61.53 |

- **The ✕** is 44 x 44 on every cell. It takes the press at its centre and at four points 3 px
  inside its round edge, on both trees, in light, dark and Reduce Motion.
- **The header's gutter** is 48 px on a phone and 52 px at 1440 (none on the base).
- **The grip** is a 12 px band on a phone (20 px at 1440), where it was a 44 px row.
- **Drags,** 160 px up, from 0.6. By mouse, from the grip, the band's left end and the title,
  the sheet reaches 0.9 on both trees. By CDP touch:
  - from the grip and the title: 0.9 on both trees;
  - from the band's left end: 0.9 on the cure, while on the base that point is the plate's
    padding and does not drag;
  - from the grip of a sheet with no header, and under Reduce Motion and dark: 0.9.
- **atlas's two copies.** Atlas's sheet today, phone block kept, reads 78 px to the first body
  line on the base. With the block deleted the cure reads 58: 20 px up. Kept on the cure, the
  block cuts the head to the title's line on the shared row, and the title rides 12.5 px above
  the ✕'s middle.
- **WebKit 26.5** (`readings/r2/webkit.json`), base to cure:
  - the title at 320, 390 and 430: top 59.44 to 22.17, to the ✕ 37.26 to -0.01, first body
    line 106.44 to 69.17 (134.44 to 97.17 with the description);
  - the site's row: 68.92, 44 and 119.92 to 24.92, 0 and 75.92;
  - 1440: 67.83, 39.74 and 127.71 to 28.08, -0.01 and 87.96;
  - atlas's Filters, phone block deleted: 68.92, 44 and 102.92 to 24.92, 0 and 58.92; kept: 56.92,
    32 and 78.92 to 12.92, -12 and 34.92;
  - atlas's entity sheet: 64.91, 41.25 and 134.42 to 20.91, -2.75 and 90.42;
  - Home Assistant's head: 59.44, 37.26 and 106.44 to 15.44, -6.74 and 62.44;
  - no header, sr-only and deep: 58.92 on both trees;
  - the ✕ takes its face at all five points on every cell, and a mouse drag from the grip, the
    band's left end and the title takes the sheet from 0.6 to 0.9 on both trees.

## G-HF-SCROLL-2: the counted root lock, public, and its last release waits for the finger

**Cause.** Glass's one counted root lock (`root-scroll-lock.ts`, taken by the modal scrim,
`ExpandableContainer` and a surface opened on touch) had no public name, so atlas holds its page
with a second mechanism of its own (`usePageHold`, an attribute and a rule on `html`). And the lock
let go at once when its count reached zero: a view a site closes on a press beside it let go of
the root under the finger, and the swipe that press began scrolled the page.

**Cure.**
- `useRootScrollLock(active)` on `/dom` and on the root barrel: one count of the same lock while
  `active()` is true, given back when it turns false and when the calling scope ends. The subpath
  re-exports the composable glass's own holders use, so a site and glass share one module.
- **The last release waits while a finger is down.**
  - While the root is held, the lock listens on `window` (capture, passive) to `touchstart`,
    `touchend`, `touchcancel` and a touch's `pointerdown`, which comes before its `touchstart`.
  - From the press it also listens on the pressed element itself (B1), so a touch whose element
    leaves the page is still heard to its end.
  - At zero with a finger down, it lets go as the last finger lifts. A hold taken before then
    keeps the root as it stands, with no new measure.
- README documents the name beside `/clipboard`, and the root barrel's runtime set in
  `tests/public-surface.spec.ts` gains it. Nothing is renamed or removed.

**Readings** (Chromium 149, CDP touch at 390, `readings/r2/chromium.json`):

| cell | base | cure |
| --- | --- | --- |
| press beside a site's view, which closes it on `pointerdown`; 250 px swipe | let go on the press, page 235 px | held, page 0, let go at the lift |
| the view's own backdrop pressed (B1, above) | let go on the press, page 235 px | held, page 0, let go at the lift; next swipe 235 px |
| script order, the pressed element stays / leaves | let go under the finger | held, let go at the end |
| a site's hold and a modal Dialog's scrim, released in either order | one count | one count, through the public `/dom` name |
| glass's modal: press and swipe on its scrim | not closed; page held | the same |

- Reduce Motion reads the same as each cell above it.
- On the base the page reaches the internal lock directly, which is why the count cells read
  one count there too. What the base lacks is the public name, and it reads `hasPublic: false`.
- Glass's own modal closes on the tap's click, after the lift. A press-and-swipe on its scrim
  never closes it, so the wait does not arise for glass's scrim.
- WebKit 26.5 reads the script-order cells (the press beside the view, and the backdrop) and the
  count cells as Chromium does, and glass's scrim stays open through the script-order press.

**Units** (`readings/r2/unit-lock-verbose.log`): the lock's 16 cases, the critic's, and
`tests/components/dialog/modal-root-lock.test.ts` (7, a site's hold beside a modal sheet's scrim
in either order among them): 24 passed.

## G-SCROLL-1: a text field's control rung under a coarse pointer

No patch. The base already prints every text field at 16 px under a coarse pointer, through
`--field-text-floor` (1rem in the coarse arm, read by `.input-pill`, `.input-bar-field` and
`.field-control`). Round 2 reads `Input` `md` and `sm`, `Textarea`, `NumberFieldInput` and
`CommandInput` at 16 px at 320 and 390 under touch, on both trees, in light and dark. They read
16.4 px at 1440 under a mouse. WebKit 26.5 reads the same.

## G-hover-1 and G-HF-MAP-1: the caption and small control steps floor at 14 px on touch

**Cause.** The caption step is `clamp(0.75rem, 0.71rem + 0.21vw, 1rem)`: 12.03 px at 320, 12.18 at
390, 12.26 at 430. Under a coarse pointer the `-sm` control rung was
`max(var(--type-caption), 6/7 rem)`, 13.71 px.

**Cure.**
- `--type-caption-floor` (`tokens/sizing.css`): 0.75rem, the clamp's floor as it was. The caption
  step reads it: `clamp(var(--type-caption-floor), 0.71rem + 0.21vw, 1rem)`.
- The coarse arm (`tokens/light-dark.css`) sets the floor to 0.875rem, and the `-sm` rung to the
  caption step itself, so the small control step is 14 px at the least on touch. It is still the
  quieter rung (0.875 of the 16 px default).
- The floor's default lives in `sizing.css`, which loads before the coarse arm, so the arm's value
  wins; `typography/scale.css` loads after both and would override a default declared there.

**Glass's choice: the coarse pointer, not the phone width.**
- Glass's token layer has one width-conditional block, the spacing transposition at 768 px, and
  fences type out of it; `tests/styles/proportion-register.test.ts` pins that one block. A width
  floor would be a second.
- The coarse arm is where touch's type rules already live: the 16 px default rung and the field
  floor.
- A tablet held in the hand takes the floor (1024 with touch reads 14 px), which a width rule
  would miss.
- The cost: under a mouse at 390 (a narrow desktop window, or a test run with a mouse) the caption
  still prints 12.18 px.

**Readings** (Chromium 149, `readings/r2/chromium.json`, light and dark):

| cell | base: captions / small | cure: captions / small |
| --- | --- | --- |
| 320, touch | 12.03 / 13.71 | 14 / 14 |
| 390, touch | 12.18 / 13.71 | 14 / 14 |
| 1440, mouse | 14.38 / 14.38 | 14.38 / 14.38 |

- **"Captions"** are nine readers: `text-caption`, `text-mono-caption`, a Label's requirement,
  Badge `sm`, Chip `sm`, Avatar's letters, and a Metric's context, unit and delta.
- **"Small"** is Button `sm`, Button `xs` and ToggleGroup `sm`.
- Every reader in a cell read the one value. A small Button stays 44 px tall under touch.
- Chip `xs` reads 11 px on every cell of both trees: the micro step, outside this row (S3).
- Round 1's cells at 430 with touch (12.26 / 13.71 to 14 / 14), 1024 with a mouse (13.51,
  unchanged), 1024 with touch (13.51 / 13.71 to 14 / 14) and 390 with a mouse (12.18, unchanged)
  stand. Round 2 changed this row's comments only (`readings/chromium-all.json` and
  `readings/chromium-type.json`).
- WebKit 26.5 reads every cell of this table the same, to the hundredth, Chip `xs` included.

Glass's other readers of the caption step grow with it on touch: the segmented Tabs' labels, the
dock's layer tabs, `CommandEmpty`, tooltips (`--tooltip-text`), and the dropdown and search
secondaries (`--dropdown-text-secondary`, `--search-result-text-secondary`, through the `-sm`
rung).

## Units, types and bytes

- **Units** (`readings/r2/unit.log`, `--maxWorkers=2`): the critic's set of 36 files (`_shared`,
  sheet, dialog, expandable-container, Badge, the forms seam, Button, Popover, typography, the token
  graph, the proportion register, the plate height, type hygiene, the public surface) and the
  critic's unit: 37 files, 377 tests, all passed.
- **The public surface:** 100 of 100 against round 2's library build
  (`readings/r2/typecheck-surface.log`).
- **Typecheck:** `vue-tsc --noEmit` exits 0 on the cure.
- **Bytes** (`readings/r2/lib-bytes.log`). The cure packs 3,136,108 B, +4,161 over the ratchet's
  3,131,947 and +659 over round 1. The library's growth, file by file against the base's build:

  | file | raw | gzip |
  | --- | --- | --- |
  | the sheet's stylesheet | +1,580 | +145 |
  | the lock's chunk | +810 (1,131 to 1,941) | +308 |
  | its declaration | +773 | |
  | `dom.js`, `glass-ui.js` and their declarations | +273 | |
  | the tokens | +55 | |
  | README | +670 | |

  Round 2's own +659 is S1's longer selectors (+623) and the lock's `follow` (+36). The verifier
  fails the committed ratchet, as a growth must. With `.bundle-ratchet` at 3,136,108 it is CLEAN.
  The file was put back after.

## Not run

- **Touch in WebKit:** Playwright WebKit has no touch move, so the lock's WebKit reading is the
  script-order cells only, and WebKit's sheet drags are by mouse.
- **Real devices:** Safari, an iPhone or any real phone (no safaridriver, by rule).
- **The consumers' own suites and pages.** SITES names their lines from their code: atlas at
  `u/o45-atlas` (`9ccb920`; its newer `u/o45-w0-l2-atlas` and `-l7` change none of the files
  named), Home Assistant at its local `master` (`802bc318a`), and value.js, keyframes, fourier and
  daraksha at `origin/master`.
- **daraksha's per-route totals** on 11.2.0 (S4).
- **The listener-order limit** under B1, which has no witness.

## The trees

- **Removed:** round 1's page builds, `trees/dist` (6.4 MB), logged in `DELETED.tsv`.
- **Still on disk,** their readings taken: `trees/base` (32 MB), `trees/cure` (33 MB, its
  `dist/` round 2's library build) and `trees/dist2` (6.4 MB, round 2's page builds). The
  permission check denied their removal, so they are the owner's to remove, as round 1's were.
  Each tree's `node_modules` is a link to the main checkout's.
- **The critic's:** `trees/critic1-base`, `critic1-cure` and `critic1-dist` are its own to remove.
