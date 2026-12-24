# The overlay contract: landing (round 3)

Base: v11.4.0 (`380ec2b57`) with defaults-minor's patch. Written 2026-12-24. No 11.4.1 and no
11.5.0 tag exists yet, so the lane is also laid over `release/11.5.0` as it stands (`ef67abfac`).
In Chromium every cell passes, 331 of 331, on the lanes ahead as they stand. In WebKit 330 of
331 pass; the one that fails, fails on the base too ("Readings").

## What round 3 changed

| Item | Root | Cure | Seen by |
|---|---|---|---|
| R2-B1: a Dialog with an `autofocus` element lost its focus to `body` at the close | `showPopover()` focuses the first `autofocus` element in the box. reka mounts after it and took that field for the trigger | `showOnTop` (`layer.ts`) is the one place a box is shown, by a Dialog, a Sheet, the toasts and the layer below. Nothing in the box is marked `autofocus` while it runs, and the marks are back before it returns, so a site that looks for `[autofocus]` at the open finds it (Home Assistant's sheets do) | five cells: Dialog and Sheet, in the page and in two shadow roots, and a toast that holds one. The base passes all five |
| R2-B2: a live Sheet stayed open on a press in the box it was opened from | `raisedBeside` took any box that doesn't hold the Sheet for one over it | the boxes that are up as a Dialog or Sheet opens are noted (`raisedBoxes`, `contract.ts`). Beside a live one, only a box raised after it keeps it open. Beside a modal any box does: a modal covers the rest, so a press that reaches one is over it | cells for a Dialog, an enlarged figure, a native popover, a native dialog and a Sheet opened by state; two for the box that is over it; four unit cases |
| The same in WebKit, where the base failed too | a clicked button takes no focus in WebKit, so the plate or figure round it has it. reka records the focused element as the trigger as the content mounts, and reads every press in it as the trigger's own (`witness/trace.mjs`, `readings/trace-webkit-base.txt`, and with the cure `trace-webkit.txt`) | `useOpener` (`focus-return.ts`): a box isn't kept as the trigger. The button in it is, where a `DialogTrigger` named one; with none the box is only where the focus returns. Escape now gives the focus back to the button in WebKit too | the same cells in WebKit, two focus cells, two unit cases |
| R2-B3: an overlay in a frosted native box was cropped and moved | the box is the frame of its `position: fixed` children and clips them; the popper measures the screen | opened from a native popover, a native dialog or an element shown full screen, an anchored overlay or an enlarged figure is raised in a layer of its own inside that box, made empty at the open and gone when the overlay has left (`useOverlayLayer`, `boxIn`). In glass's own boxes, and on the page, nothing changes | 84 `box` cells, both engines: plain, frosted, moved and contained boxes, as `manual`, `auto` and dialog, at both widths; Dialog, Sheet and figure from a frosted one; a submenu; a reopen as it leaves; two shadow roots. Each reads the overlay whole, its gap to its trigger, and no layer left behind |
| R2-L1: parkway's second line | the census missed it | `FocusLayer.vue:1006` is in the letter and the census. The census was run again without its 40-line cut and for other spellings of the name; no other site gained a line | |
| Note 1: a `document` listener that stops Escape, unmarked | the layer listens on the same node | it leaves a stopped key alone, as 11 did | one unit case |

Home Assistant (`7fd65a64d`) and the invitation's `refine` (`ee04388`) moved since round 2. Every
line their letters name is where it was.

## What round 2 changed

| Item | Root | Cure | Seen by |
|---|---|---|---|
| Escape's order | the overlay's listener joined `document` at the first open, so a listener added later ran after it | a capture listener on `window` seats it last on `document` for each Escape (`layer.ts`, `seatLast`). Every element and every `document` listener has the key first, and every `window` listener finds it marked | four unit cases (a document and a window listener, each added before and after the open); two browser cells |
| A `document` listener finds the key unmarked | it always did, in 11 too. The text was wrong, not the code | MIGRATION and CHANGELOG say which listener hears what, and what to do with each. fourier's letter covers its panel; the invitation's, gregg's and parkway's said "skips a handled key" where the site looks for an open overlay, and are corrected | the sites' own lines, read again |
| A live Sheet that keeps itself open silenced the page | one that prevents `escapeKeyDown` was taken to have used the key | a key pressed beside it goes on, unmarked, to the overlay under it and then to the page; one pressed inside it is kept | four unit cases, two browser cells |
| A focus that leaves closes a held overlay | `onBlur` closed without asking | it asks `pointerDownOutside`, then `interactOutside`, with an event aimed at the frame or the root, and closes only if neither prevents. A frame inside a shadow root is found, and `object` and `embed` count | three unit cases, four browser cells |
| The window switch | true, and not said | said in CHANGELOG, MIGRATION and slides' letter | |
| Root full screen | `<html>` was taken for a host | the root and `body` are never hosts | seven browser cells, two unit cases |
| A live Dialog or Sheet from a raised box | it went to `body`, under the box | raised when it opens from any raised box. From a native popover it stays in `body`, so a popover that closes as it opens doesn't take it along; from an element shown full screen it is also drawn in it, since Chromium draws nothing outside one | 16 browser cells, two unit cases |
| The recipe | the browser's own `[popover]` box | the whole reset, with the showing again after each modal, in MIGRATION and in gaggle's and value.js's letters | four browser cells: gaggle's rule and value.js's, each measured the same before and after, and over the Dialog |

The critic's own cells: B, C, D and F pass, and so does G. Two of its unit cells still fail, and should. A asks for a
`document` listener to find the key marked, which can't hold together with B; the text now says
so. E wants a `[popover]` attribute, which happy-dom has no popover to give; the browser cells
cover it.

Of its notes: (1) the text now says the whole Dialog scrolls, and how to hold the title and the
button. (2) CHANGELOG and MIGRATION say the enlarged figure leaves the shortcut list. (3) The z row
below says which roles read it. (4) A Dialog in a native modal inside a shadow root now hides the
page at each level; one unit case. (5) The WebKit run is on this source. (6) The 2.97 px drift in "select by pick" begins at
`50eee749c` on `release/11.5.0` ("a plate's padding is set by its role and is the same at every
width", parts-minor), found by halving that branch's 69 commits; `0ef767170` before it passes. It
is the minor's landing to settle.
(7) The hint's own gap token stands.

Also found: the demo's server render named two faults, from `ModalPortal` taking the scope attribute
of a page that styles its Dialog. It takes no attributes now.

## What lands

| patch | sha256 | bytes | applies on |
|---|---|---|---|
| `cure.patch` | `defa7be23e3b5b8e56c3c67b241c2e0ad3cfb08e19653f8d33dfcfd1146320cb` | 239,190 | v11.4.0 (`380ec2b57`) with defaults-minor's `cure.patch` of 2026-12-23 21:20:47 |
| `cure-on-1150.patch` | `6f984dc7af6505d9ddd8ba99378f6e3c9f3b6c4bcf4ed8fc806faae0ce65a9a7` | 240,293 | `release/11.5.0` at `ef67abfac`, docs left out |
| `cure-on-1150-names-scroll-corners.patch` | `cf99aab4f9d604fc8e652f5a949a6b99b92f2f258d390b6214fa44c7ac560a6a` | 240,259 | the same with names-1200's `cure-on-1150.patch` (12-24 11:43:32), scroll-1200's `cure.patch` (06:57:04) and corners-1200's `cure-on-1150.patch` (11:19:38) under it |
| `cure-on-paths.patch` | `4379b0d7a1e1dfb28904538b8bcd39bcb512c0233dcca2b589b364b9c543a5c7` | 239,132 | v11.4.0 with upkeep-minor's patch (12-24 03:40:52) and paths-1200's (10:57:39) |
| `rows/1` to `rows/6` | | | in that order, each over the one before; together they are `cure.patch` |

Source, tests, `DESIGN.md` and one line of `.published-roster` (`--z-index-fullscreen`).
`CHANGELOG-12.0.0.md` and `MIGRATION-12.0.0.md` are the two sections to paste in with the
release's other lanes. **The migration lines land in the same commit as the patch:** the package
build refuses a name that leaves the roster with no line in `MIGRATION.md`. With them in, the
build is clean.

## The design read: can a modal stand in the top layer?

Yes, and every case the plan named holds. The read was taken on a bare page before any source
line was written (`witness/top-layer.mjs`, `readings/top-layer-chromium.json`,
`readings/top-layer-webkit.json`), then again on glass (`witness/contract.mjs`).

**The form.** A modal Dialog or Sheet is drawn in a `popover="manual"` box, the size of the
screen, that holds its scrim, its focus veil, its plate and whatever opens inside it
(`_shared/overlay/OverlayLayer.vue`). Not `showModal()`: a native modal makes everything
outside itself inert, so a toast, a page's own popover and the caret tools of a browser
extension die beside it, and it takes the focus rules away from the focus trap the library
already has. A manual popover changes where a box is painted, and, unless it is kept from it,
where the focus is (below).

| Case | What was found | What the contract does |
|---|---|---|
| Under a host's toolbar | A bar at `z-index: 2147483647` lies under the layer, in both engines | nothing more needed |
| Two shadow roots in a box that scales, clips and stacks low | On 11.4.0 the scrim is the card's size (600 × 400) and the page's bar covers it. In the layer the scrim is the screen | WebKit 26 lays out the `position: fixed` children of a top-layer box in the nearest transformed box round it, where Chromium uses the screen. `contain: layout` on a layer the size of the screen makes the layer their frame in both |
| Focus | `showPopover()` runs the browser's own focusing steps: it focuses the first `autofocus` element in the box. Rounds 1 and 2 said it moved no focus, and that was wrong | the box is shown with nothing in it marked (`showOnTop`) |
| Inside a native popover or dialog that is frosted, transformed or clips | Such a box is the frame of its fixed children and clips them; in WebKit the popper is also placed 80 px off | what opens there is raised in a layer of its own inside that box |
| Beside a Sheet that isn't modal | A `modal={false}` surface opened from inside a modal, or from a native popover, would lie under it | it is raised too, for as long as it is open; one opened on the page stays on the page's rungs |
| Beside toasts | A layer raised later covers one raised earlier | while a modal is open the toasts' region is raised, and raised again after each new layer. Closing and showing it in one task keeps its focus, its scroll and its running animations, and fires no blur |
| Overlays opened inside | They were portalled to `body`, under the layer | they portal into the layer |
| The library's drag ghost | It was appended to `body`, under the layer | it goes into the layer its row is in |
| A site's own native popover over a modal | It paints on top, and `body`'s `pointer-events: none` made it dead | one rule gives a page's open popovers and modal dialogs their presses back, and a press in one leaves the modal open |
| Blur | A plate in the layer blurs the page under it in Chromium as it does outside one (103 to 152 of 255 in each form). Playwright's WebKit paints no backdrop blur in any form, on the page or in the layer (`readings/blur-*.json`) | read once in Safari before the release |
| Safari before 17, Firefox before 125 | No popover; the library's floor is Safari 16.4 and Firefox 114 | the layer stands at `--z-modal`, one step up for each open one, as 11.4.0 does |

Focus, the hidden page and the scroll lock are reka's and glass's as before. Two of the study's
points are **not** built and are listed under "Left out" below.

**What a site can feel.** A layer of its own that stood over a Dialog by `z-index` is under it
now. gaggle's report has one (`SITES.md`). `popover="manual"` with the reset in MIGRATION puts it back.

## The rows

Each says what the base already did.

1. **`rows/1-entrance-attribute.patch`** · `data-reveal` is `data-glass-reveal` in every writer
   and reader. The selectors read `[data-glass-reveal="menu"]`, `"overlay"` and `"tooltip"`; the
   dock's one line reads `:not([data-glass-reveal=tooltip])` (`useDockState.ts:796`), and it is
   the one line this lane writes in the dock. A deck's own `[data-reveal]` steps
   (`deck/styles/reveal.css`) and the demo's capture rule keep that name.
2. **`rows/2-v-reveal.patch`** · the `vReveal` directive goes. No site imports it: slides has its
   own (`src/deck/reveal.ts`).
3. **`rows/3-presence.patch`** · `useSpringMount` leaves `./motion`. What the Dialog and the Sheet
   used of it is `_shared/overlay/presence.ts`: position, lead, present and hold. Its drag, its
   dismissal threshold and its reduced-motion switch had no caller. 11.4.0 landed the presence
   cells and kept the hook; the cells pass on this module. It is still driven by a script clock,
   the spring in and the exit tween out. Moving the entrance onto CSS transitions, as the study's
   sketch has it, is not done here.
4. **`rows/4-dialog-height.patch`** · `DialogContent` loses `scroll`; the plate stops 12 px short
   of the screen's top and bottom (8 px on a phone), or clear of the safe areas, and scrolls. A
   CommandDialog and any plate that sets its own `overflow` keep theirs, since the rule has no
   specificity.
5. **`rows/5-fullscreen-rung.patch`** · `--z-fullscreen` and `--z-index-fullscreen` go.
   `DESIGN.md`'s z table was out of date and is rewritten.
6. **`rows/6-contract.patch`** · the contract itself, below. `useModalShortcutBarrier` goes with
   it: the open-overlay stack rests the page's shortcuts for a modal.

### The contract

`_shared/overlay/contract.ts` is one table by role: hint, menu, panel, dialog, sheet, figure.
`_shared/overlay/layer.ts` carries it out through one composable, `useOverlayLayer`. Dialog,
Sheet, Popover, DropdownMenu and its submenu, Select, Tooltip, Command's list and
ExpandableContainer all read it.

| | On 11.4.0 | Now |
|---|---|---|
| **z** (every anchored overlay and the enlarged figure; a Dialog and a Sheet keep the `z-modal` class, and their layer's place in the top layer is what counts) | a class a role, `z-popover` or `z-tooltip`; a menu, list or popover opened in a Dialog painted under it | the role's rung, or one step above the overlay it was opened from, written to `--overlay-z`; a site's own `z-*` class still wins |
| **edge** | 16 px, written in six places | 16 px, `OVERLAY_EDGE` |
| **gap** | 8, 4, 4, 4 and 0 in five components' defaults | `--overlay-side-offset` (4 px) and `--overlay-side-offset-hint` (8 px), read at the trigger at each open; the submenu moves 0 to 4 |
| **host** | `body`, always | an anchored overlay: the nearest native modal, open popover, full-screen element, raised layer or enlarged ExpandableContainer round the trigger, through shadow roots; in the first three, in a layer of its own. A Dialog or Sheet: the nearest native modal or full-screen element, and raised when it opens from any of the others. Else the site's `teleportTo` or `body`. The root and `body` are never hosts |
| **Escape** | menus, lists, popovers and hints marked the key; Dialog, Sheet, CommandDialog and ExpandableContainer did not, so a site's Escape shortcut ran as well | one stack in open order; the newest takes the key after every `document` listener and before any `window` one, asks its own listeners once and marks it; a live Dialog or Sheet that declines a key pressed beside it passes it on |
| **outside** | a press on the dock closed a live Sheet, and so did one in a native popover raised over it; a framed page never heard a press outside the frame | the dock is not outside a live Dialog or Sheet, nor is a box raised after it; the box it was opened from is; an anchored overlay closes when the focus leaves for another document, unless its own outside listeners prevent it |
| **ceiling** | menu, list, popover and hint already took the room their popper measured (11.0 and 11.4.0); a Dialog had none; `--overlay-max-block` was `min(24rem, 60dvh)` | a Dialog has one; the token is `24rem`, and Command's list holds it to 60 % of the screen itself |
| **width** | a Popover was 21rem whatever it held | its content's, up to 21rem |
| **cast** | one outer shadow on each plate already: the material rows of 11.4.0 met it | unchanged; read on all six, light and dark, at both widths |

`--z-toggle` is `var(--z-max)`; nothing in the library reads it.

## Defaults changed

| Default | 11.4.0 | 12.0.0 |
|---|---|---|
| submenu's gap | 0 | 4 px |
| Popover's width | 21rem | its content's, up to 21rem |
| Dialog's height | none | the screen less 12 px a side (8 px on a phone) |
| `--overlay-max-block` | `min(24rem, 60dvh)` | `24rem` |
| `--z-toggle` | 999 | 9999 |
| where a modal paints | `--z-modal` in `body` | the top layer |
| where an overlay opened in a box is drawn | `body` | that box; in a native one, in a layer of its own there |
| a press in a native popover or dialog raised after a live Dialog or Sheet opened | closes it | leaves it open |
| in Safari, a press in the Dialog or figure a live Sheet was opened from | leaves it open | closes it |
| Escape on a Dialog, Sheet, CommandDialog, enlarged figure | unmarked | marked |
| a menu, list, popover or hint when the focus goes into a frame, or out of a framed page | stays | closes, unless its outside listeners prevent it |
| "Exit fullscreen" in the shortcut registry while a figure is enlarged | listed | not listed |

## Readings

These are round 3's unless a cell says otherwise. `cure` is `cure.patch` on its base. `stack` is the cure on `release/11.5.0` with names-1200,
scroll-1200 and corners-1200 under it. Logs are in `readings/`.

| Reading | Base | Cure | Stack |
|---|---|---|---|
| `contract.mjs`, Chromium, 331 cells | 16 of the 53 `focus`, `box` and live-Sheet cells read; 108 of the first round's 198 | 329 of 329, before the last two `focus` cells were written | 331; and 331 on paths-1200 |
| `contract.mjs`, WebKit | `focus` and the live-Sheet cells by the critic and by `trace.mjs` | round 2's source: 232 of 233 | 330 of 331 |
| `motion.mjs`, 32 cells, Chromium | 32 (round 1) | 32 | 32 |
| `motion.mjs`, 32 cells, WebKit | | | 32 |
| 11.1.1's exits, Chromium, both widths | not run | not run | 273 pass, 1 failed once (below) |
| 11.1.1's exits, WebKit | | | 246 pass, 60 skipped, none fails |
| unit, the whole suite | not run | the components, styles and surface files: 2 fail, both for want of `docs/` | 33 fail, the same 33 as before this patch; they want `docs/` or a built demo |
| the overlay contract's unit file, 58 cases | not run | 58 | 58 |
| types, library and tests | clean | clean | clean |

- **The WebKit cell that fails** is "a press on the page closes a live Sheet · light 390", on the
  base too. The tap lands on plain text. WebKit sends a tap's click only to an element that
  answers one, and reka waits for that click before it calls a touch an outside press
  (`_shared/overlay/outside.ts` says so of the Select, which lays a layer for it). A live Sheet
  lays none, so its page stays live. That is my reading of the source, not a trace. It is 11's
  behaviour and is left.
- **The exit that failed once** in Chromium is "a detented Sheet rises into place", the count of
  taps that land 120 ms after the open. Alone it passed four times in four with this patch, and
  four in four without it.
- **Order.** Chromium's 331 cells, WebKit's exits, the types and the component and composable units were read on
  the last stack. WebKit's cells and its `motion.mjs` were read on the one before it
  (`517321067`, names-1200 of 08:25:51, corners-1200 of 10:08); the whole unit suite, Chromium's exits and
  its `motion.mjs` on the one before that (`ade020bea`, without corners-1200). This lane's own source
  is the same in all three.
- **The disk.** From 11:02 to 11:47 free space was under the guard's line and it refused every
  browser run. The refused WebKit groups ran after it cleared.

**Bytes**, `vite build` on 11.4.0's own modules, base then cure:

| | Base | Cure | Change |
|---|---|---|---|
| JS and CSS, minified | 1,751,063 | 1,761,002 | +9,939 |
| JS, gzip | 359,835 | 362,881 | +3,046 |
| CSS, gzip | 175,834 | 175,947 | +113 |

Both gzip figures are of all the files joined in name order (`trees/py/bytes.cjs`), which is not
round 1's order, so read them against each other only. The package builds with the migration lines
in, and its surface tests pass (113).

## Over the lanes ahead

Read in merge order: `release/11.5.0` at `ef67abfac`, which carries the minor's six lanes and
later fixes; names-1200, scroll-1200 and corners-1200 at the times in the table above. paths-1200
is read apart, below. `trees/py/on1150.sh` lays all of it down again from the newest files, in one
run, and stops at a place that isn't settled.

- On `release/11.5.0`, `git apply --3way` leaves six files to settle (`trees/py/resolve.py`):
  `_shared/overlay/index.ts`, `command/CommandList.vue`, `popover/PopoverContent.vue`,
  `expandable-container/ExpandableContainer.vue`, `dialog/DialogContent.vue` and
  `dialog/styles.css`. The Tab loop stays on Dialog, Sheet, Popover and ExpandableContainer, and so
  do the regions a find opens. The Dialog's own padding is the minor's.
- With the three lanes under it, four more: `demo/capture/capture.css`, `command/styles.css`,
  `scripts/data/surface.json`, where names-1200 takes out `useLiquidReveal` beside
  `useSpringMount`, and the hint's rule in `overlay-plate.css`, where the attribute is this
  lane's and the radius is corners-1200's (`trees/py/resolve_scroll.py`).
- names-1200 and scroll-1200 also meet each other in four files, and corners-1200 meets them in
  two. `trees/py/resolve_under.py` and `resolve_corners.py` settle them so there is something to
  test on; land those from their own lanes. scroll-1200 was cut before `surface.json` came, so
  two of its names (`useSelectionIndicator`, `useFadingScroll`) still have to leave it.
- **paths-1200** was cut on v11.4.0 with upkeep-minor, so `cure-on-paths.patch` is this lane over
  those two (`trees/py/onpaths.sh`). Four files need settling (`trees/py/resolve_paths.py`), all
  plain: the comment in `styles/index.css` is paths-1200's, and the imports in `DialogContent.vue`,
  `ExpandableContainer.vue` and `Toaster.vue` are this lane's. Types are clean, the package builds,
  531 unit cases of `_shared`, Dialog and Sheet pass, and `contract.mjs` passes 331 of 331 on the built part sheets
  (`witness/parts.mjs` adds them to the page). Those 331 were read on paths-1200's
  patch of 10:09:54; on its patch of 10:57:39 the same four files settle. I did not lay the minor's branch and paths-1200 under this lane at once:
  they meet in files that are theirs to settle.
- **`scripts/data/surface.json`**, the record of what each entry exports, came with upkeep-minor, so
  `cure.patch` can't edit it. The other three patches take `vReveal` and `useSpringMount` out
  of it (`trees/py/surface.py`). Landing from `cure.patch` or `rows/`, run that too, or
  `tests/entry-surface.spec.ts` fails.

## The witnesses, for the landing's second part

```
cd witness
~/.claude/guard/guarded --timeout 10 -- node lib.mjs <name>          # builds the page from trees/w
./run.sh <name> chromium            # contract.mjs, 331 cells, about 12 minutes
./run.sh <name> webkit "--only=<text>|<text>"   # under the WebKit lock; trees/py/gate-r3-wk.sh has the nine groups
./run.sh <name> chromium "--only=<text>"
~/.claude/guard/guarded --timeout 25 -- node motion.mjs chromium --build=<name>    # 32 cells
~/.claude/guard/guarded --exclusive webkit --timeout 25 -- node motion.mjs webkit --build=<name>
```

`contract.mjs`'s cells by group: `z` (33), `host` (46), `top` (22), `focus` (9), `box` (84), `escape` and
`keys` (40), `outside` (25), `site layer` (4), `ceiling` (19), `edge` (8), `gap` (11), `fit` (2), `cast` (24),
`name` (4). In the tree: `tests/components/_shared/overlay-contract.test.ts` (58, one group a
role, then the orders, the presses, the frames and the hosts) and `tests/components/_shared/presence.test.ts`.

## Census of the removed names

Read at the refs in `SITES.md`, `witness/census.sh <pattern>`.

| Name | Sites that use it |
|---|---|
| `DialogContent`'s `scroll` | value.js 2, keyframes.js 1, fourier 3, daraksha 2, the invitation 1 |
| `data-reveal` on or against glass's own overlay | fourier 1 and an e2e line, gregg 1, parkway 2 |
| `data-reveal` for a site's own steps | slides, atlas: theirs, unaffected |
| `--z-fullscreen` | atlas 1, with a fallback |
| `--z-index-fullscreen`, `z-fullscreen` | none |
| `useSpringMount` | no import. keyframes.js names it in two comments; Home Assistant's stylesheet lists its built file |
| `SpringPreset`, `UseSpringMountOptions`, `SpringMountRef` | none |
| `vReveal` | none |
| `useModalShortcutBarrier` | none; it was never exported |
| `--z-toggle` | none reads it; value.js names it in a comment |
| `--overlay-max-block` | Home Assistant sets it |

## Left out, and why

- **`inert` in place of reka's `aria-hidden` sweep and `body` lock.** The plan's gate asks for
  focus and inertness unchanged on a light-DOM page, and `inert` on the page's top-level
  siblings would change both. The `body` lock stays, with the one rule that wakes a page's own
  popovers.
- **A CSS-transition presence.** Row 3 above.
- **An ExpandableContainer in the top layer.** It keeps `--z-modal`: raising it moves a live
  canvas's box, and nothing asked for it.

**Not checked:** frosted glass under a raised layer in Safari itself (Playwright's WebKit paints no
backdrop blur anywhere), any real phone, forced colours on the raised layer, a screen reader
beside the raised toasts, and Firefox. No site was built against this patch: `SITES.md` is read
from source.
