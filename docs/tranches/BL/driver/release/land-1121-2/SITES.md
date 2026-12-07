# 11.2.1 letters, part two: the dock's capsule and the dock's fixes

For the orchestrator. 11.2.1 is published on `latest` (2026-12-07), so these can go, with the first landing's
letters for the same sites (`../land-1121/SITES.md`). Where a site's first
letter has not gone yet, send the two together; each letter here also stands alone. Each
site's session gets "To every site" first, then its own letter. Inside a letter, headings are
`###` or bold run-ins, so a split at `## ` keeps each letter whole.

Gathered from the capsule lane's and the dock lane's site notes, merged one letter a site, with
the landing's corrections put in:
- Home Assistant's People sheet: once the faces move into the capsule, the house's own
  `collapse()` folds the dock under the open sheet, so the sheet's focus return finds a hidden,
  inert seat and drops to the page. The letter gives the two ways out.
- The invitation's figures (the all-JS cap, the eight seats on one plate, the wait) are as
  the ruling read them. Read them again from refine's head at the hour the letter goes, and
  change the letter where they moved.
- The press between seats is narrowed: a press that can start a drag or a text selection
  keeps it, and a press in the capsule's padding still takes focus to the page.
- A capsule seat pressed as the dock folds keeps its click while it stays under the pointer,
  as in 11.2.0 (the landing's own fix). While a hover is still opening the dock, a press where
  the pointer rested reaches no capsule seat, so its click is dropped, as a run seat's is, and
  a menu or select in the capsule stays shut; a press after the pointer moves lands. The
  letters say both, and say it of the capsule only: a menu or select seat in the run still
  opens on that press, as in 11.2.0, and goes to the tenth dock pass.
- The corner line in the invitation's letter is narrowed to what the paint reads hold: it
  no longer says a rounded or card dock's corners don't jump for a frame. It says the
  capsule buds from the corner the folded dock shows, and that a small step at the corners
  and a faint line where the capsule parts are still there. On a rounded or card dock, a
  site's own corner on `.glass-dock` outranks glass's, so the invitation's 999px still
  rounds the folded dock's faint shadow; the letter says to drop the rule there.
- The byte figures are the landing's, measured on the library build of the head against
  release/11.2.1 before this landing.

## To every site

Session: every site's, before its own letter.

Hi all,

11.2.1 also carries a set of dock fixes, and a change to the dock's capsule. Nothing in them
renames or removes anything you import, and most of it you'll only notice if you look for it.
One change makes some controls taller on touch screens, and I've called it out under each
site that has them.

### What every dock does now

- **A finger resting on the dock keeps it open.** Until now, a finger held still on a dock
  button for a few seconds let the dock fold under it, because only a hovering mouse counted
  as someone using it. Now a finger held down counts too. Once it lifts, the dock behaves as
  it does after any tap: it stays open until you tap somewhere else.
- **Pressing into an embed folds the dock.** On a phone, a tap on a map, a video or any other
  embedded frame now folds an open dock, the same as a tap anywhere else outside it. Before,
  the frame swallowed the tap and the dock stayed open over it. A dock that opens on a click
  now folds after a mouse click into a frame too. A dock that opens on hover still folds when
  the mouse leaves it. Frames inside a shadow root count the same as any other.
- **Clicking between dock buttons leaves focus where it was.** A click on the dock's
  background between two buttons used to put focus on the whole row, so the next key press
  drew a ring around all of it. Now that click moves focus nowhere, and nothing gets ringed.
  A click that can start something else still starts it: a drag from something you made
  draggable, a text selection where your page lets the reader select, and the caret in text
  you edit inside a dock. Only the main button is held back, so a middle click keeps its
  autoscroll where the system has one. Each button still shows its own ring, and someone on
  a keyboard still sees a ring on the row when nothing in it can take focus. One spot isn't
  covered yet: a click in the capsule's padding, between its edge and its buttons, still
  takes focus off whatever had it.
- **Dock separators have round ends,** like every other corner in the dock. The bar is 1px
  wide, so you'll see it on a high-density screen more than on a 1x monitor.
- **On touch screens, tab-shaped dock buttons, layer tabs and a dock-sized theme toggle are
  44px,** the same as every other dock control. They were 38px, 28px and 40px. A dock made
  only of tab buttons gets up to 6px taller on a phone; one that also holds icon buttons
  doesn't grow, since those are 44px already. A layer switcher grows 16px across and 16px
  for each tab in it. I read docks at 360, 390 and 430px wide, and a row that no longer fits
  still scrolls with its faded edge, so nothing is cut off without a way to reach it.
- **`data-reserve` only affects an element that holds a dock.** If you used the attribute
  anywhere else, presses there work normally again. None of your sites use it that way today.
- **A `LabeledSwitch` no longer reads its label's text as it appears,** which laid out the
  page while it mounted. Screen readers hear the same name as before.

### The capsule

If a dock puts seats in its `#capsule` slot, they are hidden while the dock is folded now. The
folded dock keeps no room for them, and they're out of the Tab order and out of what a screen
reader hears. When the dock opens, the capsule buds out of its trailing end into a pill of its
own, and when it folds, the capsule runs back, merges in and hides. With Reduce Motion on, its
seats fade in where they land and out where they stood. A glass popover, menu or tooltip
opened from a capsule seat closes as the dock folds, and focus on a capsule seat moves to the
folded face first. A capsule seat pressed as the dock folds still gets its click if the press
lifts while the seat is under the pointer, as it does today. While a hover is still opening
the dock, a press where the mouse was resting reaches none of the capsule's seats, so nobody
presses a seat they couldn't see yet, and a menu or select in the capsule doesn't open on it.
Once the mouse moves, a press lands on the seat under it. The capsule takes any number of
seats. A dock with a capsule needs a folded face of its own, a `collapsed` face or a
persistent seat, since the capsule no longer counts as one. Only the invitation and Home
Assistant use or plan a capsule, and their letters say more.

### For anyone with a vertical dock

atlas found two things while hosting one. Neither is in this release:
- Glass sizes a vertical dock's width to each posture on its own, so a rail that is 44px
  folded and 72px open changes width in a single frame, unless your page animates the width
  itself on `--dock-expand-t`. That jump is mine to fix, and it's on my list.
- A `translate` driven by `--dock-expand-t` goes wrong on the close, because glass measures
  where the dock lands with the open translate still applied. Keep translates off that
  property for now.

Thanks,
Mike

## The invitation

Session: none named; the owner routes it.

Hi,

The fission you asked for is in 11.2.1. Here's how `#capsule` works now:
- **Folded,** the capsule is gone from the dock. The dock keeps no room for it, and day and
  night and the song are hidden, out of the Tab order and out of what a screen reader hears.
  The folded dock is your card on top and nothing else.
- **On open,** the capsule buds out of the dock's right end into its own little pill, half a
  rem off the cards: its corners round, the gap opens, and the two seats come in as it parts.
- **On fold,** it runs back the same way, merges into the dock and hides. A fold that turns
  into an open halfway carries on from where the dock is, with no jump.
- **With Reduce Motion on,** the two seats fade in where they land and fade out where they
  stood, without travelling.
- **A centred dock** stays centred through all of it. You don't need a reserve or a
  hold-still seat.
- **A press on day and night or the song** that the dock folds under still gets its click
  when it lifts before the seat moves away, as it does today. While a hover is still opening
  the dock, a press where the mouse was resting does nothing to either, as on the card seats,
  so a quick press at the folded dock's right end doesn't switch the theme or open the song.
  Once the mouse moves, a press lands where you aim it.

Today refine's dock has all eight seats on one plate. Please move day and night and the song
back into the capsule:

```vue
<GlassDock
    ref="dock"
    fit-content
    collapse="open"
    :expand-on="coarse ? 'press' : 'hover'"
    backdrop-mode="static"
    shape="pill"
    aria-label="Cards, day and night, and the song"
    :collapsed-label="`Open the dock. On top: ${top.word}`"
>
    <!-- the seat pill and the six card seats, as they are -->

    <template #capsule>
        <DarkModeToggle data-glass-dock-seat size="dock" class="theme-seat" :aria-label="label" />
        <DockControl class="song-seat" ...><!-- as it is --></DockControl>
    </template>

    <template #collapsed><!-- the card on top, as it is --></template>
</GlassDock>
```

1. Bump `@mkbabb/glass-ui` to 11.2.1.
2. Move the `DarkModeToggle` and the song's `DockControl` out of the run and into
   `<template #capsule>`, as above. Delete the `DockSeparator` in front of them, and its
   import if nothing else uses it: the gap between the dock and the capsule does that job
   now.
3. Keep the dock centred as refine has it: `.cards-seat` as a centring flex row,
   `margin-inline: 0` on `.cards-seat > .glass-dock`, and no `openW`, `ResizeObserver` or
   `:style` reserve.
4. Keep `#collapsed`. A dock with a capsule needs a folded face of its own, since the capsule
   is no longer part of it, and your card-on-top face is that face.
5. Leave `onDockClick` on the `<nav>` as it is. A press on the switch or the song is still a
   press inside the dock, so it never folds or moves the dock.
6. The song's popover needs one small addition. It's the browser's own popover
   (`popovertarget="song-links"`), so glass can't see it, and nothing holds the dock open
   while it's up. On a mouse, once the pointer leaves the dock for the popover, the dock
   folds after its wait (on 11.2.1, half the time the visitor spent in it, from 0.4 to 6
   seconds) and the popover is left standing over a seat that's now hidden. The same happens
   today with the song in the run. Please pick one of these:
   - hold the dock open while the popover is up: on the popover's `toggle` event, call
     `dock.value?.keepOpen()` when it opens and `dock.value?.release()` when it closes;
   - or close it when the dock folds: watch the dock's `expanded` and call `hidePopover()`
     on `#song-links` when it turns false.
   I'd take the first: the visitor is still choosing a link, so the dock should stay put.
   glass's own popovers, menus and tooltips on a capsule seat close by themselves when the
   dock folds, so this is only for the browser's popover.
7. Run `scripts/check-public.mjs`. I measured glass's own build: against 11.2.0, 11.2.1
   adds about 1.2 KB gzipped to the dock's script and about 0.3 KB to its CSS. The capsule's
   part of that is about 0.2 KB of script and 0.15 KB of CSS; the new wait and the Reduce
   Motion fixes are about 0.7 KB of script, and the other dock fixes about 0.3 KB. Your cap
   is 209.9 KB, so please check where the all-JS figure lands after the bump, and whether
   your dock chunk moves by about that much; taking out the separator gives a little back.
   If it doesn't fit, the raise is for glass's code, not the site's.

Focus works like this now: if a visitor's focus is on day and night or the song when the
dock folds, it moves to the folded face (your card on top) before the capsule hides. Escape
on either one folds the dock and puts focus there too. You can also delete the note in
`design/owner-2026-12-06-2128/GLASS-CAPSULE.md` that says not to hide `.dock-capsule` with
site CSS: glass hides it now.

**The capsule keeps its own corners.** Your `border-radius: 999px` on `.glass-dock` used to
spill onto the dock's plates, and the engine shrank every corner of a plate to fit it, so the
end beside the capsule came out square. Now both plates use the dock's own corner, at rest,
folded and all the way through the fold and the open, and your 999px stays on the outer box.
You can keep the rule or drop it; the capsule looks right either way. If you set the dock to
the rounded or card shape, the capsule buds from the corner the folded dock shows; there, drop
the rule, since it still rounds the folded dock's faint shadow past that corner. Its corners
still step a little on the first frame of an open and the last frame of a fold, and a faint
line shows where the capsule parts; neither is fixed in this release. A row scrolled away
from its start still snaps its leading corner once as the fold begins and once as the open
ends. It did that before this release too, on every shape, and that fix belongs
with the dock redesign in 11.3.0.

Thanks,
Mike

## The wedding tracker

Session: none named; the owner routes it.

Hi,

Only the dock changes in "To every site" reach the tracker. Two to look at on a phone: a tap
on an embedded map or frame now folds an open dock, and tab-shaped dock buttons are 44px on
a touch screen, up from 38. If a dock on the tracker ever puts seats in `#capsule`, they hide
while it is folded, and its corners follow the dock's own shape whatever you set on
`.glass-dock`.

Thanks,
Mike

## Home Assistant

Session: Home Assistant's.

Hi,

The capsule you asked for, hidden while the dock is folded, parting on open and fusing back
on close, is in 11.2.1. It takes any number of seats. Here's what it does:
- **Folded,** the capsule is gone from the dock. The dock keeps no room for it, and its seats
  are hidden, out of the Tab order and out of what a screen reader hears. Your folded face
  (`foldedFace`) is the whole folded dock.
- **On open,** the capsule buds out of the dock's trailing end into a pill of its own, half a
  rem off the page seats, and its seats come in as it parts. On fold it runs back the same
  way, merges into the dock and hides. A fold that turns into an open halfway carries on
  from where the dock is.
- **With Reduce Motion on,** the seats fade in where they land and fade out where they stood.
- **A glass popover, menu or tooltip** opened from a capsule seat closes when the dock folds,
  including when your own `collapse()` folds it on a scroll or after the idle. Focus on a
  capsule seat, or inside what it opened, moves to the folded face first.
- **A capsule seat that is mid-press** when your `collapse()` folds the dock still gets its
  click if the press lifts before the seat moves from under it, as it does today. While a
  hover is still opening the dock, a press where the mouse was resting reaches no capsule
  seat, as on your page seats, and once the mouse moves a press lands where it's aimed.

**Your People sheet needs one change once the faces move.** The sheet is your own, so glass
doesn't close it on a fold, and it hands focus back to the face that opened it when it
closes. Your dock folds itself with `collapse()`, on a scroll down and on its idle, and it
can do that while the sheet is up. Once the faces are in the capsule, that fold hides the
face and makes it inert, so when the sheet closes its focus return finds nothing it can
focus and drops to the page's body. Please pick one of these:
- hold your fold rule while the sheet is up: skip the `collapse()` in `dock_fold.ts` while
  the sheet is open, and let it run again once the sheet closes;
- or return focus to the folded face when the sheet closes on a folded dock: if the dock's
  `expanded` is false, focus the folded face instead of the face seat.
I'd take the first, since someone choosing a person is still using the dock.

When you're ready, the faces and the gear can move from `persistent-end` into `capsule`:

```ts
h(GlassDock as Component, { /* as it is */ }, {
    default: () => seats(worded),
    collapsed: () => foldedFace(foldedPath(), alert.value),
    capsule: () => end(phone)
})
```

1. Bump `@mkbabb/glass-ui` to 11.2.1.
2. In `end()`, drop the `DockSeparator` at the front, and its import if nothing else uses it.
   The gap between the dock and the capsule does that job now.
3. Keep `collapsed`. A dock with a capsule needs a folded face of its own, and yours is that
   face.
4. On a phone, please keep the faces in one seat, the stack of two you have now. The capsule
   keeps every seat whole, and when the run and the capsule outgrow the open dock, the run
   gives way and scrolls in what's left. I measured six people, each an `Avatar` in its own
   seat, at 390 px with a finger: the capsule takes 310 px, and the run is left a 56 px
   window that shows no whole page seat. At 1440 the same six fit with room to spare (the
   open dock is 646 px). With three seats at 390 the run keeps a 206 px window, about two
   seats. So one seat per person is fine on a computer, and on a phone the stack keeps the
   five page seats whole, as it does today.
5. Check your arrow keys (`dock_keys.ts`). When every child of the run and the capsule is a
   declared seat (`data-glass-dock-seat`), glass treats the dock and its capsule as one
   toolbar with one Tab stop, and the arrow keys cross the gap. Your own `rove` may now move
   focus a second time on the same key, so it may be able to go.
6. The mouse rule in `dock_fold.ts` that leaves the faces alone (it looks for
   `.dock-persistent` on the event's path) still finds them when the dock is open: the
   capsule's region keeps that class (`.dock-persistent.dock-capsule`). Folded, the capsule
   is hidden and takes no pointer, so a mouse over that end of the folded dock is over the
   folded face, and the dock opens as it does from any other part of it.
7. If any page has no residents and no gear, `end()` returns nothing, so leave the `capsule`
   slot out there, or the dock keeps an empty capsule.

The rest of the dock changes are in "To every site". If your phone layouts have tab-shaped
dock buttons, please look at them between 360 and 430px wide after the taller targets.

Thanks,
Mike

## atlas

Session: atlas's.

Hi atlas,

A few more dock changes in 11.2.1 reach atlas.

- **The capsule is hidden while the dock is folded.** Seats in a dock's `#capsule` slot are
  hidden on the folded dock now: it keeps no room for them, and they're out of the Tab order
  and the accessibility tree. When the dock opens, the capsule buds out of its trailing end
  into a pill of its own, and when it folds, the capsule merges back in and hides. Before,
  its seats stayed on the folded face beside the summary. None of atlas's docks put anything
  in `#capsule`, so nothing on atlas changes. Your figure dock's `#persistent` seats stay on
  its folded face as they do today, and `data-persistent` is still set for them. If you ever
  move a seat into `#capsule`, give that dock a folded face of its own (a `collapsed` face or
  a persistent seat), since the capsule no longer counts as one.
- **Separators** in the dock foot and the stepper have round ends now.
- **The pager's end dot** from your note is fixed: on a bare rail whose parent squeezes it,
  the active dot at either end draws whole instead of half. If you still have the page where
  you first saw it cut, I'd be glad to hear that it looks right there.
- Thank you for the two vertical dock notes; they're in "To every site" for the others, and
  the width jump is on my list.

Thanks,
Mike

## daraksha

Session: daraksha's.

Hi daraksha,

Three of 11.2.1's dock changes reach you:
- Your tab seats in the scripture docks (the head dock, the phrase tray and the text seat)
  become 44px tall on phones, up from 38. Please check the phrase tray at 390, where it is
  tightest.
- The site dock's separator has round ends now.
- The embed slice is a frame, so on a phone a tap inside it now folds an open dock. If you'd
  rather the dock stay open while someone works in the embed, take a hold on the dock while
  the embed has focus. Tell me if you do, and I'll make sure that path keeps working.

Thanks,
Mike

## value.js

Session: value.js's.

Hi value.js,

Two small dock changes in 11.2.1 reach you:
- The separators in the dock, the action bar layer and the slug editor have round ends now.
- A smoke spec of yours (`e2e/smoke/c60s-space-pages.spec.ts`, line 142) mentions the old
  bare `[data-reserve]` rule in a comment. The rule now only matches an element that holds a
  dock, so that comment is out of date whenever you next touch the file.

Thanks,
Mike

## keyframes

Session: keyframes's.

Hi keyframes,

Two dock changes in 11.2.1 reach you:
- The separators in the chrome dock, the ribbon bar and the keyframe timeline have round ends
  now.
- The ribbon bar's tab button is 44px tall on a touch screen, whether or not it sits inside a
  dock. Could you look at the ribbon on a phone and tell me if the extra height crowds
  anything?

Thanks,
Mike

## fourier

Session: fourier's.

Hi fourier,

From 11.2.1's dock changes:
- The separators in the app dock and the editor controls dock have round ends now.
- The play button on `/equation` is glass's `Button` at `size="md"`, which is 40px with a
  mouse and 44px on touch. If you want it 44px on a desktop too, `size="lg"` does that.
  Someone also saw a lighter centre on it at 390 in light mode; I haven't looked at that yet,
  and I'll let you know what I find.

Thanks,
Mike

## gaggle

Session: gaggle's.

Hi gaggle,

Only the dock changes in "To every site" reach gaggle. If your phone layouts have tab-shaped
dock buttons, please look at them between 360 and 430px wide after the taller targets.

Thanks,
Mike
