# What the leave fixes in glass 11.1.2 change on colour, keyframes, fourier and daraksha

Hi,

Here is what the next glass release does on each of your four sites, from the work on how
lists, menus, popovers and sheets leave. I measured each case on a test page that rebuilds
the surface the site uses: the colour-space Select's sheet at 390, the dock menu whose
trigger moves, the modal Filters popover with a Select inside it and a search field beside
it, the report dialog and the right-side versions drawer mounted as colour mounts them, and
the detented sheet a site fades. Each ran in Chromium and in Playwright's WebKit, light and
dark, with and without reduced motion, on 11.1.1 and on the fix. I haven't built the sites
themselves on it yet, so read these as what each site should see; I'll check the sites once
the release is cut.

## Every site

- A list, a menu or a popover that is leaving no longer answers the keyboard. On 11.1.1
  focus stayed on the highlighted row until the surface had gone, so Escape followed by
  Enter picked that row. Now a close from the keyboard sends focus back to the trigger as
  soon as the close has painted, the leaving surface is inert, and the same Enter reopens it
  with the highlight where you left it. A row picked with Enter or Space still closes the
  list and leaves focus on the trigger, with nothing reopened by the key's release.
- Focus the reader moves during a leave stays where it goes. A Tab right after Escape
  lands on the next control and stays there, and a click or a tap into a text field while a
  list, a menu or a popover leaves keeps the caret and the keys typed into it. On 11.1.1 the
  Select and a modal menu took focus back to their trigger when they unmounted, about 150 ms
  later. When focus is left nowhere (still in the leaving surface, or on the page itself),
  each surface hands it back as it did on 11.1.1.
- A leaving list, menu or click popover lets every tap and click through, as a leaving sheet
  or dialog already does. It keeps its place on the page while it fades: if its trigger is
  re-laid under it, it stays put, and if the page or the box it sits in scrolls, it moves
  with them, as it did on 11.1.1. A menu whose trigger sits in a fixed dock holds where the
  dock is.
- If your own `close-auto-focus` listener prevents the event to send focus somewhere
  itself, that still wins, as before.

## colour

- The Report dialog and the Version history drawer now send `leave-finished` after their
  last painted frame. On the reka-ui 2.11 that colour runs, 11.1.1 sent it 3 to 8 ms after
  the Escape, with the plate still at full light. With the fix the dialog's event lands
  just after its last faded frame (TBD-COLOUR) in Chromium and WebKit on colour's reka.
  When colour takes the release, those three overlays can go back from `close-auto-focus`
  to `leave-finished`.
- The colour-space Select's sheet at 390 no longer takes a press while it leaves. A tap
  where the trigger sits, 60, 130 or 180 ms after Escape or after a tap above the list,
  reopens the list and the value stays where it was; on 11.1.1 it chose the row under it.
  TBD-B3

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
  last painted frame. TBD-DSHEET
- The menu and the share popover in the dock prevent their own `close-auto-focus` to place
  focus themselves, so they behave as they do today.
- TBD-EMBED

## fourier

- The easing Select at 390 keeps its value when a tap or a key meant to reopen it comes
  while it leaves; that was the one regression against production.
- A leaving dock menu holds where it is. When a section pick re-lays the dock during the
  menu's fade, the menu now stays put: 30 px of travel with its trigger on 11.1.1, 0 px with
  the fix, at 390 and 1440, in Chromium and WebKit. A tap where the leaving menu stood
  reaches the page; on 11.1.1 it chose the item under it.
- The Filters popover (modal) reopens from its trigger while it leaves, and the page under
  it takes a tap through the leave: a tap or a click into the search field right after
  closing Filters keeps the caret there, and what you type lands in the field. Glass now
  holds the page itself while a modal popover is open, as reka did: a clear layer beside the
  plate takes the press that closes it, the page's scroll is held, and the rest of the page
  is inert, so it takes no focus and screen readers skip it, while a live region such as a
  results count still reads. All of it lets go at the close. The tier Select inside the
  popover still opens, takes focus and picks. One thing changes that you may notice: the page
  scrolls again during the popover's leave, where 11.1.1 held it until the popover had gone.
- The animation controls' menus prevent their own `close-auto-focus` for the sign-in and
  strength hand-offs, so those keep working as they do.

## daraksha

TBD-DARAKSHA

Thanks,
Mike
