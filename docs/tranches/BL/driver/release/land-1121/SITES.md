# 11.2.1 letters, from the lanes' site notes

For the orchestrator. These go once 11.2.1 is published on `latest`, and not before: each letter
says it is out. Each site's session gets "To every site" first, then its own letter. Every letter
is in Mike's voice, signed "Thanks, Mike", and carries no internal ids or record paths. Inside a
letter, headings are `###` or bold run-ins, so a split at `## ` keeps each letter whole. Sessions
are the ones the 11.2.0 letters named; the wedding tracker, the invitation and scaena have none
named in the records, so the owner routes those three.

Gathered from the lanes' notes (the dwell fold, menus, sheets, reduced motion, surfaces and
controls; the demo lane wrote none), merged one letter a site, with what did not land taken out
and the landing's corrections put in:
- the dock rule's focus sentence and fourier's About path say that focus a mouse-opened menu,
  select or popover hands back holds the dock where a key moved focus in it, or typed in a field
  of it, first;
- atlas's rail section says that after an Escape on a list button or the foot, focus goes to
  the page as the rail folds, since atlas hides those buttons on the folded rail, and that
  atlas's `onEscape` can move it to the crest first;
- the firmer menu, Select and popover plates are not in 11.2.1, so atlas, color, fourier,
  daraksha, keyframes, Home Assistant and gaggle no longer hear of them; fourier and Home
  Assistant are told their reports stay open;
- the phone Select's unseated sheet reaches 16 px from the top, where it stopped at 32;
- the sheets letters are the versions without the swipe change; atlas's sheets section (the
  lane's send-now ask about the wheel report) says the swipe change is not in 11.2.1. If that
  ask already went to atlas, drop the section;
- glass's reduced cross-fade for its own view transitions is not in 11.2.1, so the Reduce Motion
  notes say glass's page changes still swap bare with Reduce Motion on, and fourier, value.js,
  daraksha and atlas are told so. The motion-on clocks stay, as the head reads them;
- the ConfiguratorLayer header's wrapping is not in 11.2.1, so fourier, value.js and keyframes
  are told it is still to come;
- every site hears that a small mark of its own in InfiniteScroll's loading row now sits at the
  list's left edge.

## To every site

Session: every site's, before its own letter.

Hi all,

11.2.1 is out on `latest`, a patch on 11.2.0. Nothing is removed or renamed, and the package
exports no new name, so your code keeps working as it is. Below is what you'll see everywhere,
then a letter for each site.

### Docks

On 11.2.0 and the releases before it, every dock that folds waited six seconds after the pointer
left. On 11.2.1 the rule is the same on every site:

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
  it, and that focus doesn't count either, unless a key moved focus in it, or typed in a
  field of it, first. A modifier pressed alone, a shortcut, and the browser handing focus
  back when the reader returns from another app or tab count for nothing, and a click or a
  tap anywhere ends the keyboard's hold. So after a click in the dock, Tab, an arrow, Home
  or End that moves focus to another control holds the dock; Space, Enter, Page Down, a
  letter or Escape leaves it to fold by the wait.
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

### Reduce Motion

11.2.1 takes up most of the places where glass still cut under Reduce Motion. The rule I'm
holding everything to: nothing changes in one frame, and with Reduce Motion on a change fades in
place, over 150 ms or less, and nothing travels, grows or blurs. With motion on, three things
change what you see: a control's light fades out when you disable it, a dock menu's submenu
wears the firm plate on a phone, and the view-transition clocks near the end. Everything below
is read in Chromium and Playwright's WebKit (not Safari), light and dark, with Reduce Motion on
and off. Nothing here asks you to change code.

**Dialogs and sheets fade over 150 ms.** Today a Dialog or a Sheet fades in and out over 200 ms
with Reduce Motion on; on 11.2.1 it's 150. A detented sheet fades in place on the same clock. A
modal sheet that cut in and out was reported a while back; on 11.2.0 it already fades, so this
only shortens it.

**Tooltips, popovers, menus and accordions fade over 150 ms**, where they took 200.

**An entrance with no fade now fades.** If you write a tw-animate entrance with a slide or a zoom
and no `fade-in` (`animate-in slide-in-from-top-4`, say), it appears whole today with Reduce
Motion on, since the slide is held still. It now fades in over its own clock, at most 150 ms. One
that names a fade keeps yours.

**An Aurora fades in.** With Reduce Motion on, today an Aurora appears in one frame, as do its
live field over its ground and a new ground. Each now fades over 150 ms.

**A control's light fades when you disable it.** A selected or pressed control that becomes
disabled lost its light in one frame, with motion on; it now fades. With Reduce Motion on the
light fades over 150 ms, still and centred.

**Controls fade their colours.** With Reduce Motion on, a toggle-group item's pick, a menu row's
highlight, a checkbox, radio or switch and its tick, a field's focus ring, a segmented tab's
label, an enlarged view's trigger, and a dock control's fill all changed in one frame. Each now
fades over about 120 ms, and a dock seat's icon fades with its plate, where it used to change in
one frame as the plate faded. Presses, lifts and sizes stay still, and that includes any travel a
utility class puts on one of these controls. A `<Transition name="fade">` around one of these
controls keeps its 0.1 s fade, and around a menu row or an `.interactive-item` it now fades where
it cut. Two things to know if you style them yourself. A transition you write in your own
unlayered CSS still wins. A `transition: none` you set in a cascade layer, such as Tailwind's
`transition-none`, now gives way to the colour fade with Reduce Motion on; if you need one of
these controls to change at once, write that rule unlayered. None of your code does either today,
as far as I can see. A switch's thumb still jumps to its new end, as it does on 11.2.0, while its
track fades.

**Glass's own page changes still swap bare with Reduce Motion on.** `startViewTransition` and
`routeTransition` swap the page in one frame with Reduce Motion on, as on 11.2.0. The cross-fade
in place that replaces the swap isn't in 11.2.1; I'm holding it for one more look, and I'll
write when it lands.

**View transitions with motion on take new clocks.** A plain `startViewTransition` now runs the
page's fade on the same 0.3 s as any named group in it, where it took the browser's own 0.25 s,
and a named group you haven't given a clock of your own also moves from 0.25 s to 0.3 s. A typed
`routeTransition` no longer waits on the browser's 0.25 s for the page's own group, which draws
nothing: a `route` change with nothing else named ends with its 0.2 s fade, 50 ms sooner than
today, and one with an unclocked named group in it ends with that group, at 0.3 s, 50 ms later.

**A dock under Reduce Motion never writes its own `style`.** While its fade runs the dock carries
`data-fading`. A plain `box-shadow` you give a dock in its `style` used to show twice through the
fade and lose its `!important` after it. On 11.2.1 neither happens. One you mark `!important` in
the `style` itself still outranks glass and paints through the fade beside the dock's own shadow,
as it does on 11.2.0. A shadow you give the dock in a stylesheet stands down for the fade with the
dock's own and fades with it, `!important` or not, unless your rule sits in a cascade layer that
comes before glass's. A ring you give `.dock-plate` (an inset shadow) now fades with the dock
instead of going for the fade and coming back in one frame. An outer shadow on `.dock-plate`
doesn't paint at all, since the plate clips it; put a drop shadow on `.glass-dock`.

**An enlarged view fades back into place.** With Reduce Motion on, an ExpandableContainer that
closes fades its panel out, and then its content appears whole in its place; it now fades in
there over 120 ms.

**A dock menu's submenu wears the firm plate on a phone**, as its menu already does, so its rows
read over any page.

**Decks, music staffs and liquid entrances fade.** With Reduce Motion on, a deck's turn cut from
one slide to the next; it now cross-fades the two in place over 150 ms. A busy music staff now
breathes where it held still, and an element with `liquid-enter` fades in over 150 ms where it
appeared whole.

### Smaller changes

- A heading that wears `truncate` stays on one line with its ellipsis. The heading styles'
  balanced wrapping used to switch `truncate` off. A heading or a line of body text inside
  something set to `white-space: nowrap` now stays on one line as well, where it used to wrap.
- A Card no longer lifts its shadow and edge when a field or a button inside it takes keyboard
  focus, so a press inside a resting Card no longer runs its shadow. A selectable Card keeps its
  own focus ring. If a card of yours is one button stretched over the whole card and you want the
  lift back, `.your-card:has(.your-button:focus-visible) { --card-cast-rung: var(--glass-shadow-floating); }`
  gives it back.
- A non-modal Dialog or Sheet that closes because someone moved focus to something outside it
  leaves focus where they put it, instead of sending it back to the button that opened it.
- A page that renders an open Dialog or Sheet on a server no longer throws.
- A CardHeader without `shrink` no longer listens to the page's scroll, and one whose `shrink`
  changes after it mounts follows the change.
- A small mark of your own in InfiniteScroll's `loading` slot, a line of text say, now sits at
  the list's left edge, where it sat centred below the rows. A block there takes the list's whole
  width. I found no site doing the first today.

If any of these changes something you depended on, I'd like to hear about it.

Thanks,
Mike

## atlas

Session: atlas's.

Hi atlas,

11.2.1 is out. Here is what in it reaches atlas, by part.

### Docks

Thanks for flagging the figure dock that stays open six seconds on rc.3. That's the one fixed
wait 11.2.0 ships with. 11.2.1 replaces it with the dwell rule your own glass line had, with a
higher top. Here is what each of your docks does on 11.2.1, against 11.2.0.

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
  bloom let go of it. Your `Dock.css` hides the list buttons and the foot once the rail
  settles folded, so after an Escape on one of them, focus goes to the page as the rail
  folds; on 11.2.0 that happened 6.8 s after your bloom let go. If you'd rather focus land on
  the crest, your `onEscape` can move it there first. The rail has no folded summary, so as
  it folds from the rungs glass moves focus to the crest, and through 11.2.0 that focus
  opened the rail again at once. Once you let the bloom go, glass doesn't hold the rail
  after a click in it followed by a key that moves no focus, such as Page Down or Space to
  scroll. Your bloom holds the rail on that path today, because it counts any key.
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
later, it will see the dock fold about 0.4 s after the leave instead. Once it's on your site,
could you sweep across a few figures, then work in one for a while and step off, and tell me
whether both waits feel right?

### Menus, Selects and reveals

A Select on a phone no longer opens over its own field. When the field sits in the upper half of the screen, the list rises from the bottom and stops just under it. When the field sits lower, the list opens as a rounded card that ends just above it, 16 px in from each side of the screen. If a list is opened while its field is scrolled off the screen, it rises from the bottom as it used to, now reaching 16 px from the top of the screen where it stopped at 32 px, and stays on the screen. Once open, the list holds its place on the screen, as the bottom sheet always has: if the page scrolls under it, the field moves and the list stays put. It also opens without the scroll buttons at its ends; it scrolls by touch, wheel and keys, and its faded edges show there is more. The list also shows the field's name at its top, taken from the field's label or its aria-label, so a list opened from inside a sheet says what it sets.

The reveal you asked about reaches atlas only if a readout calls `useLiquidReveal` again; nothing in atlas calls it today. If one does, its bloom runs on the spring's own settle time, 0.58 s where it used to run for 1.68 s, and a second pick after that blooms from the county you picked, rather than sitting still. A pick while the readout is still on screen lets it fade where it stands, in about a fifth of a second, and then it blooms from the new county, so nothing jumps from one county to the other. A readout hidden with `v-show` between picks blooms from the new county at once.

A tooltip no longer opens when a click or a tap closes a dialog and focus goes back to the tooltip's trigger. A focus from the keyboard still opens it.

I measured the insertion cost you reported for the `:has()` rules without a subject. On 11.2.0, a page with them and the same page without them come within 0.2 ms of each other (3.0 against 2.8 ms), so 11.2.1 changes nothing there. The rules in question belong to the dock's grasp, and giving them a subject means a new class that anyone who mounts the grasp has to add. That change waits for the next minor release.

Last, I looked for the panel that grows when you pick something in it. glass's Select keeps its size across a pick, at desktop and phone widths, and a Popover sizes to whatever its content is. So I think the growth is the panel's own content changing height on the pick. Could you check which element changes height in your panel, and send me the before and after heights if it turns out to be one of glass's?

### Sheets

I'm hoping you can help me close out your old report that the filter list stops following the
finger after a mouse wheel, because a change I'd like to put in a later patch release is waiting
on it. It isn't in 11.2.1.

On a copy of your drawer built from your current working branch, with the same rests at 0.9 and
1, the same 90dvh cap and the same non-modal dialog, a 150 px wheel followed by a 220 px finger
swipe up takes the list from 150 px to about 580 px, on 11.2.0 and with the change alike, because
the sheet never claims a press on a list that has already been scrolled. In your trace, though,
the list sat at 150 px both before and after the swipe. Would you mind reading the list's scroll
range in that trace, its scrollHeight minus its clientHeight, sometime this week? If it comes to
150 px, the wheel had already carried the list to its end and there was nothing left to scroll,
which would settle it. If it comes to more, could you send me the trace itself? Then I can look
for whatever held the list on your side.

Here's the change it's holding up. Today a quick swipe up on a sheet below its top rest can raise
the sheet and scroll its list in the same motion, and the sheet can run ahead of the finger once
the browser takes over the gesture. With the change, once a finger on the sheet's body has moved
a few pixels, the sheet decides whose swipe it is. Below the top rest a swipe up raises the
sheet, and at the top rest, or when the sheet already stands at the largest size the page
allows, the same swipe scrolls the list. Your drawer wouldn't need anything from you for it: with
its 90dvh cap it's already as tall as it can get at 0.9, so the sheet treats it as fully raised,
and a finger swipe up on the list scrolls the list from the very first swipe, as it does today.
On the copy, the first swipe scrolled the list about 430 px and the second took it past 850 px,
while the sheet stayed exactly where it was. With a mouse, dragging the list up also stops
quietly moving the sheet's rest from 0.9 to 1 behind the cap, which it does today.

Two more things we read on our side, in case they help. A finger tap on the dimmed backdrop
closes a modal sheet and a dialog at 390 px wide in both Chromium and WebKit, so if one of your
modal surfaces still stays open on a tap, the cause is most likely on the page, and a tap on a
real iPhone would confirm it either way. A tap on a text field inside a sheet keeps the sheet
where it rests and focuses the field in both engines; what the iPhone's keyboard then does to
the field is something only a phone can show us.

### Reduce Motion

The Dialog and Sheet changes, the toggle and menu picks, and the enlarged figure's close all
touch your pages. With Reduce Motion on, the gallery's step into a dashboard
(`useGalleryReveal.ts` calls glass's `startViewTransition`) still swaps bare, as on 11.2.0.
Could you open and close a figure's enlarged view with Reduce Motion on and tell me whether its
return reads as one fade? Its way in still drops the figure from its card in the frame the view
opens, with motion on as well; that one is still open. Your gallery crest has no clock of its
own, so with motion on it moves on the 0.3 s clock, where it took 0.25 s. I haven't read the OS theme flip on your `/usf` page yet, so the long task you
measured there is still open; on glass's own page I see no task that long. Gregg's two cuts are
covered: the toggle and menu picks fade, the dock pair's fill already fades on 11.2.0, and its
icons now fade with it.

### Cards

Your gallery cards set `--glass-level: 0` in dark so the constellation stops showing through.
That makes the fill opaque, but each card's blur keeps running behind it, sampling a page it
can no longer show. Would you add `backdrop-filter: none` beside the level in your
`.dark .dash-card` rule? The cards look the same, and the browser stops blurring what is behind
them in dark. The `--glass-tint-strength: 0%` line beside it can go too: glass no longer reads
that property. (In 11.2.1 `glass-opaque` switches the blur off as well, but it sets the level in
every theme, and your cards stay frosted in light, so your own rule is the right place.)

### Segmented tabs

I couldn't find the words of your ask about the segmented tabs' option radius, so here is what
I measured, and a question.

On a fine pointer, a strip wider than 20rem takes the bar shape: the options and the pill have 12 px corners on a 35 px tall pill, so they read as rounded rectangles, and the track is concentric at 16 px. A narrower strip keeps the capsule. On a coarse pointer the options are 44 px tall with 22 px corners, which makes them capsules, with the track at 25 px. Every option's own corner (the hover, press and focus box) matches the pill's in each case, in Chromium and WebKit.

Is the ask that a wide strip on a fine pointer should keep capsule options, or is it something else about the corners? If you can point me at the screen and the frame, I'll take it from there.

Thanks,
Mike

## Home Assistant

Session: Home Assistant's.

Hi,

11.2.1 is out. Here is what in it reaches your dashboard.

**Your dock's waits don't change.** It keeps one hold for as long as it's mounted and folds
itself, on a scroll down and on its own six-second idle, so glass's wait never runs on it. Your
`IDLE` of 6000 still matches glass: `DOCK_COLLAPSE_DELAY_MS` stays 6000, and no public entry
exports it, as your comment says. One small change: Escape with focus on the faces seat at the
dock's end now folds the dock, as Escape on a seat in the run already does. On 11.2.0 Escape did
nothing there. If you'd like your idle to follow the rule glass now uses, it is half the time a
pointer or keyboard focus has spent in the dock since it last opened, counted across returns,
held between 0.4 s and 6 s.

**Menus.** The light menu that let a dark headline show through as a band behind one row isn't
fixed in 11.2.1. The firmer plate that fixes it changes how another site's own menu ink reads,
so it waits until that site has its change. The menu that landed 3 px off its place and then
snapped is already right in 11.2.0: the plate is at its final place on the first frame it
paints.

**Your phone sheet.** You asked how it behaves in WebKit at phone width, so here's what we
measured, along with a change in 11.2.1 that reaches it. At 390 px wide in Playwright's WebKit,
your bottom sheet (the opaque one that rests at 0.55 and at full height) draws its first frame
15 ms after it's asked to open and is at rest by about 400 ms, with the backdrop rising to 0.52
and no frame longer than 20 ms. Dragged by its header to full height and let go, it settles
there, and Escape closes it in about 420 ms. Chromium reads the same within a few milliseconds.
The change is that your sheet, because it's modal, no longer listens to wheel events at all. Its
scroll lock already holds the page, so a scroll inside the sheet never has to wait on the page's
script. If anything about the sheet looks different on an iPhone than what's above, I'd be glad
to hear which phone and which part, so I can chase it on that device rather than guess at it
from here.

**Reduce Motion.** Your dialogs, menus and tooltips fade over 150 ms with Reduce Motion on, and
toggle picks fade where they cut. Nothing else changes for you.

Thanks,
Mike

## value.js

Session: value.js's, which speaks for value.js, color, keyframes, fourier and daraksha.

Hi value.js,

11.2.1 is out. Here is what in it reaches value.js.

**Your dock.** On a desk your dock mounts open. If nobody touches it, it still folds six seconds
after the page loads, as on 11.2.0. Once the pointer or keyboard focus has been in it, leaving
starts the new wait: half the time spent inside, from 0.4 s to 6 s, where 11.2.0 waited six
seconds. Keyboard focus in a glass menu or popover opened from the dock counts as time in it,
and if it's back in the dock when one of your holds lets go, the dock now stays open until focus
leaves instead of folding out from under it.

When a mouse closes one of your menus or popovers with the pointer off the dock, your hold lets
go and the dock now folds by the rule, counting only the time the pointer spent in the dock
itself, so as soon as 0.4 s after. On 11.2.0 the button that menu handed focus back to kept the
dock open until the next press outside. Escape closing a menu or popover you opened with the
mouse works the same way once the pointer is off the dock. One you opened from the keyboard
hands focus back to its button, and that holds the dock until focus leaves. The view select
works the same way: after a mouse pick it puts focus back on its button, and because that focus
came from a click it doesn't hold the dock, so passing back over the dock and leaving folds it
by the rule. The color input's hint holds nothing either: a pointer that leaves the dock across
it starts the wait like any other leave, where 11.2.0 kept the dock open until the next press
outside. A click on a seat followed by a key that moves no focus leaves the dock to fold by the
wait. The previews on your action seats take your own hold while they're open, so a preview that
opens because focus came back to its seat holds the dock until it closes, as it does on 11.2.0;
nothing in this change adds to that. On a phone the dock never folds, as now. If a smoke test of
yours hovers the dock, moves away and checks it a few seconds later, it will find it folded
about 0.4 s after the leave.

**Your phone sheet findings.** The flick results no longer reproduce on the current release. A
flick up doesn't jump back: it lands on the next rest, passing it by about 16 px on a fast flick
and settling there. A flick down starts moving within 35 to 46 ms of the touch and follows the
finger the whole way. A tap on a text field inside the sheet keeps the sheet where it rests, in
Chromium and in WebKit. The 100 px strip on close at phone width is gone too, since the sheet
keeps its full height and width on every frame of the close and is gone in about 250 ms in both
engines, so nothing about it shifts your layout. 11.2.1 also carries two changes you may notice.
A Dialog or a sheet with motion turned off now brings its backdrop in and takes it away with
itself, instead of fading the backdrop in over about half a second and leaving it to fade for
about 200 ms after the Dialog or the sheet has gone. Your version history drawer is a modal
sheet, so it also stops listening to wheel events; its scroll lock already holds the page, and
scrolling inside it no longer waits on the page's script. If you still see the jump back on a
phone after that, would you send me the device and the browser version? I'd like to chase it on
that phone rather than guess at it from here.

**Reduce Motion.** The bare page swap you reported comes from fourier's router going through
glass, and it isn't fixed in 11.2.1: glass's cross-fade for its own transitions is held for one
more look. Nothing value.js shows changes from the view-transition clocks: your router changes
panes without a view transition, and your embed's theme flip skips one with Reduce Motion on and
clocks its own with motion on. Your palette card's submenu (`PaletteCardMenu.vue`) will wear the
firm plate at phone width when it opens from a dock.

**The colour picker's scroll.** The picker's scroll area (`card-scroll-host`) now stops the
browser from nudging your scroll position when the shrinking header changes height. That nudge
used to pull the list back across the point where the header condenses, so the header could
flip back and forth while someone scrolled slowly past it. Would you scroll the picker slowly
past that point on a phone and tell me whether the header now holds still?

**Your toasts.** Your Toaster uses the default `bottom-right`, and on a phone it now sits at the
bottom, where before it stacked at the top. If the bottom of the screen is taken on a phone,
`position="top-right"` keeps it where it was.

**The Configurator headers.** The ellipses you asked about aren't fixed in 11.2.1. The change
that lets a ConfiguratorLayer header and a ConfiguratorRow keep their whole titles is still
being checked, and I'll write when it lands.

Thanks,
Mike

## color

Session: value.js's.

Hi,

11.2.1 is out. Here is what in it reaches the colour site.

You asked about the invalid-colour badge sitting under the field's help popover. A tooltip's layer now stands above a popover's, and your badge sits on the tooltip's layer, so in 11.2.1 the badge shows above the help popover. It now also shows above a Dialog and a toast.

Your delete confirms now survive a double click in WebKit. The double click opened the confirm on its first click, and WebKit took the second press, which lands on the scrim a few ms later, as a press outside the confirm and closed it. In 11.2.1 a `deliberate` Dialog ignores an outside press in the first half second after it opens, without the shake a locked dialog gives. Escape and any later press outside still close it, and `free` and `locked` dialogs are unchanged. I read it in Playwright's WebKit and Chromium, not in Safari itself, with the confirm opened both through a DialogTrigger and by setting `open` on the button's click, so the destructive-seat specs you held should pass once you're on 11.2.1.

You profiled a Select opening as a phone sheet at 390 px with 4x CPU, and asked for 100 ms to its first frame. On a test page with an 18-option Select, the median of five opens reads 89 to 90 ms on 11.2.1, in six sets of five, where 11.2.0 reads 74 to 90 ms on the same machine. With the machine under heavy load both read slower, up to 105 ms on 11.2.1 and 121 ms on 11.2.0. The sheet now stops clear of its field, so 18 options no longer fit and the list scrolls, and a scrolling sheet used to mount the scroll buttons at its ends in its first frame. On a phone the sheet now opens without them: it scrolls by touch, wheel and keys, and its faded edges show there is more. Glass also works out each class string once now, rather than once per row. Together they keep the open within a frame of 11.2.0's, and a second open is quicker than before (40 ms against 50). Your two larger asks, keeping the rows mounted between opens and placing the sheet without floating-ui, both need changes inside reka-ui, the library under glass's Select: it rebuilds the rows on every open and always positions the list through floating-ui. I've left those for reka. Your page has far more elements than my test page, so could you profile the open again on 11.2.1 and send me the numbers?

Thanks,
Mike

## keyframes

Session: value.js's.

Hi keyframes,

11.2.1 is out. Here is what in it reaches keyframes.

**Docks.**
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

**Menus.** Three of your notes are answered in 11.2.1. The easing dropdown's seeded curve keeps
its name: open the picker on ease-in-out and it says ease-in-out, not custom. The edit button
inside the dropdown's trigger now shrinks when you press it. The list opens on that same press
and takes the pointer away from the page, and the button used to let go of its press before it
drew a frame. A press now lasts until the mouse button or finger comes up, wherever that is.
Where nothing has taken the pointer, sliding off a button still lets it go at once. Every glass
button inside a trigger that opens on the press gets the same fix, so nothing changes on your
side. And a tooltip no longer opens when a tap or a click closes a dialog and focus goes back to
the tooltip's trigger. A focus from the keyboard still opens it. One more change shows in your
menus: in a group whose rows carry icons, a check mark moves to the row's trailing side, so the
icons stay in one column.

**Reduce Motion.** Nothing you show changes. Your page change is a transition you start
yourself, so glass leaves it as it is today: with Reduce Motion on, your new page fades in over
the old one, which holds at full strength. With motion on it looks as it does
today; under your `lateral` type the page's own group no longer runs the browser's 0.25 s, so
its `finished` comes when your own groups end. Your embed's theme flip keeps its 377 ms. Your switch's track fades with Reduce Motion
on; its thumb still jumps.

**Your toasts.** The Toaster's bottom positions now sit at the bottom on a phone too. Yours uses
the default, `bottom-right`, so on a phone your toasts move from the top of the screen to the
bottom. If that collides with anything along the bottom edge, `position="top-right"` puts them
back.

**The side sheet's headers.** The ConfiguratorLayer titles that ellipsize beside their actions
("Ph…" beside "To keyframes", "Stag…" beside "Reel") still do in 11.2.1. The change that keeps
the whole title is still being checked, and I'll write when it lands.

Thanks,
Mike

## fourier

Session: value.js's.

Hi fourier,

11.2.1 is out. Here is what in it reaches fourier, and I'd be grateful if you could look at two
of them on a phone.

**Docks.**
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
  Escape closing Sections after you opened it with the mouse does the same once the pointer
  is off the dock, and so does Escape closing About, unless someone typed in About's sign-in
  field first: About puts focus there while sign-in is pending, so a reader who opens About
  with the mouse, types a name and presses Escape keeps the dock open until focus leaves, as
  on 11.2.0. Opened from the keyboard, the focus Escape hands back holds the dock until it
  leaves. The About hint that opens when focus comes back to its button doesn't keep the
  dock open.
- **The stage dock** in its folded form opens on a press, so it is unchanged, except that
  Escape on a seat at its end now folds it as Escape on its other seats does. Wide, it
  never folds.
- **The paper's drawer header, the animation controls and the editor controls** never
  fold. No change.

**Menus.** The section menu now marks the page you are on: that row rests on a light fill, half
the strength of the highlight, so it stays distinct from the row under your pointer. Pressing
that row closes the menu and leaves you where you are, rather than sending a select. The
glyph-to-label gap you asked for was already in 11.2.0. The contents list on the paper page
still lets the article's text read through it in 11.2.1: the firmer plate that fixes it changes
how another site's own menu ink reads, so it waits until that site has its change. Two more
things you may want to act on:

- A tooltip now stands above a popover, a Dialog and a toast everywhere. Your fullscreen viewer still sets the tooltip's layer to the modal's plus one and the popover's to the modal's plus two, so inside fullscreen a tooltip still opens under a popover. Dropping the tooltip line from that rule fixes it, since glass's own tooltip layer is now above both.
- CommandDialog now passes `ignore-filter` and the other options you set on it through to the palette inside it. The paper search uses a Dialog with a Command only because CommandDialog used to drop that attribute, so it can move to CommandDialog whenever you like. What you have keeps working.

**Reduce Motion.** Your router calls `routeTransition({ nav: "route" })`, which is where the
bare page swap under Reduce Motion that value.js reported comes from. That swap is still there
in 11.2.1: glass's cross-fade for its own transitions is held for one more look, and I'll write
when it lands. With motion on, a route change with your canvas stage on either side
(`viz-canvas-stage`, on `/w/`, `/v/` and the gallery) now ends at 0.3 s, about 50 ms later than
today, since the stage has no clock of its own. Every other route change ends with its 0.2 s
fade, about 50 ms sooner. Your header's rules give it no animation on a route change, so it
adds nothing to either.

**The detached studio.** Its floor no longer counts the studio's own margins as room. It was
`min(20rem, 100%)` of the column, so a studio with 16 px margins in a 345 px column held 320 px
and ran 7 px past the edge, which is why `workspace.css` moved your page gutter from the shell's
margin to the host's padding. The floor is now the studio's own size, capped at its column: in
that column it takes the 313 px its margins leave, beside something wide in a flex row it still
holds 320, and a margin on the shell is safe again. Your padding can stay as it is. One place
still holds 320 below 20rem, a grid track that sizes from its content (`auto` or `1fr`);
`minmax(0, 1fr)` gives the studio the track there. Could you open the equation and visualize
pages at 345 px and tell me whether anything moved?

**Opaque plates.** Plates that wear `glass-opaque` (the studio's stage and side cards, and the
loading status) no longer blur what is behind them, and neither do the glass plates, search bars
and segmented tracks inside them. They look the same, since their fill was already opaque, but
the browser stops sampling the page behind each one. The Select triggers, toggle items and
command input inside them, and your plot tools' dock, keep their own blur. If you added anything
of your own to switch the plates' blur off, it can go.

**Gallery cards.** Your gallery cards no longer lift their shadow when the open button takes
keyboard focus. The comment in `GalleryCard.vue` counts that lift as one of the card's focus
channels, beside the ring on the button. Card stopped lifting for focus inside it, because it
can't tell a card whose face is one button from a card that holds a field. If you'd like the
lift back, one rule in `GalleryCard.vue` does it:

```css
.gallery-card:has(.card-open:focus-visible) {
    --card-cast-rung: var(--glass-shadow-floating);
}
```

**The gallery's loading row.** The gallery fills InfiniteScroll's `loading` slot with a skeleton
row for the next page, and gives it `w-full` because the loading row used to centre whatever it
held at its narrowest width. In 11.2.1 a block in that slot takes the list's full width by
itself, and the row no longer pads it 16 px above and below; only the default ring keeps that
spacing. So `w-full` can stay or go, and your row's own `pt-3` alone sets its gap from the cards
above, the same gap the grid puts between its rows. The first page's placeholders inside the
grid are untouched.

**Your toasts.** Your Toaster sits at `bottom-left`, and on a phone it now really sits at the
bottom. Before, every bottom position stacked at the top below 640 px. If something of yours is
fixed along the bottom edge on a phone, `position="top-left"` keeps the old place.

**The Configurator headers.** The ConfiguratorLayer header change that lets a title and its
sub-label wrap instead of ending in an ellipsis isn't in 11.2.1. Your headers today are short
enough that nothing shows it.

Thanks,
Mike

## daraksha

Session: value.js's.

Hi daraksha,

11.2.1 is out. Here is what in it reaches daraksha.

**Docks.**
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

**The surah finder.** It will open with the chosen surah in view. A Command that opens with a
value already chosen now scrolls that row into its list in the first frame it paints, with no
animation and no change of focus. I checked it with 120 rows and the 93rd chosen, in Chromium
and WebKit. A few smaller things from your notes:

- Attributes you set on a CommandDialog, such as `ignore-filter` or `multiple`, now reach the palette inside it.
- The popover trigger inside a tooltip already keeps its anchor in 11.2.0: its panel opens 4 px under the button, centred.
- A menu opens to a click under a paused test clock in 11.2.0. I read that in desktop Chromium only. Your clock specs also run in the phone project, with touch, and I have not read that one, so I'd keep the workaround there until you've tried it.

You'll also see one change in your menus: in a group whose rows carry icons, a check mark moves
to the row's trailing side, so the icons stay in one column.

**Reduce Motion.** Nothing you show changes. With Reduce Motion on your page changes take your
own in-page crossing, since `pageTransition.ts` doesn't call `routeTransition` then. Your
dress's crossing (`Layer.vue`, line 526) is a transition you start yourself, so glass leaves it
as it is today: your `@layer base` rule runs its 377 ms fades, and the film stays its own group
in front. That rule is still what makes it fade; without it, glass's floor sets the crossing to
no animation, as it does on 11.2.0. The note above that call says to drop the native call once
glass offers a reduced crossing; 11.2.1 doesn't offer one yet, so keep it. With motion on, a page
change looks as it does today. Your veil turning the dock's shadow off during the dock's fade
still shows a small step at the fade's end; that one is still open.

**The colour page's bench.** It uses `card-scroll-host`, and in 11.2.1 that class turns off the
browser's scroll anchoring inside it. Anchoring kept the visible content still when something
above it changed height, and it was fighting the shrinking Card header. If anything above the
visible part of the bench grows or shrinks while someone is reading it, the view will now move
with it. Could you check the bench after a change that adds or removes rows above the fold?

**The portraits page's dots.** The page windows its PagerDots on narrow screens (`window-fit` 3
or 5). In 11.2.1, when that window slides, each dot carries on from where it is drawn and moves
the way the window moves. Before, every dot jumped a dot's width past its new place and drifted
back, and a second hop made while the first was still moving stalled some dots while the rest
went on. A dot that enters the window now slides in from just past its edge. If the rail's edge
cuts that dot in a way you don't like at 390 px, send me a frame and I'll look at it.

**Sliders.** A right or middle press on a slider, or a Control-click on a Mac, no longer moves
its value; a listener of yours that hears `pointerdown` on the way back up from a slider (the
bubbling phase) no longer hears such a press on it, while a capture listener and `contextmenu`
still do. Your dock scrubs listen in the capture phase, so they are unaffected. And on a touch
screen that also hovers, a finger's tap leaves no hover paint on the slider until a mouse or
trackpad moves over it.

Thanks,
Mike

## gaggle

Session: gaggle's.

Hi gaggle,

11.2.1 is out. Here is what in it reaches gaggle.

**The dark mode toggle.** You wrote that DarkModeToggle dropped the pointer and blur handlers of
anything wrapped around it, so a tooltip trigger set straight on the toggle lost its
focus-opened tooltip, and the dashboard wraps the toggle in a span to get its explaining hover
back. In 11.2.1 the toggle merges those handlers with its own press instead of writing over
them. Yours run first, then the press, for all eight: pointer enter, down, up, cancel and leave,
key down and up, and blur. A `TooltipTrigger as-child` placed directly on the toggle now opens
on hover and on keyboard focus, so the span can go when you move to 11.2.1. The press itself
looks and feels the same.

**The sort button.** You asked for DataTable's sort button to follow a header's `headerClass`. In
11.2.1 it does: a `headerClass` that aligns a column's head to the right carries the sort label
to the right too, and the label stays centred in the button's height. One more change shows in
your menus: in a group whose rows carry icons, a check mark moves to the row's trailing side, so
the icons stay in one column.

**The views dock.** Your views dock on the dashboard (on your host-wk10 and tranche-c branches,
pinned at glass 11.0.0; master has no glass dock yet) folds until a hover opens it. When your
pin reaches 11.2.1, it will wait half the time the pointer or focus spent in it, from 0.4 s to
6 s, instead of the fixed wait it has now, and keyboard focus resting in it will hold it open
where a key put it there (a click followed by Space or Enter won't). Escape with focus on the
theme toggle at its end will fold it, as Escape on its views does. If one of your browser tests
hovers the dock, moves away and expects it still open a few seconds later, it will see the dock
fold about 0.4 s after the leave.

**Your phone sheet findings.** The flick results no longer reproduce on the current release. A
flick up doesn't jump back: it lands on the next rest, passing it by about 16 px on a fast flick
and settling there. A flick down starts moving within 35 to 46 ms of the touch and follows the
finger the whole way. A tap on a text field inside the sheet keeps the sheet where it rests, in
Chromium and in WebKit. The 100 px strip on close at phone width is gone too, since the sheet
keeps its full height and width on every frame of the close and is gone in about 250 ms in both
engines, so nothing about it shifts your layout. A Dialog or a sheet with motion turned off now
brings its backdrop in and takes it away with itself, instead of fading the backdrop in over
about half a second and leaving it to fade for about 200 ms after the Dialog or the sheet has
gone, and a modal sheet stops listening to wheel events; its scroll lock already holds the page.
If you still see the jump back on a phone, would you send me the device and the browser version?
I'd like to chase it on that phone rather than guess at it from here.

**Reduce Motion.** Your dialogs, menus and tooltips fade over 150 ms with Reduce Motion on, and
toggle picks fade where they cut. Nothing else changes for you.

Thanks,
Mike

## scaena

Session: none named; the owner routes it.

Hi,

Scaena still installs its vendored 8.0.3 build of glass-ui. Here is where each fix in that
build stands in the registry releases, so you can decide when it can go.

The press on the active tab staying put, a press with no movement closing its gesture,
Collapsible's uncontrolled state, the tabs' touch floor and the Web Bluetooth types are all in
11.2.0. The other two land in 11.2.1: the Input `enterkeyhint` typing for Vue 3.5 releases
before 3.5.25, and a fling on a dragged tab pill giving way to a newer choice made while it is
still flying. A click on another tab during the fling, or a model change from your own code,
now wins, and the pill goes there. It needs nothing new from you: the tabs read your model as
they always have.

So the vendored build can go once you're on 11.2.1. Moving from 8 to 11 is a bigger step than
these fixes, so the migration notes between the two are worth a read first.

Thanks,
Mike

## The wedding tracker

Session: none named; the owner routes it.

Hi,

Nothing changes on the tracker's docks: all three (the two in the page dock and the filters)
are set never to fold. If you move the pages' dock to fold on the phone (`collapse="open"` with
`expand-on="press"`), this release doesn't reach it either: it folds six seconds after the page
loads, a press opens it, and a press outside, Escape or focus leaving folds it again.

A primary Button whose fill a site sets through `--glass-capsule-fill` now answers a hover in
light, the way it already did in dark: its fill steps 8 % toward the foreground. The tracker's
own hover rule, a step lighter over 200 ms, still wins over glass's, so nothing changes for you
unless you remove that rule to take glass's step instead.

Thanks,
Mike

## The invitation

Session: none named; the owner routes it.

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
