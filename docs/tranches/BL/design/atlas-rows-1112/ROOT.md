# atlas's 11.1.2 rows: root, cure, witness

atlas's rows of 2026-11-23 (INBOUND O-429) and its second note of 2026-11-24, as placed in
`driver/glass-11.1.1-scope.md` (the 2026-11-24 section): GL-6, GL-7, GL-8, GL-11, GL-12,
GL-13, GL-14, GL-17, GL-18, GL-5 (e) and the DataTable sort buttons. GL-16 joins the
overflow cure and is not here.

Read on `release/11.1.1` at `f4a6ccaca` (11.1.1's changelog cut, the base of 11.1.2). The
branch has since moved to `82d8691c8` with docs only. Its `src`, `tests`, `package.json`
and `package-lock.json` are unchanged since `48ab5d94e` (`tools/BASE-SHA.txt`), where this
seat began.

This is round 4. Round 3's critic (`critique-sci.md`, its third section) found one
blocking item, B1: the reveal's walk ended at `body` without testing it, so on a page whose
root holds its overflow and whose body scrolls, the arrow keys moved focus, and chose
items, out of view. Round 4 tests the body as any element unless its overflow passes to the
page (GL-18 below). Of the critic's five notes, two changed the note to atlas: GL-8 reaches
atlas's cards on a phone (GL-8 below), and the toggle-group paragraph drops the data aside,
which atlas does not mount, and offers a `scroll-padding` for the drawer's fade. §2 says how
each item was met. §3 keeps round 3's account of round 2's critic, and §4 round 2's account
of round 1's.

**`cure.patch`** is one patch: 17 files, +372 −38 (15 in `src`, two unit tests). It applies
to `release/11.1.1` (at `82d8691c8`) with `git apply --cached --check` against a temporary
index of that tree, and with `patch -p1` to a `git archive` of it with no offset and no
fuzz; that tree equals the cured tree the witness read, file for file. The cured tree
typechecks (`vue-tsc --noEmit -p tsconfig.src.json`). Nothing is committed anywhere.

Phone-scroll's patches (`audit/phone-scroll/`), as read at 16:32: its `cure.patch` was
rewritten at 16:14 (38,572 bytes) and now carries `scrim.patch`'s three files, so the build
takes two of its patches, `cure.patch` and `detents.patch`. Each of the three applies alone
over this cure with no message. `cure.patch` and then `detents.patch` apply over it together
with no message; `scrim.patch` no longer applies on top of them, since that `cure.patch`
already holds it. The combined tree typechecks, and the witness read it (§5).

| File | Row |
|---|---|
| `src/styles/print.css` (new), `src/styles/index.css` | GL-6 |
| `src/components/dark-mode-toggle/DarkModeToggle.vue`, `tests/components/dark-mode-toggle.contract.test.ts` | GL-7 |
| `src/components/popover/PopoverTrigger.vue` | GL-8 |
| `src/components/dialog/styles.css` | GL-11 |
| `src/components/_shared/overlay/modal-layers.ts` (new), `dialog/DialogContent.vue`, `dialog/ModalOverlay.vue`, `sheet/SheetContent.vue`, `expandable-container/ExpandableContainer.vue`, `tests/components/dialog/dialog-focus-return.test.ts` | GL-12 |
| `src/components/sheet/styles.css` | GL-13 |
| `src/components/select/SelectContent.vue` | GL-17 |
| `src/composables/motion/morph/useSelectionGroup.ts`, `src/components/tabs/composables/useTabRovingFocus.ts` | GL-18 |
| `src/components/data-table/styles.css` | the sort buttons |

Round 4 changed one of these files from round 3: `useTabRovingFocus.ts`, where the reveal's
walk now tests the body. Round 3 changed three from round 2: `useTabRovingFocus.ts` (the
reveal) with its caller in `useSelectionGroup.ts`, and `ExpandableContainer.vue` (the
Escape).

GL-14 and GL-5 (e) held on 11.1.1 and change nothing. Of GL-11, the gutter and the scroll
position held. Of GL-12, the drawer's paint order, Escape and lock held; its focus did
not.

## 1. The rows

### GL-6, print

**Cause.** glass's only print rules hide the paper grain (`styles/paper.css:137`, `:175`).
Under print every surface keeps its glass. Read on 11.1.1 in both engines: the dock, a
popover, a tooltip and a toast all print; the card's background has alpha 0.14; eight
elements keep a backdrop filter and eight a shadow. An open Dialog or Sheet prints its
plate at alpha 0.18 over a scrim at alpha 0.5.

**Cure.** `styles/print.css`, imported last in `styles/index.css`, in a new last layer
`print` (the layer statement gains it). Under `@media print`:

- `--glass-level: 0`, the solid-card escape that reduced transparency already rides, so
  every surface resolves to its solid card; the grain's opacity 0; `--overlay-scrim`
  transparent.
- No element or pseudo-element keeps a `backdrop-filter`, a `box-shadow` or a
  `transition`. The transition goes because the overlay plates carry a discrete `display`
  transition, and a running transition outranks an important declaration.
- Hidden: `.glass-dock`, popover and hover-card content, tooltip content, toasts, menu and
  sub-menu content, the Select list, the Sheet's frost sampler (`glass-graded-halo`) and
  the focus veil.
- Dialog and Sheet plates are not hidden. They print flat where they stand.

The declarations are important and sit in the last layer, so they beat every normal rule
(unlayered and inline ones included) and lose only to an important rule a site writes in
an earlier layer or in a style attribute.

**Witness.** `print`, `print-dialog`, `print-sheet`: 1280×800, every surface open, read on
screen and again under `page.emulateMedia({ media: "print" })`.

**On paper.** Round 2's critic read the cure as PDFs (Chromium `page.pdf`, Letter,
background graphics off); this seat did not read paper again, and Playwright's WebKit has
no PDF output. On 11.1.1 the dock, the popover, the tooltip and the toast print with their
shadows; on the cure none of them print, the card prints as its rim and the buttons as
their labels, and a Sheet prints as a flat column with its text. A three-page article with
a modal Dialog open prints the Dialog alone on every page on 11.1.1, and none of the
article. On the cure it prints the article, and the Dialog at its fixed place on all three
pages, where it covers four lines of each. The note tells atlas, and offers to print an
open plate once, in flow.

### GL-7, the toggle's name

**Cause.** `dark-mode-toggle/DarkModeToggle.vue:29-30` sets a name that names the action
("Switch to dark mode", "Switch to light mode") and `aria-pressed` as well, so a reader
hears "Switch to light mode, pressed".

**Cure.** A fixed name, "Dark mode", and `aria-pressed`. The contract test reads the new
name.

**Witness.** `toggle`: the name and the pressed state before and after a click.

### GL-8, PopoverTrigger's `aria-controls`

**Cause.** reka's PopoverTrigger writes `aria-controls` from its root's `contentId` on
every render (`node_modules/reka-ui/dist/Popover/PopoverTrigger.js:38`): an empty value
before the first open, and after a close the id of a panel that is no longer in the page.
glass's trigger passes it through (`popover/PopoverTrigger.vue:43-51`).

**Cure.** The click arm renders reka's trigger `as-child` over glass's own `<button>`, or,
under `asChild`, over a `Slot` around the consumer's element, and that element states
`aria-controls` itself: the content's id while the popover is open, and nothing
otherwise. reka's merge lets the child's own props win. The attribute goes at the logical
close, while the panel may still be leaving, so the trigger never names a panel that is
not mounted. The hover arm (reka's HoverCardTrigger) is unchanged.

**Witness.** `popover` (glass's button) and `popover-child` (`as-child` over a glass
Button): the attribute closed, open and closed again, and whether its id resolves.

**On a phone.** glass's Popover turns the hover root off under `(pointer: coarse)`
(`popover/Popover.vue:81-85`), so a `trigger="hover"` popover takes the click arm there,
and this cure reaches it. atlas's term, figure-note and easter-egg cards are such popovers
(`Term.vue`, `FigureNote.vue`, `EasterEgg.vue` at the live line), each an `as-child` trigger
over its own button. The records of rounds 1 to 3 and the note said GL-8 reached none of
atlas's triggers; round 3's critic read otherwise (its N1). `pop-touch` (390 × 844, touch)
builds atlas's term card, a controlled `open` and an `as-child` button with its own click
handler, and taps the trigger open, closed, open again, then taps outside.
In Chromium, where `(pointer: coarse)` matches, 11.1.1's trigger carries
`aria-controls=""` before the first tap and names the gone panel after each close; the
cure's carries none before the tap, the panel's id while it is open (the id resolves), and
none after a second tap or a tap outside. On both trees a tap opens the card and a second
tap closes it, the button is `type="button"` and not nested, it holds focus while the card
is open, and its own click runs once per tap. WebKit reads the same verdicts, with two
differences on both trees: a tap does not focus the button, so focus stays on `body`, as
after a pointer press there; and a tap outside leaves the card open, since reka's outside
dismissal does not take Playwright WebKit's touch tap on the bare page, so the attribute
still names the mounted card. Neither was read in Safari.

### GL-11, the Dialog body

**Cause.** The Dialog plate (`dialog/styles.css:21`) has no `overscroll-behavior`. Under a
modal Dialog the root lock holds the page (`dialog/ModalScrim.vue:20`), but a
`:modal="false"` Dialog takes no lock on 11.1.1, so wheel turns that reach the end of its
scrolled body scroll the page: 1200 px over four turns, in both engines.

The other two parts held on 11.1.1. The root's `scrollbar-gutter: stable`
(`styles/utilities/base-misc.css:201`, `:207`) keeps the layout still when the lock hides
the bar: with a 15 px classic bar in both engines, the content does not move (x 36 before
and while open). The page's scroll position stays at 1000 after a close by Escape, by the
close button and by a press on the scrim.

**Cure.** `overscroll-behavior: contain` on the Dialog plate. It acts where the plate is a
scroll container, which is under `scroll` (`DialogContent.vue:229`); a scroller a site
places inside the plate keeps its own `overscroll-behavior` (atlas's glossary and entity
bodies set `contain`). The Sheet half belongs to phone-scroll's cure and is not
duplicated. With that cure, a `:modal="false"` Dialog below
30rem also takes the root lock (`useOverlayOutside`); this rule is what holds the page
above that width, and on 11.1.1 alone at every width.

**Witness.** `dlg-scroll` (a 60-line body, both `modal` arms, the page at 1000, four wheel
turns of 300 over the plate) and `dlg-pos`. Chromium runs with its classic scrollbars
shown (the launch drops `--hide-scrollbars`); in WebKit the page styles the root's
`::-webkit-scrollbar`, which makes it a classic 15 px bar.

### GL-12, a Dialog over another surface

**Cause.** Three faults.

1. **Paint order.** Every modal plate stands on one rung, `--z-modal` 140
   (`dialog/DialogContent.vue:216`, `sheet/styles.css:34`,
   `expandable-container/styles.css:9`), and every scrim on `--z-overlay` 50
   (`dialog/ModalOverlay.vue:80`). So the top Dialog's scrim paints under the lower plate,
   and the lower surface stays undimmed beside the top Dialog. The plates order by their
   place in `body`, and a portal keeps the place its component mounted in: in atlas's
   pairing, where the top Dialog is declared before the Dialog that opens it, the top
   plate paints under the lower one.
2. **Escape.** ExpandableContainer registers a global Escape shortcut that collapses it
   whatever else is open (`expandable-container/ExpandableContainer.vue:228`). One Escape
   closed the top Dialog and the enlarged figure together, and the page lock went with
   them.
3. **Focus.** The close's focus handoff (`dialog/DialogContent.vue:132-150`,
   `sheet/SheetContent.vue:289-306`) runs at `flush: "sync"`, while reka's focus trap still
   holds the closing plate: the trap pulls the focus back in, the plate goes inert, and
   focus falls to `body`. It rests there through the top's exit in every Dialog and Sheet
   cell of this round's reads, in both engines, and in the enlarged figure's cells in
   Chromium. In WebKit this round read the figure's cells (`stack-expand` and its keys arm)
   with focus in the figure during the exit, as round 1 did and round 3 did not; on 11.1.1
   that figure collapses along with the Dialog. Where focus goes after the exit is not
   steady: in the reads below reka's close autofocus puts it back in the lower surface, but
   an earlier Chromium read on 11.1.1 (17:36, since overwritten by the current witness)
   left it on `body` in the Dialog and Sheet cells.

The drawer (a `:modal="false"` Sheet) stands below the dock (`sheet/styles.css:103`), so
the top Dialog's scrim already covered it; it takes no lock, and Escape already closed only
the top. Its focus rested on `body` through the exit, as above.

**Cure.**

- `_shared/overlay/modal-layers.ts`: the open modal layers in the order they opened. A
  modal Dialog and a modal Sheet take a place while their scrim is present (through the
  spring exit), and an ExpandableContainer while it is placed. The top layer keeps its
  rungs. Each layer's scrim stands two steps per layer above `--z-overlay`, and a covered
  layer's plate one step above its own scrim, so the top scrim dims every earlier layer
  and the order follows opening, not declaration. With one layer open nothing moves. A
  layer leaves when its scrim has gone, so the layer below takes its rung back only once
  nothing dims it. A covered Sheet's frost sampler stands with its scrim.
- `ModalOverlay` takes the layer's place as a prop. It is internal (not exported).
- ExpandableContainer's Escape yields to any surface above the figure: a modal layer that
  covers it; an open reka layer (`[data-dismissable-layer]`: a popover, a menu, a Select
  list, a hover card, a tooltip) that follows the figure in `body`, which, since the
  enlarged figure is placed at the end of `body`, is a layer opened after it; or a surface
  the key was pressed in that the figure does not contain. Round 2 yielded only to the
  first and the last, so a popover opened from the figure with a pointer, whose focus stays
  on its trigger inside the figure, closed together with the figure on one Escape (§3,
  `pop-expand`). A layer leaving with `data-state="closed"` does not count, so an Escape
  during its exit collapses the figure. An element outside the figure that holds focus
  while it is enlarged (a dock seat beside it, say) also keeps Escape from collapsing it.
  Not read.
- The focus handoff runs at `flush: "post"`, after the render that lifts the trap, and
  also takes focus from `body`. The unit test's comment says so.

**Witness.** `stack-dialog`, `stack-sheet`, `stack-drawer` (the top Dialog declared inside
the lower surface), `stack-expand` (inside an enlarged ExpandableContainer) and
`stack-sibling` (atlas's pairing: the two Dialogs side by side, the top one first). Each
reads the paint order of the plates and of the top scrim over the lower plate, the root
lock, and focus 120 ms into the top's exit and after it has gone. Focus has to be in the
lower surface at both reads. Each also logs every focus call from the Escape on.

Round 3 adds, in both engines, the reads round 2's critic took in Chromium alone:
`stack3` (three Dialogs, each opened from the one below: the rungs of the plates and the
scrims, then three Escapes, each of which must close one layer, with the lock held until
the last and focus in the layer below during and after each exit), `sheet-sheet` (at 390
with touch: atlas's data view, a bottom Sheet at detent `[1]`, opened from a bottom
Sheet), `sheet-dialog` (the same Sheet opened from a Dialog at 1280), `pop-expand` (a
popover opened with a pointer from the enlarged figure, then two Escapes: the first must
close the popover alone, the second the figure), and the keys arms `stack-dialog-keys`,
`stack-sheet-keys` and `stack-expand-keys`, which open the top from the keyboard, so its
trigger holds focus before the open.

**Where focus rests in WebKit.** A pointer press in WebKit does not focus the button it
presses, as in Safari. reka records whatever holds focus when a Dialog opens as that
Dialog's trigger (`reka-ui/dist/Dialog/DialogContentImpl.js:57`), and both glass's handoff
and reka's close autofocus return focus to that element (the focus-call log shows both
calls). So after a pointer opens the top, focus rests on the lower surface's own container,
where the lower surface's focus trap put it when it opened
(`div[t=lower][slot=dialog-content]`, and the same for the Sheets, the drawer and the
enlarged figure), both during the exit and after it. In Chromium the press focuses the
button, and focus rests on `top-trigger`. When the keyboard opens the top (the `-keys`
arms), the button holds focus before the open, and focus returns to it in both engines,
during the exit and after it. 11.1.1 ends in the same places, after resting on `body`
through the exit. In `stack3`, WebKit rests on each lower plate in turn and, after the last
Escape, on the first opener, since nothing held focus when the first Dialog opened. So in
Safari a reader who opened the top with a pointer lands on the lower plate, and the next Tab
starts from the plate's first control. glass leaves the element reka records as it is, and
the row's words, focus returns inside the lower surface, hold in both engines. A VoiceOver
activation was not read.

**The covered rungs.** A covered plate stands at `--z-overlay` + 1, + 3 and so on (51, 53),
so it now stands under any layer whose rung lies between glass's scrim and modal rungs.
glass's tooltip (120) and popover (130) are there, and atlas declares two rungs there
(`src/design/tokens/elevation.css` at the live line: `--z-preview: 55`, `--z-hovercard:
60`, which atlas lifts to `--z-modal` + 1 while a figure is enlarged). One of these that is
up when a Dialog opens over another stands above the lower plate from that frame on; on
11.1.1 it stood under it. Round 2's critic found no atlas path that keeps one up while a
Dialog opens over another. Not read here.

### GL-13, the full-height Sheet

**Cause.** A detented bottom Sheet's block size is its detent's fraction of `100dvh`,
capped at `100dvh` (`sheet/styles.css:550-571`). At detent [1] it fills the viewport, under
the status bar or the notch on a `viewport-fit=cover` page: top 0 with a 47 px top inset
(Chromium).

Phone-scroll's patches do not carry it (read: `ROOT.md`, `cure.patch`, `detents.patch`,
and `scrim.patch`). `detents.patch` is the drag hand-off (`sheet/detents/use.ts` and one
`onTouchmove` line in `SheetContent.vue`), `scrim.patch` the detented scrim's ramp
(`sheet/motion.ts`), and `cure.patch` changes `sheet/styles.css` only in a comment on the
non-modal band. None reads the safe area. So it is built here.

**Cure.** `max-block-size: calc(100dvh - env(safe-area-inset-top, 0px))` on the bottom
detented Sheet. With no inset it is the viewport's height, as before.

**Witness.** `sheet-full`: 390×844, touch, `detents="[1]"`. Chromium sets the insets
through CDP (`Emulation.setSafeAreaInsetsOverride`, top 47, bottom 34). WebKit has no
override, so its inset is 0: there the reading is the full height kept and the rule
present in the page's sheets, not the inset.

### GL-14, the small Button

Held on 11.1.1. `--control-h-sm` is `max(2.25rem × --ui-scale, --control-floor)`
(`tokens/sizing.css:27`) and the floor lifts to `--touch-target` under `(pointer: coarse)`
(`tokens/light-dark.css:17-20`). A `size="sm"` Button reads 36 px in a 1280 mouse context
and 44 px at 390 with touch, in both engines. No change.

**Witness.** `button`.

### GL-17, the Select's close

**Cause.** reka's SelectContent focuses the list itself when the pointer leaves a row
(`node_modules/reka-ui/dist/Select/SelectContentImpl.js:239-241`, `content.focus()`, no
`preventScroll`). After a pick the list leaves under a resting pointer or finger, so the
leaving list took focus without `preventScroll`: once per pointer pick in both engines,
and once per touch pick in Chromium. In this page the list was in view, so the page did
not move; on a list partly out of view the call scrolls it in.

**Cure.** The list is inert while it leaves, so neither it nor a row takes focus, and in
the next frame focus goes back to the trigger with `preventScroll` if it is still in the
list. The frame lets the key that picked the row finish first: a trigger focused under
that key would take its click.

**Witness.** `select`, the page at 1000. Three arms: keys open the list and pick (the
control, which held on 11.1.1); keys open it and a pointer picks a row and moves away;
and in Chromium only, a tap opens it and a tap picks. It counts the focus calls that moved
focus without `preventScroll` after the pick, and reads the page's scroll on every frame.
In WebKit a tap on the trigger hovers it, and a pointer resting on the Select trigger
aborts the Playwright WebKit page on 11.1.1 (the colour-mix crash, its own lane), so the
pointer jumps onto the row and then to a far corner, never crossing the trigger.

### GL-18, the selection group's reach

**Cause.** Two calls scroll every scroller around the strip, the page included.

- The select. `composables/motion/morph/useSelectionGroup.ts:200` calls
  `scrollIntoView({ inline: "nearest", block: "nearest" })`, which scrolls every scrolling
  ancestor on both axes. Picking Option 7 with a click, in a strip inside its own
  horizontal run, inside an outer vertical scroller half below the fold, moved the page
  87 px and the outer scroller 20 px, in both engines.
- The focus move. The roving machine the selection group composes moves focus with
  `focus()` and no `preventScroll` (`tabs/composables/useTabRovingFocus.ts:124`), and the
  browser's reveal of a focused element scrolls every ancestor. With Option 0 focused and
  the page and the outer scroller at rest, the first ArrowRight moved the page 470 px and
  the outer scroller 20 px in Chromium, under automatic and manual activation alike.

The same reveal is what keeps a strip with no run of its own in view on 11.1.1: a wrapped
ToggleGroup's next line, or a vertical strip's next row, lies past the pane's or the page's
fold, and the browser scrolls the pane or the page to it.

**Cure.** One helper, `revealInScroller`, in the roving machine's module, which still
imports `vue` only; the selection group imports it. The focus move calls
`focus({ preventScroll: true })` and then the helper, so manual activation, which moves
focus without a select, reveals too; the select calls the helper in place of
`scrollIntoView`. The helper reveals the item in its nearest scroll container, and nothing
past it:

- The container is the item's nearest ancestor that scrolls on either axis: its overflow
  on that axis is `auto`, `scroll` or `overlay`, and its scroll size there is larger than
  its client size. The walk goes through slots and out of shadow roots. The body is tested
  as any element unless its overflow passes to the page, which it does when the root's
  overflow is `visible` on both axes. When no ancestor scrolls, the container is the
  page's scrolling element. A fixed ancestor that does not scroll ends the walk with
  nothing to move, since no scroller past it moves it (a popover, or a Dialog plate whose
  body does not scroll).
- On each axis the container scrolls on, the item moves by the least distance that shows
  all of it inside the container's scrollport less its `scroll-padding`, and only when part
  of it is hidden. An item already in view moves nothing, so a pointer pick on an item in
  view scrolls nothing. The page moves on an axis unless its overflow holds that axis (the
  root's, or the body's when the root's is visible): glass's scroll lock, or a site's
  `overflow-x: hidden`.
- The move is `scrollBy` with no `behavior`, as in round 2, so it follows the container's
  own `scroll-behavior` (glass's `.smooth-scroll` opt-in).

So a strip with a run of its own scrolls that run alone, whatever stands around it. A
wrapped ToggleGroup in a pane scrolls the pane, as 11.1.1 did, and leaves the page. A strip
with no scroller around it scrolls the page by the least distance. A strip in its own run
that sits half below a pane's fold scrolls its run and not the pane, so the focused item
stays as far out of the pane's view as the strip was before the key (`hrun-pane`).

The page's own layouts take the same rule. A page whose root holds its overflow and whose
body scrolls (`html { overflow: hidden }`, `body { overflow: auto; height: 100% }`) scrolls
the body. A root and body that clip sideways, as atlas's do (`overflow-x: clip`), leave the
body a box that does not scroll, so the walk passes it and the page scrolls. A root and
body that hide sideways make the body a scroll container (its `overflow-y` computes
`auto`), but one as tall as its content, so the walk passes it as well; so does glass's
root lock, under which the body is not taller than its content.

**Where the ruling leaves focus out of view.** Round 3's critic read three layouts, in both
engines, where the ruling keeps focus off the screen (its N2): `selgroup` itself, whose
strip's run sits below the page's fold, so every focused item is hidden from the reader
while the page stays still (on 11.1.1 the page followed); the `wrap-page` group in a box
below the fold that scrolls only sideways (the box is the nearest scroller and cannot move
on the block axis); and the group in a 60 px box with `overflow: hidden`, which the
browser's reveal scrolled on 11.1.1 and the ruling's `auto`, `scroll` or `overlay` leaves
out. Each follows the ruling. None of atlas's strips stands in such a layout. Not changed;
for the owner to know.

Round 2's `revealInRun` read only the strip's axis, and took the first ancestor whose
overflow on that axis was `auto` or `scroll`, whether it could scroll or not. A pane with
`overflow-y: auto` computes `overflow-x: auto`, so a wrapped group's pane was taken as its
run and scrolled sideways by nothing; a strip with no scroller around it revealed nothing.
It also walked `parentElement`, which stops at a shadow root. Round 3's walk ended at the
body without testing it and took the root as the page; where the root holds its overflow and
the body scrolls, it read the root's `hidden` as a held page and moved nothing (§2).

Tab into the strip is the browser's own focus move, untouched by the patch, so it still
brings the strip into view (not read).

**Witness.** Keys only, focus on the first item with the page and every scroller at rest,
read after every press: how much of the focused item shows through the viewport, the pane
and the run together (all of it, part, or none), which item is focused and which chosen,
and every scroll position.

- `selgroup`: round 2's cell, its pick and its two keys arms.
- `wrap-pane`: a single-select ToggleGroup of 30 items with atlas's `flex flex-wrap
  gap-1`, in a 320 × 120 px pane with `overflow-y: auto`, standing in view at the top of a
  tall page; ArrowRight 29 times. A pointer arm clicks `o3`, already in view (in WebKit,
  the element's own click: a real pointer on a glass control aborts Playwright's WebKit on
  11.1.1, §5).
- `wrap-page`: the same group in the page, 320 px wide, its first line just above the fold;
  ArrowRight 29 times, and a pointer arm on `o1`.
- `vstrip`: a vertical SegmentedTabs of 24 rows in the page, its first row just above the
  fold; ArrowDown 23 times.
- `hrun-pane`: round 2's strip in its own 260 px run, half below the fold of the same pane;
  ArrowRight 7 times.
- `vstrip-pop`: atlas's plate dial, a vertical toggle-semantics strip of 12 rows in an open
  Popover; ArrowDown 11 times.
- `shadow-pane`: the `wrap-pane` group mounted inside a shadow root (the page's sheets
  cloned in), whose host stands in the pane, as Home Assistant's cards render glass.
- `body-scroll`: the `wrap-page` group on a page whose root holds its overflow and whose
  body scrolls (round 3's critic's cell); ArrowRight 29 times, and a pointer arm on `o1`.
  The read adds the body's scroll and its scrollport.
- `clip-page`: the `wrap-page` group on atlas's root, `overflow-x: clip` on `html` and
  `body`; ArrowRight 29 times.
- `xhidden-page`: the `wrap-page` group with `overflow-x: hidden` on `html` and `body`;
  ArrowRight 29 times.

`wrap-pane`, `wrap-page`, `vstrip`, `vstrip-pop`, `shadow-pane`, `body-scroll`, `clip-page`
and `xhidden-page` are green when every press moves focus to the next item and chooses it,
and no focused item is wholly hidden;
`wrap-pane`, `vstrip-pop` and `shadow-pane` also need the page still, and the pointer arms
need nothing to move. `hrun-pane` is green, as `selgroup` is, when the page and the pane
stay still and every focused item is in full view along its run.

### GL-5 (e) and the sort buttons

**Cause.** The header text held: 16 px at 1280, 14 px at 320 and at 390 with touch, in
both engines. The sort button (`.data-table-sort`, `data-table/styles.css:72-86`) has no
block size, so its target is its line of text: 22.4 px at 1280 and 19.6 px at 320 and at
390 with touch. Its focus ring is drawn 2 px outside it, where a sticky head that clips its
cells would cut it.

**Cure.** `min-block-size: max(2.25rem, var(--control-floor))`, 36 px on a fine pointer and
44 px on a coarse one, whatever order the sheets load in. Under `:focus-visible` an
`outline-offset` of `-1 × --focus-ring-width` draws the ring inside the button.

`var(--control-h-sm)` does not give these heights: under a coarse pointer it is
`max(2.25rem × 1.5, 2.75rem)`, 54 px. The small Button reads 44 px there only because the
shared coarse floor, `[data-control-target] { min-block-size: var(--touch-target) }`
(`styles/utilities/responsive.css`), comes after its own rule in the same layer and wins
(read with `tools/dbg-sort.mjs`).

**Witness.** `table`: a sortable three-column DataTable at 1280, at 320 and at 390 with
touch; the ring read at 1280 after keyboard focus (Tab in Chromium, Option-Tab in WebKit).

## 2. Round 4: the third critic's items

**B1, GL-18 on a page that scrolls on the body. Cured.** The critic's cell, `body-scroll`, is
the `wrap-page` group on a page whose root holds its overflow and whose body scrolls. Round
3's walk ended at `doc.body` without testing it, so it took `doc.scrollingElement`, the
root, as the container, read the root's `overflow: hidden` as a held page, and moved
nothing. The cause is the walk's stop, not the container rule: CSS passes the body's
overflow to the viewport only when the root's is `visible` on both axes, and otherwise the
body keeps its own and can be the page's scroller.

Round 4 reads the root's computed overflow once. When it is `visible` on both axes, the
walk ends at the body as before, and the page takes the body's overflow. Otherwise the walk
tests the body as any element, and the page, when no ancestor scrolls, takes the root's
overflow. In `body-scroll` the body's overflow is `auto` and its scroll height is larger
than its client height, so it is the container. Keys only, ArrowRight 29 times from `o0`,
read after every press:

| Cell | 11.1.1 | Round 3 | Round 4 |
|---|---|---|---|
| `body-scroll` | GREEN: the body follows (Chromium 0, 22, then 446; WebKit 22 to 198 a line at a time); all 29 focused items in full view; the page stays at 0 | RED: the body stays at 0; `o12` to `o29` (18 items) focused and chosen wholly out of view, 6 more in part | GREEN: the body follows a line at a time (22, 66, 110, 154, 198); all 29 in full view; the page stays at 0 |
| `clip-page` (atlas's root) | GREEN: the page follows (Chromium 0, 22, then 446; WebKit a line at a time to 198) | GREEN: the page follows a line at a time to 198 | GREEN, as round 3 |
| `xhidden-page` | GREEN: the page follows (Chromium 0, 22, then 446; WebKit a line at a time to 198) | GREEN: the page follows a line at a time to 198 | GREEN, as round 3 |

Each verdict is the same in both engines. A pointer pick on `o1`, already in view, moves
neither the body nor the page on any of the three trees. Every other GL-18 cell (`selgroup`,
`wrap-pane`, `wrap-page`, `vstrip`, `vstrip-pop`, `shadow-pane`, `hrun-pane`) reads on round 4
as on round 3, press by press, in both engines: where the root's overflow is `visible`,
round 4's walk is round 3's.

**N1, GL-8 on a phone. The note changed.** Under `(pointer: coarse)` a hover popover takes
the click arm, so GL-8 reaches atlas's term, figure-note and easter-egg cards on a phone.
GL-8 above says so, and the note now says it and asks atlas to tap one card open and closed.
`pop-touch` reads the critic's cell in both engines, RED on 11.1.1 and GREEN on the cure.
The note no longer says the cure leaves atlas's popovers as they were.

**N2, where the ruling leaves focus out of view. Recorded** under GL-18 above. Not changed.

**N3, the scope's "a pointer choice never scrolls".** This seat writes only in its own
folder, so the line in `driver/glass-11.1.1-scope.md` is for the orchestrator: it should say
"a pointer choice on an item in view", as ROOT and the note do. The `selgroup` pick, on an
item partly hidden in its run, scrolls the run 0 → 444.

**N4, phone-scroll's patches. Read again**, above the table of files: its `cure.patch` now
carries `scrim.patch`, so the build takes two patches, and both apply over this cure. The
combined tree typechecks, and the witness read every cell on it in both engines: 34 of 35
read as on this cure alone, and `pop-touch` reads RED there (§5, the combined tree).

**N5, two lines of the note. The note changed.** `DataAside.vue` is not mounted in atlas's
live line (only its own file and `editorial/index.ts` name it), so the toggle-group paragraph
no longer names it. The filter drawer's body fades its last 2.5rem while more lies below
(`FilterPanel.vue:656-658` at the live line). The reveal honours `scroll-padding`, so the
note offers atlas `scroll-padding-block-end: 2.5rem` on `.cp-drawer__body`. glass's own
FadingScroll is in the same case: it ramps a `--fade-scroll-width` (1rem) mask at an edge
it can scroll past and sets no `scroll-padding`, so a revealed tile stops under the ramp, as
it did on 11.1.1. A `scroll-padding` of the same width on FadingScroll would clear it. That
is its own row; not built here.

## 3. Round 3: the second critic's items

**B1, GL-18 for a strip with no run of its own. Cured on the ruling.** The critic read, keys
only, in Chromium, three cells green on 11.1.1 and red on round 2, where focus moved to
items, and chose items, wholly out of view. The cause was round 2's `revealInRun`, and round
3's helper and its witness are under GL-18 above. In both engines (round 3's reads,
`record/verdicts-r2-chromium.md` and `verdicts-r2-webkit.md`):

| Cell | 11.1.1 | Round 2 | Round 3 |
|---|---|---|---|
| `wrap-pane` | GREEN: the pane follows to 142 and the page stays at 0; all 29 focused items in full view | RED: the pane stays at 0; `o17` to `o29` focused and chosen wholly out of view | GREEN: the pane follows to 142 and the page stays at 0; all 29 in full view |
| `wrap-page` | GREEN: the page follows (Chromium to 446, WebKit to 198); all 29 in full view | RED: the page stays at 0; `o12` to `o29` wholly out of view | GREEN: the page follows a line at a time to 198; all 29 in full view |
| `vstrip` | GREEN: the page follows (Chromium to 869, WebKit to 758); all 23 rows in full view | RED: the page stays at 0; Rows 2 to 23 wholly out of view | GREEN: the page follows a row at a time to 758; all 23 in full view |
| `shadow-pane` | GREEN, as `wrap-pane` | RED, as `wrap-pane` | GREEN, as `wrap-pane` |
| `selgroup` | RED: the page (87 or 470) and the outer scroller (20) move | GREEN | GREEN |
| `hrun-pane` | RED: the pane moves 20 px | GREEN: only the run moves | GREEN: only the run moves |
| `vstrip-pop` | GREEN: nothing moves; every row in full view | GREEN | GREEN |

Each verdict is the same in both engines.

A pointer pick on an item already in view (`o3` in `wrap-pane`, `o1` in `wrap-page`) moves
nothing on any of the three trees.

Round 3 moves by the least distance, a line or a row at a time (`wrap-page`: 22, 66, 110,
154, 198), and its steps in both engines equal those of WebKit's own focus reveal on 11.1.1,
cell for cell (`wrap-pane`, `wrap-page`, `vstrip`). Chromium's reveal on 11.1.1 centres an
item that is wholly out of view, so its page jumps (`wrap-page`: 0, 22, then 446 at once).

`hrun-pane` is the cell the ruling added: a strip in its own horizontal run, half below the
fold of a pane that scrolls vertically and stands in view. On round 3 only the run moves (0
to 444 over seven presses). The pane and the page stay at 0, so every focused item shows in
part through the pane, as the strip did before the first press, and in full along its run.
On 11.1.1 the browser's reveal moved the pane 20 px and the run to 530, which brought every
item into full view; by the brief's rule that is red. Round 2 reads as round 3. WebKit reads
the same, but on 11.1.1 its run stops at 444, where Chromium's centres to 530.

**The figure's Escape under a popover. Cured in round 3.** `pop-expand` opens a popover from
the enlarged figure with a pointer, then presses Escape twice. On 11.1.1 and on round 2 the
first Escape closed the popover and collapsed the figure together: a popover opened by a
pointer leaves focus on its trigger inside the figure, so the figure's shortcut found
nothing to yield to. On round 3 the first Escape closes the popover alone, with focus back
on its trigger, and the second collapses the figure. WebKit reads the same on all three
trees. There a pointer press does not focus the trigger, so focus rests on the figure itself
when the popover opens, and goes to the popover's trigger when the popover closes. The
critic read the popover closing alone on round 2's cure. That holds while focus is in the
popover; with focus on the trigger, the figure's Escape did not yield. The cure is under
GL-12 above.

**N1, an open Dialog on paper. The note changed.** The note now says an open Dialog prints
at its fixed place on every page and covers the article's lines under it, and offers to
print an open plate once, in flow. GL-6 above carries the critic's paper read. Not built;
the note offers it.

**N2, where focus rests in WebKit after the top's exit. Read.** Read in every stack cell,
with a focus-call log and new keys arms; GL-12 above says where focus rests and why. After a
pointer open it rests on the lower surface's container, and after a keyboard open on the
top's trigger. Not changed.

**N3, the covered rungs. Recorded** under GL-12 above.

The critic's other Chromium-only reads, now in both engines (§5): `stack3` reads plates at
51, 53 and 140 over scrims at 50, 52 and 54 on the cure (11.1.1: every plate at 140 and
every scrim at 50); each Escape closes one layer, the lock holds until the last, and focus
rests on each layer's opener during and after its exit (11.1.1: on `body` during each exit).
`sheet-sheet` and `sheet-dialog` read the top Sheet's plate and scrim over the lower
surface, with a covered lower Sheet's plate at 51 and its frost sampler at 50 (11.1.1: 140
and 139, both over the top scrim at 50); Escape closes only the top, the lock holds, and
focus rests on the top's trigger during and after the exit (11.1.1: on `body` during it).
WebKit reads the same, except for where focus rests (N2). GL-8's panel stands 4 px below its
trigger and centred on it on both trees, for glass's own trigger and for the `as-child`
Button (the `popover` and `popover-child` cells, both engines).

## 4. Round 2: the first critic's items

**B1, GL-18 by keyboard. Cured.** The critic read, with the keys, page 0 → 470 and outer
0 → 20 in Chromium on 11.1.1 and on round 1's cure, and in WebKit page 0 → 87 on 11.1.1 and
0 → 470 on round 1's cure. The cause is the roving machine's `focus()` without
`preventScroll`; the cure and the witness are under GL-18 above. The keys arms, automatic
and manual, read red on 11.1.1 in both engines (page 470 and outer 20 in Chromium under
both activations; in WebKit page 87 under automatic and 470 under manual, outer 20 under
both) and green on the cure in both engines: the page and the outer scroller at 0 after
every press, and Option 7 focused, chosen and fully in view in its run. Round 3 replaced
that cure's reveal (§3).

The five notes:

- **N1, print in the dark scheme. Not changed.** Under print with `html.dark` the card is a
  solid dark fill with light ink, as on 11.1.1, and a browser printing without background
  graphics leaves light ink on white. The brief names no scheme. Forcing the light scheme
  for print needs every dark token to ride `light-dark()`, which has to be read first. The
  note tells atlas and offers it.
- **N2, rungs inside the inset band. Not changed.** The brief's case, `[1]`, reads green.
  Taking each rung as a share of the safe height means changing the drag's pixel map in
  `sheet/detents/use.ts`, which phone-scroll's `detents.patch` rewrites, so it belongs with
  that cure or a later minor. Recorded here, not built.
- **N3, a second Escape during the top's exit. The note changed.** The critic read the
  second press swallowed on the enlarged figure, as with a Dialog over a Dialog or over a
  Sheet on both trees. The note's second ask now says to let the data view finish leaving
  before the second press. Not read again here.
- **N4, the sort button's token. Tried and put back.** With
  `min-block-size: var(--control-h-sm)` the `table` cell read 36/36/54 px in Chromium, RED
  on the coarse arm, because the token is 54 px under a coarse pointer (GL-5 above says
  why the Button still reads 44). So round 1's `max(2.25rem, var(--control-floor))` stays.
  What the critic named still holds at a fine pointer: a site that sets `--ui-scale` moves
  the small Button and not the sort target. Matching that would take the Button's own two
  sources, its rung at a fine pointer and the shared floor (`data-control-target`) on a
  coarse one, and the floor's `min-inline-size` of 44 px could widen a narrow column on
  touch. Not built.
- **N5, GL-11's reach. The note and this record changed.** The note says the Dialog's own
  scrolling body holds its scroll, and that a scroller placed inside it keeps its own
  `overscroll-behavior`.

From the critic's consumer reads: GL-8 reaches none of atlas's current triggers (its hover
popovers never wrote `aria-controls`; its dock and legend popovers anchor through reka's
`PopoverAnchor`), and the note now says so. Round 2's `revealInRun` walked
`parentElement`, which stops at a shadow root; round 3's helper walks out of shadow roots
(§3, `shadow-pane`).

## 5. Readings

Playwright Chromium 149.0.7827.55 (headless shell) and Playwright WebKit 26.5, one browser
per run and a new context per cell, every context and the browser closed in `finally`.
Desktop cells 1280×800 at scale 1; phone cells 390×844 at scale 3 with `isMobile` and
`hasTouch`. The witness page (`tools/harness`) is built against each tree's own `src` with
the library's CSS targets (`tools/build.sh`) and served by the witness itself
(`tools/witness.mjs`). The four trees are plain `git archive`s of `release/11.1.1` at
`82d8691c8` without its top `docs/`: 11.1.1 itself, 11.1.1 with round 3's patch, 11.1.1
with this `cure.patch`, and the combined tree (this `cure.patch`, then phone-scroll's
`cure.patch` and `detents.patch` as they stood at 16:32). Every run went through the guard,
the WebKit run under `--exclusive webkit`. No run was refused.

- Chromium, `record/run-chromium.log`: every cell but `pop-touch` on 11.1.1 and on the
  cure, and round 3's tree for the GL-18 cells. `record/run-chromium-2.log`: every cell on
  the combined tree. `record/run-chromium-3.log`: `pop-touch` on 11.1.1, the cure and the
  combined tree, read after the page gained the cell and its taps became finger taps at the
  trigger's point; those readings replace the cell in the three JSON files (each says so
  under `merged`). The cell is the page's only change between the runs.
- WebKit, `record/run-webkit.log`: every cell on 11.1.1, on the cure and on the combined
  tree, and round 3's tree for the GL-18 cells.

`tools/judge.mjs` judges each cell by its row and wrote the tables below
(`record/verdicts-*.md`); the readings are
`record/{red,r3,green,comb}-{chromium,webkit}.json`. Round 3's reads of round 2's tree are
`record/r2-*.json` and `record/verdicts-r2-*.md`, judged against round 3's cure, which
reads as round 4's in every cell but `body-scroll`.

Of 35 cells, in Chromium 25 are RED on 11.1.1 and GREEN on the cure, and 10 are GREEN on
both: `dlg-pos` and `button`, as the rows above say, and `wrap-pane`, `wrap-page`,
`vstrip`, `vstrip-pop`, `shadow-pane`, `body-scroll`, `clip-page` and `xhidden-page`, the
cells where 11.1.1 kept the focused item in view (or, for `vstrip-pop`, nothing had to move
on any tree). WebKit reads the same 25 and 10.

### Chromium 149.0.7827.55

| Cell | 11.1.1 | Reading | Cure | Reading |
|---|---|---|---|---|
| print | RED | printed: dock, popover, tooltip, toast; card alpha 0.14; frost 8, shadow 8 | GREEN | printed: none of the chrome; card alpha 1; frost 0, shadow 0 |
| print-dialog | RED | plate shown true, alpha 0.18; scrim alpha 0.5; frost 2, shadow 1 | GREEN | plate shown true, alpha 1; scrim alpha 0; frost 0, shadow 0 |
| print-sheet | RED | plate shown true, alpha 0.18; scrim alpha 0.5; frost 2, shadow 1 | GREEN | plate shown true, alpha 1; scrim alpha 0; frost 0, shadow 0 |
| toggle | RED | "Switch to dark mode" pressed false, then "Switch to light mode" pressed true | GREEN | "Dark mode" pressed false, then "Dark mode" pressed true |
| popover | RED | closed ""; open "reka-popover-content-v-2" (mounted); closed again "reka-popover-content-v-2" (gone); panel 4 px below, centre 0 px off | GREEN | closed none; open "reka-popover-content-v-2" (mounted); closed again none; panel 4 px below, centre 0 px off |
| popover-child | RED | closed ""; open "reka-popover-content-v-2" (mounted); closed again "reka-popover-content-v-2" (gone); panel 4 px below, centre 0 px off | GREEN | closed none; open "reka-popover-content-v-2" (mounted); closed again none; panel 4 px below, centre 0 px off |
| pop-touch | RED | coarse true; closed ""; tap open true "reka-popover-content-v-2" (mounted); tap closed true "reka-popover-content-v-2" (gone); tap outside closed true "reka-popover-content-v-2" (gone); own click ran 3 times for 3 taps; focus trigger; the taps landed on button[t=trigger] | GREEN | coarse true; closed none; tap open true "reka-popover-content-v-2" (mounted); tap closed true none; tap outside closed true none; own click ran 3 times for 3 taps; focus trigger; the taps landed on button[t=trigger] |
| dlg-scroll | RED | page moved 1200 px (modal={false}) and 0 px (modal); overscroll auto; page bar 15 px, content shift 0 px | GREEN | page moved 0 px (modal={false}) and 0 px (modal); overscroll contain; page bar 15 px, content shift 0 px |
| dlg-pos | GREEN | scrollY 1000 before; 1000, 1000, 1000, 1000 (open, Escape, close button, scrim) | GREEN | scrollY 1000 before; 1000, 1000, 1000, 1000 (open, Escape, close button, scrim) |
| stack-dialog | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| stack-sheet | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| stack-drawer | RED | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock visible→visible; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock visible→visible; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| stack-expand | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower closed, lock hidden→visible; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| stack-sibling | RED | top plate over lower false, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| button | GREEN | sm 36 px fine, 44 px coarse | GREEN | sm 36 px fine, 44 px coarse |
| select | RED | keys: 0 focus moves without preventScroll; pointer: 1 focus move without preventScroll; touch: 1 focus move without preventScroll | GREEN | keys: 0 focus moves without preventScroll; pointer: 0 focus moves without preventScroll; touch: 0 focus moves without preventScroll |
| selgroup | RED | pick: page 0→87, outer 0→20, run 0→444; keys: page max 470, outer max 20, run 0→530, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 470, outer max 20, run 0→530, focus Option 7 in view in its run, chosen Option 7 | GREEN | pick: page 0→0, outer 0→0, run 0→444; keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7 |
| table | RED | header 16/14/14 px; sort 22.4/19.6/19.6 px (fine/narrow/coarse); ring offset 2, width 2 | GREEN | header 16/14/14 px; sort 36/36/44 px (fine/narrow/coarse); ring offset -2, width 2 |
| wrap-pane | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 |
| wrap-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 446; chosen follows focus true; pick o1 in view: page 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true; pick o1 in view: page 0→0 |
| vstrip | GREEN | 23 of 23 focused items fully in view, none hidden; page max 869; chosen follows focus true | GREEN | 23 of 23 focused items fully in view, none hidden; page max 758; chosen follows focus true |
| vstrip-pop | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true |
| shadow-pane | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true |
| body-scroll | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, body max 446; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, body max 198; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 |
| clip-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 446; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true |
| xhidden-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 446; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true |
| hrun-pane | RED | page max 0, pane max 20, run 0→530; focus in its run at every press true; through the pane: 7 full, 0 partial, 0 hidden; chosen Option 7 | GREEN | page max 0, pane max 0, run 0→444; focus in its run at every press true; through the pane: 0 full, 7 partial, 0 hidden; chosen Option 7 |
| stack3 | RED | plates 140/140/140, scrims 50/50/50; each Escape closes one true; lock held to the last true; focus below during and after each exit false (after: opener, opener, opener) | GREEN | plates 51/53/140, scrims 50/52/54; each Escape closes one true; lock held to the last true; focus below during and after each exit true (after: opener, opener, opener) |
| sheet-sheet | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| sheet-dialog | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| pop-expand | RED | first Escape: popover closed, figure collapsed, focus button; second: figure collapsed | GREEN | first Escape: popover closed, figure expanded, focus on its trigger; second: figure collapsed |
| stack-dialog-keys | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| stack-sheet-keys | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| stack-expand-keys | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower closed, lock hidden→visible; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| sheet-full | RED | inset 47 px; sheet top 0 px, bottom 844 of 844; rule reads the inset: false | GREEN | inset 47 px; sheet top 47 px, bottom 844 of 844; rule reads the inset: true |

### Playwright WebKit 26.5

| Cell | 11.1.1 | Reading | Cure | Reading |
|---|---|---|---|---|
| print | RED | printed: dock, popover, tooltip, toast; card alpha 0.14; frost 8, shadow 8 | GREEN | printed: none of the chrome; card alpha 1; frost 0, shadow 0 |
| print-dialog | RED | plate shown true, alpha 0.18; scrim alpha 0.5; frost 2, shadow 1 | GREEN | plate shown true, alpha 1; scrim alpha 0; frost 0, shadow 0 |
| print-sheet | RED | plate shown true, alpha 0.18; scrim alpha 0.5; frost 2, shadow 1 | GREEN | plate shown true, alpha 1; scrim alpha 0; frost 0, shadow 0 |
| toggle | RED | "Switch to dark mode" pressed false, then "Switch to light mode" pressed true | GREEN | "Dark mode" pressed false, then "Dark mode" pressed true |
| popover | RED | closed ""; open "reka-popover-content-v-2" (mounted); closed again "reka-popover-content-v-2" (gone); panel 4 px below, centre 0 px off | GREEN | closed none; open "reka-popover-content-v-2" (mounted); closed again none; panel 4 px below, centre 0 px off |
| popover-child | RED | closed ""; open "reka-popover-content-v-2" (mounted); closed again "reka-popover-content-v-2" (gone); panel 4 px below, centre 0 px off | GREEN | closed none; open "reka-popover-content-v-2" (mounted); closed again none; panel 4 px below, centre 0 px off |
| pop-touch | RED | coarse true; closed ""; tap open true "reka-popover-content-v-2" (mounted); tap closed true "reka-popover-content-v-2" (gone); tap outside closed false "reka-popover-content-v-2" (mounted); own click ran 3 times for 3 taps; focus body; the taps landed on button[t=trigger] | GREEN | coarse true; closed none; tap open true "reka-popover-content-v-2" (mounted); tap closed true none; tap outside closed false "reka-popover-content-v-2" (mounted); own click ran 3 times for 3 taps; focus body; the taps landed on button[t=trigger] |
| dlg-scroll | RED | page moved 1200 px (modal={false}) and 0 px (modal); overscroll auto; page bar 15 px, content shift 0 px | GREEN | page moved 0 px (modal={false}) and 0 px (modal); overscroll contain; page bar 15 px, content shift 0 px |
| dlg-pos | GREEN | scrollY 1000 before; 1000, 1000, 1000, 1000 (open, Escape, close button, scrim) | GREEN | scrollY 1000 before; 1000, 1000, 1000, 1000 (open, Escape, close button, scrim) |
| stack-dialog | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=dialog-content]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=dialog-content]), in the lower during the exit |
| stack-sheet | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=sheet-content]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=sheet-content]), in the lower during the exit |
| stack-drawer | RED | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock visible→visible; focus in the lower (div[t=lower][slot=sheet-content]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock visible→visible; focus in the lower (div[t=lower][slot=sheet-content]), in the lower during the exit |
| stack-expand | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower closed, lock hidden→visible; focus in the lower (div[t=lower]), in the lower during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower]), in the lower during the exit |
| stack-sibling | RED | top plate over lower false, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=dialog-content]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=dialog-content]), in the lower during the exit |
| button | GREEN | sm 36 px fine, 44 px coarse | GREEN | sm 36 px fine, 44 px coarse |
| select | RED | keys: 0 focus moves without preventScroll; pointer: 1 focus move without preventScroll | GREEN | keys: 0 focus moves without preventScroll; pointer: 0 focus moves without preventScroll |
| selgroup | RED | pick: page 0→87, outer 0→20, run 0→444; keys: page max 87, outer max 20, run 0→444, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 470, outer max 20, run 0→530, focus Option 7 in view in its run, chosen Option 7 | GREEN | pick: page 0→0, outer 0→0, run 0→444; keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7 |
| table | RED | header 16/14/14 px; sort 22.4/19.6/19.6 px (fine/narrow/coarse); ring offset 2, width 2 | GREEN | header 16/14/14 px; sort 36/36/44 px (fine/narrow/coarse); ring offset -2, width 2 |
| wrap-pane | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 |
| wrap-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true; pick o1 in view: page 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true; pick o1 in view: page 0→0 |
| vstrip | GREEN | 23 of 23 focused items fully in view, none hidden; page max 758; chosen follows focus true | GREEN | 23 of 23 focused items fully in view, none hidden; page max 758; chosen follows focus true |
| vstrip-pop | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true |
| shadow-pane | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true |
| body-scroll | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, body max 198; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, body max 198; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 |
| clip-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true |
| xhidden-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true |
| hrun-pane | RED | page max 0, pane max 20, run 0→444; focus in its run at every press true; through the pane: 7 full, 0 partial, 0 hidden; chosen Option 7 | GREEN | page max 0, pane max 0, run 0→444; focus in its run at every press true; through the pane: 0 full, 7 partial, 0 hidden; chosen Option 7 |
| stack3 | RED | plates 140/140/140, scrims 50/50/50; each Escape closes one true; lock held to the last true; focus below during and after each exit false (after: div[t=l2][slot=dialog-content].fixed.left-1/2.top-1/2, div[t=l1][slot=dialog-content].fixed.left-1/2.top-1/2, opener) | GREEN | plates 51/53/140, scrims 50/52/54; each Escape closes one true; lock held to the last true; focus below during and after each exit true (after: div[t=l2][slot=dialog-content].fixed.left-1/2.top-1/2, div[t=l1][slot=dialog-content].fixed.left-1/2.top-1/2, opener) |
| sheet-sheet | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=sheet-content]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=sheet-content]), in the lower during the exit |
| sheet-dialog | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=dialog-content]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (div[t=lower][slot=dialog-content]), in the lower during the exit |
| pop-expand | RED | first Escape: popover closed, figure collapsed, focus button; second: figure collapsed | GREEN | first Escape: popover closed, figure expanded, focus on its trigger; second: figure collapsed |
| stack-dialog-keys | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| stack-sheet-keys | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), body during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| stack-expand-keys | RED | top plate over lower true, top scrim over lower false; after Escape top closed, lower closed, lock hidden→visible; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit | GREEN | top plate over lower true, top scrim over lower true; after Escape top closed, lower open, lock hidden→hidden; focus in the lower (button[t=top-trigger][slot=button]), in the lower during the exit |
| sheet-full | RED | inset 0 px; sheet top 0 px, bottom 844 of 844; rule reads the inset: false | GREEN | inset 0 px; sheet top 0 px, bottom 844 of 844; rule reads the inset: true |

### GL-18 on three trees, Chromium

| Cell | 11.1.1 | Reading | Round 3 | Reading | Round 4 | Reading |
|---|---|---|---|---|---|---|
| selgroup | RED | pick: page 0→87, outer 0→20, run 0→444; keys: page max 470, outer max 20, run 0→530, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 470, outer max 20, run 0→530, focus Option 7 in view in its run, chosen Option 7 | GREEN | pick: page 0→0, outer 0→0, run 0→444; keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7 | GREEN | pick: page 0→0, outer 0→0, run 0→444; keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7 |
| wrap-pane | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 |
| wrap-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 446; chosen follows focus true; pick o1 in view: page 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true; pick o1 in view: page 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true; pick o1 in view: page 0→0 |
| vstrip | GREEN | 23 of 23 focused items fully in view, none hidden; page max 869; chosen follows focus true | GREEN | 23 of 23 focused items fully in view, none hidden; page max 758; chosen follows focus true | GREEN | 23 of 23 focused items fully in view, none hidden; page max 758; chosen follows focus true |
| vstrip-pop | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true |
| shadow-pane | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true |
| body-scroll | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, body max 446; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 | RED | 5 of 29 focused items fully in view, 18 hidden (o12 to o29); page max 0, body max 0; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, body max 198; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 |
| clip-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 446; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true |
| xhidden-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 446; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true |
| hrun-pane | RED | page max 0, pane max 20, run 0→530; focus in its run at every press true; through the pane: 7 full, 0 partial, 0 hidden; chosen Option 7 | GREEN | page max 0, pane max 0, run 0→444; focus in its run at every press true; through the pane: 0 full, 7 partial, 0 hidden; chosen Option 7 | GREEN | page max 0, pane max 0, run 0→444; focus in its run at every press true; through the pane: 0 full, 7 partial, 0 hidden; chosen Option 7 |

### GL-18 on three trees, WebKit

| Cell | 11.1.1 | Reading | Round 3 | Reading | Round 4 | Reading |
|---|---|---|---|---|---|---|
| selgroup | RED | pick: page 0→87, outer 0→20, run 0→444; keys: page max 87, outer max 20, run 0→444, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 470, outer max 20, run 0→530, focus Option 7 in view in its run, chosen Option 7 | GREEN | pick: page 0→0, outer 0→0, run 0→444; keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7 | GREEN | pick: page 0→0, outer 0→0, run 0→444; keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7; manual keys: page max 0, outer max 0, run 0→444, focus Option 7 in view in its run, chosen Option 7 |
| wrap-pane | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true; pick o3 in view: page 0→0, pane 0→0 |
| wrap-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true; pick o1 in view: page 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true; pick o1 in view: page 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true; pick o1 in view: page 0→0 |
| vstrip | GREEN | 23 of 23 focused items fully in view, none hidden; page max 758; chosen follows focus true | GREEN | 23 of 23 focused items fully in view, none hidden; page max 758; chosen follows focus true | GREEN | 23 of 23 focused items fully in view, none hidden; page max 758; chosen follows focus true |
| vstrip-pop | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true | GREEN | 11 of 11 focused items fully in view, none hidden; page max 0; chosen follows focus true |
| shadow-pane | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, pane max 142; chosen follows focus true |
| body-scroll | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, body max 198; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 | RED | 5 of 29 focused items fully in view, 18 hidden (o12 to o29); page max 0, body max 0; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 | GREEN | 29 of 29 focused items fully in view, none hidden; page max 0, body max 198; chosen follows focus true; pick o1 in view: page 0→0, body 0→0 |
| clip-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true |
| xhidden-page | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true | GREEN | 29 of 29 focused items fully in view, none hidden; page max 198; chosen follows focus true |
| hrun-pane | RED | page max 0, pane max 20, run 0→444; focus in its run at every press true; through the pane: 7 full, 0 partial, 0 hidden; chosen Option 7 | GREEN | page max 0, pane max 0, run 0→444; focus in its run at every press true; through the pane: 0 full, 7 partial, 0 hidden; chosen Option 7 | GREEN | page max 0, pane max 0, run 0→444; focus in its run at every press true; through the pane: 0 full, 7 partial, 0 hidden; chosen Option 7 |

- **The WebKit pick arms** are the element's own click, as since round 3: a real pointer
  resting on a glass control aborts Playwright's WebKit on 11.1.1 (the colour-mix crash, its
  own lane). The witness relaunches a browser that a cell brought down.
- **`select`.** Its keys arm picks Section B in some reads and Section C in others, on both
  trees. The arm is the control for the focus count, which reads 0 in every read.

### The combined tree

This cure, then phone-scroll's `cure.patch` and `detents.patch` as they stood at 16:32
(`record/verdicts-comb-*.md`, 11.1.1 against the combined tree). In both engines 34 of the
35 cells read as on this cure alone, verdict and reading. The other is `pop-touch`, RED on
the combined tree in both engines:

- The tap that closes an open card lands on phone-scroll's outside layer
  (`[data-slot=overlay-outside]`), which a click popover opened on touch lays under its
  plate, over the trigger as well. The card closes and drops its `aria-controls`, as on this
  cure, but the trigger's own click does not run for that tap: 2 runs for 3 taps.
- In WebKit the layer also closes the card on a tap outside, which reka alone did not.

GL-8's attribute holds on the combined tree. The lost click is phone-scroll's design ("the
tap that closes the surface lands on the layer and presses nothing under it",
`_shared/overlay/outside.ts` in its patch) reaching a trigger that stands outside the
panel. In atlas no behaviour rides that click: the term card's trigger has no click of its
own in its card branch, and the easter-egg marker's click pins only with Shift held. A
figure note's trigger is atlas's own slotted element; not read. For the orchestrator and
phone-scroll's lane; nothing in this patch changes it.

### The library, the types and the unit tests

- **Types.** `vue-tsc --noEmit -p tsconfig.src.json` passes on the cured tree, and on the
  combined tree.
- **Unit and gate tests**, the full suite (`vitest run --maxWorkers=2`), on 11.1.1 and on
  the cure: 2494 tests on each, 2439 passed, 41 failed and 14 skipped on each. The same 41
  tests fail on both, and the same three files fail to load on both, name for name as in
  round 3. No test fails on the cure that passes on 11.1.1, and no test is new or missing.
  Each failure reads something a `git archive` without `docs/` lacks: a `docs/` file (the
  gate register's 22, the consumer-prose, consumer-paths, drive-tokens, dissolve, easing and
  sparse-checkout tests), a built `dist/` or `dist-demo/` (public-surface's seven,
  boot-graph's three, the lightningcss and backdrop-prefix gates), the git index (the
  comment-ratio census reads 0 lines), or the package's own built export
  (`FourierField.smoke.test.ts`, which imports `@mkbabb/glass-ui/fourier-math`)
  (`record/unit-tests.txt`).
- **Library build.** `vite build` passes on the cure. `dist/styles/index.css` declares
  `@layer theme,base,components,utilities,reduced-motion,print` and `dist/styles/print.css`
  carries the print rules (553 B); the reveal, with the body test, ships in the selection
  group's chunk. With that `dist/` built, the files that read it (`public-surface.spec.ts`,
  the lightningcss and backdrop-prefix gates, `sfc-sheets.test.ts` and
  `FourierField.smoke.test.ts`) pass, 139 of 139. Round 3 read 11.1.1 the same way.

## 6. What was not run

- **Paper in WebKit.** Playwright's WebKit has no PDF output; the paper read is the
  critic's, in Chromium (GL-6).
- **Menus and Select lists under print.** The rule hides them; no cell opens one.
- **Safe areas on a device.** WebKit has no inset override, so GL-13 in WebKit reads the
  rule and the height kept, not the inset. No iPhone was used.
- **More of GL-12.** A popover opened from a covered Dialog, a Sheet over a Sheet on the
  side placement, and the critic's N3 (Escape pressed during the top's exit) were not read
  here.
- **GL-17 where the page would move.** The witness reads the focus call and its
  `preventScroll`; its page did not move on 11.1.1 either. The touch arm runs in Chromium
  only.
- **GL-8's hover arm.** Unchanged and not read with a mouse; `pop-touch` reads it on a
  phone, where it takes the click arm.
- **More of GL-18.** Round 3's critic read a right-to-left run, Home and End, smooth
  scrolling on the root and on a pane, a pane with a fade at its foot, a popover whose
  content scrolls and an app shell, on round 3's cure (`critique-sci.md`, its third
  section); this seat did not read them again, and round 4's walk is round 3's wherever the
  root's overflow is `visible`. The dock's run and a strip inside a fixed surface that runs
  past the viewport were not read. Home Assistant itself was not read; the `shadow-pane`
  cell stands in for its cards.
- **Firefox.**
- **The cured tree and the patch.** The witness read the tree `cure.patch` makes, file for
  file; nothing changed after the readings.

## 7. Files

- `cure.patch`: the patch against `release/11.1.1`.
- `NOTE-atlas.md`: the note for atlas.
- `critique-sci.md`: the critics' reads of rounds 1 to 3.
- `tools/`: the witness page (`harness/`), `build.sh`, `witness.mjs`, `judge.mjs`
  (with a third reading, it judges the cells that reading holds on all three trees; a
  fourth argument names the middle and cure columns),
  `table-into-root.py` (puts a verdict table into this file), and `dbg.mjs`,
  `dbg-print.mjs`, `dbg-stack.mjs` (the debug reads round 1 used to find the print and
  focus causes) and `dbg-sort.mjs` (round 2's read of the sort button's height under
  touch).
- `record/`: the readings, the verdict tables, the run logs and the unit test comparison
  (`unit-tests.txt`). `verdicts-{chromium,webkit}.md` judge 11.1.1 against the cure,
  `verdicts-r3-*.md` add round 3's tree for the GL-18 cells, `verdicts-comb-*.md` judge
  11.1.1 against the combined tree, and `verdicts-r2-*.md` are round 3's reads of round 2's
  tree.
- `trees/`: this seat's trees (`r4-base`, `r4-r3`, `r4-cure`, `r4-comb` and two check
  trees) are deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Other seats'
  trees stay.
