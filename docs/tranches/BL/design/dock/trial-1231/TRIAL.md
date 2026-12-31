# Try the new dock: glass-ui 12.0.0-dock.0

It is glass 11.4.2 with the new dock and the drag lens in it. It is not on npm. Take it on a branch. Four other things on your pages change with it:

- **Rounder controls.** Buttons, chips and toggles are capsules; fields have 16 px corners, cards 20, dialogs 28.
- **No soft shadows.** `--shadow-sm` to `--shadow-2xl`, `--shadow-soft` and `--shadow-elevated` are empty now, so a rule of yours that reads one draws nothing, and so does a name you point at one. For a shadow of your own, write its value in the rule. Set on `:root`, the name brings glass's shadows back as well.
- **Stronger edges.** The line round a card or field is 12 % of the ink and round a panel that floats 14 %, where they were 4 and 5; in dark 14 and 16. `--glass-edge-page` and `--glass-edge-floating` set them.
- **The dark toggle is redrawn**: a brown sun and a blue moon, where 11.4.2 drew both in the ink. `--toggle-tone: currentColor` on it, or on what holds it, gives the one ink back. This is not the pop-up-book toggle, which comes later.

## Install

```sh
mkdir -p vendor && cp <this folder>/mkbabb-glass-ui-12.0.0-dock.0.tgz vendor/
npm install --save-exact ./vendor/mkbabb-glass-ui-12.0.0-dock.0.tgz   # add -D if glass is a dev dependency
rm -rf node_modules/.vite                                             # or the dev server serves the old one
```

Commit `vendor/` and the lockfile, so a build elsewhere finds the file. The peers are 11.4.2's: keyframes.js 6.6.1, value.js 4, reka-ui 2.10. If a package of yours asks for glass `^11`, npm refuses: widen its range or add an override. To go back, install 11.4.2 again. `keyframes.patch` and `daraksha.patch` beside this file are those two sites' change, their own tests aside (daraksha's look for `.dock-plate` in 9 files): put the file in `vendor/`, `git apply` the patch, then `npm install`. `ATLAS.md` lists atlas's.

## Do these first

1. Search your code for `dock-plate`. It is now `dock-glass`, one layer under the whole dock. A rule that hid, faded or coloured the old plate does nothing until you rename it.
2. Take `shape` off every `GlassDock`. Every dock of one line is a capsule.
3. Take any `view-transition-name`, `opacity` under 1, `filter`, `mask` or `clip-path` off the dock and everything that holds it, at rest. Any of them stops the blur, and the page reads sharp through the dock. For a bar that two pages share, see "Page changes".
4. Put `aria-current="page"` on the seat of the page you are on. `active` alone writes `aria-pressed`, and the lens and the gliding mark look for `aria-current`.
5. Search for every name that has gone: `grep -rnEf gone.txt src` (`gone.txt` is beside this file). The rows below say what takes its place; a name with no row has nothing in its place, so delete the line.
6. Give every dock that folds a `#collapsed` face, a `ControlsDock` too: the icon of the page you are on, or of what the dock holds. Without one it folds to three dots, or, where it has a `#persistent` or `#persistent-end`, to those controls alone; and on a phone it never folds.
7. Delete any build step that rewrites glass's files for a fault of 11.4.1 or before. A step that checks for the old text stops the build.

## The parts

| 11.4.2 | Now |
|---|---|
| `GlassDock` `shape` | gone |
| `GlassDock` `background-canvas` | still accepted, does nothing |
| | `lens`, new, on by default |
| `GlassDock` `hover-intent` unset | reads `--dock-intent`, 60 ms |
| a dock a hover opened folds after half the time you spent in it, 0.4 to 6 s | after 2.4 s. One that a press, `collapse="open"` or `expand()` opened folds after 6 s; `--dock-linger` on the dock changes that one |
| slots `default`, `collapsed`, `persistent`, `persistent-end`, `capsule` | the same. `capsule` stands 12 px off, was 8 (`--dock-capsule-gap`); set under 10 px, a neck of glass joins the two at rest |
| slot `search` | gone, with `useDockSearch` |
| | slot `rim`, new: drawn over the glass and under the places |
| | A `DockSeparator` as the last thing in `#persistent`, or the first in `#persistent-end`, now parts that end into glass of its own, folded too, and draws no line. A dock that folds with no `#collapsed` is then that glass alone |
| `GlassDock` events | none, before or now. Its ref keeps eight: `expanded`, `isPinned`, `isHeld`, `isTransitioning`, `expand`, `collapse`, `keepOpen`, `release`. `graspHeld` is gone from it; `data-held` on the dock says the same |
| `Popover` `keep-dock-open` | not read: a popover, menu, select or sheet opened inside a dock holds it open by itself. One opened by a control you teleport in still needs `keepOpen()` and `release()`, or `DockOutlet` |
| `DockControl` `as`, `as-child` | not props any more. `as="a"` with an `href` still works; `as-child` does not |
| `DockTrigger` `for="dropdown"` drew no arrow | it draws one, as a select does; hide `.dock-select-trigger__chevron` to be without it. A trigger's words are `--type-small`, as a place's are; a size of yours has to be outside any layer to win |
| `DockSeparator` `anchor` | gone |
| `DockLayerGroup` `orientation`, `switcher-position`, `motion` | gone: it takes its dock's axis |
| `DockBackgroundToggle` | gone: a `DockControl` with `:active` that calls your `pause()` and `resume()` |
| `useDockContext`, `provideDockContext`, `DOCK_CONTEXT_KEY` | gone from `/dock`; `useOptionalDockContext` stays |
| `useDockCtaReceive` from `/dock` | from `/motion` |
| | `ControlsDock`, new: a corner dock for up to six controls. `label`, `corner` (`bottom-end`), `within` (`viewport` or `parent`), and the slots `default`, `collapsed`, `persistent`, `persistent-end`. One control never folds; two or more do, so give it a `#collapsed` |
| | `DockOutlet`, new: `<DockOutlet to="my-dock" region="run">` puts a page's controls in the `GlassDock` with that `id` |

## What a site's CSS can reach

| 11.4.2 | Now |
|---|---|
| `.glass-dock > .dock-plate`, `.dock-capsule-plate` | `.glass-dock > .dock-glass`, one for both |
| `.dock-controls > .dock-persistent`, `.dock-controls > .dock-capsule` | `.glass-dock > .dock-persistent`, `.glass-dock > .dock-capsule` |
| `.dock-controls > .dock-layers` | the same, but `.dock-controls` has a box now and is `position: relative` (it was `display: contents`). If you place the row against the dock yourself, make it `position: static` |
| | the dock's own box lets a press through where no glass is |
| `data-morphing` while it folds or opens | the same, always empty: the value `resize` is gone, and `data-fading` |
| `--dock-expand-t`, `--dock-expanded-px`, `--dock-capsule-px`, `--dock-collapsed-px` | gone. What you scaled or faded by them stands at your fallback. Delete it: glass cuts and fades the row itself. To move a dock as it opens, write the place it should land (`.my-dock.expanded { translate: … }`) with no transition; its spring carries it |
| `--glass-veil-dock`, `--glass-border-dock`, `--glass-edge-dock`, `--dock-surface-blur` | `--dock-strength`, on the dock (below) |
| `--shadow-dock`, `--shadow-dock-override`, `--shadow-dock-collapsed` | gone: a dock has no shadow |
| `--radius-dock`, `--radius-dock-card`, `--dock-card-radius` | gone |
| `--dock-plate-*` (border, width, inset, tier) | gone: one even line, `--glass-border-floating` |
| `--dock-active-*`, `--dock-control-active-bg`, `--dock-selected-accent` | gone. `--seat-tone`, on a seat or the dock, is the chosen seat's hue; glass sets how light it is |
| `--dock-control-hover-bg`, `--dock-control-press-bg`, `--dock-icon-hover-bg` | gone. `--dock-hover-step`, a share of the ink, 6.5 %, 5 % in dark |
| `--dock-fg-on-aurora` | `--dock-ink` |
| `--dock-control-radius` | gone: a seat's corner is half its height |
| `--dock-tab-h`, `--dock-tab-min-height` | gone: a seat with words is as tall as `--dock-control-size` |
| `--dock-trigger-padding-block`, `-inline` | `--dock-tab-padding-block`, `-inline` |
| `--dock-icon-glyph`, half the seat | seven tenths: an icon alone in its seat. For the old size set `--dock-icon-glyph-ratio: 0.5`. Beside a word glass draws an icon 1.5em; if you size one there yourself, use that |
| `--dock-open-seat`, `.dock-seat-label` | gone: the chosen seat no longer opens to its name |
| `--glass-specular-*`, `--glass-rim-*`, `--dock-control-specular-size` | gone: no painted light |
| `--dock-density-comfortable-*` (control-size, layer-height, padding, gap), `--dock-icon-padding`, `--dock-layer-gap` | the same. With no `-padding-inline` of yours, the ends take the block padding, 8 px, was 12 |

## The lens

Press the chosen place, or press any place and slide 6 px. The mark lifts 6 px past the bar, shows what is under it 1.15 times larger, follows the hand, and presses the place it lands on, once.

- **Where:** an open dock's row with a seat marked `aria-current` and one or more beside it of the same kind (links with links, buttons with buttons), up to the next separator. A seat that opens a menu is not a place. Every pill `SegmentedTabs` has it too.
- **Off:** `:lens="false"` on the dock or the strip.
- **A row that scrolls:** a finger on the chosen place lifts the lens and a finger on any other place still pans the row. Held at an end, the lens carries the row along.
- **Your click handler** hears an ordinary click. If the page does not change within 1.5 s, the lens goes back.
- Reduce Motion: the mark follows the hand and nothing lifts or grows.

## Vertical docks

`orientation="vertical"`, as before. The dock shows whole seats only, with a whole pad at each end. It is never longer than the window less 16 px at each end (less, if you stand it nearer), or than the box in the page that would cut it, and its row scrolls for the rest. `--dock-max-block-size` still caps it.

With a `#collapsed` face and no `#persistent`, `#persistent-end` or `rim`, it folds round the chosen place, where that place stands, and opens from it; the other icons fade where they are. Give `#collapsed` the chosen place's own icon and that icon never changes. The folded dock keeps its open length in your layout, and the page beside its glass takes the pointer.

## The glass

The page's card colour at 80 % in light and 78 % in dark, over a 10 px blur; what is left clear is lit a little in light and dimmed in dark. No colour, shadow or light of its own.

- **A site may set, on the dock:** `--dock-strength` (0.8, 0.78; for dark, set it under `.dark`), `--dock-ink`, `--seat-tone`, `--dock-hover-step`, `--dock-capsule-gap`, the density names above. A rule of yours outside any `@layer` wins.
- **Leave alone:** anything that starts `--_`.
- **Look at a slider or a progress bar in the dock.** Last in the row, it ends about 5 px from the dock's round end: give it a `margin-inline-end` of 8 px. The glass is near the card's own colour now, so an empty track you painted for the old grey dock may not show. Set `--glass-slider-track-background` on `.glass-dock` to about 14 % of the ink.
- `backdrop-mode="static"` is solid card with no blur. For a dock that lies on a card of yours, hide its `.dock-glass` and set `--dock-ink` to the card's ink.

## Page changes

Put `data-route-chrome="my-bar"` on the dock or its wrapper and change pages through `routeTransition()` from `/motion`. It names the bar for the change and takes the name off after. With your own `startViewTransition()`, set the name just before the call and remove it when `finished` settles.

## Not right yet

- A side dock with a `#persistent` or `#persistent-end` folds round that part, so its buttons travel with the glass, 246 px in one we read, and come back.
- Change the page while a side dock is folded, and for about 50 ms two discs of glass show, the old page's and the new.
- The lens costs more than it should: the browser works out styles in every frame of a drag, 3.5 ms a frame on a dock.
- A side dock too long for its room shows whole places when they are all one size with no divider, in wrappers with `display: contents` too. With a divider in the row, the last place shown can be cut at the end of the dock, 32 of its 40 px in one we read. Nothing stands outside the glass.
- A side dock in a 440 px box shows one place at a time, so the lens lifts from that place alone.
- A coloured word (`--seat-tone` in a sea blue) is only a little stronger than its neighbours in light.
- None of this package has been read in Safari on your site. Glass's own demo was, on the lens alone.
- A row on a phone may use the window's whole width before it scrolls: keep yours a little shorter.
