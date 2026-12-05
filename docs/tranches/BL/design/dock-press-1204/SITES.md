# A dock trigger opened by touch lets go of its press, from glass-ui 11.2.0-rc.5 and 11.1.5

One note per site with a dock. Each says whether that site's docks showed the fault, on which
releases, and what changes. The fault and the fix are the same everywhere:

- **The fault.** On a touch screen, a dock trigger that opens its menu or list as the finger
  lands (every `DockTrigger` for a menu or a select) did not get the tap's click back. Since
  11.1.2 the menu lays a clear layer over the page on touch, and the click lands on that layer
  (Chromium) or is never sent (Playwright's WebKit; Safari itself wasn't run). The dock kept
  that press as unfinished. The next time the dock folded, with no press on the dock in
  between, it treated the fold as one made under the finger and kept the trigger drawn at full
  strength, and pressable, beside the folded dock until the next press on the dock. A pick that
  folds the dock, a scroll that folds it, its idle wait or a press outside all set it off.
- **Also fixed, older.** Two mouse cases go back to 6.0.0. A press on a dock control, dragged
  off the dock and released there, did the same on the next fold. And a press on a control
  that folds the dock as the button goes down, dragged off and released there, left that
  control held, and the dock's other seats dead to a press when it reopened, until the next
  press on the dock.
- **The fix.** A dock keeps a pressed control drawn through a fold only when the dock folds
  while that press is still down. It lets the control go at the press's click or cancel, or as
  soon as the press lifts off the dock. A press that folds the dock under the finger and lifts
  on the dock still keeps its control drawn and live until its click, as before.
- **Not affected.** A dock that never folds; a control in a dock's `#persistent` or
  `#persistent-end` seats (the dock never holds those through a fold); a menu trigger that
  opens on the tap's click, such as a Popover trigger or a plain `DropdownMenuTrigger` (the
  click reaches the trigger before any layer is laid); anything opened from the keyboard.

## fourier-analysis

Hi fourier,

Thanks for the trace on the Sections trigger. It was exact: the opening tap's click lands on
the menu's clear layer, and the dock never heard the press end. That layer came in 11.1.2, so
11.1.0, which you're on, never shows it, and 11.1.2, 11.1.3 and 11.1.4 all do.

- **The app dock.** Tap the seal, tap Sections, tap a section: from 11.1.2 the trigger stayed
  drawn beside the folded seal until your next press on the dock. You measured it 70 px past
  the seal's right edge at 390 wide and wholly clear of it at 844 by 390. I built a page with
  your dock's shape (Home, Sections, the rule, About, the theme seat and the seal) on glass's
  own source. On it the trigger stayed drawn and pressable 84 to 110 px past the seal on every
  section, at 390 by 844 and 844 by 390, with and without Reduce Motion, in Chromium and in
  Playwright's WebKit, on 11.2.0's head and on 11.1.2's. With the fix it never does. Opening
  the menu from the keyboard was always fine. The account menu at desk width is the same kind
  of trigger and gets the same fix.
- **The plot tools dock** on Equation, in its folded form: Plot layers is the same kind of
  trigger in a dock that folds, so after a touch opens it, the next fold would leave the
  trigger drawn the same way. I didn't run that dock; the same fix covers it.
- **The animation and editor controls** never fold, so they never showed it.

There's nothing to change on your side. For PR #39, the fix is in 11.2.0-rc.5, and I've cut
it for an 11.1.5 as well, so you can stay on 11.1.x: move the pin from 11.1.4 to 11.1.5 when
it's out. Once it's on the site, could you run your repro once more at 390 and at 844 by 390
and tell me whether the trigger lets go?

Thanks,
Mike

## value.js

Hi value.js,

Thanks for finding this one and for the trace through the click guard. Your reading was right,
and I took your first fix, with one change: the dock ends the press when the finger lifts, not
when the click lands outside it. In Playwright's WebKit the opening tap sends no click at all,
and neither does a pick from a touch-opened list, so ending on the click alone still left a
list trigger standing there. A press that lifts off the dock now lets its control go at once,
too.

- **Your dock on a desk** folds, so on a tablet-width touch screen the view list and the
  profile menus could leave their trigger standing beside it after a touch, on 11.1.2 and
  later. You're on 11.1.0, so you haven't seen it there yet; rc.5 and 11.1.5 carry the fix.
- **On a phone** your dock never folds, and the phone menu never showed it.

Your two smaller readings, whose they are (I haven't changed either here):

1. **The Home glyph and a sliver of the Gallery glyph inside the seal under Reduce Motion.**
   That's glass's. Under Reduce Motion a fold lands the box at the seal's size at once and
   cross-fades the two faces inside it, so for the length of the fade the open run's first
   seats show inside the seal while the mark comes in. On my copy of fourier's dock, Home and
   the section glyph stayed inside the seal for about 145 ms, fading out as the mark faded in.
   The dock's reduced-motion fade that rc.5 carries already reaches it: with that fade, neither
   glyph is inside the seal on any frame of the fold. So it goes away with rc.5, and 11.1.x
   keeps it.
2. **A route change swaps the page with no fade under Reduce Motion.** Also glass's. fourier's
   router hands every route change to glass's `routeTransition`, and glass's
   `startViewTransition` runs the swap bare when Reduce Motion is on, by design: it takes the
   same path as a browser without view transitions. Under Reduce Motion it should still fade
   and only leave out the movement. I've passed it to the reduced-motion work that follows
   rc.5; I'll tell you which release carries it once that's set.

Thanks,
Mike

## keyframes.js

Hi keyframes,

- **The chrome dock** folds until a hover or a press opens it. Its scene list, its menu and the
  @mbabb menu, opened by touch, could leave their trigger standing beside the folded dock on
  11.1.2 and later. You're on 11.1.0, so you haven't seen it there yet.
- **The transport dock** on a desk folds too, so its channel list could do the same on a touch
  screen. On a phone it never folds.
- **The ribbon bar and the timeline** never fold.

rc.5 and 11.1.5 carry the fix; there's nothing to change on your side.

Thanks,
Mike

## atlas

Hi atlas,

Nothing to see on your line. You're on rc.3 and moving to rc.4, and both have the fault, but
none of your docks that fold seats a touch-opened menu or list where it could be held:

- the figure's reading dock, which folds on a phone, opens Download as a glass menu that opens
  on the tap's click, so the click reaches the dock before the menu's layer is laid;
- the figure dock keeps its dials, the scene's period list among them, in its persistent
  region, which the dock never holds through a fold, and the full controls row never folds;
- the page rail's dashboards and saved views sit in its persistent ends.

A mouse press dragged off a figure's dock and released, followed by its fold, could leave that
control drawn beside it; that's fixed in rc.5 too.

Thanks,
Mike

## Home Assistant

Hi,

Your shell dock has no menu or list in it, and the day's menu sits on its card and opens on the
tap's click, so the touch fault never reached you on 11.1.4. The older mouse case does reach
the shell dock on a desk: a press on a seat, dragged off the dock and released there, would
keep that seat drawn beside the folded dock after the next scroll fold or idle fold, until the
next press on it. rc.5 and 11.1.5 fix that as well, with nothing to change on your side.

Thanks,
Mike

## daraksha

Hi daraksha,

None of your docks seats a menu or a list trigger; the credits card opens as a popover, on the
tap's click. You're on 11.0.2, which is before the touch fault. The older mouse case, a press
dragged off a dock control and released before the dock folds, is fixed in rc.5 and 11.1.5.

Thanks,
Mike

## gaggle

Hi gaggle,

Your views dock on the dashboard opens Filters as a popover, which opens on the tap's click, so
it never showed this. Nothing changes for you.

Thanks,
Mike

## The tracker

Hi,

All three of the tracker's docks, the two in the header and the filter dock, are set never to
fold, so the tracker never showed this on 11.1.3. Nothing changes.

Thanks,
Mike

## The invitation

Hi,

The site dock folds, but it holds no menu or list, and the day and night and song dock never
folds, so the invitation never showed the touch fault on 11.1.3. The older mouse case could
reach the site dock on a desk: a press on a card's seat, dragged off the dock and released
there, would keep that seat drawn beside the folded dock until the next press on it. rc.5 and
11.1.5 fix that, with nothing to change on your side.

Thanks,
Mike
