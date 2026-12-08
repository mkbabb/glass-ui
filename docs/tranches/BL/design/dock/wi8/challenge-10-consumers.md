# Challenge to RULINGS-10: consumer impact

claude-opus-5-5 (asserted from its own system identity), 2026-12-08, written from about 05:00 to 05:50 EST by this Mac's clock. An adversarial challenger of `RULINGS-10.md`; I wrote none of it. I read, reasoned and wrote. I built nothing, ran no browser, changed no source and staged nothing.

**Read.** `RULINGS-10.md` in full, its drafts included. `ORCH-LINES-9.md`; `challenge-9-consumers.md` and `fold-9.md`'s C9 rows. `audit/dock-usage/USAGE.md`, `SURFACE.md`, `COMPOSITIONS.md`. `audit/INBOUND.md` rows O-354 to O-435, and the sections after O-448 that RULINGS-10 rules (lines 440 to 633), with O-445. `audit/triage-1119/PLACED.md`. `~/.dev-logs/owner-1112/IDIOM-TOPBAR.md`. `driver/RELEASE-TRAIN-ATLAS-1204.md`, `RELEASE-TRAIN.md` (T-1 to T-19), `RELEASE-TRAIN-PLACEMENT.md` (T-20, T-21), `design/atlas-relay-1204/ATLAS-REPLY.md` and `ROOT.md:190-196`, `driver/resume/totality/readers/asks.md:66-77`, `placement/PLACEMENT.md:419`, `driver/release/land-1122/LANDING.md:241-270`, `design/dock-1112/LANDING.md:15-33`, `design/m1-api/LANDING.md:51` and `CHANGELOG-11.3.0.md`.

**Source, read only.** On `bl/dock/wi8` at `fd6dc77cc`: `useDockBody.ts:1-60`, `:520-720`, `:955-972`, `:1180-1300`; `useDockRun.ts:298-312`; `useDockRunMark.ts:57-68`; `GlassDock.vue:600-640`; `index.ts`; `styles/run.css:236-330`, `:436-480`; `styles/density.css:58-105`, `:150-170`, `:232-256`, `:295-340`; `styles/controls/icon-button.css:20-60`, `:160-175`; `styles/controls/triggers.css:46-58`; `styles/morph.css:160-195`; `src/styles/glass/glass-capsule.css:120-130`. On the main checkout: `v11.2.1`'s `CHANGELOG.md:1-30`, `:90-110`, `:918-928`, `tab-button.css`, `GlassDock.vue:669-694`, `index.ts`, `README.md:44-46`, `:105-109`; `19218a4da` (release/11.2.2's head now) `useDockRun.ts` and `triggers.css:50-68`; commits `a2a4599cd` and `300a377b1`.

**Consumer sites at their newest refs** (git show and git grep, no checkout, no fetch): Home Assistant `apx/ui-r18` `83f592ab2` (pins 11.2.1); atlas `u/o73-int1-atlas` `3b4cf99` (pins 11.2.1); the invitation `refine` `4221ca7` (pins 11.2.1); speedtest `glass-10.1` `4af04ba0` (11.0.1); gregg's working tree (11.1.0); fourier `origin/master` `8fa4188` (11.1.0); keyframes `origin/master` `fae4b7c4` (11.1.0); value.js `origin/master` `b447e4304` (11.1.0); daraksha `origin/master` `2ae018b` (11.0.2).

Each objection was made, then read again against the ruling and its evidence. Seven did not survive and are listed at the end. *Source* quotes code, *Record* quotes a file, *Hypothesis* has no reading behind it and is named so.

---

## Blocking

### C10-1. RU-224 and RU-225 adopt an end rule that the tip's whole-seat window cannot meet, and the odd count doubles the blank plate the owner reported at 21:25

**Ruling.** RU-224 (`RULINGS-10.md:308-317`): "a run that scrolls shows the largest odd number of whole seats that fits … needs no new rule beyond RU-27's window counted odd", witnessed by "no empty plate past the reserve". RU-225 (`:319`): "flush ends, at most the 4 px reserve of plate beside an end seat", over `ends.mjs`' 48 cells from 390 to 2560 px.

**Claim.** RU-27's window, as built on the tip, leaves the leftover room inside the plate by design. The run is capped to a whole number of pitches and centred, and the dock keeps all the room its host gives. So at rest there is up to half a pitch of empty plate beside each end seat, on every pointer, whenever the room is not an exact multiple of the pitch. That is the owner's "it's blank to the left". Counting the window odd raises the leftover to almost two pitches. By the ruling's own figures (a run window of about 175 px at 390, so about 215 at 430), the invitation at 430 shows three 44 px pages in room for four, with about 30 px of empty plate on each side (*estimate*, at a 6 px gap and the 4 px reserve). Either the plate gives the leftover back, so the dock gets narrower than its room, or the gaps stretch, so the pitch changes with the width. Each of these is a new rule that a host reads: Home Assistant places its dock from its own lead and span (`dock_fit.ts`), and the invitation lays out its capsule and song beside the plate. The ruling names neither form. The source seat would build to "no new rule" and fail its own witness. On desktop, RU-225's cells with twelve pages in 640 px would fail on RU-27 alone.

**Evidence.**
- *Source*: `run.css:447-465` at `fd6dc77cc`: "the cap holds n seats, n − 1 gaps and the one reserve … What is left over, under one pitch, is room at the run's two ends inside the plate. A percentage cap is not counted in the run's own preferred size, so the dock still takes all the room its host gives", with `justify-self: center`.
- *Source*: `useDockBody.ts:574-577`: the flag is set on any open horizontal run whose seats do not fit and are all one size. There is no pointer condition, so it applies on desktop too.
- *Record*: INBOUND:627-633, the owner at 21:25 ("blank to the left"), ruled at 23:03: "the run takes no end room".
- *Record*: RU-224's own numbers: "the invitation's run window at about 167 px; RU-139 gives it 8 px more".

**Remedy.** Rule the form before the eleventh pass. Either (a) the plate takes the window's width, so a scrolling run's dock is as wide as its whole seats and its persistent regions, or (b) the window keeps the room and the leftover goes into the gaps. Name the consequence of the chosen form in the Home Assistant and invitation drafts: under (a) the dock is narrower than its room on a phone, and under (b) the seats' spacing changes with the width. Strike "needs no new rule". Add one `ends.mjs` cell at 430 in the invitation's form and one at a desktop width that is not a pitch multiple. A plant: the leftover kept inside the plate, RED.

---

## Major

### C10-2. Four drafts promise the odd whole-seat carousel to sites whose runs RU-27 never flags

**Ruling.** RU-224, and its lines in the fourier (`:605`), keyframes (`:735`), value.js (`:680`) and gregg (`:660`) drafts: "it now shows whole buttons only, an odd number of them, with the current one in the middle".

**Claim.** RU-224 rides RU-27, and RU-27 flags only a run whose direct children are two or more seats of one size. A `DockSeparator` in the run counts as a child of another size. A layer group or a `role="group"` frame counts as one child. None of these four sites' runs qualifies, so none of them gets the carousel the drafts describe. Three of the four have no `aria-current` seat in the run either, so "the current one in the middle" has nothing to centre. The same condition applies to the README recipe (RU-226). The invitation today puts its `DockSeparator` in the run after Home (`SiteDock.vue:427`). Under glass's run, a separator in that place turns the carousel off. The 11.2.2 test page puts it in `#persistent` (`land-1122/tools/page/mounts/w.vue:126-128`).

**Evidence.**
- *Source*: `useDockBody.ts:556-577` (`same`, `n >= 2`, not `plain`, not vertical); `useDockRunMark.ts:57-59` (`isRunSeat` excludes only the mark, so separators count).
- keyframes `ChromeDock.vue:497-645`: Home, `DockSeparator`, a worded scene `DockTrigger` (`dock-label`), `DockSeparator`, the surfaces trigger, `DockSeparator`, the theme toggle.
- fourier `AppDock.vue:616-761`: `DockControl`, the nav `DockTrigger`, `DockSeparator`, `UserSlugBar`, the about trigger, `DarkModeToggle`. Its comment at `:130`: the nav "never claims `aria-current`".
- value.js: the run's one child is the `DockLayerGroup` (USAGE.md:42).
- gregg: the run holds a `role="group"` frame (USAGE.md:260-261, :275). The draft itself calls it "a frame".

**Remedy.** Restrict the four drafts' lines to what holds: a run of seats of one size, with no separator or frame in it. Say what a mixed run does instead, which is the scroll it has today. Or rule a form for mixed runs and give it a cell. RU-226's recipe states that the separator goes in `#persistent`. Home Assistant's and the invitation's lines stand.

### C10-3. RU-201 names no site, and speedtest's size table restates the safe inset, so its icon fills stay hidden behind nine-tenths glyphs while its draft promises a full disc

**Ruling.** RU-201 (`:130-137`): "Inside a dock, an icon seat takes no safe inset … A value, 0 lines". Its Touches are `density.css` and `icon-button.css`. The speedtest draft (`:642-643`) says "Icon buttons show theirs as a full disc around the icon" and "Back, Stop and Retake fill nine tenths of their button".

**Claim.** The inset is read in one place: `glass-capsule.css:127`, `padding: var(--dock-icon-padding, var(--dock-control-safe-inset, 0))`. density.css sets the token inside `@layer components`. speedtest restates it on `.dock-signature .glass-dock` in an unlayered rule, which wins over any value RU-201 writes into density.css. That leaves speedtest with its 64 px seats, a 57.6 px glyph (density.css declares `--dock-icon-glyph` on `.glass-dock`, under speedtest's ancestor value) and a fill clipped to 51.2 px. This is the fault RU-201 cures, on Back, Stop and Retake. Removing one line on speedtest's side cures it. SURFACE.md:194 names speedtest as the one site that sets this token. value.js sets `--dock-icon-padding: 0.5rem 0.75rem` on `ActionBarToggle` (`ActionBarToggle.vue:168`), which also beats the default. That inset is value.js's own choice, but the value.js draft's blanket "full disc" is wrong for that seat.

**Evidence.** speedtest `glass-10.1:src/design/tokens.css:991-996` ("Unlayered, so it outranks the library's `@layer components` base"; `--dock-control-safe-inset: calc(var(--dock-control-size) * 0.1)`) and `SurveyResultDock.vue:244`. Tip `density.css:58`, `:96`, `:162`, `:192-217`; `glass-capsule.css:126-128`. speedtest `Dock.vue:577` declares its glyph on the wrapper, which `.glass-dock`'s own declaration overrides.

**Remedy.** Name speedtest in RU-201, and in its draft: "delete `--dock-control-safe-inset` from `design/tokens.css:996` and `SurveyResultDock.vue:244`, or your icon fills stay behind the icons". Or move RU-201's value into `glass-capsule.css:127`, so that a dock's icon seat reads only `--dock-icon-padding`. That way no site's stale inset survives, and the speedtest draft says its line is dead. Qualify the value.js line for `ActionBarToggle`.

### C10-4. atlas's dial trigger face (T-51, G-D2 and G-F2) is booked to this release and promised to atlas, and RULINGS-10 does not rule it in or out

**Ruling.** None. RU-227 to RU-231 rule the inbound dock items. The "Not in 11.3.0" list (`:492`) and the atlas draft (`:567-591`) do not mention T-51.

**Claim.** The release train books T-51 to 11.3.0 on the dock lane (B19): a resting well on DockTrigger, the value start-aligned with no held width, the trigger's edge in `--glass-accent`, and a press that darkens without the squish. glass told atlas in writing that this is "in the dock redesign minor (11.3.0)". atlas's dials carry an override that waits on it. Part of it is already met on the tip: the trigger's word is at full ink (`triggers.css:56`), where 11.2.2 mixes it down. That retires atlas's colour line, but no draft says so. An accent edge on every trigger may well fall to "NO overuse of shading", but that decision belongs in a ruling, and atlas should hear it.

**Evidence.**
- *Record*: `driver/RELEASE-TRAIN-ATLAS-1204.md:13`, `:46`; `design/atlas-relay-1204/ATLAS-REPLY.md:35-36` ("G-D2's face and G-F2's well, as one dock-trigger design"); `ROOT.md:195`.
- atlas `PlateDial.vue:170-176`: "The choice at full ink, in place of glass's 80 % trigger ink, until glass's select well ships (G-F2, RELAY-GLASS item 6), which deletes this colour and the weight below". atlas sets `--scale-press-dock: 1` on its dials.
- *Source*: tip `triggers.css:54-56` against `19218a4da:triggers.css:60-66`.

**Remedy.** A ruling on T-51, part by part: the well, the start-aligned value, the accent edge and the press. Each part is either in this release with a cell, or put on the "Not in 11.3.0" list with its reason. The atlas draft says what it gets. It also gets one line: "a dock trigger's word is at full ink, so the colour in `PlateDial.vue:172-176` can go".

### C10-5. Home Assistant's "fold on scroll and idle only", the owner's OW-39, is booked to this release and dropped without a word

**Ruling.** None. RU-230 says Home Assistant's capsule adoption "needs nothing more from this pass". The Home Assistant draft (`:613-632`) does not mention the fold.

**Claim.** The owner told the house "the dock should not collapse on click". glass's dock folds on a press outside it, after its idle, and on a focus-out after a press-open, and none of the three can be switched off. So the house keeps one `keepOpen()` for the dock's whole life and folds the dock itself on a scroll down and on idle. INBOUND books "a dock option to fold on scroll and idle only" to 11.3.0, the dock-redesign minor. The totality reader lists it among three asks "booked in INBOUND to a minor with no train row". gregg's O-364 (3) is the same family: `collapse="open"` with a press-open folds on any outside press, so gregg pins its docks that fit (`dockFold.ts`). Under RU-205 a new option may not fit the name budget. Then it goes on the "Not in 11.3.0" list, and the house hears that its hold stays.

**Evidence.**
- *Record*: INBOUND:499; `driver/resume/totality/readers/asks.md:77`; `TOTALITY.md:566`.
- Home Assistant `apx/ui-r18:frontend/src/tiles/dock_fold.ts:1-15` ("the owner's OW-39 … glass-ui 11.1.3's dock folds itself on a press outside it … none of the three has an option of its own … So the house keeps one hold on the dock while it is mounted and folds it itself") and `:258` (`handle?.keepOpen()`). INBOUND O-364 (3).
- RU-1 (RULINGS-2:16): "A press outside is a dismissal whatever is open".

**Remedy.** A ruling: either an option (counted under RU-205), or a sentence in the "Not in 11.3.0" list plus a line in the Home Assistant draft that its hold and `foldRule` stay, and the same line in the gregg draft for its pins.

### C10-6. The gregg draft says gregg keeps its end padding, but RU-139's rule overrides the input gregg sets, so gregg's ends change without a line of gregg's

**Ruling.** The gregg draft (`:663`): "Your `style.css` sets its own end padding, so those docks keep it; dropping the `--dock-padding-inline` lines makes the ends concentric … The 6rem pre-mount seat in `Figure.vue` would want a look then."

**Claim.** gregg sets no `--dock-padding-inline`. It sets the density inputs: block 0.25rem, inline 0.375rem, and inline 0.25rem on a phone. On the tip, `.glass-dock:not(.vertical) { --dock-padding-inline: var(--dock-padding-block) }` (0,2,0) replaces the inline value derived from the input on every horizontal dock. So gregg's ends go from 6 to 4 px by themselves, and the pre-mount seat moves whether or not gregg acts. This is the opposite of what the draft says. glass published that input as the plate-padding knob in its answer to O-368. The knob now acts on vertical docks only, through `--dock-padding-block: var(--dock-padding-inline)`, and on no horizontal dock, and the change is announced nowhere.

**Evidence.** gregg `src/style.css:539-540`, `:1211-1212` (pass 45: "6 px at the sides for 12"). Tip `density.css:80-82`, `:242-251`. INBOUND O-368: "Today: … `--dock-density-comfortable-padding-inline`/`-block` (the plate's padding)". daraksha's `SiteDock.vue:538` sets the same input to the value of its block, so daraksha is unaffected.

**Remedy.** Either keep the input working: the horizontal rule reads `calc(var(--dock-density-comfortable-padding-inline, var(--dock-density-comfortable-padding-block, 0.5rem)) * var(--dock-scale))` in place of the bare `var(--dock-padding-block)`, so a site that sets the inline input keeps it and a block-only site still gets concentric ends. Or rewrite the gregg draft: "your ends follow your 4 px sides, so they go from 6 to 4 px; `Figure.vue`'s 6rem pre-mount seat will want a look; to keep 6 px, set `--dock-padding-inline: 0.375rem`". In either case, RU-139's record says that the inline input no longer acts on a horizontal dock.

### C10-7. atlas's rail rides its own width on `[data-morphing]` and `--dock-expand-t`, and the carrier syncs on every size change, so atlas's adoption build has two writers of the rail's width

**Ruling.** RU-228 (`:330`): "atlas's cross-axis carry (`Dock.css:72-90`) can go once read". The atlas draft (`:578`) says the same as an expected result.

**Claim** (*hypothesis*, with source on both sides). atlas adopts a release with its own CSS in place, and RU-228's cell does not mount atlas's CSS. In every rail morph that CSS writes `inline-size` on the dock root, on `.dock-layer--full` and on `.dock-layers`, a margin on `.dock-controls > *`, and the crest's `inset-inline-start`, each frame from `--dock-expand-t`. The tip still writes `--dock-expand-t` per frame, and ORCH line 7 keeps `data-morphing`. The carrier observes the root, the regions and the seats. It runs `sync("ro")` on every delivery whose border box differs from the box it holds, and a sync mid-travel retargets the carried edges (R-1). Its four edges are carried as deltas from the layout edge, which atlas moves every frame. So each frame of each rail morph would read layout and retarget, and the plate would chase atlas's ride with the spring's lag. RU-222 rules exactly this case for the run's offset ("Two writers of one offset fight"). The rail is on every atlas dashboard, sci-report's included.

**Evidence.** atlas `u/o73-int1-atlas:src/platform/chrome/dock/Dock.css:40-49`, `:72-117`. Tip `useDockBody.ts:3-12` (the model), `:967` (`--dock-expand-t` per frame), `:1196-1201` (`onResize`), `:1229-1234` (the root, regions and seats observed). RU-194: "Through a travel, a resize retargets as now (R-1)".

**Remedy.** Add a cell: atlas's rail with its `Dock.css` ride in place, folded and opened at 1440, both engines. Read the syncs and forced layouts per frame, and the plate's edge against the rail's box. Then either the ride is harmless and the atlas draft says it can go at leisure, or the atlas draft says to delete it, all of `:72-117` and not only the R68-2 lines, in the same change as the bump.

---

## Minor

### C10-8. RU-198 and five drafts present 11.2.1's published tab changes as new in 11.3.0, and the Home Assistant draft is stale at the house's current ref

11.2.1 published "a tab seat's icon stands 4px off its word" (`a2a4599cd`) and "on a touch screen, tab seats … are 44px" (`v11.2.1:CHANGELOG.md:97-104`). RU-221's own table carries both as dock-1112 rows 03 and 06 (`RULINGS-10.md:282`). Yet RU-198 says "A worded tab with a glyph grows 4 px; each site's message says so". The atlas (`:582`), Home Assistant (`:620`), gregg (`:661`), keyframes (`:732`) and gaggle (`:747`) drafts say "now … 4 px wider", and four of them say tabs "grow to … 44 on touch". atlas, Home Assistant and the invitation pin 11.2.1, so for them nothing about the gap changes. The trigger's 4 px is 10.1.5's. Home Assistant's draft also has these faults:
- its first bullet (`:619`) cures a chevron that the house has removed (`apx/ui-r18:frontend/src/tiles/dock_parts.ts:7-9`: "No seat is a menu and none carries a chevron (R14-D1)");
- `:623` calls the Reduce Motion clock one of "11.2.2's fixes". 11.2.2 found nothing in glass there and told the house what to read (`land-1122/LANDING.md:241-270`).

*Remedy*: RU-198 records that the tab's gap is 11.2.1's, carried. Each draft says "since 11.2.1" or drops the line for a site already on 11.2.1. Rewrite Home Assistant's first and shadow-root bullets.

### C10-9. The daraksha and value.js drafts read daraksha against caps the owner raised

The drafts say 125 KB for each route, 126 for the reader and 480 KB in total (`:702`, `:682`). O-445 (2026-11-29, the owner: "Raise the caps.") set 130 KB for the Scripture route and 490 KB in total, with the other routes still at 125. RU-204 and the "Required before the tag" line read daraksha "against its caps". *Remedy*: use O-445's caps in both drafts and in the tag line.

### C10-10. RU-199 touches the atlas draft, and the atlas draft has no line for it

RU-199 (`:118-122`): "*Touches.* the atlas and keyframes drafts (one line each)". The keyframes draft has the line (`:731`). The atlas draft (`:567-591`) has none, although atlas's rail opens on hover and focus with its own keyboard-against-pointer tracking (USAGE.md:203-205). *Remedy*: add the line to the atlas draft, or strike atlas from RU-199's Touches with the reading that atlas's rail is driven by its own `expand()`.

### C10-11. RU-207 changes a composable that every SegmentedTabs and Tabs uses, and its witness drops 11.2.0's published placement

RU-207 moves `useSelectionIndicator`'s read to observer entry sizes or to its own rest, and reads only cost (G-11, w-flow at 4x). 11.2.0 published "The tab indicator measures layout pixels, so it lands on its first placement without a glide, under a scaled parent too" (`v11.2.1:CHANGELOG.md:923-926`, in 11.2.0's section; O-388 (c), atlas's `ec0898700`). Entry sizes carry no offset. *Remedy*: add 11.2.0's placement cell (first placement, a scaled parent, no glide) to RU-207's witness, with a plant.

### C10-12. The capsule that RU-223 carries is the fission seat daraksha waits for, and the daraksha draft still sends it to 12.0.0

The daraksha draft (`:693`) says: "The seat that splits off with the goo comes in 12.0.0, so please keep daraksha's own seat, the neck and `follow()`. `--dock-expand-t`, `--dock-expanded-px` and `--dock-collapsed-px` stay through 11.3.0". 11.2.1 published `#capsule`, and RU-223 carries it: a seat that parts from the trailing end on open, with a neck in its law. That is O-430 item 12 without the goo. daraksha builds its fission by hand (USAGE.md:158-160) and re-centres the pair, 59 px per open. RU-35 keeps two outputs only for that fission (`--dock-expanded-px` and `--dock-collapsed-px`). The one difference is that a capsule hides while the dock is folded, and daraksha's theme dock shows at rest. *Remedy*: the daraksha draft names `#capsule` as the form available now, with that difference, and keeps the goo for 12.0.0. If daraksha moves, RU-35's two outputs can go in 12.0.0 with no reader.

### C10-13. DOCKET-Q-10 is routed to this ruling round and is not recorded, and the gregg draft misses the summary overrides the tip retires

The placement routes "D2 rules Q-10 (the collapsed summary's square) … the tenth pass's rulings-10 rule it" (`driver/resume/totality/placement/PLACEMENT.md:419`; `RELEASE-TRAIN-PLACEMENT.md:57`: "Q-10 … is ruled in rulings-10"). The tip has answered it in source: the folded face is `inline-size: max-content` with the layer height as its floor (`morph.css:162-185`). gregg carries `.dock--folds.dock--folds .dock-layer--summary { aspect-ratio: auto; inline-size: auto }` ("Delete once glass gives the summary a text posture", `src/style.css:1097-1108`). *Remedy*: a line closing DOCKET-Q-10 on the tip's form, and a line in the gregg draft that `:1103-1108` can go.

### C10-14. The fourier draft gives the stage dock two glyph sizes

`:608` says that in the stage dock "an unsized icon fills nine tenths of its button". `:602` moves StageDock to the controls preset, whose glyph is half its seat (RU-100, `density.css:301-302`; IDIOM-TOPBAR rule 4: "normal glyph size (not the main dock's 2x)"). *Remedy*: "half its button once StageDock is the controls preset; nine tenths while it is a `GlassDock`".

---

## Dropped on the second judgment

- **RU-194 leaves a scrolled run off its rest after a rotation, bringing back 21:25's blank.** A resize at rest still reaches the fit through the observer when a box changes (`useDockBody.ts:1196-1201`). With no end room, the browser clamps the offset to the new range, so no blank arises from the rule. Centring after a rotation is cosmetic and RU-224's strips can show it.
- **RU-205's removal of `controlCount` breaks a site.** No tag exports `ControlsDock`, and none exposes `controlCount` (`v11.2.1:GlassDock.vue:669-679`; v11.2.1's `index.ts`).
- **RU-227's stadium changes atlas's dials.** atlas's dial is a `Select` with a `DockTrigger` (`PlateDial.vue:95-120`), already a stadium, and atlas has no SegmentedTabs in a dock.
- **RU-213 turns atlas's dial bar into a rounded rectangle.** The dial's name sits inline beside its trigger (`.plate-dial-field`, `inline-flex`, `align-items: center`, `PlateDial.vue:151-157`), so the bar is one line and rests as a capsule.
- **RU-201's full-seat fill puts daraksha's 1.5 px selected ring under the run's cross-axis clip.** The port reserves the ring's room on its cross axis, with padding that a negative margin gives back (`run.css:277` and the declarations after it, "THE CROSS AXIS RESERVES THE FOCUS RING").
- **RU-222's one writer fights the invitation's own reel.** `run="plain"` clips without scrolling (`v11.2.1:README.md:105-109`), and the invitation's reel is a scroller of its own inside the run (`SiteDock.vue:430`).
- **RU-231's 17 deletions in a minor.** The deleted exports (DockBackgroundToggle, `useDockSearch`, `useDockCtaReceive`, the context provider and key, the types) are used by no site (SURFACE.md:38-67), and the exposed members are unchanged (tip `GlassDock.vue:617-628` against `v11.2.1:669-679`).

## Additions checked for a retired workaround

| ruling | site workaround it retires | named? |
|---|---|---|
| RU-201 (icon fills on the whole seat) | daraksha's O-374 row 6 ("room for the hover fill at a high glyph share"); speedtest's restated inset | no; speedtest's line is in fact needed (C10-3) |
| RU-210 (the mark's width glides) | gregg's `dockIndicator.ts` (already retired on 11.1.0, O-383) | n/a |
| RU-213 (the line sentence) | speedtest's strip read square | yes |
| RU-223 (the capsule on the carrier) | the invitation's CAPSULE-RADIUS; daraksha's hand-built fission and `follow()` | the first; not the second (C10-12) |
| RU-224 (the phone carousel) | the invitation's reel (`run="plain"`, `centre()`, `draw()`) | yes, in its draft |
| RU-226 (the many-pages recipe) | the invitation's and Home Assistant's form | yes |
| RU-228 (a leaving pane holds) | atlas's `Dock.css` cross-axis carry | yes, but not the adoption state (C10-7) |
| tip: a trigger's word at full ink (RU-44) | atlas's `PlateDial.vue:170-176` | no (C10-4) |
| tip: the folded face sized to its words | gregg's `style.css:1103-1108` | no (C10-13) |
