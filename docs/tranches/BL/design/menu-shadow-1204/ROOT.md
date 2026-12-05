# A menu in a shadow root closes on its own trigger and opens again: the cause

Written 2026-12-05 from 00:52 by this Mac's clock, by `claude-opus-5-5`, and corrected in a
second round from 03:05. Nothing on any branch was changed, staged or committed. I began on
`release/11.2.0` at `7985347cf`, the commit `v11.2.0-rc.4` tags. At 01:51, during the work,
six commits landed on it (the detented sheet's travel, the dock under Reduce Motion, the
dock's capsule, the spring's step, and the Dialog's origin in two), and the first round's
final readings ran at `76414be25`. The touch-press row landed at 02:23 (`90cb12268`), and the
branch still stood there at 03:05. The second round cut the patch there and took its
readings there. It also corrects what the first round said about a finger, which was wrong
for the non-modal Dialog and Sheet (below). The patch, its stack and the changelog line are
in `LANDING.md`; what each site does about it is in `SITES.md`.

## What Home Assistant saw

Home Assistant draws its cards in open shadow roots, inside its own. Home's part-of-the-day
menu is a glass `DropdownMenu`. With a mouse, a second click on the open menu's trigger
didn't close it: the menu started to leave as the button went down and opened again on the
click, 130 to 150 ms later, in Chromium and in WebKit. A finger, Escape and a press anywhere
else closed it as they should. Their report traced it to reka's outside-press test, and it
was right.

## The cause

Line numbers are for reka-ui 2.10.1 (glass's lockfile) and, after the slash, 2.11.0 (Home
Assistant's install).

1. reka's dismissable layer hears an outside press with a `pointerdown` listener on the
   document (`DismissableLayer/utils.js:73` / `:80`) and reads `event.target` (`:28` /
   `:34`). A listener on the document sees a press inside a shadow root as a press on the
   outermost shadow host: the browser retargets it. For a mouse, reka sends its outside
   event at once, from inside that listener; for a finger it waits for the click.
2. It sends that event to the same target (`shared/handleAndDispatchCustomEvent.js:3`), so
   every handler reads `event.target` as the host.
3. Each surface with a trigger excuses a press on it by testing
   `trigger.contains(event.target)`:
   - `DropdownMenu/DropdownMenuContent.js:146` / `:153`;
   - `Popover/PopoverContentNonModal.js:138` (both versions);
   - `Dialog/DialogContentNonModal.js:85` (both versions), which a Dialog or Sheet renders
     when it isn't modal.

   The host is never inside the trigger, so nothing cancels the event, and the layer
   dismisses the surface on the next tick (`DismissableLayer/DismissableLayer.js:68` / `:63`).
4. Each of those triggers toggles on click (`DropdownMenu/DropdownMenuTrigger.js:50` / `:51`,
   `Popover/PopoverTrigger.js:42`, `Dialog/DialogTrigger.js:37`). By the click the surface is
   already closed, so the click opens it again.
5. glass passed the event through. `DropdownMenuContent.vue` and `PopoverContent.vue` re-emit
   `interactOutside` and call the leaving popper's `outside()`, which only records that
   focus should stay where the press put it; `DialogContent.vue` and `SheetContent.vue` don't
   listen for it. None of them cancels.

A finger is spared on a menu and a popover. One a touch opens lays glass's clear layer over
the page, so the next tap lands on the layer, not the trigger (Home Assistant's test asserts
that hit), and nothing reaches reka's test. A `Dialog` or `Sheet` with `modal={false}` lays
no clear layer, so the tap reaches its trigger, and in Chromium it did the same harm by
another road. Chromium focuses a tapped button, and the open surface holds focus (on its
close button, from the open). With the trigger in a shadow root and the content in `body`,
focus moves from the content, in `body`, to the trigger, in the root; the document hears a
`focusin` whose target is the host, and reka's focus test (`DismissableLayer/utils.js:95` /
`:102`, the same `event.target` read) sends its outside event, which the content's trigger
test lets through. The surface closed as the focus landed, and the tap's click opened it
again. With the content in the root beside the trigger, the document never hears that focus:
the browser stops a focus event at the host when the element gaining focus and the one
losing it both retarget to it. WebKit doesn't focus a tapped button, so there it never
happened.

With the spring on, the default, the tap ended closed all the same, after a close and a
reopen: the leaving content stays mounted, so reka's own outside press for the tap, which
waits for the click, was still listening, and it closed the surface once more, a
millisecond or two after the click. With `motion="off"` the content unmounts as it closes, that listener goes
with it, and the reopen stood (`readings/r2-probe-flip-chromium.txt`, with the probe beside
it). So the touch cases run the Dialog and Sheet with the spring off. The touch readings
below have them.

reka-ui 2.12.0, the latest, came out on Nov 27, and glass's range (`^2.10.1`) installs it
fresh. I read it from its npm tarball: the menu's test is still `trigger?.contains(target)`
(`DropdownMenuContent.js:147`), and its new focus branch asks `target.contains(trigger)`,
which never reaches into a shadow root; the popover's test is unchanged (`:160`); the
dialog's now also excuses the element focused before the open, still by `contains(target)`
(`:91`). The readings on 2.12.0 below fail the same way, so a reka bump doesn't fix it.

## The glass surfaces over reka's layer

| surface | how reka excuses its trigger | in a shadow root, before | this patch |
| --- | --- | --- | --- |
| `DropdownMenu` (the default click trigger) | `contains(event.target)` | closes on press, opens on click (measured) | cured |
| `DropdownMenu` with `action="pointerdown"` (dock seats) | the same, but glass's trigger toggles in the press's capture phase and swallows its click | closes once and stays closed, on a page and in a shadow root, in both engines (the critic's reading) | unchanged |
| `ContextMenu` | `event.target === trigger`, for a right press only | a right press on the region's own surface moves the menu by closing and reopening it, as a right press on any child of the region already does on a page (read) | unchanged: the context family has no click root, so it passes no trigger |
| `Popover`, click arm, not modal (the default) | `contains(event.target)` | closes on press, opens on click (measured) | cured |
| `Popover`, modal | the clear layer takes every press beside the plate, with a mouse too | the trigger can't be pressed while it's open | unchanged |
| `Popover`, hover arm | reka's hover card excuses nothing | a press on its trigger closes it, on a page too | unchanged |
| `Dialog` and `Sheet` with `modal={false}` | `contains(event.target)` | closes on press, opens on click (measured); in Chromium a tap does the same when the content is in `body` and the spring is off, through the focus it gives the trigger; with the spring on the tap closes it, reopens it and closes it again (measured) | cured, both |
| `Dialog` and `Sheet`, modal | the scrim takes every press | the trigger can't be pressed while it's open (in a shadow root glass hands reka its non-modal content, but the scrim still covers the page) | unchanged |
| `Select` | reka excuses nothing; its trigger opens on press | the same on a page | unchanged |
| `Tooltip` | only with `disableClosingTrigger`, which glass never sets | a press on its trigger closes it by design | unchanged |
| `DropdownMenuSubContent` | its focus test is `event.target !== subTrigger` | only when the content itself sits in a shadow root: focus coming back to the sub-trigger may close the sub-menu (read, not run) | not in this patch |
| `Command`'s list | the combobox root, by `contains(event.target)` | only in a shadow root: a press on the command's own input may read as outside (read, not run) | not in this patch |
| the dock | reads the press's composed path already (`useDockState.ts:115`, `:529`) | right | unchanged |
| any of the cured four in a closed shadow root | the same tests | the same, and the cure can't see it: a closed root's nodes are left out of the path a listener outside it reads. The menu and popover still close and reopen in both engines, and the Dialog and Sheet in WebKit, base and cure alike (the critic's reading) | not cured |

reka's `Drawer` has the same test (`Drawer/DrawerContent.js:75` / `:83`); glass doesn't wrap
it. The sub-menu and the command list are the same read in other places. Neither was
reported, and I'd want a site's repro before changing either. A closed shadow root is
outside the report too: Home Assistant's roots are open, and none of the other sites renders
glass in a shadow root.

## The cure

A press whose composed path holds the trigger is the trigger's own. The path lists every
node the event crossed, through every open shadow root (a closed root's nodes are left out of
the path a listener outside it reads), and it's there while the press is being dispatched,
which is when reka calls the handlers for a mouse.

- `_shared/overlay/outside.ts` gains `keepTriggerPress(event, trigger)`: when the outside
  event's original press has the trigger on its composed path, it cancels the event. An
  event with no original press (a test's plain `Event`) is left alone. It sits beside the
  clear layer, the other rule about what counts as outside.
- The leaving popper's `outside()` calls it first, with its root's trigger, so
  `DropdownMenuContent` and `PopoverContent` take it with no change of their own. It passes
  `o.trigger()`, the root's own trigger, and not the popper's fallback (whatever had focus
  at the open): with no `PopoverTrigger` that fallback can be `body`, which is on every
  press's path, and then a press anywhere would stop closing the panel.
- `DialogContent` and `SheetContent` call it from `@interact-outside` with the dialog
  root's trigger.

The modal arms of the menu and popover never call `outside()`, and the context menu passes
no trigger, so neither changes.

For a finger, reka sends the press's outside event at the click, when the press's path is
already empty, so the cure can't read it there. That press never did the harm: on a menu or
popover the clear layer takes the tap, and on a non-modal Dialog or Sheet the harm came
through the focus the tap gives the trigger. reka sends the focus's outside event while the
`focusin` is still being dispatched (next paragraph), so the cure reads its path and cancels
it. In Chromium the Dialog's and Sheet's touch cases with the content in `body` (spring off)
close and reopen on the base, and with the cure they close once and stay closed. With the
spring on, the cure also takes out the close and reopen inside the tap: with it, the tap
makes one change, to closed, in every case (`readings/r2-probe-flip-cure-chromium.txt`). By
the time reka sends the press's own outside event at the click, the trigger's click has
already closed the surface, so that event closes nothing more.

In Chromium a mouse press on the trigger also moves focus there from the open surface (the
focus reading below has it in the menu while open), and with the content in `body` reka
reports that as a focus outside too, again with the host as its target. It sends that
through the same `interactOutside` event. The path is still there because reka waits two
`nextTick`s before it sends it (`DismissableLayer/utils.js:97`–`98` / `:104`–`105`). Those
are microtasks, and they run inside the `focusin`'s dispatch. If reka ever moved that wait
to a task, the path would be empty by then, the focus would close the surface on the press
again, and the click would reopen it. The browser test would catch that, but CI doesn't run
browser tests, so a reka bump should run it by hand (`LANDING.md` has the two lines).

A right press on the open trigger of a menu or popover in a shadow root used to close it; on
a page reka's own trigger test keeps it open. With the cure it stays open in a shadow root
too, in both engines (the critic's reading).

On a page the cure also moves focus in one case. WebKit doesn't focus a button you click,
so when the trigger's press closed a menu or a popover, glass's leaving popper counted the
press as outside and left focus where it was, which ended up on `body`. Now the press is
the trigger's own, and focus goes to the trigger. Chromium had already put it there, and a
Dialog or Sheet already returned it there. I measured this in Playwright's WebKit, not in
Safari.

## Readings

All through `guarded`; WebKit through `guarded --exclusive webkit`. Nothing was refused or
stopped; one Chromium run waited for headroom (load 42 against 36) and then ran. "Base" is
the release commit with the patch's tests alone; "mutant" is the patch with the helper
testing `trigger.contains(event.target)`, as reka does (`readings/mutant-contains.patch`).

**The second round**, on `90cb12268`, reka-ui 2.10.1, with the patch as cut
(`rows/menu-shadow-1120.patch`). The test is
`tests/components/_shared/trigger-press.browser.test.ts`, now 36 cases:

| engine | base | patch | file in `readings/` |
| --- | --- | --- | --- |
| Chromium | 10 failed, 26 passed | 36 passed | `r2f-ht-chromium`, `r2f-hp-chromium` |
| WebKit | 8 failed, 28 passed | 36 passed | `r2f-ht-webkit`, `r2f-hp-webkit` |

Eight of the failures are the press cases named below. Chromium's other two are the
Dialog's and Sheet's touch cases with the content in `body`, each at "closed: expected true
to be false". The form of the test before the last change ran the touch block's Dialog and
Sheet on their spring; it read 8 failed and 28 passed on the base in both engines, and 36
passed with the patch (`r2-ht-*`, `r2-hp-*`), which is how the spring finding came up.

Three scratch probes, in Chromium, not part of the patch (their files are
`readings/r2-touch-probe.fixture.ts.txt`, `r2-touch-probe.browser.test.ts.txt` and
`r2-touch-flip.browser.test.ts.txt`):

- `r2-probe-touch-chromium` (base): after a tap opens a non-modal Dialog or Sheet, focus is
  on its close button from 100 ms on, spring on or off. A tap on the trigger 1200 ms later
  leaves it open only with the spring off and the content in `body`.
- `r2-probe-flip-chromium` (base) and `r2-probe-flip-cure-chromium` (patch): each change of
  `aria-expanded` during that second tap. On the base, with the content in `body`, it closes
  at the `focusin` and opens at the click, and with the spring on it closes again a
  millisecond later. With the patch it changes once, to closed, in every case.

The unit suites (happy-dom, two workers, `tools/chain4.sh`: the menu, popover, dialog,
sheet, select and `_shared` suites and the two dock-overlay files, 51 files): with the tests
alone, 370 passed and 1 failed, the new case (`r2-ht-unit`); with the patch, 371 passed
(`r2-hp-unit`). The src type check is clean (`r2-hp-tsc-src`), and the tests' type check has
only the two errors the first round read without the patch (`r2f-hp-tsc-tests`; see below).
These ran on the form before the last change, whose source and happy-dom case are the final
cut's; that change touched only the two browser-test files, which these suites leave out,
and the tests' type check ran again on the final cut.

The first round's readings follow. They ran the first form of the test: 30 cases, the touch
block over the menu and popover only, the Dialog and Sheet with `motion="off"`. Every
failing run there fails the same eight cases, each at "closed by its trigger: expected true
to be false": the four surfaces, in a shadow root with the content in the root and with it
in `body`, on the second press of the trigger. Every other case passes in every run.
reka-ui 2.11.0 is Home Assistant's install, read in place; 2.12.0 is the npm tarball, with
`@floating-ui/vue` 2.0.1 from Gregg's install (`tools/reka211.sh`, `tools/reka212.sh`).

**The first round's final cut** (`readings/r1-menu-shadow-1120.patch`, the same source as
the patch), on `76414be25`:

| engine | reka-ui | base | patch | mutant | file in `readings/` |
| --- | --- | --- | --- | --- | --- |
| Chromium | 2.10.1 | 8 failed, 22 passed | 30 passed | 8 failed, 22 passed | `ht-chromium`, `hp-chromium`, `hm-chromium` |
| WebKit | 2.10.1 | 8 failed, 22 passed | 30 passed | | `ht-webkit`, `hp-webkit` |
| Chromium | 2.11.0 | | 30 passed | | `hp-chromium-reka211` |
| Chromium | 2.12.0 | | 30 passed | | `hp-chromium-reka212` |

That cut on `7985347cf`, in Chromium on 2.10.1, passed 30 (`p-final-chromium`).

**The first round's earlier cut**, on `7985347cf`. It differed from the one above only in
that the helper read the original press without a guard, so a plain `Event` threw; the rows
below are the cause and the cure on reka-ui 2.10.1, 2.11.0 and 2.12.0.

| engine | reka-ui | base | patch | mutant | file |
| --- | --- | --- | --- | --- | --- |
| Chromium | 2.10.1 | 8 failed, 22 passed | 30 passed | 8 failed, 22 passed | `t-chromium`, `p-chromium`, `m-chromium` |
| WebKit | 2.10.1 | 8 failed, 22 passed | 30 passed | | `t-webkit`, `p-webkit` |
| Chromium | 2.11.0 | 8 failed, 22 passed | 30 passed | | `t-chromium-reka211`, `p-chromium-reka211` |
| WebKit | 2.11.0 | | 30 passed | | `p-webkit-reka211` |
| Chromium | 2.12.0 | 8 failed, 22 passed | 30 passed | | `t-chromium-reka212`, `p-chromium-reka212` |
| WebKit | 2.12.0 | 8 failed, 22 passed | 30 passed | | `t-webkit-reka212`, `p-webkit-reka212` |

The first cut of the round, with the helper in `_shared/interaction.ts`, read the same
(`b-chromium-try1`, `b-webkit`, `c-chromium`, `c-webkit`). I moved it beside the clear layer
so its import in `SheetContent.vue` lands on lines the sheet row leaves alone.

**Where focus stands after the trigger's press closes the surface** (a scratch reading,
`readings/focus-variant.browser.test.ts.txt`; earlier cut, `7985347cf`). On a page, before
and after:

| engine | reka-ui | menu | popover | Dialog, Sheet |
| --- | --- | --- | --- | --- |
| Chromium | 2.10.1 | trigger, trigger | trigger, trigger | trigger, trigger |
| WebKit | 2.10.1 | `body`, trigger | `body`, trigger | trigger, trigger |
| WebKit | 2.11.0 | `body`, trigger | `body`, trigger | trigger, trigger |

In a shadow root, before the cure each surface was open again after that press; with it,
each is closed and focus is on the trigger, in both engines.

**The first round's unit suites** (happy-dom, two workers, `tools/unit.sh`: the menu,
popover, dialog, sheet, select and overlay suites, the gates and their neighbours):

| tree | files | result | file in `readings/` |
| --- | --- | --- | --- |
| `76414be25` with the tests alone | 72 | 548 passed, 28 failed, 1 expected fail | `ht-unit` |
| `76414be25` with the patch | 72 | 549 passed, 27 failed, 1 expected fail | `hp-unit` |
| `76414be25` with the mutant | 72 | 548 passed, 28 failed, 1 expected fail | `hm-unit` |
| `7985347cf` with the patch | 69 | 505 passed, 27 failed, 1 expected fail | `p-final-unit` |

The 27 that fail in every tree are gates that need what these trees leave out: 23 read
files under `docs/`, and 4 want a built `dist` or `dist-demo`. The 28th, with the tests
alone and with the mutant, is the new happy-dom case. The earlier cut failed one more
than the base, "leaves focus where a press outside a live page puts it": that test hands
`outside()` a plain `Event`, and the unguarded helper threw on it (`p-unit` against
`t-unit`). The guard in the final cut is the fix, and that test passes.

The src type check on the patch is clean (`hp-tsc-src`). The tests' type check (`-p
tsconfig.test.json`) reports the same two errors with the tests alone and with the patch,
both in `FourierField.smoke.test.ts`, which imports the package's own `fourier-math` export
and needs a built `dist` (`ht-tsc-tests`, `hp-tsc-tests`).

At 02:23 `release/11.2.0` had moved once more, to `90cb12268`, the touch-press row. That
commit changes only the dock's click guard and its test, and the patch applies on it too.

Thanks,
Mike
