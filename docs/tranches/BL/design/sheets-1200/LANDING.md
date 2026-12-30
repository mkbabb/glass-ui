# sheets-1200: the Sheet on native scroll (12.0.0)

## What round 4 cured

The three are round 3's (`critique.md`). The cells are `witness/round4.mjs`, 333, which `sheet.mjs` now runs after its own, and the critic's
as `witness/k-attack7.mjs` to `k-attack9.mjs`.

| | the root | the cure |
|---|---|---|
| D1 | the frost had `inset: 0` in the carrier, which is as wide as the screen. The plate is as wide as a site makes it | the frost takes the plate's own box by anchor (`anchor()`), on every edge, with detents and without. A site's width, margin or inset moves the two together |
| D2 | every stop was a snap area at all times, so any scroll that came near another stop could end there. The guard behind it looked for a scroll of more than 44 px in one frame, which a smooth one never makes | **one stop at rest** (`scroller.ts`). The scroller has one snap area, the stop the sheet stands at or is headed for, and both engines end a page's or a key's scroll there. The rest come back while a finger has the sheet, for 150 ms from the press and then for as long as it moves the sheet (`data-loose`). Nothing moves, so nothing is put back |
| D3 | an event from a closed root names its host, and the key was read as pressed on that | a host that has the focus is left its key (`hidesFocus`, `takes.ts`). `:focus` doesn't match such a host and `activeElement` names it, which tells it from a row with a `tabindex`. A root with `delegatesFocus` matches both, and is told by a caret in it, or by being a component with no `tabindex` of its own |

**What tells a page's scroll from a hand's is the press, not the step.** The one place left is a sheet that holds a frame of another origin on a
device with no mouse. No press is heard there, so that sheet keeps every stop: an instant scroll of the page's is put back ahead of the frame's
paint, as in round 3, and a smooth one can still take the sheet with it. daraksha's picker is the one site sheet with such a frame. It has
one stop besides its closed end.

**WebKit found a fault in the first form of D2's cure, and it is cured.** WebKit knows the area a scroller is snapped to by its number among them. A press
let the other stops in, the one stop became the second or third of them, and the sheet dropped to its closed end until the finger lifted. Chromium did not. The stops now
change with the snap off for one layout (`loosen`, `scroller.ts`), and WebKit takes the nearest. `witness/stops.mjs` reads five ways of making the change
in each engine (`readings/stops-r4-webkit.txt`), and `press ·` films a finger down and up at every stop, 24 cells. Playwright's WebKit has no real finger, so this
is the first thing to look at on an iPhone.

Found on the way and cured:

- **An overlay open from the first render, with its box, could not be seen** (`OverlayLayer.vue`, `ModalPortal.vue`; row 0). Vue moves the layer when
  the box arrives, and a popover that is moved closes. It is shown again now. `shadow-root.browser.test.ts` holds a Dialog, a Sheet and a Sheet with detents.
- **A sheet open from the first render came in before it was drawn**, so its slide was spent (`arrival.ts`). It waits for its box.

release/12.0.0 at `5d01bf65a` has the first for a Sheet at 390, light and dark, by the same test (`readings/units-types-r4.txt`). A Dialog passes there.

**Not cured, and said here so nobody looks for it.**

- An engine with no anchor positioning (Safari before 26, an older Firefox) draws a sheet on a scroller without frost. The plate's own ground stays.
- The host of a closed root keeps every scroll key. In a live sheet the page can then take Page Down from a button there.
- Round 3's note on a list whose `style` a page writes whole: this round was to leave the rest of the lane as it is.

## A Command inside a Sheet

**It is still so on release/12.0.0 at `5d01bf65a`, with this lane and without it.** The list is not in the page when the Sheet opens, and not when its field
is focused. It comes with the first key typed. Six cells of six, 390 and 1440 (`witness/command.mjs`). On 11.5.0 the rows show.

- **The cause is in `src/components/command/CommandList.vue`.** The list is reka's `ComboboxContent`, whose dismissable layer takes focus or a press outside
  the Command for a dismissal. The Sheet puts its opening focus on its ✕, outside the Command, and the list closes. On the page a press beside a
  Command does the same.
- **11.5.0 has it too, hidden.** There the field says `aria-expanded="false"` with its rows in view. The list's edge fade was a scroll-driven animation, and
  reka keeps a closing part in the page for as long as it has one. `63c0859ab` (scroll-1200) took that animation away, and the list went with it. With
  the Command's files and the stylesheets of the commit before it, `fb373c04f`, the rows show again. Readings: `readings/command-*-chromium.txt`.
- **The cure is owed by overlay-1200, whose file it is**: a Command with no popup of its own shouldn't be dismissed, so the list could cancel
  reka's `focusOutside` and `pointerDownOutside` there. It isn't made or tried here.

## What round 3 cured

The six are round 2's (`critique.md`). The cells are `witness/round3.mjs`, 112 in Chromium, with the critic's own as `witness/k-attack3.mjs` to `k-attack6.mjs`.

| | the root | the cure |
|---|---|---|
| C1 | the scroller stands round every list, so a key the list can't take went on to it, and glass had only taken that away where there is no touch. The lists held for a finger took no key either | the sheet hears the scroll keys (`scroller.ts`, `takes.ts`), last of all, so a key a site or the grip has used is left. It gives the lists back their scroll, lets the browser scroll the one that has room, and cancels the key where none has. A control with a use of its own for the key keeps it: a field, a slider, a select, a button's Space. A key that still reaches the scroller finds one stop there (round 4) and moves nothing. A press or a wheel holds the lists again |
| C2 | as the critic says: `overscroll-behavior: contain` on `scroll`'s region | the region is `auto` on a scroller. The page is held by the scroller, so nothing is lost |
| C3 | daraksha's own rule, `contain` on `.picker-drawer *`, reaches glass's region too | the region's `auto` is inline, so it stands over a site's rule. `contain` on a list of the site's own still holds, as LF-16's answer says. The letter is written again. The slice's page is on another origin, which the letter now says and the cells hold |
| C4 | a frame's events go to the frame's document, and the rest was read as no finger's | the sheet listens in the documents of the frames in it, for the finger, the keys and the wheel, and again after each load. A frame of another origin lets nothing in: there, on a device with no mouse, a sheet scrolled to its closed end closes, and a flick isn't put back as a stray scroll |
| C5 | the step was taken from every wheel but a vertical list's: the drift was summed alone, `listIn` read `overflow-y` alone, and `keepWheel` hid the site's `preventDefault` behind its own | one place decides. `keepWheel` leaves a wheel a site has used, then one a box can take, and hands on the rest (`turn`). A gesture steps the sheet only if it goes further along the sheet's way than across it, and a list that goes the sheet's way keeps it, whichever way that is |
| C6 | `--_sheet-over` was played on the region, which only a bottom sheet reads | it is played on the plate on the other three edges, for the padding and the ✕ that read it. The padding's own transition is off there, since it would trail the scroll |

Also cured, from the critic's notes and found on the way:

- **A second finger.** The sheet counts the touches that began on it, so one resting on the page doesn't keep it from its rest.
- **A site's own `@wheel` on `SheetContent`** was replaced by glass's: on a live sheet in the base as well, and on every sheet on a scroller here. Both are heard now, glass's first.
- The CHANGELOG and MIGRATION say which edges hold the lists, and what `contain` does.
- The letters to atlas, sci-report, keyframes.js, gaggle and Home Assistant name the line where a `contain` of their own keeps a pull at the top detent.

**Left as the engine has it.** With one finger already resting on the page, a second one on the sheet doesn't scroll it: Chromium takes the two as one
gesture on the first one's target. The base can be dragged shut there, since it moves the sheet by script; that is lost.

**G-2 needs a ruling from whoever holds the gate.** On the way between two stops the browser plays a length, `--_sheet-over`, from the scroll itself:
the region's `max-block-size` on a bottom sheet, and the plate's padding and the ✕'s inset on the other three edges. None of these
is among G-2's five properties, and none is a clocked effect of 200 ms or less. No script writes a frame of it, and it moves only while the sheet does. The cost of a drag from 0.4 to 0.85 in Chromium:

| rows | layouts | layout | style | script |
|---|---|---|---|---|
| 40 | 49 | 8 ms | 15 ms | 6 ms |
| 800 | 38 | 19 ms | 68 ms | 7 ms |

The base laid the same plate out on each frame by script. A transform in its place needs glass to know which box is the foot, and atlas's isn't one of glass's.
The G-2 cells now read a sheet at rest and between two stops, and list what they find. The grip's mark also changes its width over 210 ms there, as it does in the base.

## What round 2 cured

The cells are `witness/round2.mjs`, 77 in Chromium and 69 in WebKit. The nine are round 1's (`critique.md`).

| | the root | the cure |
|---|---|---|
| B1 | one flag, `touched`, stood for a finger down, a finger that has moved the sheet and the 150 ms after it, and it dropped what the page set in all three | three facts now (`down`, `panned`, `hand`; `scroller.ts`). Only a finger that is moving the sheet has the say. A detent the page sets under a finger that taps or holds waits for the lift; one set after it goes at once |
| B2 | the same flag sent `resolve()` away after the stops had already been measured again, so the browser's snap moved the sheet | the stops aren't touched under a finger; the lift takes the sheet to them in a glide. The model's detent, not the stop the sheet stands at, says where it goes, so a sheet opened at half on a short body no longer runs to full as the body loads |
| B3 | the plate is as long as its top stop at every stop, and only a `dialog-footer` was stuck to the visible edge | the plate's region ends on the visible edge (`room.ts`): `max-block-size: calc(100% - …)`, a share of the plate's row, which counts for nothing in the plate's own height. A site's own boxes lay themselves out in what shows, as they did in 11. The foot's sticking, its cut and `foot.ts` are gone |
| B4 | a rule in the stylesheet stopped the scroll on the region's children only | every box in the plate that scrolls is held, however deep and in any open shadow root, at a rest, and at a press for a box drawn since (`lists.ts`). Each gets back what the site wrote at the top stop |
| B5 | the closed end was inside a wheel's reach, and was undone after it | the sheet cancels a wheel that nothing in it can take, so none scrolls it by pixels. Such a wheel moves it one stop a gesture, never past the lowest, and what is left of the gesture is spent. Over a list that scrolls it is the list's |
| B6, B7 | rows stood past the edge or under the foot, and the browser's focus scroll moved the scroller | nothing stands past the edge now, so focus scrolls the list and the sheet stays. A page's `scrollIntoView` scrolled the sheet's scroller as well, and a smooth one moved the sheet for good. Round 4 cured that (D2) |
| B8 | `touchend` was heard on the scroller only | it is heard on the touch's own target too |
| B9 | `homeOf` gave the outermost node no slot | the layer takes the slot that draws the way down to the opener |

Also from round 1's notes: a body that grows under Reduce Motion goes behind the same 150 ms fade as a change
of detent. The comment in `dissolveGrammar.ts` that named `projection.ts` is not touched here: names-1200 has already taken it out.

In Safari before 26 and Firefox, which have no scroll timeline, the body and the ✕ move at the rest, on a short transition.

## What Home Assistant's three drag values do on the scroller (LF-16), stated before the build

No release has ever had this prop: `grip`, `chrome` and `all` are the request's names
(`hassio-config` `docs/restart/apotheosis/tranches/T6/r12/asks/glass-ui-lf16-sheet-gestures.md`).

| value | on the native scroller | ruling |
| --- | --- | --- |
| `all` | what the scroller does. A drag that starts anywhere on the plate moves the sheet. Below the top rung no list in it scrolls, so every drag is the sheet's. At the top rung a list scrolls, and a pull down from its top goes on to the sheet | kept, as the only behaviour, with no prop |
| `chrome` (grip and header) | not honoured. The browser gives a drag to the scroller wherever nothing under the finger scrolls: on a body that fits, between two rows, on the padding. A list that overflows could be let scroll with `contain` on it, but the rest of the body could be kept from the sheet only by a listener that cancels touches, which is the script this row removes | leaves, with a MIGRATION row and a line in Home Assistant's letter |
| `grip` | the same, and the header with it | leaves, the same way |

What a site can still have: at the top rung, `overscroll-behavior: contain` on its own list keeps a
pull there from moving the sheet. In Safari it holds only while the list has something to scroll; in Chromium a short one holds too
(`scroll · a list of the site's own`). Below the top rung, nothing does.
The request's second item, a press near the screen's side edge, needs no option now: the scroller
takes vertical pans only and captures no pointer, so a sideways swipe is the browser's.

Round 1 gave another reason, that the rest of the body stood past the edge. That stopped being true with B3's cure; the
ruling stands on the reason above.

## What each row changed

| row | in the base before | what the patch does | seen by |
|---|---|---|---|
| 0, the overlay's tree | overlay-1200's third critic, R3-B1: where a shadow root lies between the trigger and the native box, the overlay went into the box's own tree, with no stylesheet, or into a component that draws no children | `homeOf` (`_shared/overlay/layer.ts`) takes the outermost node of the trigger's own tree still inside the box, and the slot there that draws the way down to the trigger | `witness-overlay/tree.mjs`, 48 cells, and overlay-1200's own 331 |
| Z-3, BM-10 | a 988-line drag engine (`detents/use.ts`) that wrote the size on every frame | the plate stands in a native snap scroller. Each stop is a 1 px snap area. `v-model:detent` is set at `scrollend`, or 150 ms after the last scroll where an engine has none. The scroller takes no pointer; the plate does. The scrim's opacity follows a `ScrollTimeline`, and is written at rests where there is none. No script runs per frame of a drag | `rest`, `live`, `throw`, `wheel`, `drag`, `set`, `glide`, `redrawn` |
| MB-13 | a bottom sheet with neither `scroll` nor detents already stopped at the screen (`aa180856a`). One control under a 0.9 detent still stood 90 % tall | the stops are resolved against the sheet's own length | `size`, `ladder`, `body` |
| LF-16 | | above | `list`, `region`, `site`, `filters` |
| Z-24, W-E.3 | the header and a list at its top dragged the sheet | `ladder.ts`: stops in px, none lower than the head and a line of the body, those within 44 px merged and named by the higher fraction. Below the top stop nothing in it scrolls, so any drag moves the sheet. At rest nothing shows past the anchored edge, and the scroller draws no rubber band. A sheet taken off its edge, or set down on it, goes there in a glide | `ladder`, `lift`, `reach`, `grip` |
| T-39 | a bottom sheet with no detents took no drag | one stop, its own height, and the closed end, with `scroll` or without | `no detents`, `scroll` |
| W-F.3's throw | two laws of its own, one for a pull and one for a throw | the browser's. A finger that stops before it lifts lands on the nearest stop | `throw` |
| R-22 | a swipe on the page above a live sheet at half did nothing on touch: the page was held (`cec95c8e5`) | a live sheet on the scroller doesn't hold the page. A swipe on the sheet can't reach it | `live` |
| W-F.5, `side` | `left`, `right` | `start`, `end`, mirrored in a right-to-left page | `side` |
| `bm/study` | | **It can be deleted once this lands.** Nothing here reads it | |

Two more:

- **The foot** and **focus**: the region ends on the visible edge (B3, B6 and B7 above).

## What the base had already met

The eight 11.1.2 faults stay met: a sheet at 1 fills the screen, a swipe on a sheet or on its scrim moves the
page 0 px (`cec95c8e5`, `b3939cbb8`), a refused close springs back (`ead767fbb`), a wide row gives no sideways
scroll and a ring at the edge is whole, a control in the header takes its press (`121063eec`), a tap is a
tap (`f62032287`), a no-detent sheet stops at the screen (`aa180856a`), and an edge sheet's corners are
square on its edge (`9cb4ac354`). Those that are cells here pass on the base and with the patch.

## A sheet with no ladder

A bottom sheet with no `detents` stands on the same scroller with one stop: its own length, or the
screen's if it is longer, and then its body scrolls. It has no slider role, no value and no `update:detent`; the grip is
a mark, drawn for a coarse pointer only. A drag of 270 px closes one 485 px tall and one of 90 px goes back. The threshold is half its
height, so a sheet as tall as the screen wants 422 px on a phone, or a flick. Top, start and end
sheets with no detents stand `fixed` on their edge as before, and take no drag.

## The dock's reach

Nothing under `src/components/dock/` is edited, and no `--dock-reach-*` is read or written. The seam is `place()` in
`SheetContent.vue`: it hands the plate's computed `top`, `right`, `bottom` and `left` to the scroller. A `bottom` on
`[data-slot="sheet-content"]` that reads `var(--dock-reach-block-end, 0px)` lifts the sheet, its stops
and its scrim together, and a change of it is heard and played as a glide. dock-plate-1200 writes that rule.

## Readings

### Round 4

Chromium, headless, 2026-12-29 and 30, on the last source. "On the branch" is the lane on release/12.0.0 at `5d01bf65a`, built by `witness/on12.sh`.

| cells | base | round 3's cure | this one |
|---|---|---|---|
| `round4.mjs` | 238 of 333 (below) | 183 of 333: `frost` 48, `into view` 42 and `type` 60 fail | 333 of 333, inside `sheet.mjs` |
| `sheet.mjs`, with round 4's | | | on the branch 435 of 435 |
| `round3.mjs` | 60 of 112 | 112 of 112 | on the branch 112 of 112 |
| `round2.mjs` | 25 of 77 | 76 and 77 of 77 | on the branch 77 of 77 |
| the critic's `k-attack7`, `8`, `9` | 44 of 52, 10 of 16, 24 of 25 | 29 of 52, 12 of 16, 6 of 25 | on the branch 43 of 52, 16 of 16, 24 of 25 |
| row 0's `tree.mjs`, on the branch | | | 48 of 48 |
| overlay-1200's `contract.mjs`, on the branch | | | 331 of 331 |

The base and round 3's cure are read on pages built again with today's scenes (`cover`, `r4c`), and there the critic's own counts come out as it had them.

**The base's 95 in `round4.mjs` are its own ways, and none is a fault named here.** It reports a detent the page has set, and one as it opens, which the cells take for a
move. Its frost doesn't come in with the plate. It takes no flick shorter than 120 ms. Every field in it takes its space, and no row's scroll moves it.

**The ten of the critic's that still fail.** Seven ask a list of plain text to take Page Down, one reads the scrim with motion off and one carries a selection with Shift and
Arrow Down: those nine fail on the base and on round 3's cure alike. The tenth is the `style` note above.

**WebKit, Playwright's, on the branch, with the last source.**

| cells | reading | what is left |
|---|---|---|
| `round4.mjs`: frost | 84 of 84 | |
| into view, smooth and instant | 74 of 74, 48 of 48 | |
| `press ·` | 24 of 24 | |
| `keys ·` and a control in a closed root | all pass | |
| `type ·`, a field in a shadow root | 24 of 72 pass. In 46 more the text came out right, spaces and all, and the cell misread the sheet: it began while the sheet was still going up 42 px for the field it had just been given. 2 pages timed out | **owed**: the cell waits now, and passes in Chromium, 72 of 72 |
| `sheet.mjs`, its own | 158 of 164. Four are Safari's Tab (below) | **owed**: two `site ·` cells whose page timed out, in both runs. They passed in round 3 |
| `round2.mjs` | 69 of 69 | |
| `round3.mjs` | 72 of 75 | **owed**: three `G-2 ·` cells, cut off by the 13 minutes. They passed on this round's first build |
| row 0's `tree.mjs` | 48 of 48 | |
| overlay-1200's `contract.mjs` | **330 of 331**, the 331 all read. Six pages timed out and passed when run again | the one is the base's (below) |

Row 0's two were read, in both engines, on pages built before the last two changes, which touch `scroller.ts` and `takes.ts` alone.

The commands for what is owed, about 8 minutes together:
`node round4.mjs webkit --build=<name> "--only=type ·"`, `node sheet.mjs webkit --build=<name> "--only=site ·"` and `node round3.mjs webkit --build=<name> "--only=G-2 ·"`.
They were in the lock's line when I closed, with about ten runs ahead, and I took them out of it.

The guard refused browser runs for disk from 20:43 to 21:38 on 12-29. I waited, and nothing was tried again meanwhile.

### Round 3 and before

Taken 2026-12-29, Chromium and Playwright's WebKit, headless.

| cells | base | with the patch |
|---|---|---|
| `round3.mjs`, Chromium | 60 of 112 | 112 of 112 |
| `round2.mjs`, Chromium | 25 of 77 | 76 and 77 of 77, over two runs (`set`, below) |
| `sheet.mjs`, Chromium | 53 of 102 | 102 of 102 on the build before the last line of source (`r3`), 101 on the last (`r4`): the fade, below |
| the three, Chromium, on the lanes ahead | | 111 of 112, 77 of 77, 102 of 102. The one was a fault of the cell, which held a start sheet's ✕ to the screen and not to the edge that moves; its six pass there in the form it has now |
| the three, Chromium, in paths-1200's cascade | | 112 of 112, 77 of 77, 101 of 102: the fade |
| round 2's critic, `k-attack3` to `6`, Chromium | 42 of 47, 25 of 37, 7 of 9, 0 of 4 | 45 of 47, 36 of 37, 7 of 9, 4 of 4 (below) |
| `round3.mjs`, WebKit | not run | 75 of 75 |
| `round2.mjs`, WebKit | not run | 69 of 69 |
| `sheet.mjs`, WebKit | 39 of 93, round 1's | 89 of 93. The four are below |
| row 0's `tree.mjs`, Chromium | 6 of 48 | 48 of 48 with the whole lane; 48 with row 0 alone, round 2's |
| the same, WebKit | 6 of 40, round 1's | 48 of 48 with the whole lane |
| overlay-1200's `contract.mjs`, Chromium | | 331 of 331 with the whole lane |
| the same, WebKit | 330 of 331 by its own record | **330 of 331 with the whole lane, read whole on this patch, with B9's cure in it**, 12-29 15:14 (`readings/over12-contract-webkit-r3.txt`) |

**The one in WebKit is the base's.** "A press on the page closes a live Sheet, light 390" fails in overlay-1200's own runs, on its base too. It taps plain
text, and WebKit sends a tap's click only to an element that answers one, which reka waits for. overlay-1200's LANDING gives
that as its reading of the source. No page timed out this time.

**The critic's own that still fail.** Two ask a second finger to scroll the sheet while one rests on the page ("Left as the engine has it" above). Two are written to
fail and print the cost. One, a 264 ms pull of 285 px on a sheet as tall as the screen, closes by its speed and not its length. It went back once at a load near 30, and closed six times in six after.

**One `set` cell failed once** in `r4`'s run of `round2.mjs`, a tap whose `touchend` handler never ran. The 12 `set` cells then passed six times in six.

The 48 are round 1's 40 and its critic's 8. `round2.mjs` holds every one of the critic's cases. Two of them are held to another end than the critic's
cells ask: focus on a row down the list moves the list and not the sheet (A3 asked for a glide of the sheet), and a sheet whose body fills later stays at its detent.

**The four in WebKit are not this lane's.** Safari's Tab skips buttons unless the reader turns that on. `loopTab`
(`_shared/overlay/tab-loop.ts`) waits for Tab on the last stop, which here is the footer's button, so Tab goes from
the field out to the page. The base fails the same four with the same steps
(`readings/tab-webkit.txt`). With Option and Tab every stop is reached, and focus leaves the sheet after the last
one there too, since `loopTab` leaves a modified key alone. It holds for a Dialog as well, by the source. The file is
overlay-1200's; it needs a row.

**Loaded machine.** A reduced-motion fade runs 150 ms and its cell wants five moving frames. At a load of 15 to 30 the way out at 1440 read
four in most runs today. Round 2's build and this one do it alike, three runs of each in turn (`readings/fade-r2-r4-chromium.txt`), and nothing in the
fade has changed. The landing should read it on a quiet machine. The guard refused my browser runs for disk from
14:28 to 15:18, and the WebKit runs waited up to two hours for the lock.

**WebKit and the arrow keys.** An arrow pressed and let go at once scrolls nothing in Playwright's WebKit, uncancelled (`wkprobe.mjs`), so there
the key cells hold each key for 200 ms.

**Found by the runs and cured.** A tap that lowered a sheet dropped it to its closed end for a frame in WebKit, and it glided up
from there. WebKit starts a smooth scroll from 0 where the scroller's `overflow` has just changed, and my first cure
of B5 changed it between a mouse and a finger. Nothing changes it now, and `set · and back down again` films it.

In WebKit one press in six on a sheet still sliding in was lost: the hold on the slide
took effect a frame late, and the row moved 28 px between the press and its release. It holds at once now, and 12 of 12
presses land (`twice.mjs`).

In long WebKit runs a few cells time out loading their page, on the base too; alone, they pass.

## Patches

| patch | sha256 | bytes | cut | applies on |
|---|---|---|---|---|
| `cure.patch` | `383b36a4151de48e05da75b8e445d0b7d6fe644a30aef95b1da985c791442912` | 421,896 | 12-30 03:29 | `release/11.5.0` at `ef67abfac`, docs left out, with overlay-1200's `cure-on-1150.patch` (12-24 11:52:19). The branch's head on 12-30 was `42ccd63b3`; it changes no file this patch does |
| `cure-on-ahead.patch` | `a661cdf9d6de74c38514f492393d3893b17ab651af206afe20ca95497b612bb4` | 421,907 | 12-30 03:29 | `release/12.0.0` at `5d01bf65a`, its head on 12-30 |
| `rows/0-overlay-tree.patch` | `b9ced3cd3a47e55ab642fc110aed4977ae338ab36a54a448842e57651a18f4f5` | 7,616 | 12-30 03:29 | the same as `cure.patch`, in this order |
| `rows/1-scroller.patch` | `311c376a5e7cb2039968d20b11710c1a20e39e23c88d5edb9cfe8f911a17c99c` | 407,522 | 12-30 03:29 |  |
| `rows/2-callers.patch` | `4e40455f7af41e842d0ae7ee61afacca0443525b59e7089a9d98fa61912f5d84` | 6,758 | 12-30 03:29 |  |

`witness/rows.sh` cuts the rows and proves they add up to `cure.patch`. `witness/import.sh <commit> <branch>` takes a commit of the branch into the tree's git, and
`witness/on12.sh` lays the lane on it.

**The rows are three and not one a row.** Row 0 is its own. The rest is one component written once: the stops, the
drag, the throw and the page's swipe are the same scroller, and a patch that held one of them would not
build. Row 0 holds the overlay's tree and the moved layer. `1-scroller` is the library and its tests; `2-callers` is the demo and the fixtures that say `end`.

**On release/12.0.0 the lane lands with no conflict.** names, scroll, corners, overlay and paths are on it already. Git merges eight files that both changed, and
the types, the 508 Sheet, Dialog and shared units and the 88 shadow-root cells pass there.

**The three lanes after it, in this order, each laid with `git apply --3way`** (`witness/after.sh`):

| lane | its `cure-on-ahead.patch` | over this lane |
|---|---|---|
| material-1200 | 12-29 12:06:24, `fa2a0f1e5989`, 80 files | clean |
| restraint-1200 | 12-30 02:45:00, `b36388c56b43`, 131 files | clean, but for `CHANGELOG.md:44`, where its section meets material's. Keep both: restraint's text is its own `CHANGELOG-12.0.0.md` |
| tile-1200 | 12-30 01:09:07, `5b34b7300cdc`, 47 files | three files meet restraint's cut of 02:45, which is newer than tile's: `card/styles.css`, `toggle-group/styles.css` and `glass/control-surfaces.css` |

None of the conflicts is with this lane, and none of the three files is one it changes. tile's cut of 12-29 23:56 lay clean over restraint's of 20:47, so tile has to be cut
once more on restraint's last (its `tools/onto.sh`, then `tools/cut.py`). Until then, settle the three so:

- `card/styles.css`: a Card is never an option in tile's cut, so its side stands and restraint's block, press and all, goes.
- `toggle-group/styles.css`: tile's ink and rim (`--_item-tone`), with restraint's `--_press: 10%` and its press rule, which keeps the tint and lays a layer over it. tile's 8 % step on a press goes.
- `glass/control-surfaces.css`: tile's `--_item-ink` and rims, with restraint's `isolation`, its `--_press` and the `::after` press layer. tile's 14 % fill on a press goes.

`CHANGELOG-12.0.0.md` and `MIGRATION-12.0.0.md` are the sections to paste in, in the same commit as the
patch.

## Bytes

The witness page, unminified, gzip at 9. On the base: script 551,209 to 542,463 (-8,746), stylesheet 68,695 to 69,138 (+443), before the last nine lines of source. On the branch, with them: script
551,098 to 542,493 (-8,605), stylesheet 51,975 to 52,489 (+514).
A library build wasn't made here.

## Units and types

- Round 4: the types are clean and 508 Sheet, Dialog and shared units pass, on the base and on the branch (`readings/units-types-r4-last.txt`; on the bare base the tests' check gives the two `FourierField` lines below). The wider
  set below is round 3's, on the lanes then ahead, and wasn't run again.
- Types in round 3: clean, source and tests, on the stack (`readings/types-ahead3.txt` is empty). On the bare base the tests' check gives two lines, both in
  `FourierField.smoke.test.ts`, for a package path that needs `dist/`; this patch doesn't touch that file.
- Units (`tests/components`, `tests/composables/motion`, `tests/styles`, `tests/gates`, `public-surface`) on the
  stack: 3,272 pass and 38 fail. The same 38 fail on the stack without this lane, name for name
  (`readings/unit-ahead3.log`, which has 31, with `public-surface`'s seven read by themselves; `unit-ahead-base2.log`). They read `docs/`,
  `dist/` or `dist-demo/`, which this tree leaves out, so the landing has to run them. 
- Seven of the drag engine's test files are deleted with it. `sheet-ladder.test.ts` and `sheet-scroller.test.ts` are new,
  and the second holds B1, B4, B5, B8, C1, C5, D2, D3 and the second finger.

## The census

Taken again on 2026-12-29 by `witness/census.sh` over the refs in `witness/refs.txt`; every line is in
`readings/census-r3.txt`. `witness/sites.py` checks each place `SITES.md` names: 64 places, none wrong, read again 12-30 at 03:55, with atlas's `u/o95-r13-latch-atlas` and sci-report's
`u/school-grades-p3`. The hashes below are round 3's; `SITES.md` has the last ones.

| site, ref | sheets | `right` or `left` to change | more |
|---|---|---|---|
| atlas `u/o95-r13-atlas` b8f85a55 | FilterPanel, EntityDetail, DataViewerRoute, DataDialog, GlossaryDialog, DockMenu, VizAppendixDock | 3 | two tests read glass's private names |
| sci-report `u/school-grades-sci` 3795c0459, `u/o95-r13-sci` 13e18c671 | two SheetHosts | 1 | `containWheel` on both has nothing left to do |
| value.js `val-431` 8d68b2a4f | VersionHistoryDrawer | 1 | |
| keyframes.js `kf662` d1265c38 | ControlsPaneWrapper | 1, and two types | `useStageReserve` reads the size and a floor that are gone |
| daraksha `origin/master` 33b37e7 | PickerDrawer, Leaf | 1 | right-to-left pages; a colour field in a sheet that now drags |
| gaggle `site-r-w6` 718052e1, `tranche-c` a5a50f3f | five in `src`, nine in prototypes | 4, and 7 in prototypes | `fitSheet` may go |
| Home Assistant `master` a5e39f9bc | `tiles/sheet.ts` | 0; its side sheet went on 29 December | LF-16; `ladderOf` adds the plate's height to the list's content (`:214`) |
| speedtest `glass-10.1` 4af04ba0 | ResultDetailSheet, DashboardMapControls | 1 | |
| parkway `npig/v3` cc8e18a | two drawers, the phone sheet, three dialogs | 2 | `useSheetGesture.ts` would block the scroller; `useOcclusion` hears no detent change |
| fourier, slides, invitation | none | 0 | |

Three lines the plan lists for `side` are not a Sheet's and don't change: atlas `Dock.vue:355` (a list), value.js
`ConsoleRail.vue:84` and fourier `PaperTocDrawer.vue:138-160` (Tooltips). gregg has sheets in built files only. The
wedding tracker's source is closed to this seat; the wedding desk has to read it.

## The witnesses, for part 2

From `witness/`, with the tree at the commit to be read. Each run opens one headless browser through the guard.

| command | cells | what they hold |
|---|---|---|
| `./build.sh <name> -` | | the page, from the tree as it stands |
| `guarded --timeout 45 -- node round3.mjs chromium --build=<name>` | 112 | round 2's six faults: keys, `scroll`, frames of both origins, the wheel, the ✕ of a side and a top sheet frame by frame, and what is animated between two stops (G-2). 75 in WebKit |
| `guarded --timeout 25 -- node round2.mjs chromium --build=<name>` | 77 | round 1's nine faults, in light, dark and Reduce Motion, with atlas's filter sheet from its own boxes and rules. 69 in WebKit |
| `guarded --timeout 60 -- node sheet.mjs chromium --build=<name>` | 411 | `round4.mjs`'s 309 (frost, a page's scroll, a field in a closed root, flicks), and the rows of the table above, light and dark, 390 and 1440, touch and mouse, motion full and reduced (G-2, G-5), in reka's Dialog with its focus trap and scroll lock, live and modal |
| `guarded --exclusive webkit --timeout 15 -- node sheet.mjs webkit --build=<name>` | 93 | the same less the cells that need a real scrolling touch, which Playwright's WebKit can't send. There a finger is its events round a scripted scroll |
| `../witness-overlay/run.sh <name> <engine>` | 331 | overlay-1200's contract, on pages whose sheets say `side="end"` |
| `guarded ... -- node ../witness-overlay/tree.mjs <engine> --build=<name>` | 48 | row 0 |
| `guarded ... -- node look.mjs chromium --build=<name>` | 10 | stills. `readings/look/phone.png` sets the base beside the patch |

`./r4last.sh <name>` runs the Chromium set. In WebKit, `./r4wk.sh <name>` runs round 4's cells in four parts and `./r4owed.sh` the rest, each under 13 minutes.
`node command.mjs chromium --build=<name>` reads the Command in a Sheet, 7 cells, and is red until CommandList is cured.

If part 2's dock changes `useDockExtent` or writes `--dock-reach-*`, run `lift` and `reach` first.

## For the landing, on a built package or a site

- `gate:exits`, all four parts, the release battery, `.published-roster` and `DESIGN.md`'s tables (this tree has no `dist/`).
- **A phone, by hand.** No engine here sends a real finger to WebKit. On an iPhone: a slow drag, a flick up and down, a
  quick flick from rest, a page's smooth `scrollIntoView` in the sheet, a flick past the last detent (the Safari fault before 27.3), a pull on a list at its top, a field with the
  keyboard up, a second finger resting on the page while the sheet is dragged, and a drag that begins in a frame of another origin
  and is held still half-way (in Safari before 26.2, which has no `scrollend`, the sheet may take that for a rest).
- atlas built on the package: the filters and a detail at 390, with `at-rest.ts` as its letter has it.
- keyframes.js built on it: the landscape rail, the one sheet with detents on a side edge.
- Home Assistant's kit: a sheet in a card's shadow root, held open while an act is in flight.
- daraksha at 390: the picker pulled down from its head and from the frame, and its field dragged.
- parkway: the phone sheet with `useSheetGesture` gone, and the map's refit at each detent.
- sci-report at 390: the place sheet, and its lower button under a finger.
