# What each site sees

Hi all,

These are the fixes coming to dialogs, sheets and cards in 11.2.0. Each one cures something that was wrong, so most can also reach you sooner in an 11.1.x patch. Nothing you import is added or renamed. First what changes everywhere, then a note for the sites it touches most.

## Everywhere

- **A Dialog's corner is 24 px**, as its stylesheet always said. It painted 16. CommandDialog takes the same corner. A plain glass plate inside a Dialog now rounds to 24 too, as it already did inside a Sheet, and a Card inside keeps its 16. If you set a Dialog's corner yourself to get 24, you can drop that.
- **A sheet that slides in stops at its edge.** It used to travel past its rest and come back: about 16 px on a desktop, 12 to 15 on a phone, and with a tall sheet, its top edge went off the screen for a moment. It now settles in about 0.58 s (0.67 before) and slides out in about 0.22 s (0.25 before), on the same curve.
- **A top or bottom sheet without snap points is never taller than the screen.** When its content is taller, the content scrolls inside the sheet, and the sheet's top edge, its close button and its first rows stay where you can reach them. A sheet whose content fits looks the same as before.
- **A sheet's corners on the screen's edge are square.** A bottom sheet squares its two bottom corners, and each side's sheet squares the corners on its own edge. A bottom sheet also adds the home-bar inset to its bottom padding. On a screen with no home bar the padding is the same as before. If you pad a bottom sheet's content for the home bar yourself, drop that, or it pads twice.
- **In a sheet with snap points, a tap is a tap.** A press only starts dragging the sheet once it has moved about 6 px. So a label beside a checkbox, a row with a click handler and a text field all answer a mouse or a pen the way they answer a finger. A click or a tap on the sheet while it is still rising no longer drops it to a lower snap point. Once you drag, the spot you pressed stays under your finger.
- **A fling to close that you refuse springs back** to the snap point it came from. It used to slide off the bottom of the screen and stay there, still open.
- **A Dialog or Sheet inside nested shadow roots** now hides only what lies outside it from a screen reader. Two roots deep it used to hide the whole page, the open dialog included. One root deep it hid nothing beside it. Dialogs in the regular page work as before. One more difference inside a shadow root: the page no longer gets `pointer-events: none` on `body` while the dialog is open, so something you stack above the dialog's layer, like a sticky header, now takes a press. The press still closes the dialog, as it did before.
- **A glass sheet blurs the page behind it once.** Its plate was blurring the page under the sheet's graded edge, so the sheet paid for two blurs where it means one. Away from the edge the frost looks as it did.
- The dark theme's shadow colour is now written without a named colour. It is the same colour.

## Home Assistant

- Your bottom sheet gets the square bottom corners, the home-bar padding, the spring back when your held sheet refuses a fling, and taps that never move it. The sheet's own padding now keeps your body above the home bar, so the rule in your sheet CSS that adds `env(safe-area-inset-bottom)` to `.sheet-body`'s bottom padding and scroll padding can go. Left in, the space under the last row doubles on a phone with a home bar.
- Your test for the sheet inside shadow roots should now pass, so its expected-failure mark can come off.
- The dark shadow token now matches what your theme bridge writes.
- One thing is not in this batch. A live dock with no field canvas behind it reads no backdrop, so its plate never darkens over a light page. That holds in the regular page too. In July I decided that a live read never quietly falls back to a guess, and your note asks for that fallback in a shadow root. I want to decide it properly rather than flip it in a patch. Static mode does not read through shadow roots yet either, so for now handing the dock your field canvas, where you have one, is the way to get the darken.

## Atlas

- If a bottom sheet of yours pads its content for the home bar (speedtest's readout sheet did, on the copy I read), drop the inset.
- Your Filters drawer is a sheet without snap points. If its list ever outgrows the screen, it now scrolls inside the drawer.
- The dock over the Filters drawer's top edge: a non-modal sheet sits just under docks on purpose, so a dock stays reachable beside it. I want to look at how your figure's dock is placed before I change anything there, so nothing changes for it in this release.

## daraksha

- Card has a README now. It says a Card's `::after` is yours, and glass draws nothing there. `::before` carries the plate's light, so leave that one alone. The default plate clips its children and its pseudo-elements to its rounded box, but not the Card's own border, `border-image` or shadow, so a frame drawn with `border-image-outset` on the Card itself draws outward.
- The inner rule of your ruled frames stays yours to draw for now. A Card that hands its corner to what sits inside it is planned for a later minor.

## value.js, keyframes, fourier and gaggle

The list under "Everywhere" covers what you will see. The Dialog's 24 px corner and the sheet that stops at its edge are the two you are most likely to notice. Where I would love a second pair of eyes: any Dialog where you set your own corner to work around the 16, and any sheet with snap points that you drag with a mouse.

Thanks,
Mike
