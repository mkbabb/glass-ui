# 11.2.1 changelog lines, from the menus lane

One line per row, in landing order.

- A seeded EasingPicker curve that matches a catalogue curve keeps that curve's name instead of reading "custom".
- A focus handed back to a Tooltip's trigger after a pointer or touch close (a dialog's close button, say) no longer opens the tooltip. A focus from the keyboard still does.
- CommandDialog passes the attributes set on it to the palette inside it: `ignore-filter`, `multiple` and the rest of the combobox options, and `class`, `id`, `style` and ARIA attributes, which land on the palette's root where before they were dropped.
- The Command list contains its own scroll: a wheel or swipe past its end no longer scrolls the page.
- DataTable's sort button carries its label in the header cell's alignment, so a `headerClass` that aligns the head moves the label too.
- A DropdownMenu row marked `aria-current="page"` rests on half the highlight's fill.
- Pressing a menu row marked `aria-current="page"` (or given `ariaCurrent: "page"` from a render function) closes the menu without emitting `select`.
- Under forced colours, the menu row the pointer or keyboard is on shows a system-highlight outline. The spectrum Slider's thumb reads `--corner-shape-thumb`.
- A Tooltip stands above a Popover, a Dialog and a toast: `--z-tooltip` moves to 170, and a site element set on `var(--z-tooltip)` moves with it.
- A double click on a button that opens a `dismiss="deliberate"` Dialog leaves it open: an outside press in the first half second after the open no longer dismisses it (WebKit took the double click's second press as one). Esc and any later outside press dismiss as before.
- A menu's glyphs share one column. In a group whose rows carry glyphs, a check or radio mark moves to the row's trailing side.
- A Command that opens with a value chosen shows that row in its list.
- Below 30rem, a Select's sheet opens clear of its trigger: under a trigger in the upper half of the screen, and as a rounded card 16 px in from each side above a trigger in the lower half. A list opened while its trigger is off screen rises from the foot as before. The sheet holds its place on the screen while it is open, as the sheet at the foot always has, so a page scrolled under it moves the trigger and not the list.
- Below 30rem, a Select's sheet shows the name of the field it sets and takes it as the list's accessible name.
- An element morph runs on its spring's own settle time. A reveal started while its plate is on screen, from a new trigger or after the plate has come to rest, lets the plate fade where it stands on its exit clock before it blooms from the trigger. A plate its host hid without a conceal (`v-show`) blooms from the trigger at once.
- Menus, Select lists and Popover panels take a firmer plate at every width, so the page behind them no longer reads through, and every line on them clears 4.5:1 over light and dark pages.
- A press on a Button lasts until its pointer comes up, even when a list or menu opening on that press takes the page's pointer, so a Button inside a Select's trigger shows its press. Where nothing has taken the pointer, sliding off a Button still releases it at once. Only the pressing pointer's own release ends the press, so a second finger lifting leaves it down.
- Below 30rem, a Select's sheet opens without the scroll buttons at its ends; it scrolls by touch, wheel and keys, and its faded edges show there is more. `cn()` keeps its result for each class string it has worked out (up to 1,024 of them), so a list's rows and a component's later renders skip the class-conflict walk. Both shorten the time from the press to a sheet's first frame.
