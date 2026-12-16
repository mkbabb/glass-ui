# BM-6: the sites

Read 2026-12-15 by the build seat (round 1 at 15:55, re-read in round 2 at 17:00 and in round 3 at 00:30 on 2026-12-16, each time at the same commits), each read-only at its origin/master; atlas also on its live line, the local `u/lv-atlas` branch of `~/Programming/atlas`. Counts are imports of glass's overlay entries, read with `git grep` at that commit. Nothing was changed in any of them.

| Site | Read at | glass there | Overlay parts it mounts | What it sees in 11.4.0 |
|---|---|---|---|---|
| atlas (live line) | `~/Programming/atlas` `u/lv-atlas` `d581ebb` | 10.1.0 in its package file | Select 10, Dialog 6, Sheet 6, Popover 5, Tooltip 4, menu 2, Command 2, ExpandableContainer 1 (`src/charts/frame/ChartFrame.vue:572`, with `origin` and the default collapse button) | Popovers fade in place; menus and Selects show their first row at once and fade in place; centred Dialogs fade in place over one blur, the frost now sitting on the plate; the palette's frost sits on the palette at its fixed top. The expanded figure's collapse button arrives and leaves with the figure and stays above the open figure dock. Its expanded body (`.frame-expand__body--fullscreen`, `block-size: 100%`) lays out as before: with glass's own button the panel stays a block |
| sci-report | `bbcbd503` | 7.0.0 | Select 1, ExpandableContainer 1 | Nothing until it moves to 11; then as atlas |
| value.js | `b447e4304` | 11.1.0 | Dialog 26, Select 16, Popover 15, dropdown menus 13, Tooltip 22, hover cards 7, Sheet 2 | Popovers and hover cards fade in place; menus and Selects open showing a row and fade in place; Dialogs fade in place over one blur that sits on the plate |
| keyframes | `keyframes.js` `fae4b7c4` | 11.1.0 | Tooltip 48, Popover 3, Select 3, Dialog 3, menu 2, Sheet 1 | The same, on its popovers, menus, Selects and Dialogs |
| fourier | `fourier-analysis` `8fa4188` | 11.1.0 | menu 11 (the dock's at `web/src/components/layout/AppDock.vue:667`), Popover 7, Dialog 7, Select 5, Tooltip 3, Command 1 | The same; the about card (`AppDock.vue:722`) no longer slides as it closes, and the palette's frost sits on the palette |
| daraksha | `33b37e7` | 11.1.4 | Tooltip 16, Popover 8, Dialog 3, Sheet 2, menu 1, Command 1 | Popovers fade in place; Dialogs fade in place over one blur on the plate; the palette's frost sits on the palette. Its scripture page's right press is its own handler, not glass's context menu |
| gaggle | `origin/site-redesign` `15780887` (origin/master `648b2b05` carries no glass) | 11.1.0 | Popover 20 (most `side="top"` in its docks), Dialog 16, Sheet 16, Select 2, menu 1 (`dashboard/src/shell/Dock.vue:195`, `:232`) | Its docks' popovers no longer drop 8 px as they close; its menus grow from the row nearest the button. Its dialogs are sheets, which keep their slide and their own blur, so the one-blur change does not reach them |
| Home Assistant | `hassio-config` `a820751bb` (2026-07-05) | none at origin/master | origin/master carries no frontend; the floor menu the wave cites (`frontend/src/tiles/dock_menu.ts:43`) is not on it | When its frontend is on 11.4.0: the floor menu shows its first row at once and fades in place. Its modal, a Dialog holding a sheet, keeps its slide and its frost as today |
| the invitation | `~/Programming/wedding` `master` `5f77d43` (no remote) | (its package file names no version) | Dialog 2 (the admin's remove-reply confirm and reply editor), Tooltip 6 | The admin's two dialogs fade in place over one blur that sits on the plate. The letter on the guest page is the site's own, not glass's |

No site passes `origin` to a glass Dialog, and none fills `#fullscreen-chrome` (read on each with `git grep`), so the Dialog's no-longer-returning exit, the origin plate keeping its own blur, and the column a head row brings change no shipped page. atlas's `origin` is on its ExpandableContainer, whose return to its origin is unchanged. No site keeps content on the layers from the dim's (50) to the plate's (140) while a dialog is open (`git grep` for `z-index` 50 to 139, `z-[…]` and the glass rungs between): fourier's paper search results stand at `--z-popover` only while a search is open, and daraksha's `z-index: 60` is the word its ink animation flies, so the frost now lying over the dim's layer and the plate's tint over what stands above it change no shipped page either.

## Letters

Each letter goes to a site that sees a change, in the order of the table.

### atlas

Hi atlas,

11.4.0 makes every floating surface leave by its fade where it is. A popover no longer slides a few pixels toward its side on the way out, and a menu or a Select no longer shrinks back into its button: the whole list stays in view while it fades. A Select that opens as a sheet on a phone still leaves the way it came, down past the foot of the screen, so your section list's film should read the same.

Menus and Selects also show their first row on the very first frame now. Before, the grow started from a strip with no height, because the button's size is only measured after the list mounts.

A centred Dialog fades where it stands instead of shrinking, and it carries one blur under it, the focus veil, with its plate a tint over that. The veil's frost now sits on the plate itself, full under every part of it and easing off around it, where before it was a fixed square at the middle of the screen that a wide or tall dialog's edges could reach past. The command palette's frost sits on the palette at its fixed top in the same way. The veil also comes in and leaves with the dim rather than lagging it.

One change touches your figures directly. The collapse button of an expanded figure (ChartFrame's ExpandableContainer) now sits inside the panel, so it grows in with the figure from its resting box and leaves with it, rather than standing in the corner from the first frame. It stays above the figure's own tools, so the open figure dock at 390 doesn't cover it. Your expanded body fills the panel as before. If you ever put a head row in the chrome slot, the panel becomes a column: the row keeps its height and the figure below it takes the rest on its own. The figure's way back to its place is unchanged. Could you film one expand and collapse on a chart page at 1440 and 390, with the figure dock open, once you pick up 11.4.0, and tell me if the button's arrival reads right to you?

The press-and-slide you asked for on the phone section list isn't in this build. It turns out it has to be switched on at the list's trigger rather than the list, so the first press can open it and keep the finger's slide from scrolling the page. I'll send its exact prop when it lands.

Thanks,
Mike

### value.js (for value.js, color, daraksha, keyframes and fourier)

Hi value.js,

Here is what 11.4.0 changes for your sites' popups.

- Popovers and hover cards fade out where they are, without the small slide toward their side.
- Dropdown menus and Selects show their first row on the first frame and grow from there. Their exit is a fade alone, with the whole list in view to the last frame.
- Centred Dialogs fade out where they stand, without the shrink, and there is one blur under each, the focus veil, which now comes and goes with the dim. Its frost sits on the dialog itself, full under all of it and easing off around it, so a long form's top and foot are frosted too.

On your reading of an opening as done by 200 ms: held at 200 ms, a five-row menu shows all five rows in both browsers I test, on today's spring. A shorter spring is on the way and only brings that earlier.

The short phone Select that opens at its field isn't in this release. Its form has to be settled together with atlas's phone Select first, and I'll write when it is.

For fourier: the dock menu in AppDock and the four in the animation controls take the same grow and fade, the about card no longer slides as it closes, and the command palette's frost now sits on the palette at its fixed top rather than at the middle of the screen. For daraksha: your popovers and dialogs take the same, the palette gets the same frost, and the scripture page's right press is your own handler, so nothing changes there. For keyframes: the same on its popovers, menus, Selects and dialogs.

If a film of any of these shows a frame you don't expect, send it and I'll read it against the build.

Thanks,
Mike

### gaggle

Hi gaggle,

In 11.4.0 your docks' popovers fade out where they are rather than dropping a few pixels as they go, and the dock menus grow from the row nearest their button and leave by their fade with the whole list in view. Your dialogs are sheets, and sheets keep their slide and their own blur, so they look the same as today.

Nothing for you to change. If the freshness card or the find card reads differently to you on the way out, I'd like to see it.

Thanks,
Mike

### Home Assistant

Hi Home Assistant,

When your frontend is on 11.4.0, the floor menu shows its first row on its first frame and leaves by its fade, with the whole list in view, rather than shrinking back into its button. Your modal, the dialog that holds a sheet, keeps its slide and its frost as today.

Four questions, so the next build fits the app:

1. Which of your overlays load in the app's first chunk: the floor menu, the dialog with its sheet, any popover?
2. Is one blur per modal enough in the app? A centred dialog now carries one, the veil, sitting under the whole plate, with the plate a tint over it. Your sheet's frost is unchanged; if you measure more than one live blur under it in the app, tell me and I'll bring it to one.
3. On the press-and-slide for the floor menu: when you say a row the finger only passes never fires, do you mean only the row under the finger when it lifts fires, and a lift outside every row fires nothing and leaves the menu open? That is how I've drawn it.
4. That slide has to be switched on at the menu's trigger, not the menu, so the first press can open it and keep the finger's slide from scrolling the page. Would you set it on the floor menu's trigger when it lands? I'll send the prop's name with it.

Thanks,
Mike

### the invitation

Hi,

A small one for the admin pages in 11.4.0: the remove-reply confirm and the reply editor now fade out where they stand instead of shrinking as they close, and each carries one blur under it rather than two, with that frost sitting under the whole dialog. The guest page's letter is your own, so it doesn't change.

Thanks,
Mike
