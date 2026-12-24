# Letters for the overlay release

One letter for each site this lane's changes reach, read at the refs named. Not sent.

| Site | Read at | glass-ui pinned |
|---|---|---|
| atlas | `u/o95-r12-atlas` be90b8da | 11.3.1 |
| sci-report | `u/school-grades-sci` 6944eca90 | 11.3.0 |
| value.js | `val-431` 8d68b2a4f | 11.1.0 |
| keyframes.js | `kf662` d1265c38 | 11.1.0 |
| fourier | `f62g` fdee343 | 11.1.4 |
| daraksha | `origin/master` 33b37e7 | 11.1.4 |
| gaggle | `site-r-w6` fde26852, `tranche-c` 3890dbe9 | 11.2.2, 11.0.0 |
| Home Assistant | `master` 7fd65a64d | 11.3.0 |
| invitation | `notes-1223` 64bd5ea, `refine` ee04388 | 11.2.2 |
| gregg | working files, no commit | 11.1.0 |
| parkway | `npig/v3` cc8e18a | 10.1.4 |
| slides | `npig` 3cec2cb | 10.1.4 |
| speedtest | `glass-10.1` 4af04ba0 | 11.0.1 |

`words` is at 26b16ff on glass-ui 3; nothing here reaches it before it moves up. The wedding
tracker's source was not read. speedtest gets no letter: its Dialogs set no `scroll`, its two
Popovers set their own width, and it reads none of the changed names.

## atlas

Hi all,

glass-ui 12 draws a menu, list, popover or hint inside the enlarged figure it was opened
from, so two of your workarounds can go. `src/charts/frame/ChartFrame.css:525` lifts every
popper on the page to `var(--z-fullscreen, 150)` while a figure is enlarged. The token is
removed; the fallback keeps the rule harmless, but delete it, since it also flattens a hint
over a list to one level.

A Dialog now marks the Escape that closes it, so the empty Escape shortcut in
`src/filter/ui/DataDialog.vue:125` and `src/interaction/GlossaryDialog.vue:98` has nothing
left to claim. `src/platform/interaction/dismiss-arbiter.ts:96` already returns on a handled
key and needs no change. `src/platform/chrome/dock/components/DockSearchPalette.vue:246`
looks for the focus veil inside the scrim; it has stood beside it for several releases, so the
rule hides nothing.

Would you look at `src/interaction/HoverCard.vue:1837` with a Dialog open? The card goes to
`body`, and a modal Dialog is now over everything there. And
`src/platform/chrome/dock/components/DockControlSeat.vue:214` sets no width: a Popover is as
wide as its content from now on, up to 21rem.

Thanks,
Mike

## sci-report

Hi all,

One change in glass-ui 12 to look at on your side: a Popover is as wide as its content, up to
21rem, where it was always 21rem. The ones I would open are
`dashboards/svf/report/ReportBody.vue:259`, `dashboards/svf/tool/aside/map/YearDock.vue:203`
and `:217`, and `dashboards/svf/tool/docks/TableDock.vue:113`. If one comes out too narrow, give its
class a width. Your search lists set their own already.

The enlarged map (`dashboards/svf/tool/ToolBody.vue:438`) now stops short of the screen's top
and bottom and scrolls inside; set `max-height: none` on `.svf-tool__enlarged` if it should
fill the screen. Your charts' own `data-reveal-kind` and `data-grades-reveal` are untouched.

Thanks,
Mike

## value.js

Hi all,

Two lines stop compiling cleanly in glass-ui 12: `DialogContent` has no `scroll` any more,
because every Dialog fits the screen and scrolls. Please delete it at
`demo/palettes/browser/dialog/FlagReportDialog.vue:14` and
`demo/palettes/browser/dialog/MigratePalettesDialog.vue:14`.

A Popover now takes its content's width, up to 21rem. `demo/palettes/browser/search/SearchFilterBar.vue:30`,
`demo/palettes/browser/search/TagEditPopover.vue:14` and `demo/shell/dock/ActionButton.vue:48`
set none, so have a look at the three. The comment at
`demo/picker/debug/PointerDebugOverlay.vue:162` says `--z-toggle` is 999; it is `--z-max` now.

That overlay will sit under an open Dialog. If you want it on top, make it a native popover:
`popover="manual"` on the `Collapsible`, `showPopover()` when it mounts and again, after a
`hidePopover()`, each time a Dialog opens. The browser gives a popover its own box, so put this
ahead of `.debug-overlay`'s rule at `:155`:

```css
:where(.debug-overlay[popover]) {
    inset: auto; width: auto; height: auto; margin: 0; padding: 0;
    border: 0; overflow: visible; background: none; color: inherit;
}
```

Thanks,
Mike

## keyframes.js

Hi all,

In glass-ui 12 please delete `scroll` at `demo/app/dock/menu/KeyboardShortcutsModal.vue:91`;
every Dialog fits the screen, and a tall one scrolls. The note above it at `:44` names
`useSpringMount`, which is gone, and so does `test/physics/spring-settle-exact.test.ts:8`.

Your Escape shortcut that stops the animation
(`demo/components/instrument/transport/composables/useControlsKeyboardShortcuts.ts:94`) no
longer runs on the key that closes a Dialog. Before, closing the shortcuts panel with Escape
could reset the transport too.

Thanks,
Mike

## fourier

Hi all,

Four edits for glass-ui 12. `DialogContent`'s `scroll` is gone, since every Dialog now fits
the screen and scrolls: `web/src/components/gallery/GalleryCardModal.vue:120`,
`web/src/components/visualization/ExportModal.vue:93` and, as `:scroll="false"`,
`web/src/components/visualization/FullscreenViewer.vue:119`. Your `max-height: none` there
still wins, so the viewer keeps the whole screen.

Your equation panel (`web/src/components/visualization/EquationPanel.vue:57`) needs no change.
It still hears Escape before the fullscreen viewer round it and marks the key, so the panel
closes and the viewer stays. Please keep that listener on `document`: a Dialog now takes the
key before any `window` listener hears it. The note above it says glass marks nothing; it does
from 12 on.

The search panel borrows glass's menu look by writing `data-reveal="menu"`
(`web/src/components/paper/search/PaperSearchDropdown.vue:191`). Write
`data-glass-reveal="menu"`, or it loses its width, height limit and entrance. The check at
`web/e2e/f-w14-uia-r2.spec.ts:200` looks for the old name.

The fullscreen viewer can lose two workarounds: a menu or a hint opened in a Dialog is drawn
inside it and above it, so the raised `--z-tooltip` and `--z-popover` on `:root` and
`keepOwnMenuPresses` have nothing left to do. The filters popover at
`web/src/components/gallery/GallerySearchBar.vue:140` holds full-width selects and sets no
width of its own; a Popover is now as wide as its content, so please give it one.

Thanks,
Mike

## daraksha

Hi all,

`DialogContent` has no `scroll` in glass-ui 12; every Dialog fits the screen, and a tall
one scrolls. Please drop it at `src/portraits/PortraitsGallery.vue:92`, and take `scroll: true` out
of the object at `src/veil/pages/Leaf.vue:70`. The sheet half of that line stays as it is.

Popovers are as wide as their content now, up to 21rem. `src/palette/StopCard.vue:20` holds
photographs and sets none, so it is the one I would check. `.veil-lock` already sizes itself.

A popover now closes when the focus goes into a frame on the page. Your lock
(`src/veil/Lock.vue:184`) stays open while a word is tried, because `hold` is asked first and
prevents it. At rest it reads the press's target (`:83`), which is then the frame, so the lock
closes.

Thanks,
Mike

## gaggle

Hi all,

One thing in glass-ui 12 will show on the report's popup. A modal Dialog is drawn over
everything on the page, whatever its `z-index`, and your card's ghosts fly over the popup
from a layer at `z-index: calc(var(--z-modal, 140) + 1)`
(`dashboard/src/report/shared/Canvas.vue:227`). They would pass under it. As a native popover the
layer stands on top again. In `layerOf` (`dashboard/src/report/motion/forms.ts:68`), before it
returns:

```ts
if (kind === "top" && "showPopover" in el) {
    el.popover = "manual";
    if (el.matches(":popover-open")) el.hidePopover();
    el.showPopover();
}
```

The browser gives a popover its own box, shrunk to its content, which for this layer is
nothing, so undo it ahead of the `.r-morph--top` rule:

```css
:where(.r-morph--top) {
    inset: auto; width: auto; height: auto; margin: 0; padding: 0;
    border: 0; overflow: visible; background: none; color: inherit;
}
```

I tried your rule with that reset, and the layer fills the screen over an open Dialog as it does
today. `dashboard/src/report/page/Tip.vue:113` and
`dashboard/src/report/page/dock/DockSearch.vue:133` also draw into `body`; if either can show
over the popup, it needs the same.

`dashboard/src/shell/Dock.vue:142` is a Popover with no width set. It will be as wide as its
rows from now on, which I think suits it. The `scroll` on your sheet
(`dashboard/src/report/page/PopupHost.vue:130`) stays.

Thanks,
Mike

## Home Assistant

Hi,

glass-ui 12 removes `useSpringMount`, and `frontend/src/core/sheet.css:149` names its built
file as a source. That list is of 11.3's files, so it needs regenerating with the new version
anyway.

The better news is for the cards: a Dialog or Sheet opened inside a card now stands over the
whole screen, where a card that clips or scales used to crop it. The kit's own layer
(`frontend/src/core/define.ts:107`) is still where everything goes. If you keep
`--overlay-max-block` at `min(384px, 60dvh)` (`frontend/src/styles/scale.css:18`), a long hint
stops at 60 % of a short screen; glass's own value is now 24rem and lets it use the room it
has.

Thanks,
Mike

## The invitation

Hi,

In the admin, please delete `scroll` from the reply editor's Dialog
(`admin/parts/ReplyEditor.vue:67`) when you take glass-ui 12. It fits the screen and scrolls
without it.

`src/menu-leave.ts:593` and `src/extras/page.ts:194` hear Escape on `document`, before a Dialog
marks it, but each looks for an open overlay first, so they work as they are. The theme's dimming veil (`src/theme.ts:71`) sits at the highest
`z-index` there is, but an open Dialog is now above any `z-index`, so a theme change with one
open dims the page and not the Dialog.

Thanks,
Mike

## gregg

Hi,

One selector for glass-ui 12: `.glass-overlay-plate[data-reveal="menu"]` at `src/style.css:311`
becomes `.glass-overlay-plate[data-glass-reveal="menu"]`. Without it the menus go back to
clear glass and to the larger type.

Your dock's Escape listener (`src/components/dockFold.ts:457`) looks for an open overlay before
it folds, so it needs nothing.

Thanks,
Mike

## parkway

Hi all,

When you move to glass-ui 12, `src/components/stage/DepthPlate.vue:132` writes
`data-reveal="overlay"` to borrow glass's entrance, and so does
`src/components/stage/FocusLayer.vue:1006`. Write `data-glass-reveal="overlay"` at both.
`overlay` is what `glass-reveal` does with no name given, so neither card would look different
in the meantime.

Your page keys (`src/lib/keys.ts:128`) look for an open overlay before they act on Escape, so
they need nothing.

Thanks,
Mike

## slides

Hi,

Good news from glass-ui 12: it no longer writes `data-reveal` on its menus and popovers, so
your deck owns that name outright. The `:where(.slide)` you added at `src/styles/deck.css:1014`
to stop the deck's rule hiding the gear menu can go if you like; nothing breaks if it stays.
Your own `v-reveal` (`src/deck/reveal.ts`) is unaffected by glass dropping its copy.

`src/deck/LiveFrame.vue:150` hears Escape from a framed page. A menu open in that frame now
closes when you click outside the frame, too, and when you switch to another window.

Thanks,
Mike

