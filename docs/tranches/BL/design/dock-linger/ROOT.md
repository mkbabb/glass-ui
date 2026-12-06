# The dock's dwell fold: root (BUILD round 5)

Seat: claude-opus-5-5, BUILD round 5 of the dwell-fold row, for 11.2.0 (rc.5 was cut without it), 2026-12-06 from 00:15 by this Mac's clock. Base: release/11.2.0 at `24cb192d1`, which carries rc.5's ten rows, its version and CHANGELOG entry (`f13257fad`) and its ratchet rebind (`LANDING.md`, "The base"). Every branch was read only. The patch and these records are the only files written outside the round's own trees, tools and readings, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` for each tree deleted. The orchestrator ruled a narrow final round (00:15): the critic's read cure for B7, choice (b) for B8, and the records corrected to name 11.2.0. Rounds 1 to 4 are kept where they hold, and `critique.md` holds the critics' four rounds.

## Round 5: the critic's items, and how each is met

**B7. A modifier pressed alone made the focus a click left the keyboard's.**
- **Cause.** Round 4's `keydown` entry in the pointer record set `keyed` for any key. Meta, Control and Alt pressed alone, and every shortcut (Cmd+Tab, Cmd+L, Cmd+S, Ctrl+Tab), counted as the keyboard. So a reader who clicked a dock control, left, and switched app or used a shortcut within the wait gave the focus the click left on that control to the keyboard, and `focusRests()` held the dock until the next press. The base folded it at six seconds.
- **Cure**, the critic's read cure (`tools/critic-r4/probe-k4p.diff`, first hunk), in `useDockState.ts`: the `keydown` that sets `keyed` skips a bare Shift, Control, Alt or Meta and any key held with Meta, Control or Alt. Shift+Tab still counts, because its key is Tab. The `keyed` comment says so.
- **Units.** The critic's Meta and Shift cases (`tools/critic-r4/k4-edges.test.ts`) are in the rule file, with a third, Meta+S. A bare Meta is caught by both halves of the filter, so the Meta case alone does not pin the shortcut half; Meta+S does. Taking out the bare check fails the Shift case alone; taking out `!k.metaKey` fails Meta+S alone (`readings/r5/mut-nobare.log`, `mut-nometa.log`).
- **Read**, tables below: `cmdkey` (Meta alone 150 ms after the leave) and `modkey` (Shift alone) fold at about 0.41 s in all four columns. `kbreturn` holds and Escape folds it at once; `focus` folds by its dwell; `field` holds.

**B8. The record landed on rc.5, and a leave across a hint of the dock's own never folded.**
1. **The records.** rc.5 was cut without the fold (`f13257fad`, `24cb192d1`), so the fold lands for 11.2.0:
   - `SITES.md`: the title names 11.2.0, and each note says what the docks do on 11.2.0 against rc.5. The atlas rail line reads "On rc.3 to rc.5", and atlas's closing line says the next note comes when 11.2.0 is published.
   - `LANDING.md`: the changelog heading is "For the changelog (11.2.0)", the line says "Through rc.5 every dock waited six seconds", and the landing commit rebinds the ratchet from rc.5's 3233902.
2. **Cause.** `onMouseLeave` returned without a wait when the leave landed on a portal of the dock's own (`isTeleportedTarget`). The portal then closed with the pointer off the dock, and nothing started the wait: a hint unmounts when the pointer leaves it, and a no-hold menu reached straight from the dock closes on its pick. Glass's hint sits about 4 px off its control and overlaps the dock's edge, so a pointer that rests on a control until its hint shows and then leaves across the hint meets this. It was so on the base and on round 4's cure.
3. **Cure**, choice (b), in `useDockState.ts`: on the portal branch of `onMouseLeave`, `return scheduleCollapse();`. Since round 4 the timer starts the wait again while a portal of the dock's own is open (`portalOpen()`), so the leave onto one starts a wait that holds while it is open, and the dock folds within one wait of its close. The pointer's time on the portal is still not dwell. This removes round 4's residual (the no-hold menu, `menunohold`) with it, so the README's residual sentence, ROOT's residual paragraph and table row, and SITES' line about 11.3.0 are gone.
   - **Units.** One new case, "a pointer that leaves onto a menu or hint of its own folds within a wait of its close". It fails on the base and on round 4's cure, and taking the new token out fails it alone (`mut-noportalleave.log`).
   - **Read.** `tipexit` (rest on Tip until its hint shows, leave up through the hint) folds 802 to 828 ms after the leave, half the dwell; `menunohold` folds 216 to 619 ms after the pick, within one wait of the menu's close. Both are open 12 or 15 s later on the base.
   - **One change in WebKit, as the critic read it.** In `selpass` the pointer moves from Speed's trigger straight into its listbox. Where that leave lands on the listbox, it now starts a wait, so the dock folds within one wait of the pick, before the pass (focus goes to the folded face); the pass reopens it, and the leave folds it by the pass's dwell. This read met it in WebKit light (743 ms after the leave). In WebKit dark and in Chromium the dock stayed open through the pick and folded 1,399 to 1,456 ms after the leave, half the dwell, as on round 4's cure. Both follow the rule.

**N12.** The comment in `TooltipContent.vue` says the hint takes no hold, and that the dock's wait counts it as open while it is mounted (`portalOpen()` reads its stamp). That is one file more in the patch, three lines of comment.

**N13.** The CHANGELOG line says that a menu or popover of its own that is still open when the six-second window ends keeps a press dock mounted open, or a dock no one has reached, open until it closes. The table below names an overlay a `#persistent` seat opened among the things that hold the dock.

**N14.** `watchPointer`'s teardown, which forgets the pointer when the last dock unmounts, now clears `keyed` too: while no dock is mounted the record hears no press, so the last one it heard is stale. One case pins it, "a key pressed while an earlier dock was mounted is forgotten once no dock is" (`mut-noforget.log`).

## Rounds 1 to 4, kept

- **The numbers** (round 1, ruled so): half the dwell, at least 400 ms, at most 6,000 ms. Below.
- **B1 and B2** (round 1): keyboard focus resting in the dock, or in a menu or popover of its own, holds it, and the wait starts when it leaves. Atlas's panel closed from the keyboard (`kbreturn`) holds.
- **B3** (round 2): only the pointer on the dock, or keyboard focus, cancels a running wait in `onFocusIn` (`if (pointerInside || focusRests()) clearTimer();`). The focus an overlay hands back after a mouse closed it does not.
- **B4** (round 3): atlas's rail waits twice until atlas drops its own linger (`railsim`, round 3: about 4.1 s after 4 s inside on the cure, about 8.9 s on the base). The atlas note says so.
- **B5** (round 4): keyboard focus is read from the last press (`keyed`, set by a `keydown` and cleared by a `pointerdown` in the pointer record), not from `:focus-visible`, so the ringed focus a Select hands back after a mouse pick holds nothing.
- **B6** (round 4): at the timer, an open overlay of the dock's own starts the wait again (`portalOpen()`), so a no-hold menu reached across the page is not folded out from under the pointer.
- **N5, the web-component focus case.** A control inside the dock with a shadow root of its own puts the focused element inside that control's tree, where `rootEl.contains` does not reach, so keyboard focus on it neither holds the dock nor cancels its wait. No glass control has a shadow root, and Home Assistant's dock keeps a hold while mounted, so no site meets it.
- **N6, the portal-to-page fold delay.** Focus that leaves a menu of the dock's own straight for the page sends no `focusout` through the dock's root, so the dock notices on the next lapse: from 0 to one linger after focus left. The fold is still the eased morph.
- **The fold after an overlay of its own closes** (round 4's N12) comes anywhere from the end of the overlay's exit to one wait later, because the timer starts a whole wait again each time it finds the overlay open. `dogleg` folds 378 to 450 ms after the pick.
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

At the one place every fold's wait is set: `useDockState.ts` (+125 −31 with comments) and `constants.ts` (+14 −4), with the README paragraph, three comments elsewhere and the tests (`LANDING.md`, "Files").

- **`constants.ts`**: `dockLinger(dwellMs) = min(DOCK_COLLAPSE_DELAY_MS, max(400, dwellMs / 2))`. `DOCK_COLLAPSE_DELAY_MS` keeps its name, export and value. Its comment says it now times the idle window and caps the linger.
- **The last press** (module level, beside the pointer record): `keyed`, set by a `keydown` that is not a bare modifier or a key held with Meta, Control or Alt, and cleared by a `pointerdown`, both in the record. The teardown that forgets the pointer clears it too.
- **The dwell** (`useDockState.ts`, "THE DWELL"): `pointerInside`, written by the mouse's enter and leave; `focusRests()`, read from the document and `keyed`; and one tally at each edge: the enter, the leave, focus coming in, focus leaving the dock and its portals, and an opening. The dwell is `null` until either reaches the dock, and starts from nothing at each opening.
- **`linger()`** returns `dockLinger(dwell)`, or `null` where the idle window holds: a press dock, a set `collapseDelay`, or a dock with no dwell.
- **`scheduleCollapse(ms = linger() ?? idleWindow)`**: the leave, the leave onto a portal of its own, the focus leaving and a press inside take the default, and the mount passes the idle window. When the timer fires, a resting pointer folds nothing, and the leave starts the wait again, as before. Resting keyboard focus, or an open portal of the dock's own (`portalOpen()`), starts the wait again.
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
| a press-opened dock keeps the window it has | a press opens a dock pinned, and a pinned dock schedules no fold. A press dock gets `null` from `linger()` and `false` from `focusRests()`, and `onFocusIn` returns before the new line for it. One change: a press dock mounted open whose own overlay is open when its window lapses starts the window again, where the base folded it and the overlay with it | units `press-posture`, `press-keepalive`, `rest-holds` "keeps the window on a press dock" |
| a deliberate dismissal skips the wait and folds through the eased morph | `collapse()` from Escape and `onPointerDownOutside` untouched | browser `escape`, `outside`, and the Escape after `kbreturn`, with the fold's in-between frames |
| a hover-opened dock the pointer leaves after a persistent seat's press folds at once | untouched (11.1.0's rule), except that a leave onto a portal of its own now starts the wait where it set none; a capsule seat's press is M-26's exception and takes the linger | units `persistent-face`, `capsule` |
| an overlay of its own holds the dock while open | new with B6 and B8: an open menu, select, popover, command list or hint stamped with the dock's id, from any of its seats (a `#persistent` seat's overlay included), starts the wait again at the timer. The base folded a dock under a `#persistent` seat's overlay at six seconds and left the overlay open | browser `dogleg`, `tipexit`, `menunohold`; units "an open menu of its own that takes no hold" and "a pointer that leaves onto a menu or hint of its own" |

## DOCK_COLLAPSE_DELAY_MS

It stays: exported from `src/components/dock/constants.ts`, value 6000, read by `useDockState`. It times the idle window: a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached, after the last hold lets go. It is also the linger's ceiling. No package entry exports it, before or after this patch. The `/dock` barrel does not re-export `constants.ts`, and none of the 70 `package.json` entries reaches it; Home Assistant's `dock_fold.ts` notes the same. `dockLinger`, beside it, is likewise on no entry. No public name is added or removed.

## Readings

### Units (vitest, happy-dom, fake timers, two workers; each run through `guarded`)

- **The rule** (`GlassDock.linger.test.ts`, 25 cases):
  - cure: all pass (`readings/r5/unit-rule-r5.log`);
  - round 4's cure on this head (`r5x`), with the file copied in: 20 pass and 5 fail (`unit-rule-r5x.log`): the Meta, Shift and Meta+S cases, the forgotten key and the leave onto a portal of its own;
  - base, with the file copied in: 23 fail and 2 pass (`unit-rule-r5b0.log`). The 2 that pass are kept rules, equal on both trees: a minute inside folds at 6 s, and a dock nobody reached folds a grace and six seconds after its release;
  - mutations of the cure, each one line taken out and the file restored with `git -C` on the tree (`tools/r5/mutate.sh`): without the bare check, 1 fails (Shift); without `!k.metaKey`, 1 fails (Meta+S); without the leave's `scheduleCollapse()`, 1 fails (the leave onto a portal); without `keyed = false` at the teardown, 1 fails (the forgotten key). Round 4's three mutations (the critic's) pin the round-4 lines, which are unchanged.
- **The dock folder and the 18 other files that mount a dock or import its modules** (`tools/r2/neighbours.txt` less `drive-tokens`, which reads `docs/`; `tools/r5/units.sh`):
  - cure: 57 files, 552 passed, 2 expected fails, 1 skipped (`unit-dock-r5.log`);
  - base: 57 files, 529 passed, the same 2 and 1 (`unit-dock-r5b0.log`). The difference, 23, is the rule file (25 cases) less the deleted idle-window file (2).
- **Types**: `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cure (`tsc-src-r5.log`, empty). With `tsconfig.test.json`, the cure and the base give the same two errors, both in `FourierField.smoke.test.ts`, whose self-import of `@mkbabb/glass-ui/fourier-math` needs a built package (`tsc-test-r5.log`, `tsc-test-r5b0.log`).
- **The 10.1.5 source check** (`m3 O-159`), replayed in node on the cure: the README's prop table names the 11 members of `DockProps` and no other, and the README names `(6000 ms)` (`m3-O159-replay.log`).
- **Formatting.** Prettier is not installed in the shared `node_modules`, so the new lines are wrapped by hand to the repo's 88 columns.

### Browser (headless Chromium and Playwright WebKit, through `guarded`; WebKit with `--exclusive webkit`)

The page and the probe are the round-4 critic's (`tools/critic-r4/slim/mounts/k4.vue` and `probe.mjs`, copied to `tools/r5/`), built by Vite from each tree's own `src` (`tools/r5/build.sh`). One `GlassDock` on its defaults (`collapse="closed"`, opening on a 60 ms hover), inside a `TooltipProvider` (700 ms), sits between two plain buttons, with these seats:
- Bold, Italic, Underline and Link;
- Tip, a `DockControl` whose glass Tooltip opens above it;
- Share, a click Popover with `keep-dock-open` whose panel holds Done and Back;
- Sections, a DropdownMenu held through `keepOpen`/`release` (fourier's recipe);
- Views, a glass DropdownMenu that takes no hold, at the default 4 px offset, and Layouts, the same 24 px off the dock;
- a text field;
- Speed, a glass Select that takes no hold, and Scene, one that holds the dock while open.

The probe launches one browser per run and opens one context per cell, each closed in a `finally`, and serves the build through `page.route`, with no server. Each time is the page's own `performance.now()`, from the event to the class change that starts the fold. In brackets: the frames in the fold's first 1.2 s whose width lies strictly between the open and folded widths (f), and under Reduce Motion the most animations running in the dock in any of those frames (a).

Cells, the ruling's with `rest`, `escape`, `outside` and `menunohold`:
- **sweep**: leave as soon as the hover has opened the dock. **d4800**: rest 4.8 s inside, then leave. **rest**: rest 8 s inside.
- **focus**: Tab onto the folded face (it opens), 3 s, Shift+Tab out.
- **escape**: Tab in, 1 s, Escape. **outside**: hover open, 1 s, leave, and press the page about 100 ms later.
- **kbreturn** (round 1's B1): Tab in, arrow to Share, Enter, focus to Back, 3 s, Enter on Back, which closes the panel and puts focus on Share before the hold lets go (atlas's close order). If the dock is still open 9 s later, Escape.
- **clickleave**: hover open, a mouse click on Bold (no ring), leave. **modkey** and **cmdkey** (B7): the same, then Shift or Meta alone 150 ms after the leave.
- **field**: hover open, click into the field, type three letters, leave. If the dock is open 12 s later, press outside.
- **menupick** (B3): hover open, click Sections, move to an item, 2 s, click it, then move about the page.
- **menunohold** (B8): hover open, click Views, move straight from it into an item (the leave lands on the menu), 2 s, click it, then move about the page.
- **selpass** (B5): hover open, 1 s, click Speed, move to an item, 1.5 s, click it, move back over the dock, 1.5 s, leave.
- **dogleg** (B6): hover open, 1 s, click Views, move along the dock to 30 px beside the menu, 24 px past the dock's edge onto the page, then into an item, rest 1.5 s, pick. The time runs from the pick.
- **tipexit** (B8): hover open, rest on Tip until its hint shows (1.2 s), then leave straight up through the hint.

Entries read "base / cure". "Open at N s" means still open N s after the event; what follows it is the time a later Escape or press outside took to fold it. JSON and logs: `readings/r5/`. One guarded run at a time (`readings/r5/matrix.log`): WebKit light 00:24 to 00:28, Chromium light 00:28 to 00:32, Chromium dark 00:32 to 00:36, WebKit dark 00:36 to 00:41. No run was refused or stopped.

| cell | chromium 149.0.7827.55, light, full | chromium 149.0.7827.55, dark, reduce | webkit 26.5, light, full | webkit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| sweep | 6,008 ms (31 f) / 409 ms (31 f) | 6,008 ms (0 f, 8 a) / 407 ms (0 f, 8 a) | 6,014 ms (15 f) / 413 ms (16 f) | 6,011 ms (0 f, 8 a) / 412 ms (0 f, 8 a) |
| d4800 | 6,009 ms (31 f) / 2,421 ms (31 f) | 6,008 ms (0 f, 8 a) / 2,426 ms (0 f, 8 a) | 6,014 ms (15 f) / 2,420 ms (15 f) | 6,012 ms (0 f, 8 a) / 2,421 ms (0 f, 8 a) |
| rest | open / open | open / open | open / open | open / open |
| focus | 6,008 ms (32 f) / 1,519 ms (31 f) | 6,008 ms (0 f, 8 a) / 1,521 ms (0 f, 8 a) | 6,015 ms (15 f) / 1,521 ms (15 f) | 6,013 ms (0 f, 8 a) / 1,532 ms (0 f, 8 a) |
| escape | 7 ms (31 f) / 7 ms (31 f) | 7 ms (0 f, 8 a) / 7 ms (0 f, 8 a) | 14 ms (16 f) / 15 ms (15 f) | 10 ms (0 f, 8 a) / 14 ms (0 f, 8 a) |
| outside | 7 ms (31 f) / 7 ms (31 f) | 6 ms (0 f, 9 a) / 6 ms (0 f, 9 a) | 13 ms (16 f) / 13 ms (16 f) | 11 ms (0 f, 9 a) / 12 ms (0 f, 9 a) |
| kbreturn | 6,811 ms / open at 9 s, Esc 7 ms | 6,810 ms / open at 9 s, Esc 7 ms | 6,818 ms / open at 9 s, Esc 14 ms | 6,815 ms / open at 9 s, Esc 13 ms |
| clickleave | 6,009 ms / 409 ms | 6,008 ms / 407 ms | 6,013 ms / 416 ms | 6,012 ms / 415 ms |
| modkey | 6,008 ms / 409 ms | 6,008 ms / 407 ms | 6,014 ms / 413 ms | 6,012 ms / 412 ms |
| cmdkey | 6,009 ms / 408 ms | 6,008 ms / 408 ms | 6,014 ms / 413 ms | 6,012 ms / 412 ms |
| field | 6,008 ms / open at 12 s, outside 7 ms | 6,008 ms / open at 12 s, outside 7 ms | 6,015 ms / open at 12 s, outside 14 ms | 6,011 ms / open at 12 s, outside 11 ms |
| menupick | open at 15 s / 408 ms | open at 15 s / 409 ms | open at 15 s / 415 ms | open at 15 s / 416 ms |
| menunohold | open at 15 s, outside 7 ms / 619 ms | open at 15 s, outside 6 ms / 216 ms | open at 15 s, outside 13 ms / 412 ms | open at 15 s, outside 10 ms / 417 ms |
| selpass | 6,008 ms / 1,399 ms | 6,008 ms / 1,400 ms | 6,015 ms / 743 ms | 6,010 ms / 1,456 ms |
| dogleg | open at 8 s / 388 ms after the pick | open at 8 s / 394 ms after the pick | open at 8 s / 378 ms after the pick | open at 8 s / 450 ms after the pick |
| tipexit | open at 12 s, outside 7 ms / 815 ms | open at 12 s, outside 7 ms / 802 ms | open at 12 s, outside 13 ms / 815 ms | open at 12 s, outside 10 ms / 828 ms |

- **Red on the base, green on the cure**, in both engines, light and dark:
  - A sweep folds 407 to 413 ms after the leave (base 6,008 to 6,014).
  - After 4.8 s inside the dock waits 2,420 to 2,426 ms (base 6,008 to 6,014).
  - After 3 s of focus, 1,519 to 1,532 ms after focus leaves (base 6,008 to 6,015).
  - `cmdkey` and `modkey` (B7) fold 407 to 413 ms after the leave (base 6,008 to 6,014), with focus still on Bold. In Chromium a bare Shift draws a ring on Bold, so the dock folds with the ring showing and its face then takes focus with the ring, as after any fold from inside; WebKit draws none.
  - `tipexit` (B8) folds 802 to 828 ms after the leave, half the dwell; the base is open 12 s after it, and a press outside then folds it in 7 to 13 ms. The hint is mounted at the leave (one stamped element) and gone at the end.
  - `menunohold` (B8) folds 216 to 619 ms after the pick, within one wait of the menu's close; the base is open 15 s after it.
  - `kbreturn`: the base folds at 6,810 to 6,818 ms with focus on Share, showing a ring. The cure is open 9 s after Back, and Escape then folds it in 7 to 14 ms.
  - `field`: the base folds at 6,008 to 6,015 ms with focus in the field; the cure holds it 12 s, and a press outside then folds it in 7 to 14 ms.
  - `clickleave` folds at 407 to 416 ms and `menupick` at 408 to 416 ms after the pick (base 6,008 to 6,013, and open 15 s after the pick).
  - `selpass` folds 1,399 to 1,456 ms after the leave, half the dwell, in three columns (base 6,008 to 6,015). In WebKit light the dock folded within one wait of the pick and the pass reopened it, so the leave folded it by the pass's dwell (743 ms). Which of the two WebKit gives depends on where the leave onto Speed's listbox lands, and both follow the rule.
  - `dogleg`: the menu is open after the rest and the pick lands on both trees; the cure folds 378 to 450 ms after the pick, and the base is open at 8 s.
- **Kept, the same on both trees:** a pointer resting 8 s holds the dock open; Escape folds it in 7 to 15 ms and a press outside in 6 to 13 ms.
- **The fold is the eased morph** wherever motion is allowed: 31 or 32 in-between frames in Chromium and 15 or 16 in WebKit, for a sweep, a long dwell, focus leaving, Escape or a press outside, on both trees.
- **Dark with Reduce Motion** waits as light with full motion does, within about 15 ms. The width lands in one frame on both trees (0 in-between frames), and 8 to 9 animations run in the dock during the fold: GM-12's fade, so the reduced fold is a fade on both trees, never a cut.

**Not read again this round**, and why: a minute inside (6,009 ms on both trees in Chromium, round 4's critic; the rule file pins it, and round 5 changes no wait), `railsim` (B4; involves no key and no portal), `panellong`, `selheldpass`, `dogleg24`, `tipleave` and the round-2 to round-4 cells not named above (read in rounds 3 and 4; round 5 changes only the key filter, the leave onto a portal and the teardown).

## Not run

- **Safari, an iPhone, an iPad, Firefox.** No device. Every engine reading is Playwright's headless Chromium or WebKit, and Playwright's WebKit is not Safari. Safari does not focus a button on a click, so there `clickleave`, `modkey` and `cmdkey` need a field or a link to meet the focus they read.
- **Touch in a browser.** The touch paths are read in source and in the unit cells (`touch-gate`, `press-keepalive`, the touch press in the grace case), not in an engine. A touch press clears `keyed` as a mouse press does.
- **Keys other than the ones read.** Control and Alt, alone or held, are read only in source: they take the same branch as Meta. AltGr typing on Windows reports Control and Alt held, so a character typed that way does not mark keyboard use; other keys in the same field do.
- **A shadow-rooted dock or a web-component control in an engine** (N5). `portalOpen()` reads the document, so a portal teleported into a shadow root is not found there; no site mounts one in a dock that folds.
- **The consumers' own pages.** Atlas's rail is read through `railsim` (round 3), its logic copied over the witness dock. The others are read from source (`SITES.md`).
- **The full unit suite.** Run: the dock folder and the 18 other files that mount a dock or import its modules. Left out: `tests/design/drive-tokens.test.ts`, which reads `docs/`, and the rest of `tests/`, which the cure's files do not reach. `TooltipContent.vue` changes only in a comment.
- **The release specs under `tests-visual/`.** Not run. Two read the dock's idle window: `release-10-1-5.spec.ts`'s `m3 O-176` (a dock mounted open folds within 8 s, unchanged) and its `m3 O-159` source check, replayed above. 11.0.2's `hold` (a `keep-dock-open` Popover holding past 7.5 s) holds by reading.
- **The bundle ratchet.** Not measured (`LANDING.md`).

## Trees

- `trees/r5b0` (the base) and `trees/r5` (the cure) are archives of `24cb192d1` without `docs/`, each its own git root with `node_modules` a link, with the page built into `slim-dist`. `trees/r5x` (round 4's cure on this head) and `trees/r5stk` (the stack) were cut the same way. `tools/r5/tree.sh`, `build.sh` and `stack.sh` remake them; `cure.patch` remakes `r5` and `tools/r5/cure-r4.patch` remakes `r5x`.
- `r5x`, `r5stk` and `.r5stk-landed` were deleted at 00:33 once their readings were taken, and `r5b0` and `r5` at 00:43, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- `trees/c2`, `c2b0` and `c2x` are the round-2 critic's and remain.
