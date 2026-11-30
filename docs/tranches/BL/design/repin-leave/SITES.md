# What the leave fixes in glass 11.1.2 change on colour, keyframes, fourier and daraksha

Hi,

Here is what the next glass release does on each of your four sites, from the work on how
lists, menus, popovers and sheets leave. I measured each case on a test page that rebuilds
the surface the site uses: the colour-space Select's sheet at 390, the dock menu whose
trigger moves, a menu or popover whose trigger sits in a sticky bar over a page that
scrolls, the modal Filters popover with a Select inside it and a search field beside it, the
report dialog and the right-side versions drawer mounted as colour mounts them, and the
detented sheet a site fades. Each ran in Chromium and in Playwright's WebKit, light and
dark, with and without reduced motion, on 11.1.1 and on the fix. I haven't built the sites
themselves on it yet, so read these as what each site should see; I'll check the sites once
the release is cut.

## Every site

- A list, a menu or a popover that is leaving no longer answers the keyboard. On 11.1.1
  focus stayed on the highlighted row until the surface had gone, so Escape followed by
  Enter picked that row. Now the close sends focus back to the trigger as soon as it has
  painted, the leaving surface is inert, and the same Enter reopens it with the highlight
  where you left it. A row picked with Enter or Space still closes the list and leaves focus
  on the trigger, with nothing reopened by the key's release.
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
  re-laid under it, it stays put; if the page or the box it sits in scrolls, it moves with
  its trigger; and if the trigger sits in a sticky bar or a fixed dock that holds still
  while the page scrolls under it, the surface holds still with it, as on 11.1.1.
- If your own `close-auto-focus` listener prevents the event to send focus somewhere
  itself, that still wins, as before.

## colour

- The Report dialog and the Version history drawer now send `leave-finished` after their
  last painted frame. On the reka-ui 2.11 that colour runs, 11.1.1 sent it 3 to 8 ms after
  the Escape, with the plate still at full light. With the fix each event lands just after
  the overlay's last faded frame: about 190 to 215 ms after the close for the dialog, and
  200 to 275 ms for the drawer, in Chromium and WebKit on colour's reka.
  When colour takes the release, those three overlays can go back from `close-auto-focus`
  to `leave-finished`.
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
  menu's fade, the menu now stays put: 30 px of travel with its trigger on 11.1.1, 0 px with
  the fix, at 390 and 1440, in Chromium and WebKit. A tap where the leaving menu stood
  reaches the page; on 11.1.1 it chose the item under it.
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
  fits the caps you raised: 490 KB of script in all and 130 KB for the Scripture route.
- The eager entry doesn't grow. The dock, the tooltip and motion-core pull the same 39
  modules and the same bytes as on 11.1.1, and the Scripture route read 129,760 B on my
  last build of daraksha against 129,770 B before, which is chunk-hash noise, so it sits
  about 3.4 KB under its new cap.
- The lazy chunks grow by about 1.3 KB gzipped in all, most of it in the popover's chunk:
  the code that holds the page for a modal popover ships with every popover, though
  daraksha's isn't modal, and the popover's chunk also carries what keeps a leaving list or
  menu in place. My last build of daraksha read 494,850 B in all, and this glass weighs
  about what that build was made on, so the total should sit near 494,850 B, about 6.9 KB
  under the new 501,760 B cap. daraksha's own reading of the 11.1.2 cure, 493,592 B in all
  and 129,773 B on Scripture, fits too.

Thanks,
Mike
