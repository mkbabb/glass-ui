# The dock's dwell fold: root (BUILD round 6)

Seat: claude-opus-5-5, BUILD round 6 of the dwell-fold row, for 11.2.0 final, 2026-12-06 from 01:40 by this Mac's clock. Base: release/11.2.0 at `24cb192d1`, tagged `v11.2.0-rc.5`, which carries rc.5's ten rows, its version and CHANGELOG entry (`f13257fad`) and its ratchet rebind (`LANDING.md`, "The base"). Every branch was read only. The patch and these records are the only files written outside the round's own trees, tools and readings. The orchestrator ruled a narrow final round (01:40): the critic's read cure for B9, then N15 to N17, on the base re-cut at `24cb192d1`. Every cure of rounds 1 to 5 is kept, and `critique.md` holds the critics' five rounds.

## Round 6: the critic's items, and how each is met

**B9. A hint that a returned focus opened held the dock open for as long as that focus stayed.**
- **Cause.** Round 4's `portalOpen()` read every element stamped with the dock's id, and a glass hint carries that stamp. A glass hint opens on any focus its trigger takes that a press on that same trigger did not cause: reka's `TooltipTrigger` checks only its own press, and glass leaves `ignoreNonKeyboardFocus` off. So the focus a menu, select or popover hands back after a mouse pick or close opens the trigger's hint, and nothing closes it while the reader's pointer is elsewhere. At each lapse `portalOpen()` found the hint and started the wait again, and round 5's leave onto a portal leaned on the same read. The critic's second path, named by reading and run this round (`persface`): a dock whose folded face is its persistent seat hands focus to that seat on a fold from inside; the seat's hint opens on that focus, and the fold does not close a persistent seat's overlay. So the next time a hover opened that dock, it never folded.
- **Cure**, the critic's read cure (`tools/critic-r5/probe-k5h.diff`), in `useDockState.ts`: `portalOpen()` reads `[data-glass-dock-owner="${dockId}"]:not([data-reveal=tooltip])`. Glass's `TooltipContent` writes `data-reveal="tooltip"` for the hint role through `overlayContentAttrs`, and no other overlay content writes it: a menu and a select write `menu`, and a popover `overlay`. The comment says an open menu, select or popover starts the wait again, a hint holds nothing, and why; the leave's comment says the same. The hint keeps its stamp, so pointer-out and click-away still read it as the dock's own.
  - The `TooltipContent.vue` hunk is dropped. Its base comment ("a hint is not a hand and must not pin the dock open") is right again, and the patch is 8 files.
  - "Hint" is out of the overlays that keep the dock open in the README, the CHANGELOG line, the table under "The cure" and SITES' general bullets. The README, the CHANGELOG line and SITES say a hint holds nothing. In SITES the hint-exit sentences (atlas, value.js, keyframes, fourier) now say a leave across a hint starts the wait like any other leave. The atlas, fourier and keyframes notes say the hint that opens on the returned focus does not hold the dock.
- **Units.** The rule file's menu helper stamps `data-reveal="menu"`, as glass writes it, so the case "a pointer that leaves onto a menu of its own" is a menu's. Three hint cases are added. Two are the critic's (`tools/critic-r5/k5-hint.test.ts`): a hint stamped with the dock's id and `data-reveal="tooltip"`, open at the leave, does not keep the dock open past 6,050 ms, and the dock folds by the dwell (500 ms after a 1 s dwell). The third is the change the critic named by reading: "a pointer that leaves onto a hint of its own folds by the dwell, with the hint still open". The critic's third case, an open menu holding the dock, is the existing no-hold menu case, now that its element carries the menu's role.
  - On round 5's cure on this head (`r6x`), the three hint cases fail and the other 27 pass (`readings/r6/unit-rule-r6x.log`).
  - Taking the `:not(...)` out of the cure fails those three alone (`mut-nohint.log`).
- **Read** in both engines, light and dark (table and notes below): `infodone`, `surfpick` and `ratepick` fold 340 to 685 ms after Done or the pick, and `persface` folds 888 to 912 ms after its second leave, where round 5's cure is open 15 or 12 s later and the base stays open or waits six seconds. `tipexit`, `menunohold`, `dogleg`, `kbreturn` and `field` read as in round 5.

**The wider root, not built.** Glass's Tooltip opens on any focus its trigger takes: the focus a menu or select hands back after a mouse pick, and the focus the dock hands its persistent seat when it folds from inside. The hint then stays up while that focus stays, and in the persistent case it stays up over the folded dock (`persface`: on all three trees, Home's hint is still up 1 s after the dock folds). Opening the hint only on keyboard focus is wider than this row. reka's `ignoreNonKeyboardFocus` is not enough, because the focus a select hands back after a mouse pick shows a ring. So nothing is built for it here. It is the next lane's: when a glass hint opens on focus, and the persistent seat's hint after a fold.

**N15.** The CHANGELOG line is 267 words (round 5: 427), within rc.5's longer bullets (199, 222 and 292 words). It states the rule, what a reader now sees and what is kept. The edge cases stay in the README and SITES: the no-hold menu picked straight from the dock, a leave across a hint, the overlay a mounted-open dock's window finds open, and a modifier alone or a shortcut.

**N16.** `DockProps.expandOn` and `UseDockStateOptions.collapseDelay` give the numbers ("half the time they spent inside, at least 400 ms and at most 6 s", and "from 400 ms to 6 s") and do not name `dockLinger`. The header comment of `useDockShellProps.ts` and the comments inside `useDockState.ts` still name it; neither is a doc comment on a public type.

**N17.** Ctrl+S and Alt+S join Meta, Shift and Meta+S in the rule file's key cases. Taking `!k.ctrlKey` out fails Ctrl+S alone, and taking `!k.altKey` out fails Alt+S alone (`mut-noctrl.log`, `mut-noalt.log`). A bare Control or Alt takes the bare check, which the Shift case pins.

**Two comments** that round 5 wrapped past 88 columns (M-26's capsule comment and the `onFocusIn` line) are rewrapped, with no change to their words.

## Rounds 1 to 5, kept

- **The numbers** (round 1, ruled so): half the dwell, at least 400 ms, at most 6,000 ms. Below.
- **B1 and B2** (round 1): keyboard focus resting in the dock, or in a menu or popover of its own, holds it, and the wait starts when it leaves. Atlas's panel closed from the keyboard (`kbreturn`) holds.
- **B3** (round 2): only the pointer on the dock, or keyboard focus, cancels a running wait in `onFocusIn` (`if (pointerInside || focusRests()) clearTimer();`). The focus an overlay hands back after a mouse closed it does not.
- **B4** (round 3): atlas's rail waits twice until atlas drops its own linger (`railsim`, round 3: about 4.1 s after 4 s inside on the cure, about 8.9 s on the base). The atlas note says so.
- **B5** (round 4): keyboard focus is read from the last press (`keyed`, set by a `keydown` and cleared by a `pointerdown` in the pointer record), not from `:focus-visible`, so the ringed focus a Select hands back after a mouse pick holds nothing.
- **B6** (round 4), narrowed by B9: at the timer, an open menu, select or popover of the dock's own starts the wait again (`portalOpen()`), so a no-hold menu reached across the page is not folded out from under the pointer.
- **B7** (round 5): the `keydown` that sets `keyed` skips a bare Shift, Control, Alt or Meta and any key held with Meta, Control or Alt. Shift+Tab still counts.
- **B8** (round 5): the leave onto a portal of the dock's own starts the wait (`return scheduleCollapse();`). A leave across a hint now folds by the dwell, and a no-hold menu reached straight from the dock folds within one wait of its pick.
- **N5, the web-component focus case.** A control inside the dock with a shadow root of its own puts the focused element inside that control's tree, where `rootEl.contains` does not reach, so keyboard focus on it neither holds the dock nor cancels its wait. No glass control has a shadow root, and Home Assistant's dock keeps a hold while mounted, so no site meets it.
- **N6, the portal-to-page fold delay.** Focus that leaves a menu of the dock's own straight for the page sends no `focusout` through the dock's root, so the dock notices on the next lapse: from 0 to one linger after focus left. The fold is still the eased morph.
- **The fold after an overlay of its own closes** comes anywhere from the end of the overlay's exit to one wait later, because the timer starts a whole wait again each time it finds the overlay open.
- **N12** (round 5) is undone by B9: `TooltipContent.vue` is the base's.
- **N13** (round 5): a menu, select or popover of its own that is still open when a mounted-open dock's window ends keeps the dock open until it closes. Under N15 the CHANGELOG line leaves this to the README's sentence on open overlays and to SITES' last general bullet; the table under "The cure" names it for a press dock.
- **N14** (round 5): `watchPointer`'s teardown clears `keyed` with the pointer (`mut-noforget.log`).
- **M-26's wording.** The patch changes M-26's `onPressStart` comment and capsule case title from "the idle window" to "the linger". The case reads the dock 300 ms after the leave, inside the 400 ms floor.

## Cause

11.2.0 folds every dock on one fixed wait. `scheduleCollapse` sets one timer of `collapseDelay`, which defaults to `DOCK_COLLAPSE_DELAY_MS` = 6000 (`constants.ts:61`). It does so on every path that ends a reader's use of a dock:
- the pointer leaving (`onMouseLeave`);
- focus leaving (`onFocusOut`);
- the last hold letting go (`release`), which first waits a grace of `min(collapseDelay, 800)` and then the whole window again: 6.8 s.

Nothing in it reads what the reader did. A pointer that brushes a dock on its way across the page and a reader who worked in it for a minute both get six seconds. That is the six seconds atlas saw under its figure dock on rc.3, and rc.4 and rc.5 keep it. Atlas's own glass line folded by dwell (`bd82a5425`: `dockLinger(dwell)`, clamp(0.5 × dwell, 400 ms, 2.4 s)). The owner's ask (O-275, 11-12) is a wait that persists a bit and grows with dwell. The same timer read only the pointer when it lapsed, so it folded a dock under keyboard focus (round 1's B1). Any focus coming into the dock cleared it, including the focus an overlay hands back after a mouse closed it, so that dock never folded (B3). And a leave onto a portal of the dock's own set no timer at all, so a dock left across its own hint, or a no-hold menu picked straight from it, never folded (B8).

## The numbers, and why

Taken: **half the dwell, at least 400 ms, at most 6,000 ms** (`DOCK_COLLAPSE_DELAY_MS`), and ruled so in round 1. The ratio and the floor are atlas's (O-275). The ceiling comes from O-306, in place of atlas's 2.4 s:
- daraksha's dock folded 3.63 s after the pointer left, and the owner wrote that the dwell time to auto collapse after leaving hover "should be increased". daraksha settled on 6.0 s, and 11.0.2 shipped 6 s on that word.
- Atlas's 2.4 s would fold that same dock 2.4 s after a reader who worked in it leaves, shorter than the 3.6 s the owner called too short. With 6 s at the top, a reader who has been in the dock 7.2 s or more gets more than 3.6 s, and from 12 s the six seconds daraksha chose.
- Below 4.8 s of dwell this rule and atlas's line agree. Above it, atlas's line holds at 2.4 s and this one rises to 6 s at 12 s.

The brief's "a minute inside lingers 2.4 s" therefore reads 6 s here, the same as the base, so that cell is not a red-green witness. The red-green cell for the long end is 4.8 s inside: 2.4 s on the cure, 6 s on the base.

**What dwell counts.** The time the pointer or keyboard focus has been inside the dock since it last opened, summed across returns, as atlas's line counts it:
- Keyboard focus is focus in the dock, or in a menu or popover of its own, while the reader's last press was a key. A pointer's press clears that; a modifier pressed alone or a shortcut leaves it as it was.
- A hold (`keepOpen`) with neither inside is not dwell, and neither is the pointer on a portal of the dock's own, nor an open portal that holds the dock at the timer.
- A dock that no pointer or focus has reached since it opened has no dwell, and keeps the idle window.

## The cure

At the one place every fold's wait is set: `useDockState.ts` (+128 −31 with comments) and `constants.ts` (+14 −4), with the README paragraph, two doc comments and a header line in `useDockShellProps.ts`, and the tests (`LANDING.md`, "Files").

- **`constants.ts`**: `dockLinger(dwellMs) = min(DOCK_COLLAPSE_DELAY_MS, max(400, dwellMs / 2))`. `DOCK_COLLAPSE_DELAY_MS` keeps its name, export and value. Its comment says it now times the idle window and caps the linger.
- **The last press** (module level, beside the pointer record): `keyed`, set by a `keydown` that is not a bare modifier or a key held with Meta, Control or Alt, and cleared by a `pointerdown`, both in the record. The teardown that forgets the pointer clears it too.
- **The dwell** (`useDockState.ts`, "THE DWELL"): `pointerInside`, written by the mouse's enter and leave; `focusRests()`, read from the document and `keyed`; and one tally at each edge: the enter, the leave, focus coming in, focus leaving the dock and its portals, and an opening. The dwell is `null` until either reaches the dock, and starts from nothing at each opening.
- **`linger()`** returns `dockLinger(dwell)`, or `null` where the idle window holds: a press dock, a set `collapseDelay`, or a dock with no dwell.
- **`scheduleCollapse(ms = linger() ?? idleWindow)`**: the leave, the leave onto a portal of its own, the focus leaving and a press inside take the default, and the mount passes the idle window. When the timer fires, a resting pointer folds nothing, and the leave starts the wait again, as before. Resting keyboard focus, or an open menu, select or popover of the dock's own (`portalOpen()`, which leaves hints out), starts the wait again.
- **`onFocusIn`** cancels a running wait only for the pointer on the dock or keyboard focus (B3).
- **`release()`**: when the last hold lets go on an open hover dock that has a dwell, its linger starts then (atlas's rule; never a same-frame fold). A dock on the idle window keeps 11.2.0's short grace and then the window.
- **`collapseDelay`** loses its default. When set, it is a fixed wait on every path, as before.

**What 11.2.0 keeps, and where.**

| rule | how the cure keeps it | read |
| --- | --- | --- |
| a pointer resting on the dock holds it open | `pointerRests()` at the timer, untouched | browser `rest`; units `rest-holds` (the fixed-wait path) and "a linger that lapses under a resting pointer" (the linger path) |
| a folded dock stays folded under a pointer on its persistent end | the hover path (`followHover`, `onPersistentPart`) untouched | units `persistent-hover`, `persistent-face` |
| `hoverIntent` | untouched | units `hover-intent`, `intent-move`, `figure-props` |
| a dock mounted open arms its window at mount | `scheduleCollapse(idleWindow)` at mount | unit "a dock mounted open folds six seconds after mount" |
| a press-opened dock keeps the window it has | a press opens a dock pinned, and a pinned dock schedules no fold. A press dock gets `null` from `linger()` and `false` from `focusRests()`, and `onFocusIn` returns before the new line for it. One change: a press dock mounted open whose own menu, select or popover is open when its window lapses starts the window again, where the base folded it and the overlay with it | units `press-posture`, `press-keepalive`, `rest-holds` "keeps the window on a press dock" |
| a deliberate dismissal skips the wait and folds through the eased morph | `collapse()` from Escape and `onPointerDownOutside` untouched | browser `escape`, `outside`, and the Escape after `kbreturn`, with the fold's in-between frames |
| a hover-opened dock the pointer leaves after a persistent seat's press folds at once | untouched (11.1.0's rule), except that a leave onto a portal of its own now starts the wait where it set none; a capsule seat's press is M-26's exception and takes the linger | units `persistent-face`, `capsule` |
| an overlay of its own holds the dock while open | new with B6, B8 and B9: an open menu, select, popover or command list stamped with the dock's id, from any of its seats (a `#persistent` seat's overlay included), starts the wait again at the timer. A hint does not. The base folded a dock under a `#persistent` seat's overlay at six seconds and left the overlay open | browser `dogleg`, `menunohold`, and `infodone`, `surfpick`, `ratepick`, `ratepass`, `persface`, `tipexit`, `tipstay` for the hint; units "an open menu of its own that takes no hold", "a pointer that leaves onto a menu of its own" and the three hint cases |

## DOCK_COLLAPSE_DELAY_MS

It stays: exported from `src/components/dock/constants.ts`, value 6000, read by `useDockState`. It times the idle window: a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached, after the last hold lets go. It is also the linger's ceiling. No package entry exports it, before or after this patch. The `/dock` barrel does not re-export `constants.ts`, and none of the 70 `package.json` entries reaches it; Home Assistant's `dock_fold.ts` notes the same. `dockLinger`, beside it, is likewise on no entry, and no public doc comment names it. No public name is added or removed.

## Readings

### Units (vitest, happy-dom, fake timers, two workers; each run through `guarded`)

- **The rule** (`GlassDock.linger.test.ts`, 30 cases):
  - cure: all pass (`readings/r6/unit-rule-r6.log`, read again after the last comment rewrap);
  - round 5's cure on this head (`r6x`), with the file copied in: 27 pass and 3 fail, the three hint cases (`unit-rule-r6x.log`);
  - base, with the file copied in: 27 fail and 3 pass (`unit-rule-r6b0.log`). The 3 that pass hold on both trees: a minute inside folds at 6 s, a dock nobody reached folds a grace and six seconds after its release, and a hint open at the leave does not keep the dock open past 6,050 ms (the base folds every dock at six seconds);
  - mutations of the cure, each one token or line taken out of `useDockState.ts` and the file restored with `git -C` on the tree (`tools/r6/mutate.sh`, `mutations.sh`):
    - without the bare check, 1 fails (Shift);
    - without `!k.metaKey`, 1 fails (Meta+S);
    - without `!k.ctrlKey`, 1 fails (Ctrl+S);
    - without `!k.altKey`, 1 fails (Alt+S);
    - without `:not([data-reveal=tooltip])`, 3 fail (the hint cases);
    - without the leave's `scheduleCollapse()`, 2 fail (the leave onto a menu, the leave onto a hint);
    - without `keyed = false` at the teardown, 1 fails (the forgotten key).
- **The dock folder and the 18 other files that mount a dock or import its modules** (`tools/r2/neighbours.txt` less `drive-tokens`, which reads `docs/`; `tools/r6/units.sh`):
  - cure: 57 files, 557 passed, 2 expected fails, 1 skipped (`unit-dock-r6.log`, read again on the final tree);
  - base: 57 files, 529 passed, the same 2 and 1 (`unit-dock-r6b0.log`). The difference, 28, is the rule file (30 cases) less the deleted idle-window file (2).
- **Types**: `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cure (`tsc-src-r6.log`, empty). With `tsconfig.test.json` the cure gives the same two errors as the base did in round 5, both in `FourierField.smoke.test.ts`, whose self-import of `@mkbabb/glass-ui/fourier-math` needs a built package (`tsc-test-r6.log`).
- **The 10.1.5 source check** (`m3 O-159`), replayed in node on the cure (`tools/r6/m3-O159.mjs`): the README's prop table names the 11 members of `DockProps` and no other, and the README names `(6000 ms)` (`m3-O159-replay.log`).
- **Formatting.** Prettier is not installed in the shared `node_modules`. The new source lines are wrapped by hand to the repo's 88 columns; the README paragraph follows the README's own width (89).

### Browser (headless Chromium and Playwright WebKit, through `guarded`; WebKit with `--exclusive webkit`)

The page is the round-5 critic's (`tools/critic-r5/slim/mounts/k5.vue`), copied to `tools/r6/slim/mounts/r6.vue` with a second dock. The probe is the critic's (`tools/critic-r5/probe.mjs`), copied to `tools/r6/probe.mjs` with two cells more. Each is built by Vite from each tree's own `src` (`tools/r6/build.sh`). The first dock, on its defaults (`collapse="closed"`, opening on a 60 ms hover), sits inside a `TooltipProvider` (700 ms) between two plain buttons, with these seats:
- Bold, Italic, Underline and Link;
- Tip, a `DockControl` whose glass Tooltip opens above it;
- Share, a click Popover with `keep-dock-open` whose panel holds Done and Back;
- Sections, a DropdownMenu held through `keepOpen`/`release` (fourier's recipe);
- Views, a glass DropdownMenu that takes no hold, at the default 4 px offset, and Layouts, the same 24 px off the dock;
- Info, a `keep-dock-open` Popover whose trigger sits in a glass Tooltip that is off while it is open (fourier's About);
- Surf, a held DropdownMenu whose trigger sits in a glass Tooltip that is always on (keyframes' Editor surfaces);
- a text field;
- Speed, a glass Select that takes no hold, and Scene, one that holds the dock while open;
- Rate, a glass Select that takes no hold, whose trigger sits in a glass Tooltip that is off while it is open (atlas's Dashboards and Saved views).

The second dock, top right, has no `#collapsed` slot, so its folded face is its one `#persistent` seat, Home, whose glass Tooltip opens above it (atlas's rail with its crest's Home hint). Its face holds One, Two and Three.

The probe launches one browser per run and opens one context per cell, each closed in a `finally`, and serves the build through `page.route`, with no server. Each time is the page's own `performance.now()`, from the event to the class change that starts the fold. In brackets: the frames in the fold's first 1.2 s whose width lies strictly between the open and folded widths (f), and under Reduce Motion the most animations running in the dock in any of those frames (a).

Cells:
- **sweep**: leave as soon as the hover has opened the dock. **d4800**: rest 4.8 s inside, then leave. **rest**: rest 8 s inside.
- **focus**: Tab onto the folded face (it opens), 3 s, Shift+Tab out.
- **escape**: Tab in, 1 s, Escape. **outside**: hover open, 1 s, leave, and press the page about 100 ms later.
- **kbreturn** (B1): Tab in, arrow to Share, Enter, focus to Back, 3 s, Enter on Back, which closes the panel and puts focus on Share before the hold lets go (atlas's close order). If the dock is still open 9 s later, Escape.
- **clickleave**: hover open, a mouse click on Bold (no ring), leave. **modkey** and **cmdkey** (B7): the same, then Shift or Meta alone 150 ms after the leave.
- **field**: hover open, click into the field, type three letters, leave. If the dock is open 12 s later, press outside.
- **menupick** (B3): hover open, click Sections, move to an item, 2 s, click it, then move about the page.
- **menunohold** (B8): hover open, click Views, move straight from it into an item (the leave lands on the menu), 2 s, click it, then move about the page.
- **selpass** (B5): hover open, 1 s, click Speed, move to an item, 1.5 s, click it, move back over the dock, 1.5 s, leave.
- **dogleg** (B6): hover open, 1 s, click Views, move along the dock to 30 px beside the menu, 24 px past the dock's edge onto the page, then into an item, rest 1.5 s, pick. The time runs from the pick.
- **tipexit** (B8): hover open, rest on Tip until its hint shows (1.2 s), then leave straight up through the hint. **tipleave**: the same, leaving downward, away from the hint. **tipstay** (B9, the change the critic named): the same, moving up onto the hint and staying there.
- **infodone**, **surfpick** and **ratepick** (B9, the critic's): hover open, 1 s, click Info, Surf or Rate, move onto its panel or list, rest (2 s on Info's panel, 1.5 s on the lists), click Done or an item, then move about the page off the dock. The time runs from Done or the pick. **ratepass**: pick from Rate in the same way, move to Bold, rest 1.5 s, and leave straight down, never crossing Rate; the time runs from that leave.
- **persface** (B9, the critic's second path): on the second dock, enter the plate's lower edge under Home and move along that edge to below One, so the pointer never crosses Home; the dock opens. Click One, leave downward: the dock folds from inside and hands focus to Home, whose hint opens. Move off to the page's corner, open the dock again the same way, rest on One 1 s, and leave downward. The time runs from that second leave.

Entries read "base / cure", and for the B9 cells "base / round 5's cure on this head (`r6x`) / cure". "Open at N s" means still open N s after the event; what follows it is the time a later Escape or press outside took to fold it. JSON and logs: `readings/r6/`. One guarded run at a time (`readings/r6/matrix.log`: WebKit light 01:56 to 02:05, Chromium light 02:05 to 02:13, Chromium dark 02:13 to 02:21, WebKit dark 02:21 to 02:30). No run was refused or stopped.

| cell | chromium 149.0.7827.55, light, full | chromium 149.0.7827.55, dark, reduce | webkit 26.5, light, full | webkit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| sweep | 6,010 ms (31 f) / 410 ms (31 f) | 6,009 ms (0 f, 8 a) / 407 ms (0 f, 8 a) | 6,017 ms (15 f) / 417 ms (15 f) | 6,014 ms (0 f, 8 a) / 413 ms (0 f, 8 a) |
| d4800 | 6,012 ms (31 f) / 2,427 ms (31 f) | 6,008 ms (0 f, 8 a) / 2,422 ms (0 f, 8 a) | 6,017 ms (15 f) / 2,424 ms (15 f) | 6,017 ms (0 f, 8 a) / 2,422 ms (0 f, 8 a) |
| rest | open / open | open / open | open / open | open / open |
| focus | 6,010 ms (31 f) / 1,524 ms (31 f) | 6,010 ms (0 f, 8 a) / 1,527 ms (0 f, 8 a) | 6,016 ms (15 f) / 1,522 ms (15 f) | 6,014 ms (0 f, 8 a) / 1,524 ms (0 f, 8 a) |
| escape | 8 ms (31 f) / 9 ms (32 f) | 7 ms (0 f, 8 a) / 8 ms (0 f, 8 a) | 15 ms (15 f) / 17 ms (15 f) | 16 ms (0 f, 8 a) / 11 ms (0 f, 8 a) |
| outside | 7 ms (31 f) / 7 ms (31 f) | 6 ms (0 f, 9 a) / 9 ms (0 f, 9 a) | 14 ms (15 f) / 21 ms (16 f) | 11 ms (0 f, 9 a) / 10 ms (0 f, 9 a) |
| kbreturn | 6,814 ms / open at 9 s, Esc 8 ms | 6,812 ms / open at 9 s, Esc 7 ms | 6,821 ms / open at 9 s, Esc 15 ms | 6,825 ms / open at 9 s, Esc 11 ms |
| clickleave | 6,010 ms / 409 ms | 6,009 ms / 409 ms | 6,014 ms / 415 ms | 6,013 ms / 413 ms |
| menupick | open at 15 s / 409 ms | open at 15 s / 410 ms | open at 15 s / 417 ms | open at 15 s / 412 ms |
| selpass | 6,011 ms / 1,400 ms | 6,009 ms / 1,400 ms | 6,017 ms / 745 ms | 6,013 ms / 743 ms |
| dogleg | open at 8 s / 400 ms after the pick | open at 8 s / 387 ms after the pick | open at 8 s / 415 ms after the pick | open at 8 s / 415 ms after the pick |
| field | 6,014 ms / open at 12 s, outside 8 ms | 6,009 ms / open at 12 s, outside 8 ms | 6,016 ms / open at 12 s, outside 16 ms | 6,012 ms / open at 12 s, outside 12 ms |
| menunohold | open at 15 s, outside 9 ms / 621 ms | open at 15 s, outside 9 ms / 626 ms | open at 15 s, outside 14 ms / 423 ms | open at 15 s, outside 13 ms / 419 ms |
| modkey | 6,012 ms / 410 ms | 6,006 ms / 410 ms | 6,016 ms / 416 ms | 6,013 ms / 412 ms |
| cmdkey | 6,013 ms / 410 ms | 6,009 ms / 412 ms | 6,017 ms / 416 ms | 6,013 ms / 412 ms |
| tipexit | open at 12 s, outside 10 ms / 800 ms | open at 12 s, outside 6 ms / 816 ms | open at 12 s, outside 16 ms / 822 ms | open at 12 s, outside 11 ms / 823 ms |
| tipleave | 6,012 ms / 787 ms | 6,008 ms / 789 ms | 6,020 ms / 805 ms | 6,012 ms / 811 ms |
| infodone | open at 15 s, outside 12 ms / open at 15 s, outside 10 ms / 661 ms | open at 15 s, outside 7 ms / open at 15 s, outside 7 ms / 659 ms | open at 15 s, outside 26 ms / open at 15 s, outside 18 ms / 685 ms | open at 15 s, outside 14 ms / open at 15 s, outside 15 ms / 683 ms |
| surfpick | open at 15 s, outside 11 ms / open at 15 s, outside 10 ms / 654 ms | open at 15 s, outside 10 ms / open at 15 s, outside 7 ms / 658 ms | open at 15 s, outside 18 ms / open at 15 s, outside 17 ms / 668 ms | open at 15 s, outside 13 ms / open at 15 s, outside 13 ms / 666 ms |
| ratepick | open at 15 s, outside 12 ms / open at 15 s, outside 12 ms / 382 ms | open at 15 s, outside 10 ms / open at 15 s, outside 7 ms / 376 ms | open at 15 s, outside 21 ms / open at 15 s, outside 18 ms / 340 ms | open at 15 s, outside 23 ms / open at 15 s, outside 15 ms / 349 ms |
| ratepass | 6,016 ms / open at 12 s, outside 13 ms / 1,418 ms | 6,010 ms / open at 12 s, outside 7 ms / 1,422 ms | 6,019 ms / open at 12 s, outside 16 ms / 1,990 ms | 6,017 ms / open at 12 s, outside 14 ms / 1,996 ms |
| persface | 6,009 ms / open at 12 s, outside 5 ms / 888 ms | 6,013 ms / open at 12 s, outside 8 ms / 891 ms | 6,008 ms / open at 12 s, outside 7 ms / 909 ms | 6,010 ms / open at 12 s, outside 9 ms / 912 ms |
| tipstay | open at 12 s, outside 10 ms / open at 12 s, outside 7 ms / 801 ms | open at 12 s, outside 7 ms / open at 12 s, outside 6 ms / 808 ms | open at 12 s, outside 13 ms / open at 12 s, outside 15 ms / 819 ms | open at 12 s, outside 11 ms / open at 12 s, outside 11 ms / 824 ms |

- **Red on the base, green on the cure**, in both engines, light and dark:
  - A sweep folds 407 to 417 ms after the leave (base 6,009 to 6,017).
  - After 4.8 s inside the dock waits 2,422 to 2,427 ms (base 6,008 to 6,017).
  - After 3 s of focus, 1,522 to 1,527 ms after focus leaves (base 6,010 to 6,016).
  - `cmdkey` and `modkey` (B7) fold 410 to 416 ms after the leave (base 6,006 to 6,017), with focus still on Bold.
  - `clickleave` folds at 409 to 415 ms, and `menupick` 409 to 417 ms after the pick (base 6,009 to 6,014, and open 15 s after the pick).
  - `kbreturn`: the base folds at 6,812 to 6,825 ms with focus on Share. The cure is open 9 s after Back, and Escape then folds it in 7 to 15 ms.
  - `field`: the base folds at 6,009 to 6,016 ms with focus in the field. The cure holds it 12 s, and a press outside then folds it in 8 to 16 ms.
  - `selpass` folds 1,400 ms after the leave in Chromium, half the dwell, and 743 to 745 ms in WebKit, where the dock folded within one wait of the pick and the pass reopened it (base 6,009 to 6,017), as in round 5.
  - `dogleg`: the cure folds 387 to 415 ms after the pick; the base is open at 8 s.
  - `menunohold` (B8) folds 419 to 626 ms after the pick; the base is open 15 s after it.
  - `tipexit` (B8) folds 800 to 823 ms after the leave, and `tipleave` 787 to 811 ms. The base is open 12 s after `tipexit`'s leave and folds `tipleave` at 6,008 to 6,020 ms.
- **B9**, base / round 5's cure / cure:
  - `infodone`, `surfpick` and `ratepick`: in every column and on all three trees, focus is back on Info, Surf or Rate after the close or pick, and its hint is open. The cure folds 654 to 685 ms after Done or the Surf pick and 340 to 382 ms after the Rate pick, and the hint is gone when the fold is read. The base and round 5's cure are open 15 s later with the hint still up, and a press outside then folds them in 7 to 26 ms.
  - `ratepass`: in Chromium the dock stays open through the pick, the pass finds it open with Rate's hint up, and the leave folds it 1,418 to 1,422 ms later, half the whole dwell, with the hint still up. In WebKit the dock folds within one wait of the pick, as in `ratepick`, before the pass, and the pass along the folded dock does not reopen it. With no later leave, the time shown (1,990 and 1,996 ms) runs from the pointer's leave onto Rate's list. The base folds 6,010 to 6,019 ms after the leave, and round 5's cure is open 12 s after it.
  - `persface`: on all three trees the fold from inside hands focus to Home and Home's hint opens, and the hint is still up when the hover opens the dock again. The cure folds 888 to 912 ms after the second leave, half the dwell. Round 5's cure is open 12 s after it, and a press outside then folds it in 5 to 9 ms; the base folds at 6,008 to 6,013 ms. The first fold, from inside, comes 452 to 483 ms after the leave on round 5's cure and the cure, and 6,007 to 6,012 ms after it on the base. Home's hint is still up 1 s after the second fold on all three trees (Chromium light and dark, WebKit dark; the WebKit light run started before that read was added to the probe).
  - `tipstay`: the cure folds 801 to 824 ms after the leave onto the hint, half the dwell, and the hint is gone 1 s later (Chromium light and dark, WebKit dark). The base and round 5's cure are open 12 s later with the pointer still on the hint, and a press outside then folds them in 6 to 15 ms.
- **Kept, the same on both trees:** a pointer resting 8 s holds the dock open; Escape folds it in 7 to 17 ms and a press outside in 6 to 21 ms.
- **The fold is the eased morph** wherever motion is allowed: 31 or 32 in-between frames in Chromium and 15 or 16 in WebKit, for a sweep, a long dwell, focus leaving, Escape or a press outside, on both trees.
- **Dark with Reduce Motion** waits as light with full motion does, within about 10 ms. The width lands in one frame on both trees (0 in-between frames), and 8 or 9 animations run in the dock during the fold: GM-12's fade, so the reduced fold is a fade on both trees, never a cut.
- **Against the round-5 critic's readings** (`readings/critic-r5/`, `k5b0`, `k5` and `k5h`), every shared cell is within 35 ms, on a page with one more dock. The exception is `ratepass` in Chromium light: the critic's dock folded after the pick and the pass reopened it (588 ms after the leave), and here it stayed open through the pick (1,418 ms). Which of the two happens depends on where the leave onto Rate's list lands, as in `selpass`, and both follow the rule.

**Not read again this round**, and why: a minute inside (6,009 ms on both trees in Chromium, round 4's critic; the rule file pins it, and round 6 changes no wait), `railsim` (B4; involves no hint), `panellong`, `selheldpass`, `dogleg24` and the round-2 to round-4 cells not named above (read in rounds 3 and 4; round 6 changes only what `portalOpen()` reads, two doc comments and the tests).

## Not run

- **Safari, an iPhone, an iPad, Firefox.** No device. Every engine reading is Playwright's headless Chromium or WebKit, and Playwright's WebKit is not Safari. Safari does not focus a button on a click, so there `clickleave`, `modkey`, `cmdkey` and `persface` need a field or a link to meet the focus they read.
- **Touch in a browser.** The touch paths are read in source and in the unit cells (`touch-gate`, `press-keepalive`, the touch press in the grace case), not in an engine. A touch press clears `keyed` as a mouse press does.
- **Control and Alt in a browser.** Both halves of the filter are pinned in the rule file (Ctrl+S, Alt+S, and the Shift case for the bare check); in a browser only Shift and Meta were pressed. AltGr typing on Windows reports Control and Alt held, so a character typed that way does not mark keyboard use; other keys in the same field do.
- **A shadow-rooted dock or a web-component control in an engine** (N5). `portalOpen()` reads the document, so a portal teleported into a shadow root is not found there; no site mounts one in a dock that folds.
- **The consumers' own pages.** Atlas's rail is read through `railsim` (round 3), its logic copied over the witness dock, and through two shapes of it on this page: Rate (its lists) and the second dock (its crest). The others are read from source (`SITES.md`).
- **The full unit suite.** Run: the dock folder and the 18 other files that mount a dock or import its modules. Left out: `tests/design/drive-tokens.test.ts`, which reads `docs/`, and the rest of `tests/`, which the cure's files do not reach.
- **The release specs under `tests-visual/`.** Not run. Two read the dock's idle window: `release-10-1-5.spec.ts`'s `m3 O-176` (a dock mounted open folds within 8 s, unchanged) and its `m3 O-159` source check, replayed above. 11.0.2's `hold` (a `keep-dock-open` Popover holding past 7.5 s) holds by reading.
- **The bundle ratchet.** Not measured (`LANDING.md`).
- **The Tooltip's open on focus** (the wider root above). Not built and not read beyond the cells named.

## Trees

- `trees/r6b0` (the base), `trees/r6x` (round 5's cure on this head) and `trees/r6` (the cure) are archives of `24cb192d1` without `docs/`, each its own git root with `node_modules` a link, with the page built into `slim-dist` (29 MB each). `trees/r6stk` (29 MB) and `trees/.r6stk-landed` (464 KB) are the stack's. `tools/r6/tree.sh`, `build.sh` and `stack.sh` remake them; `cure.patch` remakes `r6` and `tools/r5/cure-r5.patch` remakes `r6x`.
- **None of them is deleted.** Every reading is taken, but this session's permission check refused `rm -rf` on `trees/r6stk` between 01:57 and 02:00, so I did not try again on any tree. No line went into `~/.dev-logs/disk-reclaim/DELETED.tsv`, because nothing was deleted. The five paths above are left for the owner or the next seat to delete and log.
- `trees/c2`, `c2b0` and `c2x` are the round-2 critic's and remain.
