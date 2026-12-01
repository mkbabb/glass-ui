## Second challenge, round 8 (2026-11-29 and 2026-12-01)

Built by a workflow seat (claude-opus-5-5) against the round-7 critic (`critique.md`, "Second challenge, round 7": F1 and F2, which block; minors 1 to 6) and the orchestrator's ruling on item 6, as round 7 quotes it. The seat started on 29 November at 22:08 and stopped at the owner's pause at 22:40. Its partial files went into the pause's checkpoint commits (7522f955f and 3f7b2f25b, read in `git log`). It resumed on 1 December at 11:16, read those files, kept what held and finished from them. What rounds 1 to 7 built and read still holds except where this section says otherwise; each earlier passage it changes carries a pointer here.

The patch changes in two files, for the critic's minors 2 and 3: the scroll cascade's column stagger and two comments. F1 and F2 are note text. `cure-11.1.2.patch` is now `tools/round8/cure-r8.patch` byte for byte (sha256 `89d20ea8…`, 73 files; round 7's was `ed2e5cf3…`), and `cure-release-11.1.2.patch` is `tools/round8/cure-release-r8.patch` (`b4e78f6f…`; round 7's was `e1d25aca…`). Against round 7's, each adds and removes the same lines, all in `styles/scroll-choreography.css` and `styles/tokens/scroll-tokens.css`.

**Trees.** Plain directories under `trees/`, git held to each by `GIT_CEILING_DIRECTORIES`, `node_modules` a symlink to the main checkout (`tools/round8/trees.sh`):

- `r8-base`: `git archive v11.1.1 -- . ':(exclude)docs'`.
- `r8-cure`: a copy of it with round 7's patch (`git apply --check` clean, then `patch -p1 -E --verbose` with no fuzz and no offset, `readings/r8-cure-apply-r7.log`), with the two files then edited. `tools/round8/cut.sh` cut the patch from a bare index of its own (`trees/r8-index.git`) and re-applied it to a fresh copy of `r8-base`, `r8-cure-v`: `git apply --check` clean, no fuzz and no offset (`readings/r8-cure-v-apply.log`), and the copy equals `r8-cure`.
- `r8-rel`: `git archive` of release/11.1.2's head, read only, its log read first. `r8-relc`: `r8-rel` with round 7's release variant and the same two edits; the variant cut the same way, its copy `r8-relc-v` equal to it.
- `r8-ship`: `r8-rel` with phone-scroll's `cure.patch` (`6bc97806…`) and then this round's variant, each checked with `git apply --check` and applied with offsets only (`readings/r8-ship-ps.log`, `r8-ship-cure.log`).
- `r8-base`, `r8-cure` and `r8-ship` built with `tools/root/slim/build.sh` (`readings/build.txt`).

**The release head.** `git -C ~/Programming/.glass-release-1112 log` read 697e7b750 (29 November, 20:59, the specular landing) as its head on 29 November at 22:08 and again on 1 December at 11:16. Nothing has landed on it since round 7.

**Consumers**, each read with `git show` and `git grep` at its `origin/master`, and each ref checked against `git ls-remote` on 1 December at 11:17:

| site | ref | since the round-7 critic |
| --- | --- | --- |
| fourier-analysis | 8fa4188 | unchanged |
| value.js | b447e4304 | unchanged |
| keyframes.js | 67654b86 | unchanged |
| daraksha | b32d598 | unchanged |
| gaggle-site | 648b2b05 | unchanged |
| atlas's live line (`.u-build/lv-atlas`, `u/lv-atlas`, no remote) | 13f7c6e | moved from 0adfdff by a fast-forward on 30 November at 08:18 (its reflog), 53 commits (*atlas's live line moved*, below) |
| Home Assistant (`hassos/master`) | 55eeb0351 | moved from 57467e924. `git ls-remote hassos` cannot resolve `homeassistant.local` today, so the ref is the remote-tracking branch, which each push from this machine updates (its reflog: "update by push"). Nothing under `frontend/` changed between the two (*Home Assistant's master moved*, below). |

### F1. daraksha's page clock

The sentence "None of your lines plays a spring easing over another length" is gone from daraksha's note, and ROOT's and STUDY's matching claims are struck (pointers above and in STUDY). daraksha's `src/styles.css:50-52` sets `--page-clock: 382ms`, `--page-exit-clock` at 0.6 of it, and `--page-ease: var(--route-world-spring)`, which is glass's `--spring-world` (`styles/tokens/motion-registers.css:105` on both trees). Every line on `--page-ease` plays the world spring over a length of daraksha's own, never the world spring's clock (0.57 s on v11.1.1, 0.72 s at 11.1.2), so at 11.1.2 each runs 1.26 times as fast. The note now names the twelve lines the critic lists, each read at b32d598 with its length:

- `src/App.vue:68-69`, the arriving page's fade and slide (382 ms, after 229 ms), and `:78-79`, the leaving page's (229 ms);
- `src/App.vue:99`, the dock's own view-transition group (382 ms), whose comment (`:94-96`) holds each step "near a tenth";
- `src/styles.css:236` and `:240`, the crossing's `dk-page-out` (229 ms) and `dk-page-in` (382 ms, after 229 ms);
- `src/pages/ScripturePage.vue:1692` and `:1729`, and `src/scripture/PhraseTray.vue:272` (382 ms);
- `src/scripture/reader.css:526`, the folio number's and the surah name's fade (191 ms);
- in script: `src/shell/lateral.ts:29`, a view's arrival (382 ms); `src/scripture/turn.ts:191`, the words' waves through `--turn-ease` (`reader.css:552`), whose lengths are the exit clock times 0.786 and half the page clock, 180 and 191 ms (`turn.ts:53`, `:192-193`, `:208`, `:262`); and `src/pages/PortraitsPage.vue:188`, the portraits' glide (382 and 229 ms).

Engine-free, from each tree's tokens (the round-7 critic's `tools/critique8/fit_daraksha.py` on `r8-base` and `r8-cure`, `tools/round8/readings/fit-daraksha.md`, which reproduces byte for byte on 1 December):

| length | v11.1.1: in 16.7 ms; 0.9 at | 11.1.2 as it stands: in 16.7 ms; 0.9 at; gap | own clock, 0.72 s: gap | `--ease-out` at the length: gap (mean) |
| --- | --- | --- | --- | --- |
| 382 ms | 0.12; 200 ms | 0.15; 158 ms; 0.126 | 0.214 | 0.135 (0.020) |
| 229 ms | 0.20; 120 ms | 0.25; 95 ms; 0.126 | 0.462 | 0.135 (0.012) |
| 191 ms | 0.24; 100 ms | 0.29; 79 ms; 0.126 | 0.538 | 0.135 (0.010) |
| 180 ms | 0.25; 94 ms | 0.31; 75 ms; 0.126 | 0.562 | 0.135 (0.009) |

The note gives these figures, says none reaches 0.4 within 16.7 ms, and gives the two cures with their costs: the world spring's own clock nearly doubles each length and is the farthest of the three from today; `--ease-out` at the line's own length keeps its timing within 0.135 (0.01 to 0.02 on average). As the lines stand they are 0.126 off, about as close as that bezier, so the note leaves them to daraksha. It names the dock group's "near a tenth", which becomes 0.15 at the page clock, and daraksha's own bezier for the turn where `linear()` is not parsed (`reader.css:547`), 0.246 off. The first cut of this text (29 November) said the own clock "plays it as it plays today"; it does not, since today's lines run the spring 1.49 to 3.17 times its own speed, and the text now says only what the own clock costs (`tools/round8/notes2.py`).

The same note takes the critic's minor 5: `src/styles/phi.css:31` sets `--route-route-clock: 382ms`, which on v11.1.1 is the route cut's fade; at 11.1.2 the cut reads `--route-route-fade-clock` (`styles/view-transition.css:98` on this patch), so the setting reaches nothing. daraksha crosses with `lateral` (`src/shell/pageTransition.ts:83`), which has no root fade, so nothing it shows changes, and the note says the line can go. `src/shell/Gloss.vue:185-186` sets the reveal register to `--ease-out` over 220 ms of its own and needs nothing.

The round-7 site table gains daraksha's row:

| site | line | plays | factor | own clock: gap | bezier: gap | the note asks |
| --- | --- | --- | --- | --- | --- | --- |
| daraksha | the twelve lines above | world over 382, 229, 191 and 180 ms | 1.26 | 0.214 to 0.562 | `--ease-out` 0.135 | daraksha's call; as they stand they are 0.126 off |

### F2. keyframes' scene swap on the dock clock

keyframes sets its scene swap's pair to glass's lateral route row inside `:root:active-view-transition-type(kf-page)` (`demo/app/App.vue:537-538`): `--vt-duration: var(--route-lateral-clock)`, which is `--spring-dock-duration` (0.21 s on v11.1.1, 0.43 s at 11.1.2), and `--vt-ease: var(--route-lateral-spring)`. Ten lines put a bezier, a linear trade or a delay on that clock, so they double. Each read at 67654b86:

| line | what | v11.1.1 | 11.1.2 |
| --- | --- | --- | --- |
| `demo/styles/dock-swap.css:96`; `:102-103` | a seat with no partner leaves over 0.4 of the clock; one arrives after 0.4, over 0.6 | 84 ms; 126 ms after 84 | 172 ms; 258 ms after 172 |
| `:108`; `:112` | a traded seat's old face leaves over 0.4 on `--ease-out`; its new face arrives over 0.75 after 0.25 | 84 ms; 158 ms after 53 | 172 ms; 323 ms after 108 |
| `:135`, `:140`, `:245`, `:252` | a fold's trade, linear over the clock (`@keyframes` at `:143-165`): the old image out from 25 % to 65 %, the live dock in from 30 % to 70 % | out 53 to 137 ms, in 63 to 147 ms | out 108 to 280 ms, in 129 to 301 ms |
| `demo/styles/page-swap.css:65`; `:69` | the page parts leave over 0.45 on `--ease-out`; they arrive over 0.7 after 0.3 | 95 ms; 147 ms after 63 | 194 ms; 301 ms after 129 |

The glides on the same pair (`dock-swap.css:204`, `:226`, `:239`, `:246`, `:253`; the page parts' group, `page-swap.css:60-61`; the die, `demo/scenes/cube/CubeTarget.css:62`) are the dock spring on its own clock: half the glide at 76 ms and 0.9 at 158 to 159 ms on both trees (`readings/curves-dock.md`, `fold-trade.md`). The fold's trade against the glide, engine-free (`tools/round8/fold_trade.py`, `readings/fold-trade.md`; the old image's and the live dock's opacity where the glide stands at half, 0.9 and 0.98 of its travel):

| case | glide at half | at 0.9 | at 0.98 | the trade ends |
| --- | --- | --- | --- | --- |
| v11.1.1 | 76 ms: 0.39, 0.41 | 158 ms: 0, 1 | 207 ms: 0, 1 | 147 ms |
| 11.1.2 as keyframes stands | 76 ms: 1, 0 | 158 ms: 0.36, 0.45 | 214 ms: 0.09, 0.84 | 301 ms |
| 11.1.2, the trade on a clock of 0.21 s | 76 ms: 0.39, 0.41 | 158 ms: 0, 1 | 214 ms: 0, 1 | 147 ms |

At 11.1.2 as keyframes stands, the open dock's words still show at 0.09 when the capsule is all but a circle, the frame the comment at `dock-swap.css:127-132` was written against. keyframes' note now names the ten lines with both lengths, says the glides need nothing, gives the trade as above, and asks for a clock of keyframes' own beside the pair, `--kf-swap-clock: calc(0.21s * var(--motion-tempo))` at `App.vue:537`, read on these ten lines in place of `--vt-duration`, with `--vt-duration` kept for the glides. It is the cure glass took on its own route grammar in round 3: the cut's and the world's fades on `--route-route-fade-clock` and `--route-world-fade-clock`, the lateral card's handover on `--route-inhale-clock`. STUDY's keyframes entry names the lines. `scripts/observe/demo/last-ten.mjs:195` reads `--route-lateral-clock` only to report it beside a capture, and needs nothing.

### The sweep through aliases

Both blocks came from one gap: round 7's `sites.py` read glass's curves by their own names, and its clocks not at all. `tools/round8/sweep.py <glass-tree> <repo> [<ref>]` reads every line that reads a glass spring curve or a glass spring clock, by its own name or through any alias of it, glass's or the site's, at any depth. Glass's aliases are read from the glass tree's own declarations and the site's from its own (by `git grep` at the ref; no working tree is read), each followed to a fixpoint. A curve's line is marked `own` where its segment names its own row's clock. With `r8-cure` as the glass tree (`readings/sweep-*.txt`):

- **glass's aliases.** Curves: `--dock-motion-resize`, `--dock-press-spring`, `--dock-resize-spring`, `--ease-scroll-spring`, `--enter-menu-spring`, `--enter-overlay-spring`, `--field-control-ease`, `--reveal-spring`, the four `--route-<class>-spring` and `--transition-liquid-spatial`. Clocks: `--enter-menu-clock`, `--enter-overlay-clock`, `--field-control-duration`, `--reveal-clock`, the four `--route-<class>-clock`, `--tab-indicator-duration`, `--transition-liquid-spatial-duration` and the deck's `--turn-dur`; and derived ones that pair a spring with its own clock (`--animate-*`, `--dock-motion-resize`, `--dock-press-spring`).
- **The sites' own.** daraksha's `--page-ease` and `--turn-ease` (world); keyframes' `--vt-ease` (dock), `--vt-duration` (the dock clock) and `--drill-clock` (the present clock); value.js's `--overture-plate-land` (the panel clock); atlas's `--transition-control` (the press clock with `--ease-standard`). fourier, gaggle and Home Assistant have none.
- **The lines.** Every line it finds at a site that plays a spring curve over a length not its own, or puts a fade, a delay or a bezier on a spring's clock, is named in that site's note: daraksha's twelve and keyframes' ten now among them, and atlas's two new ones (below). It also finds test files, specs, comments, Home Assistant's theme plumbing (`frontend/src/styles/motion/tokens.css`) and value.js's `--dock-press-spring` readers, which pair the press spring with its own clock.
- **glass's own lines.** Its run over glass's `src/` and `demo/` on both trees (`readings/sweep-glass-base.txt`, `-cure.txt`) adds none to round 7's four. The round-7 critic's `tools/critique8/aliases.py`, run on `r8-base` and `r8-cure` on 1 December, reads as on its own trees, apart from one line number in `scroll-tokens.css` (the reflowed comment) and `--reveal-spring`'s row, which the tool takes from a set and so names `present` or `panel` from run to run (both are declared).

Every note's 11-28 spring bullet now names glass's other names for a spring and its clock, says a property of the site's own set to one of them carries the same change, and says a fade, a delay or a bezier on one of those clocks runs as much longer as the clock (`tools/round8/notes.py`, with the list completed by `notes2.py`: `--dock-motion-resize`, `--dock-press-spring`, `--ease-scroll-spring`, `--field-control-duration` and the liquid press's `-duration`). STUDY's item 4 says the same.

### atlas's live line moved

`.u-build/lv-atlas` fast-forwarded from 0adfdff to 13f7c6e on 30 November at 08:18. 125 files changed, nine of them files atlas's note cites. Every line the note cites is read again at 13f7c6e, the sweep runs at both refs (`tools/round8/readings/sweep-atlas-13f7c6e.txt`; the 0adfdff run equals `sweep-atlas.txt`), and the script readers of glass's clocks (`springClock`, `motionClock`, `surfaceClock`, `springProgress`, `springSettleMs`, `opacityInMs`, `opacityOutMs`; `readings/atlas-readers-*.txt`) are listed at both. The note now gives:

- line moves: `charts/frame/ChartFrame.css:438-476` → `:440-478`; `charts/frame/VizPlate.css:130` and `:136` → `:88` and `:94`; `charts/geo/GeoChoropleth.css:18-19` → `:22-23`; `motion/rule.ts:105-128` → `:107-130`; `platform/chrome/dock/Dock.vue:361`, `:375`, `:384` → `:366`, `:380`, `:389`; `editorial/DashboardHero.vue:228-230` → `:247-249`; `editorial/CrownFigure.vue:118-121` → `:114-117`. STUDY's atlas entry takes the first.
- two new lines on the bloom clock with `--ease-standard`, which reached the live line on 30 November: the fade and `visibility` of a figure's annotations (`charts/legend/VizTextOverlay.vue:248-249`) and of a scene's captions (`charts/scene/ChapterStage.vue:347-348`). Like `GeoChoropleth.css:22-23` they want 0.37 s times the tempo, where they would take 0.58 s.
- the phone bar: its slide now rides the panel spring on its own clock (`Dock.css:360`, needs nothing), and its return window (`Dock.vue:518`) reads the panel row's clock (`surfaceClock("phoneBar")`, `motion/rule.ts:63-64`) where it read the dock row's. The window is the slide as it is seen: 0.45 s, where it would stay open 0.67 s. The intro's list of 11.1.1 lengths gains panel 0.45 s (`--duration-slow`).
- the read's date, 1 December. Every other cited line reads as the note gives it, the focus rim (`VizPlate.css:65-66`) and the settle span (`useEChart.ts:299-303`) among them.

### Home Assistant's master moved

`hassos/master` is 55eeb0351, pushed on 29 November at 22:16 (its reflog), after the round-7 critic's 22:03 read, and nine commits past 57467e924. `git diff 57467e924 55eeb0351 -- frontend` is empty, and the sweep at 55eeb0351 equals the one at 57467e924 byte for byte (`readings/sweep-ha.txt`), so the note holds; its read's date is now 1 December.

### The critic's minors

| item | this round |
| --- | --- |
| 1, keyframes' pills | The note names all seven `gl-list-item` lines: `demo/app/dock/ChromeDock.vue:729`, `:733` and `:741`, `demo/components/instrument/transport/TransportDock.vue:443`, `:448` and `:454`, and the die, `demo/scenes/cube/CubeTarget.css:62`. Each selector at 67654b86 starts `:root:active-view-transition-type(kf-page)`, so each is named only while a scene swap runs and rides keyframes' own pair. Round 7's note said the five pills took glass's default in any other view transition; no other view transition names them, and the note now says glass's default never reaches them. |
| 2, the cascade's columns | `--scroll-cascade-column-stagger` grows by the world row's factor, 6 % to 7.6 % (`scroll-tokens.css:53`, and the fallback at `scroll-choreography.css:156`), and the comment's stale `calc(45% + 60ms * 0)` now reads 57 % (`:143`). Engine-free (`tools/round8/fit.py`, `readings/fit-columns.md`): with the stagger kept at 6 %, column c played the world spring 1.00 to 1.10 times its v11.1.1 speed (the critic's 1.263 × (45 + 6c) / (57 + 6c)) and stood up to 0.052 off its path (the sixth column); at 7.6 % every column plays it at 0.997 of that speed and within 0.005 of its path, as the first does. In the browser (`tools/round8/probe.mjs`, `readings/probe-chromium.json`, `probe-webkit.json`, `tables.md`): each column 0 to 6, its opacity read at every 1 % of its entry, three runs a tree, on `r8-base`, `r8-cure` and `r8-ship`. In both engines the page reads the stagger 7.6 % and the range 57 % on the cure and the stack; each column reaches half and 0.9 within one 1 % step of v11.1.1's; the largest change between two 1 % steps is 0.034 to 0.051, column for column as on v11.1.1; and the largest gap from v11.1.1's opacity at the same scroll is 0.005 on every column. A scroll-driven build has no frame step; its largest change in a frame is what the reader scrolls. No glass page and no site takes the variant (only `demo/capture/capture.css:58` names it). |
| 3, a short line | The comment at `scroll-tokens.css:38-50` is reflowed with no short line; the id it carried (`D14 —`) went with the reflow. |
| 4, the landing order | Built, and it cannot be built yet (*The stack*). The critic's count of shared files needs one correction: this patch shares `popover/PopoverContent.vue` and `styles/glass/reveal.css` with repin-leave's patches, and `popover/PopoverContent.vue` and `composables/motion/spring/exitClock.ts` with phone-scroll's (the critic: none). Both orders with phone-scroll's apply with offsets only. |
| 5, daraksha's route cut | In daraksha's note (F1, above). |
| 6, untracked | The pause's checkpoint commits took `tools/round7/`, `tools/critique8/`, this round's `tools/round8/` as it stood, and the slim page's three lines (7522f955f, 3f7b2f25b); `git status` was clean when the seat resumed. This round's later files (`tools/round8/suite.sh`, `notes2.py`, `root.py`, this section's source `root-section.md`, and the readings of 1 December) are untracked until the next checkpoint. |

### The stack

`CUREREL=tools/round8/cure-release-r8.patch bash tools/round8/stack.sh tools/round8/cure-r8.patch` on 1 December (`readings/stack.txt`; the 29 November run is `stack-1129.txt`, the same results). It is round 7's check on this round's trees: each chain on a scratch copy of a base tree with git held to it, `git apply --check`, then `patch -p1 --verbose`, whose whole output is counted for fuzz, failures, and hunks reversed or ignored as already applied. The lanes' patches were hashed before and after (`readings/lane-hashes.txt`), the same both times and the same as round 7's last check: repin-leave's `481f0d74…` and `2da5a406…`, phone-scroll's `6bc97806…`, overflow's `32e67d9e…` and colour-mix's `bbcb2460…`.

- On v11.1.1: the patch applies alone, before and after each of colour-mix's, phone-scroll's, overflow's and repin-leave's `cure.patch`, after colour-mix, phone-scroll and overflow together, and after colour-mix, overflow and repin-leave together. Every `git apply --check` of it is clean, and `patch` reports offsets only: 0 fuzz, 0 failures, 0 hunks reversed or ignored.
- Over release/11.1.2's head (697e7b750), the release variant: alone, before and after phone-scroll's `cure.patch`, and before and after repin-leave's release variant, the same way.
- **The landing order** (phone-scroll, repin-leave, then this; the critic's minor 4). On v11.1.1 and over the head alike, repin-leave's patch stops after phone-scroll's: its release variant fails six hunks in four files, `dialog/DialogContent.vue` (1 of 3), `popover/Popover.vue` (1 of 2), `popover/PopoverContent.vue` (2 of 3) and `sheet/SheetContent.vue` (2 of 7). Round 7 and its critic named only the first, since the check's summary showed a step's first eight notes; the counts are over the whole output. With those six hunks set aside (`patch -f`, its whole output in `readings/stack-force-repin-leave-rel.log`), this patch's variant applies on the result with offsets only, no fuzz. The order the brief names waits on repin-leave's patch cut over phone-scroll's; since that cut changes `PopoverContent.vue`, which this patch also changes, the check runs again on it.
- The other failures are the lanes' own, with or without this patch: repin-leave's `cure.patch` over the head (`sheet/SheetContent.vue`) and after phone-scroll's.
- The negative control (one `run.css` context line changed) fails `git apply --check` and applies with fuzz 1, so the check reads what it applies.

### Checks

- **The whole unit suite** (`tools/round8/suite.sh`, one guarded run a tree, happy-dom, `--maxWorkers=2`; `readings/suite-r8-*.txt`). `r8-base`: 13 files fail, 265 pass, 4 skipped; 42 tests fail, 2433 pass. `r8-cure`: 13 fail, 267 pass, 4 skipped; 42 fail, 2451 pass. `r8-ship`: 13 fail, 273 pass, 4 skipped; 42 fail, 2511 pass. The 13 files and the 42 failing tests are the same on all three trees: each reads `docs/`, the repository's git index, or a built `dist/` (the `fourier-math` self-import among them), none of which an archive has. The patch adds no failure, and its files pass.
- Unit files and the typecheck on `r8-cure` and `r8-ship` (29 November, `tools/round8/units.sh`, `readings/units-cure.txt`, `units-ship.txt`), the files round 7 named: all pass but the three that read `docs/` on every tree; `vue-tsc --noEmit -p tsconfig.src.json` exits 0 on both.
- The engine-free fits reproduce byte for byte from the trees on 1 December: `fit-daraksha.md`, `fit-columns.md` and `fold-trade.md`.
- The slim page builds on `r8-base`, `r8-cure` and `r8-ship` (`readings/build.txt`).
- The register lint (`driver/register-lint.pattern`) over this section, `SITES.md`, `STUDY.md`, `tools/round8/` and the patch's added lines: no hits. The patch's added comments carry no ids, and the notes no internal ids.

### Not run

- **Real Safari, headed browsers, and a device at 30 Hz or in Low Power Mode.** Not allowed here.
- **The consumers' own pages.** daraksha's and keyframes' lines were read from source and fitted engine-free from each tree's tokens, as the critic fitted them.
- **The dock's, the exits' and the ghost's cells.** This round changes none of that code; the round-7 critic read them on round 7's patch, which differs from this one only in the cascade's two files.
- **The landing order with all three lanes,** until repin-leave cuts its patch over phone-scroll's.

### For the orchestrator

- The release train's lines stand as round 7 gives them (*Second challenge, round 7*, *The release train*), with this round's hashes: `cure-11.1.2.patch` `89d20ea8…` against v11.1.1 and `cure-release-11.1.2.patch` `b4e78f6f…` over 697e7b750.
- Records that name round 7's hash: `design/m1-ports/LANDING.md` (dock-frames `ed2e5cf3`, and its over-cuts `M-9.over-dock-frames.patch` and `M-10.over-dock-frames.patch`) and atlas-minor's stand-in (`exitClock.ts` and `useSpringMount.ts`, equal to `ed2e5cf3`'s). This round changes only `scroll-choreography.css` and `scroll-tokens.css`, which none of those touches, so their checks against `ed2e5cf3` hold for `89d20ea8`.
- The landing order waits on repin-leave's patch over phone-scroll's (*The stack*).
