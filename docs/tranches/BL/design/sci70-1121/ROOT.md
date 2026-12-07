# The sci70 lane: causes, cures, and what is on disk

Build seat, round 1, 2026-12-07 from 03:41 EST. Model `claude-opus-5-5`. The witnesses and states are in `LANDING.md`, and the reply to the sites is in `SITES.md`.

## R70-2: the static dock's second veil

**Cause.** A custom property's `var()` is substituted where the property is declared. tokens/glass.css declares `--glass-plate-{wash,quiet,resting,floating,overlay,chassis,dialog}` and `--glass-blur-{wash,quiet,resting,floating,overlay}` at `:root`, each composed from `--glass-level`, which is 1 there. `--control-surface-bg` and `--control-surface-blur` read them, also at `:root`. `.glass-dock[data-backdrop-mode="static"]` set `--glass-level: 0` on the dock, but that reached only rules that compose at the element: `@utility glass-plate`'s `--glass-veil` and the segmented indicator (`.glass-capsule`). A segmented track (`.glass-capsule-track`, `background: var(--glass-plate-quiet)`) and a Select trigger (`.control-surface`, `--control-surface-bg`) painted the quiet rung's ink over the plate at level 1, which was a second veil, and the trigger kept `blur(14px) saturate(1.5)`. The comment at adaptive-legibility.css:86-91 said the level held every nested surface at its solid endpoint. It did not.

**Cure.** The static arm declares the same seven plate recipes at the dock, copied from glass.css, and `--control-surface-bg: var(--glass-plate-quiet)`. It sets the five blurs to `none`, as `.glass-opaque` does, and `--control-surface-blur: var(--glass-blur-quiet)`. They now resolve at the dock's level and ink: a nested rest fill is `--card` under whatever `--glass-veil-ink` the dock carries, and no nested surface samples a backdrop. Three level-composed tokens are left as `:root` composed them, on purpose, so that a hover and an edge still read on the plate: `--control-surface-bg-hover` and the two rims, `--glass-rim-top` and `--glass-rim-bottom` (glass-fx.css and dark-arm.css). The dock's control fills (`--dock-control-hover-bg`, `--dock-control-active-bg`) also stay. The rule that turned off the capsule's and the track's backdrop-filter is gone: the blur re-point covers it. The comment is corrected.

**Why at the dock and not at `:root`.** Moving the recipes off `:root` would change every surface on every page. The `.glass-opaque` re-point is the precedent for re-declaring at an element.

**The duplication.** The recipes now exist twice. `tests/styles/dock-static-edge.test.ts` walks every token sheet and fails when a token composed from `--glass-level` is not handled at the static dock: a colour must carry the root's recipe byte for byte, a blur must be `none`, and only the three named tokens may be left out.

**Rider, the same trap elsewhere (not built).** `.glass-opaque`, `[data-surface="opaque"]` and `[data-plate="firm"]` set the level on an element in the same way, and their nested surfaces read the `:root` composites too. That has the same cause, but no report asks for it, and its look is not this lane's to change.

## R70-6: the thumb's target under a coarse pointer

**Cause.** The coarse block gave a target only to the ends of a range (`.glass-slider[data-range] .slider-thumb::after`), and each end reached outward only: the lower end by `p·slop` back and the upper end by `(1 − p)·slop` on. At the ends of the travel (p = 0 for the lower end, p = 1 for the upper) the reach is 0, so each target was the 20 px disc wide (44 px tall). sci's NSLP range rests at both ends. A single thumb had no target at all.

**Cure.** Every thumb's `::after` reaches `p·slop` back and `(1 − p)·slop` on, so it is `H + slop` = the floor (44 px) wide, as tall as the box, centred on the thumb mid-travel, and inside the box at both ends. It paints nothing, and the painted disc is unchanged. Two ends set within a target's width of each other now share ground, and the later end's target lies over the earlier end's disc. A touch or pen press is held by `onPress` and replayed on the intent's target, so `nearestThumb` in Slider.vue replaces that target with the thumb whose centre is nearest the press along the track. The CSS-only variant (`w-dist-cssonly`) shows this step is needed: there a tap on the lower end's own disc focused the upper end.

**Rider (mouse on a touch-first device).** A mouse press is not held: it goes straight to reka, which focuses the thumb the pressed element belongs to. On a device whose primary pointer is coarse and that also has a mouse or trackpad, a mouse press on the lower end's disc while the two ends sit within 24 px of each other takes the upper end. A fine-pointer device has no targets, so it is unaffected.

## R70-6: one Escape, one layer

**Cause.** reka 2.10.1's DismissableLayer closes the top layer from `onKeyStroke("Escape")` on `window`, which it adds when the layer mounts. It checks that it is the highest layer, emits `escapeKeyDown`, and dismisses unless the key was prevented. It never calls `preventDefault()` itself. `window` listeners run in the order they were added. sci's PlaceSheet adds `if (e.key === "Escape" && !e.defaultPrevented) emit("close")` on mount, before any Select opens, so it ran first, found the key unmarked and closed the sheet. reka's stack does keep one Escape to one layer among reka layers: in the witness a Sheet under a Select stays open on v11.2.0. The listener that closed the lower layer was the page's own, so the cure has to come before it.

**Cure.** `_shared/overlay/escape.ts` (`useLayerEscape`) adds a `keydown` listener on `document` while the layer is open. `document` in the bubble phase runs after every element on the key's path, so a field that clears on Escape still gets it first, and before any `window` listener. The listener takes the key only when its layer is on top. A layer is on top when no open `[data-dismissable-layer]` follows it in the document or sits inside it. A popper's content element is its wrapper, so the layer is looked up inside it, and a layer on its way out (`data-state="closed"`) leaves the key alone. The listener asks the layer's `escapeKeyDown` listeners. If none keeps the layer open, it marks the key and closes through the root's own channel. reka's listener then finds the key marked and does nothing more, and the forwarder skips the event it has already asked about, so `escapeKeyDown` fires once. It is wired into SelectContent, PopoverContent (the click root and the hover root), DropdownMenuContent, DropdownMenuSubContent (which closes the whole menu, as reka's submenu does) and CommandList (which closes through the combobox root, so a CommandDialog's host still closes the dialog).

**Riders (not built).**
- A glass Sheet or Dialog does not mark its own Escape. After a submenu closes, a second Escape closes the Sheet and still reaches a page listener under it. The witness reads this in `sheet/sub`: the second Escape logs `dp=false`.
- ContextMenu shares DropdownMenuContent's parts (`useMenuPart`), so it gets the cure. It was not read separately.
- sci's ToolDocks `onKey` ignores `defaultPrevented`. That is sci's code, and SITES asks for it.

## R70-1: the caption floor

Nothing was broken in glass. v11.2.0 floors `--type-caption-floor` at 0.875rem both in `(pointer: coarse)` and in `(width < 768px)` (light-dark.css:36 and 49-52). A segmented tab reads `--type-caption` under 640 px (segmented.css:253). sci's critical slice (`dashboards/vite/critical-css.mjs`, `tokenMediaRule`) carries the `:root` token blocks and the coarse block, not the width block. It is inlined after the linked sheet, so on a fine pointer its base floor (0.75rem) wins: 12.18 px at 390. The pin, `tests/components/segmented-tabs.caption-floor.browser.test.ts`, reads 390 px under a mouse, under a finger, and under a finger behind a slice that is built from the sheet's own sizing floor and coarse block.

## What remains on disk

Everything is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sci70-1121/`:
- `trees/t`: one plain directory made its own git root, from `git archive` of v11.2.0 (`8c931641b`) and release/11.2.1 (`ac9de04cd`), without `docs/`. `node_modules` is a symlink to the main checkout. The branches are `v1120` (`8e33e6f`), `base` (`9fee803`), `cure` (the build commit) and `rows` (the four row commits). The checked-out branch is `cure`. Untracked and excluded: `w-src/` and `w-dist-{v1120,base,cure}/` (the witness builds, kept for the critic; `w-dist-cssonly/` is deleted).
- `tools/`: `w/` (the witness page), `build.sh`, `probe.mjs`, `summ.py`, `rows.sh` and `applycheck.sh`.
- `readings/`: `chromium.json`, `chromium-cssonly.json`, `webkit.json`, `webkit-tests.log` (the WebKit browser-test run, stopped while still waiting for the lock; not run) and `applycheck.log`.
- `rows/`, `cure.patch`, `LANDING.md`, `ROOT.md` and `SITES.md`.

Deletions: see `LANDING.md`, "Disk".
