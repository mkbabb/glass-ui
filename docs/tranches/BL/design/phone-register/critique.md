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

## Round 3 (2026-12-03, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, none blocking.** Every figure the record gives reads the same in
Chromium 149 and WebKit 26.5, and in Firefox 151 where it bears: 320, 390, 430 and 1440, light and
dark, Reduce Motion and RTL. S1 to S3 are cured for the shapes the brief names, and S4 is folded.
Three to fix and a set of notes. None of them is in a consumer's shape as it stands at 11.2.0:
- the sheet's own `scroll`, over a body whose overflow a site sets visible, scrolls the leading
  header away and passes rows under the ✕ (S1's class);
- a leading header hidden with Tailwind's `hidden` class takes the shared row, and the outward
  wording names `hidden` beside the class `sr-only`;
- SITES leaves out the atlas spec that fails once atlas lifts its head and deletes its phone block.

### How it was read

- **Base.** `release/11.2.0` at `d515ec44b` (11.2.0-rc.3), its log read at 05:25 and again at
  05:55: unchanged, and the merge of 11.1.4 has not landed. Two archive trees without `docs/`,
  each its own git root, `node_modules` linked to the main checkout:
  - `trees/critic3-base`;
  - `trees/critic3-cure`, with `cure.patch` (sha256 `1538beb4e3d3…`) applied clean. Its `src`,
    `tests` and README equal the build's `trees/cure`.
- **Patches** (`critic3/apply-check.sh`, `critic3/apply-merge.sh`, through a throwaway index):
  - each row patch and `cure.patch` apply on the base. The three rows together give
    `cure.patch`'s tree diff, and they apply in every order of pairs;
  - repin-leave's `landing.patch` (`4e1fb13f2041…`) and the leave fix as it landed
    (`c55b2add5`'s `src`, `tests` and README) each stack with `cure.patch` in both orders, and
    under each row;
  - the phone lane's `slide.patch` (`f2b57944cfdc…`) fails on the base at `SheetContent.vue:174`.
    Its `sheet/styles.css` hunks stack with `cure.patch` in both orders, and the leave fix, those
    hunks and `cure.patch` apply together;
  - on dock-hover's merge tree `953beac7` (read from `merge-r3`'s objects into a throwaway index)
    every patch applies. The sheet stylesheet's hunks land 8 lines later (1 to 4) and 13 (5),
    and `slide.patch`'s styles hunks then `cure.patch` apply. That tree keeps the sheet's
    children (✕, grip, region) where the four rules look for them.
- **Witness.** `critic3/` holds a page, a build script and a probe written for this round. The
  page is round 2's critic page with the build's round 3 shapes, plus:
  - a `<form>` holding the header and 30 field rows, each with a trailing 44 px button;
  - the sheet's `scroll` with a leading header and three sections straight in the region, and
    with one body whose overflow the site sets visible;
  - a leading header hidden by Tailwind's `hidden` class, and one whose style attribute is set
    to `display:none` after mount (as markup written outside Vue spells it);
  - atlas's Filters as a desk sees it (a right sheet, no detents, atlas's rules at 768 px and
    up), its head in the wrapper and lifted out of it;
  - atlas's drawer spec's measures (`FilterPanel.drawer.browser.spec.ts` 419, and 508 to 535) on
    the phone copies;
  - the lock's touch, tap and script cells, the script ones in the press's own task and a task
    later, with every pointer and touch event that reaches `window` and the order of the press's
    microtask, a posted message and a timer.

  One browser per run, a context per cell:
  - Chromium 149: `critic3/readings/chromium.json` (70 cells a tree), `chromium-side.json` and
    `chromium-vis.json`;
  - WebKit 26.5: `critic3/readings/webkit.json` (61 cells a tree), through
    `guarded --exclusive webkit`;
  - Firefox 151: `critic3/readings/firefox.json` (30 cells a tree; a mouse at the phone's width,
    as Playwright's Firefox has no mobile viewport) and `title-box-firefox.json`.
- **Units** (`critic3/readings/unit.log`, two workers):
  - on the cure, the lane's set with round 1's critic's backdrop unit: 36 files, 280 tests, all
    passed. The public surface spec reads 100 of 100 against my library build, and
    `vue-tsc --noEmit` exits 0 (`surface-typecheck.log`);
  - the cure's lock file against round 2's lock row: 3 of 19 fail, the three new cases;
  - the same file against the base's lock: 10 fail.
- **Bytes** (`critic3/readings/lib-bytes-cure.log`). My library build of the cure: the verifier
  reads 3,136,812 unpacked bytes, fails the committed 3,131,947 and is CLEAN with the ratchet at
  3,136,812. The lock's chunk is 2,296 B raw and 1,028 gzip, the sheet's stylesheet 11,106 and
  2,113, README 21,406. Every figure is the record's.
- **Consumers**, read from git only:
  - atlas at `u/o45-atlas`, which has moved to `ed1c6ea` (04:58). The record cites `9ccb920`,
    now `u/o45-w0-l1-atlas`; every atlas file SITES names reads the same at both;
  - Home Assistant at its local `master` (`802bc318a`); its `origin/master` is July's and has no
    phone sheet;
  - value.js, keyframes, fourier and daraksha at `origin/master`.

### Blocking

None.

### Should fix

**S1. G-HS-2: the sheet's own `scroll` makes the region a scroller, and the pinned header scrolls
under the ✕ with it.** The shared row trusts that the region's first child is pinned. With
`scroll`, glass gives the region `overflow-y: auto`. Glass's own rule keeps each body child a
scroller, so the region does not overflow, but a site that sets a body's overflow visible (atlas
does this to its Filters wrapper) lets it. Then the header scrolls off with the region, and the
rows pass under the ✕, which takes their press.

`scrollvis`: a detented bottom sheet with `scroll`, a leading `DialogHeader`, then one body of 30
rows with trailing 44 px buttons, its overflow set visible. Chromium, 0.9 rung
(`chromium-vis.json`):

| cell | base | cure |
| --- | --- | --- |
| the region's top, from the sheet's top | 57, below the ✕'s row | 13, the ✕'s top |
| at rest: a row's control under the ✕ | none | none |
| the region scrolled 300 px | none | rows 6 and 7 (44 x 18 and 44 x 26 px); the press goes to the ✕ |

The same at 320 and 390. With the region's children left as glass makes them (`scroll`, three
sections straight in the region, and `scrollbody`), the region does not scroll and no control
reaches the ✕, in both engines.

No consumer has the shape. keyframes' controls sheet has `scroll` and detents but no header, and
atlas's dictionary sheet has `scroll` and no detents. Cure: add `:not([data-scroll])` to the one
condition, so a sheet whose region scrolls keeps the grip's row, and say so in the rule's
comment. Or keep it, and state in the comment and README that `scroll` with a body that does not
scroll lets the head scroll under the ✕.

**S2. G-HS-2: Tailwind's `hidden` class takes the shared row, and the wording invites it.** The
condition reads `:not(.sr-only, [hidden], [style*="display: none"])`: the class `sr-only` and the
attribute `hidden`. The outward text lists them side by side as if alike:
- LANDING's changelog line: "(not `sr-only`, `hidden` or hidden by `v-show`)";
- SITES: "not `sr-only`, not `hidden`", and "hide a leading header with `v-show`, `v-if` or
  `hidden`".

Every consumer writes Tailwind, where `hidden` is the class that hides an element. A leading
header with `class="hidden"` (`twhidden`):

| engine | base: grid, body's first line | cure |
| --- | --- | --- |
| Chromium 149 | 44 px + region, 58 | one row, 14, on the ✕'s row |
| WebKit 26.5 | 58.92 | 14.92 |
| Firefox 151 | 58.5 | 14.5 |

A style attribute set to `display:none` outside Vue (`nospace`) reads the same, which the record
states. Vue's own `v-show` writes `display: none;` and is caught in all three engines.

Cure: add `.hidden` to the `:not()` list beside `.sr-only` (both Tailwind's hiding classes, four
selectors, a few bytes). Whether or not it is added, say "the `hidden` attribute" where the
attribute is meant, in the rule's comment, SITES (both places) and the changelog line.

The brief asked for a sturdier form than an inline style string if one exists. ROOT names one (a
`ResizeObserver` in `SheetContent.vue`) and declines it, because that file is rewritten by the
leave fix and by `slide.patch`. No CSS form reads whether a box renders, and the observer would
add script and bytes to a CSS-only row, so I take the markup read as the parsimonious choice. The
cost is the list above.

**S3. SITES, atlas: the spec the phone block exists for.** SITES asks atlas to lift its
`DialogHeader` and delete the phone block (`FilterPanel.vue` 666 to 688). That block is there to
pass the HF-8 describe in `FilterPanel.drawer.browser.spec.ts` (508 to 535), which then fails at
320 and 390. On the lifted copy, Chromium and WebKit alike:

| check (line) | asks | reads after the lift and the deletion |
| --- | --- | --- |
| "the head's row" (519) | at most 24 px | 53 |
| "Clear N does not grow the row" (524) | at most 24 px | 53 |
| "Clear N's target is clear of the ✕" (531) | 8 px between them | 4: glass's phone gutter is the 44 px ✕ and 4 px |
| "the chrome above the body" (520) | at most 100 | 66, passes |

SITES names only line 419 ("close centred on the head", 4.5 against 1). It should name the HF-8
describe beside the block's deletion: the head is now the ✕'s 44 px row with glass's pinned-head
padding and hairline, and Clear N stands 4 px from the ✕ on a phone (8 px at a desk). The 4 px
is glass's gutter on every phone sheet that reserves one, so atlas either relaxes that check to
4 or keeps Clear N further from the ✕.

### Notes

- **atlas's year strip.** In the Filters drawer, atlas prints the strip's buttons at its own
  `--type-control` (`FilterPanel.vue` 734, `.cp-drawer__body :deep(:is(button, [role="radio"],
  …))`; `type.css` 86 to 91: 16 px under a finger). That rule is unlayered and beats glass's
  layered `.segmented-tab`, so 11.2.0 does not change that strip. SITES' 229 and 256 px are
  glass's default strip. Its conclusion (the strip fits) stands; the figures are not atlas's.
- **atlas's side sheet after the lift**, read (`chromium-side.json`, 820 and 1440, a mouse): the
  same with the head in the wrapper and lifted. The head is at 21, its gutter 52 px, the title
  0.59 and 0.12 px off the ✕'s middle, the body at 77, the foot 21 px from the plate's end, and
  the ✕ takes its press. SITES can say so instead of "please look at it after the move".
- **A second new name.** `--type-caption-floor` is a `:root` property a consumer can read, and
  Home Assistant's `codegen-scale` copies it. It mirrors `--field-text-floor`, is not in
  `.published-roster`, and the verifier is CLEAN; LANDING names it, and rounds 1 and 2 passed it.
  The brief's "no new public name past the one export" reads against it, so it is the owner's
  call.
- **A tap on a closed root that closes on the touch's start** leaves the page held after the tap
  until the next touch begins, in Chromium and WebKit (`tap:shadowcs`). The README's limit
  covers it. On a phone nothing shows. On a laptop with a touch screen, the wheel and the keys
  cannot scroll the page until the screen is touched again.
- **One frame.** A leading header that mounts, unmounts or toggles `v-show` while the sheet is
  open moves the grip between its band and its row, and the body by 44 px, in one frame. On the
  base the header's own arrival moves the body in one frame too, so this is not new in kind.
- **Firefox's title rect.** In Firefox the first client rect of a range over the title is a
  zero-height rect, so a reading that takes it puts the title 22 px low. On the cure the title's
  own box reads 19.73 px down the sheet, its middle on the ✕'s middle, in both Chromium and
  Firefox (`title-box-*.json`). ROOT reads Firefox's title 8.77 px below Chromium's; the boxes
  agree, so that offset is the reading's, as ROOT says, and its deltas stand.

### What holds

**G-HS-2.** Chromium and WebKit read the record's tables to the hundredth:
- the title at 320, 390, 430 and 1440, and the site's row;
- the description shape, the low detent, Home Assistant's head and atlas's entity sheet;
- atlas's Filters as it stands, with and without its phone block (78 / 102 on both trees), and
  lifted (title 0.5 px above the ✕'s middle, first body line 67; WebKit 0 and 67.92).

Firefox 151 moves by the record's deltas: the title and first line 37.26 to 37.27 px, the site's
row 44, atlas's lifted Filters 44.

The edges:
- **S1 holds for a site's wrapper and a form.** `wrap` and `form` at 320 and 390, in both
  engines, read as the base: the scroller's top at 57, no control under the ✕ at rest or
  scrolled 300 px.
- **S3 holds for glass's own hiding forms.** `v-show` (light and dark), `v-if`, the `hidden`
  attribute, `sr-only` and a deep header keep the grid `44px` and the region, with the first
  line at 58 (58.92 in WebKit, 58.5 in Firefox).
- **Without `:has()`.** Deleting every `:has(` rule drops 37 on the base and 40 on the cure. The
  cure then reads as the base for the title, the row, `v-show`, the lifted Filters and Home
  Assistant's head, in Chromium, WebKit and Firefox. The built library keeps each of the four
  rules' `:has()` inside its `:where()`, so an engine without `:has()` matches none of them.
- **The ✕** is 44 x 44 and takes its press at five points on every sheet cell. In RTL it stands
  at the left, with the 48 px gutter.
- **Reduce Motion and dark** read the same geometry.

**G-HF-SCROLL-2.** Chromium, CDP touch at 390, a 250 px swipe, then a fresh swipe:

| cell | base | cure |
| --- | --- | --- |
| a press beside the view (`hold`) | let go on the press; page 235 | held, 0; let go at the lift; next 235 |
| the `v-if` backdrop, also Reduce Motion | let go on the press; 235 | held, 0; let go at the lift; next 235 |
| an open root's backdrop | let go on the press; 235 | held, 0; let go at the lift; next 235 |
| a closed root's backdrop, closed on the press (also Reduce Motion, dark) | let go on the press; 235 | the same as the base |
| a closed root's backdrop, closed on the touch's start | let go on the press; 235 | held, 0; held at the lift and 800 ms after; next 235 |
| glass's modal scrim pressed and swiped | held, not closed | the same |

- In every touch cell, the first `touchstart` that reached `window` came after its press's
  microtask and before the posted message and the timer.
- **Script order, the press's own task**, in both engines: the hold, the backdrop and the open
  root wait under the finger and let go at the lift. The closed root lets go on the press, as
  the base. The closed root closed on the touch's start waits, stays held after the lift, and
  lets go as the next touch starts.
- **A task later:** Chromium lets go under the finger, as the base. WebKit waits.
- **Taps** (Playwright's touchscreen) give the order pointerdown, microtask, touchstart,
  pointerup, touchend, then the posted message, in both engines. The message runs after the
  whole tap there.
- **One count:** a site's hold and a modal Dialog's scrim make one count in either order, in
  both engines.

**G-SCROLL-1.** `Input` (`md` and `sm`), `Textarea`, `NumberFieldInput` and `CommandInput` read
16 px under touch at 320 and 390 on both trees and in both engines, and 16.4 at 1440.

**G-hover-1 and G-HF-MAP-1.**
- Under touch at 320 and 390, the nine caption readers read 14 px (12.03 and 12.18 on the base).
  `sm` and `xs` Buttons and the `sm` ToggleGroup read 14 (13.71 on the base).
- Chip `xs` stays 11 px. An `sm` Button is 44 px tall on touch and 36 at 1440.
- At 1440 under a mouse every reader is 14.38 on both trees.
- `--type-caption-floor` computes `.875rem` under touch and `.75rem` under a mouse.
- The four-option strip in a 288 px column needs 309 px and runs 18 past it on the base at 320,
  and 346 and 55 on the cure (312 and 21 to 346 and 55 at 390). No label clips.

**Semver.** One new export, `useRootScrollLock`, on `/dom` and the root barrel, and declared in
both `index.d.ts` files. Nothing is renamed or removed. The token is in the notes.

**Consumers.** The line numbers SITES gives read true at atlas's `ed1c6ea`:
- `FilterPanel.vue` 270 to 290, 488, 493 to 507, 621 to 624 and 666 to 688;
- `FilterPanel.drawer.browser.spec.ts` 419, `page-hold.coarse.browser.spec.ts` 105;
- `useVizPalette.ts` 115, 121 and 335 to 342, `useTimeSeriesOption.ts` 207 and 417;
- `YearScrubber.vue` 213, `EntityDetail.vue` 469, `usePageHold.ts` 1 to 65 and 67 to 93,
  `base.css` 40 to 48;
- `SelectionDrilldownPanel.vue` 161 and `useSurfaceSeat.ts` 21, atlas's only two `usePageHold`
  callers.

So do the strips: value.js's `AdminNamesPanel.vue` 28, `MixSourceSelector.vue` 147 and
`GradientVisualizer.vue` 298, keyframes' `EasingCatalogue.vue` 64, fourier's `GalleryView.vue`
479, and Home Assistant's `figure.ts` 228. The one other strip in the consumers is fourier's
`EquationModeToggle.vue` 59, which SITES names (its glyphs keep their own size).
Home Assistant's phone sheet leads its region with `DialogHeader` and has no `scroll`.

**Writing.** ROOT, SITES and LANDING pass the register lint. The six letters are signed and carry
no internal ids, and the patches' added lines carry none.

### Not read

- Touch moves in WebKit (Playwright WebKit has none), Safari and a real phone.
- Firefox 114 to 120 themselves (read by deleting every `:has(` rule, in three engines).
- The consumers' own suites, and daraksha's per-route totals on 11.2.0.
- The listener-order limit, and an engine that sends the touch's start a task late.
- `scrollvis`, the Tailwind and attribute-string shapes, and the desk side sheet in WebKit: read
  in Chromium (and the hiding shapes in Firefox), where every other cell agreed with WebKit.

### The critic's trees

- `trees/critic3-base` (27 MB), `trees/critic3-cure` (32 MB, its `dist/` the library build) and
  `trees/critic3-dist` (6.4 MB, the page builds) are removed. Their two `node_modules` links went
  first, and all five removals are logged in `DELETED.tsv`.
- The page, scripts and readings are in `critic3/`.

## Round 4 (2026-12-03, independent critic: the sheet-rows lane's round 1 critic)

Model: claude-opus-5-5 (Opus). Round 4 was cut by the sheet-rows lane's build seat, which built its
own rows over this lane's `cure.patch` as it stands. I read it as part of that lane's round 1
(`../sheet-rows/critique.md`).

**Verdict: holds after fixes, none blocking.** S1 to S3 are cured as round 3 asked; one line of
the atlas letter lost its paragraph break.

### How it was read

- `cure.patch` (sha256 `ae79b66d2487…5cdf`) against `cure-round3.patch`, line by line: the four
  rules gain `:not([data-scroll])` on the sheet and `.hidden` in the header's `:not()` list, the
  rule's comment says both, and "a control in the header lies outside the handle and keeps its
  press" is gone. Nothing else moves.
- The patch applied to my archive of `release/11.2.0` at `d515ec44b` over repin-leave's
  `landing.patch`; the sheet-rows patches stack on it in either order, and it applies on
  `953beac7` with the stylesheet's hunks 8 and 13 lines on.
- My sheet-rows page (`../sheet-rows/critic1/`), built over this patch, has a detented bottom
  sheet whose `DialogHeader` is the region's first child, so its head shares the ✕'s row. At 320
  and 390, in Chromium 149 and WebKit 26.5, light and dark: the ✕ closed the sheet, a drag from the
  grip and from the title moved it from 0.6 to 0.9, and each press landed on the element aimed at.
- The build seat's round 4 readings (`../sheet-rows/readings/pr4-*.json`, `pr4-moved.txt`): 45
  cells a tree in each engine, the ten that moved from round 3 equal to the base, none in error.
  I did not run the `twhidden`, `scrollvis` and `scroll` cells myself.
- atlas's drawer spec at `ed1c6ea`: lines 419, 508, 519, 520, 524 and 531 are the checks the
  letter names.

### Should fix

**S1. SITES, atlas: one paragraph run into a bullet.** The bullet for "the chrome above the body"
(520) runs on into "I read the phone sheet only. On the side sheet glass's header rules are the
same either way, … please look at it after the move." That is its own paragraph. Round 3's note
read the side sheet after the lift (the head at 21, its gutter 52 px, the title within 0.6 px of
the ✕'s middle, the foot 21 px from the plate's end, the ✕ taking its press), so the request can
become that reading.

### What holds

- **S1 (`scroll`).** `data-scroll` is written on the same element the four rules key on, so a
  sheet whose region scrolls keeps the grip's row; no consumer's sheet has `scroll` with a leading
  header (keyframes.js's controls sheet has no header; atlas's dictionary sheet no detents), and
  atlas's one rule on the region (`FilterPanel.vue` 599) sets no overflow.
- **S2 (`hidden`).** `.hidden` stands beside `.sr-only`, and the comment, SITES and the
  changelog line now say "the `hidden` attribute" and "the class `hidden`". A responsive form
  such as `max-sm:hidden` is a class of the site's own and still takes the row; the comment
  covers it.
- **S3.** The letter names the describe at 508 to 535 and its three checks with their readings
  (53 against 24 at 519 and 524, a 4 px gap against 8 at 531, 66 against 100 at 520), which match
  the spec's lines.
- **The removed clause.** With the header a drag handle on the base, a control in it did not keep
  its press under a mouse; the sheet-rows lane's G-HS-3 is what makes it true, and the comment no
  longer claims it.

### Not read

- Firefox, the lock's and the type row's cells (round 3's bytes), the public surface spec.
- The `twhidden`, `scrollvis` and `scroll` cells in my own run.
