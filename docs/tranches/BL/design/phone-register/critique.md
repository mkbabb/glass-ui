# phone-register: critique

## Round 1 (2026-12-03, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: does not hold, one blocking.** The sheet row, the type row and the fields read as the
record says, in Chromium 149 and WebKit 26.5, light and dark, with and without Reduce Motion. The
lock's new wait has a hole:
- a site view that closes on a touch's press and takes its own backdrop with it leaves the page
  held after the finger lifts;
- the next swipe on the page then moves nothing;
- the page lets go only at the lift of that next swipe.

### How it was read

- **Base.** `release/11.2.0` at `d515ec44b` (11.2.0-rc.3), unchanged since the build's round. Two
  archive trees without `docs/`, each its own git root, `node_modules` linked to the main checkout:
  - `trees/critic1-base`;
  - `trees/critic1-cure`, with `cure.patch` (sha256 `8f75a05f5704…`) applied clean.
- **Patches.** Each row patch and `cure.patch` apply on the base (`git apply --check`). The three
  row patches together are `cure.patch` byte for byte. The build's own cure tree carries the same
  `src` diff.
- **Siblings.**
  - The phone lane's `cure.patch` (sha256 `6bc97806d45b…`) applies neither way on the base;
    `landing-1112.patch` (`15da229802d1…`) reverse-applies; `cec95c8e5` is an ancestor of the base.
  - The brief's "repin-leave's `cure-release-11.1.2.patch`" is dock-frames' file. Both of
    dock-frames' patches (`cure-11.1.2.patch`, `89d20ea86351…`; `cure-release-11.1.2.patch`,
    `b4e78f6fbdea…`) share no file with this lane, and `0f76cef5b` is an ancestor of the base.
  - Repin-leave's `landing.patch` (`4e1fb13f2041…`) shares only `sheet/styles.css`, with no hunk.
    Over the whole tree, `cure.patch` and each row patch apply over it, and it applies over
    `cure.patch`.
  - The phone lane's `slide.patch` (rides 11.2.0) does not apply to the base: its `SheetContent.vue`
    hunk fails, which is that lane's rebase. Its `sheet/styles.css` hunks and this lane's stack in
    both orders.
- **Witness.** `critic1/` holds a page, a build script and a probe written for this round:
  - the page has the build's shapes, plus a sheet with an sr-only `DialogHeader`, a sheet with a
    `DialogHeader` inside its body, and copies of Home Assistant's, atlas's entity sheet's and
    atlas's Filters heads, the last with and without atlas's phone block;
  - it adds a site view with its own backdrop, and takes the site's hold through the public `/dom`
    name where the tree ships it.
  - Chromium 149: `critic1/readings/chromium.json`, `chromium-backdrop.json` and
    `chromium-next-swipe.json`;
  - WebKit 26.5: `critic1/readings/webkit.json`, through `guarded --exclusive webkit`, after about
    an hour in the lock's queue.
- **Units.** 36 files in each tree (`critic1/unit.sh`: `_shared`, sheet, dialog,
  expandable-container, Badge, forms seam, Button, Popover, typography, token graph, proportion
  register, plate height, type hygiene, public surface), `--maxWorkers=2`:
  - cure: 368 passed, 7 failed;
  - base: 356 passed, 7 failed;
  - the same 7 fail in both: the public surface's dist arm, with no `dist/` in either tree.
- **Consumers**, read from git, never checked out or built:
  - atlas at `u/o45-atlas` (9ccb920, its newest integration, pinned to 11.2.0-rc.1). `sci-report`'s
    `origin/master` holds no atlas source, and there is no `.u-build/lv-atlas` tree; its branch
    `u/lv-atlas` stops at Nov 30;
  - Home Assistant at its local `master`;
  - value.js, fourier, keyframes and daraksha at `origin/master`.

### Blocking

**B1. G-HF-SCROLL-2: the root stays held past the lift when the pressed element leaves the page
on the press.**

*Reading.* Chromium 149, CDP touch at 390, `s=backdrop`. A site view held through
`useRootScrollLock` has its own full-screen backdrop (`v-if` with the view), and a press on the
backdrop closes the view on `pointerdown`.

| cell | base | cure |
| --- | --- | --- |
| press, then a swipe of 250 px: the page | 235 px, let go on the press | 0 px |
| at the lift | let go | `overflow: hidden` |
| 800 ms after the lift | let go | `overflow: hidden` |
| the next swipe on the page | 235 px more (470) | 0 px, let go only at its lift |

The same under Reduce Motion. The script-order cell (pointerdown, then touchstart and touchend to
the element that left) reads `hidden` at the lift on the cure, in Chromium and in WebKit 26.5
(`backdrop:script`). On the base both engines let go at once.

The unit `critic1/root-lock-backdrop.test.ts` fails on the cure: "the root is let go at the
lift: expected 'hidden' to be ''".

*Cause.* `onPress` sets `fingerDown` on the touch's `pointerdown`. Between that `pointerdown` and
the touch's `touchstart` the browser runs microtasks, and Vue's flush removes a `v-if` backdrop
there. The touch's events still go to the node they pressed, which is now out of the page, so its
`touchstart` and `touchend` never reach `window`. The end listeners on the pressed element are put
on only by a `touchstart` that `window` heard, so nothing clears `fingerDown`. A dimmed backdrop
that closes its view on a press is a common site shape.

*Cure, tried in the critic's tree and reverted.* `onPress` puts the same one-shot listeners
(`touchstart`, `touchend`, `touchcancel`) on the pressed element (`composedPath()[0]`), as
`onTouch` does for an end:

```ts
function onPress(event: PointerEvent): void {
    if (event.pointerType !== "touch" || !("ontouchstart" in window)) return;
    fingerDown = true;
    const pressed = event.composedPath()[0] ?? event.target;
    for (const type of TOUCH)
        pressed?.addEventListener(type, onTouch as EventListener, { passive: true, once: true });
}
```

With it, the critic's unit and the lane's 15 lock units pass (`readings/unit-backdrop-fix-trial.log`).
The probe should gain the backdrop cell, and the lock's unit file the case.

### Should fix

**S1. G-HS-2 keys on any `DialogHeader` in the region, not on the header that leads it.** The
`:has(> [data-slot="sheet-content-region"] [data-slot="dialog-header"])` arm also takes two shapes
whose header is not on the ✕'s row:
- an sr-only `DialogHeader` (glass's own demo dock uses `<DialogHeader class="sr-only">` on its side
  sheet);
- a `DialogHeader` further down the body.

In both, the grip row goes and the body starts on the ✕'s row: the first body line moves from 58 px
down the sheet to 14 px in Chromium, and from 58.92 to 14.92 in WebKit (`sheet:sr:390`,
`sheet:deep:390`). The ✕ stands from 12 to 56 px at the
row's end, so a full-width first row runs under it, which is the case the rule's own comment rules
out.

No consumer does either on a detented bottom sheet:
- atlas's two sheets, Home Assistant's, keyframes' (an sr-only `DialogTitle`, no header),
  value.js's (a side sheet), fourier and daraksha (no detents).

Scope the arm to a leading header that shows, for example the region's first child or the first
child of its first child (atlas's Filters wraps its head in `#filter-drawer-body`), with
`:not(.sr-only)`. Or state the limit in the rule's comment and README.

**S2. SITES' figures for atlas and Home Assistant are the probe page's, not the sites' own.** Read
on copies of each head:

| site | SITES says | read |
| --- | --- | --- |
| atlas, Filters | the first body row comes up 44 px, from 118 to 74 | 78 to 58 px, 20 px (WebKit 78.92 to 58.92) |
| atlas, entity sheet | "your grid centres the mark and the two lines on the row" | the name's first line 3.5 px above the ✕'s middle (WebKit 2.75) |
| Home Assistant | a one-line title "about 10 px above the Close's middle" | 7 px above (WebKit 6.74) |

*atlas, Filters.* atlas today cuts its head to the title's line on a phone (its phone block), and its
sheet is a flex column with the head inside a wrapper. 44 px is the gain only for a head that is a
full row under the grip row. The rest of atlas's note reads true on the copy, once the phone block
is deleted:
- the title 0.5 px off the ✕'s middle, and the head 13 px down the sheet;
- the gutter reserved, so the drawer spec's 390 test should pass.

*atlas, entity sheet.* Its 20 px padding puts the head 8 px below the ✕'s top.

*Home Assistant.* The note's `min-block-size: 44px` cure stands.

**S3. "The least a phone prints" is not true of glass.** The coarse arm's new comment says the
caption step "floors at 14px, the least a phone prints". `--type-micro` still prints 11 px on a
phone: `Chip xs` reads 11 px at 320 and 390 under touch, in both trees. Chip `cell`, the
Configurator's rows and preset chips, EasingPicker's readout and EasingCurve's axis marks read it
too.

The brief scopes this row to the caption and small control steps, so the cure is the wording.
Route the micro step to the owner's "none at 11" (the 2026-11-19 study, booked for 11.3.0).

**S4. daraksha's per-route bytes are owed at the close.** The train's 2026-11-29 15:15 amendment
asks each close to report daraksha's per-route bytes against the raised caps (490 KB total, 130 KB
Scripture). The record names +774 B on the lock's chunk and +957 B on the sheet's stylesheet, and
asks daraksha to read its budgets itself.

### What holds

**G-HS-2.** Chromium 149 reads the record's numbers to the hundredth at 320, 390, 430 and 1440:
- the title from 59 to 21.73 px down the sheet, and 0.27 px off the ✕'s middle;
- the site's row from 68 / 43.5 to 24 / 0.5;
- 1440 from 67 to 27.25 px;
- the no-header sheet unchanged.

WebKit 26.5 reads the record's WebKit numbers:
- the title from 59.44 to 22.17 px, and 0.01 px off the ✕'s middle;
- the site's row from 68.92 / 44 to 24.92 / 0;
- 1440 from 67.83 to 28.08;
- a mouse drag from the grip, the band and the title moving 0.6 to 0.9.

The other edges:
- **Dark and Reduce Motion:** the same geometry; the ✕'s ink follows the scheme.
- **The ✕:** 44 x 44, and it takes the press at its centre and four points inside its face on
  every cell.
- **Touch drags (CDP):** from the grip, the title and the band's left end, each drags 0.6 to 0.9
  on the cure. On the base, a finger at the plate's top-left padding did not drag; the new band
  is a drag surface across the plate's width.
- **The grip handle's own box** is now 12 px tall on a phone (20 px at 1440), where it was 44.
  The drag surface from the edge, the band and the header, stays over 44 px, and the
  keyboard slider is unchanged. A note against the 44 px rule, not a fault.

**G-hover-1 and G-HF-MAP-1.** Every reader reads 14 px under touch at 320 and 390 on the cure,
light and dark, in both engines, against 12.03 or 12.18 px on the base:
- the build's seven, plus Chip `sm` and Avatar's letters;
- Button `sm`, `xs` and ToggleGroup `sm` 14 px (13.71 on the base).

1440 under a mouse reads 14.38 on both trees. A small Button stays 44 px tall on touch. Glass's
token layer has no reader that scales the caption step down: the one `calc()` over it is the
fine-pointer `--control-text-sm`.

**G-SCROLL-1.** Input (`md` and `sm`), Textarea, NumberField and Command's field read 16 px under
touch on both trees, in both engines. No patch is right.

**The lock, apart from B1.**
- **One count:** a site's hold through the public `/dom` name and a modal Dialog's scrim make one
  count in either order, in both engines (`count:*`, cure).
- **Script order:** WebKit reads the order cell as Chromium does: the base lets go under the
  finger, and the cure holds to the end.
- **The wait:** a press beside a site's view (the view leaves, the pressed element stays) holds the
  page through the swipe and lets go at the lift, with and without Reduce Motion.
- **Glass's own modal** on touch closes on the tap's click, after the lift. A press-and-swipe on
  its scrim never closes it, on both trees, so the wait does not arise for glass's own scrim
  (`scrim:*`).
- **The built library:** `dom.js`, `glass-ui.js`, `outside`, `expandable-container` and the motion
  chunk that carries the scrim all import the one `root-scroll-lock-B2Hq8JZo.js`. This was read in
  the build's `trees/cure/dist`, whose `src` equals `cure.patch`. `composables/dom/index.d.ts`
  re-exports the declaration.

**Semver.** A minor's rows:
- one new export, the brief's;
- one new `:root` token, `--type-caption-floor`, in the shape of `--field-text-floor`, named in
  LANDING;
- nothing renamed or removed.

Home Assistant's generated `scale.css` keeps its old values until it runs `codegen-scale` again,
so nothing there shrinks in between.

**Writing.** `ROOT.md`, `SITES.md` and `LANDING.md` pass the register lint. No ids in the patches'
added lines, and every letter is signed. The SITES line numbers I checked against value.js, fourier
and keyframes are right (22 of 22).

### Not read

- WebKit's touch drag and swipe (Playwright WebKit has no touch move).
- Safari and a real phone.
- The consumers' own suites.
- The package verifier and the ratchet, which the build read.
- My own library build: the one-module reading is the build's `dist/`, from the same source.

### The critic's trees

- `trees/critic1-base` (27 MB) and `trees/critic1-cure` (27 MB): readings taken, `node_modules`
  links removed and logged in `DELETED.tsv`.
- `trees/critic1-dist`: the two probe builds.

The permission check refused `rm -r` on all three, so they stay for the owner to remove, as the
build's trees do. The page, scripts, unit and readings are in `critic1/`.

## Round 2 (2026-12-03, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, none blocking.** Every number the record gives reads the same in
Chromium 149 and WebKit 26.5. That covers 320, 390, 430 and 1440, light and dark, Reduce Motion
and RTL. B1 is cured for an element that leaves the page on its press, and S1 to S4 are answered.
Three new edges, none of them in a consumer's shape today:
- the shared row's wrapper arm puts a scrolling wrapper's rows under the ✕, and the ✕ takes
  their press;
- a backdrop inside a closed shadow root still leaves the page held past the lift (B1's class);
- a leading header hidden with `v-show` takes the shared row.

### How it was read

- **Base.** `release/11.2.0` at `d515ec44b` (11.2.0-rc.3), its log read at the round's start,
  unchanged since rounds 1 and 2. Two archive trees without `docs/`, each its own git root,
  `node_modules` linked to the main checkout:
  - `trees/critic2-base`;
  - `trees/critic2-cure`, with `cure.patch` (sha256 `54a0ac1f2042…`) applied clean. Its `src`
    equals the build's `trees/cure/src` file for file.
- **Patches** (`critic2/apply-check.sh`, `critic2/readings/apply-check.log`, against a
  throwaway index):
  - each row patch and `cure.patch` apply on the base. The three rows together give
    `cure.patch`'s tree diff, in the same 34,515 bytes in another order;
  - every sibling's hash is the record's. The phone lane's `cure.patch` (`6bc97806d45b…`)
    applies neither way; `landing-1112.patch` (`15da229802d1…`) applies in reverse;
  - dock-frames' two patches (`89d20ea86351…`, `b4e78f6fbdea…`) apply neither way and share no
    file; their landing is in the base;
  - repin-leave's `landing.patch` (`4e1fb13f2041…`) stacks with `cure.patch` and with each row
    patch, in both orders. So does the leave fix as it landed on `release/11.1.2`
    (`c55b2add5`). They share `sheet/styles.css` and no hunk: theirs are at 73 and 422, this
    lane's at 81, 302, 312, 389 and 619. Repin-leave's `cure.patch` (`cb71ba28bf3c…`) does not
    apply to the base on its own (`DialogContent.vue:18`); its `landing.patch` is the form that
    lands;
  - the phone lane's `slide.patch` (`f2b57944cfdc…`) does not apply to the base (its
    `SheetContent.vue` hunk). Its `sheet/styles.css` hunks alone stack with `cure.patch` in
    both orders.
- **Witness.** `critic2/` holds a page, a build script and a probe written for this round. The
  page is round 1's critic page, plus:
  - a site's plain wrapper holding the header and 30 rows, each with a trailing 44 px button,
    and no overflow rule of its own;
  - a leading `DialogHeader` hidden with `v-show`;
  - the title shape on detents [0.15, 0.9], open at the floor;
  - `dir="rtl"`;
  - a four-option segmented strip in a 288 px column;
  - a site's view whose backdrop sits inside an open or a closed shadow root and leaves on the
    press.

  One browser per run, a context per cell:
  - Chromium 149: `critic2/readings/chromium.json` (44 cells a tree), and `chromium-wrap.json`,
    the wrapper cell re-read counting only what the wrapper shows;
  - WebKit 26.5: `critic2/readings/webkit.json` (37 cells a tree), through
    `guarded --exclusive webkit`, after about 35 minutes in the lock's queue.
- **Units**, one file at a time under `guarded --light`, two workers
  (`critic2/readings/unit-light.log`). Every case passed:

  | file | cure | base |
  | --- | --- | --- |
  | the lock | 16 | 5 |
  | the modal root lock | 7 | 5 |
  | the ✕'s rung | 1 | 1 |
  | typography | 6 | 6 |
  | the token graph | 2 | 2 |
  | the proportion register | 24 | 24 |

  `vue-tsc --noEmit` exits 0 on the cure. The test project's one error, a `fourier-math`
  self-import, is the same on the base.
- **Bytes** (`critic2/readings/lib-bytes.log`). The cure's library build packs 3,136,108 bytes
  (`npm pack --dry-run`), the record's figure: +4,161 over the ratchet's 3,131,947.
  - The lock's chunk is 1,941 B raw and 892 B gzip.
  - `dom.js`, `glass-ui.js` and three more built modules import that one chunk, and
    `composables/dom/index.d.ts` declares the name.
  - `tests/public-surface.spec.ts` passes 100 of 100 against the build.
- **Consumers**, read from git only:
  - atlas at `u/o45-atlas` (`9ccb920`); its newer `-w0-l2` and `-l7` change none of the files
    named;
  - Home Assistant at `master` (`802bc318a`);
  - value.js, fourier, keyframes and daraksha at `origin/master`.

### Blocking

None.

### Should fix

**S1. G-HS-2: the wrapper arm puts a scrolling wrapper's rows under the ✕.** The second arm takes
a header that is the first child of the region's first child (a site's block that wraps its head
and body). It puts the region's top on the ✕'s row. But glass's own rule makes that wrapper the
scroller (`overflow-y: auto` on every region child that is not a header or footer). So the
header scrolls away with the rows, and the rows pass under the ✕, which stands a rung above
them. The gutter is reserved on the header alone.

Read at 320 and 390, light and dark, the same in both engines:

| cell | base | cure |
| --- | --- | --- |
| the wrapper's top, from the sheet's top | 57, below the ✕'s row | 13, the ✕'s top |
| at rest: a row's trailing control under the ✕ | none | row 1's, 7 px of it; a press there goes to the ✕ |
| the wrapper scrolled 300 px | none (the wrapper clips at 57) | row 7's, 43 px of its 44, and row 6's, 1 px; the press goes to the ✕ |

The at-rest overlap comes from a wrapper with no gap after its header. The scrolled one comes
from any wrapper that scrolls as a whole.

Where the consumers stand:
- atlas's Filters escapes it: its wrapper sets `overflow: visible`, and its body, 12 px below the
  head, is the scroller;
- Home Assistant's sheet and atlas's entity sheet take the first arm, whose header glass pins;
- no consumer has the scrolling wrapper. A `<form>` that wraps a sheet's head and fields is the
  common shape that would.

A side sheet with `scroll` passes its rows under its ✕ the same way. But the rule's comment says
its scope keeps the ✕ off the body, and on the base a bottom sheet never did this.

The cure is either of:
- keep the shared row to the header glass pins (the region's first child), and SITES asks atlas
  to lift its `DialogHeader` out of `#filter-drawer-body`, one move on its side;
- keep the wrapper arm, and state its limit in the rule's comment, the README and the
  changelog line: the wrapper must not scroll as a whole, so a site scrolls a body inside it,
  as atlas does.

**S2. G-HF-SCROLL-2: a backdrop inside a closed shadow root leaves the page held past the lift.**
B1's class, where the pressed node is inside a closed shadow root.

Chromium, CDP touch at 390 (`shadowo:touch`, `shadowc:touch`):

| cell | base | cure |
| --- | --- | --- |
| open root: press, 250 px swipe, lift, the next swipe | let go on the press; page 235 px | held, page 0, let go at the lift; next swipe 235 px |
| closed root: the same | let go on the press; page 235 px | held, page 0; `hidden` at the lift and 800 ms after; the next swipe moves 0 px, and the page lets go only at its lift |

In script order (`shadowc:script`, `shadowo:script`) WebKit reads as Chromium does: on the cure
the closed root is `hidden` at the lift, and the open root lets go at the lift.

*Cause.* `follow` takes `composedPath()[0]`, which from `window` is the host when the pressed
node sits in a closed root. The touch's events go to the inner node, now out of the page, and
reach neither the host nor `window`.

The module comment and ROOT say a touch whose element leaves the page "is still heard to its
end"; that holds for open roots only. No consumer uses closed roots: Home Assistant's are Lit's
open ones, and glass uses none.

The cure is either of:
- state the limit in the module comment and in ROOT, beside the listener-order limit;
- if it is to be cured, a press whose touch's start the lock never hears (neither on `window`
  nor on the followed element) by the end of the press's task counts no finger. Not tried here.

**S3. G-HS-2: a leading header hidden with `v-show` takes the shared row.** `sheet:hidden:390`:

| tree | grid | body's first line (WebKit) |
| --- | --- | --- |
| base | 44 px + region | 58 (58.92) |
| cure | one row | 14 (14.92), on the ✕'s row |

`:not(.sr-only)` cannot see an inline `display: none`. This is round 1's S1 class. Name it in the
rule's comment with the `sr-only` case, or add `:not([hidden])` and say `v-show` is not covered.

**S4. Notes for SITES, README and the selectors.**
- *atlas's charts.* atlas's chart canvas text reads the caption step through `useVizPalette`
  (a probe element's computed size). So on touch every chart's ticks and axis names draw 14 px
  at the repin, whatever atlas does with its 22 CSS rules. The trend's reserve (atlas's own row)
  is the one to re-measure. SITES doesn't say so.
- *atlas's page-hold spec.* `page-hold.coarse.browser.spec.ts` reads `data-page-held` (line
  105). Once the attribute rule is deleted, its `held` should read the root's inline overflow.
  SITES should name the spec.
- *"The same way".* SITES says the new name waits for the lift "the same way" as `usePageHold`.
  `usePageHold` hears touches from its first call on; glass's lock hears them only while it
  holds. So a finger already down when a hold begins is not counted, and a hold taken and given
  back within that one touch lets go at once. This differs only for a view opened and closed
  within one touch.
- *README.* Its list of glass's holders leaves out the non-modal Sheet and Dialog opened on
  touch, which take the lock through `useOverlayOutside`, as atlas's sheets do.
- *Engines without `:has()`.* Firefox 114 to 120 are inside glass's CSS floor (`firefox114`).
  The grid and the grip's band key on `:has()`; the gutter and the title's offset don't. So
  there the header gives up 48 px, and its title sits about 10 px lower under the grip row it
  keeps. Keying all four rules on the sheet's `:has()` moves them together. Not read in Firefox.
- *Segmented strips.* Their labels grow by a sixth on touch. Four options in a 288 px column run
  55 px past it on the cure, and 18 px on the base, in both engines. This is not new in kind,
  since the strip sizes its items by their content when an equal share cannot hold a label.
  SITES could name a strip near its column's width as a place to look.

### What holds

**G-HS-2.** Both engines read the record to the hundredth:
- the title, 320 to 1440;
- the site's row;
- atlas's Filters, with its phone block deleted and kept;
- atlas's entity sheet;
- Home Assistant's head;
- the no-header, `sr-only` and deep-header sheets, which keep the grip's row (58 and 58.92 px).

The other edges:
- **RTL:** the ✕ and the gutter both stand on the left, and the title sits -0.27 px (WebKit
  -0.01) from the ✕'s middle.
- **The floor:** at the 0.15 rung (171 px) no body line stands under the ✕ on either tree. The
  cure's title is 21.73 px down the sheet, where the base's is 59.
- **The ✕:** 44 x 44, and it takes the press at five points on every cell.
- **Dark and Reduce Motion:** the same geometry.
- **The grip's focus ring** is drawn on the 2 px mark inside the 12 px band, so the plate's paint
  containment does not cut it.

**G-HF-SCROLL-2.**
- B1 is cured. A press on a `v-if` backdrop that leaves with the view holds the page through the
  swipe and lets go at the lift, and the next swipe moves 235 px. That is Chromium touch, with
  and without Reduce Motion and in dark, and script order in both engines.
- A press beside the view waits the same way.
- Glass's own scrim is not closed by a press and swipe, on either tree.
- A site's hold through the public `/dom` name and a modal Dialog's scrim make one count, in
  either order, in both engines.
- A backdrop in an open shadow root is heard to its lift.

**G-SCROLL-1.** Input (`md` and `sm`), Textarea, NumberField and Command's field read 16 px under
touch on both trees, in both engines, and 16.4 at 1440. The four are glass's only text fields.
No patch is right.

**G-hover-1 and G-HF-MAP-1.**
- Under touch at 320 and 390, the nine caption readers and the three small controls read 14 px
  on the cure and 12.03, 12.18 and 13.71 on the base, in both engines.
- At 1440 under a mouse they read 14.38 on both trees.
- Chip `xs` stays 11 px.
- A small Button is 44 px tall on touch and 36 at 1440.

**Semver.** A minor's rows:
- one new export, on two entries;
- one `:root` token in `--field-text-floor`'s shape;
- nothing renamed or removed.

Home Assistant's `codegen-scale` restates every `rem`-bearing `:root` token that a `var()` reads,
with its `@media` wrapper. So `--type-caption-floor` and its coarse value both reach the house's
file, as SITES says.

**Consumers.**
- SITES' line numbers re-read true: value.js 10 of 10, fourier 6 of 6, keyframes 5 of 5.
- atlas's two callers (`SelectionDrilldownPanel.vue` 161, `useSurfaceSeat.ts` 21) and `base.css`
  40 to 48 are right, and no other atlas code calls `holdPage` or `releasePage`.
- daraksha's `sm` Buttons are the folio's turns, which size their own names, and two icon-only
  verse turns. Its Lock field reads 16 px. So "nothing you print on a phone changes size" holds.
- Home Assistant's phone sheet leads its region with `DialogHeader`, so it takes the first arm.

**Writing.** ROOT, SITES and LANDING pass the register lint. The patches' added lines carry no
ids. The six letters are signed and carry no internal ids.

### Not read

- Touch moves in WebKit (Playwright WebKit has none), Safari and a real phone.
- Firefox.
- The consumers' own suites.
- daraksha's per-route totals on 11.2.0. The record's bound stands: the lock's chunk is the one
  JS growth on its routes.
- The sheet stylesheet's own growth. The packed total matches the record to the byte.

### The critic's trees

- `trees/critic2-base` (27 MB), `trees/critic2-cure` (32 MB, its `dist/` the library build) and
  `trees/critic2-dist` (6.4 MB, the page builds). Their readings are taken.
- Both `node_modules` links are removed and logged in `DELETED.tsv`.
- The permission check refused `rm -rf` on the trees, so they stay for the owner to remove,
  with round 1's and the build's.
- The page, scripts and readings are in `critic2/`.
