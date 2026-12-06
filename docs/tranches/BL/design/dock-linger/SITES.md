# How long a dock waits before it folds, from glass-ui 11.2.1

One note per site with a dock. Each says what that site's docks do on 11.2.1 against 11.2.0
and the releases before it, where every dock that folds waited six seconds after the pointer
left. The rule is the same everywhere:

- When the pointer and keyboard focus leave a dock that folds, it waits half the time they
  spent inside it since it last opened, at least 0.4 s and at most 6 s, then folds. A pass
  across a dock folds it about 0.4 s after the pointer leaves, and a reader who has worked
  in it for 12 s or more still finds it waiting 6 s.
- Coming back within the wait cancels it, and the time inside adds up across returns. Focus
  from the keyboard in a menu or popover the dock opened counts as time inside.
- A pointer resting on the dock holds it open, as before. Keyboard focus resting in it, or
  in a menu or popover it opened, now holds it open the same way, and the wait starts when
  focus leaves. Focus counts as the keyboard's only where Tab, an arrow, Home or End moved
  it, where another key moved it on from focus the keyboard already had (Enter opening a
  popover from a button you tabbed to, Escape closing it and handing focus back), or in a
  field the reader is typing in, and only until the dock next folds. Focus a click left on
  a button doesn't count, even where the browser draws a ring on it. A menu, select or
  popover opened with the mouse hands focus back to its button when a pick or Escape closes
  it, and that focus doesn't count either, unless Tab or an arrow moved focus inside it
  first. A modifier pressed alone, a shortcut, and the browser handing focus back when the
  reader returns from another app or tab count for nothing, and a click or a tap anywhere
  ends the keyboard's hold. So after a click in the dock, Tab, an arrow, Home or End that
  moves focus to another control holds the dock; Space, Enter, Page Down, a letter or
  Escape leaves it to fold by the wait.
- A menu, select or popover the dock opened keeps the dock open while it's open, whichever
  way the pointer took to reach it. The pointer's time on it isn't counted, only its time in
  the dock itself. When the mouse closes it with the pointer off the dock, or Escape closes
  one the mouse opened, the dock folds within one wait of the pointer being off it, which
  after a pick off the dock can be as short as 0.4 s. On 11.2.0, a menu or select that takes
  no hold, reached straight from the dock and picked with the mouse, kept the dock open
  until the next press outside, and so did any of them closed by Escape after the pointer
  had left; closed by Escape with the pointer still on the dock, it waited six seconds
  after the leave. A hold of yours that lets go with the pointer off the dock starts the
  wait then too.
- A hint holds nothing. A pointer that leaves the dock across one of its hints starts the
  wait like any other leave, where 11.2.0 kept the dock open until the next press outside.
  A hint that opens because focus came back to its button, after a mouse pick or close or
  when the dock folds, doesn't keep the dock open either.
- Escape and a press outside fold it at once through the same eased fold, as before, and
  the hover still has to dwell before it opens one. Escape now folds it from its persistent
  controls too (the seats that stay out when it's folded), where 11.2.0 ignored Escape
  there. Focus stays on the control.
- A dock with no folded summary, whose folded face is its persistent controls, now stays
  folded when it folds with focus inside it, by Escape or by the wait. As it folds it moves
  focus to its first persistent control, and through 11.2.0 that focus opened it again at
  once, so Escape on it ended with the dock open. A Tab onto that control still opens it,
  and holds it while focus stays there.
- Unchanged as well: a dock that opens on a press (it folds on a press outside, Escape or
  focus leaving it), and a dock mounted open that no pointer or focus has reached yet, which
  folds six seconds after mount, or a short grace and six seconds after its last hold lets
  go. One addition for both: a menu, select or popover of theirs that's still open when
  those six seconds end now keeps the dock open until it closes, and the dock folds within
  six seconds after that.

## atlas

Hi atlas,

Thanks for flagging the figure dock that stays open six seconds on rc.3. That's the one
fixed wait 11.2.0 ships with. 11.2.1 replaces it with the dwell rule your own glass line
had, with a higher top. Here is what each of your docks does on 11.2.1, against 11.2.0.

- **The figure docks** (the tools on each figure, opening on a hover after 120 ms): when
  the pointer leaves, the dock waits half the time it was in there. A pointer that brushes
  a figure's dock on its way somewhere folds it about 0.4 s after it leaves. After 4.8 s in
  the dock it waits 2.4 s, the longest your line ever waited. Past that the wait keeps
  growing, to 6 s after 12 s or more in the dock, where your line stops at 2.4 s. I kept
  six seconds at the top because 3.6 s felt too short to me after working in a dock on
  daraksha. If six seconds feels long on a page of figures, please tell me which figure and
  how long you'd been in it. The comment at the top of the plate dock says the tray waits
  glass's 6 s until a later glass brings a fold of 400 to 2,400 ms. On 11.2.1 it's half the
  time spent in the tray, from 0.4 s to 6 s, so the comment will want the new numbers.
- **The Options and Download panels.** A press anywhere in the tray pins it, as now, so a
  panel opened with the mouse closes back into a pinned tray, and the tray stays until
  Escape, a press outside or a sheet folds it. Nothing changes there. From the keyboard
  there's no press and no pin: the open panel holds the tray, and when Escape closes it and
  your code puts focus back on the panel's control, 11.2.0 waits 0.8 s and then six seconds
  and folds the tray out from under that focus. On 11.2.1 the tray stays open while focus
  is in it, since the keys put focus on that control, so the next Escape folds it at once,
  as your comment expects, and tabbing out of the tray starts the wait by the time focus
  spent there, up to six seconds.
- **A tray pinned by a press** stays held, as now; nothing changes until your hold lets go.
- **The page rail** (on a desk, on every page but home) waits twice on 11.2.1 until you drop
  its own wait. The rail runs its own half-the-dwell linger (`useLinger`, 0.4 s to 2.4 s)
  and holds glass's dock until it lapses. When it lets go, glass now starts its own wait by
  the same dwell. In my test of that pattern, after 4 s in the rail your linger let go about
  2.0 s after the pointer left, and the rail folded about 4.1 s after it. On 11.2.0 it was
  your linger and then 6.8 s more, about 8.9 s. Glass now does what your linger does, so you
  can drop it on this release: let the rail's bloom go when the pointer leaves, and glass
  waits half the time spent in the rail, from 0.4 s to 6 s, including when the pointer
  leaves across one of the rail's hints. A press outside and focus leaving still fold it as
  they do today. Escape now folds it at once and it stays folded, from the crest, the
  rail's list buttons and the foot as well as from the rungs. On 11.2.0 glass did nothing
  with an Escape on the crest, the lists or the foot, so the rail folded 6.8 s after your
  bloom let go of it. The rail has no folded summary, so as it folds from the
  rungs glass moves focus to the crest, and through 11.2.0 that focus opened the rail again
  at once. Once you let the bloom go, glass doesn't hold the rail after a click in it
  followed by a key that moves no focus, such as Page Down or Space to scroll. Your bloom
  holds the rail on that path today, because it counts any key.
- **The rail's lists** (dashboards and saved views) put focus back on their button after a
  pick, and that focus opens the button's hint. After a mouse pick neither the focus nor
  the hint holds glass's dock, so once your bloom lets go the rail folds by the wait, as
  your own bloom already reads it. A list you opened with the mouse and closed with Escape
  is the same: the focus it hands back doesn't hold glass's dock, unless an arrow moved
  through the list first. Your bloom holds the rail there today, since it counts Escape as
  a key, so once you drop it the rail folds by the wait after that Escape. After a list
  opened or picked from the keyboard, focus on the button holds the rail until it leaves;
  the rail folding ends that hold, so it doesn't come back with the next hover.
- **The reading dock** on a phone opens on a press, so it is unchanged. On a desk it never
  folds.
- **The bar, the plate controls and the scene head** never fold. No change.

If a test of yours leaves a figure's dock and expects it to still be open a few seconds
later, it will see the dock fold about 0.4 s after the leave instead.

I'll write again when 11.2.1 is published. Once it's on your site, could you sweep across a
few figures, then work in one for a while and step off, and tell me whether both waits feel
right?

Thanks,
Mike

## Home Assistant

Hi,

Your dock's waits don't change on 11.2.1. It keeps one hold for as long as it's mounted and
folds itself, on a scroll down and on its own six-second idle, so glass's wait never runs
on it. Your `IDLE` of 6000 still matches glass: `DOCK_COLLAPSE_DELAY_MS` stays 6000, and no
public entry exports it, as your comment says.

One small change: Escape with focus on the faces seat at the dock's end now folds the dock,
as Escape on a seat in the run already does. On 11.2.0 Escape did nothing there.

If you'd like your idle to follow the rule glass now uses, it is half the time a pointer or
keyboard focus has spent in the dock since it last opened, counted across returns, held
between 0.4 s and 6 s.

Thanks,
Mike

## value.js

Hi value.js,

On a desk your dock mounts open. If nobody touches it, it still folds six seconds after the
page loads, as on 11.2.0. Once the pointer or keyboard focus has been in it, leaving starts
the new wait: half the time spent inside, from 0.4 s to 6 s, where 11.2.0 waited six
seconds. Keyboard focus in a glass menu or popover opened from the dock counts as time in
it, and if it's back in the dock when one of your holds lets go, the dock now stays open
until focus leaves instead of folding out from under it.

When a mouse closes one of your menus or popovers with the pointer off the dock, your hold
lets go and the dock now folds by the rule, counting only the time the pointer spent in the
dock itself, so as soon as 0.4 s after. On 11.2.0 the button that menu handed focus back to
kept the dock open until the next press outside. Escape closing a menu or popover you
opened with the mouse works the same way once the pointer is off the dock. One you opened
from the keyboard hands focus back to its button, and that holds the dock until focus
leaves. The view select works the same way: after a mouse pick it puts focus back on its
button, and because that focus came from a click it doesn't hold the dock, so passing back
over the dock and leaving folds it by the rule. The color input's hint holds nothing
either: a pointer that leaves the dock across it starts the wait like any other leave,
where 11.2.0 kept the dock open until the next press outside. A click on a seat followed by
a key that moves no focus leaves the dock to fold by the wait. The previews on your action
seats take your own hold while they're open, so a preview that opens because focus came
back to its seat holds the dock until it closes, as it does on 11.2.0; nothing in this
change adds to that. On a phone the dock never folds, as now.

If a smoke test of yours hovers the dock, moves away and checks it a few seconds later, it
will find it folded about 0.4 s after the leave.

Thanks,
Mike

## keyframes.js

Hi keyframes,

- **The chrome dock** (folded until a hover opens it): it now waits half the time the
  pointer or focus spent in it, from 0.4 s to 6 s, where 11.2.0 waited six seconds every
  time. Keyboard focus resting in it holds it open where a key put it there. A click in the
  dock followed by Space to play doesn't hold it: Space moves no focus, so the dock folds
  by the wait.
- **The transport dock** on a desk does the same. Escape with focus on Play, which stays
  out when the dock is folded, now folds the dock, as Escape on its other seats does;
  11.2.0 ignored Escape on Play. On a phone it never folds, as now.
- **The hints on both docks** hold nothing: a pointer that leaves either dock across one of
  its hints now starts the wait like any other leave. On 11.2.0 that dock stayed open until
  the next press outside.
- **Your menus in those docks** hold the dock while open, as now. When a mouse closes one
  with the pointer off the dock, the dock now folds by the rule, counting only the time the
  pointer spent in the dock itself, so as soon as 0.4 s after. On 11.2.0 it stayed open
  until the next press outside. Escape closing a menu or select you opened with the mouse
  does the same once the pointer is off the dock. After a mouse pick, the scene, controls
  and channel selects put focus back on their button; that focus doesn't hold the dock, so
  passing back over the dock and leaving folds it by the rule too. The Editor surfaces hint
  that opens when focus comes back to its button doesn't hold the dock either. After a menu
  or select opened or picked from the keyboard, focus on the button holds the dock until it
  leaves.
- **The ribbon bar and the timeline** never fold. No change.

A press outside or Escape still folds the chrome dock at once.

Thanks,
Mike

## fourier-analysis

Hi fourier,

- **The app dock** (folded until a hover opens it): it now waits half the time the pointer
  or focus spent in it, from 0.4 s to 6 s, where 11.2.0 waited six seconds. A pass across it
  on the way to the canvas folds it about 0.4 s later, and after a while in the dock it
  waits longer, up to 6 s. Keyboard focus resting in it holds it open where a key put it
  there; a click followed by a key that moves no focus doesn't. The Home, About and
  Controls hints open below their seats; if the pointer leaves the dock across one of them,
  the dock now folds by the wait like any other leave, where 11.2.0 kept it open until the
  next press outside. Escape with focus on the pane seat at the dock's end now folds the
  dock too; 11.2.0 ignored it there.
- **The Sections menu and the About popover** hold the dock while open, as now. When a
  mouse picks a section or closes About with the pointer off the dock, the dock now folds by
  the rule, counting only the time the pointer spent in the dock itself before the menu, so
  as soon as 0.4 s after the pick. On 11.2.0 it stayed open until the next press outside.
  Escape closing Sections or About after you opened it with the mouse does the same once the
  pointer is off the dock; opened from the keyboard, the focus Escape hands back holds the
  dock until it leaves. The About hint that opens when focus comes back to its button
  doesn't keep the dock open.
- **The stage dock** in its folded form opens on a press, so it is unchanged, except that
  Escape on a seat at its end now folds it as Escape on its other seats does. Wide, it
  never folds.
- **The paper's drawer header, the animation controls and the editor controls** never
  fold. No change.

Thanks,
Mike

## daraksha

Hi daraksha,

- **The site dock**: your own linger block still holds it from the moment the pointer leaves
  and folds it at six seconds, so on 11.2.1 it behaves as it does on 11.2.0. The block is
  marked to come out at 11.2.0; with this release it can. If you take it out, glass does the
  waiting: half the time the pointer or focus spent in the dock since it opened, from 0.4 s
  to 6 s, so a reader who has been working in it for 12 seconds or more still gets your six
  seconds, and a pass across it folds it in about 0.4 s. Your block reads keyboard use from
  the last key; glass reads where the keys put focus. Focus holds the dock only where Tab,
  an arrow, Home or End moved it, where another key moved it on from focus the keyboard
  already had, or in a field being typed in, so Page Down, Page Up or Space to turn the page
  after a click in the dock leaves it to fold by the wait, and a modifier pressed alone or a
  shortcut counts for nothing. Escape after a popover you opened with the mouse doesn't
  count, as your block reads it. After a popover opened from the keyboard, the focus Escape
  hands back to its button holds the dock until focus leaves (a second Escape folds it at
  once). On the motion page, Escape on the seat at the dock's end now folds the dock too.
  Your press outside, which folds the dock even while a popover holds it, is yours and stays
  as it is.
- **The controls seat**, when it holds several controls, folds on glass's own wait, so it
  now waits by dwell from 0.4 s to 6 s, where 11.2.0 waited six seconds. If focus a key put
  there is in it when your hold lets go, it stays open until focus leaves. A click on a
  control there followed by Page Down or Space to turn the page leaves it to fold. If the
  mouse closed the dialog it held for, or Escape closed one the mouse opened, with the
  pointer off the dock, it now folds by the rule, as soon as 0.4 s after, where the focus
  the dialog handed back used to keep it open until the next press outside. Escape on a seat
  you put outside its fold now folds it as well.
- **The phrase tray** opens on a press, so its waits are unchanged. Escape with focus on
  Close now folds the tray's dock as Escape on Copy or Paste does; your page lets the words
  go on that Escape as before.
- **The head dock and the theme dock** never fold. No change.

Thanks,
Mike

## gaggle

Hi gaggle,

Your views dock on the dashboard (on your host-wk10 and tranche-c branches, pinned at glass
11.0.0; master has no glass dock yet) folds until a hover opens it. When your pin reaches
11.2.1, it will wait half the time the pointer or focus spent in it, from 0.4 s to 6 s,
instead of the fixed wait it has now, and keyboard focus resting in it will hold it open
where a key put it there (a click followed by Space or Enter won't). Escape with focus on
the theme toggle at its end will fold it, as Escape on its views does.
If one of your browser tests hovers the dock, moves away and expects it still open a few
seconds later, it will see the dock fold about 0.4 s after the leave.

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

- **The site dock** (on the refine branch, glass 11.2.0-rc.5, with day and night and the
  song in its capsule) mounts open and is held until the visitor's first press, key, wheel
  or touch, then let go once the pointer is off it. On a mouse or trackpad, if the
  visitor's pointer and focus never reached the dock before that, it keeps today's wait: a
  short grace and six seconds after the hold lets go. If they did reach it, it waits half
  the time they spent in it, from 0.4 s to 6 s. Once it has folded, a hover opens it, and
  leaving starts that same wait. Escape on day and night or the song already folds it, as
  on rc.5.
- On a phone it opens on a press, so it is unchanged.

Thanks,
Mike
