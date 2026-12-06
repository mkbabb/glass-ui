# How long a dock waits before it folds, from glass-ui 11.2.0-rc.5

One note per site with a dock. Each says what that site's docks do on rc.5 against the
release it has today. The rule is the same everywhere:

- When the pointer and keyboard focus leave a dock that folds, it waits half the time they
  spent inside it since it last opened, at least 0.4 s and at most 6 s, then folds. A pass
  across a dock folds it about 0.4 s after the pointer leaves, and a reader who has worked
  in it for 12 s or more still finds it waiting 6 s.
- Coming back within the wait cancels it, and the time inside adds up across returns. Focus
  from the keyboard in a menu or popover the dock opened counts as time inside.
- A pointer resting on the dock holds it open, as before. Keyboard focus resting in it, or in
  a menu or popover it opened, now holds it open the same way, and the wait starts when
  focus leaves. Focus counts as the keyboard's when the reader's last press was a key, not
  a click or a tap, so a field they're typing in holds the dock too. After a click it
  doesn't count: not the focus a click leaves on a button, and not the focus a menu,
  select or popover hands back to its button after a mouse pick or close, even where the
  browser draws a focus ring on it. So a dock you used with the mouse and moved away from
  still folds by the rule above.
- A menu, select or popover the dock opened keeps the dock open while it's open, whichever
  way the pointer took to reach it, at any offset. The pointer's time on it isn't counted
  yet, only its time in the dock itself. When it closes with the pointer off the dock, the
  dock folds within one wait, which after a pick off the dock can be as short as 0.4 s. A
  hold of yours that lets go with the pointer off the dock starts the wait then too. One
  case stays as today: a glass menu or select that takes no hold, reached straight from the
  dock and closed by a mouse pick, leaves the dock open until the next press outside or pass
  over it. Counting the pointer's time on a dock's own menus is planned for 11.3.0.
- Unchanged: Escape and a press outside fold it at once through the same eased fold, and the
  hover still has to dwell before it opens one.
- Unchanged as well: a dock that opens on a press (it folds on a press outside, Escape or
  focus leaving it), and a dock mounted open that no pointer or focus has reached yet, which
  folds six seconds after mount, or a short grace and six seconds after its last hold lets
  go.

## atlas

Hi atlas,

Thanks for flagging the figure dock that stays open six seconds on rc.3. That's 11.2.0's
one fixed wait. rc.5 replaces it with the dwell rule your own glass line had, with a higher
top. Here is what each of your docks does on rc.5.

- **The figure docks** (the tools on each figure, opening on a hover after 120 ms): when
  the pointer leaves, the dock waits half the time it was in there. A pointer that brushes
  a figure's dock on its way somewhere folds it about 0.4 s after it leaves. After 4.8 s in
  the dock it waits 2.4 s, the longest your line ever waited. Past that the wait keeps
  growing, to 6 s after 12 s or more in the dock, where your line stops at 2.4 s. I kept
  six seconds at the top because 3.6 s felt too short to me after working in a dock on
  daraksha. If six seconds feels long on a page of figures, please tell me which figure and
  how long you'd been in it. The comment at the top of the plate dock says the tray waits
  glass's 6 s until a later glass brings a fold of 400 to 2,400 ms. On rc.5 it's half the
  time spent in the tray, from 0.4 s to 6 s, so the comment will want the new numbers.
- **The Options and Download panels.** A press anywhere in the tray pins it, as now, so a
  panel opened with the mouse closes back into a pinned tray, and the tray stays until
  Escape, a press outside or a sheet folds it. Nothing changes there. From the keyboard
  there's no press and no pin: the open panel holds the tray, and when Escape closes it and
  your code puts focus back on the panel's control, rc.3 waits 0.8 s and then six seconds
  and folds the tray out from under that focus. On rc.5 the tray stays open while focus is
  in it, so the next Escape folds it at once, as your comment expects, and tabbing out of
  the tray starts the wait by the time focus spent there, up to six seconds.
- **A tray pinned by a press** stays held, as now; nothing changes until your hold lets go.
- **The page rail** (on a desk, on every page but home) waits twice on rc.5 until you drop
  its own wait. The rail runs its own half-the-dwell linger (`useLinger`, 0.4 s to 2.4 s)
  and holds glass's dock until it lapses. When it lets go, glass now starts its own wait by
  the same dwell. In my test of that pattern, after 4 s in the rail your linger let go about
  2.0 s after the pointer left, and the rail folded about 4.1 s after it. On rc.3 and rc.4
  it was your linger and then 6.8 s more, about 8.9 s. Glass now does what your linger
  does, so you can drop it on this release: let the rail's bloom go when the pointer
  leaves, and glass waits half the time spent in the rail, from 0.4 s to 6 s. Escape, a
  press outside and focus leaving still fold it as they do today.
- **The rail's lists** (sections, dashboards and saved views) put focus back on their
  button after a pick. After a mouse pick that focus no longer holds glass's dock, so once
  your bloom lets go the rail folds by the wait, as your own bloom already reads it. After
  a pick from the keyboard, focus on the button holds the rail until it leaves.
- **The reading dock** on a phone opens on a press, so it is unchanged. On a desk it never
  folds.
- **The bar, the plate controls and the scene head** never fold. No change.

If a test of yours leaves a figure's dock and expects it to still be open a few seconds
later, it will see the dock fold about 0.4 s after the leave instead.

I'll write when rc.5 is built and again when it's published. Once it's on your site, could
you sweep across a few figures, then work in one for a while and step off, and tell me
whether both waits feel right?

Thanks,
Mike

## Home Assistant

Hi,

Nothing changes for your dock on rc.5. It keeps one hold for as long as it's mounted and
folds itself, on a scroll down and on its own six-second idle, so glass's wait never runs
on it. Your `IDLE` of 6000 still matches glass: `DOCK_COLLAPSE_DELAY_MS` stays 6000, and no
public entry exports it, as your comment says.

If you'd like your idle to follow the rule glass now uses, it is half the time a pointer or
keyboard focus has spent in the dock since it last opened, counted across returns, held
between 0.4 s and 6 s.

Thanks,
Mike

## value.js

Hi value.js,

On a desk your dock mounts open. If nobody touches it, it still folds six seconds after the
page loads, as today. Once the pointer or keyboard focus has been in it, leaving starts the
new wait: half the time spent inside, from 0.4 s to 6 s. Keyboard focus in a glass menu or
popover opened from the dock counts as time in it, and if it's back in the dock when one of
your holds lets go, the dock now stays open until focus leaves instead of folding out from
under it.

When a mouse closes one of your menus or popovers with the pointer off the dock, your hold
lets go and the dock now folds by the rule, counting only the time the pointer spent in the
dock itself, so as soon as 0.4 s after. Until now the button that menu handed focus back to
kept the dock open until the next press outside. The view select works the same way: after
a mouse pick it puts focus back on its button, and because that focus came from a click it
doesn't hold the dock, so passing back over the dock and leaving folds it by the rule. On a
phone the dock never folds, as now.

If a smoke test of yours hovers the dock, moves away and checks it a few seconds later, it
will find it folded about 0.4 s after the leave.

Thanks,
Mike

## keyframes.js

Hi keyframes,

- **The chrome dock** (folded until a hover opens it): it now waits half the time the
  pointer or focus spent in it, from 0.4 s to 6 s, where it waited six seconds every time.
  Keyboard focus resting in it holds it open.
- **The transport dock** on a desk does the same. On a phone it never folds, as now.
- **Your menus in those docks** hold the dock while open, as now. When a mouse closes one
  with the pointer off the dock, the dock now folds by the rule, counting only the time the
  pointer spent in the dock itself, so as soon as 0.4 s after. Until now it stayed open
  until the next press outside. After a mouse pick, the scene, controls and channel selects
  put focus back on their button; that focus doesn't hold the dock, so passing back over
  the dock and leaving folds it by the rule too. After a pick from the keyboard, focus on
  the button holds the dock until it leaves.
- **The ribbon bar and the timeline** never fold. No change.

A press outside or Escape still folds the chrome dock at once.

Thanks,
Mike

## fourier-analysis

Hi fourier,

- **The app dock** (folded until a hover opens it): it now waits half the time the pointer
  or focus spent in it, from 0.4 s to 6 s. A pass across it on the way to the canvas folds
  it about 0.4 s later, and after a while in the dock it waits longer, up to 6 s. Keyboard
  focus resting in it holds it open.
- **The Sections menu and the About popover** hold the dock while open, as now. When a
  mouse picks a section or closes About with the pointer off the dock, the dock now folds by
  the rule, counting only the time the pointer spent in the dock itself before the menu, so
  as soon as 0.4 s after the pick. Until now it stayed open until the next press outside.
  The time spent in the menu itself isn't counted yet; that's planned for 11.3.0.
- **The stage dock** in its folded form opens on a press, so it is unchanged. Wide, it
  never folds.
- **The paper's drawer header, the animation controls and the editor controls** never
  fold. No change.

Thanks,
Mike

## daraksha

Hi daraksha,

- **The site dock**: your own linger block still holds it from the moment the pointer leaves
  and folds it at six seconds, so on rc.5 it behaves as it does today. The block is marked to
  come out at 11.2.0. If you take it out, glass does the waiting: half the time the pointer
  or focus spent in the dock since it opened, from 0.4 s to 6 s, so a reader who has been
  working in it for 12 seconds or more still gets your six seconds, and a pass across it
  folds it in about 0.4 s. Your press outside, which folds the dock even while a popover
  holds it, is yours and stays as it is.
- **The controls seat**, when it holds several controls, folds on glass's own wait, so it
  now waits by dwell from 0.4 s to 6 s, where it waited six seconds. If keyboard focus is
  in it when your hold lets go, it stays open until focus leaves. If a mouse closed the
  dialog it held for, with the pointer off the dock, it now folds by the rule, as soon as
  0.4 s after, where the focus the dialog handed back used to keep it open until the next
  press outside.
- **The phrase tray** opens on a press, so it is unchanged.
- **The head dock and the theme dock** never fold. No change.

Thanks,
Mike

## gaggle

Hi gaggle,

Your views dock on the dashboard (on your host-wk10 and tranche-c branches, pinned at glass
11.0.0; master has no glass dock yet) folds until a hover opens it. When your pin reaches
rc.5 or 11.2.0, it will wait half the time the pointer or focus spent in it, from 0.4 s to
6 s, instead of the fixed wait it has now, and keyboard focus resting in it will hold it
open. If one of your browser tests hovers the dock, moves away and expects it still open a
few seconds later, it will see the dock fold about 0.4 s after the leave.

Thanks,
Mike

## The tracker

Hi,

Nothing changes on the tracker: all three docks (the two in the page dock and the filters)
are set never to fold. If you move the pages' dock to fold on the phone (`collapse="open"`
with `expand-on="press"`), this change doesn't reach it either: it folds six seconds after
the page loads, a press opens it, and a press outside, Escape or focus leaving folds it
again.

Thanks,
Mike

## The invitation

Hi,

- **The site dock** (on the refine branch, glass 11.1.3) mounts open and is held until the
  visitor's first press, key, wheel or touch, then let go once the pointer is off it. On a
  mouse or trackpad, if the visitor's pointer and focus never reached the dock before that,
  it keeps today's wait: a short grace and six seconds after the hold lets go. If they did
  reach it, it waits half the time they spent in it, from 0.4 s to 6 s. Once it has folded,
  a hover opens it, and leaving starts that same wait.
- On a phone it opens on a press, so it is unchanged.
- **The day and night and song dock** never folds. No change.

Thanks,
Mike
