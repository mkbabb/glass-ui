# Question 26's census: RU-335's seven branches at each site's current ref (2026-12-19 15:34 EST)

RULINGS-12 RU-334 and RU-335 (as amended, R9), ORCH-LINES-12 item 4. Read-only: `git show`, `git log`,
`git grep`, `git ls-tree` and `git branch -a` at each ref; three sites with no commit read with
`git grep --no-index` on their working trees. Nothing built, run, checked out or changed.

**The glass source.** Every range read at `bl/dock/wi8` `5fe1aa045` (src) in
`.claude/worktrees/bl/dock/wi8`, with `git show 5fe1aa045:<path>`. Lines are counted by
`s8/codelines.mjs`'s rule (non-blank, non-comment, `src/components/dock`). The counter agrees with
`m12m-cov-table.txt` on whole files: GlassDock.vue 539, useDockHold.ts 81, DockCrossfade.vue 184,
DockLayer.vue 65.

## The answer for question 26's B

Three branches have no use at any site's current or deployed ref:

| branch | lines | what changes for a page without it |
| --- | --- | --- |
| DockCrossfade outside a dock (`DockCrossfade.vue:196-270`) | 50; about 84 with what only it uses | A DockCrossfade placed outside a dock would swap its faces in one frame instead of fading between them. Every site's crossfade is inside a dock, where nothing changes. |
| The run mark's right-to-left arm (`useDockRunMark.ts:148-149`) | 2; about 3 with the direction read at `:198-199` | On a right-to-left page, the dock's current-page plate would be drawn mirrored, under another seat. No site's dock runs right to left. |
| The run mark's percentage-corner arm (`useDockRunMark.ts:143-145`) | 3 (2 net: one line replaces it) | A current seat with a percentage corner would have its corner read as pixels (`50%` as 50 px). A round seat up to 100 px across still gets a round mark. Only three superseded atlas lines had such a seat, a 2 rem rung that would look the same. |

Together: 55 lines in the named ranges, about 90 with what only they use.

The other four branches have a site that reaches them (tables below). Two of them would change
nothing visible if removed, though sites reach them:

- The pinned arm (`useDockState.ts:743-745`, 3 lines): `setState` re-pins a never-folding dock in the
  same call (`syncDerived`, `:595-598`).
- The re-key's id arm (`DockLayer.vue:46`): no site reaches it. daraksha reaches the label re-register
  (`:47-54`), but its group hides the switcher, the only reader of a layer's label.

## The sites and refs read

The live line is the one the deploy builds from; where a newer line exists it was read too.

| site | repository | refs read (commit, date) | glass |
| --- | --- | --- | --- |
| atlas (the app) | `~/Programming/atlas` | deployed `u/lv-atlas` d581ebb8 (12-02); newest `u/o95-r11-atlas` 1d93e85c (12-19); also `u/o95-w-atlas` ad489bb2 (12-16), `u/o95-a1b-atlas` bfb4d323 (12-17), `u/o95-c-atlas` 003da108 (12-16); `origin/master` e46ec711 (07-16) | 10.1.0; 11.3.0 (r11, w, a1b, c); 6.0.0 |
| atlas (the dashboards) | `~/Programming/sci-report` | deployed `u/lv-sci` 35ec72b3 (12-05), the integration worktree's `u/build`; newest `u/o95-r11-sci` c337ebfa (12-19), `u/school-grades-sci` 035b8e9a (12-19), `u/school-grades-deploy-2` 0ab3a2d5 (12-15); `origin/master` bbcbd503 (09-23) | 11.2.0-rc.3; 11.3.0; 11.3.0; 11.3.0; 7.0.0 |
| Home Assistant | `hassio-config` | `HEAD` (`master`) 9909c3bf4 (12-19); `hassos/master` 3163c6f8f (12-18) | 11.2.1 |
| value.js, and color (its demo) | `value.js` | `origin/master` b447e4304 (11-29) | 11.1.0 |
| keyframes.js | `keyframes.js` | `origin/master` fae4b7c4 (12-04) | 11.1.0 |
| fourier | `fourier-analysis` (`web/`) | `origin/master` 8fa4188 (11-28); `origin/f62g` fdee343 (12-04) | 11.1.0; 11.1.4 |
| daraksha | `daraksha` | `origin/master` 33b37e7 (12-14) | 11.1.4 |
| gaggle (its dashboard) | `gaggle` (`dashboard/`) | `site-r-w6` 0937715b (12-16), whose `dashboard/src` equals the deployed 3d65f12b (Pages 658d57a1, e4eaf448); `tranche-c` ff54c440 (`HEAD`, 12-19); `origin/master` 648b2b05 takes no glass | 11.2.2; 11.0.0 |
| slides | `slides` | `origin/main` a171266 (06-11); `npig` 3cec2cb (11-09) | 3.13.0; 10.1.4 |
| the wedding site and invitation | `~/Programming/wedding` | `refine` 166543a (12-18); newest `gallery-paper-1219` e2c49ba (12-19) | 11.2.2 |
| the wedding tracker | `~/Documents/wedding-venue-scout/dashboard` (no git repository; working tree, `--no-index`) | files as of 12-19 | 11.1.3 |
| gregg | `~/Programming/gregg` (no commit; working tree, `--no-index`) | files as of 12-19 | 11.1.0 |
| speedtest | `speedtest` | `origin/master` 70b66790 (06-12); `glass-10.1` 4af04ba0 (11-15) | ^3.10.0; 11.0.1 |
| parkway | `parkway` | `npig/v3` cc8e18a (11-06) | 10.1.4 |
| scaena | `~/Programming/scaena/apps/web` (no commit; working tree, `--no-index`) | files as of 12-19 | 8.0.3 (vendored tarball) |
| packboard (reddit.friday.institute) | `reddit` | `main` 26907ac (11-03) | 10.1.3 |
| k12cyber (prototypes) | `k12cyber` | `main` 495c931 (11-24) | 11.1.0 |
| bbnf-buddy | `bbnf-buddy` | `glass-10.1` 2857c2f (09-24) | 10.1.0 |
| bbnf-lang's playground | `bbnf-lang` | `master` af15f63e0 (07-18) | ^3.0.0 |
| muster | `muster` (`frontend/`) | `master` 87ee926 (07-15) | ^3.1.0 |
| words | `words` (`frontend/`) | `master` 26b16ff (07-15) | ^3.0.0 |
| keyframes-v-exec | its own clone of keyframes.js | `HEAD` 55e9bf0d (09-17) | 7.0.0 |

Found by reading every tracked `package.json` at `HEAD` in each of the 217 top-level directories of
`~/Programming` (`git ls-tree`, depth up to two folders). Not read separately:
- worktrees of named repositories: `daraksha-v2-name`, `daraksha-v2-quran`, `keyframes-wt-*`,
  `value-css-totality-audit`, `value-js-lhci-seat`, `value-xw1-demo-boot`, `slides-K`, `bbnf-lang-skv26`;
- `keyframes-w9-capture`, a clone at the same commit as `keyframes-v-exec`.

No repository is named `color`. `colors` (2021) takes no glass, and color is value.js's demo, as the
earlier SITES readings treat it.

## 1. A Slider held in a dock: the grasp and its release (`GlassDock.vue:678-682`)

**What reaches it.** `graspHeld` turns true when the dock holds a `"grasp"` token. The token comes
two ways:
- `useDockHold` (`useDockHold.ts:105`), which only `Slider.vue:551` calls. LabeledSlider
  (`LabeledSlider.vue:38`) and EasingPicker (`EasingPicker.vue:557`) contain a Slider. The Slider
  must be a component-tree descendant of a GlassDock: in a slot, a DockControl, a DockLayer, a
  popover whose Popover sits in the dock, or a reused template placed there.
- `keepOpen("grasp")` on the dock's ref, or through `useOptionalDockContext()`.

A page that teleports a Slider into the dock's DOM gives it no dock context, since injection follows
the component tree.

| used by | lines | without it |
| --- | --- | --- |
| **sci-report** `u/lv-sci` (deployed): `dashboards/svf/tool/docks/ToolDocks.vue:231-256`, a GlassDock holding the NSLP Slider at `:244`. `u/o95-r11-sci`: `dashboards/eddiediff/tool/docks/DockBand.vue:188-193` and `:208-213`, GlassDocks holding `<LevelSlider />` (`:191`, `:211`; Slider at `LevelSlider.vue:65`).<br>**fourier** `origin/master`: `web/src/components/visualization/AnimationControls.vue:392-529` holds the timeline (`<TimelineReadout />` `:402`, `h(FourierTimeline)` `:234`, Slider at `FourierTimeline.vue:222`) and the picture strength (Slider `:362`, reused at `:481` inside the dock's PopoverContent `:472` and at `:494`).<br>**keyframes.js** `origin/master`: `demo/components/instrument/transport/TransportDock.vue:39-247` holds TransportScrub (`:106`, upright phones only, `:107`; Slider at `TransportScrub.vue:10`).<br>**daraksha** `origin/master`: `src/shell/SiteDock.vue:127` `dock.value?.keepOpen("grasp")` and `:132` `release("grasp")`, from the theme seat's pointerenter and focusin (`:280`). Its NameDock and PortraitsDock Sliders (`NameDock.vue:106`, `PortraitsDock.vue:83`) teleport into the dock's DOM (`:93`, `:65`) from the pages (`NamePage.vue:50`, `PortraitsPage.vue:601`), so they do not reach it.<br>**k12cyber** `main` (prototypes): `prototypes/design-year/src/components/TimeDock.vue:59` (dock `:32-84`); `prototypes/p6-design-year/src/components/MainBar.vue:85` (dock `:54-138`). | 5 (`:678-682`); 7 with the `grasping` ref and its watch (`:676-682`) | While a hand holds a slider in a dock, the dock's glass would no longer open (its blur deepening and its ink thinning while the finger is down). The slider works as before. |

## 2. A layer re-keyed by a `v-for` (`DockLayer.vue:45-55`)

**What reaches it.** A mounted DockLayer whose `id`, `label` or `icon` changes on the same instance.
That happens with a `v-for` keyed other than by `id`, or with a bound `:id`, `:label` or `:icon`
whose value changes. A `v-if` or a key change remounts the layer and does not reach it.

| used by | lines | without it |
| --- | --- | --- |
| **daraksha** `origin/master`: `src/shell/SiteDock.vue:264`, `<DockLayer id="page" :label="`${page.label} controls`">`. Each page change runs the re-register (`:47-54`); the id never changes, so `:46`'s unregister never runs.<br>No site puts a DockLayer in a `v-for`. Every other DockLayer has a constant id, label and icon: value.js `demo/shell/dock/Dock.vue:308`, `:336`, `:348`, `:362` and `layers/ActionBarLayer.vue:246`, `:253`; daraksha `SiteDock.vue:243`; gaggle `site-r-w6` `dashboard/src/report/page/dock/DockMain.vue:147`, `:152`; speedtest `origin/master` `src/components/Dock.vue:254`, `:283`, `:316`, `:340`, `:377`; k12cyber `PageDock.vue:64`, `:79` and `TimeDock.vue:46`, `:80` (`:icon` bound to an imported component). | 11 (`:45-55`); 14 for the whole watch (`:43-56`); the id arm alone is 1 (`:46`) | A layer whose label changes after it mounts would keep its first label in the layer switcher. daraksha's group hides its switcher (`:show-switcher="false"`, `SiteDock.vue:242`), the only reader of a layer's label (`DockLayerGroup.vue:142`, `:163`, `:172`), so nothing on its pages changes. A layer re-keyed by id would stay registered under its old id; no site does that. |

## 3. The swipe settle (`useDockRun.ts:493-530`)

**What reaches it.**
- A dock whose run scrolls: the default `run` (`"scroll"`), with more seats than the dock's cap at
  that width.
- A glide under way: the current seat moving, a press on a seat the port cuts, or a key move.
- A finger, a mouse or pen press (`grip`, `:697-705`), or a wheel (`:999-1002`) that stops the glide.

`:523-530` is the focus take-back: a keyboard focus that makes the browser scroll the run.

| used by | lines | without it |
| --- | --- | --- |
| Docks with the default run and a current seat that moves:<br>**atlas** `u/lv-atlas` `src/platform/chrome/dock/Dock.vue:573-596` (the rail: vertical, no `run`). Its rungs carry `aria-current` (`components/DockNavItem.vue:48`), moved by the stepper. The run scrolls where the rungs outgrow `--dock-max-block-size: calc(100dvh - 2 * var(--cp-inset, 1.25rem))` (`Dock.css:26`). `u/o95-r11-atlas` is the same (`Dock.vue:623`, `Dock.css:26`).<br>**Home Assistant** `HEAD` and `hassos/master` `frontend/src/tiles/shell_dock.ts:292-305` (`h(GlassDock)`, no `run`). Its page seats carry `aria-current` (`dock_parts.ts:98`, `:121`). The house's own measure scrolls the run from 600 px (`PHONE`, `:100`) with more than three residents' faces (run-centre-1121/SITES.md:134-137).<br>**gaggle** `site-r-w6` `dashboard/src/shell/Dock.vue:127` (no `run`). Its view tabs carry `aria-current` (`:160`) and scroll where they outgrow a phone's dock (run-centre-1121/SITES.md:58).<br>**value.js** `origin/master` `demo/shell/dock/Dock.vue:299` (no `run`), possibly on a phone (ibid. `:57`).<br>Whether a run overflows depends on its seats and the window, which no grep measures; these are the docks where it can. | 35 (`:493-530`): the settle 27 (`:493-521`), the focus take-back 8 (`:523-530`) | A swipe or a wheel that interrupts the dock's own glide would leave the run where it stopped, between two seats, and the run would jump to a seat in one frame the next time the dock hands its snap back, instead of gliding to the nearest seat. |

## 4. A long press (`useDockState.ts:489-491`)

**What reaches it.**
- A dock that can fold: `collapse` `"closed"` (the default) or `"open"`.
- A seat in `#persistent` or `#persistent-end`; `#capsule` is excluded (`:542`).
- A touch or pen held still on that seat while the dock is folded (`:544`).
- A browser that raises its context menu for a held touch before `DOCK_LONG_PRESS_MS` (500 ms).

That timing belongs to the engine and the device, not the site.

| used by | lines | without it |
| --- | --- | --- |
| **daraksha** `origin/master` `src/shell/SiteDock.vue:234` (no `collapse`, so `"closed"`), `#persistent-end` at `:236` on the motion page.<br>**gaggle** `site-r-w6` `dashboard/src/report/page/dock/DockMain.vue:121-127` (`collapse="open"`, `expand-on` press on a coarse pointer), `#persistent` `:136`, `#persistent-end` `:161`.<br>**fourier** `origin/master` `web/src/components/layout/AppDock.vue:616` (`collapse="closed"`), `#persistent-end` `:764`.<br>**atlas** `u/lv-atlas` `Dock.vue:581` (`:collapse="homeRail ? false : 'closed'"`), `#persistent` `:597`, `#persistent-end` `:641` (the rail from 768 px, so a tablet's touch); `u/o95-r11-atlas` `:627`, `:643`, `:686`.<br>**keyframes.js** `origin/master` `TransportDock.vue:39` (folds except on an upright phone), `#persistent` `:72`.<br>**parkway** `npig/v3` `src/components/dock/ParkDock.vue:128` (`:collapse="collapse"`, `"closed"` when narrow), `#persistent-end` `:213`.<br>Persistent seats on docks that never fold, which do not reach it: gregg `src/components/PageDock.vue:540`, daraksha `src/scripture/HeadDock.vue:86`. | 3 (`:489-491`) | On a phone whose browser raises its context menu for a held finger before half a second, holding a folded dock's seat would show that menu and leave the dock folded, instead of opening the dock. |

## 5. A pinned dock (`useDockState.ts:743-745`)

**What reaches it.** `expand()` called on a GlassDock whose `collapse` is `false` (the pole that
never folds; `getAlwaysExpanded`, `:253`). Only the method a GlassDock ref exposes (`GlassDock.vue:695`)
makes the call. ControlsDock exposes nothing, and nothing in glass calls `expand()`.

| used by | lines | without it |
| --- | --- | --- |
| **keyframes.js** `origin/master` `demo/components/instrument/transport/TransportDock.vue:39` (`:collapse="phoneDock ? false : 'closed'"`). `actuatePlay` (`:306`, wired by `usePlayActuation` at `:322`) calls `dockRef.value?.expand()` at `:311`: Play pressed on an upright phone.<br>**the tracker** `dashboard/src/components/NavDock.vue:81-85` (`:collapse="false"`) hands its dock to DockSearch (`:112`). DockSearch passes `expand: () => props.dock?.expand()` (`DockSearch.vue:35`), which glass 11.1.3's `useDockSearch` calls when the search arms (`useDockSearch.ts:264` at `v11.1.3`).<br>**parkway** `npig/v3` `src/components/dock/ParkDock.vue:37` (`collapse` is `false` inside a deck) with `dock.value?.expand()` at `:93` (the `g` key).<br>Searched and not reaching it:<br>- guarded by the dock being folded: atlas `useDockCollapse.ts:110` (`:108`); atlas `PlateDock.vue:141` (`!isOpen`); gaggle `PageDock.vue:66` and `shell/Dock.vue:47` (`!expanded`);<br>- on docks that fold: gaggle `shell/Dock.vue:71`, `:88`, `:116` (`collapse="open"`, `:127`); fourier `AppDock.vue:531`, `:578` (`:616`); keyframes `ChromeDock.vue:387`, `:403`, `:421` (`:457`); Home Assistant `dock_fold.ts:185`, `:302` (`collapse: "closed"`, `shell_dock.ts:296`); the invitation `SiteDock.vue:270`, `:637` (`:774`);<br>- glass 3's API: words `ThemeSelector.vue:178`. | 3 (`:743-745`) | Nothing changes on a page. Without the arm, `expand()` sets `"hover"` and `setState` sets `"pinned"` again in the same call (`syncDerived`, `:595-598`), and no watcher sees the step between. The arm skips two timer clears that have nothing to clear on a dock that never folds (`scheduleCollapse` returns at `:689`; the watch at `:1114-1118` clears on entry). |

## 6. A right-to-left run with its mark (`useDockRunMark.ts:120-149`)

The range holds three arms. The rest of `:123-147` runs for every mark.

**What reaches it.** A dock run with a destination: a run child that is `aria-current`, a declared
seat (`data-glass-dock-seat`, written by DockControl and DockTrigger) that is current, or a current
element inside one (`:63-70`). Then:
- `:120-122`: the seat sits inside a positioned box inside the run.
- `:143-145`: the seat's computed top-left corner is a percentage.
- `:148-149`: the run computes `direction: rtl`, from `dir="rtl"` or `direction: rtl` on it or an
  ancestor.

| arm | used by | lines | without it |
| --- | --- | --- | --- |
| right to left (`:148-149`) | **No site.** Searched for `dir="rtl"`, `direction: rtl`, `:dir(rtl)`, `[dir=`, `.dir =`, `setAttribute("dir"` and `:dir=` at every ref, and every `*.html` entry for `dir=`. daraksha, the one site with right-to-left text, sets `dir="ltr"` on its docks (`SiteDock.vue:232`, `HeadDock.vue:86`, `PhraseTray.vue:235`). None of its `aria-current` seats is in a dock run: `ColourPage.vue:263` is the page's swatch gallery, outside the teleport that closes at `:253`; `PortraitsGallery.vue:103` is a gallery the page opens (`PortraitsPage.vue:600`); `Contents.vue:69` is a list that opens over the page (`v-model:open`, `ReaderDock.vue:119`). value.js's page is `<html lang="en" dir="ltr">` (`demo/app/index.html:11`); its one `rtl` write is an e2e capture (`e2e/visual/capture.ts:783`). Home Assistant's code sets no direction, and its tracked config names no language. | 2 (`:148-149`); about 3 with the direction read only it needs (`:198-199`) | On a right-to-left page, the dock's current-page plate would be drawn mirrored, under another seat. |
| percentage corner (`:143-145`) | **No site at its deployed or newest line.** atlas `u/o95-w-atlas`, `u/o95-a1b-atlas` and `u/o95-c-atlas` (glass 11.3.0, 16-17 Dec) mark the rail's rung (`DockNavItem.vue:48` `aria-current`) with `border-radius: var(--radius-circle)` (50%, `:87`). atlas's newest line `u/o95-r11-atlas` contains all three and changed it at d0cdbcd3 (12-17) to `var(--radius-plate-control)`, a length (`DockNavItem.vue:88`; `src/design/tokens/radius.css:21`). The deployed `u/lv-atlas` has the 50% rung (`:87`) on glass 10.1.0, which draws no mark: `useDockRunMark.ts` first ships in 11.1.0 (1263cd5cf). No other marked seat has a percentage corner: Home Assistant's, gaggle's and gregg's are DockControls on glass's length radius (`icon-button.css:57-60`); sci-report's year options take `--grades-radius-control` and `0` (`YearSeat.vue:80`, `:146`); PagerDots' dots are nested in an undeclared composite (`PagerDots.vue:490`). | 3 (`:143-145`); 2 net, since one line replaces it | A current seat with a percentage corner would have its corner read as pixels (`50%` as 50 px). A round seat up to 100 px across gets the same round mark, so atlas's 2 rem rung would look the same on those three lines. A wider seat with a percentage corner would get a capsule mark under an elliptical corner. |
| a seat in a positioned box (`:120-122`) | **value.js** `origin/master` `demo/shell/dock/Dock.vue:367`: Home's DockControl, `aria-current` on Home, in DockLayer `:362` inside DockLayerGroup `:306`. The active face is `position: relative` (`crossfade.css:56-57`). RU-335 does not name this arm; it is in the range. | 3 (`:120-122`) | The plate would leave out the wrapper's border. value.js's wrapper, a layer face, has none, so nothing moves. |

Range total: 22 lines (`:120-149`).

## 7. DockCrossfade outside a dock (`DockCrossfade.vue:196-270`)

**What reaches it.** A DockCrossfade with no GlassDock above it in the component tree
(`useOptionalDockBody()` returns nothing, `:89`; GlassDock provides it, `useDockBody.ts:1656`), with
two registered faces and a changing `active`. A DockLayerGroup outside a dock reaches it too, since
it renders a DockCrossfade (`DockLayerGroup.vue:185`). Inside glass, only DockLayerGroup mounts one.

| used by | lines | without it |
| --- | --- | --- |
| **No site.** Every DockCrossfade and DockLayerGroup is inside a dock:<br>- value.js `Dock.vue:306` (DockLayerGroup in the GlassDock at `:299-516`) and `layers/ActionBarLayer.vue:240` (DockCrossfade; ActionBarLayer is mounted only at `Dock.vue:357`, inside that dock);<br>- daraksha `SiteDock.vue:242` (dock `:234-277`);<br>- gaggle `site-r-w6` `DockMain.vue:146` (DockCrossfade in the dock at `:121-186`; DockMain is mounted at `PageDock.vue:147`);<br>- speedtest `origin/master` `Dock.vue:253` (dock `:226-434`);<br>- k12cyber `PageDock.vue:58` (dock `:42-110`) and `TimeDock.vue:45` (dock `:32-84`).<br>No other site imports either. | 50 (`:196-270`). About 84 with what only it uses:<br>- the imports at `:2` and `:6-7`;<br>- the spring, `:121-124`;<br>- `writeT`, `clearT` and `clamp01`, `:130-140`;<br>- the reduced-motion read at `:142` and its watch at `:161-165`;<br>- the settle state, `:158-159`;<br>- the unmount, `:273-276`;<br>- the two `[data-crossfading]` rules, `crossfade.css:83-89`.<br>The peak reserve (`:90-114`, 22 lines) is also read only outside a dock (`:96`, `:114`), a separate choice. | A DockCrossfade placed outside a dock would swap its faces in one frame instead of fading between them. Inside a dock, where every site's crossfade is, nothing changes. If the peak reserve went too, the `reserve` prop would read nothing anywhere; gaggle passes `reserve="inline"` (`DockMain.vue:146`), which inside its dock is already unread. |

## The searches

Each pattern is `git -C <repo> grep -n -I -P <pattern> <ref> --` at every ref in the sites table,
with these pathspecs excluded: `:!*.md :!**/docs/** :!docs/** :!**/dist/** :!**/*.spec.* :!**/*.test.*
:!**/tests/** :!tests/** :!**/package-lock.json :!**/*.lock :!**/node_modules/** :!**/*.map :!**/*.json
:!**/*.html :!**/tranches/** :!**/archive/**`. For gregg (`src`), scaena (`apps/web/src`) and the
tracker (`dashboard/src`, `site`), the same pattern ran as `git grep --no-index` on the working tree.
Home Assistant's built `www/glass/chunks` matches were set aside as build output.

1. Dock mounts: `<(GlassDock|ControlsDock)\b|h\(\s*(GlassDock|ControlsDock)\b`.
2. Sliders and grasp holds: `<(Slider|LabeledSlider|EasingPicker)\b|h\(\s*(Slider|LabeledSlider|EasingPicker)\b|useDockHold|keepOpen\(\s*['"]grasp|"grasp"|'grasp'`.
3. Holds and the dock context: `keepOpen\(|\.release\(\s*['"]grasp|useOptionalDockContext|useDockContext`.
4. Layers and crossfades: `<DockLayer(?!Group)\b|h\(\s*DockLayer\s*[,)]` and
   `\bDockLayer\b|\bDockCrossfade\b|\bDockLayerGroup\b`.
5. Run and orientation: `\brun="|:run=|\brun:\s|orientation="vertical"|:orientation=`.
6. Persistent seats: `#persistent|v-slot:persistent|\bpersistent(End)?\s*:\s*\(|["']persistent(-end)?["']\s*:`.
7. Expand calls: `\.expand\(\)|\?\.expand\(|\bexpand\(\)`.
8. Direction: `dir="rtl"|dir:\s*['"]rtl|direction:\s*rtl|\.dir\s*=|setAttribute\(\s*['"]dir['"]|:dir=|dir="auto"|\[dir=|:dir\(`.
   Each `*.html` entry was also searched for `\bdir=|direction`.
9. Current seats: `aria-current|ariaCurrent|"aria-current"|RouterLink|router-link`.
10. Percentage corners: `border(-top-left|-start-start)?-radius:\s*[^;]*\d%|rounded-\[\d+%\]|radius-circle`
    and `dock-control-radius|radius-(pill|stadium|circle)\s*:`.

Then each hit was traced with `git grep` and `git show` at its ref:
- the GlassDock span in the host file, and the host's importers up to a dock or a page;
- each `expand()` target's `collapse` value;
- each marked seat's element and its corner rule;
- each Slider's component ancestry, Teleports included.

On glass's side:
- `git -C glass-ui show v11.1.3:src/components/dock/composables/useDockSearch.ts` and `useDockState.ts`
  (the tracker's version) for the search's `expand()` and the pinned and long-press arms;
- `git log --diff-filter=A` and `git ls-tree` at v10.1.0 to v11.3.0 for when `useDockRunMark.ts`
  entered.

## The refutation

An independent check of the three branches marked unused and of the used-by lists (2026-12-19 16:06
EST, claude-opus-5-5). Read-only: `git show`, `git grep`, `git ls-tree`, `git log` and `git branch -a`.
This pass searched every branch (`git branch -a`, local and remote) of every repository in
`~/Programming` whose package.json names glass at any branch, not only the refs in the sites table. It
also read the deployed glass demo (`v11.3.1`) and glass's `src` at every version a site pins.

**Refuted: none.** No site reaches any of the three branches.

### 7. DockCrossfade outside a dock: upheld

- The gate is `useOptionalDockBody()`. GlassDock provides it in its own setup (`GlassDock.vue:396`,
  `useDockBody.ts:1656`), so a DockCrossfade anywhere in a GlassDock's component tree has it. That
  covers slots, popovers and reused templates.
- Inside glass, only DockLayerGroup mounts a DockCrossfade (`DockLayerGroup.vue:185` at 5fe1aa045;
  `:280` at v11.1.0 to v11.3.0).
- Across every branch there are no aliased imports (`as`), kebab-case tags, namespaced tags, string
  names or `resolveComponent` calls.
- Every DockCrossfade and DockLayerGroup at every branch is a GlassDock's direct content. The census
  names some of them. The ones it does not name are also inside a dock:
  - keyframes.js `TopDock.vue:119`, inside the GlassDock at `:118-221`. It is on June branches only
    (`tranche-b` to `tranche-g-dev`), not on `origin/master`.
  - speedtest `ax-dp1-f3` `Dock.vue:244` (DockCrossfade, dock `:231-307`) and `ax-we-server`
    `Dock.vue:281` (dock `:255-455`).
  - daraksha's repros `test/glass-repro/dock-cutcap.ts:25` and `dock-press-scroll.ts:25`, each in the
    default slot of `h(GlassDock)`.
  - glass's demo `demo/stories/dock/chrome.stage.vue:81` (dock `:70-134`).
- No site teleports a crossfade into a dock.
- A wording point for the owner. At 5fe1aa045, "inside a dock" means under a GlassDock in the component
  tree, not in its DOM. A crossfade passed through `DockOutlet` is drawn in a dock but has no body:
  DockOutlet's scope re-provides the dock context only (`DockOutlet.vue:30`). It would therefore take
  the outside branch. DockOutlet is not in any release (absent at v11.3.1), and no site names it.

### 6a. The run mark's right-to-left arm: upheld, with one reach no repository records

- daraksha has five docks, not the three the census names. The other two:
  - `ControlsSeat.vue:181` carries no `dir`. It mounts only at `PortraitsPage.vue:584`, where nothing
    sets a direction. Its seats are StageSeats (`StageSeat.vue:32`): DockControls whose `:active`
    writes `aria-pressed` (`DockControl.vue:107-110`), never `aria-current`.
  - The theme dock (`SiteDock.vue:281`) sits inside the `dir="ltr"` root at `:232`.
- GlassDock binds its fallthrough attributes on its root (`v-bind="$attrs"`, `GlassDock.vue:598` at
  v11.1.4; `rootBindings($attrs)`, `:705` at 5fe1aa045, which keeps `dir`). So `dir="ltr"` on a
  `<GlassDock>` lands on an ancestor of the run.
- The searches across every branch find no `dir` set on a dock or its ancestors. Every other hit is a
  word-level `dir="rtl"` with a `lang`, a CSS selector that reads direction, a test or e2e file, or a
  column in a chart. Examples:
  - the wedding's `Menu.vue:171` and `:203` are single Arabic buttons. Its SiteDock mounts at
    `App.vue:75` under `<html lang="en">`.
  - gaggle's `direction: rtl` (`Strip.vue:178`, branch `site-r-w13b-wip`) is one strip column.
- The glass demo at v11.3.1 sets no direction.
- The reach no repository records is Home Assistant. Its dock loads inside Home Assistant's own
  frontend, as a Lovelace resource (`lovelace_resources.yaml`, `/local/glass/glass-ha.CwjI4vrn.js`).
  That frontend sets the page's direction from the signed-in user's language. The language lives in
  Home Assistant's `.storage`, which the repository does not track, and its test fixtures name `"en"`.
  The census's sentence "Home Assistant's code sets no direction" holds. A household member whose
  profile language reads right to left would still reach this arm on every page change.

### 6b. The run mark's percentage-corner arm: upheld

- **Glass's own seats.** DockControl's icon and tab seats take
  `var(--dock-control-radius, calc(cell / 2))`, a length, at v11.1.0, v11.2.2 and 5fe1aa045
  (`icon-button.css:57`, `tab-button.css:49-51`).
  - Glass's `--radius-circle` is `50%`. The parts that read it are not destinations: DarkModeToggle
    writes `aria-pressed` (`DarkModeToggle.vue:34`), the layer switcher writes `aria-selected`, and
    an icon Chip, a PagerDots dot and Timeline's disc appear in no site's dock.
- **Sites that set the seat token.** Only atlas sets `--dock-control-radius`, to lengths:
  `--radius-plate-control` (atlas's `--radius-md`), or `--radius-stadium` (glass's
  `calc(infinity * 1px)`).
- **Percentage corners away from dock seats.**
  - value.js's `--rail-seat-radius: 50%` (`EmbedGradient.vue:109`) is GradientStopRail, outside any
    dock.
  - Home Assistant's percentage corners (`dial.css`, `plate.css:241`, `rooms.css:62`, `device.css`,
    `slide.css:194`) are on tiles. No Home Assistant rule sets a corner on a dock seat.
- **Current seats the census does not discuss.** None is a percentage-cornered destination:
  - fourier `AppDock.vue:671`: a DropdownMenuItem in DropdownMenuContent, which is portalled out of
    the run.
  - gaggle `DockLevels.vue:44` (in PopoverContent, 12 px), `DataNav.vue:74` (the page header) and
    `Carousel.vue:88` (a popup, 999 px).
  - keyframes.js `KeyframeTimeline.vue:39`: stops in a track that clips, at 0.2 rem.
  - atlas `DockNavItem.vue:55`: a RouterLink with the button's class, so the census's reading of the
    rung covers it.
  - atlas `DockRoster.vue:32`: links shown on the home page that point at other routes, with
    `--radius-plate-control`, or `--radius-stadium` on `u/lv-atlas`.
  - sci-report `ViewSwitch.vue:40` and `FigureRail.vue:231`: `--grades-radius-control`, 4 px.
  - the glass demo's marked DockControls (`capsule.stage.vue:49`, `nav.stage.vue:115`,
    `rail.stage.vue:138`), which set no corner of their own.
- The census's dating of the mark holds. `useDockRunMark.ts` is absent from v10.1.0 to v11.0.2 and
  first ships in v11.1.0 (1263cd5cf, 11-09). So deployed atlas (10.1.0) and speedtest's
  `glass-10.1` (11.0.1) draw no mark.

### The used-by lists

No cited use is a false positive. Each was read at its ref:
- the Sliders and grasp calls in branch 1. fourier's `:481` and `:494` are `ReuseStrength`, from
  `createReusableTemplate` (`:265`, defined at `:359`), so the Slider renders where the reuse is
  placed: in PopoverContent `:472` and DropdownMenuContent `:492`, both inside the dock;
- daraksha's bound `:label` (`SiteDock.vue:264`), the one DockLayer whose label changes. No branch
  puts a DockLayer in a `v-for` or `.map`;
- the default `run: "scroll"` (`GlassDock.vue:76`);
- 6c's positioned face (`crossfade.css:56-57`). The active face does not clip at rest (only idle faces
  do, `:47-48`), so value.js's Home seat is a destination.

One weakening, in branch 5. The tracker reaches the pinned arm only through glass 11.1.3's
`useDockSearch`. That composable left glass in this source at 668e02a82 (11-16, RULINGS-6's
removals); it is still in v11.3.1. At 5fe1aa045 there is no `useDockSearch` to call the tracker's
`expand`. The branch stays used through keyframes.js (`TransportDock.vue:311`) and parkway
(`ParkDock.vue:93`), which call `expand()` on the GlassDock directly.

### Corrections

- **The sites table misses chicago** (`~/Programming/chicago`, no git repository, glass 10.1.0,
  deployed through `wrangler.toml`). The census found sites from tracked package.json files, and
  chicago has none.
  - It has one GlassDock (`src/TempApp.vue:292`, `:collapse="false"`).
  - It has no DockCrossfade, Slider, `expand()` call or direction setting.
  - Its glass draws no mark.
  - So it reaches none of the three branches, nor branches 1, 4 and 5.
- `dns-analysis` takes glass (^4.2.0) on one July branch, `spike/glass-ui-p1`, which is a spike, not a
  site.
- **Section 6, daraksha:** read "daraksha's five docks: three set `dir="ltr"` (`SiteDock.vue:232`,
  `HeadDock.vue:86`, `PhraseTray.vue:235`), the theme dock sits inside the first, and ControlsSeat
  (`ControlsSeat.vue:181`) mounts on a page that sets no direction and holds no current seat."
- **Section 6, Home Assistant:** add "Home Assistant's frontend sets the page's direction from each
  user's language, which the repository does not record."
- **Section 5, the tracker:** add "through glass 11.1.3's `useDockSearch`, which this source removed at
  668e02a82."
- **Section 7, "inside a dock":** read "under a GlassDock in the component tree; a crossfade passed
  through DockOutlet, which no release ships, would take the outside branch."
- **The wedding's `gallery-paper-1219`** is now b4bf999 (12-19), not e2c49ba. Its Menu, SiteDock and
  HTML entries read the same.
- Lines and counts: no change. The ranges and counts for `useDockRunMark.ts:120-149` and
  `DockCrossfade.vue:196-270` match 5fe1aa045 as quoted.
