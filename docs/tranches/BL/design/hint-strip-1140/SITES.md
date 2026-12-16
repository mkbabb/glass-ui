# Hints and strips in 11.4.0: the sites

Read 2026-12-16 between 03:00 and 04:20 by the build seat's round 1, each site read-only at the ref in the table with `git grep` and `git show` (`tools/sites.sh`; the lines are in `readings/sites.txt`). Round 2 read keyframes.js's `useDockTip` and every hint it gates, value.js's `dir` seam and atlas's hint offsets again at 06:04 (`readings/sites-r2.txt`), and tapped a dock's seats on v11.3.0 and on the cure (`readings/versus-r2-*.json`, `docktap`). Round 3, at 08:20, read atlas on its o95 line (`u/o95-c-atlas` `ea06af4`, Dec 15 22:57, glass ^11.3.0; `u/o95-w-atlas` moved to `ad489bb` at 08:14 today) and Home Assistant's strip again. Nothing was changed in any of them. The brief names the atlas live line at `~/Programming/.u-build/lv-atlas`; no such tree exists, so the live line was read at `~/Programming/atlas` `u/lv-atlas`, as the corners lane read it.

What every site sees, whatever it sets: a hint lets the pointer through unless it reaches its height cap or lies over another hint's trigger; it fades in over 120 ms and out over 100 ms; its text is never under 14 px; it sits 8 px from its trigger unless the site sets `sideOffset`; and the first one opens after 300 ms unless the site sets `delayDuration`. A SegmentedTabs strip whose tabs run past it feathers the end that hides tabs, the inline start and end, so where the strip runs right to left, by a `dir` attribute or a CSS `direction`, the start is the right. When a strip grows until its tabs fit, its feather narrows away before it goes. The strip's outer element keeps its role, ARIA, class, attributes and `scrollWidth`; the tabs and the indicator now sit one level down, in `.segmented-tabs__port`.

| Site | Read at | glass there | What it sets that 11.4.0 meets | What it sees |
|---|---|---|---|---|
| atlas (live line, and the o95 line) | `~/Programming/atlas` `u/lv-atlas` `d581ebb85`; `u/o95-c-atlas` `ea06af4` | ^10.1.0; ^11.3.0 on the o95 line | `TooltipProvider` at 500 / 300 (`src/platform/chrome/shell/SiteShell.vue:143`, `:145` on the o95 line); hints at `:side-offset="8"` (`ControlTip.vue:46`, `:53`, `DockHint.vue:29`, `FigureNote.vue:69`, `Term.vue:136`, and `DockSectionSelect.vue:140` on the o95 line), the plate dock's and the legend seat's at 6 (`PlateDock.vue:555`, `:606`, `LegendTierSeat.vue:159`); the year strip (`YearScrubber.vue:213`); `.cp-drawer__body :deep(.segmented-tabs) { inline-size: 100% }` (`FilterPanel.vue:734`, `:767` on the o95 line); a drawer spec that reads `.segmented-tab` under `.segmented-tabs` (`FilterPanel.drawer.browser.spec.ts:196-200`, on both lines) | Hints let the pointer through to the figures under them and fade faster; its 500 ms wait and 8 px gap stand. The drawer's strip still fills the drawer, since the rule lands on the strip's outer element; the spec's descendant reads still match |
| sci-report | `bbcbd503d` | 7.0.0 (`dashboards/package.json`) | strips in the gallery (`dashboards/home/gallery/GalleryView.vue:173`, with `.gallery__discovery-tabs :deep(.segmented-tab)` at `:435`) and the germination story (`story/points/03-the-conditions/Point.vue:91`); no hints | Nothing until it moves past 7.0.0; then a gallery strip that runs past its box feathers its ends, and the tab rule, a descendant rule, still matches |
| value.js and color | `b447e4304` | 11.1.0 | three strips (`AdminNamesPanel.vue:28`, the gradient type strip `GradientVisualizer.vue:298`, `MixSourceSelector.vue:147`); seven hints under providers at 200 and 300 (`CurrentPaletteEditor.vue:104`, `ConsoleRail.vue:25`, `PaletteColorStrip.vue:42`, `ColorInput.vue:65`, `GenerateControls.vue:284`); `:side-offset="6"` on the swatch strip's hint (`PaletteColorStrip.vue:52`); `--fade-scroll-width: 1.5rem` on vertical pane ports (`PaneHeader.vue:104`); a spec that finds the gradient strip by role and reads its text by descendant (`e2e/smoke/views/gradient-redesign.spec.ts:231-246`); a `dir` seam on the document, so `dir="rtl"` flips the page (`demo/app/index.html:2-10`) | Its waits stand. Hints without an offset move from 4 px to 8; the swatch hint keeps 6. Hint text reads at 14 px where the caption gave less. The gradient spec still finds the group and its seats. Under `dir="rtl"` a strip feathers the right while it rests at its start |
| keyframes.js | `fae4b7c45` | 11.1.0 | the catalogue filter's strip-or-Select measure, which reads `.segmented-tabs.catalogue-filter`'s `scrollWidth` (`demo/components/EasingCatalogue/EasingCatalogue.vue:282-299`); 25 hints under providers at 100 / 0 (`demo/app/App.vue:19`, `EmbedApp.vue:3`); `--fade-scroll-width: 0px` on the controls drawer's scroller at a resting peek (`ControlsPaneWrapper.css:108-110`); `useSelectionGroup` in a test (`test/demo/instrument/KfPillTabs.test.ts:159`); `useDockTip`, a gate that keeps eight dock hints shut without a hovering fine pointer because "Glass's Tooltip opens on a tap by default" (`demo/composables/useDockTip.ts`; `ChromeDock.vue:495`, `:588`, `:643`, `:698`, `MbabbMenu.vue:15`, `TransportDock.vue:81`, `:205`, `:227`) | The measure reads the same element and the same width, in and out of overflow, so the filter turns into its Select at the same host width. Its 100 ms wait stands; hints without an offset move to 8 px. A strip inside the drawer at its resting peek inherits the 0 and pans with a hard edge there. A tap on a dock seat opens no hint on 11.3.0 or 11.4.0, in Chromium or WebKit, so the gate has nothing left to stop |
| fourier | `fourier-analysis` `8fa418825` | 11.1.0 | its own `Tooltip` shim, `sideOffset` 6 by default, which keeps hoverable content on purpose (`web/src/components/ui/tooltip/index.ts:61-66`, `Tooltip.vue:98`); the timeline's caret, opened by state, anchored to the thumb and placed every frame (`FourierTimeline.vue:210-218`); `TooltipProvider` at 400 / 200 (`web/src/App.vue:182`); two strips (`EquationModeToggle.vue:59`, `GalleryView.vue:479`) | The shim's hints keep 6 px and its waits stand. A hint still stays open while the pointer is over it, so the shim's reason holds. The caret, read at every placement, lets the pointer through as it rides the thumb and takes it only where it lies over another hint's trigger |
| daraksha | `33b37e70c` | 11.1.4 | `TooltipProvider` at 233 (`src/App.vue:44`); 17 hints, the name tip at `:side-offset="2"` (`HeadDock.vue:114`) and the pages hint at 10 (`SiteDock.vue:260`); PagerDots without slide labels (`PortraitsPage.vue:556`); no strips | Its wait and its two offsets stand; its other hints move from 4 px to 8. The pager's dots have no hints and do not change |
| gaggle | `origin/site-redesign` `15780887e` (origin/master `648b2b05d` carries no glass) | 11.1.0 | `TooltipProvider` at 120 (`dashboard/src/App.vue:88`); 28 hints, most at 12 or 6, five with no offset (`ItemSheet.vue:108`, `:116`, `RunBand.vue:108`, `:140`, `:152`); no strips | Its wait and offsets stand; the five move from 4 px to 8. The run band's week hints let the pointer through to the band |
| Home Assistant | `hassio-config` `hassos/master` `0ffb9a396` (origin/master `a820751bb` carries no frontend) | 11.2.1 | each hint under a provider of its own with no delay set, inside the card's shadow root (`frontend/src/tiles/tip.ts:34-37`); the schedule's Rings and Lines strip (`frontend/src/tiles/schedule/figure.ts:272-284`, `.sched-choice { align-self: flex-start }` at `css/day.css:68`); `--fade-scroll-width: 16px` (`styles/scale.css:13`) | The first hint opens after 300 ms where it waited 700. Hints in the card's shadow root are judged against the triggers in that root and the page. The strip keeps its place; 16 px is glass's own feather |
| slides | `origin/main` `a1712668c` | 3.13.0 | no hint, no strip (its hovers are HoverCards) | Nothing |
| the invitation | `~/Programming/wedding` `master` `5f77d4399` (no remote) | (its package file names no version) | `TooltipProvider` at 300 (`admin/App.vue:39`); hints on refresh and copy (`MessagesPage.vue:100`, `RepliesPage.vue:121`, `MessageCard.vue:128`, `:147`, `PersonLine.vue:75`, `ReplyCard.vue:73`); four strips, the page tabs placed by `.tabs { grid-area: tabs }` (`admin/App.vue:46`, `:147`); the indicator's and the chosen tab's colours by descendant rules (`admin/style.css:174-183`) | Its hints sit at 8 px and let the pointer through. The page tabs keep their grid place, and the gold and wine marks still land |
| the wedding tracker | `~/Documents/wedding-venue-scout` | not read | | macOS refuses this process the Documents folder, so the tracker was not read; its letter says what any glass page sees |

## Letters

Each letter goes to a site that sees a change, in the order of the table.

### atlas

Hi atlas,

You asked for hints that are snappier and stay out of the way. 11.4.0 does that in four parts.

A hint no longer takes the pointer. A hover or a press where a hint lies lands on what's under it, so a figure's marks and a slider's thumb stay reachable while a hint is up. The hint stays open while the pointer is over its trigger or over the hint itself, and closes once it's on neither. Two kinds still take the pointer and carry `data-hoverable`: one whose text reaches its height limit, so a wheel scrolls to its end, and one that lies over another hint's trigger, as in a column of icon buttons, so moving onto it keeps it open instead of opening the one beneath. That's read each time the hint is placed, so a hint that moves while open is judged where it is.

Hints fade in over 120 ms and out over 100 ms, their text never drops under 14 px, and glass's default gap is now 8 px, which is what you already pass, so `ControlTip`, `DockHint`, `FigureNote`, `Term` and the section select can drop their `:side-offset="8"` (the plate dock's and the legend seat's 6 still differ, so keep those). Your provider's 500 ms wait stands; glass's own default drops from 700 to 300 if you ever take it out.

Strips: where a SegmentedTabs strip's tabs run past it, the end that hides tabs feathers over `--fade-scroll-width`. The tabs and the indicator now sit one level down, in `.segmented-tabs__port`; the strip's outer element keeps its role, your class and its width, so your drawer's `:deep(.segmented-tabs)` rule and the drawer spec's reads still land.

For the figure rail you have planned, `useStripOverflow` is now public on `@mkbabb/glass-ui/motion-core`. It returns four things: `overflow`, whether each end hides members (`start` and `end`), and `pan(n)`, which pans by members (`pan(3)`, `pan(-3)`) in either direction. The tabs README has a recipe for end buttons, with the CSS that makes each pan glide.

Thanks,
Mike

### sci-report

Hi sci-report,

Nothing changes for you on 7.0.0. When you move past it, a gallery strip whose tabs run past its box will feather the end that hides tabs, and your `.gallery__discovery-tabs :deep(.segmented-tab)` rule still matches: the tabs moved one level down, into `.segmented-tabs__port`, and a descendant rule follows them.

Thanks,
Mike

### value.js and color

Hi value.js,

Three things change in your hints with 11.4.0. A hint lets the pointer through to what's under it unless it lies over another hint's trigger or reaches its height limit. Its text never drops under 14 px. And glass's default gap goes from 4 px to 8, so your hints without an offset sit a little further out; the swatch strip's hint keeps the 6 you pass. Your 200 and 300 ms waits stand.

Your three strips feather the end that hides tabs when their tabs run past them. If a strip ever sits inside one of your vertical pane ports, it takes that port's 1.5rem feather. The tabs and indicator now sit one level down, in `.segmented-tabs__port`; the gradient spec finds the group by role and reads its text by descendant, so it holds.

Since your document has a `dir` seam: when it reads `rtl`, a strip's start is its right end, so a strip at rest feathers its left, and the arrow keys already follow the direction. We checked it both ways in Chromium and WebKit: no tab moves, and only the end that hides tabs fades.

Thanks,
Mike

### keyframes.js

Hi keyframes,

Your catalogue filter's measure still works: the strip's outer element keeps the `catalogue-filter` class and reports the same `scrollWidth` it did, in and out of overflow, so the filter turns into its Select at the same host width. What moved is inside it: the tabs and the indicator now sit in `.segmented-tabs__port`, which carries the feather when tabs run past an end.

At the drawer's resting peek you set `--fade-scroll-width: 0px` on its scroller, so a strip inside the drawer there pans with a hard edge. If you want the feather on strips there, set the width back on the strip.

Hints let the pointer through unless they lie over another hint's trigger, fade in over 120 ms and out over 100 ms, never drop under 14 px, and sit 8 px out where you pass no offset. Your 100 ms wait stands.

`useSelectionGroup`'s documentation now says who scrolls: `select()`, the press and key path, brings its item into view, and a value written to the model from outside moves the indicator and scrolls nothing. Your pill tabs test drives the same engine, so this is only its documentation catching up.

About `useDockTip`: its note says glass's Tooltip opens on a tap and asks glass for a hover gate. We tapped a dock built the way ChromeDock builds yours, without the gate: an icon seat, a seat that opens a menu, the theme toggle at the dock's size, and the folded face, each wrapped in a Tooltip, on a 390 px phone in Chromium and WebKit, light and dark. On 11.3.0 and on 11.4.0 no hint opened at any tap, including the tap that unfolds the dock and the focus the menu hands back to its seat when you pick an item, while a mouse moved onto a seat still opened its hint. A tap's focus never counts as keyboard focus, and the Tooltip ignores any focus that isn't. So once you're on 11.3.0 or later, `useDockTip` and the `:disabled="!dockTip"` on those eight Tooltips can go, and a tablet used with a trackpad gets its hints on hover. Your note's case, a tap on the theme seat opening "Dark mode" under the dock, came from a glass before 11.3.0 (you pin 11.1.0), which we didn't go back and read. If you still see a hint open on a tap after you update, send me the page and the device and it's ours to fix.

Thanks,
Mike

### fourier

Hi fourier,

Your tooltip shim keeps hints hoverable on purpose, and that still holds in 11.4.0: a hint stays open while the pointer is over it. What changes is that the pointer passes through it, so a hover or a press where a hint lies reaches what's under it. A hint that lies over another hint's trigger, or whose text reaches its height limit, still takes the pointer.

The timeline's caret is read at every placement, so as it rides the thumb it lets the pointer through, and takes it only where it lies over another hint's trigger.

Your shim's 6 px gap and your 400 / 200 waits stand. Hints fade in over 120 ms and out over 100 ms, and their text never drops under 14 px. The mode toggle and the gallery strip feather the end that hides tabs when their tabs run past them.

Thanks,
Mike

### daraksha

Hi daraksha,

Your hints let the pointer through to what's under them in 11.4.0, fade in over 120 ms and out over 100 ms, and never drop under 14 px. Your 233 ms wait stands, and so do the name tip's 2 px and the pages hint's 10; your other hints move from 4 px to 8. The portraits pager has no hints on its dots, so it doesn't change.

Thanks,
Mike

### gaggle

Hi gaggle,

On the redesign branch, your hints let the pointer through in 11.4.0, so the run band's week hints no longer sit between the pointer and the band. They fade in over 120 ms and out over 100 ms, and their text never drops under 14 px. Your 120 ms wait and your 12 and 6 px gaps stand; the five hints with no gap move from 4 px to 8.

Thanks,
Mike

### Home Assistant

Hi Home Assistant,

Each of your hints has a provider of its own with no delay set, so in 11.4.0 the first hint opens after 300 ms where it waited 700. Hints let the pointer through unless they lie over another hint's trigger, and that's judged against the triggers in the card's shadow root as well as the page's. They fade in over 120 ms and out over 100 ms, never drop under 14 px, and sit 8 px from their trigger.

The schedule's Rings and Lines strip keeps its place, and your 16 px feather is glass's own. If Home Assistant runs in a right-to-left language, the strip's start is its right end whether the page turns by a `dir` attribute or a CSS `direction`, and the feather follows a switch made while the card is open.

Thanks,
Mike

### the invitation

Hi,

In the admin, your hints sit 8 px from their buttons in 11.4.0 and let the pointer through to what's under them. The page tabs keep their grid place, and your gold and wine marks still land: the tabs and the indicator moved one level down, into `.segmented-tabs__port`, and your rules select them as descendants.

Thanks,
Mike

### the wedding tracker

Hi,

I couldn't read the tracker for this release. In 11.4.0, a glass hint lets the pointer through unless it lies over another hint's trigger, fades in over 120 ms and out over 100 ms, never drops under 14 px, and sits 8 px from its trigger; the first opens after 300 ms unless a provider sets its own wait. A SegmentedTabs strip whose tabs run past it feathers the end that hides tabs, and its tabs sit one level down, in `.segmented-tabs__port`, so a rule that selects a tab as a direct child of `.segmented-tabs` should select it as a descendant.

Thanks,
Mike
