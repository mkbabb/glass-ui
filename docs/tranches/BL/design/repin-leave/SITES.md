# What the leave fixes in glass 11.1.4 and 11.2.0 change on colour, keyframes, fourier, daraksha and atlas

Hi,

Here is what the next glass releases do on each of your four sites, and on atlas's waits at
the end, from the work on how lists, menus, popovers and sheets leave. The same fix goes
into glass 11.1.4, beside its dock change, and into 11.2.0. Below, 11.1.4 without the fix
means 11.1.4's dock change alone, the base I measured against. I measured each case on a test page
that rebuilds the surface the site uses: the colour-space Select's sheet at 390, the dock
menu whose trigger moves, a menu with an Export sub-menu as on the palette card, a menu or
popover whose trigger sits in a sticky bar over a page that scrolls, the modal Filters
popover with a Select inside it and a search field beside it, the report dialog and the
right-side versions drawer mounted as colour mounts them, and the detented sheet a site
fades. Each ran in Chromium and in Playwright's WebKit, light and dark, with and without
reduced motion, on 11.1.1 or 11.1.3 and on the fix over 11.1.3. The waits and the closes
ran again on the fix over 11.1.4 and over the current 11.2.0 candidate, and the taps and
the menus on the candidate in Chromium. I haven't built the sites themselves on it, apart
from daraksha's bundle and keyframes' embed for their weight, so read these as what each
site should see; I'll check the sites once the release is cut.

## Every site

- A list, a menu or a popover that is leaving no longer answers the keyboard. On 11.1.1
  focus stayed on the highlighted row until the surface had gone, so Escape followed by
  Enter picked that row. Now the close sends focus back to the trigger as soon as it has
  painted, the leaving surface is inert, and the same Enter reopens it with the highlight
  where you left it. A row picked with Enter or Space still closes the list and leaves focus
  on the trigger, with nothing reopened by the key's release. A row picked in a sub-menu
  does the same: focus goes back to the menu's trigger as the pick closes both, and the
  sub-menu takes no key or press while it fades. On 11.1.1 and 11.1.3 focus stayed on that
  row until both had gone, so an Enter in that time picked it again; now the same Enter
  reopens the menu with Export highlighted.
- A Select or a modal menu hides the rest of the page from screen readers while it is open,
  and on 11.1.1 that hide stayed until the surface had gone. Now the trigger, and the part of
  the page it sits in, come out of the hide the moment focus lands on the trigger, so a
  screen reader is never left on a hidden control; the rest of the page comes back when the
  surface has gone, as before. Inside a modal dialog, the dialog's own hide of the page
  stays.
- Glass now decides where focus goes when one of these leaves, so it ends in one place each
  time. It goes back to the trigger, unless the reader moves it during the leave: a Tab
  right after Escape lands on the next control and stays there (in Safari that is
  Option-Tab, since a plain Tab skips buttons there; a plain Tab ends where it did on
  11.1.1), and a click or a tap into a text field keeps the caret and the keys typed into
  it. On 11.1.1 the Select and a modal menu took focus back to their trigger when they
  unmounted, about 150 ms later. A click or a tap outside a menu or popover that leaves the
  page live still closes it and leaves focus where it lands, as on 11.1.1, and the next
  close of the same menu by a pick sends focus back to its trigger.
- A leaving list, menu or click popover lets every tap and click through, as a leaving sheet
  or dialog already does. On 11.1.3 a tap where the Select's or the modal popover's trigger
  sits, while it leaves, still lands on the leaving plate and does nothing. It keeps its
  place on the page while it fades: if its trigger is re-laid under it, it stays put, also
  when the page or another box scrolls in the next frame or later; if the page or the box
  the trigger sits in scrolls, it moves with its trigger; if the trigger sits in a sticky
  bar or a fixed dock that holds still while the page scrolls under it, the surface holds
  still with it, as on 11.1.1; and one you place against a box of your own keeps to that
  box. If it reopens after its trigger moved, it glides back to the trigger over about a
  dozen frames (some 200 ms on a 60 Hz screen, half that at 120 Hz) instead of jumping
  there. It glides with reduced motion on too, for now. Whether reduced motion should fade
  it in at the trigger instead is still open, and I'll tell you if that changes.
- Every surface that sends `leave-finished` carries `data-leave-key` on its content through
  its leave and reads `data-state="closed"` while it leaves, the dialog and the sheet
  included, so a wait that looks for `[data-leave-key][data-state="closed"]` finds each one
  and hears its event.
- If your own `close-auto-focus` listener prevents the event to send focus somewhere
  itself, that still wins, as before.

## colour

- The Report dialog and the Version history drawer now send `leave-finished` after their
  last painted frame. On the reka-ui 2.11 that colour runs, 11.1.1 sent it 3 to 8 ms after
  the Escape, with the plate still at full light. With the fix each event lands one frame,
  now and then two, after the overlay's last faded frame. On colour's reka, in Chromium,
  that is 188 to 208 ms after the close for the dialog (up to 236 ms on a busier run) and
  242 to 259 ms for the drawer (up to 270 ms on taps); in WebKit, 199 to 214 ms for the
  dialog and 270 to 275 ms for the drawer (223 to 226 ms with reduced motion). I read those
  on an earlier build of the fix whose timing for this event is the release's. When colour
  takes the release, those three overlays can go back from `close-auto-focus` to
  `leave-finished`.
- The palette card's menu, at a desk, cascades Export as a sub-menu. After an export picked
  from the keyboard, focus goes back to the card's menu button as soon as the pick paints,
  and the format rows take no key or click while they fade; a second Enter in that time
  reopens the menu instead of exporting again. I read that on a menu built like the card's,
  non-modal and modal, with Enter and with the mouse, and the same on a context menu.
- The colour-space Select's sheet at 390 no longer takes a press while it leaves. A tap
  where the trigger sits, 60, 130 or 180 ms after Escape or after a tap above the list,
  reopens the list and the value stays where it was. On 11.1.1 it chose the row under it,
  and on 11.1.3 it does nothing. Both engines read the same.
- The name gloss sits in the header's sticky strip. When it leaves while the picker
  scrolls under the header, it stays under its badge, as on 11.1.1. I read that with a
  click popover in a sticky bar; the hover gloss holds through the same code.

## keyframes

- The phone sheet's frost can follow your fade without reaching into glass's markup. Run
  the fade on `--sheet-fade` (1 to 0, or 0 to 1) on the sheet's root,
  `[data-slot="sheet"]`, which is the plate's parent, in place of `opacity` on the plate and
  the halo. The plate and its frost both paint at that value times glass's own
  reduced-motion fade, so they never part. The root comes and goes with the plate, so a
  fade held at 0 with `fill: "forwards"` ends with the sheet, as it does on the plate
  today. The halo lookup and the sibling rule in `ControlsPaneWrapper.vue` can go then.
  `sheetOpacity()` still reads what the plate shows.
- If you bring back your own arrival under reduced motion, it no longer dips against
  glass's: a short fade on `--sheet-fade` that ends first hands the plate on with no step.
  The same fade on the plate's `opacity` still drops back when it ends (by 0.2 to 0.5 in
  the test page; your 1 to 0.8 to 1).
- `surfacesLeft.ts` finds every leaving list, menu, dialog and sheet your scene swap names,
  and waits on its `leave-finished`, which now comes just after the surface's last painted
  frame. I ran your function as it stands on your repin branch, with the swap's roles, on
  each surface: it matched the surface and resolved after its last painted frame every
  time, in Chromium and WebKit. On the detented sheet the event lands 354 to 414 ms after
  the close, the frame after the last faded frame, and 221 to 344 ms with reduced motion; on
  11.1.1, 11.1.3 and 11.1.4 it came when the spring settled, about 760 ms after the close.
- The easing picker in the short layout hangs from the screen's top through its own box.
  If the controls pane scrolls while the picker leaves, it stays at the top, as on 11.1.1.
  I read that with a popover placed against a box pinned to the top of a page that scrolls.
- Your dock menus place against their own `reference`. A leaving menu now holds against
  that reference as it holds against a trigger; I read that in glass's tests, not on your
  page. The dock menu prevents its own `close-auto-focus` while the share popover or a
  dialog it opened takes over, and the share popover always places focus itself, so both
  hand-offs keep working as they do.
- The embed's stylesheet grows by 379 bytes: the rule that lets a leaving surface pass
  presses through, and the sheet's property and its rest rule. I built the embed from your
  repin branch's head and read it the way `embed-weight.spec.mjs` does: 380,103 bytes on
  11.1.1, 386,204 on 11.1.4 and 386,583 with the fix, 13,417 under the 400,000 bound; on the
  11.2.0 candidate, 386,747 and 387,126 with the fix, 12,874 under. The 401,779 I quoted
  last time was your merged head before the Tailwind source change took about 22 KB out of
  the embed.

## fourier

- The easing Select at 390 keeps its value when a tap or a key meant to reopen it comes
  while it leaves; that was the one regression against production.
- A leaving dock menu holds where it is. When a section pick re-lays the dock during the
  menu's fade, and `<main>` then scrolls to the section's place, the menu stays put through
  both: 30 px of travel with its trigger on 11.1.1, 0 px with the fix, in Chromium and
  WebKit (the re-lay alone at 390 and 1440, the re-lay and the scroll at 1440, with the
  scroll one or two frames after the re-lay). A tap where the leaving menu stood reaches the
  page; on 11.1.1 it chose the item under it.
- The paper's contents popover on the phone opens from the sticky bar, and a chosen row or
  Scroll to top scrolls the paper while the popover leaves. The leaving panel stays under
  the bar with its trigger, as on 11.1.1, at both motions. The admin audit log's filters
  popover, in its sticky toolbar, does the same.
- The Filters popover (modal) reopens from its trigger while it leaves, and the page under
  it takes a tap through the leave: a tap or a click into the search field right after
  closing Filters keeps the caret there, and what you type lands in the field. Glass now
  holds the page itself while a modal popover is open, as reka did: a clear layer beside the
  plate takes the press that closes it, the page's scroll is held, and the rest of the page
  is inert, so it takes no focus and screen readers skip it, while a live region such as a
  results count still reads, whether it carries `aria-live` or a status, alert or log role.
  A Tab stays inside the popover, in Safari too. All of it lets go at the close. The tier
  Select inside the popover still opens, takes focus and picks. One thing changes that you
  may notice: the page scrolls again during the popover's leave, where 11.1.1 held it until
  the popover had gone.
- The animation controls' menus prevent their own `close-auto-focus` for the sign-in and
  strength hand-offs, so those keep working as they do.

## daraksha

- daraksha gets the same fixes on its menus, its popover and its sheets, and both releases
  fit the caps you raised: 490 KB of script in all, 130 KB for the Scripture route and
  125 KB for each other route. I built master as it stands, with the burgundy palette
  change, on 11.1.4 and on the current 11.2.0 candidate, each with and without the fix, and
  ran your `check-budget.mjs` on each; all four pass.
- The fix doesn't grow the eager routes. The dock, the tooltip and motion-core pull the same
  39 modules and the same bytes with and without it, and each route moves by a few bytes
  either way, which are the chunk names inside its chunks. What the routes gained since
  11.1.3, about 300 B on 11.1.4 and 550 B on 11.2.0, comes from the releases themselves.
  The two routes nearest their caps, with the fix:

  | route | cap | 11.1.4 | under the cap | 11.2.0 candidate | under the cap |
  |---|---|---|---|---|---|
  | Scripture | 133,120 B | 132,104 B | 1,016 B | 132,378 B | 742 B |
  | Portraits | 128,000 B | 127,132 B | 868 B | 127,402 B | 598 B |

- Script in all grows by about 1.6 KB gzipped with the fix, most of it in the popover's lazy
  chunk: the code that holds the page for a modal popover ships with every popover, though
  daraksha's isn't modal, and the popover's chunk also carries what keeps a leaving list or
  menu in place. On 11.1.4 the total reads 500,418 B with the fix against 498,819 B without,
  1,342 B under the 501,760 B cap. On the 11.2.0 candidate it reads 501,311 B with the fix
  against 499,639 B without, 449 B under; a second build of the same code read 507 B under,
  the difference again being chunk names. That leaves about half a kilobyte on 11.2.0, so
  the next change that adds script to daraksha will likely need the total cap raised again.

## atlas

- The route wait finds the search palette, the filters drawer, the entity detail and the
  data viewer's sheet while they leave, and holds the page change until each has sent
  `leave-finished`. With the fix each event comes one or two frames after the surface's
  last painted frame; the detented drawer's comes 354 to 414 ms after the close at normal
  motion.
- The 400 ms cap is not quite a pure ceiling. When the detented drawer is closed while it
  is still opening, the cap can end the wait about one frame before the drawer's last
  painted frame: on the fix over 11.1.4 it ended the wait at 409 ms, while the drawer
  painted until 414 or 415 ms and sent its event at 421 or 422. On the 11.2.0 candidate the
  cap fell at or after the last painted frame. In my main runs every event with the fix came
  by 424 ms after the close, so a cap of about 450 ms would only act as a ceiling there. In
  a slower run, with frames up to about 135 ms apart, one came as late as 614 ms, after the
  drawer had stopped painting, so a cap that ends such a wait first does no harm.
- PlateDial's Select and the search palette's query clear keep hearing `leave-finished` as
  they do, now just after the list or the palette has stopped painting.

Thanks,
Mike
