# What the leave fixes in glass 11.1.2 change on colour, keyframes, fourier and daraksha

Hi,

Here is what the next glass release does on each of your four sites, from the work on how
lists, menus, popovers and sheets leave. I measured each case on a test page that rebuilds
the surface the site uses: the colour-space Select's sheet at 390, the dock menu whose
trigger moves, a menu with an Export sub-menu as on the palette card, a menu or popover
whose trigger sits in a sticky bar over a page that scrolls, the modal Filters popover with
a Select inside it and a search field beside it, the report dialog and the right-side
versions drawer mounted as colour mounts them, and the detented sheet a site fades. Each ran in Chromium and in Playwright's WebKit, light and
dark, with and without reduced motion, on 11.1.1 and on the fix. I haven't built the sites
themselves on it yet, so read these as what each site should see; I'll check the sites once
the release is cut.

## Every site

- A list, a menu or a popover that is leaving no longer answers the keyboard. On 11.1.1
  focus stayed on the highlighted row until the surface had gone, so Escape followed by
  Enter picked that row. Now the close sends focus back to the trigger as soon as it has
  painted, the leaving surface is inert, and the same Enter reopens it with the highlight
  where you left it. A row picked with Enter or Space still closes the list and leaves focus
  on the trigger, with nothing reopened by the key's release. A row picked in a sub-menu
  does the same: focus goes back to the menu's trigger as the pick closes both, and the
  sub-menu takes no key or press while it fades. On 11.1.1 focus stayed on that row until
  both had gone, so an Enter in that time picked it again; now the same Enter reopens the
  menu with Export highlighted.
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
  or dialog already does. It keeps its place on the page while it fades: if its trigger is
  re-laid under it, it stays put, also when the page or another box scrolls in the next
  frame or later; if the page or the box the trigger sits in scrolls, it moves with its
  trigger; if the trigger sits in a sticky bar or a fixed dock that holds still while the
  page scrolls under it, the surface holds still with it, as on 11.1.1; and one you place
  against a box of your own keeps to that box. If it reopens after its trigger moved, it glides back to the
  trigger over about a dozen frames (some 200 ms on a 60 Hz screen, half that at 120 Hz)
  instead of jumping there. It glides with reduced motion on too, for now. Whether reduced
  motion should fade it in at the trigger instead is still open, and I'll tell you if that
  changes.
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
  on an earlier build of the fix whose code for this event is the same as the release's.
  When colour takes the release, those three overlays can go back from `close-auto-focus`
  to `leave-finished`.
- The palette card's menu, at a desk, cascades Export as a sub-menu. After an export picked
  from the keyboard, focus goes back to the card's menu button as soon as the pick paints,
  and the format rows take no key or click while they fade; a second Enter in that time
  reopens the menu instead of exporting again. I read that on a menu built like the card's,
  non-modal and modal, with Enter and with the mouse, and the same on a context menu.
- The colour-space Select's sheet at 390 no longer takes a press while it leaves. A tap
  where the trigger sits, 60, 130 or 180 ms after Escape or after a tap above the list,
  reopens the list and the value stays where it was; on 11.1.1 it chose the row under it.
  WebKit reads the same on a build of the release with the phone fixes in, where a tap
  above the list closes it.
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
- `surfacesLeft.ts` waits on `leave-finished`, which now comes just after each surface's
  last painted frame. On the detented sheet it lands 372 to 409 ms after the close, one
  frame after the last faded frame, and 232 to 366 ms with reduced motion, in Chromium and
  WebKit; on 11.1.1 it came when the spring settled, about 760 ms after the close.
- The easing picker in the short layout hangs from the screen's top through its own box.
  If the controls pane scrolls while the picker leaves, it stays at the top, as on 11.1.1.
  I read that with a popover placed against a box pinned to the top of a page that scrolls.
- Your dock menus place against their own `reference`. A leaving menu now holds against
  that reference as it holds against a trigger; I read that in glass's tests, not on your
  page. The dock menu prevents its own `close-auto-focus` while the share popover or a
  dialog it opened takes over, and the share popover always places focus itself, so both
  hand-offs keep working as they do.
- The embed's stylesheet grows by 358 bytes (66 gzipped), as in my last note: the rule that
  lets a leaving surface pass presses through, and the sheet's property and its rest rule.
  That lands on top of the 401,779 bytes the merged head measured against the 400,000 bound
  in `embed-weight.spec.mjs`.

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

- daraksha gets the same fixes on its menus, its popover and its sheets, and the release
  fits the caps you raised: 490 KB of script in all and 130 KB for the Scripture route. I
  built master as it stood this morning, before the burgundy palette change, on 11.1.1 and
  on the fix and ran your `check-budget.mjs` on each; both pass. That change swaps one
  colour, a couple of bytes of script.
- The eager entry doesn't grow. The dock, the tooltip and motion-core pull the same 39
  modules and the same bytes as on 11.1.1, and every module in the entry chunk renders to
  the same size. The Scripture route reads 129,895 B against 129,875 B on 11.1.1, 3,225 B
  under its new cap of 133,120 B; the 20 B are the new chunk names inside its chunks, a
  few bytes each.
- Script in all grows by about 1.9 KB gzipped, most of it in the popover's lazy chunk:
  the code that holds the page for a modal popover ships with every popover, though
  daraksha's isn't modal, and the popover's chunk also carries what keeps a leaving list or
  menu in place. The total reads 497,049 B against 495,164 B on 11.1.1, 4,711 B under the
  new 501,760 B cap.

Thanks,
Mike
