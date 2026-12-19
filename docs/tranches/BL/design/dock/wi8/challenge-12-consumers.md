# Challenge to RULINGS-12: consumer impact

claude-opus-5-5 (asserted from its own system identity), 2026-12-19, written by 14:21 EST by this Mac's clock (`date` read at 14:21). I am an adversarial challenger of `RULINGS-12.md` and wrote none of it. I read, reasoned and wrote. I built nothing, ran no browser, changed no source and staged nothing.

**Read.** `RULINGS-12.md` in full, its drafts included. `challenge-11-consumers.md`. `design/owner-95-1215/VEHICLES.md` rows R-12, R-21 and R-26, and §1.5. `audit/dock-usage/USAGE.md`, `SURFACE.md` and `COMPOSITIONS.md`. `audit/INBOUND.md` rows O-354 to O-448, and the December sections from line 627 to the end. `audit/triage-1119/PLACED.md`. `~/.dev-logs/owner-1112/IDIOM-TOPBAR.md`. `design/mix-crash-1131/SITES.md:1-60`.

**Source, read only.** On `bl/dock/wi8` at src `5fe1aa045`: `constants.ts:55-62`; `useDockState.ts:15-40`, `:236-264`, `:686-748`; `useDockBody.ts:183-189`, `:276-283`, `:1063-1070`, `:1365-1380`; `styles/dock.css:60-75`, `:80-100`, `:355-375`; `styles/capsule.css:150-195`; `styles/controls/icon-button.css:40-110`, `:160-180`; `styles/controls/tab-button.css:100-110`; `styles/controls/triggers.css:165-195`; `styles/index.css:194`, `:254`; `src/styles/tokens/sizing.css:251-255`; `DockControl.vue:30-110`; `dark-mode-toggle/DarkModeToggle.vue:25-50`; `demo/shell/BottomDock.vue:69-80` and `dock-nav.css:48-55`. On the main checkout: `git grep` of v11.1.0 and v11.3.1 for the active selector, and `811cee56e` and `8ae5c93d2`'s messages.

**Consumer sites at their newest refs** (git show and git grep; no checkout, no fetch; gregg read in its working tree, which has no commits): atlas `u/o95-r11-atlas` @ `1d93e85c` (2026-12-19 14:14, glass 11.3.0); Home Assistant `apx/ui-s` @ `a05adffed` (2026-12-19, 11.3.0); the invitation `gallery-paper-1219` @ `21d0625` (2026-12-19, 11.2.2); daraksha `origin/master` @ `33b37e7` (11.1.4); value.js `origin/master` @ `b447e4304` (11.1.0); fourier `origin/master` @ `8fa4188` (11.1.0); keyframes `origin/master` @ `fae4b7c4` (11.1.0); gaggle `site-r-w6` @ `0937715b` (11.2.2) and `tranche-c` @ `ff54c440` (11.0.0), two different lines; speedtest `glass-10.1` @ `4af04ba0` (11.0.1); slides `npig` @ `3cec2cb` (10.1.4); gregg (11.1.0, files of 4 and 5 December).

I made each objection and then read it again against the ruling and its evidence. Seven did not survive and are listed at the end. *Source* quotes code, *Record* quotes a file, and *Hypothesis* has no reading behind it and is named as such.

---

## Blocking

### C12-1. RU-356 and RU-357 (R-26) test "in the page's flow" by glass's `.fixed` class, which no site and no glass source sets, so every site's floating dock would lose its shadow and take the in-row open

**Ruling.** RU-356 (`:227`): "A dock in the page's flow (not `.fixed`, not the controls preset) keeps its folded box in its row and opens over the row from the edge it rests against." R-26 (`:235`): "A dock that is neither `.fixed` nor the controls preset draws no outer shadow, an edge only. A fixed or floating dock draws one layer". R-26's witness is "computed `box-shadow` lists on every demo dock, at most one outer layer, none on an in-flow dock at rest". Its plant is "the in-flow dock's outer layer". RU-356 is read on the bare row, `w-films`, keyframes's transport and gregg's figure dock.

**Claim.** `.glass-dock.fixed` (`dock.css:370`) matches only when a consumer puts Tailwind's `fixed` on the dock. GlassDock sets no such class: its `position` prop went in glass 9, as atlas's own comment says. No site passes the class. Each site fixes its dock with its own CSS, on the dock or on a wrapper. So under the test as written, every floating site dock below counts as "in the page's flow":
- it draws no outer shadow unless the site sets `--shadow-dock-override`;
- if it folds, it "keeps its folded box" and opens "from the edge it rests against". A centred dock has no such edge.

R-26 is CSS (about +2 to +4 lines), so in practice it can only be a selector. Its witness cannot see this fault. It asks for "at most one" outer layer and for "none" on an in-flow dock, and never asks a floating dock to keep its one. The drafts promise the reverse: atlas's (`:511`) says "a fixed or floating one draws one". This would ship a changed look on most sites' main docks with no cell to catch it.

The source already reads the layer from computed style in two places:
- `fixedLayer`, the root or any ancestor at `position: fixed` (`useDockBody.ts:276-283`, O-268);
- `inFlow`, the root static or relative in a block parent (`:1068-1070`).

The first walks `parentElement`, which stops at a shadow root. Home Assistant's dock sits in the shadow tree of `glass-shell-dock`, and that host is the fixed box. So even the computed walk misses the house (*Hypothesis* for its effect on the scroll reads, which predate this ruling).

**Evidence.** Sites that fix their docks themselves:
- atlas: `Dock.css:27-31` ("glass 9 folded GlassDock's `position` prop onto the consumer's own classes, so the rail fixes ITSELF") and `.usf-dock--bar` at `:494-502`. The phone bar sets no `--shadow-dock-override`; the rail does (`:138`).
- Home Assistant: `tiles/css/tabs.css:15-18` (`:host(glass-shell-dock) { position: fixed; … }`).
- gregg: `PageDock.vue:609-611` (`.page-dock { position: fixed; … }`).
- slides: `DeckView.vue:193` (`.deck-dock-wrap`).
- gaggle: `report/styles/dock.css:13-19` (`.r-dock-seat`).
- the invitation: `styles.css:2660-2661` (`@utility site-dock { position: fixed; … }`).
- daraksha: `SiteDock.vue:295-296` and `ControlsSeat.vue:206`. daraksha raises every dock itself at `:root` (`styles.css:33-36`).

The demo's own bottom dock is `position: relative` in a grid area (`dock-nav.css:48-53`), so the demo cells cannot tell either test apart.

*Source*: `GlassDock.vue` has no `fixed` in its classes. `dock.css:362-370` names "GlassDock.vue's fixed class chain", which no longer exists. `useDockBody.ts:281` walks `a.parentElement`.

**Remedy.** Before the thirteenth source seat:
- Restate both rulings on a test the source reads: the dock is floating when it or an ancestor across shadow roots (`getRootNode().host`) is `fixed`, `sticky` or `absolute`. That reading is stamped on the root as an attribute the CSS can read. A bare `.fixed` is not the test.
- Add R-26 a positive clause: a floating dock keeps one outer layer.
- Add cells on site forms: the house's fixed host in a shadow root; a centred fixed wrapper (the invitation's `.site-dock` with `.cards-seat`, `justify-content: center`); gregg's `.page-dock`; value.js's dock centred in its in-flow band (`Dock.vue:291-299`, `shell.css:160-166`).
- RU-356 says which edge a centred dock opens from.

---

## Major

### C12-2. RU-355 rules the wait for a hover, focus or press open, but not for a dock mounted open or opened by a host's `expand()`. The source files both as hover, so they would fold at 2.4 s

**Ruling.** RU-355 (`:220-223`): "a dock a hover or focus opened folds 2.4 s after both leave it; a dock a press opened keeps 6 s, and 3 s for the controls preset … The idle window reads the open's cause". Its witness is G-1 (k): hover, press and the controls preset.

**Claim.** The state machine has no cause of its own for two more ways in.
- A dock mounted open starts in `"hover"` (`useDockState.ts:264`).
- A host's `expand()` sets `"hover"` (`:741-748`).

So a cause read from state gives both 2.4 s. VEHICLES R-12 asks it of "a hover-opened dock" only. Before this ruling the mounted-open wait was 6 s, and its stated reason is "a reader who steps away to the page and comes back finds the dock still open" (`constants.ts:55-58`).

Sites that mount open:
- value.js, on a desk (`Dock.vue:303`, `:collapse="isDesktop ? 'open' : false"`). This is color.babb.dev's top dock.
- gaggle (`shell/Dock.vue:127`, `report/page/dock/DockMain.vue:125`).

Sites that call `expand()`:
- atlas (`PlateDock.vue:141`, `useDockCollapse.ts:110`);
- keyframes (`ChromeDock.vue:387`, `:403`, `:421`; `TransportDock.vue:311`);
- fourier (`AppDock.vue:531`, `:578`);
- gaggle (`App.vue:37`, `PageDock.vue:66`, `shell/Dock.vue:47`, `:71`, `:88`, `:116`);
- Home Assistant (`dock_fold.ts:185`, `:302`, which opens on a mouse move by `expand()`);
- the invitation (`SiteDock.vue:270`, `:637`).

None of these is read, and the value.js and gaggle drafts don't mention it. Two sites also copy glass's figure as their own constant: Home Assistant (`dock_fold.ts:76-79`, `IDLE = 6000`, "glass-ui's one window for every dock") and the invitation (`SiteDock.vue:344-346`). After RU-355 both disagree with glass's hover wait.

**Evidence.**
- *Source*: `useDockState.ts:264` (`initialExpanded ? "hover" : "collapsed"`), `:741-748` (`expand()` → `setState("hover")`), `:706` (one timer, `tokenMs("--dock-linger", collapseDelay)`).
- *Record*: VEHICLES R-12 (`owner-95-1215/VEHICLES.md:147`); RULINGS-12 question 32 (`:490`).

**Remedy.** RU-355 names a wait for each of the two causes. My reading of R-12 is 6 s for both: a mount and a host's call are not hovers. The source records the cause apart from the posture, and G-1 (k) gains a cell for a mount-open dock and one for an `expand()` call. The value.js and gaggle drafts get the line. The Home Assistant and invitation drafts say that their own `IDLE` copies glass's old 6 s.

### C12-3. RU-360 and question 7 count atlas as a pill user, which it no longer is, and leave out gregg, gaggle and speedtest, whose drafts then tell them their docks turn square

**Ruling.** RU-360 (`:242`): "atlas's five figure docks, Home Assistant's dock (`shell_dock.ts:295`), fourier's main dock and the invitation (`SiteDock.vue:687`) set it. A site that set `--radius-dock` for a default dock (gaggle's 28 px, atlas's rail 1.5rem, daraksha's 9999px) …". Question VEHICLES 7 (`:492`): "Home Assistant, fourier's main dock, atlas's figure docks and the invitation ask for it today."

**Claim.** At the sites' newest refs:
- **atlas** passes `shape="rounded"` on all seven docks: `PlateControls.vue:158`, `PlateDock.vue:465`, `PlateReadingDock.vue:69`, `StickyScene.vue:200`, `EntityDetail.vue:889`, and `Dock.vue:624` and `:717`. It has done so since `d0cdbcd3` (17 December, "O95-R11 CONTAIN"), whose comment reads "glass's default is the pill, which glass 12.0.0 removes". The atlas draft (`:504`) asks atlas to drop a `shape="pill"` it no longer passes. It also cites `Dock.css:149` and `:57-58`. atlas now sets:
  - `--radius-dock: var(--radius-surface)` at `tokens/radius.css:31`;
  - `--dock-control-radius` and `--dock-layer-tab-radius` at `recipes/containers.css:49-50` and `MembraneTitleLozenge.vue:226`;
  - its own root corner, counter-scaled on `[data-morphing]` (`containers.css:46-58`).
- **gregg** passes `shape="pill"` on all three kinds of dock, 19 docks in all: `PageDock.vue:540`, `Figure.vue:1297` and `HeroPlate.vue:1217`. Its draft (`:602`) says its docks move off "round caps" and its buttons become "rounded squares". Neither happens: a pill keeps its ends, and RU-342's law gives a pill's seats a circle.
- **gaggle** (`site-r-w6`) passes `shape="pill"` on `shell/Dock.vue:127`, `report/page/PageDock.vue:172` and `report/page/dock/DockMain.vue:124`. Its draft (`:701`, `:703`) tells it `--radius-dock` "no longer shapes your docks", to set `--radius-card: 28px` on the dock, and that its buttons become rounded squares. All three are false for those docks. The 28 px line belongs to the other line, `tranche-c`'s `App.vue:172` (C12-7).
- **speedtest** passes `shape="pill"` on its app dock (`Dock.vue:259`). The draft (`:583`) says "Its buttons follow the dock's corner, as rounded squares". Only the result strip, which has no seats, takes the rounded default.
- **daraksha** no longer sets `--radius-dock: 9999px` anywhere. The draft's conclusion (`:643`, a rounded site dock) holds, but its reason does not.

So the owner weighs question 7 on a list that leaves out 23 docks on three sites and names one site that has already left. RU-367's grep would catch the drafts before they go. It does not reach question 7 or RU-360's own text.

**Remedy.** RU-360 and question 7 name the users at their current refs:
- gregg, 19 docks;
- gaggle, 3 on `site-r-w6`;
- speedtest, 1;
- Home Assistant (`shell_dock.ts:289`);
- fourier's app dock;
- the invitation (`SiteDock.vue:778`).

atlas is named as having moved. The gregg, gaggle and speedtest drafts say their pill docks keep their ends and circles, and that 12.0.0 is the change. The atlas draft names its current lines.

### C12-4. RU-353's edge rides a token that one selector reads, and that selector also matches an open menu's trigger and a theme switch in dark. fourier's dark-mode seat would read as the current item

**Ruling.** RU-353 (`:208-212`): "The current seat draws a 1 px inset edge … through the existing `--dock-active-shadow` cohort token. That covers the run's mark, an `aria-current` seat, a pressed toggle and a dock's selected segment. A hover draws none". Touches: `sizing.css:255`, the mark in `run.css`, `dock.css:311-313`. Its witness reads a current seat against its neighbours, with no seat that must stay bare.

**Claim.** `--dock-active-shadow` is read in one place, `icon-button.css:179`. Its selector is `:is(.is-active, .active, [aria-expanded="true"], [aria-pressed="true"])`, the same since v11.1.0 (`:198` there). Changing the token's default therefore draws the edge in two places the ruling does not name.
- **An icon seat whose menu is open.** Examples are slides' gear (`DeckSettings`, a `DropdownMenuTrigger as-child` on a `DockControl`) and speedtest's settings seat.
- **A pressed toggle that is a mode, not a choice.** fourier's theme seat is a `DockControl` given `:aria-pressed="isDark"` as an attribute. Its own comment says it uses an attribute because "`DockControl`'s `active` would also paint the selected seat, which is not what 'dark' means" (`web/src/components/layout/DarkModeToggle.vue:25-40`). The selector matches the attribute anyway, so in dark the seat already takes the active fill. RU-353 then adds the one mark the ruling defines as "the current page". fourier's app dock has no other current seat (its pages are a menu), so in dark mode the theme seat is the only marked item.

The reverse gap also exists. `tab-button.css:106-109` and `triggers.css:170-194` paint their active fill with no shadow token. So a tab or trigger marked `active` outside a run's mark gets no edge: keyframes's Apply CSS tab (`RibbonBar.vue`, `shape="tab" :active`) and daraksha's script tabs (`TextSeat.vue:103`). The ruling says the edge covers them.

**Evidence.**
- *Source*: `icon-button.css:174-179`; `sizing.css:255` (`--dock-active-shadow: none`); `DockControl.vue:109-110` (`active` stamps `aria-pressed` and `data-active`; an attribute alone stamps no `data-active`).
- `git grep` on v11.1.0 and v11.3.1 gives the same selector.

**Remedy.** The edge keys on what RU-353 means, through its own selector:
- `aria-current`, the run's mark, `[data-active]` (the `active` prop) and a selected segment;
- not a bare `[aria-pressed]`, which leaves fourier's mode switch bare;
- not `[aria-expanded]`.

The tab and trigger active rules read the same edge. The witness gains two cells that must stay bare, fourier's theme-seat form in dark and an icon trigger with its menu open, and one `shape="tab" :active` cell that must carry the edge. The fourier draft gets the line.

### C12-5. RU-352 chooses where the cast lives on glass's own cells, while the invitation draws its own shadow on the root. Form (1) would give the owner's own site two casts

**Ruling.** RU-352 (`:197-204`):
- (1) "Each plate casts the dock's one shadow … and the root casts none";
- (2) "The root's cast is kept where the run does not shed".

(1) is built "if the neck between the plates, at 1440 where nothing sheds, reads within 1.02 of v11.3.1's pair cast". The invitation draft (`:721`) says "the shadow will follow the glass".

**Claim.** The invitation sets `box-shadow: var(--dock-shade)` unlayered on its `.glass-dock` (`styles.css:2744`). The comment beside it reads "The shadow stays on the root, the pair's one shadow" (`:2699-2703`). The site built that rule on glass's current root cast (`capsule.css:169-171`), which its rule replaces today. Under (1), glass's two plates cast and the site's root rule still paints, so the open dock carries two outer casts. Under (2), with the site's `run="plain"` (no shed), it carries one. If the invitation takes glass's carousel, as its draft offers (`:720`), its root becomes the room under RU-281 (i). Its own root shadow then draws the pale band RU-352 cures, whichever form is built. The ruling's decision and its band gate read glass's cast only. R-26's "at most one outer layer" is read per element, so a cast on the root plus one on each plate passes it.

**Evidence.**
- The invitation: `src/styles.css:2699-2703` and `:2744`; `SiteDock.vue:842` (`#capsule`); `:771-778` (`run="plain"`, `shape="pill"`).
- *Source*: `capsule.css:166-171`.

**Remedy.** H's two forms are read with a host cast on `.glass-dock` (the invitation's form) as well as without one. The band gate counts outer casts across the root and both plates. The invitation draft asks the desk to move its `--dock-shade` onto `--shadow-dock-override` on the dock, which the plates read, and to do it with the bump, before it ever drops `run="plain"`.

---

## Minor

### C12-6. Drafts promise an edge, a clock and a flatter dock that the sites' own CSS replaces or that no letter mentions, and the additions retire site lines no draft names

- **The invitation.** Every seat in its dock takes `border-radius: 999px; box-shadow: none` and its own `transition: background-color var(--t-out)` (`styles.css:2965-2973`). The site draws its own current pill with a 1 px inset edge (`.home-seat::before`, `:3096-3104`). So neither RU-353's edge nor RU-354's 120 ms reaches it, though the draft (`:723`) promises both.
- **daraksha.** Its `.pages { --dock-active-shadow: inset 0 0 0 1.5px … }` (`SiteDock.vue:520-530`) exists for RU-353's reason: the fill hidden behind a 40 px glyph. RU-353 can retire it, but the draft (`:645`) promises glass's edge and does not say the site's ring replaces it. The reader's `HeadDock.vue:199` sets the edge to `none`. daraksha raises every dock at `:root` (`styles.css:33-36`), so R-26 reaches none of its docks.
- **R-26 retires lines no draft names:** gregg's `--shadow-dock-override: 0 0 0 transparent` on its in-flow figure docks (`Figure.vue:1630-1635`); atlas's `EntityDetail.vue:1675`; daraksha's `HeadDock.vue:185` and `PhraseTray.vue:384`.
- **R-26 flattens two main docks that sit in the flow by design, and their drafts are silent:** value.js's top dock in its band (`Dock.vue:291-299`) and speedtest's wizard dock (`App.vue:57-63`).
- **RU-342 turns worded triggers into rounded rectangles.** This reaches value.js's view select (`DockViewSelect`) and keyframes's scene select. Their drafts name only "buttons" as rounded squares.

*Remedy*: each draft line is rewritten against the site's CSS. RU-353, R-26 and RU-342 each list the site lines they retire.

### C12-7. The gaggle draft mixes two gaggle lines and leaves out what the newer report line uses

The draft cites `dashboard/src/App.vue:172` (`--radius-dock: 28px`) and `:175`. Those lines are on `tranche-c` and `host-wk10` (glass 11.0.0), where `App.vue:101`'s dock passes no shape. The report and shell docks are on `site-r-w6` (glass 11.2.2), and there:
- the docks pass `shape="pill"` (C12-3);
- `DockMain.vue:146` nests `DockCrossfade :active reserve="inline"` inside the dock. RU-295 stopped `reserve` inside a dock, and value.js's draft says so (`:626`); gaggle's does not.
- `DockMain.vue:169` fills `#capsule` with search and the theme, so RU-348's race and RU-352's cast reach gaggle. Its draft names no capsule.
- the report dock is `backdrop-mode="live"` in a fixed seat (`PageDock.vue:172`, `report/styles/dock.css:13-19`), not "static … while it sits in the page" (`:706`).
- the report dock's theme is gaggle's own `button.dark-mode-toggle-button.r-theme` with Lucide glyphs (`ThemeButton.vue:17`), not glass's DarkModeToggle. "Gets a warm sun and a cool crescent" (`:705`) is false there. BM-1's rules for that class reach the site's button without its face (*Hypothesis* until BM-1's `dark-mode-toggle.css` is read against it).

*Remedy*: the step-10 seat asks gaggle which line takes the release, and writes one letter per line.

---

## Dropped on the second judgment

- **RU-354's clock reaches sites through `--dock-motion-fast`.** value.js's `DockViewSelect.vue:262-277` and gregg's table tint (`DayCalendar.vue:1036-1109`, "on glass's dock clock") read it. Both comments couple to glass on purpose, so moving with the dock is what they asked for.
- **RU-351 removes `capsule.css:161-163`.** The rule matches only a capsule dock that is not a pill. Every capsule site (the invitation, Home Assistant, gaggle's `DockMain`) is a pill. It is unused, so the removal is allowed.
- **RU-348 sets the race on a press's flip.** `8ae5c93d2` exempted a press's flip in 11.2.1. On a phone the second tap at the capsule lands more than 6 px from the tap that opened the dock, so it is re-aimed and acts. The same-spot tap it now stops is the cure.
- **RU-336's in-dock segment edge and RU-342's in-dock SegmentedTabs corner.** No site mounts SegmentedTabs in a dock except atlas, which draws its in-dock choice as an underline with `box-shadow: none` on the indicator (`recipes/containers.css:84-111`).
- **RU-349 moves forced colours into the dock's layer.** gaggle's `.r-dock-seat .r-dock.glass-dock { --glass-level: 0.15 }` (`report/styles/dock.css:96-97`) outranks both the unlayered tip form and the layered one, as it outranked v11.3.0's `:root`. Nothing changes for any site.
- **RU-342 reads `--radius-sm` before 11.4.0.** atlas declares `--radius-mark: var(--radius-sm)` at `:root` ahead of 11.4.0 (`tokens/radius.css:15-20`), the same value, so there is no conflict. atlas's `--dock-control-radius: var(--radius-plate-control)` (6 px) equals the law at its 10 px corner and 4 px pad.
- **Home Assistant's LF-1 (one base size)** left the redesign openly, for 12.0.0 (`RULINGS-6.md:195`; Home Assistant draft `:569`). It was not dropped silently.

## Removals and changed defaults, by site

| ruling | what changes | sites using it (newest ref) | at the move |
|---|---|---|---|
| RU-335 | `Date.now()` arm out | none | nothing |
| RU-342 | a seat's corner `max(mark, corner − pad)`; worded triggers and SegmentedTabs lose the stadium | every rounded or card dock: value.js, keyframes, slides, daraksha, fourier's `AnimationControls` (card), atlas (its own equal value), speedtest's strip; pill docks keep circles | a look; worded triggers unnamed (C12-6) |
| RU-348 | race on a press's flip (term of `8ae5c93d2`) | capsule docks: the invitation, Home Assistant, gaggle `DockMain` | nothing a re-aimed press feels |
| RU-349 | `:root .glass-dock` out of `a11y-fallback.css` | unpublished | nothing |
| RU-351 | `capsule.css:161-163` out (on H's reading) | none (no non-pill capsule) | nothing |
| RU-351 | `6414dddec`'s guard out (on H's reading) | capsule docks | carried by the race |
| RU-352 | the root's cast under a shed moves to the plates | the invitation (own root cast), gaggle `DockMain`, Home Assistant | the invitation, C12-5 |
| RU-353 | `--dock-active-shadow` default `none` → an edge | every icon seat with `active`, `aria-expanded` or `aria-pressed`; daraksha replaces it; the invitation strikes it | fourier's theme seat in dark, open-menu triggers (C12-4) |
| RU-354 | `--dock-motion-fast` 200 → 120 ms | value.js `DockViewSelect`, gregg `DayCalendar` (by intent) | nothing |
| RU-355 | hover wait 6 → 2.4 s | every hover dock; mount-open and `expand()` unruled | C12-2 |
| RU-356 | a dock in flow opens over its row | as written, every dock without `.fixed` | C12-1 |
| RU-357 R-26 | a dock in flow is flat | as written, every dock without `.fixed` | C12-1; drafts C12-6 |
| RU-360 | pill kept, question 7 for 12.0.0 | gregg 19, gaggle 3, speedtest 1, Home Assistant, fourier, the invitation; atlas none | C12-3 |

## Additions checked for a retired workaround

| ruling | site workaround it retires | named? |
|---|---|---|
| RU-325 (the mark after a folded mount) | none; a glass fault the invitation's desk saw | yes (`:721`) |
| RU-342 (the relay) | atlas's `--dock-control-radius` and `--dock-layer-tab-radius` | named at moved lines (C12-3) |
| RU-352 (the cast on the glass) | the invitation's root `--dock-shade` | no (C12-5) |
| RU-353 (the edge) | daraksha's `.pages` ring; the invitation's `.home-seat::before` edge | no (C12-6) |
| RU-355 (waits by cause) | Home Assistant's and the invitation's own `IDLE = 6000` | no (C12-2) |
| RU-356 (open over the row) | atlas's lift; gregg's 6rem hold; keyframes's Play | yes (`:509`, `:601`, `:680`) |
| RU-357 R-26 (flat in flow) | gregg `Figure.vue:1635`, atlas `EntityDetail.vue:1675`, daraksha `HeadDock.vue:185`, `PhraseTray.vue:384` | no (C12-6) |
| RU-357 R-21 (the opaque switch) | atlas's own `:root[data-glass="opaque"]` (`elevation.css:172`) | yes (`:511`) |

## INBOUND O-354 to O-435

I traced each dock ask in the range to a ruling, a "Not in this release" line or a draft line. RU-362 now answers C11-1: the tracker is named in question 12 and gets a letter.
- O-366 and O-366a (a dock in the flow pushes its row) and O-386 (Play leaves the pointer) are RU-356. Its witness reads keyframes's transport. C12-1 asks for value.js's band beside it.
- O-370's per-transition film for the hover is RU-354's witness.
- O-411 and O-415's segmented pair in a dock meet RU-342 and RU-336. No site has built one yet.
- IDIOM-TOPBAR's rules 5 (fold), 8 (compact) and 11 (fixed) meet RU-355, RU-356 and R-26 through the controls preset's exemptions, which hold.
- O-377(b)'s LF-1 went openly to 12.0.0.
- PLACED.md's atlas G9 is question 12. Its study G4 consumer check (fourier's trigger width) is the fourier draft's `:533`.

I found no consumer ask in the range that the triage or the rulings dropped silently.
