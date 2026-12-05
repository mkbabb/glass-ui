# A surface's own trigger closes it in a shadow root, from glass-ui 11.2.0-rc.5

One note per site. The fault and the fix are the same everywhere:

- **The fault.** Inside an open shadow root, a mouse press on the trigger of an open
  `DropdownMenu`, `Popover`, or a `Dialog` or `Sheet` with `modal={false}` closed it as the
  button went down, and the trigger's click opened it again a moment later, so a trigger
  could open its surface but never close it. reka-ui tests whether a press landed on the
  trigger by reading the press's target from a listener on the document, and inside a shadow
  root the document only ever sees the outermost host. reka-ui 2.10.1, 2.11.0 and 2.12.0,
  the latest, all do this, so a reka bump doesn't help. On a page it never happened.
- **A finger.** A tap didn't set it off on a menu or popover, because one opened by touch
  lays a clear layer over the page that takes the next tap. On a non-modal `Dialog` or
  `Sheet` whose content sits outside the shadow root, a tap did, in Chromium: Chromium
  focuses the tapped trigger, and reka read that focus as outside too. With `motion="off"`
  the surface closed and opened again; with the default motion it closed, opened and closed
  again within the tap, and ended closed. WebKit doesn't focus a tapped button, so there a
  tap never did this.
- **The fix.** glass now asks whether the press passed through the trigger, by its composed
  path, which runs through every open shadow root, and if it did, the press is the trigger's
  own: the surface closes once, on the click, and stays closed. It asks the same of the
  focus a tap gives the trigger. A press anywhere else still closes it, inside the shadow
  root or out.
- **Also changed, on any page.** WebKit doesn't focus a button you click, so when a press
  on a menu's or popover's own trigger closed it, focus was left on the page's `body`. Now
  it's on the trigger, where Chromium already put it; a Dialog or Sheet already returned
  focus to its trigger. I measured this in Playwright's WebKit and haven't run Safari
  itself.
- **Not affected.** A modal menu, popover, Dialog or Sheet, whose trigger can't be pressed
  while it's open; a `ContextMenu`; a Popover that opens on hover; a `Select`; a `Tooltip`;
  a dock (it already read the composed path); anything opened from the keyboard.
- **Still open.** A surface inside a closed shadow root. A listener outside a closed root
  can't see the nodes inside it, so glass can't tell that the press passed through the
  trigger, and a menu or popover still reopens there. Home Assistant's roots are open, and
  none of the other sites renders glass in a shadow root.

## Home Assistant

Hi Home Assistant,

Thank you for the report on Home's part-of-the-day menu. Your trace was right at every
step: reka's layer reads the press at the document, your cards' shadow roots turn its target
into `<home-assistant>`, the trigger test misses, the menu closes on pointerdown, and the
trigger's click opens it again. The same test sits in the Popover's and the non-modal
Dialog's content, so glass now fixes all three, and the Sheet with them.

I built a test like your `day_menu.component.ts`: each surface mounted on the page and in an
open shadow root, with its content in a layer inside that root (as your card's box places
it) and with it in `body`, pressed with Playwright's own mouse. On 11.2.0's current source
the shadow-root cases open again after the second press, in Chromium and in Playwright's
WebKit, on reka-ui 2.10.1, on your 2.11.0 and on 2.12.0, the latest, so a reka bump won't
help. With the fix they close once and stay closed, and a third press opens them. A press
beside the menu, in the card or on the page, still closes it. A tap on the menu's own
trigger closed it once before the fix and after, as your test found, because the clear
layer takes the tap.

Your round 16 carries two things to remove once you're on a glass-ui with the fix:

- `ownPress` in `frontend/src/cards/glass-day/phases.ts` (the handler, its doc comment, and
  `onInteractOutside: ownPress` on `PhaseChoice`'s `DropdownMenuContent`). glass now makes
  the same decision the same way, before its own focus bookkeeping, so nothing changes when
  you take it out.
- The two `test.fails` cases in `tests/frontend/component/core/day_menu.component.ts` ("a
  bare glass-ui DropdownMenu ... in a shadow root, controlled" and "uncontrolled"). They'll
  turn red on the new glass, which is your signal: make them plain tests, as your header
  comment says, in the same change that deletes `ownPress`.

The fix is in 11.2.0-rc.5. Your round 16 stays on 11.1.4 until 11.2.0 is out, and the
patch doesn't apply to the 11.1 line as it stands. If you'd rather drop `ownPress` before
then, could you let me know? I can cut the fix for an 11.1.5. Once you've moved to rc.5 or
11.2.0, would you mind running `day_menu.component.ts` in Chromium and WebKit and telling me
whether the two tripwires turned red and the rest stayed green?

Nothing else in the house imports glass's Popover, and your dialogs and sheets are modal,
so neither the press nor the tap above ever reached them.

Thanks,
Mike

## The other sites

Hi all,

None of atlas, value.js, keyframes, fourier, daraksha, gaggle or Gregg renders glass inside
a shadow root. I searched each one's `origin/master` (Gregg's working tree, which has no
commits yet) for `attachShadow`, `defineCustomElement` and `shadowRoot`, and the only hits
are keyframes reading a shadow root's stylesheets and some of value.js's notes. So none of
you ever saw a menu reopen on its own trigger, and there's nothing to change.

The one thing you may notice is the focus change above: in WebKit, after a press on a
menu's or popover's own trigger closes it, focus is on the trigger. If a test of yours reads
`document.activeElement` after closing a menu that way in WebKit, it'll see the trigger now.
Could you tell me if anything of yours depended on focus landing on `body` instead?

Thanks,
Mike
