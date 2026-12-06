# Notes to the sites, for glass-ui 11.2.1's menus

Each note goes to its site as written below.

## atlas

Hi,

11.2.1 changes several things you asked about in atlas's menus, lists and reveals.

A Select on a phone no longer opens over its own field. When the field sits in the upper half of the screen, the list rises from the bottom and stops just under it. When the field sits lower, the list opens as a rounded card that ends just above it, 16 px in from each side of the screen. If a list is opened while its field is scrolled off the screen, it rises from the bottom as it used to and stays on the screen. Once open, the list holds its place on the screen, as the bottom sheet always has: if the page scrolls under it, the field moves and the list stays put. It also opens without the scroll buttons at its ends; it scrolls by touch, wheel and keys, and its faded edges show there is more. The list also shows the field's name at its top, taken from the field's label or its aria-label, so a list opened from inside a sheet says what it sets.

Menus, Select lists and popovers are firmer. Their plates now let through about a fifth of the page behind them, where they used to let through about four fifths, so a headline or a busy chart behind a menu no longer reads through it. If a surface of yours sets its own glass level on a menu, yours still wins.

The reveal you asked about reaches atlas only if a readout calls `useLiquidReveal` again; nothing in atlas calls it today. If one does, its bloom runs on the spring's own settle time, 0.58 s where it used to run for 1.68 s, and a second pick after that blooms from the county you picked, rather than sitting still. A pick while the readout is still on screen lets it fade where it stands, in about a fifth of a second, and then it blooms from the new county, so nothing jumps from one county to the other. A readout hidden with `v-show` between picks blooms from the new county at once.

A tooltip no longer opens when a click or a tap closes a dialog and focus goes back to the tooltip's trigger. A focus from the keyboard still opens it.

I measured the insertion cost you reported for the `:has()` rules without a subject. On 11.2.0, a page with them and the same page without them come within 0.2 ms of each other (3.0 against 2.8 ms), so 11.2.1 changes nothing there. The rules in question belong to the dock's grasp, and giving them a subject means a new class that anyone who mounts the grasp has to add. That change waits for the next minor release.

Last, I looked for the panel that grows when you pick something in it. glass's Select keeps its size across a pick, at desktop and phone widths, and a Popover sizes to whatever its content is. So I think the growth is the panel's own content changing height on the pick. Could you check which element changes height in your panel, and send me the before and after heights if it turns out to be one of glass's?

Thanks,
Mike

## fourier

Hi,

Two of your notes on the menus are answered in 11.2.1.

The section menu now marks the page you are on: that row rests on a light fill, half the strength of the highlight, so it stays distinct from the row under your pointer. Pressing that row closes the menu and leaves you where you are, rather than sending a select. The glyph-to-label gap you asked for was already in 11.2.0.

The contents list on the paper page no longer lets the article's text read through it. Popovers and menus are now firm enough that nothing behind them competes with their rows, in light and in dark. Your paper search's results panel uses the same plate, so it firms up too.

Two more things you may want to act on:

- A tooltip now stands above a popover, a Dialog and a toast everywhere. Your fullscreen viewer still sets the tooltip's layer to the modal's plus one and the popover's to the modal's plus two, so inside fullscreen a tooltip still opens under a popover. Dropping the tooltip line from that rule fixes it, since glass's own tooltip layer is now above both.
- CommandDialog now passes `ignore-filter` and the other options you set on it through to the palette inside it. The paper search uses a Dialog with a Command only because CommandDialog used to drop that attribute, so it can move to CommandDialog whenever you like. What you have keeps working.

Thanks,
Mike

## color

Hi,

In 11.2.1 the popover and menu plates are firm enough that the swatches behind a popover no longer smear through its labels, and the colour field no longer shows through the phone menu. Every row on those plates clears 4.5:1 over a white, black or cream page, in both themes, shortcuts included. The plates keep their blur and their tint, so they still read as glass, just a denser one. If a particular plate of yours should stay clearer, setting `--glass-level` on it still overrides the default.

You asked about the invalid-colour badge sitting under the field's help popover. A tooltip's layer now stands above a popover's, and your badge sits on the tooltip's layer, so in 11.2.1 the badge shows above the help popover. It now also shows above a Dialog and a toast.

Your delete confirms now survive a double click in WebKit. The double click opened the confirm on its first click, and WebKit took the second press, which lands on the scrim a few ms later, as a press outside the confirm and closed it. In 11.2.1 a `deliberate` Dialog ignores an outside press in the first half second after it opens, without the shake a locked dialog gives. Escape and any later press outside still close it, and `free` and `locked` dialogs are unchanged. I read it in Playwright's WebKit and Chromium, not in Safari itself, with the confirm opened both through a DialogTrigger and by setting `open` on the button's click, so the destructive-seat specs you held should pass once you're on 11.2.1.

You profiled a Select opening as a phone sheet at 390 px with 4x CPU, and asked for 100 ms to its first frame. On a test page with an 18-option Select, the median of five opens reads 89 to 90 ms on 11.2.1, in six sets of five, where 11.2.0 reads 74 to 90 ms on the same machine. With the machine under heavy load both read slower, up to 105 ms on 11.2.1 and 121 ms on 11.2.0. The sheet now stops clear of its field, so 18 options no longer fit and the list scrolls, and a scrolling sheet used to mount the scroll buttons at its ends in its first frame. On a phone the sheet now opens without them: it scrolls by touch, wheel and keys, and its faded edges show there is more. Glass also works out each class string once now, rather than once per row. Together they keep the open within a frame of 11.2.0's, and a second open is quicker than before (40 ms against 50). Your two larger asks, keeping the rows mounted between opens and placing the sheet without floating-ui, both need changes inside reka-ui, the library under glass's Select: it rebuilds the rows on every open and always positions the list through floating-ui. I've left those for reka. Your page has far more elements than my test page, so could you profile the open again on 11.2.1 and send me the numbers?

Thanks,
Mike

## daraksha

Hi,

Your surah finder will open with the chosen surah in view in 11.2.1. A Command that opens with a value already chosen now scrolls that row into its list in the first frame it paints, with no animation and no change of focus. I checked it with 120 rows and the 93rd chosen, in Chromium and WebKit.

A few smaller things from your notes:

- Attributes you set on a CommandDialog, such as `ignore-filter` or `multiple`, now reach the palette inside it.
- The popover trigger inside a tooltip already keeps its anchor in 11.2.0: its panel opens 4 px under the button, centred.
- A menu opens to a click under a paused test clock in 11.2.0. I read that in desktop Chromium only. Your clock specs also run in the phone project, with touch, and I have not read that one, so I'd keep the workaround there until you've tried it.

You'll also see two changes in your menus. Their plates are firmer, so the page behind no longer reads through them. And in a group whose rows carry icons, a check mark moves to the row's trailing side, so the icons stay in one column.

Thanks,
Mike

## keyframes

Hi,

Three of your notes are answered in 11.2.1.

The easing dropdown's seeded curve keeps its name: open the picker on ease-in-out and it says ease-in-out, not custom.

The edit button inside the dropdown's trigger now shrinks when you press it. The list opens on that same press and takes the pointer away from the page, and the button used to let go of its press before it drew a frame. A press now lasts until the mouse button or finger comes up, wherever that is. Where nothing has taken the pointer, sliding off a button still lets it go at once. Every glass button inside a trigger that opens on the press gets the same fix, so nothing changes on your side.

A tooltip no longer opens when a tap or a click closes a dialog and focus goes back to the tooltip's trigger. A focus from the keyboard still opens it.

Two more changes show in your menus. Their plates are firmer, so the page behind no longer reads through them. And in a group whose rows carry icons, a check mark moves to the row's trailing side, so the icons stay in one column.

Thanks,
Mike

## Home Assistant

Hi,

The light menu that let a dark headline show through as a band behind one row should be fixed in 11.2.1. Menu plates now let through about a fifth of what is behind them, where they let through about four fifths, and their rows read at 4.5:1 or better over a white, black or cream page in both themes. If the band still shows on your dashboard, a frame of it would help me find what is left.

The menu that landed 3 px off its place and then snapped is already right in 11.2.0: the plate is at its final place on the first frame it paints.

Thanks,
Mike

## gaggle

Hi,

You asked for DataTable's sort button to follow a header's `headerClass`. In 11.2.1 it does: a `headerClass` that aligns a column's head to the right carries the sort label to the right too, and the label stays centred in the button's height.

Two more changes show in your menus. Their plates are firmer, so the page behind no longer reads through them. And in a group whose rows carry icons, a check mark moves to the row's trailing side, so the icons stay in one column.

Thanks,
Mike
