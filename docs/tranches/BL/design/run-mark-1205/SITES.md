# What each site sees: the dock's run mark and the 14 px caption floor

Read on 2026-12-05, round 1 from 02:00 and round 2 from 03:30 by this Mac's clock, read-only
(`git show`, `git grep`), each site at the commit named under its note. Where a site's
`origin/master` is not its live line, the note says which commit was read instead. The patches are
`rows/r68-1-1120.patch` (the run mark) and `rows/gr-1-1120.patch` (the caption floor); `ROOT.md`
holds the readings.

## atlas

Read at `df36993` (the commit atlas measured the square on, rc.3 planted), at `u/rc4-atlas`
(`d9981d0`, its rc.4 adoption) and at sci-report's `u/rc4-sci` (`ca962bf8`). Both lines were
re-read at 03:30 and had not moved. Both repos' `origin/master` are months behind these lines, and
`~/Programming/.u-build/lv-atlas` does not exist on this Mac.

What the letter rests on:

- EntityDetail's `actionSize` (`src/interaction/EntityDetail.vue:185`) is `md` in the bottom seat
  and `sm` in the right seat. The seat is `useViewportSeat`, bottom under `(max-width: 767.98px)`
  (`MQ.phone`), so the bottom seat is the band the caption patch floors.
- sci's /usf "Show all" (`dashboards/usf/features/flow/StateDisbursementBars.vue:48`) is
  `moreSize`, `md` when `isTouch` (a coarse pointer, any width) and `sm` otherwise. `ca962bf8`'s
  message says it goes with EntityDetail's carry when glass floors `-sm` under a mouse below 768 px.
- glass's `md` rung is `--type-small` times `--ui-scale` (1 under a mouse): under a mouse
  `clamp(14px, 12.8px + 0.25vw, 20px)`, 14 px up to 480 px and 14.72 px at 767 (computed from the
  tokens, not measured); under a finger 16 px. The `sm` rung on rc.5 reads 14 px below 768 px at any
  pointer, and under a finger at any width.
- The 22 floors: PlateReading 1, ReadoutFacts 3, `recipes.css` 1, EntityDetail 10, HoverCard 3,
  SelectionDrilldownPanel 1, VizAppendixDock 3. EntityDetail's ten are on its text rows; its four
  action buttons are `Button :size="actionSize"` with no floor, so in the right seat under a mouse
  they read 12.97 px at 768 and 13.51 px at 1024, on rc.4 and on rc.5.

> Hi,
>
> The square under the chosen dot in the home deck's dock is glass's run mark. On rc.3 the dock
> took the first element anywhere in its run that carries `aria-current` as the place to draw its
> selected plate, and PagerDots marks its chosen dot's button that way. That button is the dot's
> square hit cell, 24 px (44 px under a finger), whose round face is drawn behind it, so the plate
> copied its 0 px corner. Under Reduce Motion the button painted the dock's selected fill itself.
>
> rc.4 already stops the mark at a PagerDots, so your rc.4 line draws no square. rc.5 turns that
> into the dock's rule: the plate lands only on a seat of the dock, which is a child of its run or a
> declared seat (`data-glass-dock-seat`, which `DockControl` carries) anywhere in it, and the
> rules that clear and paint the selected fill read the same seats. A pager you leave undeclared,
> as yours is, keeps its own marker. The square goes at your next plant, rc.4 or rc.5, and nothing
> changes on your side. Keep `data-glass-dock-seat` off the pager: a declared pager is a seat like
> any other, and the plate would land on its dot again.
>
> Captions and small controls: from rc.5 the caption step, and the `sm` control step with it,
> reads 14 px or more in any window narrower than 768 px, under a mouse as under a finger. Today
> it reads 12.2 px at 390 and 12.0 px at 320 under a mouse.
>
> - Both `md` carries can go at rc.5.
>   - EntityDetail's `actionSize` (Show only this, Compare, More and the by-period table toggle)
>     takes `md` in the bottom seat, which is the window below 768 px. There `sm` now reads 14 px
>     under a mouse and under a finger. Under a mouse that matches `md` up to about 480 px and is
>     0.72 px under it at 767; under a finger it is 14 px where `md` gave 16.
>   - sci's /usf "Show all" (`moreSize` in StateDisbursementBars.vue) takes `md` under a finger
>     and `sm` under a mouse. Under a mouse it is `sm` with or without the carry, and from rc.5
>     that reads 14 px below 768 px. Dropping the carry changes only a finger's reading, 16 px to
>     14 px, at any width.
> - The 22 `max(0.875rem, var(--type-caption))` floors in the library (PlateReading,
>   ReadoutFacts, recipes.css, EntityDetail, HoverCard, SelectionDrilldownPanel and
>   VizAppendixDock), and the sci app's two (EditionLine and BeadAwardMap), should stay. A mouse
>   window 768 px or wider keeps today's fluid step: 13.0 px at 768, 13.5 px at 1024, and 14 px
>   only from about 1258 px. In that band your floors hold the text they cover at 14 px. Below
>   768 px and under a finger they now change nothing.
> - One thing in that band stays under 14 px, on rc.4 and on rc.5: EntityDetail's four action
>   buttons in the right seat. There `actionSize` is `sm` and no floor covers them, so under a
>   mouse they read 13.0 px at 768 and 13.5 px at 1024. rc.5 keeps that band on the fluid step.
>   Whether those buttons take `md` or a floor of yours there is your call. If glass later floors
>   the caption at every width, they will read 14 px with no change on your side.
>
> Thanks,
> Mike

## Gregg

Read from the working tree at `~/Programming/gregg` (its repository has no commits), on glass
11.1.0: `src/components/PageDock.vue`, `src/figures/hero/HeroPlate.vue`, `src/style.css`. Round 2
checked what the `:root` floor covers: `--text-label` (and the `--text-table`, `--text-caption` and
`--text-read` names that alias it) is the page's one caption-step reader. No `sm` Button, Badge,
menu label or shortcut, `.text-caption` or other `--type-caption` reader is in `src`.

> Hi,
>
> Two changes in rc.5 touch your shell, and neither needs anything from you.
>
> The dock's run mark now lands only on a seat of the dock: a child of its run, or a declared seat
> anywhere in it (every `DockControl` is one). Your page dock's section tabs and the hero's Arrange
> tabs are DockControls inside a group of your own, so they keep the gliding mark they have had
> since 11.1.0. A pager or a step list in a dock, left undeclared, keeps its own marker instead of
> taking the dock's.
>
> The caption step, and the `sm` control step with it, reads 14 px or more in a window narrower
> than 768 px under a mouse too (12.18 px at 390 today). Keep your `:root` floor
> (`--text-label: max(0.875rem, var(--type-caption))`): a mouse window 768 px or wider keeps the
> fluid step, 13.0 px at 768 and 14 px only from about 1258 px, and your floor is what holds your
> labels at 14 px there. Below 768 px it now changes nothing.
>
> Thanks,
> Mike

## The other sites

Read at each `origin/master`: value.js `b447e4304`, keyframes.js `fae4b7c4`, fourier-analysis
`8fa4188`, daraksha `2ae018b`, re-read at 03:30 and unmoved. Home Assistant at `hassos/master`
(`origin/master` is from July). gaggle at `site-r-w6`, its live branch (`origin/master`,
`648b2b05`, has no glass): `b4ebd351` in round 2, which adds the report dock's chapters and level
seats since round 1. The tracker and the invitation from `~/Documents/wedding-venue-scout` (no
repository): `dashboard/src` and `site/`, no file changed since round 1.

No site has a composite that marks its own current item inside a dock's run, and none declares a
composite as a seat. What each one holds:

| site | a current item in a dock | with rc.5 |
| --- | --- | --- |
| value.js | the Home seat, a `DockControl` inside the main `DockLayer`, `aria-current="page"` on Home | still marked |
| keyframes.js | none: the timeline's current stop and the matrix cell are outside its docks | nothing changes |
| fourier-analysis | the Navigate menu's current row, in a menu portaled out of the dock | nothing changes |
| daraksha | none: its page seats are pressed (`active`), not current | nothing changes |
| Home Assistant | the page seats, `DockControl`s set straight in the dock | still marked |
| gaggle | the prototype page dock's tabs, `DockControl`s; the report dock's chapter and level menus (`DockChapters.vue`, `DockLevels.vue`), whose current rows are in a `PopoverContent`, portaled out of the dock by default; its level `Switch` sets no `aria-current` | still marked; the menus are outside the run |
| the tracker | NavDock's pages and each FilterDock's group, `DockControl`s inside a `display: contents` group | still marked |
| the invitation | no glass dock | nothing changes |

> Hi,
>
> rc.5 makes the dock's run mark land only on a seat of the dock: a child of its run, or a
> declared seat (every `DockControl` is one) anywhere in it. I read every dock you have and none
> loses its mark. value.js's Home seat inside its layer, Home Assistant's page seats, gaggle's tabs
> and the tracker's pages and filters all keep the gliding plate. If you ever hold a current link
> in a wrapper of your own inside a dock, put `data-glass-dock-seat` on the link itself and leave
> the wrapper plain: the plate finds it, and the dock's arrow keys move between links, not wrappers.
>
> One change you will see in a narrow desktop window: below 768 px, captions, `sm` buttons, `sm`
> badges, menu labels and shortcuts read 14 px or more under a mouse, as they already do under a
> finger (12.0 to 13.0 px before). A row of small buttons that just fit a narrow window may need
> a little more room. A window 768 px or wider is unchanged.
>
> Thanks,
> Mike
