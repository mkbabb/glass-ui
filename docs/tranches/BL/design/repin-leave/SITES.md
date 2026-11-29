# What the leave fixes in glass 11.1.2 change on colour, keyframes, fourier and daraksha

Hi,

Here is what the next glass release does on each of your four sites, from the work on how
lists, menus, popovers and sheets leave. I measured each case on a test page that rebuilds
the surface the site uses: the colour-space Select's sheet at 390, the dock menu whose
trigger moves, the modal Filters popover with a Select inside it, the report dialog and the
right-side versions drawer mounted as colour mounts them, and the detented sheet a site
fades. Each ran in Chromium and in Playwright's WebKit, light and dark, with and without
reduced motion, on 11.1.1 and on the fix. I haven't built the sites themselves on it yet,
so read these as what each site should see; I'll check the sites once the release is cut.

## Every site

- A list, a menu or a popover that is leaving no longer answers the keyboard. On 11.1.1
  focus stayed on the highlighted row until the surface had gone, so Escape followed by
  Enter picked that row. Now focus goes back to the trigger as soon as the close has
  painted, the leaving surface is inert, and the same Enter reopens it with the highlight
  where you left it. A row picked with Enter or Space still closes the list and leaves
  focus on the trigger, with nothing reopened by the key's release.
- A leaving list, menu or click popover lets every tap and click through, as a leaving
  sheet or dialog already does, and holds where it is if its trigger moves under it.

## colour

- The Report dialog and the Version history drawer now send `leave-finished` after their
  last painted frame. On the reka-ui 2.11 that colour runs, 11.1.1 sent it 3 to 8 ms after
  the Escape, with the plate still at full light. With the fix the dialog's event lands
  just after its last faded frame (about 190 to 215 ms after the Escape) and the drawer's
  just after it has slid out (about 260 to 275 ms, or 225 to 260 ms with reduced motion),
  in Chromium and WebKit on colour's reka. When colour takes the release, those three
  overlays can go back from `close-auto-focus` to `leave-finished`.
- The colour-space Select's sheet at 390 no longer takes a press while it leaves. A tap
  where the trigger sits, 60, 130 or 180 ms after Escape or after a tap above the list,
  reopens the list and the value stays where it was; on 11.1.1 it chose the row under it.
  In WebKit a tap above the list closes it only with the touch fix that ships beside this
  one in 11.1.2, so I read that case on the two together.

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
  last painted frame. For the detented sheet, read with the touch fix that ships beside
  this one, that is about 420 to 440 ms after the close at normal motion, where 11.1.1
  sent it at about 760 ms, and about 240 to 360 ms under reduced motion, a frame or two
  after the fade reaches 0.
- The embed's stylesheet grows by 358 bytes (66 gzipped): the rule that lets a leaving
  surface pass presses through, and the sheet's property and its rest rule. That lands on
  top of the 401,779 bytes the merged head measured against the 400,000 bound in
  `embed-weight.spec.mjs`.

## fourier

- The easing Select at 390 keeps its value when a tap or a key meant to reopen it comes
  while it leaves; that was the one regression against production.
- A leaving dock menu holds where it is. When a section pick re-lays the dock during the
  menu's fade, the menu now stays put: 30 px of travel with its trigger on 11.1.1, 0 px with
  the fix, at 390 and 1440, in Chromium and WebKit. A tap where the leaving menu stood
  reaches the page; on 11.1.1 it chose the item under it.
- The Filters popover (modal) reopens from its trigger while it leaves, and the page under
  it takes a tap through the leave. Glass now holds the page itself while a modal popover is
  open (a clear layer beside the plate, the scroll lock, focus kept in the plate, and the
  rest of the page hidden from screen readers, as reka did) and lets all of it go at the
  close. The tier Select inside the popover still opens, takes focus and picks, and is not
  hidden. One thing changes that you may notice: the page scrolls again during the
  popover's leave, where 11.1.1 held it until the popover had gone.

## daraksha

- daraksha gets the same fixes on its menus, its popover and its sheets. What it should
  watch is weight, so I built daraksha's master on 11.1.1 and on the fix, each from source,
  and ran your `check-budget.mjs` on both.
- The eager entry doesn't grow. The dock, the tooltip and motion-core pull the same 39
  modules and the same bytes as on 11.1.1, and the Scripture route reads 129,759 against
  129,770 before, which is chunk-hash noise. It stays about 0.7 KB over its cap, as it was.
- The lazy chunks grow by 1,268 B gzipped in all. Most of it is the popover, about 0.97 KB:
  the code that holds the page for a modal popover ships with every popover, though
  daraksha's isn't modal. Another 0.24 KB is a chunk the popover now shares with the dialog
  and the sheet (the scroll lock and the focus return), and the menu and sheet add about
  0.1 KB each.
- So the total goes from 2,059 B over to 3,327 B over on these builds (your own reading of
  the 11.1.1 tarball was 1,936 B over). I'll measure it again on the release itself before
  we decide anything about the total.

Thanks,
Mike
