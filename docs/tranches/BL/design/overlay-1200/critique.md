# Critique of the overlay contract

## Round 1

Critic: `claude-opus-5-6`, asserted from its own system identity. Closed 2026-12-24 06:04 EST.

**Verdict: holds after fixes. Four points block.**

### What was checked

- The six row patches, laid in order on v11.4.0 with defaults-minor, give the same tree as
  `cure.patch` (`13d4e06a`), and `cure-on-lanes.patch` gives the lane's `over` tree. The three
  hashes in LANDING match.
- Types are clean. The `_shared`, Dialog, Sheet and public-surface unit files: 478 pass; the 7 that
  fail are all in `public-surface.spec.ts`, and I read them as wanting a built `dist/`.
- `contract.mjs` on the cure, Chromium: 198 of 198 again.
- The critic's own cells are in `critic1/`. `critic.test.ts` goes in a tree's `tests/`;
  `critic.mjs` runs from there on the lane's built pages.
- Browser runs were refused for disk from 05:32 until the flag cleared, then ran. The WebKit part is
  the four cells of `critic.mjs` on the cure only.

| Cell | Base | Cure |
|---|---|---|
| A: a site's `document` listener, added before the Dialog, sees the key marked | fails | **fails** |
| B: a panel inside a Dialog that answers Escape on `document` closes first | passes | **fails** |
| C: a Popover whose site prevents `interactOutside` stays when a frame takes the focus | passes | **fails** |
| D: whole page full screen, an overlay stays in `body` (Chromium; WebKit on the cure) | passes | **fails** |
| E: a `:modal="false"` Sheet opened from a native popover is seen (same) | fails | **fails** |
| F: a standing live Sheet that prevents `escapeKeyDown` leaves the page its shortcut | passes | **fails** |
| the letter's `popover="manual"` recipe on gaggle's layer (same) | fails | **fails** |

### Blocking

**R1-B1 · Escape depends on who listened on `document` first, and the text says it does not.**
`layer.ts` adds its `keydown` listener to `document` when the first overlay opens.
- A listener added later now loses the key (cell B). On 11.4.0 a Dialog closed from reka's `window`
  listener, after all of them. fourier relies on that:
  `web/src/components/visualization/EquationPanel.vue:57` marks the key so the full-screen viewer
  round it stays. Turn the panel on inside the open viewer and press Escape: by the source, the viewer closes and
  the panel stays. fourier's letter does not say so.
- A listener added earlier runs first and finds the key unmarked (cell A). MIGRATION tells a
  "`window` or `document` listener" to return on `defaultPrevented`, which does nothing there, and
  CHANGELOG says a shortcut of the site's own no longer runs.
- Cure: let the layer's listener be the last on `document` for each Escape (seat it again from a
  `window` capture listener), so an inner panel keeps the key. Then say what holds: a `window`
  listener reads `defaultPrevented`; a `document` listener has to ask whether an overlay is open.
  Add a cell for each order.
- Cell F goes with it. A `:modal="false"` Sheet that prevents `escapeKeyDown` to stay out of Escape
  now silences the page's Escape shortcuts for as long as it stands. atlas has one
  (`src/filter/ui/FilterPanel.vue:494`); its own Escape runs in capture, so it is not hurt today.
  Either a live surface that declines the key passes it on, or the change is written down.

**R1-B2 · A press outside the frame closes an overlay its site keeps open.** `onBlur` calls
`layer.close()` and asks no `pointerDownOutside` or `interactOutside` listener, where the Escape
path asks. Cell C: a Popover with both prevented closes. daraksha's lock holds itself that way while
a word is tried (`src/veil/Lock.vue:184`), so a focus that moves into a frame on its page would
close it. In a framed page the
test is only `!document.hasFocus()`, so by the source a switch to another window or application
closes it too, which CHANGELOG does not say. Cure: ask the overlay's own outside listeners first and
keep it when one prevents; state the window switch.

**R1-B3 · `hostOf` is wrong for two hosts.**
- `document.documentElement.requestFullscreen()` makes `<html>` the host, so each menu, list,
  popover and hint is appended beside `<body>` and loses what a site sets on `body` (cell D, both
  engines). No site calls it today; it is the common way to show a page full screen. The root and
  `body` are not boxes round a trigger: skip them.
- A `:modal="false"` Dialog or Sheet opened from a native popover goes to `body` and is under it,
  open and unseen (cell E, both engines). The base does the same, but it is the row's own rule
  ("the trigger's nearest top-layer or expanded host"). MIGRATION says any overlay opened in a
  native popover or a full-screen element is drawn in that box, and CHANGELOG leaves these two
  out. By the source a full-screen element behaves the same. Host them, or raise them.

**R1-B4 · The `popover="manual"` recipe does not work as written.** CHANGELOG, MIGRATION and the
letters to gaggle and value.js give the attribute, two of them with `showPopover()`, and no more. The browser's own
`[popover]` style sets `width` and `height` to `fit-content` and paints an opaque `Canvas`
ground. On gaggle's rule (`Canvas.vue:227`: fixed, `inset: 0`, `overflow: hidden`, children
absolute) the layer measures 0 by 0 and clips every ghost, in both engines. `OverlayLayer.vue` resets these same
properties for itself. Give the reset with the recipe (`width: auto; height: auto; margin: 0;
padding: 0; border: 0; background: none; color: inherit`), in MIGRATION and in both letters, and
prove it on gaggle's rule.

### Notes, not blocking

1. "Scrolls its body" is not what happens: the plate scrolls, so the title, the close button and the
   footer go with it. In a 60-line Dialog scrolled to its end the close button is 1,690 px above the
   plate. The old `scroll` did the same, but it is every Dialog now. Hold the button in view, or
   say "the Dialog scrolls" in CHANGELOG, MIGRATION and the letters.
2. An enlarged ExpandableContainer no longer registers "Exit fullscreen" with the shortcut registry,
   so a site's list of shortcuts loses the line. Say so.
3. LANDING's z row covers the anchored plates and the figure. Dialog and Sheet keep the `z-modal`
   class and never read `layer.z`. Say so in the table.
4. `useShadowModal` reads the ConfigProvider's target, not `layer.to`. A Dialog hosted by a native
   modal inside a shadow root, with no `teleportTo`, is not seen as being in a shadow root. Read
   from source, not run. Add a cell.
5. The cure's whole WebKit run is on an earlier build. Run it again on the final source at the gate.
6. The 2.97 px drift in "select by pick" is on the six lanes without this patch. Name the lane it
   belongs to before the landing meets it.
7. The spec asked for one side-offset token; the hint keeps 8 px on a second. It is recorded and
   keeps today's paint, so it can stand.

## Round 2

Critic: `claude-opus-5-6`, asserted from its own system identity. Written 2026-12-24 09:05 EST.

**Verdict: holds after fixes. Three points block, and one letter is wrong.**

### What was checked

- The six rows, laid in order on v11.4.0 with defaults-minor, give the same tree as `cure.patch`
  (`59ae93c6`). The four hashes in LANDING match. `cure-on-1150.patch` applies on
  `release/11.5.0` at `ade020bea`, still that branch's newest commit.
- Library types are clean on the base and on 11.5.0. The contract's 52 unit cases pass on both. The
  Dialog, Sheet, Popover, menu, toast, ExpandableContainer and `_shared` unit files pass, 50 of
  them, one at a time. The three `*.browser.test.ts` files were not run.
- Round 1's points: Escape's order, the held Popover, the root full screen and the recipe are
  cured in the source, and in the lane's own logs. Round 1's unit cells A and E fail as LANDING says.
- The critic's cells are in `critic2/`, with both engines' logs. `critic2.test.ts` goes in a tree's
  `tests/`. `lib.mjs <tree>` builds the page from `trees/<tree>`; `critic2.mjs <engine> <tree>` runs
  it. My two trees were `c2` (the cure) and `c2base`; both are deleted and logged.
- The guard refused heavy and browser runs for disk from 08:17 to 08:57. They ran after it cleared.
- **Not run:** the lane's own 233 and 32 cells, the exits, the whole suite, and any browser cell
  on the names, scroll or paths stacks. My cells are light, 1440, no Reduce Motion.

| Cell | Base, Chromium | Cure, Chromium | Base, WebKit | Cure, WebKit |
|---|---|---|---|---|
| a Dialog with an `autofocus` field gives focus back to its trigger | passes | **`body`** | passes | **`body`** |
| a live Sheet opened from a Dialog closes on a press on the Dialog | passes | **stays** | stays | stays |
| a live Sheet opened from an enlarged figure closes on a press on it | passes | **stays** | stays | stays |
| the same Sheet opened from the page (control) | passes | passes | passes | passes |
| a Select's list opened in a small native popover with `backdrop-filter`: share seen | 75 % | **25 %** | 75 % | **0 %, 80 px off its place** |
| a menu, the same | 83 % | **17 %** | 83 % | **0 %** |
| a Popover, the same | 58 % | **42 %** | 58 % | **0 %** |
| the three in the same box with no filter | 58 to 83 % | 100 % | 58 to 83 % | 100 % |

The hint's rows in the logs read 0 % on both sides because a hint takes no press. That is my
instrument, not a finding.

### Blocking

**R2-B1 · A Dialog that holds an `autofocus` element drops focus on `body` when it closes.** Both
engines; the base gives it back to the trigger. `showPopover()` runs the browser's popover focusing
steps, which focus the first `autofocus` element inside. `OverlayLayer.vue`'s `seat` calls it in the
patch, before reka's content mounts. reka then records `document.activeElement` as the trigger
(`DialogContentImpl.js:57`), so the field becomes the trigger, and it is gone at the close.
- The comment in `OverlayLayer.vue` ("moves no focus"), the design read ("changes where a box is
  painted and nothing else") and the gate's "focus unchanged on a light-DOM page" are false here.
- Home Assistant's confirm sheet sets it: `frontend/src/tiles/confirm_sheet.ts:114`. It has its own
  close handler (`tiles/sheet.ts:359`), which I did not trace.
- Cure: keep the focus where it was through `showPopover()`, so reka reads the opener. Read the
  toasts' `hidePopover()` and `showPopover()` for the same thing. Add the cell, in both engines, in
  a shadow root as well.

**R2-B2 · A live Sheet or Dialog opened from a raised box no longer closes on a press in that box.**
`raisedBeside` (`layer.ts`) keeps the overlay when the press is in any host that doesn't hold it. It
is meant for a box raised over the overlay, and it also takes the one under it: the Dialog, the
enlarged figure or the native popover the Sheet was opened from. The contract says a press beside
a Sheet closes it, and `contract.ts` exempts only the dock.
- Both cases fail in happy-dom (cells I and J) and in Chromium, and pass on the base in both. In
  WebKit the base doesn't close either; I did not find out why, so read that before claiming it.
- sci-report's enlarged map is a Dialog (`dashboards/svf/tool/ToolBody.vue:438`) and its place sheet
  is `:modal="false"` (`tool/sheet/SheetHost.vue:150`). Whether one opens over the other was not
  traced. atlas closes its own detail sheet (`src/interaction/click-away.ts`) and is not hurt.
- The change is in neither CHANGELOG nor MIGRATION.
- Cure: a box round the overlay's opener is under it, so a press there is beside it. Keep the overlay
  only for a box raised after it. Add a cell for each of the three boxes.

**R2-B3 · In a native popover or dialog that is frosted, transformed or contained, what opens inside
is clipped, and in WebKit misplaced.** Such a box is the frame for `position: fixed` children, and
the browser gives every `[popover]` and `dialog` `overflow: auto`, so it clips the plate.
reka still measures the page's room (738 to 757 px for a list in a 140 px box), so the list doesn't
shrink to fit. For a native popover this is worse than the base. For a native dialog the base was
dead under it, so it is no regression, but CHANGELOG says the overlay "is drawn inside it, where it
was dead or out of sight". I ran `backdrop-filter: blur(8px)`, an ordinary glass popup; a
`transform` that centres the box should do the same and was not run.
- I found no site that opens a glass overlay in such a box today.
- Cure: raise an anchored overlay opened from a native box in a layer of its own, as the live Sheet
  is, or show another form that holds. If neither does, say in MIGRATION which boxes clip and what
  the site sets. Add the frosted box and the transformed one to the `host` cells.

### The letter to fix

**R2-L1 · parkway's letter misses a line.** It names `src/components/stage/DepthPlate.vue:132` and
says the other elements carrying `glass-reveal` need nothing. `src/components/stage/FocusLayer.vue:1006`,
on `npig/v3` at `cc8e18a`, writes `data-reveal="overlay"` on a `glass-reveal` Surface too. The census
row reads 1 and should read 2. The paint doesn't change, since `overlay` restates the recipe's
default, but the brief asks for the exact lines. PLAN 3.11 has the same gap.

### Notes, not blocking

1. A `document` listener that calls `stopPropagation()` on Escape, and doesn't mark it, kept a Dialog
   open on 11.4.0. Now the Dialog closes (cell H), because the layer listens on the same node. In
   atlas and the invitation, the two sites I read with such listeners, none stops the key. Read
   `event.cancelBubble`, or say so in MIGRATION beside "calls `preventDefault()`".
2. The WebKit cell that fails (a press on plain text beside a live Sheet, 390) fails on the base by the
   lane's record. LANDING calls the cause a reading. That is fair; leave it for its own row.
3. LANDING's table marks the exits and the motion cells as run before the last lines. Run
   both once on the final source, in both engines, at the landing.
4. A Dialog kept in the page with `:unmount-on-hide="false"` is raised and pressable at its second
   open, in both engines. A tall Dialog has no sideways scroll.

## Round 3

Critic: `claude-opus-5-6`, asserted from its own system identity. Written 2026-12-24 13:34 EST.

**Verdict: holds after fixes. Two points block, both small.**

### What was checked

- The six rows, laid in order on v11.4.0 with defaults-minor, give the same tree as `cure.patch`
  (`ab75bf49`), and the lane's own source is that tree. The four hashes in LANDING match.
  `cure-on-1150.patch` applies on `release/11.5.0`, still at `ef67abfac`.
- `cure-on-paths.patch` still applies on paths-1200's newer patch (13:04:18). Checked with
  `git apply --check` only; nothing was built or run on it.
- Library types are clean on the cure. The `_shared`, Dialog, Sheet, menu, Select and Tooltip unit
  files pass, 482 cases.
- The lane's `focus`, `outside`, `escape`, `site layer`, `z`, `name` and Select `box` cells, on a fresh
  build of the cure, Chromium: 133 of 133. Round 2's three blocking points are cured in the source
  and in these cells.
- My cells are in `critic3/`, in Chromium and Playwright WebKit, on the base and the cure
  (`node lib.mjs <tree>`, then `node critic3.mjs <engine> <tree>`; the trees were `c3` and `c3base`).
  They are light at 1440, but for one in the dark under Reduce Motion.
- **Not run by me:** the lane's other 198 cells, its WebKit run, `motion.mjs`, the exits, the whole
  suite, and any browser cell on a stack.

| Cell, the same in both engines | Base | Cure |
|---|---|---|
| Select, menu, Popover, hint from a trigger **slotted** into a web component whose shadow root holds the native `<dialog>` | glass's plate, dead under the dialog | on top, **with none of glass's styles** |
| Dialog and Sheet, the same | the same | on top, **with none of glass's styles**: 1440 by 168 to 175 px at the corner, no plate |
| Select, menu slotted into one whose shadow root holds a `popover="manual"` box | styled, 38 and 50 % seen | whole, **with none of glass's styles** |
| Popover, the same | styled, under the box | whole, **with none of glass's styles** |
| Select, menu from the shadow root of a web component that is **itself** the popover | styled, 63 % seen | **not drawn: 0 by 0, and open** |
| Popover, hint, the same | styled, under the box | **not drawn: 0 by 0, and open** |
| a mark a site hangs off a Dialog's corner (`top: -14px; left: -14px`) | drawn | **cropped** |
| a Dialog or Sheet kept in the page (`:unmount-on-hide="false"`), opened twice from a native dialog | dead | passes |
| the same from a native popover, and a Dialog reopened as it leaves, now from a full-screen box | passes (the reopen was not read) | passes |
| a native `auto` popover hidden round its open menu: the page answers after one press | passes | passes |
| Escape in a native dialog: the menu first, then the dialog | passes | passes |

The hint reads 0 % seen wherever it is styled, because it takes no press. That is my instrument.

### Blocking

**R3-B1 · Where a shadow root lies between the trigger and the native box, the overlay is put in the
wrong tree.** `hostOf` walks out through slots and shadow roots, and `read()` in `layer.ts` then
appends to the box it finds (`boxIn(kept ?? host)`, or `to: host` for a Dialog or Sheet).
- The box in another component's shadow root: the overlay lands in that root, where glass's
  stylesheet isn't. A menu is a bare list, and a Dialog has no plate and no place.
- The box is the component itself, shown as a popover: the layer becomes a child of the element, and
  an element with a shadow root and no slot draws none of its children. The menu is open and
  nowhere. By the source, the same element shown full screen does the same to all six; I did not run
  it.
- On the base part of the list was seen, in glass's plate, in both popover cases, so those are
  worse than 11. CHANGELOG and MIGRATION say the overlay "is drawn in that box", with no exception.
- No site read today does this. Home Assistant's kit sends overlays to a layer inside its own card,
  and a card inside a native box keeps them there (`kept`). A card or a page without that
  `teleportTo` is what meets it.
- The lane's shadow cells put the trigger, the box and the sheet in one root, so none crosses one.
- Cure: keep the box's place in the top layer, but put the layer in the trigger's own tree: the
  box itself when the two share a root, else the outermost node of the trigger's root that is still
  inside the box. I tried it in a copy (`critic3/try.diff`, 13 lines in `layer.ts`): the Select, menu, Popover, Dialog and
  Sheet cells above all pass in Chromium, styled and whole. I did not run the lane's cells on it. Add
  the slotted box and the component that is the box to the `box` cells, with the plate's own style
  read as well as its share.

**R3-B2 · Every Dialog now crops what a site hangs outside its plate, and nothing says so.**
`overflow-y: auto` on the plate clips all four sides, and a part past the right edge makes the
Dialog scroll sideways by the source. Only a Dialog with `scroll` did this in 11. I found no site
that hangs one, by a search and not a render of each Dialog. The brief asks for each changed default
in the CHANGELOG. Say it in CHANGELOG, MIGRATION and LANDING's table, with the line a site writes:
`overflow: visible` on its `DialogContent`, which then has to fit the screen by itself.

### Notes, not blocking

1. atlas's letter names one Popover with no width (`DockControlSeat.vue:214`). By a search of its
   rules, these set none or only a largest one too: `src/filter/ui/drawer/FacetRow.vue:183`,
   `src/filter/ui/RouteScopeLine.vue:54`, `src/charts/legend/LegendTierSeat.vue:157`,
   `src/interaction/FigureNote.vue:66` and `src/charts/frame/PlateDock.vue:516` and `:567`. Read them,
   and name those that hold a field, a grid or a full-width row.
2. Home Assistant keeps its sheets clear of its toolbar because glass's modals were not in the
   top layer (`frontend/src/tiles/css/sheet.css`, the note above `[data-pinned]`). That reason goes
   with this release. Its letter could name the file.
3. The lanes under this one still move. At the landing run `on1150.sh` and `onpaths.sh` again,
   then the exits and `motion.mjs` in both engines once on that stack, as LANDING's "Order" says they
   were read on earlier ones.
