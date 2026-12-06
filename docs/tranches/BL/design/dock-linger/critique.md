# The dock's dwell fold: critique

## Round 1 (critic: claude-opus-5-5, 2026-12-04, 22:00 to 23:05 by this Mac's clock)

**Verdict: holds after fixes.** Two items block: B1 (the release path folds a dock out from under keyboard focus, about four times sooner than the base did) and B2 (atlas's note says the wrong thing about its panels). Four smaller defects and four notes follow. The rule, its numbers as the build chose them, the stack and the semver all hold as claimed.

### What I read and on what

- `release/11.2.0` read `7985347cf` at 22:03 (`~/Programming/.glass-release-1120` HEAD and the main checkout's ref; `v11.2.0-rc.4` not tagged, newest tag `v11.2.0-rc.3`). That is the moved head the build checked as `head2`, not the `b172fbfed` its browser readings ran on, so every reading below is on the head as it now stands.
- Trees (each its own git root, `node_modules` a link): `trees/critic1` = `git archive 7985347cf` without `docs/`, then MB-08 (`5d200f87…`), then atlas-minor (`20a8344d…`), then `cure.patch` (`76f9cfa8c27afa87ed280c96c3eb34413c38808ab46d11a57df25d05852f1bf6`, the sha LANDING gives); `trees/critic1b0` = the same without the cure; `trees/critic1stk` for the stack orders. The patch applies cleanly and touches the same 7 files (+273 −87). All three trees remain. At 23:05 the session's permission check refused their removal, and I did not retry it. They hold about 29 MB each (87 MB in all, including the critic's probe in `trees/critic1/.critic/` and its JSON in `.critic/out/`), and their readings are all taken into this round. They are safe to delete, and a deletion should be logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Nothing is logged there for them yet.
- Every file in the record folder, every hunk of `cure.patch`, the cured `useDockState.ts` in full, atlas's rule on its line (`bd82a5425`), INBOUND O-275, O-302, O-306, O-350, daraksha's measures, and each consumer's dock source.

### What holds, read again independently

- **Units.** Dock folder on the cure: 36 files, 332 passed, 1 expected fail, 1 skipped (as `unit-dock-cure.log`). The build's rule test (`GlassDock.linger.test.ts`) copied onto the base: 8 fail, 2 pass (the minute case and the idle-window release, equal on both), as ROOT says. The 19 test files outside the dock folder that mount a dock or import its modules: 18 files, 165 passed, 1 expected fail; the 19th, `tests/design/drive-tokens.test.ts`, fails on base and cure alike because it reads `docs/design/tunable-anim.md`, which the archive leaves out. `vue-tsc --noEmit -p tsconfig.src.json` on the cure: clean.
- **Stack** (current head, patches at the shas LANDING gives). GM-12 applies on MB-08 and on MB-08 with atlas-minor's rows; the cure applies over MB-08, GM-12 and atlas-minor; GM-12 applies after the cure; both orders give the same tree. M-26 as a whole applies nowhere (`dockMorphMeasure.ts` at 182 on MB-08, at 807 with GM-12), a file the cure does not touch; its two shared files (`useDockState.ts`, `README.md`) apply before the cure and after it, and both orders give the same tree. GM-12 changes no fold timing: none of its files is `useDockState.ts`, and its only `release` is a local function in `dockMorphMeasure.ts`. The merged `onPressStart` reads as LANDING says, with M-26's "takes the idle window" comment now wrong (the build flags it).
- **Semver.** The `/dock` barrel exports components, types and `useDockSearch`, never `constants.ts`; `package.json` has 70 entries, with no entry that reaches the module. `dockLinger` adds no public name. `UseDockStateOptions.collapseDelay` keeps its type, and `useDockState` itself is on no entry. A fix in a minor's candidate; nothing more needed.
- **Writing law.** `rg -P -i -f register-lint.pattern` on ROOT.md, LANDING.md, SITES.md, cure.patch: 0 hits each. No ids in the added src lines. SITES notes are signed "Thanks,\nMike" and carry no internal ids.
- **Browser.** My own page: the build's witness dock (four `DockControl`s between two buttons, `collapse="closed"`) plus a fifth seat, a click `Popover` with `keep-dock-open` whose panel holds a Done button and a Back button. Built from each tree's `src`, served through `page.route`, one browser per run, one context per cell, both closed in a `finally`; Chromium through `guarded`, WebKit through `guarded --exclusive webkit`. Times are the page's `performance.now()` from the event to the class change that starts the fold; `(n f)` counts the fold's in-between width frames in its first 1.2 s.

WebKit 26.5 (full matrix):

| cell | tree | light, full | light, reduce | dark, full | dark, reduce |
| --- | --- | --- | --- | --- | --- |
| sweep | base | 6,015 ms (14 f) | 6,022 ms (0 f) | 6,009 ms (15 f) | 6,048 ms (0 f) |
| sweep | cure | 425 ms (14 f) | 453 ms (0 f) | 412 ms (15 f) | 412 ms (0 f) |
| d4800 | base | 6,013 ms (15 f) | 6,015 ms (0 f) | 6,017 ms (14 f) | 6,054 ms (0 f) |
| d4800 | cure | 2,440 ms (14 f) | 2,473 ms (0 f) | 2,419 ms (14 f) | 2,422 ms (0 f) |
| rest 8 s | base | open | open | open | open |
| rest 8 s | cure | open | open | open | open |
| focus 3 s | base | 6,013 ms | 6,016 ms | 6,036 ms | 6,053 ms |
| focus 3 s | cure | 1,566 ms | 1,592 ms | 1,516 ms | 1,522 ms |
| escape | base | 12 ms (15 f) | 16 ms (0 f) | 23 ms (15 f) | 44 ms (0 f) |
| escape | cure | 26 ms (14 f) | 22 ms (0 f) | 9 ms (15 f) | 13 ms (0 f) |
| outside | base | 11 ms (16 f) | 12 ms (0 f) | 31 ms (15 f) | 51 ms (0 f) |
| outside | cure | 29 ms (15 f) | 15 ms (0 f) | 8 ms (15 f) | 18 ms (0 f) |
| kbreturn (B1) | base | 6,817 ms | 6,824 ms | 6,820 ms | 6,825 ms |
| kbreturn (B1) | cure | 1,543 ms | 1,563 ms | 1,536 ms | 1,561 ms |
| panel | base | open at 9 s | open at 9 s | open at 9 s | open at 9 s |
| panel | cure | open at 9 s | open at 9 s | open at 9 s | open at 9 s |

Chromium 149.0.7827.55 (light with full motion, dark with Reduce Motion):

| cell | tree | light, full | dark, reduce |
| --- | --- | --- | --- |
| sweep | base | 6,027 ms (30 f) | 6,026 ms (0 f) |
| sweep | cure | 432 ms (30 f) | 424 ms (0 f) |
| d4800 | base | 6,026 ms (29 f) | 6,028 ms (0 f) |
| d4800 | cure | 2,468 ms (30 f) | 2,478 ms (0 f) |
| rest 8 s | base / cure | open / open | open / open |
| focus 3 s | base | 6,028 ms | 6,020 ms |
| focus 3 s | cure | 1,560 ms | 1,569 ms |
| escape | base | 25 ms (31 f) | 28 ms (0 f) |
| escape | cure | 26 ms (30 f) | 30 ms (0 f) |
| outside | base | 21 ms (30 f) | 25 ms (0 f) |
| outside | cure | 27 ms (30 f) | 32 ms (0 f) |
| kbreturn (B1) | base | 6,834 ms | 6,836 ms |
| kbreturn (B1) | cure | 1,667 ms | 1,636 ms |

So the build's witnesses bite and hold as it reports, in both engines, light and dark, with and without Reduce Motion, on the moved head too: a sweep folds about 410 to 450 ms after the leave (base 6 s); 4.8 s inside, about 2.42 to 2.48 s; 3 s of focus, about 1.52 to 1.59 s; a resting pointer holds; Escape and an outside press fold at once through the same morph on both trees. Under Reduce Motion the fold still lands in one frame on both trees. That is 11.2.0's reduced fold, which GM-12's fade replaces, and this patch does not touch it.

### Blocking

**B1. The release path folds a dock out from under keyboard focus, now within half the dwell.** `release()` starts `linger()` as soon as the last hold lets go on an open hover dock. It does so whether focus is still in the dock or not, and nothing checks focus when the timer fires (only `pointerRests()`). A pointer resting on the dock holds it open. Focus resting in it does not. 11.2.0 had the same gap but waited the grace and then the window (6.8 s). The cure waits half the dwell, from 400 ms. The README's rule is "Once the pointer and focus have left a collapsible dock, it waits…", and the CHANGELOG starts "When the pointer and focus leave a dock that folds…". In this path focus never left.

- Witness `kbreturn` (tables above): Tab onto the dock, arrow to the Popover's control, Enter opens the panel, focus to its Back button, 3 s, Enter on Back. Back's handler shuts the panel and puts focus back on the control in the same task. That is atlas's `closePanel` order on Escape (`PlateDock.vue` on `u/o45-atlas`): `open.value = false; … control.focus()`, with its `keepOpen`/`release` watcher running after. Base folds at 6.82 to 6.84 s and the cure at 1.54 to 1.67 s, both with `document.activeElement` on the control inside the dock (`dock:Share` at the fold), in both engines, light and dark, full and reduced.
- Unit (my file, both trees): focus opens a hover dock, 1 s, `keepOpen()`, 1 s, `release()` with no focusout. The base is open 3 s later and the cure has folded.
- The scope. With glass's own Popover the hold lets go before reka returns focus, and the returned focus's `focusin` clears the wait. Cells `panel` (mouse) and `kbpanel` (keyboard, Chromium) are open 9 s after Done on both trees, so glass's own flows are spared. The fault needs a consumer that puts focus back before it releases. Atlas's panels do: its comment expects "the tray's next Escape then folds it", and on the cure the tray folds itself about 1.5 s after the first. value.js and daraksha also drive `keepOpen`/`release` themselves. Atlas's own line (`bd82a5425`) has the same gap, but the base gave 6.8 s and the cure cuts that to as little as 0.4 s, so this row makes it worse.
- Cure, either of two, at the root and small. (a) Treat focus as a resting pointer is treated: when the timer fires, focus in the dock or its own portal folds nothing, and the focus leaving (`onFocusOut`) starts the wait. (b) `release()` with focus inside keeps 11.2.0's grace and window. Prefer (a): it is one rule for pointer and focus, it matches the README sentence as written, and it is what atlas's panel comment assumes. Read focus from `document.activeElement` (`rootEl.contains(…) || isTeleportedTarget(…, dockId)`), never from the `focusInside` flag, because of N1: with the flag, a stuck `true` would hold a dock open with no end. Add the unit above, green, and re-read `kbreturn`.

**B2. SITES, atlas, the "Options and Download panels" bullet is wrong for a mouse.** Atlas pins the tray on any press inside it (`onPressInside` on `@pointerdown.capture`, `PlateDock.vue` lines 146 to 162 and 448 on `u/o45-atlas`; only Table, Enlarge and a dial are exempt) and lets that pin go only when the tray folds. A panel opened by a click therefore closes into a pinned tray, and no wait starts, before the cure or after it. The bullet's "Today it waits 0.8 s and then six seconds" is true only for a panel opened from the keyboard. There, the cure folds the tray about half the time focus spent in it after the panel's Escape, with focus on the panel's control, before the second Escape atlas expects (B1). Rewrite the bullet once B1 is settled: say a click pins the tray, as now, and say what a keyboard reader sees.

### Not blocking, to fix in the same pass

**N1. `focusInside` sticks after focus leaves through the dock's own portal.** `onFocusOut` treats focus moving into the dock's portal as staying, which is right. But when focus then leaves the portal for the page (a Tab out of a menu, a click on the page, or the portal unmounting with focus in it), the event never passes through the dock's root, so `focusInside` stays `true` until focus next enters and leaves the root itself. Every later opening then counts wall time as dwell, holds included, which contradicts ROOT's "A hold is not dwell". Unit, cure tree: focus enters the dock, moves to its portal, leaves the portal for the page, `collapse()`; then a hover opens it, `keepOpen()`, the pointer leaves at once, `release()` 10 s on. It folds **5,000 ms** after the release. The same scene with focus leaving straight from the root folds at 400 ms. It errs long, never short, and never past six seconds. Reading focus from `document.activeElement` at each tally removes it, and the same read serves B1.

**N2. `armedMs` goes stale on the release grace.** `release()` sets its 800 ms grace timer without `scheduleCollapse`, so `armedMs` keeps the last wait scheduled, which can be a 400 ms linger from an earlier opening. A touch press inside during that grace re-arms the stale value. Unit, both trees: an opening that lingered 400 ms and folded; `expand()` with no pointer or focus (a bloom); `keepOpen()`; `release()`; a touch `pointerdown` inside 300 ms into the grace. The cure has folded 1.5 s after the press. The base is open (it re-arms six seconds). That is the fold under a finger the press re-arm exists to stop, on a narrow path. One-line cure: re-arm with the default (`scheduleCollapse()`, which is `linger() ?? idleWindow`) and drop `armedMs`. A dock mounted open that a finger pans has no dwell, so it still gets six seconds, which is the case the build's comment names.

**N3. The linger-path rest guard has no unit.** ROOT's table cites `rest-holds` (4 cases) for "a pointer resting on the dock holds it open". Those cases pass `collapseDelay: 1000`, so on the cure they run the fixed-wait path, not the linger. The browser `rest` cell schedules no timer at all (the enter clears it). The guard does hold on the linger path. My unit: enter, `expand()`, 2 s, `keepOpen()`, `release()` under a resting pointer, 8 s: open; the leave folds it. Add that case to `GlassDock.linger.test.ts`.

**N4. SITES, small facts.** Gaggle's `origin/master` (`648b2b05`, 2026-05-03) has no `GlassDock`. The views dock the note describes is on `origin/host-wk10` and `origin/tranche-c` (glass pinned at 11.0.0), so say which branch. The tracker has three docks set never to fold (NavDock's two and FilterDock), not "both". Home Assistant's `origin/master` is `a820751bb` (2026-07-05). The note matches its local `master` (`frontend/src/tiles/dock_fold.ts`, `IDLE = 6000`, one hold while mounted), so name that source in ROOT. The invitation's dock as described is on `~/Programming/wedding`'s `refine` branch (glass 11.1.3). That repo's `master` dock is not a GlassDock.

### Notes for the orchestrator

- **The ceiling.** The build took six seconds in place of the brief's 2.4 s and said why (O-306: the owner called 3.6 s after use too short). The brief allowed exactly that, and I find the reasoning sound. Two facts bear on the ruling. Atlas's live figure dock tells its reader the fold will be "the half-dwell fold, 400 to 2,400 ms" (`PlateDock.vue` lines 12 to 15, `u/o45-atlas`). And atlas pins its tray on any press, so the figure dock lingers only after hover or focus alone, where twelve seconds is rare. The atlas note owns the difference and asks. If the ruling is 2.4 s, the switch is the one token ROOT names, plus the unit expectations past 4.8 s.
- **The CHANGELOG line** names `DOCK_COLLAPSE_DELAY_MS`, which no package entry exports, so a consumer cannot read it. "now the longest wait, six seconds" says the same thing without the name. Change the line too if B1 takes (a).
- **Not run, by the build or by me:** the `tests-visual` release specs (I read the two that name the window, `m3 O-176` and `m3 O-159`; both still hold by reading), Safari, devices, touch in an engine, and the consumers' own pages. The browser cells ran without GM-12, which lands before this row. GM-12 changes no timing, so the times carry, and the reduced fold on the stack would be its fade, which I did not read.

### The witnesses, for the next round

The page is the build's `tools/slim/mounts/linger.vue` with one more seat inside `GlassDock`:

```vue
<Popover v-model:open="open" keep-dock-open>
    <PopoverTrigger as-child><DockControl type="button" aria-label="Share">S</DockControl></PopoverTrigger>
    <PopoverContent side="top" data-testid="panel">
        <button id="done" type="button" @click="done">Done</button>
        <button id="back" type="button" @click="back">Back</button>
    </PopoverContent>
</Popover>
```

Here `done()` marks the time and sets `open = false`. `back()` marks the time, sets `open = false`, then focuses `[data-testid=dock] [aria-label=Share]` in the same task (atlas's order). Cell `kbreturn`: focus `#before`, Tab (the dock opens on focus), ArrowRight until Share, Enter, `page.focus("#back")` (WebKit's default Tab skips buttons), 3 s, Enter; read the first fold after the mark. Cell `panel`: hover the dock open, 500 ms, click Share, move onto the panel, 6 s, click Done.

The units, in `tests/critic/linger-edges.test.ts` on each tree, use `GlassDock` with its exposed `keepOpen`/`release`/`collapse`/`expand`, or `useDockState` on a bare host with `(hover: hover)` and `:hover` set by hand, as `GlassDock.rest-holds.test.ts` does but with no `collapseDelay`. The scenes are the ones given under B1, N1, N2 and N3.

## Round 2 (critic: claude-opus-5-5, 2026-12-05, 01:18 to 01:54 by this Mac's clock)

**Verdict: holds after fixes.** Round 1's six items are cured as the record says, and every witness the brief names bites on the base and holds on the cure in both engines, light and dark, with and without Reduce Motion. Two items block.
- **B3.** An unheld dock that a hover opened never folds after a mouse closes an overlay of the dock's own with the pointer off the dock. This happens on both trees, but this row's README, CHANGELOG and SITES all say otherwise.
- **B4.** Atlas's rail now waits twice, and atlas's note says it follows the one rule.

The rule, its numbers as chosen, the stack, the semver and the writing hold.

### What I read and on what

- `release/11.2.0` read `7985347cf` at 01:18 (`v11.2.0-rc.4`; `~/Programming/.glass-release-1120` HEAD and the main checkout's ref agree). It has not moved since the build's three reads.
- `cure.patch` is `88a75ae8…48ab` (the sha LANDING gives), and every neighbouring patch matches LANDING's sha.
- Trees, each its own git root with `node_modules` a link (`tools/critic-r2/tree.sh`):
  - `trees/c2b0`: `git archive 7985347cf` without `docs/`, then MB-08, then atlas-minor. Tree `ec6e49af`, as LANDING.
  - `trees/c2`: the same with the cure. It applies cleanly (7 files, +465 −84).
  - `trees/c2x`: `c2` with one line changed, to test a cure for B3 (below). It is never a patch to land.
- I read every file in the record folder and every hunk of the patch. I read the cured `useDockState.ts` in full, `GlassDock.vue`'s focus and fold hand-off, and atlas's rule (`bd82a5425`). I read INBOUND O-275, O-302, O-306 and O-350 and daraksha's measures.
- Consumers:
  - atlas's newest lines (`.u-build/o65-dock-atlas` at `3007a2f` and `rc4-atlas` at `baefb66`; `lv-atlas` does not exist, and atlas's `origin/master` is July's, pinned at glass 6.0.0);
  - daraksha, value.js, fourier and keyframes, each at `origin/master`.

### Round 1's items, read again

- **B1 (focus under the release).** Cured.
  - `kbreturn` is open 9 s after Back on the cure in both engines, and Escape then folds it in 10 to 22 ms. The base folds at 6,816 to 6,825 ms with focus on Share, showing a ring.
  - A new cell, `kbtabout`, does the return and then sends focus to the page. The cure folds 1,308 to 1,323 ms after the focusout, which is half the focus dwell. The base folds at 6,012 to 6,025 ms.
  - Mutations, each one line taken out of `c2` and the rule file run (`readings/critic-r2/mut-*.log`), each restored after with `git -C`:
    - without `focusRests()` at the timer, 3 cases fail;
    - without the `:focus-visible` test, 1 fails;
    - without the shadow walk, 1 fails;
    - without `pointerRests()`, 1 fails (the linger-path rest guard, N3).
- **B2 (atlas's panels).** The bullet now matches atlas's code: the press pin is `onPressInside` and `closePanel` returns focus on Escape (PlateDock.vue on `o65-dock-atlas`, lines 116 to 128 and 338 to 345).
- **N1 to N4.** Read and cured as the record says. The units for N1, N2 and N3 pass on the cure and fail on the base.
- **A regression I looked for and did not find.** I suspected focus left on the folded face after an Escape. Glass hands it to the summary with a ring, and if the summary keeps it, that focus would hold a dock a later hover opens. Cell `eschover`: Tab in, Escape, then hover the dock open and leave. Both engines drop the summary's focus to the body once the hover makes it inert, so the cure folds by the dwell: 514 to 533 ms in both engines, light and dark, against 6,012 to 6,028 on the base.

### What holds, read again independently

- **Units** (`tools/critic-r2/units.sh`: the dock folder, the build's 18 neighbours less drive-tokens, and `tests/public-surface.spec.ts`, which the build's list leaves out):
  - cure: 55 files, 597 passed, 2 expected fails, 1 skipped, and 7 failed;
  - base, with the rule file copied in: 584 passed and 22 failed. Those 22 are 15 of the rule file's 17 cases (the 2 kept rules pass, as ROOT says) and the same 7.
  - The 7 are all `public-surface.spec.ts` cases that need a built `dist/` or the committed roster, and they fail on both trees alike.
- **Types.** `vue-tsc --noEmit -p tsconfig.src.json` on the cure: clean.
- **Browser** (`tools/critic-r2/probe.mjs`). It is the build's r2 probe and page with five more cells: `eschover`, `panellong`, `kbtabout`, `menupick` and `railsim`. `menupick` and `railsim` run on a second page, `slim-menu/`, which is the witness dock with a DropdownMenu that holds the dock through `keepOpen`/`release` (fourier's recipe) and the dock's hold exposed for `railsim`. The probe launches one browser per run and opens one context per cell. Chromium runs through `guarded`, WebKit through `guarded --exclusive webkit`.

#### chromium 149.0.7827.55

| cell | dark, full: base / cure (/ probe) | dark, reduce: base / cure (/ probe) | light, full: base / cure (/ probe) |
| --- | --- | --- | --- |
| sweep | – | 6,013 ms (0 f) / 413 ms (0 f) | 6,012 ms (30 f) / 412 ms (30 f) / 410 ms (30 f) |
| d4800 | – | 6,016 ms (0 f) / 2,432 ms (0 f) | 6,011 ms (30 f) / 2,429 ms (30 f) / 2,426 ms (30 f) |
| rest | – | open at 8 s / open at 8 s | open at 8 s / open at 8 s / open at 8 s |
| focus | – | 6,013 ms / 1,532 ms | 6,011 ms / 1,529 ms / 1,530 ms |
| escape | – | 10 ms (0 f) / 16 ms (0 f) | 12 ms (30 f) / 10 ms (30 f) / 11 ms (30 f) |
| outside | – | 10 ms (0 f) / 14 ms (0 f) | 10 ms (30 f) / 11 ms (30 f) / 10 ms (30 f) |
| kbreturn | – | 6,816 ms / open at 9 s, Esc 15 ms | 6,817 ms / open at 9 s, Esc 12 ms / open at 9 s, Esc 10 ms |
| clickleave | – | 6,013 ms / 414 ms | 6,010 ms / 411 ms / 412 ms |
| eschover | – | 6,012 ms / 521 ms | 6,012 ms / 514 ms / 518 ms |
| kbtabout | – | 6,015 ms / 1,308 ms | 6,012 ms / 1,315 ms / 1,308 ms |
| panellong | – | – | open at 15 s / open at 15 s / 413 ms |
| menupick | open at 15 s / open at 15 s / 413 ms | – | open at 15 s / open at 15 s / 412 ms |
| railsim | 8,864 ms (rail lets go at 2,050) / 4,069 ms (rail lets go at 2,044) / 4,081 ms (rail lets go at 2,052) | – | 8,861 ms (rail lets go at 2,049) / 4,070 ms (rail lets go at 2,048) / 4,079 ms (rail lets go at 2,049) |

#### webkit 26.5

| cell | dark, reduce: base / cure (/ probe) | light, full: base / cure (/ probe) |
| --- | --- | --- |
| sweep | 6,022 ms (0 f) / 429 ms (0 f) | 6,016 ms (14 f) / 414 ms (15 f) / 417 ms (15 f) |
| d4800 | 6,025 ms (0 f) / 2,429 ms (0 f) | 6,013 ms (14 f) / 2,421 ms (15 f) |
| rest | open at 8 s / open at 8 s | open at 8 s / open at 8 s |
| focus | 6,017 ms / 1,540 ms | 6,017 ms / 1,520 ms / 1,533 ms |
| escape | 20 ms (0 f) / 23 ms (0 f) | 16 ms (15 f) / 15 ms (14 f) |
| outside | 20 ms (0 f) / 20 ms (0 f) | 15 ms (15 f) / 11 ms (15 f) |
| kbreturn | 6,825 ms / open at 9 s, Esc 22 ms | 6,820 ms / open at 9 s, Esc 14 ms / open at 9 s, Esc 14 ms |
| clickleave | 6,023 ms / 422 ms | 6,014 ms / 416 ms / 416 ms |
| eschover | 6,028 ms / 533 ms | 6,017 ms / 522 ms |
| kbtabout | 6,025 ms / 1,323 ms | 6,015 ms / 1,312 ms / 1,343 ms |
| panellong | – | open at 15 s / open at 15 s / 414 ms |
| menupick | – | open at 15 s / open at 15 s / 416 ms |
| railsim | – | 8,851 ms (rail lets go at 2,035) / 4,061 ms (rail lets go at 2,037) / 4,058 ms (rail lets go at 2,039) |

How to read the tables:
- An entry is "base / cure", and a third value is the probe tree `c2x` (B3's line).
- Each time runs from the event to the class change that starts the fold. `(n f)` counts the fold's in-between frames in its first 1.2 s.
- `panellong` and `menupick` stop reading at 15 s. `railsim` also gives the time from the leave to the rail letting go of its hold.

What they show:
- Every cell the brief names bites on the base and holds on the cure in both engines, light and dark.
- The fold is the same eased morph on both trees: 30 in-between frames in Chromium and 14 to 15 in WebKit.
- Under Reduce Motion:
  - the wait is the same within about 20 ms;
  - the fold lands in one frame on both trees. That is 11.2.0's reduced fold, which GM-12's fade replaces, and this row does not touch it.

- **Stack** (a scratch tree, since deleted). Both trees match LANDING:
  - rc.5's order (MB-08, GM-12, M-26 whole, atlas-minor, the cure) gives tree `9fcef37b`, and the cure first then GM-12 and M-26 gives the same tree;
  - with the touch-press row and G-1 on top it gives `d9bfaa6d`.
  - The cure applies on MB-08 alone, on MB-08 with GM-12, and on MB-08 with GM-12 and M-26. GM-12 and M-26 apply after the cure, and the touch-press row and G-1 apply before it and after it.
  - One line of LANDING's table is wrong, and it does not matter. "On rc.5's order with the cure, both the cure and GM-12 reverse" holds only with M-26's two shared files. With M-26 whole, GM-12 does not reverse (`dockMorphMeasure.ts:121`, where M-26 sits on it). The cure and M-26 do reverse.
  - M-26's `seatAct` hunk merges as LANDING says. Its comment "takes the idle window" is stale under the cure, as LANDING flags.
- **Semver.** `package.json` has 70 entries. The only wildcard is `./fonts/*`, `./dock` maps to `dist/dock.js`, and the dock barrel never re-exports `constants.ts`. So `DOCK_COLLAPSE_DELAY_MS` and `dockLinger` are on no entry. No public name is added or removed.
- **Writing law.** `rg -P -i -f register-lint.pattern` finds 0 hits in ROOT.md, LANDING.md, SITES.md and cure.patch. The added src lines carry no ids. The notes are signed "Thanks,\nMike".

### Blocking

**B3. An unheld dock that a hover opened never folds once a mouse closes an overlay of its own with the pointer off the dock.**

How it reads:
- Cell `panellong`, on the build's own Popover seat (`keep-dock-open`): hover the dock open, click Share, move onto the panel, wait 2 s, click Done, then move about the page without crossing the dock. Both trees are open 15 s after Done, in both engines, with focus on Share and no ring.
- Cell `menupick`, on fourier's recipe (a DropdownMenu that holds the dock through `keepOpen`/`release`): hover open, open Sections, rest 2 s on an item, click it. Both trees are open 15 s after the pick, in Chromium (light and dark) and in WebKit, with focus on Sections and no ring.

Why it happens:
- `release()` starts the linger. Then reka returns focus to the trigger, and `onFocusIn` clears any wait for any focus (`useDockState.ts:865` on the cure).
- Nothing starts it again. The pointer is already off the dock, so no leave comes.
- ROOT's table lists this as kept (`panel`), and it is 11.2.0's behaviour.

Why it blocks: it is the very dock this row's rule is about, unheld, hover-opened, with the pointer and keyboard focus gone. Every outward text the row writes says the dock folds:
- **README.** "Once the pointer and focus have left a collapsible dock, it waits half the time … then folds." Focus holds only when it "shows a ring".
- **CHANGELOG.** "The focus a click leaves on a button doesn't hold it", and "When the last hold … lets go with the pointer and focus gone, the wait starts then". In fact the focus reka hands back, with no ring, holds the dock for good.
- **SITES, fourier.** "After a while in the dock's selects it waits longer, up to 6 s." That is wrong twice:
  - the pointer's time in a menu or select is not dwell, because the leave into a portal stops the tally (atlas's line counts it the same way);
  - after a mouse pick off the dock, the dock waits for the next press outside.
- **SITES, value.js.** "A reader who spends a while in a menu gets the longer wait when they leave." That holds only from the keyboard.
- **The cure itself** already rules at the timer that focus without a ring holds nothing (`focusRests`). `onFocusIn` is the one place left that treats every focus as holding.

Cure: one line at the root, in `onFocusIn`. Clear the wait only for a focus that rests or one the pointer brought: `if (pointerInside || focusRests()) clearTimer();`.
- Tree `c2x` carries this line. There, `panellong` folds 413 ms (Chromium) and 414 ms (WebKit) after Done and `menupick` 412 to 416 ms.
- Every other cell reads as on `c2` (tables above), and the dock folder passes (36 files, 339 tests).
- Two limits:
  - It does not reach a menu that takes no hold, because no wait is running when the pick lands. The README should say so.
  - The fold after Done is short (about 400 ms here), because the pointer's time on the panel is not dwell. If that reads as abrupt, counting pointer time in the dock's own portals is a ruling for the orchestrator. It needs the leave into a portal to keep the tally running, and an edge to stop it when the overlay closes.
- If the orchestrator keeps 11.2.0's behaviour instead, the README, the CHANGELOG line and the fourier and value.js notes must say what happens: after an overlay closed by a mouse off the dock, the dock stays open until the next press outside or the next pass over it.

**B4. Atlas's rail now waits twice, and atlas's note says it follows the one rule.**

How the rail works:
- It runs its own dwell linger: `Dock.vue` lines 207 to 230 on `o65-dock-atlas`, the same on `rc4-atlas` and `dp2-atlas`. The linger is `useLinger.ts`, clamp(0.5 × dwell, 400 ms, 2.4 s), marked "atlas-side until glass carries it".
- Meanwhile it holds glass's dock through the bloom intent (`useDockCollapse.ts` lines 96 to 103: `keepOpen()` while the bloom or the portal holds).
- When its linger lapses, it drops the intent, which calls glass's `release()`.

What changes: on the cure, that release starts glass's own linger of the same dwell. The build's unit "the last hold's release, with the pointer gone, starts the linger of its dwell" is this path.
- Cell `railsim` puts atlas's rail logic over the witness dock and rests 4 s inside. The rail lets go about 2,040 ms after the leave on every tree. The cure then folds at 4,061 to 4,070 ms and the base at 8,851 to 8,864 ms, in Chromium (light and dark) and in WebKit.
- So the rail folds after about the whole dwell, up to 8.4 s after 12 s inside. On rc.3 it took atlas's linger and then 6.8 s.

The fix: the note says the rail "follows the same rule … waits by its dwell". It should say instead that the two waits add, and that taking out the rail's own linger, now that glass carries it, leaves glass's one wait.

### Not blocking

**N5. The shadow walk goes past the dock's own tree.**
- `focusRests()` walks `shadowRoot.activeElement` down to the deepest focused element, then asks `rootEl.contains(at)`.
- A control inside the dock that has a shadow root of its own (a web-component button) puts the deepest element in that control's tree. `contains` does not cross into it, so focus there holds nothing.
- Fix: stop the walk at the first element the root contains, or test containment at each level, and read `:focus-visible` on the deepest element.
- No glass control has a shadow root, and Home Assistant's dock keeps a hold while mounted, so no site meets this today.

**N6. A focus that leaves a portal for the page is noticed on the next re-armed wait, not when it leaves.**
- While keyboard focus rests in a menu of the dock's own, the wait re-arms every linger.
- Focus that then leaves the menu straight for the page (no `focusout` on the root) folds the dock on the next lapse: anywhere from 0 to one linger later, not one linger after it left.
- Until that lapse, the time counts as dwell.
- The fold is still eased, and the error is at most one linger either way. The unit for it reads only "within the longest wait". Say so in ROOT or leave it.

**N7. LANDING's stack table** says GM-12 reverses on rc.5's order with the cure. That holds with M-26's two shared files. With M-26 whole, GM-12 does not reverse (M-26 sits on its `dockMorphMeasure.ts:121`). The trees are as LANDING says.

### Notes for the orchestrator

- **The ceiling.** The build kept six seconds where the brief wrote 2.4 s, and said why (O-306). The brief allowed that, and round 1 accepted it. Three facts bear on a ruling:
  - Atlas launched this row because its figure dock stayed open about 6 s after the pointer left. On the cure, a reader who has worked 12 s or more in that dock still gets 6 s.
  - Atlas's own line and its plate dock's header promise 2.4 s.
  - O-306's "should be increased" was said of daraksha's site dock, under one fixed 3.6 s wait after every leave, before any dwell rule existed.
  The switch is one token, as ROOT says. It is the orchestrator's to rule. I do not block on it.
- **Not run, by me:**
  - the `tests-visual` specs. I read the ones that touch a fold:
    - 11.0.2's `hold`: a `keep-dock-open` Popover holds the dock past 7.5 s, and a hold stops the wait on both trees;
    - 10.1.5's `m3 O-176` (the mount window, unchanged) and `m3 O-159` (the README still names `(6000 ms)`);
    - the radius, static and hover harness docks are `collapse: false`.
  - Safari, devices and Firefox;
  - touch in an engine;
  - the consumers' own pages;
  - the bundle ratchet.
- **Atlas's live line.** The brief names `~/Programming/.u-build/lv-atlas`, which does not exist. Atlas's `origin/master` is July's, on glass 6.0.0. I read `o65-dock-atlas`, `rc4-atlas` and `dp2-atlas`, the newest three, and they agree on every line cited here.

### Trees

- `trees/c2stk`, the stack tree, was deleted at 01:40 once its readings were taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` (29 MB).
- `trees/c2b0`, `trees/c2` and `trees/c2x` remain, about 30 MB each.
  - At 01:54 the session's safety check refused their removal, and I did not retry it.
  - Their readings are all taken (`readings/critic-r2/`), so they are safe to delete. A deletion should be logged in DELETED.tsv; none is logged for them yet.
  - Each holds its built pages (`slim/`, `slim-dist/`, `slim-menu/`, `slim-menu-dist/`), and `c2b0` holds the copied rule file in `.critic/`.
- `tools/critic-r2/` remakes them:
  - `tree.sh 7985347cf` makes the base and the cure;
  - `c2x` is `c2` with the one `onFocusIn` line in B3;
  - `build-menu.sh` builds the menu page, and the build's `tools/r2/build.sh` builds the witness.
- `engine.sh`, `webkit-rest.sh`, `probe.mjs`, `md.py` and `table.py` read them. `mutate.sh` and `units.sh` run the unit checks.

## Round 3 (critic: claude-opus-5-5, 2026-12-05, 03:12 to 04:00 by this Mac's clock)

**Verdict: holds after fixes.** Round 2's items are cured as the record says. Every witness the brief names bites on the base and holds on the cure in both engines, light and dark, with and without Reduce Motion. Two items block. Both are faults this row adds or makes worse. Both reach glass's own overlays at their defaults, and each has a cure at the root of five or six lines, read in both engines on a probe tree.
- **B5.** After a mouse pick, a glass Select hands focus back to its trigger with a ring, and `focusRests` reads that as keyboard focus. A hover dock that a reader used only with the mouse then stays open after the pointer passes over it and leaves. The base folds it six seconds after that leave.
- **B6.** The gap fold happens at glass's default offset too. Suppose a no-hold DropdownMenu is open and the pointer leaves the dock onto the page beside it, then moves into the menu. The dock folds about 0.7 s after the leave and takes the menu with it before the pick. The base keeps both, and the pick lands. The record says only an offset wider than the dock's padding causes this.

### What I read and on what

- `release/11.2.0` read `90cb12268` at 03:12 (`~/Programming/.glass-release-1120` HEAD and the main checkout's ref; newest tag `v11.2.0-rc.4`). At 03:58 it read `544f552aa`, the shadow-root menu row (landed 03:44). That row changes no dock file, and `cure.patch` applies there. Every reading below ran on `90cb12268`.
- `cure.patch` is `7ab178e10142c847275a58cb44d2ba2ddad6b6a46b4d3b967ae6adb01df0903b`, the sha in LANDING. It applies cleanly and touches 8 files (+494 −88).
- Trees, each its own git root with `node_modules` a link (`tools/critic-r3/tree.sh`):
  - `k3b0`: `git archive 90cb12268` without `docs/`;
  - `k3`: the same with the cure;
  - `k3k`: `k3` with B5's probe cure, and `k3p`: `k3` with B6's probe cure (below). Neither is ever a patch to land;
  - `k3stk`, for the stack.
- I read every file in the record folder, every hunk of the patch, the cured `useDockState.ts` in full, rounds 1 and 2 of this file, and the round-3 driver's rulings.
- Consumers, read only: atlas's newest line (`.u-build/o65-maps-atlas` at `eb4e7cd`, 03:15, glass 11.2.0-rc.3), and value.js (`b447e4304`), keyframes (`fae4b7c4`), fourier (`8fa4188`) and daraksha (`2ae018b`) at `origin/master`. Also glass's own demo docks (`demo/stories/dock/*`, `demo/shell/*`).

### What holds, read again independently

- **Units** (vitest, two workers):
  - the rule file: 18 of 18 pass on the cure; on the base, with the file copied in, 16 fail and 2 pass, as ROOT says (`readings/critic-r3/unit-rule-k3.log`, `unit-rule-k3b0.log`);
  - the dock folder and the build's 18 neighbours (less drive-tokens) on the cure: 57 files, 542 passed, 2 expected fails, 1 skipped (`unit-dock-k3.log`). That is the build's 539 on `76414be25` plus the touch-press row's tests.
- **Types.** `vue-tsc --noEmit -p tsconfig.src.json` on the cure: clean.
- **Browser.** My page (`tools/critic-r3/slim/mounts/k3.vue`) is the build's round-3 witness with three more seats: a text field, Speed (a glass Select that takes no hold, as in glass's own transport story) and Scene (a glass Select that holds the dock while open, keyframes' recipe). The probe (`tools/critic-r3/probe.mjs`) launches one browser per run and opens one context per cell, both closed in a `finally`. It serves the build through `page.route` with no server. Chromium runs through `guarded`, WebKit through `guarded --exclusive webkit`. Each time runs from the event to the class change that starts the fold. In brackets: the fold's in-between width frames in its first 1.2 s, and under Reduce Motion the most animations running in the dock in any of those frames.

The brief's witnesses, base / cure:

| cell | Chromium 149, light, full | Chromium 149, dark, reduce | WebKit 26.5, light, full | WebKit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| sweep | 6,013 ms (31 f) / 414 ms (30 f) | 6,012 ms (0 f, 8 a) / 412 ms (0 f, 8 a) | 6,022 ms (14 f) / 418 ms (16 f) | 6,013 ms (0 f, 8 a) / 415 ms (0 f, 8 a) |
| d4800 | 6,012 ms / 2,436 ms | 6,011 ms / 2,436 ms | 6,022 ms / 2,431 ms | 6,017 ms / 2,430 ms |
| rest 8 s | – | open / open | – | open / open |
| focus 3 s | 6,012 ms / 1,531 ms | 6,014 ms / 1,525 ms | 6,020 ms / 1,539 ms | 6,013 ms / 1,536 ms |
| escape | 14 ms (31 f) / 11 ms (31 f) | 11 ms (0 f, 8 a) / 9 ms (0 f, 8 a) | 16 ms / 23 ms | 15 ms (0 f, 8 a) / 16 ms (0 f, 8 a) |
| outside | 12 ms / 11 ms | 11 ms (0 f, 9 a) / 9 ms (0 f, 9 a) | 20 ms / 19 ms | 19 ms (0 f, 9 a) / 19 ms (0 f, 9 a) |

- A sweep folds about 0.41 s after the leave, 4.8 s inside waits about 2.43 s, and 3 s of focus waits about 1.53 s. A resting pointer holds the dock, and Escape and a press outside fold it at once, in both engines, light and dark, with and without Reduce Motion.
- Under Reduce Motion the width lands in one frame on both trees, and 8 to 9 animations run in the dock during the fold. That is GM-12's fade, so the reduced fold is a fade on both trees, never a cut.
- A minute inside was not read again in a browser. The ceiling is six seconds, as ruled, and the unit "a minute inside lingers six seconds" passes.
- Round 2's items, read again on my page: `kbreturn` (open 9 s after Back, then Escape folds it in 10 ms in Chromium and 19 ms in WebKit; base 6,818 and 6,825 ms), `clickleave` (413 and 423 ms; base 6,011 and 6,019) and `menupick` (411 and 424 ms; base open at 15 s), light with full motion.
- **Stack** (`k3stk`; `readings/critic-r3/stk/`):
  - M-26 and GM-12 as landed read as LANDING says. On the head without M-26, or without only M-26's `useDockState.ts` hunks, the cure fails at `useDockState.ts:504`. GM-12 does not reverse on the head (`dockMorphMeasure.ts:121`). Under the cure, GM-12's README hunks reverse and M-26's state hunks do not.
  - The three rows in review were re-cut after LANDING was written (N10). As they stand, each applies before the cure and after it, and both orders give tree `66d950db`, with the cure and the run mark each reversing on it.
- **Semver.** `package.json` has 70 entries. `./dock` maps to `dist/dock.js`, and the dock barrel does not re-export `constants.ts`, so `DOCK_COLLAPSE_DELAY_MS` and `dockLinger` are on no entry. No public name is added or removed.
- **Writing law.** `rg -P -i -f register-lint.pattern` finds 0 hits in ROOT.md, LANDING.md, SITES.md and cure.patch. The added src lines carry no ids. The nine notes are signed "Thanks,\nMike".
- **Consumers' own menus** hold their docks, as ROOT says: fourier's Sections (`holdDockWhileOpen`), keyframes' Selects and surface menu (its popup mutex, `ChromeDock.vue:413`; `TransportDock.vue:387`) and its `MbabbMenu` (`useOptionalDockContext`), value.js's popup mutex (`Dock.vue:256`), daraksha's linger block and `dockHold.ts`, and atlas's rail lists (its portal claim). Atlas's figure dock pins on a press. No consumer meets B6 today. B5 reaches consumers, below.

### Blocking

**B5. A glass Select's returned focus holds a dock that the reader used only with the mouse.**

How it reads (`readings/critic-r3/*-sel.json`, `*-new-dr.json`, `*-smoke*.json`):
- After a mouse pick, glass's Select puts focus back on its trigger, and the trigger matches `:focus-visible`, in both engines (`ringAfterPick: true` on every tree). The focus inside the open listbox matches it too (`ringInMenu: true`). `focusRests()` takes that as keyboard focus.
- Cell `selpass`: hover the dock open, 1 s, click Speed (no hold), move to an item, 1.5 s, click it, move back over the dock, 1.5 s, leave. Cell `selheldpass` is the same with Scene (held). Base / cure / `k3k`:

| cell | Chromium, light, full | Chromium, dark, reduce | WebKit, light, full | WebKit, dark, reduce |
| --- | --- | --- | --- | --- |
| selpass | 6,013 ms / open at 12 s / 1,419 ms | 6,009 ms / open at 12 s / 1,414 ms | 6,018 ms / open at 12 s / 1,445 ms | 6,019 ms / open at 12 s / 1,438 ms |
| selheldpass | 6,010 ms / open at 12 s / 1,425 ms | – | 6,022 ms / open at 12 s / 1,433 ms | – |

- On the cure, focus is still on the Select's trigger, with a ring, 12 s after the leave. A press outside then folds the dock in 8 to 21 ms.
- `selheld` (the held Select, no pass): open 10 s after the pick on the base, the cure and `k3k`, in both engines. This is round 2's B3 for a Select. Round 3's `onFocusIn` line does not reach it, because the returned focus shows a ring.
- WebKit's `selpick`: after the pick, the pointer's path over the page crossed the dock. The base folds 6,192 ms after the pick, and the cure is open at 10 s.

Why it blocks:
- It is the fault class of round 2's B3, an unheld hover dock that does not fold after mouse use. This time it is worse than the base: the base folded six seconds after the pointer next left, and the cure waits for a press outside or for focus to move.
- The record says otherwise. The README holds the dock for "keyboard focus (focus that shows a ring)". The CHANGELOG says the focus "a menu or popover hands back after a mouse closed it" doesn't hold. And SITES tells keyframes and value.js their docks now fold after a mouse pick.
- It reaches sites today:
  - keyframes' chrome dock (the scene and controls Selects) and transport dock (the channel Select), all held and all glass Selects;
  - value.js's dock (`DockViewSelect`, a glass Select held through its mutex);
  - atlas's rail lists (`DockSectionSelect`, `DockDashboardSelectLive`, `DockSavedViewsLive`). These return focus to their trigger by default. Atlas's own bloom reads keyboard focus by a key (`holdsKeyboardFocus = keyed && …`, `Dock.vue:206`) and lets go, glass's `release()` starts the linger, and the ring re-arms it. That is by reading; I did not run atlas's page.
  - glass's own transport story (`demo/stories/dock/transport.stage.vue`, Speed, no hold).

The cure, at the root: read keyboard focus from the reader's last input, as atlas's rail and daraksha's linger block already do, in place of `:focus-visible`. `k3k` carries it (+6 −1 in `useDockState.ts`):
- a module flag `let keyed = false;` beside the pointer record;
- `keyed = false;` in the record's `pointerdown`;
- one more record entry, `["keydown", () => (keyed = true)]`;
- `focusRests()` asks `keyed &&` where it asked `at.matches(":focus-visible") &&`.

Escape counts as a key, so the atlas panel's case (B1 and B2) is kept.

What `k3k` reads:
- `selpass` and `selheldpass` fold by half the dwell (1,414 to 1,445 ms) in both engines;
- `kbreturn` holds (open at 9 s, then Escape folds it in 11 ms in Chromium and 22 ms in WebKit);
- `clickleave` folds at 413 and 418 ms, and `menupick` at 413 and 421 ms;
- `field` holds, because typing is keys.

The rule file's five focus cases stand in for the keyboard with `focus()` and happy-dom's `:focus-visible`. With the key read, each needs a `keydown` first (`k3k`: 13 pass, those 5 fail; `unit-rule-k3k.log`). Add a case for a pointer pick whose returned focus shows a ring: it holds nothing.

**B6. The gap fold happens at glass's default offset, on a path that leaves the dock beside the menu.**

How it reads:
- Cell `dogleg`:
  - hover the dock open, 1 s, click Views (a glass DropdownMenu, no hold, default 4 px offset; it opens below, 128 by 114 px, overlapping the 56 px dock's lower edge by 4 px);
  - move along the dock to 30 px left of the menu, then 24 px past the dock's lower edge onto the page, then right into "List";
  - rest 1.5 s, and pick if the menu is still there.
- Base / cure / `k3p`:

| | Chromium, light, full | Chromium, dark, reduce | WebKit, light, full | WebKit, dark, reduce |
| --- | --- | --- | --- | --- |
| base | menu open at the rest, pick lands | the same | the same | the same |
| cure | folds 698 ms after the leave, menu gone, no pick | 689 ms, no pick | 732 ms, no pick | 737 ms, no pick |
| `k3p` | menu open, pick lands, folded by 8 s | the same | the same | the same |

- `k3k` reads as the cure (695 and 728 ms), so B5's cure does not touch this.
- The base keeps the dock because the leave starts its six-second window, and the pick's returned focus clears that window (base `onFocusIn`).
- A Select reached along the same path holds on the cure (`seldogleg`, Chromium): its listbox focus shows a ring. Under B5's cure it would meet this as the menu does.

Why it blocks:
- ROOT says that at glass's default offset the leave goes straight into the menu, so the wait never starts. SITES tells sites that only "a side offset wider than the dock's own padding" meets it. In fact any path from the dock onto the page while a no-hold menu is open starts the wait, at any offset.
- Here the fold closes a menu under a reader moving to it, 0.7 s after the leave, where the base let the pick land.
- No consumer meets it today, since each of their menus holds its dock. Glass's DropdownMenu at its defaults does meet it, as does any site that adopts one in a hover dock.

The cure, at the root: at the timer, an open overlay of the dock's own holds it, as resting keyboard focus does. `k3p` carries it (+5 −1):
- `const portalOpen = () => !!dockId && !!globalThis.document?.querySelector(\`[data-glass-dock-owner="${dockId}"]\`);`
- the timer's `if (focusRests()) return scheduleCollapse();` becomes `if (focusRests() || portalOpen()) return scheduleCollapse();`.

It counts no pointer time on the portal, so ruling (b) stands. It holds while an overlay of the dock's own is open, as `keep-dock-open` does, and the dock folds within one linger after the overlay closes.

If the orchestrator rules against it, the README, SITES and the CHANGELOG line must say that at any offset, a path from the dock onto the page while a no-hold menu is open starts the wait, and the fold takes the menu.

### Not blocking, to fix in the same pass

**N8. The CHANGELOG line's last sentence** says "A dock that opens on a press … keep[s] the six-second window". A press opens a dock pinned, and a pinned dock has no window: it folds on a press outside, Escape or focus leaving. Only a press dock mounted open has the window, from mount. SITES' general bullet says this correctly; the CHANGELOG line should match it.

**N9. A field the reader typed in now holds the dock.** `field` (Chromium, light, full): hover open, click the text field, type, leave. The base folds 6,012 ms after the leave with focus in the field, and the cure is open at 12 s (also on `k3k`, since typing is keys). It is a change consumers will see, and the CHANGELOG names only keyboard focus. Name fields in the CHANGELOG and the README.

**N10. LANDING's stack table is stale on two rows.**
- The run mark was re-cut to `e99a0faa…` (03:27). It now touches `src/components/dock/README.md`, which the cure also changes; LANDING says "No shared file". Both orders still apply and give one tree.
- The shadow-root menu was re-cut to `b8400c52…` (03:16) and landed as `544f552aa` at 03:44. It shares no file with the cure.

Restate the base as `544f552aa`.

**N11. The B3 unit** stands in a returned focus with no ring. Glass's Select returns focus with one in both engines. B5's added case covers it.

### Notes for the orchestrator

- **Ruling (b) and B6.** The ruling deferred counting the pointer's time on a portal. B6's cure counts nothing: it holds while the dock's own overlay is open. The alternative cure is for glass's DropdownMenu and Select to take the dock's hold, as Popover's `keep-dock-open` does, which is wider than this row.
- **B5 and B6 together.** I read each probe cure alone and never both together. They change different lines: B5's changes the read in `focusRests()`, and B6's adds a check at the timer.
- **Not run, by me:**
  - Safari, devices and Firefox; touch in an engine;
  - the consumers' own pages (atlas's rail in B5 is by reading);
  - the `tests-visual` specs and the bundle ratchet;
  - a minute inside in a browser;
  - `rest` in light with full motion;
  - `selheld`, `selheldpass` and `field` in dark with Reduce Motion, and `field` in WebKit;
  - `k3k` and `k3p` over the brief's full matrix: each read only the cells named above.

### Trees

- Mine (`trees/k3b0`, `k3`, `k3k`, `k3p`, `k3stk`, 29 MB each, and `k3chk`, 1.3 MB, an archive of the dock folder at `544f552aa` for the apply check) were deleted between 03:58 and 03:59, once their readings were taken. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- The rounds-2 and -3 trees of the build and the round-2 critic (`c2`, `c2b0`, `c2x`, `r3`, `r3b0`, `r3x`, `r3stk`, `.r3stk-landed`, `.r3stk-jxuU`) are not mine and remain.
- `tools/critic-r3/` remakes mine. `tree.sh 90cb12268 <name> [patch]` makes a tree; `k3k` and `k3p` are `k3` with the edits above. `build.sh` builds the page, and `engine.sh` runs the probe. Readings are in `readings/critic-r3/`.

## Round 4 (critic: claude-opus-5-5, 2026-12-05 04:40 to 04:45, then 2026-12-05 23:26 to 2026-12-06 00:16 by this Mac's clock)

**Verdict: holds after fixes.** Round 3's B5 and B6 are cured as the record says. On `3c9481d29` every witness the brief names bites on the base and holds on the cure in both engines, light and dark, with and without Reduce Motion. Two items block:
- **B7.** A modifier pressed alone, such as Meta as the first key of a shortcut or an app switch, makes the focus a click left on a dock control count as the keyboard's. A hover dock the reader used with the mouse then stays open until their next press. The base folds it six seconds after the leave. Round 4's key read adds this; round 3's critique proposed that read without a filter. A cure of a few lines was read in both engines.
- **B8.** The record still lands the fold on rc.5, which was published without it. Its rule sentence also leaves out a common path that never folds on either tree: a pointer that leaves the dock across one of the dock's own hints.

The rule, the numbers as ruled, the stack, the semver and the writing hold.

### What I read and on what

- `release/11.2.0` read `3c9481d29` at 23:27 (rc.5's ten rows). At 23:45 it read `24cb192d1`: rc.5's version and CHANGELOG entry (`f13257fad`, 23:31) and its ratchet rebind (3178230 to 3233902). `git diff --quiet 3c9481d29 24cb192d1 -- src tests` passes, and the patch touches none of the four files those two commits change, so it applies there too. Every reading below ran on `3c9481d29`'s content. `v11.2.0-rc.5` was not yet tagged when I read the tags.
- `cure.patch` is `ef3d56a6d0ef378161e656598686280ec16f09e8bfabfc62548c869fb532a407`, the sha in LANDING. It applies cleanly (8 files, +550 −88).
- Trees, each its own git root with `node_modules` a link (`tools/critic-r4/tree.sh`):
  - `k4b0`: `git archive 3c9481d29` without `docs/`;
  - `k4`: the same with the cure. Its tree is `0c1855d6`, the full-stack tree LANDING gives, so LANDING's stack holds on the head as it stands;
  - `k4p`: `k4` with the two probe edits in `tools/critic-r4/probe-k4p.diff` (B7, and the hint line under B8). It is never a patch to land.
- I read every file in the record folder, every hunk of the patch, the round-4 lines of `useDockState.ts` in their context, the writers of the owner stamp (`_shared/overlay/participation.ts`, `outside.ts`, `TooltipContent.vue`, `SelectContent.vue`, `CommandList.vue`, `CommandDialog.vue`), the release specs that read the dock's wait (`release-10-1-5.spec.ts` `m3 O-176` and `m3 O-159`, `release-11-0-2.spec.ts` `hold`), INBOUND O-275, O-302 and O-306, and rounds 1 to 3 of this file.
- Consumers, read only: atlas's newest line (`.u-build/o65-maps-atlas` at `3c13a9b`, 04:19, glass 11.2.0-rc.3), and value.js (`b447e4304`), keyframes (`fae4b7c4`), fourier (`8fa4188`) and daraksha (`2ae018b`) at `origin/master`.

### Round 3's items, read again

- **B5 (a Select's ringed focus).** Cured. `selpass`: the base folds 6,008 to 6,015 ms after the leave. The cure folds 1,396 to 1,422 ms after it, half the dwell, with the Select's ringed focus still on its trigger (`ringAfterPick: true` on every tree and engine).
- **B6 (the gap fold).** Cured. `dogleg` on the cure: the menu stays open through the rest, the pick lands, and the dock folds 371 to 411 ms after the pick. The base keeps the dock open at 8 s.
- **N8 to N11.** They read as the record says. `field` holds on the cure in both engines, because typing is keys, and the README and the CHANGELOG line now name it.
- **Mutations** (`tools/critic-r4/mutate.sh`, each line taken out of `k4` and restored with `git -C`; `readings/critic-r4/mut-*.log`):
  - without `keyed &&` in `focusRests()`, 3 of the rule file's 20 cases fail;
  - without `|| portalOpen()` at the timer, 1 fails;
  - with `onFocusIn` clearing the wait for any focus, 1 fails.
  Each round-4 line is pinned by a case.

### What holds, read again independently

- **Units** (vitest, two workers):
  - the rule file on the cure: 20 of 20. On the base with the file copied in: 18 fail and 2 pass, as ROOT says (`unit-rule-k4.log`, `unit-rule-k4b0.log`);
  - the dock folder and the 18 neighbours, less drive-tokens, on the cure: 57 files, 547 passed, 2 expected fails, 1 skipped (`unit-dock-k4.log`). That is LANDING's full-stack figure.
- **Types.** `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cure and on `k4p`.
- **The 10.1.5 source check** (`m3 O-159`), replayed in node on the cure: the README's prop table matches `DockProps` (11 members), and the README names `(6000 ms)`. `m3 O-176` (the pointer at the screen's corner, a dock mounted open folding within 8 s) and 11.0.2's `hold` (a `keep-dock-open` Popover holding past 7.5 s) hold by reading. I did not run them.
- **Browser.** My page (`tools/critic-r4/slim/mounts/k4.vue`) is the build's round-4 witness inside a `TooltipProvider` (700 ms), with one more seat: Tip, a `DockControl` whose glass Tooltip opens above it. The page also counts the elements that carry the dock's owner stamp. The probe (`tools/critic-r4/probe.mjs`) is the build's, with five more cells:
  - `menunohold`: round 3's cell;
  - `modkey` and `cmdkey`: a mouse click on Bold, the leave, then Shift or Meta alone 150 ms later;
  - `tipexit`: rest on Tip until its hint shows, then leave straight up through the hint;
  - `tipleave`: the same, but leave downward, away from the hint.
  `dogleg` also gives the time from the pick to the fold. The probe launches one browser per run and opens one context per cell, each closed in a `finally`, and it serves the build through `page.route` with no server. Chromium ran through `guarded`, WebKit through `guarded --exclusive webkit`, one run at a time (`readings/critic-r4/matrix.log`, 23:38 to 00:04; the key cells 00:05 to 00:11). No run was refused or stopped.

The brief's witnesses, base / cure (each time runs from the event to the class change that starts the fold; in brackets, the fold's in-between width frames in its first 1.2 s, and under Reduce Motion the most animations running in the dock in any of those frames):

| cell | Chromium 149, light, full | Chromium 149, dark, reduce | WebKit 26.5, light, full | WebKit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| sweep | 6,014 ms (32 f) / 411 ms (31 f) | 6,009 ms (0 f, 8 a) / 407 ms (0 f, 8 a) | 6,015 ms (14 f) / 412 ms (15 f) | 6,012 ms (0 f, 8 a) / 412 ms (0 f, 8 a) |
| 4.8 s inside | 6,015 ms / 2,431 ms | 6,007 ms / 2,420 ms | 6,014 ms / 2,420 ms | 6,011 ms / 2,425 ms |
| a minute inside | 6,009 ms / 6,009 ms | – | – | – |
| rest 8 s | open / open | open / open | open / open | open / open |
| focus 3 s | 6,016 ms / 1,526 ms | 6,008 ms / 1,518 ms | 6,015 ms / 1,520 ms | 6,012 ms / 1,524 ms |
| Escape | 10 ms (31 f) / 10 ms (31 f) | 6 ms (0 f, 8 a) / 7 ms (0 f, 8 a) | 14 ms (15 f) / 13 ms (15 f) | 9 ms (0 f, 8 a) / 11 ms (0 f, 8 a) |
| outside press | 13 ms / 10 ms | 7 ms (0 f, 9 a) / 6 ms (0 f, 9 a) | 12 ms / 13 ms | 10 ms (0 f, 9 a) / 11 ms (0 f, 9 a) |
| `kbreturn` | 6,813 ms / open at 9 s, Esc 10 ms | 6,810 ms / open at 9 s, Esc 6 ms | 6,817 ms / open at 9 s, Esc 13 ms | 6,814 ms / open at 9 s, Esc 11 ms |
| `clickleave` | 6,013 ms / 411 ms | – | 6,014 ms / 413 ms | – |
| `menupick` | open at 15 s / 411 ms | – | open at 15 s / 414 ms | – |
| `tipleave` | 6,011 ms / 795 ms | – | 6,014 ms / 803 ms | – |

- A sweep folds about 0.41 s after the leave, 4.8 s inside waits about 2.42 s, a minute inside waits the ruled six seconds (as the base), and 3 s of focus waits about 1.52 s. A resting pointer holds the dock. Escape and a press outside fold it at once, through the same eased fold on both trees. All of this holds in both engines, light and dark.
- Under Reduce Motion the wait matches full motion within about 10 ms. The width lands in one frame and 8 to 9 animations run in the dock: GM-12's fade on both trees, never a cut.
- `tipleave`: an open hint at the leave adds nothing here. The hint has closed before the first lapse, so the fold is half the dwell (about 0.8 s), as ROOT says.
- `menunohold` is open 15 s after the pick on both trees in all four columns, as the record's residual says. A press outside then folds it in 6 to 14 ms.

### Blocking

**B7. A modifier pressed alone makes the focus a click left the keyboard's.**

How it reads (`readings/critic-r4/*-lf.json`, `*-dr.json`, `*-keys.json`):
- `cmdkey`: hover the dock open, click Bold with the mouse, leave, then press Meta alone 150 ms later. The base folds 6,008 to 6,013 ms after the leave in all four columns. The cure is open 12 s after the leave in all four, with focus still on Bold and no ring, and only a press outside folds it (6 to 13 ms).
- `modkey` (Shift alone, light): the same on both trees, base 6,012 and 6,013 ms, cure open at 12 s. Chromium draws a ring on Bold after a bare Shift; WebKit draws none.
- Playwright's WebKit leaves focus on a clicked button (`afterClick: dock:Bold`), as Chromium does. Safari does not focus a button on a click, so in Safari the case needs a field or a link.

Why it happens: the record's `keydown` entry sets `keyed` for any key. Meta, Control and Alt alone, and every shortcut (Cmd+Tab, Cmd+L, Cmd+S, Ctrl+Tab), are keys to it. Neither engine treats Meta as keyboard use: `ringAfterKey: false` in both.

Why it blocks:
- This row adds it, and it is worse than the base: open until the next press, where the base folded at six seconds. It is the class B3 and B5 blocked on, a hover dock the reader used with the mouse that does not fold by its wait.
- The record says otherwise:
  - the CHANGELOG line: "The focus a click leaves on a button doesn't hold it";
  - the source comment: "After a pointer's press it holds nothing";
  - SITES: "After a click it doesn't count".
- The path is ordinary. A reader clicks a dock control, moves to the page, and within the wait (0.4 to 6 s) switches app or uses a shortcut.

The cure, at the root, read on `k4p` (`tools/critic-r4/probe-k4p.diff`, first hunk): a bare modifier, or a key held with Meta, Control or Alt, is not the keyboard's:

```ts
    [
        "keydown",
        (e) => {
            const k = e as KeyboardEvent;
            const bare = k.key === "Shift" || k.key === "Control" || k.key === "Alt" || k.key === "Meta";
            if (!bare && !k.metaKey && !k.ctrlKey && !k.altKey) keyed = true;
        },
    ],
```

What `k4p` reads with it (Chromium / WebKit, light, full):
- `cmdkey` folds at 408 / 414 ms, and `modkey` at 409 / 414 ms.
- `kbreturn` holds 9 s, and Escape then folds it in 7 / 14 ms.
- `focus` folds at 1,522 / 1,518 ms, `escape` at 8 / 12 ms, and `field` holds.
- Shift+Tab still counts, because its key is Tab.
- Under a bare Shift in Chromium the dock folds with the ring showing on Bold, and its face takes focus with the ring, as after any fold from inside.
- Units: the rule file 20 of 20; the dock folder and neighbours, 547 passed, as on the cure (`unit-dock-k4p2.log`).
- My edge file (`tools/critic-r4/k4-edges.test.ts`): its Meta and Shift cases fail on the base (it folds at 6 s) and on the cure (it holds), and pass on `k4p` (`unit-edges-*.log`). Add both cases to the rule file.

A narrower first cut, which skipped only keys held with Meta, Control or Alt, read across the whole matrix on `k4p`: `cmdkey` 408 to 416 ms in all four columns. But it still held on a bare Shift in both engines, so the filter above also skips the bare modifier.

**B8. The record lands on rc.5, and its rule sentence leaves out the hint exit.**

1. **rc.5 is cut without the fold** (`f13257fad`, `24cb192d1`), so the fold lands for 11.2.0. Every outward text that names rc.5 must name the release the fold ships in and compare against rc.5:
   - SITES' title and its ten other "rc.5" mentions, including atlas's "I'll write when rc.5 is built";
   - the atlas rail bullet's "On rc.3 and rc.4", which should now include rc.5;
   - LANDING's heading "For the changelog (11.2.0-rc.5)".
   The landing commit also rebinds the ratchet from rc.5's 3233902.
2. **The hint exit never folds, on the base or the cure** (pre-existing). This is `tipexit`: rest on a control until its hint shows (glass's 700 ms default), then leave the dock across the hint. The hint sits 4 px off the control and overlaps the dock's edge, so the leave lands on a portal of the dock's own, and `onMouseLeave` returns without a wait. The hint then closes and unmounts when the pointer leaves it (`stampsAtEnd: 0`), and nothing starts the wait. Both trees are open 12 s after the leave in all four columns, and a press outside folds them in 6 to 12 ms.
   - The README's sentence "Once the pointer and focus have left a collapsible dock, it waits … then folds" names one exception, the no-hold menu, and SITES' general bullet names the same. The hint exit is a second case, and a common one.
   - Glass's own dock controls carry hints (`DockBackgroundToggle`, `DockLayerGroup`, and the demo's `SidebarDock`). So do keyframes' chrome and transport docks, daraksha's site, reader, head, name and portraits docks, value.js's color input, and atlas's rail (`DockHint`: hints to the right of the rail after 500 ms).
   - It is round 2's B3 in kind: an unheld, hover-opened dock with the pointer gone, and outward text that says it folds.
   The fix is one of these:
   - (a) Name it beside the menu case in the README, the CHANGELOG line and SITES' general bullet: a pointer that leaves the dock across a hint, or a no-hold menu, of its own leaves no wait running.
   - (b) Take `k4p`'s second hunk. It is one token in `onMouseLeave`: `if (isTeleportedTarget(e.relatedTarget, dockId)) return scheduleCollapse();`. Now that the timer reads `portalOpen()`, a leave onto a portal of the dock's own can start the wait as any leave does. The open portal then holds the dock as B6's does, and the dock folds within one wait of its close. This removes the menu residual as well, and with it the README's residual sentence and SITES' line about 11.3.0.
   What (b) reads on `k4p`:
   - `tipexit` folds 805 to 818 ms after the leave in all four columns, and `menunohold` 407 to 620 ms after the pick;
   - `sweep`, `focus`, `escape`, `kbreturn`, `clickleave`, `menupick` and `dogleg` read as on the cure;
   - the units are as on the cure, and my hint case fails on the base and the cure and passes on `k4p`.
   One change in WebKit: in `selpass` on `k4p`, the leave onto Speed's listbox now starts a wait, so the dock folds within one wait of the pick (it had folded 300 ms after it), before the pass. The pass reopens it and the leave folds it by its dwell (745 and 740 ms). In Chromium it reads as on the cure (1,407 and 1,400 ms).
   Choosing between (a) and (b) is the orchestrator's ruling. Either clears this item.

### Not blocking, to fix in the same pass

**N12. The fold after an overlay of its own closes** comes anywhere from the end of the overlay's exit to one wait later, because the timer re-arms a whole wait each time it finds the overlay open. `dogleg` folds 371 to 411 ms after the pick. ROOT says "within one linger of the close", which is right. The comment in `TooltipContent.vue` says a hint "must not pin the dock open". At the timer a mounted hint now restarts the wait (`portalOpen()` counts the stamp), so that comment should say the hint takes no hold but counts as open. `tipleave` shows no added delay.

**N13. A press dock and a persistent seat's overlay.**
- The CHANGELOG line says "A dock that opens on a press is unchanged". ROOT's table names one change: a press dock mounted open whose own overlay is open when its window lapses starts the window again. The CHANGELOG line should say so, or say that an overlay holds any dock while it is open.
- An overlay a `#persistent` control opened carries the stamp too, so it now holds an open dock until it closes. The base folded the dock under it at six seconds and left the overlay open. Nothing to change, but ROOT's list of what holds the dock should name it.

**N14. `keyed` outlives the last dock.** `watchPointer`'s teardown removes the listeners and forgets the pointer, but leaves `keyed`. After a route change it carries the old page's last press. Clear it beside `forgetPointer()` in the teardown.

### Notes for the orchestrator

- **B7's cure, B8's (b), and the record.** Both edits are in `tools/critic-r4/probe-k4p.diff`, read together on `k4p`. If (b) is taken, the README's residual sentence, ROOT's residual paragraph and table row, and SITES' "One case stays as today … planned for 11.3.0" lines go. The CHANGELOG line then says that a menu, select, hint or popover of its own keeps the dock open while it is open, and that the dock folds within one wait after it closes.
- **Not run, by me:**
  - Safari, devices and Firefox; touch in an engine;
  - the consumers' own pages;
  - the `tests-visual` specs, beyond the node replay of `m3 O-159`;
  - the bundle ratchet;
  - `railsim` and `panellong`, which round 4 does not touch;
  - B7's final filter beyond the key cells and the units (the narrower first cut read across the matrix).
- **Atlas's live line.** The brief names `~/Programming/.u-build/lv-atlas`, which does not exist. I read `o65-maps-atlas`, the newest by commit, still on glass 11.2.0-rc.3.

### Trees

- Mine (`trees/k4b0`, `k4` and `k4p`, 29 MB each) were deleted at 00:12, once their readings were taken. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- `trees/c2`, `c2b0` and `c2x` (round 2's critic, about 30 MB each) are not mine and remain.
- `tools/critic-r4/` remakes mine and reads them:
  - `tree.sh 3c9481d29 <name> [patch]` makes a tree; `k4p` is `k4` with `probe-k4p.diff`;
  - `build.sh` builds the page;
  - `engine.sh` and `matrix.sh` run the probe, and `table.py` prints its readings;
  - `units.sh`, `mutate.sh` and `edges.sh` run the units.
  Readings are in `readings/critic-r4/`.

## Round 5 (critic: claude-opus-5-5, 2026-12-06, 00:45 to 01:40 by this Mac's clock)

**Verdict: holds after fixes.** Round 4's B7 and B8 are cured as the record says, and N12 to N14 read as it says. On `24cb192d1` (rc.5 as tagged) every witness the brief names bites on the base and holds on the cure in both engines, light and dark, with and without Reduce Motion. One item blocks:
- **B9.** A hint counts as an open overlay of the dock's own (`portalOpen()`), and a glass hint opens on any focus its trigger takes that a press on that same trigger did not cause. That includes the focus a menu, select or popover hands back after a mouse pick or close. Where that trigger carries a hint, the dock never folds while the focus stays there. On one path the base folded it at six seconds, so the cure is worse than the base. Atlas's rail lists, fourier's About and keyframes' Editor surfaces have this shape, and the record tells each of them their dock now folds. A one-token cure at the root was read in both engines.

### What I read and on what

- `release/11.2.0` read `24cb192d1` at 00:46 and again at 01:38 (`~/Programming/.glass-release-1120` HEAD and the main checkout's ref). `v11.2.0-rc.5` is tagged on it.
- `cure.patch` is `60fbb71726577a3e6ed865222670d06536f12c1fb6dde8636548b78641cb7484`, the sha in LANDING, and byte for byte `tools/r5/cure-r5.patch`. It applies cleanly (9 files, +614 −92), and the cured tree is `604efcdd`, as LANDING says.
- Trees, each its own git root with `node_modules` a link (`tools/critic-r5/tree.sh`):
  - `k5b0`: `git archive 24cb192d1` without `docs/`;
  - `k5`: the same with the cure;
  - `k5h`: `k5` with the one token in `tools/critic-r5/probe-k5h.diff` (B9). It is never a patch to land;
  - `k5stk`, for the stack.
- I read every file in the record folder, every hunk of the patch, the cured `onMouseLeave`, `onFocusIn`, `focusRests`, `portalOpen` and `release` in context, and rounds 1 to 4 of this file. I also read glass's Tooltip family and `overlayContentAttrs` (`_shared/overlay/content.ts`), reka-ui 2.10.1's `TooltipTrigger`, `GlassDock.vue`'s focus hand-off on a fold, and the release spec's `m3 O-159`.
- Consumers, read only: atlas's newest line (`.u-build/o68-int1-atlas` at `f72b509`, 12-05 00:09, glass 11.2.0-rc.3; `lv-atlas` does not exist), and fourier (`8fa4188`), keyframes (`fae4b7c4`), value.js (`b447e4304`) and daraksha (`2ae018b`) at `origin/master`.

### Round 4's items, read again

- **B7 (a modifier alone).** Cured. `cmdkey` folds 408 to 414 ms after the leave and `modkey` 409 to 414 ms, in all four columns (base 6,007 to 6,017 ms). Mutations on `k5`, each line taken out, the rule file run, and the file restored with `git -C` (`readings/critic-r5/mut-*.log`):
  - without the bare check, only the Shift case fails;
  - without `!k.metaKey`, only Meta+S fails.
- **B8 (the release named, the hint exit).** SITES' title, the atlas lines and LANDING's changelog heading name 11.2.0. `tipexit` folds 803 to 826 ms after the leave in all four columns, where the base is open 12 s after it. `menunohold` folds 406 to 622 ms after the pick, where the base is open 15 s after it. Without the leave's `scheduleCollapse()`, only the new portal-leave case fails.
- **N12 to N14.** They read as the record says. Without `keyed = false` at the teardown, only the forgotten-key case fails. Without `|| portalOpen()` at the timer, 2 cases fail. Under B9's cure the N12 comment goes back to the base's.

### What holds, read again independently

- **Units** (vitest, two workers, through `guarded`):
  - The rule file is 25 of 25 on the cure. On the base, with the file copied in, 23 fail and 2 pass, as ROOT says.
  - The dock folder and the 18 neighbours, less drive-tokens, on the cure: 57 files, 552 passed, 2 expected fails, 1 skipped, LANDING's figure (`unit-dock-k5.log`).
- **Types.** `vue-tsc --noEmit -p tsconfig.src.json` on the cure is clean.
- **Stack** (`tools/critic-r5/stack.sh`, `readings/critic-r5/stack-24cb192d1.log`). Every line of LANDING's table reads as written:
  - the landed GM-12 and M-26 have the row files' patch ids;
  - the cure fails at `useDockState.ts:504` without M-26;
  - under the cure, GM-12's README hunks reverse and M-26's state and capsule-test hunks do not;
  - GM-12's README hunks out, then the cure, then those hunks back on top gives `604efcdd`;
  - the cure reverses on the cured head.
- **Semver.** `package.json` has 70 entries, and `./dock` is `dist/dock.js`. The dock barrel never re-exports `constants.ts`, so `DOCK_COLLAPSE_DELAY_MS` (still exported there, still 6000) and `dockLinger` are on no entry. No public name is added or removed.
- **Writing law.** `rg -P -i -f register-lint.pattern` finds 0 hits in ROOT.md, LANDING.md, SITES.md and cure.patch. The added src lines carry no ids, and the nine notes are signed "Thanks,\nMike" with no internal ids.
- **The release spec's source check** (`m3 O-159`) holds by reading: the README names `(6000 ms)` and the constant is 6000.
- **Browser.** My page (`tools/critic-r5/slim/mounts/k5.vue`) is the build's round-5 page (the round-4 critic's `k4.vue`) with three more seats for B9. The probe (`tools/critic-r5/probe.mjs`) is the build's, with four more cells. It launches one browser per run, opens one context per cell, closes each in a `finally`, and serves the build through `page.route` with no server. Chromium ran through `guarded` and WebKit through `guarded --exclusive webkit`, one run at a time (`readings/critic-r5/matrix.log`, 01:04 to 01:32; the hint runs 00:53 to 01:04 and 01:32 to 01:36). No run was refused or stopped.

The build's cells and `tipleave`, base / cure / `k5h` (each time runs from the event to the class change that starts the fold; in brackets, the fold's in-between width frames in its first 1.2 s, and under Reduce Motion the most animations running in the dock in any of those frames):

| cell | Chromium 149, light, full | Chromium 149, dark, reduce | WebKit 26.5, light, full | WebKit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| sweep | 6,010 ms (31 f) / 409 ms (31 f) / 410 ms (31 f) | 6,009 ms (0 f, 8 a) / 408 ms (0 f, 8 a) / 408 ms (0 f, 8 a) | 6,016 ms (15 f) / 417 ms (15 f) / 413 ms (16 f) | 6,013 ms (0 f, 8 a) / 413 ms (0 f, 8 a) |
| d4800 | 6,011 ms (31 f) / 2,423 ms (32 f) | 6,009 ms (0 f, 8 a) / 2,422 ms (0 f, 8 a) | 6,015 ms (15 f) / 2,419 ms (15 f) | 6,013 ms (0 f, 8 a) / 2,422 ms (0 f, 8 a) |
| rest 8 s | open / open | open / open | open / open | open / open |
| focus 3 s | 6,010 ms / 1,521 ms | 6,008 ms / 1,519 ms | 6,017 ms / 1,522 ms | 6,015 ms / 1,528 ms |
| escape | 8 ms (31 f) / 8 ms (32 f) / 8 ms (31 f) | 7 ms (0 f, 8 a) / 7 ms (0 f, 8 a) / 8 ms (0 f, 8 a) | 15 ms (15 f) / 16 ms (16 f) / 13 ms (16 f) | 11 ms (0 f, 8 a) / 12 ms (0 f, 8 a) |
| outside | 7 ms / 7 ms / 9 ms | 6 ms (0 f, 9 a) / 6 ms (0 f, 9 a) / 6 ms (0 f, 9 a) | 14 ms / 20 ms / 13 ms | 10 ms (0 f, 9 a) / 11 ms (0 f, 9 a) |
| kbreturn | 6,815 ms / open at 9 s, Esc 7 ms / open at 9 s, Esc 10 ms | 6,812 ms / open at 9 s, Esc 6 ms / open at 9 s, Esc 6 ms | 6,819 ms / open at 9 s, Esc 15 ms / open at 9 s, Esc 16 ms | 6,817 ms / open at 9 s, Esc 13 ms |
| clickleave | 6,012 ms / 408 ms | 6,009 ms / 408 ms | 6,014 ms / 414 ms | 6,012 ms / 415 ms |
| menupick | open at 15 s / 409 ms | open at 15 s / 409 ms | open at 15 s / 417 ms | open at 15 s / 415 ms |
| selpass | 6,010 ms / 1,402 ms / 1,412 ms | 6,009 ms / 1,401 ms / 1,396 ms | 6,018 ms / 745 ms / 746 ms | 6,016 ms / 740 ms |
| dogleg | open at 8 s / 390 ms after the pick / 394 ms | open at 8 s / 386 ms / 397 ms | open at 8 s / 383 ms / 380 ms | open at 8 s / 430 ms |
| field | 6,009 ms / open at 12 s, outside 8 ms | 6,008 ms / open at 12 s, outside 6 ms | 6,016 ms / open at 12 s, outside 14 ms | 6,014 ms / open at 12 s, outside 12 ms |
| menunohold | open at 15 s, outside 7 ms / 620 ms / 622 ms | open at 15 s, outside 6 ms / 620 ms / 621 ms | open at 15 s, outside 15 ms / 421 ms / 406 ms | open at 15 s, outside 14 ms / 420 ms |
| modkey | 6,010 ms / 410 ms | 6,007 ms / 409 ms | 6,016 ms / 414 ms | 6,017 ms / 412 ms |
| cmdkey | 6,012 ms / 410 ms | 6,009 ms / 408 ms | 6,013 ms / 414 ms | 6,013 ms / 413 ms |
| tipexit | open at 12 s, outside 8 ms / 808 ms / 804 ms | open at 12 s, outside 6 ms / 806 ms / 803 ms | open at 12 s, outside 17 ms / 818 ms / 818 ms | open at 12 s, outside 11 ms / 826 ms |
| tipleave | 6,008 ms / 793 ms / 784 ms | 6,009 ms / 788 ms / 788 ms | 6,020 ms / 804 ms / 804 ms | 6,013 ms / 809 ms |

- These match the build's table within about 10 ms in every cell, on a page with three more seats in the dock.
- A sweep folds about 0.41 s after the leave, 4.8 s inside waits about 2.42 s, and 3 s of focus waits about 1.52 s. A resting pointer holds the dock, and Escape and a press outside fold it at once through the same eased fold on both trees. All of this holds in both engines, light and dark.
- Under Reduce Motion the wait matches full motion within about 10 ms. The width lands in one frame and 8 to 9 animations run in the dock: GM-12's fade on both trees, never a cut.
- `selpass` in WebKit, light and dark, takes the path ROOT describes. The dock folds within one wait of the pick, the pass reopens it, and the leave folds it by the pass's dwell (740 and 745 ms). In Chromium it folds by half the whole dwell (1,401 and 1,402 ms). Both follow the rule.
- A minute inside was not read again in a browser. The ruled six seconds is pinned by the rule file and read at 6,009 ms by round 4.

### Blocking

**B9. A hint that a returned focus opened holds the dock open for as long as that focus stays.**

How it reads:
- My page adds three seats whose overlay trigger sits inside a glass Tooltip, each in the shape a site uses:
  - Info, a `keep-dock-open` Popover whose hint is off while it is open (fourier's About);
  - Surf, a DropdownMenu held through `keepOpen`/`release`, hint always on (keyframes' Editor surfaces);
  - Rate, a Select that takes no hold, hint off while open, its list anchored to the trigger (atlas's Dashboards and Saved views).
- The cells:
  - `infodone`: hover the dock open, 1 s, click Info, move onto its panel, 2 s, click Done, then move about the page off the dock.
  - `surfpick` and `ratepick`: the same, picking an item.
  - `ratepass`: pick from Rate, then move to Bold, rest 1.5 s, and leave straight down, never crossing Rate.
- In every engine and column, on both trees, focus is back on the trigger after the close or pick, and its hint is open (`hintAfterClose: true`, one stamped element).

Base / cure / `k5h`:

| cell | Chromium 149, light, full | Chromium 149, dark, reduce | WebKit 26.5, light, full | WebKit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| infodone | open at 15 s / open at 15 s / 660 ms | open at 15 s / open at 15 s / 658 ms | open at 15 s / open at 15 s / 673 ms | open at 15 s / open at 15 s |
| surfpick | open at 15 s / open at 15 s / 656 ms | open at 15 s / open at 15 s / 658 ms | open at 15 s / open at 15 s / 667 ms | – |
| ratepick | open at 15 s / open at 15 s / 385 ms | open at 15 s / open at 15 s / 382 ms | open at 15 s / open at 15 s / 335 ms | – |
| ratepass | 6,011 ms / open at 12 s / 588 ms | 6,010 ms / open at 12 s / 1,416 ms | 6,020 ms / open at 12 s / 1,999 ms | 6,015 ms / open at 12 s |

- `infodone` runs from Done, `surfpick` and `ratepick` from the pick, and `ratepass` from the leave. Wherever the cure is open, the hint is still standing at the end, and a press outside then folds the dock in 7 to 22 ms. A second WebKit light run gave `k5h` 682, 666, 344 and 1,987 ms (`webkit-hint-lf.json`).
- On `k5h`, `ratepass` folds anywhere from 588 to 1,999 ms after the leave, depending on whether the dock folded after the pick and the pass reopened it (as in `selpass`).
- Unit (`tools/critic-r5/k5-hint.test.ts`): a hint stamped with the dock's owner and `data-reveal="tooltip"` is mounted at the leave. The base folds by 6,050 ms, and the cure is open at 6,050 ms (`unit-hint-*.log`).

Why it happens:
- reka-ui's `TooltipTrigger` opens on focus unless its own press is down: `if (isPointerDown.value) return; if (ignoreNonKeyboardFocus && !:focus-visible) return; onOpen()`. Glass's Tooltip and provider leave `ignoreNonKeyboardFocus` at false. In any case, the focus a Select or menu returns after a pick shows a ring in both engines.
- The hint closes on blur, on a press on its trigger, on the pointer leaving its trigger, on Escape and on a press outside. None of these comes while the reader's pointer is elsewhere.
- The hint carries the owner stamp, so at each lapse `portalOpen()` starts the wait again. Round 4 added `portalOpen()`, and round 5's leave onto a portal leans on it.

Why it blocks:
- **It is worse than the base on `ratepass`, in both engines.** The base folds six seconds after the leave, and the cure never does.
- **Atlas's rail meets it, by reading.** `Dock.vue` (lines 636 to 646) seats `DockDashboardSelect` and `DockSavedViews` with `hint="right"`. Each list's trigger sits in `DockHint`, a glass Tooltip that is off while the list is open, and `returnFocus` defaults to true, so a mouse pick puts focus back on the trigger and opens the hint.
  - When atlas's bloom lets go, the base waits a grace and six seconds and folds, because its timer reads no portal.
  - The cure starts the linger, and `portalOpen()` then restarts it for as long as the hint stands.
  - So the rail and the hint stay up until the reader's next press. My Rate seat is this pattern.
- **The record says otherwise:**
  - The CHANGELOG line says that "neither does the focus a menu, select or popover hands back after a mouse pick or close", and that "a dock whose held menu or popover you closed with the pointer elsewhere now folds by its wait". It also says "a menu that takes no hold picked straight from the dock" now lets it fold.
  - SITES, atlas: "After a mouse pick that focus no longer holds glass's dock, so once your bloom lets go the rail folds by the wait."
  - SITES, fourier: after a mouse "closes About with the pointer off the dock, the dock now folds by the rule". About's trigger sits in a Tooltip (`AppDock.vue` lines 716 to 721), so `infodone` is that path.
  - SITES, keyframes: "When a mouse closes one with the pointer off the dock, the dock now folds by the rule." Editor surfaces sits in a Tooltip that is on whenever the pointer hovers (`ChromeDock.vue` lines 587 to 603), so `surfpick` is that path.
- **One more path, by reading, not run.** On a fold from inside, the dock hands focus to its first persistent seat when it has a persistent face (`GlassDock.vue` lines 548 to 566). A hint on that seat opens on that focus. The fold's posture edge does not close a persistent seat's overlay, so the next time a hover opens that dock, the hint holds it.

The cure, at the root, is one token, read on `k5h` (`tools/critic-r5/probe-k5h.diff`). `portalOpen()` leaves the hint out:

```ts
        !!globalThis.document?.querySelector(
            `[data-glass-dock-owner="${dockId}"]:not([data-reveal=tooltip])`,
        );
```

- `data-reveal="tooltip"` is what `TooltipContent` writes through `overlayContentAttrs` for the hint role. `data-slot="tooltip-content"` would do as well.
- The hint keeps its stamp for pointer-out and click-away, and takes no hold, which is what its comment said before round 5.

What `k5h` reads:
- The four hint cells fold by the rule, 335 to 682 ms after the close or pick, and 588 to 1,999 ms after the `ratepass` leave.
- `tipexit` folds at 803 to 818 ms and `tipleave` at 784 to 804 ms. `menunohold` folds 406 to 622 ms after the pick, `dogleg` 380 to 397 ms after the pick, and `selpass` at 746, 1,396 and 1,412 ms. A sweep folds at 408 to 413 ms, Escape and a press outside fold at once, and `kbreturn` holds. Each reads as on the cure.
- The rule file is 25 of 25, and the dock folder and neighbours give 552 passed, as on the cure. My hint unit is 3 of 3 (base 1 of 3, cure 1 of 3).
- One change, not read in a browser: a pointer that leaves across a hint and stays on it now sees the dock fold at its wait, and the hint goes with it. The base kept the dock open until the next press; round 5 keeps it open until the hint closes. `tipexit` moves on past the hint and reads the same on both.

With it:
- Drop the `TooltipContent.vue` hunk. The base comment ("a hint is not a hand and must not pin the dock open") is right again, and the patch is back to 8 files.
- In the README, the CHANGELOG line, ROOT's table and SITES' general bullet, "a menu, select, popover or hint … keeps the dock open" becomes a menu, select or popover. The hint-exit sentences stay true (`tipexit`).
- In the rule file, the case "a pointer that leaves onto a menu or hint of its own" stamps an element with no role. Mark it as a menu, and add the hint cases from `k5-hint.test.ts`.

If the orchestrator would rather keep hints in `portalOpen()`, the other root is the hint: glass's Tooltip would open only on keyboard focus. reka's `ignoreNonKeyboardFocus` is not enough for that, because the focus returned after a pick shows a ring, and the change is wider than this row. The CHANGELOG line and the atlas, fourier and keyframes notes would then have to say that the focus returned to a hinted trigger holds the dock until the next press.

### Not blocking, to fix in the same pass

**N15. The CHANGELOG line is 427 words.** rc.5's nine bullets run from 75 to 292 words. The line could state the rule, what a reader now sees and what is kept, and leave the edge cases to the README.

**N16. Public doc comments name `dockLinger`, which no entry exports.** These are `DockProps.expandOn` (`useDockShellProps.ts`, which reaches `/dock`'s types) and `UseDockStateOptions.collapseDelay` (a type on `/dock`). Give the numbers, or say "the dwell linger" without the name.

**N17. The Control and Alt branches of the key filter have no case.** ROOT says they are read only in source. A Ctrl+key case would pin `!k.ctrlKey`, if wanted.

### Notes for the orchestrator

- **B9's two cures.** The one-token `portalOpen()` cure stays inside this row and was read on `k5h` in both engines. The Tooltip cure is wider and was not read.
- **Not run, by me:**
  - Safari, devices and Firefox; touch in an engine;
  - the consumers' own pages (atlas's rail by reading, with my Rate seat in its shape);
  - the persistent-face hand-off path under B9;
  - the `tests-visual` specs, beyond reading `m3 O-159`;
  - the bundle ratchet;
  - a minute inside, `railsim` and `panellong` in a browser;
  - `k5h` beyond the cells named;
  - in WebKit dark, only `infodone` and `ratepass` of the hint cells.

### Trees

- Mine (`trees/k5b0`, `k5` and `k5h`, 29 MB each) were deleted at 01:37, and `k5stk` (29 MB) with its scratch `.k5stk-landed` at 01:05, once their readings were taken. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- `trees/c2`, `c2b0` and `c2x` are round 2's critic's and remain.
- `tools/critic-r5/` remakes mine and reads them:
  - `tree.sh 24cb192d1 <name> [patch]` makes a tree; `k5h` is `k5` with `probe-k5h.diff`;
  - `build.sh` builds the page;
  - `engine.sh` and `matrix.sh` run the probe, and `md.py` and `table.py` print its readings;
  - `stack.sh` reads the stack;
  - `k5-hint.test.ts` is the hint unit.
  Readings are in `readings/critic-r5/`.

## Round 6 (critic: claude-opus-5-5, 2026-12-06, 02:33 to 03:28 by this Mac's clock)

**Verdict: does not hold.** B9 and N15 to N17 are cured as the record says. On `24cb192d1` (rc.5 as tagged), every witness the brief names bites on the base and holds on the cure, in both engines, light and dark, with and without Reduce Motion. Two items block. Both come from what `focusRests()` counts as the keyboard's: any focus that stands in the dock while the reader's last press was a key.
- **B10.** After a mouse click leaves focus on a control in the dock, one more key that is not a modifier or a shortcut makes that focus the keyboard's: PageDown, Space or an arrow, the keys a reader scrolls with, and the keys keyframes plays on and daraksha turns pages with. The dock then never folds until the next press. The base folds it six seconds after the leave. Every hover dock meets it, and the CHANGELOG line and SITES both say a dock used with the mouse folds by the wait.
- **B11.** A dock whose folded face is its persistent seat (atlas's rail) hands focus to that seat on any fold from inside. On both trees that focus opens the dock again 10 to 18 ms after the fold. After an Escape, or any key pressed once focus sits there, the cure holds that dock open until the next press. The base folds it six seconds after the next leave. So on that dock Escape, the deliberate dismissal the brief keeps, ends with the dock open until the reader's next press.

A narrow cure for both was read on a probe tree: two narrowings of `focusRests()`, 19 lines in `useDockState.ts`. It holds the 30 rule cases, the 557 dock and neighbour cases and the brief's witnesses, and it folds every new cell by the linger in both engines (below).

### What I read and on what

- `release/11.2.0` read `24cb192d1` at 02:34 and again at 03:24 (`~/Programming/.glass-release-1120` HEAD and the main checkout's ref). `v11.2.0-rc.5` is tagged on it.
- `cure.patch` is `5b91bc3148212d5886b560962b73e791ee05ec015581f39e21a904b5e803e177`, the sha in LANDING, and byte for byte `tools/r6/cure-r6.patch`. It applies cleanly (8 files, +654 −91), and the cured tree is `bd6d28a0`, as LANDING says.
- Trees, each its own git root with `node_modules` a link (`tools/critic-r6/tree.sh`):
  - `k6b0`: `git archive 24cb192d1` without `docs/`;
  - `k6`: the same with the cure;
  - `k6h`: `k6` with `tools/critic-r6/probe-k6h.diff` (B10 and B11). It is a probe, never a patch to land;
  - `k6stk`, for the stack.
- I read every file in the record folder, every hunk of the patch and rounds 1 to 5 of this file. I also read `GlassDock.vue`'s fold hand-off and its root `focusin`, the overlay roles (`_shared/overlay/content.ts`), every surface that writes the owner stamp (`participation.ts`, `CommandList.vue`, the outside layer), reka-ui 2.10.1's `HoverCardTrigger`, and INBOUND rows O-275, O-302, O-306 and O-350.
- Consumers, read only: atlas's newest line (`.u-build/o68-int1-atlas` at `f72b509`; `Dock.vue`'s rail and `PlateDock.vue`), and keyframes (`fae4b7c4`), fourier (`8fa4188`), value.js (`b447e4304`) and daraksha (`2ae018b`) at `origin/master`.

### Round 5's items, read again

- **B9.** Cured. `portalOpen()` reads `[data-glass-dock-owner="…"]:not([data-reveal=tooltip])`, and only `TooltipContent` writes the hint role (`ROLE_REVEAL` in `content.ts`). `TooltipContent.vue` is the base's. In all four columns `infodone`, `ratepick` and `tipstay` fold 341 to 825 ms after Done, the pick or the leave, where the base is open at 12 or 15 s. `persface` folds 890 to 912 ms after its second leave, where the base waits six seconds. The build's mutation logs read as ROOT says: without the `:not(...)`, the three hint cases fail and nothing else does.
- **N15.** Holds: the CHANGELOG line is 267 words. Two of its sentences are false under B10 and B11 (below).
- **N16.** Holds: `DockProps.expandOn` and `UseDockStateOptions.collapseDelay` give the numbers and do not name `dockLinger`.
- **N17.** Holds: Ctrl+S and Alt+S have cases, and each mutation fails only its own case (`mut-noctrl.log`, `mut-noalt.log`).

### What holds, read again independently

- **Units** (vitest, two workers, through `guarded`):
  - The rule file is 30 of 30 on the cure. On the base, with the file copied in, 27 fail and 3 pass, as ROOT says (`readings/critic-r6/unit-rule-k6*.log`).
  - The dock folder and the 18 neighbours, less drive-tokens, on the cure: 57 files, 557 passed, 2 expected fails, 1 skipped, LANDING's figure (`unit-dock-k6.log`).
- **Stack** (`tools/critic-r6/stack.sh`, `readings/critic-r6/stack-24cb192d1.log`). Every line of LANDING's table reads as written:
  - the landed GM-12 and M-26 have the row files' patch ids (`5e86d0bcf652dfd8`, `e5404329f6817d00`);
  - GM-12 as a whole does not reverse on the head, with or without the cure (`run.css:649`);
  - under the cure, GM-12's README hunks reverse, and the cure applies with them taken out of the head;
  - the cure fails at `useDockState.ts:504` without M-26's state hunks, and M-26's state and capsule-test hunks do not reverse under the cure, while its README and `dockMorphMeasure.ts` hunks do;
  - M-26 reverses on the head without the cure, and the cure reverses on the cured head.
- **Semver.** `package.json` has 70 entries, and `./dock` is `dist/dock.js`. The dock barrel never re-exports `constants.ts`, so `DOCK_COLLAPSE_DELAY_MS` (still exported there, still 6000) and `dockLinger` are on no entry. `UseDockStateOptions.collapseDelay` keeps its type. No public name is added or removed.
- **Writing law.** `rg -P -i -f register-lint.pattern` finds 0 hits in ROOT.md, LANDING.md, SITES.md and cure.patch. The added src lines carry no ids, and the nine notes are signed "Thanks,\nMike" with no internal ids.
- **Browser.** My page is the build's round-6 page (`tools/critic-r6/slim`, a copy of `tools/r6/slim`). My probe (`tools/critic-r6/probe.mjs`) is the build's, with seven more cells:
  - `escpers` (the second dock, whose folded face is Home): hover it open through the plate's lower edge, click One, press Escape; then hover it open again the same way, rest on One 1 s and leave;
  - `keypers`: the same, but the click on One is followed by a leave, and the fold that follows hands focus to Home; then PageDown, and the same second hover and leave;
  - `persseat`: a mouse click on Home, PageDown, then the same hover and leave;
  - `tabpers`: Tab from After onto Home, then the same hover and leave;
  - `scrollkey` (the first dock): hover it open, click Bold, leave, and press PageDown 150 ms after the leave, as `modkey` presses Shift;
  - `escsum` (the first dock): click Bold, Escape, then hover it open again, rest 1 s and leave.
  The cells on the second dock also record the dock's open and fold marks. The probe launches one browser per run, opens one context per cell and closes each in a `finally`, and serves the build through `page.route`, with no server. Chromium ran through `guarded` and WebKit through `guarded --exclusive webkit`, one run at a time (`readings/critic-r6/matrix.log`, 02:49 to 03:19). No run was refused or stopped.

Base / cure (times from the event to the class change that starts the fold; in brackets, the fold's in-between width frames in its first 1.2 s, and under Reduce Motion the most animations running in the dock in any of those frames; "open (outside N)" means still open at the cell's end, 12 s after the leave or 15 s after the pick, and a press outside then folded it in N ms):

| cell | Chromium 149, light, full | Chromium 149, dark, reduce | WebKit 26.5, light, full | WebKit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| sweep | 6,010 ms (31 f) / 409 ms (31 f) | 6,009 ms (0 f, 8 a) / 408 ms (0 f, 8 a) | 6,016 ms (15 f) / 415 ms (16 f) | 6,011 ms (0 f, 8 a) / 411 ms (0 f, 8 a) |
| d4800 | 6,009 ms (31 f) / 2,430 ms (31 f) | 6,008 ms (0 f, 8 a) / 2,422 ms (0 f, 8 a) | 6,016 ms (15 f) / 2,421 ms (15 f) | 6,012 ms (0 f, 8 a) / 2,424 ms (0 f, 8 a) |
| rest 8 s | open / open | open / open | open / open | open / open |
| focus 3 s | 6,008 ms (31 f) / 1,519 ms (31 f) | 6,009 ms (0 f, 8 a) / 1,519 ms (0 f, 8 a) | 6,015 ms (15 f) / 1,521 ms (15 f) | 6,013 ms (0 f, 8 a) / 1,525 ms (0 f, 8 a) |
| escape | 8 ms (31 f) / 8 ms (31 f) | 7 ms (0 f, 8 a) / 6 ms (0 f, 8 a) | 14 ms (16 f) / 14 ms (16 f) | 11 ms (0 f, 8 a) / 11 ms (0 f, 8 a) |
| outside | 8 ms (31 f) / 7 ms (31 f) | 7 ms (0 f, 9 a) / 6 ms (0 f, 9 a) | 14 ms (15 f) / 12 ms (15 f) | 11 ms (0 f, 9 a) / 10 ms (0 f, 9 a) |
| kbreturn | 6,813 ms / open at 9 s, Esc 8 ms | 6,812 ms / open at 9 s, Esc 7 ms | 6,820 ms / open at 9 s, Esc 15 ms | 6,819 ms / open at 9 s, Esc 11 ms |
| clickleave | 6,010 ms / 410 ms | 6,008 ms / 408 ms | 6,016 ms / 414 ms | 6,015 ms / 412 ms |
| menunohold | open (outside 8) / 608 ms | open (outside 6) / 622 ms | open (outside 15) / 415 ms | open (outside 17) / 419 ms |
| tipexit | open (outside 7) / 805 ms | open (outside 6) / 802 ms | open (outside 14) / 816 ms | open (outside 17) / 821 ms |
| infodone | open (outside 8) / 659 ms | open (outside 7) / 659 ms | open (outside 16) / 683 ms | open (outside 14) / 686 ms |
| ratepick | open (outside 8) / 395 ms | open (outside 7) / 374 ms | open (outside 19) / 341 ms | open (outside 16) / 345 ms |
| persface | 6,005 ms / 891 ms | 6,009 ms / 890 ms | 6,009 ms / 911 ms | 6,010 ms / 912 ms |
| tipstay | open (outside 7) / 806 ms | open (outside 6) / 804 ms | open (outside 14) / 818 ms | open (outside 11) / 825 ms |
| scrollkey | 6,010 ms / open (outside 7) | 6,009 ms / open (outside 6) | 6,016 ms / open (outside 14) | 6,013 ms / open (outside 11) |
| escpers | 6,006 ms / open (outside 5) | 6,009 ms / open (outside 8) | 6,008 ms / open (outside 8) | 6,010 ms / open (outside 8) |
| keypers | 6,008 ms / open (outside 5) | 6,010 ms / open (outside 8) | 6,010 ms / open (outside 6) | 6,010 ms / open (outside 8) |
| persseat | 6,008 ms / open (outside 5) | 6,010 ms / open (outside 8) | not reached | not reached |
| tabpers | 6,007 ms / open (outside 5) | 6,010 ms / open (outside 8) | not reached | not reached |
| escsum | 6,009 ms / 512 ms | 6,010 ms / 516 ms | 6,014 ms / 522 ms | 6,012 ms / 521 ms |

- The brief's witnesses match the build's table within about 15 ms in every cell. A sweep folds about 0.41 s after the leave, 4.8 s inside waits about 2.42 s, 3 s of focus waits about 1.52 s, a resting pointer holds the dock, and Escape and a press outside fold it at once through the same eased fold. Under Reduce Motion the width lands in one frame and 8 or 9 animations run in the dock (GM-12's fade), on both trees. All of this holds in both engines, light and dark.
- A minute inside was not read again in a browser. The ruled six seconds is pinned by the rule file and read at 6,009 ms by round 4.
- In WebKit a mouse click on Home and a Tab from After both leave focus on the body, so `persseat` and `tabpers` never reach the state they read there; those two WebKit cells say nothing either way. The click on One or Bold does focus it in WebKit, so `escpers`, `keypers` and `scrollkey` are read in all four columns.
- `escsum`: on a dock with a `#collapsed` face, the Escape hands focus to the summary, and the summary goes inert when the hover opens the dock again, so focus falls to the body in both engines and the cure folds by the linger. B11 is the persistent face's alone.

### Blocking

**B10. A key pressed after a mouse use turns the mouse's focus into the keyboard's, and the dock never folds.**

How it reads (`scrollkey`): a mouse click on Bold, a leave, then PageDown 150 ms later. Focus stays on Bold, now with a ring. In all four columns the base folds 6,009 to 6,016 ms after the leave, and the cure is open 12 s after it. A press outside then folds it in 6 to 14 ms. `persseat` is the same on a persistent seat: a click on Home and PageDown, then a hover through the plate and a leave. In Chromium the base folds 6,008 to 6,010 ms after the leave and the cure is open 12 s after it.

Why it happens:
- The `keydown` in the pointer record sets `keyed` for any key that is not a bare modifier and is not held with Meta, Control or Alt.
- `focusRests()` reads `keyed` and the focused element, wherever that focus came from. The click put focus on Bold, and PageDown made `keyed` true.
- So at each lapse the timer starts the wait again (`if (focusRests() || portalOpen()) return scheduleCollapse();`), until the next pointer press clears `keyed`.
- B7 took modifiers and shortcuts out. Every other key remains: PageDown, PageUp, Space, the arrows, Home, End, a letter.

Why it blocks:
- **It is worse than the base on a common path.** A reader who uses a dock with the mouse and then scrolls the page from the keyboard keeps that dock open until their next click. Sites meet it by reading:
  - keyframes binds Space to play (`useControlsKeyboardShortcuts.ts:89`), so a click in the chrome dock and then Space holds it;
  - daraksha turns pages on PageDown, PageUp and Space (`ScripturePage.vue:1119`), and its controls seat folds on glass's wait;
  - atlas's rail, fourier's app dock and value.js's dock fold on glass's wait, and their pages are read by scrolling.
  Atlas's figure docks pin on a press of their own, so a click there is atlas's, but Tab onto Table or Enlarge reaches B10's state by `tabpers`'s path.
- **The record says otherwise:**
  - the CHANGELOG line: "so a dock you used with the mouse and left folds by the wait";
  - SITES' general bullet: "So a dock you used with the mouse and moved away from still folds by the rule above."
- **Units** (`tools/critic-r6/k6-park.test.ts`, case 3, on a dock with a `#collapsed` face): a mouse press on its control, the leave, PageDown 150 ms later. The base folds within six seconds of the leave, and the cure is open (`unit-park-k6b0.log`, `unit-park-k6.log`).

The root is what counts as keyboard focus. B5 read it from the last press, and B7 took modifiers and shortcuts out of that press. Each narrowed which press counts, while the focus it reads can still be one a pointer placed. Keyboard focus is focus the keyboard placed: an element focus moved to after a key, or a field the keys are typing into. Read on `k6h`, as the probe's first narrowing:
- `keyFocus` is set on a `focusin` while the last press was a key, and on a key typed into an `input`, `textarea` or `[contenteditable]`. A pointer's press clears it, and so does the teardown that clears `keyed`.
- `focusRests()` reads `at === keyFocus` in place of `keyed`.
- B5, B7, `field` and `kbreturn` hold under it: the rule file is 30 of 30, the field holds the dock 12 s, and `kbreturn` holds it 9 s.
- One edge, by reading, not run: when the window gets focus back after an app switch, the engine sends a `focusin` to the element that already had focus. If the last press was a key, the probe would count that focus. A cure built from it would skip a `focusin` that only returns focus to the element that had it.

**B11. On a dock whose folded face is its persistent seat, a fold from inside opens it again, and after a key the cure holds it open for good.**

How it reads:
- `escpers`, all four columns, base and cure. Escape folds the second dock in 6 to 8 ms with focus on One. On both trees, the dock's open mark then comes 10 to 18 ms after the fold (Chromium light, base: `escape@1074 fold2@1079 open2@1090`; cure: `escape@1071 fold2@1077 open2@1088`). Focus is on Home with a ring.
  - The base folds 6,006 to 6,010 ms after the next leave.
  - The cure is open 12 s after it, with focus still on Home, and a press outside then folds it in 5 to 8 ms.
- `keypers`, all four columns. A click on One and a leave fold the dock by the linger (547 to 560 ms after the leave; about 6 s on the base), and the hand-off opens it again 10 to 18 ms later. After PageDown, the base folds 6,008 to 6,010 ms after the next leave, and the cure is open 12 s after it.
- `tabpers`, in Chromium: Tab onto Home opens the dock on both trees. The base folds 6,007 to 6,010 ms after the hover's leave, and the cure holds it while focus stays on Home.
- Units (`k6-park.test.ts`, cases 1 and 2): Escape, or a fold and then PageDown, with a hover and a leave after. The base folds within six seconds of the leave, and the cure is open.

Why it happens:
- `GlassDock.vue`'s fold hand-off (the `watch(visualExpanded, …)` at lines 548 to 566) focuses the first persistent seat when the dock has no `#collapsed` face. The root's `@focusin="onFocusIn"` (line 646) opens a folded dock on any focus inside it. The hand-off's guard, `summaryFocusFromCollapse`, covers only the summary's own `focusin` handler. So the hand-off opens the dock again. This is on both trees, and it predates this row.
- The cure adds the hold. The Escape set `keyed`, and Home is inside `rootEl`, so `focusRests()` starts the wait again at every lapse. The same happens with any key pressed while focus is parked there.
- B10's narrowing alone does not cure this: the hand-off is a focus move after the Escape, so it would count as the keyboard's.

Why it blocks:
- **The brief keeps "a deliberate dismissal (a press outside, Escape) skips the wait and folds through the eased morph".** On this dock the base already undoes the Escape fold, but it folds again six seconds after the next leave. The cure keeps the dock open until the next press. The build's `escape` cell read only the first dock, which has a `#collapsed` face.
- **Atlas's rail has this shape, by reading.** `Dock.vue` (lines 589 to 680) mounts the rail with no `#collapsed` slot, and `DockCrest` is the first focusable in `#persistent`. So Escape on the rail, or a fold from inside followed by a scroll key, leaves the rail open until the next click. SITES tells atlas that "Escape, a press outside and focus leaving still fold it as they do today."
- **The record misreads `persface`.** ROOT says the second hover "opens the dock again". On both trees the hand-off had already opened it 10 to 18 ms after the first fold. The reading from the second leave stands.

The root: focus on a persistent seat loses nothing by a fold, because glass never makes that region inert. So it is not focus a fold would take from under the keyboard. Read on `k6h`, as the probe's second narrowing: `focusRests()` leaves out `.dock-persistent`, the class `useDockState` already reads in `onSeat` and `onPersistentPart`.
- The trade: atlas's rail seats its lists (Dashboards, Saved views) in `#persistent` and hides them on the disc with its own CSS. Under this narrowing, a keyboard pick there no longer holds the rail, which is the base's behaviour with the shorter wait. SITES' atlas line "After a pick from the keyboard, focus on the button holds the rail until it leaves" would change with it.
- A narrower alternative, not read: leave out only the hand-off's own focus. `GlassDock` already marks that focus for the summary (`summaryFocusFromCollapse`).
- The reopen itself is glass's and predates the row. One guard on the root's `focusin` for the hand-off would cure it. Not read. Unbuilt, Escape on such a dock still opens it again on both trees, and under `k6h` it then folds by the linger at the next leave (`escpers` on `k6h`: 1,097 and 1,144 ms).

What `k6h` reads, in Chromium light with full motion and WebKit dark with Reduce Motion (`readings/critic-r6/table-k6h.md`):
- `scrollkey` 409 and 414 ms; `keypers` 888 and 912 ms; `persseat` 888 and 910 ms; `tabpers` 889 and 910 ms; `escpers` 1,097 and 1,144 ms. Each is by the linger, where the cure is open at 12 s.
- The brief's witnesses read as on the cure: sweep 410 and 411 ms, d4800 2,423 and 2,426 ms, focus 1,513 and 1,522 ms, Escape 8 and 12 ms, outside 8 and 11 ms, with the same in-between frames and fade.
- `kbreturn` is open at 9 s, and `field` is open at 12 s. `clickleave`, `modkey`, `menupick`, `menunohold` and `selpass` read as on the cure, and so do the B9 cells.
- Units: the rule file 30 of 30, the dock folder and neighbours 557 passed (the cure's figure), my three cases 3 of 3 (base 3 of 3, cure 0 of 3). `vue-tsc -p tsconfig.src.json` is clean.

With a cure, the CHANGELOG line, the README paragraph and SITES (atlas's rail and lists, keyframes, daraksha) would say what keyboard focus is, and say that Escape on the rail folds it.

### Not blocking, to fix in the same pass

**N18. An inline `Command` in a dock never lets it fold, by reading.** `CommandList` writes the owner stamp with no reveal role, and an inline `Command` opens by default (`defaultOpen: true`). So `portalOpen()` finds the list whenever such a palette is mounted in a dock. ROOT's table names "command list" among the overlays that hold. No site mounts one in a dock that folds: daraksha's sits in a `CommandDialog`, and fourier's in a modal. Say so in the README's sentence on open overlays, or read the list only while its combobox is open.

**N19. A hover Popover is B9's shape, by reading.** A glass Popover with `trigger="hover"` mounts reka's HoverCard on a fine pointer, and `HoverCardTrigger` opens on any focus (`onFocus: onOpen`) and closes on blur. Its panel writes `data-reveal="overlay"` and the dock's stamp, so `portalOpen()` counts it. Each action seat in value.js's dock is such a Popover (`ActionButton.vue`, a help preview on a `DockControl`). A focus handed back to one with the pointer elsewhere, from a dialog or menu its action opens, would hold that dock as B9's hint did. Not run, and I found no path on value.js that hands focus back there. The hover arm carries `role="group"`, which `portalOpen()` could leave out with the hint.

**N20. B9's wider root has a booking.** INBOUND O-350 row 9 ("Tooltip opens on programmatic focus return and under a resting pointer") was placed in 11.1.1 as "a tooltip opens on a pointer move or keyboard focus only", and it is still open on rc.5. ROOT should name that row rather than "the next lane's".

**N21. The build's trees.** `trees/r6`, `r6b0`, `r6x`, `r6stk` and `.r6stk-landed` (about 120 MB) remain, with no line in `DELETED.tsv`, as ROOT says.

### Notes for the orchestrator

- **B10 and B11's cure.** The two narrowings were read together on `k6h`: units, types and the browser in both engines. Each was not read alone. The second narrowing has the atlas lists trade above; its narrower alternative, and the hand-off reopen guard, were not read.
- **The reopen** of a persistent-face dock after any fold from inside is on both trees, and it predates this row. Unbuilt, the brief's Escape witness fails on such a dock on both trees.
- **Not run, by me:**
  - Safari, devices and Firefox; touch in an engine;
  - the consumers' own pages (atlas's rail by reading, with the second dock in its shape);
  - `persseat` and `tabpers` in WebKit (not reached, above);
  - the `tests-visual` specs and the bundle ratchet;
  - a minute inside, `railsim` and `panellong` in a browser;
  - `k6h` beyond the cells named, and the window refocus edge;
  - N18 and N19 in any engine.

### Trees

- Mine are `trees/k6b0`, `k6` and `k6h` (29 MB each), `k6stk` (28 MB) and its scratch `.k6stk-x` (472 KB). Every reading is taken. This session's permission check refused `rm -rf` on them twice at 03:25, so they remain, and no line went into `~/.dev-logs/disk-reclaim/DELETED.tsv`. They are left for the owner to delete and log.
- `tools/critic-r6/` remakes and reads them:
  - `tree.sh 24cb192d1 <name> [patch]` makes a tree; `k6h` is `k6` with `probe-k6h.diff`;
  - `build.sh` builds the page;
  - `engine.sh` and `matrix.sh` run the probe, and `table.py` prints its readings;
  - `stack.sh` reads the stack;
  - `k6-park.test.ts` is the unit for B10 and B11, copied into a tree to run.
  Readings are in `readings/critic-r6/`.

## Round 7 (critic: claude-opus-5-5, 2026-12-06, 04:19 to 05:01 by this Mac's clock)

**Verdict: does not hold.** B10 and B11 are cured as the record says, and so are N18 to N20. On `24cb192d1` (rc.5 as tagged), every witness the brief names bites on the base and holds on the cure, in both engines, light and dark, with and without Reduce Motion. The stack, the semver and the writing law read as LANDING says. One item blocks, B12: a menu, select or popover in the dock that the mouse opened and Escape closed, with the pointer still on the dock, now holds the dock open until the next press. rc.5 folds it six seconds after the leave. It is B10's shape: a mouse use that ends the way the record's rule counts as the keyboard's, so the dock never folds. A narrow cure was read on a probe tree: 10 lines in and 2 out of `useDockState.ts`. It holds the 43 rule cases, the 570 dock and neighbour cases and every browser cell it was read on, and it folds all eight Escape cells by the linger in both engines (below). Three sentences in the outward text are false whatever is decided on B12 (N22 to N24).

### What I read and on what

- `release/11.2.0` read `24cb192d1` at 04:20 and again at 04:59 (`~/Programming/.glass-release-1120` HEAD and the main checkout's ref). `v11.2.0-rc.5` is tagged on it.
- `cure.patch` is `b89421b302eb036ca5c9dc3084d49c6329e4413a0f2cf9fe46d073d67b0945a3`, the sha in LANDING. It applies cleanly (9 files, +867 −101; the per-file counts match LANDING's list), and the cured tree is `2da281b2`, as LANDING says. The rule file has 43 cases.
- Trees, each its own git root with `node_modules` a link (`tools/critic-r7/tree.sh`):
  - `k7b0`: `git archive 24cb192d1` without `docs/`;
  - `k7`: the same with the cure;
  - `k7h`: `k7` with `tools/critic-r7/probe-k7h.diff` (B12). It is a probe, never a patch to land;
  - `k7stk` and its scratch `.k7stk-x`, for the stack.
- I read every file in the record folder, every hunk of the patch and rounds 1 to 6 of this file. I also read the cure's `useDockState.ts` whole, `GlassDock.vue`'s summary handler, Escape handler, fold hand-off and root bindings, the package entries and both dock barrels, the specs under `tests-visual/` that wait on a dock's fold (`release-10-1-5` m3 O-176, `release-11-0-2` hold), and INBOUND rows O-275, O-302, O-306 and O-350.
- Consumers, read only, at `origin/master`: atlas (`sci-report` `bbcbd503`), keyframes (`fae4b7c4`), fourier (`8fa4188`), daraksha (`2ae018b`), gaggle (`648b2b05`) and Home Assistant (`a820751bb`). None names `DOCK_COLLAPSE_DELAY_MS`, `collapseDelay`, `dockLinger`, `handFocus` or `useDockState` outside its docs.

### Round 6's items, read again

- **B10.** Cured. `focusRests()` reads `at === keyFocus`, and `keyFocus` is set only by a `focusin` while the last press was a key, or a `beforeinput` while it was. In both columns I read them in (Chromium light with full motion, WebKit dark with Reduce Motion), `scrollkey`, `k1-Space`, `k1-PageDown` and `refocus` fold 409 to 413 ms after the leave, where the base waits 6,008 to 6,015 ms. The rule file's five key cases and the round-6 park case 3 fail on the base and pass on the cure.
- **B11.** Cured at its root. `handFocus` marks the hand-off's `focus()`; the `focusin` record leaves `keyFocus` empty on it, and `onFocusIn` returns on it. `k2-Escape` folds in 9 and 11 ms with no reopen in those two columns, and the second hover folds by its dwell (683 and 712 ms). On the base the dock opens again in both and folds 6 s after the next leave. `escpers` and `keypers` fold 886 to 921 ms after the second leave, against about 6 s on the base. The round-6 park cases 1 and 2 pass on the cure.
- **N18.** Holds: the README says an inline `Command` keeps the dock open while mounted. By source, no site mounts one in a dock.
- **N19.** Holds by reading: value.js's previews take value.js's own hold, the same on both trees.
- **N20.** Holds: ROOT names O-350 row 9.
- **N21.** No new tree from the build; the old ones remain (Trees, below).

### What holds, read again independently

- **Units** (vitest, two workers, through `guarded`):
  - The rule file and the round-6 park cases: 46 of 46 on the cure. On the base, with them copied in, 39 fail and 7 pass, the 7 ROOT names (`readings/critic-r7/unit-rule-k7*.log`).
  - The dock folder and the 18 neighbours, less drive-tokens, on the cure: 57 files, 570 passed, 2 expected fails, 1 skipped. That is LANDING's 573 less the 3 park cases, which its run had copied in (`unit-dock-k7.log`).
  - `tests/public-surface.spec.ts`, which pins the `/dock` barrel's names: 93 pass on both trees. The same 7 fail on both, each for want of a built `dist/` in the tree.
  - `vue-tsc`: `src` clean on the cure; `tests` has the two `FourierField.smoke.test.ts` errors ROOT names and none in a dock file.
- **Stack** (`tools/critic-r7/stack.sh`, `readings/critic-r7/stack-24cb192d1.log`). Every line of LANDING's table reads as written:
  - the landed GM-12 and M-26 have the row files' patch ids (`5e86d0bcf652dfd8`, `e5404329f6817d00`);
  - GM-12 as a whole does not reverse on the head, with or without the cure (`run.css:649`). Under the cure its README and `GlassDock.vue` hunks reverse. With its README hunks taken out of the head, the cure applies, and those hunks back on top give `2da281b2`, the cure's tree on the head;
  - the cure fails at `useDockState.ts:504` without M-26's state hunks. Under the cure, M-26's state and capsule-test hunks do not reverse, and its README, `GlassDock.vue` and `dockMorphMeasure.ts` hunks do. M-26 reverses on the head without the cure;
  - the cure reverses on the cured head.
- **Semver.** `package.json` has 70 entries, and `./dock` is `dist/dock.js`. The dock barrel exports `useDockState`'s types, not the function, and never re-exports `constants.ts`. So `DOCK_COLLAPSE_DELAY_MS` (still exported, still 6000), `dockLinger`, `handFocus` and `handingFocus` are on no entry. `UseDockStateOptions.collapseDelay` keeps its type, and a set `collapseDelay` is a fixed wait after a 20 s dwell (my case 4, both trees). No public name is added or removed.
- **The numbers.** Half the dwell, 400 ms to 6 s, as round 1 ruled from O-306 ("should be increased" past 3.63 s; daraksha settled on 6.0 s). Accepted. The brief's "a minute inside lingers 2.4 s" reads 6 s, which the rule file pins; 4.8 s inside is the red-green cell for the long end.
- **Writing law.** `rg -P -i -f register-lint.pattern` finds 0 hits in ROOT.md, LANDING.md, SITES.md and cure.patch. The added src lines carry no ids. The nine notes are signed "Thanks,\nMike" with no internal ids. The CHANGELOG line is 283 words, inside rc.5's range.
- **Browser.** My page is the build's round-6 page (`tools/critic-r7/slim`, a copy of `tools/r6/slim`), built from each tree's own src. My probe (`tools/critic-r7/probe.mjs`) is the build's round-7 probe, with eight more cells, each an overlay of the first dock opened by a mouse click and closed by Escape, the key that hands focus back to its trigger: Sections (a held menu), Views (a menu that takes no hold), Rate (a Select that takes no hold) and Share (a keep-dock-open Popover). In `menuesc`, `viewsesc`, `rateesc` and `shareesc` the pointer leaves the dock while the overlay is open and Escape comes 500 ms later (timed from the Escape). In `menuescin`, `viewsescin`, `rateescin` and `shareescin` Escape comes with the pointer still on the trigger, and the leave 500 ms after (timed from the leave). The probe launches one browser per run, opens one context per cell and closes each in a `finally`, and serves the build through `page.route`, with no server. Chromium ran through `guarded` and WebKit through `guarded --exclusive webkit`, one run at a time (`readings/critic-r7/matrix.log` 04:27 to 04:46, `matrix2.log` 04:46 to 04:57). No run was refused or stopped.

Base / cure (times from the event to the class change that starts the fold; in brackets, the fold's in-between width frames in its first 1.2 s, and under Reduce Motion the most animations running in the dock in any of them; "open (outside N)": still open 12 s after the leave or the Escape, and a press outside then folded it in N ms):

| cell | Chromium 149, light, full | Chromium 149, dark, reduce | WebKit 26.5, light, full | WebKit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| sweep | 6,010 ms (31 f) / 409 ms (31 f) | 6,009 ms (0 f, 8 a) / 409 ms (0 f, 8 a) | 6,016 ms (15 f) / 413 ms (16 f) | 6,012 ms (0 f, 8 a) / 412 ms (0 f, 8 a) |
| d4800 | 6,013 ms (31 f) / 2,423 ms (31 f) | 6,007 ms (0 f, 8 a) / 2,422 ms (0 f, 8 a) | 6,015 ms (15 f) / 2,424 ms (15 f) | 6,013 ms (0 f, 8 a) / 2,421 ms (0 f, 8 a) |
| rest 8 s | open / open | open / open | open / open | open / open |
| focus 3 s | 6,010 ms (32 f) / 1,520 ms (31 f) | 6,008 ms (0 f, 8 a) / 1,518 ms (0 f, 8 a) | 6,015 ms (15 f) / 1,521 ms (15 f) | 6,014 ms (0 f, 8 a) / 1,523 ms (0 f, 8 a) |
| escape | 8 ms (31 f) / 8 ms (31 f) | 6 ms (0 f, 8 a) / 7 ms (0 f, 8 a) | 14 ms (15 f) / 13 ms (15 f) | 13 ms (0 f, 8 a) / 11 ms (0 f, 8 a) |
| outside | 7 ms (31 f) / 7 ms (31 f) | 6 ms (0 f, 9 a) / 6 ms (0 f, 9 a) | 14 ms (15 f) / 13 ms (15 f) | 11 ms (0 f, 9 a) / 10 ms (0 f, 9 a) |
| scrollkey | 6,008 / 409 ms | not run | not run | 6,015 / 411 ms |
| k1-Space | 6,009 / 409 ms | not run | not run | 6,013 / 413 ms |
| k1-PageDown | 6,012 / 411 ms | not run | not run | 6,013 / 413 ms |
| k1-ArrowRight | 6,009 ms / open (outside 8) | not run | not run | 6,013 ms / open (outside 20) |
| k2-Escape | 6 ms +reopen, 6,008 ms / 9 ms, 683 ms | not run | not run | 11 ms +reopen, 6,011 ms / 11 ms, 712 ms |
| escpers | 6,008 / 886 ms | not run | not run | 6,012 / 921 ms |
| keypers | 6,007 / 888 ms | not run | not run | 6,011 / 921 ms |
| refocus | 6,009 / 409 ms | not run | not run | 6,011 / 412 ms |
| kbreturn | 6,812 ms / open at 9 s, Esc 7 | not run | not run | 6,817 ms / open at 9 s, Esc 11 |
| field | 6,012 ms / open (outside 8) | not run | not run | 6,010 ms / open (outside 11) |
| menuesc | open (outside 7) / open (outside 7) | open (outside 6) / open (outside 6) | open (outside 14) / open (outside 14) | open (outside 11) / open (outside 11) |
| viewsesc | open (outside 7) / open (outside 7) | open (outside 6) / open (outside 6) | open (outside 14) / open (outside 13) | open (outside 13) / open (outside 11) |
| rateesc | open (outside 8) / open (outside 8) | open (outside 7) / open (outside 11) | open (outside 16) / open (outside 16) | open (outside 13) / open (outside 15) |
| shareesc | open (outside 7) / open (outside 8) | open (outside 7) / open (outside 6) | open (outside 15) / open (outside 14) | open (outside 13) / open (outside 12) |
| menuescin | 6,009 ms / open (outside 7) | 6,008 ms / open (outside 6) | 6,013 ms / open (outside 13) | 6,015 ms / open (outside 10) |
| viewsescin | 6,009 ms / open (outside 7) | not run | not run | 6,014 ms / open (outside 11) |
| rateescin | 6,010 ms / open (outside 7) | not run | not run | 6,013 ms / open (outside 11) |
| shareescin | 6,010 ms / open (outside 7) | not run | not run | 6,011 ms / open (outside 11) |

- The brief's witnesses match the build's table within about 10 ms in every column: a sweep folds about 0.41 s after the leave, 4.8 s inside waits about 2.42 s, 3 s of focus waits about 1.52 s, a resting pointer holds the dock, and Escape and a press outside fold it at once through the same eased fold. Under Reduce Motion the width lands in one frame and 8 or 9 animations run in the dock (GM-12's fade), on both trees. A minute inside was not read again in a browser; the rule file pins it.
- The four Escape-after-leave cells hold the dock on both trees. On the base, the focus the overlay hands back reaches `onFocusIn`, which clears the running wait (the B3 shape), so nothing folds the dock until the next press. The cure holds the same dock by its rule. Neither is new to the other.
- The four Escape-before-leave cells fold about 6 s after the leave on the base, in every column read. On the cure each is open 12 s after the leave. That is B12.

### Blocking

**B12. A mouse-opened menu, select or popover closed by Escape makes the focus it hands back the keyboard's, and the dock never folds.**

How it reads (`*escin`): hover the first dock open, rest 1 s, click a trigger, and press Escape with the pointer still on it; the overlay closes and hands focus to its trigger, now with a ring; then leave. On the base the dock folds 6,008 to 6,015 ms after the leave. On the cure it is open 12 s after it, and a press outside then folds it in 6 to 13 ms. Read on all four overlays (a held menu, a menu with no hold, a Select with no hold, a keep-dock-open Popover) in Chromium light with full motion and WebKit dark with Reduce Motion, and on Sections in all four columns.
- Units (`tools/critic-r7/k7-adv.test.ts`, case 1): a press on a control, a menu of the dock's own takes focus, Escape, the menu hands focus back, the leave. The base folds within six seconds of the leave; the cure is open (`unit-adv-k7b0.log`, `unit-adv-k7.log`).

Why it happens:
- The menu takes focus after a pointer's press, so that focus is not the keyboard's.
- Escape makes the last press a key. The overlay's close then moves focus to its trigger, and the `focusin` record sets `keyFocus` to it.
- So at each lapse the timer starts the wait again (`if (focusRests() || portalOpen()) return scheduleCollapse();`), until the next pointer press or a focus move.

Why it blocks:
- **It is worse than the base on a common path.** Escape is how many readers dismiss a menu or a select they opened with the mouse. Every site with an overlay in a hover dock meets it: keyframes' scene, controls and channel selects and its menus; fourier's Sections menu and About popover; value.js's menus, popovers and view select; atlas's rail lists (Dashboards, Saved views); daraksha's controls seat. On each, after such an Escape, the dock now stays open over the page until the reader's next click, where rc.5 folded it six seconds after the leave.
- **It is B10's class.** Round 6 blocked a mouse use followed by a key that left the dock open until the next press. This is a mouse use ended by a key that hands focus back, with the same result. ROOT names it as a trade ("a menu's return after Escape"), but no cell read it against the base.
- **The outward text says otherwise** (N22, N24).

The root: the rule reads the last press, not whether focus was the keyboard's before the key. Escape and Enter move focus by code: an overlay's return, a face swap, an autofocus. Tab and the arrows move focus by navigation. Read on `k7h`, as one narrowing (`tools/critic-r7/probe-k7h.diff`, 10 lines in and 2 out of `useDockState.ts`): focus is the keyboard's where Tab, an arrow, Home or End moved it, or where any other key moved it on from focus the keyboard already had, or in a field a key typed into. The record keeps the last focused element (`lastFocus`) and whether the last key navigates (`nav`); a `focusin` sets `keyFocus` when `keyed && !handing && (nav || keyFocus === lastFocus)`. The teardown clears both.
- On `k7h` the eight Escape cells fold by the linger in both engines: the four before the leave in 952 to 955 ms (Chromium light) and 970 to 993 ms (WebKit dark), and the four after it in 696 to 880 ms and 713 to 915 ms. This also ends the base's hold in the after-leave order.
- The keyboard paths hold as on the cure. `kbreturn` is open at 9 s (Esc 7 and 12 ms). `field` is open at 12 s. `k1-ArrowRight` and `k1-Tab` hold, and `tabpers` holds in Chromium. In `kbreturn` (atlas's close order) each move after Enter goes on from focus the keyboard already had: Share, then the panel, then Back.
- Everything else reads as on the cure: sweep 408 and 413 ms; d4800 2,422 and 2,423 ms; focus 1,518 and 1,523 ms; Escape 8 and 11 ms; outside 7 and 9 ms, with the same in-between frames and fade; `k1-Space`, `k1-Enter`, `scrollkey` and `refocus` 410 to 412 ms; `k2-Escape` 5 and 7 ms with no reopen, then 688 and 706 ms; `escpers` and `keypers` 887 to 909 ms.
- Units on `k7h`: the rule file 43 of 43, the park cases 3 of 3, my cases 1, 3 and 4 pass (case 2 fails on all three trees, N25). The dock folder and neighbours: 57 files, 570 passed. `vue-tsc -p tsconfig.src.json` is clean.
- What the narrowing gives up: a keyboard reader whose focus a script placed (an autofocus at load, with no key yet) and who then opens an overlay with Enter gets no hold from it until a Tab or an arrow. A reader who opens a menu with the mouse and then picks with the arrows and Enter does get the hold, because the arrows place focus.

With a cure, ROOT's sentence, the README paragraph, the CHANGELOG line and SITES' general bullet and daraksha note would say which keys place focus.

### Not blocking, to fix in the same pass

**N22. SITES' general bullet ends "So a dock you used with the mouse and moved away from folds by the rule above, whatever keys you press after."** It is false on the cure. An arrow along the dock or a Tab after a click moves focus, and the dock holds (`k1-ArrowRight`: open 12 s after the leave in both columns I read; `k1-Tab`: open in all four of the build's). The same bullet lists Tab and the arrows as keys that place focus. It stays false under `k7h`, which keeps that rule for navigation keys. The sentence could name the keys that move no focus, as the CHANGELOG does.

**N23. The atlas note says "A click in the rail followed by a key that moves no focus, such as Page Down or Space to scroll, no longer holds the rail."** The note compares with rc.5, and rc.5 never held the rail on that path (`scrollkey` on the base folds 6 s after the leave). Only round 6's unreleased cure held it. "doesn't hold the rail" says what 11.2.0 does.

**N24. The CHANGELOG line says "A menu, select or popover the dock opened keeps it open while it is open, and the dock folds within one wait after it closes".** After an Escape close, focus goes back to the trigger by a key, and the dock holds until focus leaves. On the cure that holds for every Escape close. Under `k7h` it holds for a keyboard-opened overlay. The clause could say "after a mouse closes it", as SITES does.

**N25. Escape does nothing while the keyboard's focus is on a persistent seat.** `onFullKeydown` is bound to the face and the capsule, not to `#persistent`. So after Tab onto Home (atlas's crest), Escape neither folds the dock nor moves focus, on both trees (my case 2 fails on `k7b0`, `k7` and `k7h`). It predates the row. The cure now holds the dock while that focus stays, where rc.5 folded it six seconds after a pointer's leave. The reader can Tab out of the dock, and a press outside folds it. SITES tells atlas that Escape folds the rail, which holds when focus is inside the face. A binding of Escape on the persistent region would close it; not built.

**N26. Trees.** The build's trees and the round-6 critic's remain, as ROOT says.

### Notes for the orchestrator

- **If B12 is ruled a trade to keep**, the cure holds with N22 to N24's text fixes, and ROOT, the README, the CHANGELOG and SITES would name the Escape path where a mouse reader meets it. The record names it in ROOT and daraksha's note today, not in the CHANGELOG.
- **The `k7h` narrowing** was read whole: units, types, the browser in both engines on the Escape cells, the brief's witnesses and the keyboard rule's cells. Its diff and the cells are in `tools/critic-r7/`.
- **Not run, by me:**
  - Safari, devices and Firefox; touch in an engine; a real app or tab switch (`refocus` is played by script, as the build's);
  - the consumers' own pages;
  - the full unit suite past the dock folder, the 18 neighbours and `public-surface`; the `tests-visual` specs (the two that wait on a fold hold by reading); the bundle ratchet;
  - a minute inside, `railsim`, `menupick` and `selpass` in a browser;
  - on `k7h`, the hint cells, `ratepass`, `persface`, `cmdkey` and `modkey`;
  - a screen reader that moves focus with no key event (VoiceOver's own keys): by reading, its focus places nothing unless an earlier key left `keyed` set, the same on the cure and on `k7h`.

### Trees

- Mine are `trees/k7b0`, `k7` and `k7h` (29 MB each), `k7stk` (28 MB) and its scratch `.k7stk-x` (488 KB). Every reading is taken. This session's permission check refused `rm -rf` on `k7stk`, so none was removed and no line went into `~/.dev-logs/disk-reclaim/DELETED.tsv`. They are left for the owner to delete and log.
- `tools/critic-r7/` remakes and reads them:
  - `tree.sh 24cb192d1 <name> [patch]` makes a tree; `k7h` is `k7` with `probe-k7h.diff`;
  - `build.sh` builds the page; `engine.sh`, `matrix.sh` and `matrix2.sh` run the probe; `table.py` and `table3.py` print its readings;
  - `stack.sh` reads the stack;
  - `rule.sh <tree> <log> [extra test]` runs the rule file and the park cases, with `k7-adv.test.ts` (my four cases) as the extra.
  Readings are in `readings/critic-r7/`.

## Round 8 (critic: claude-opus-5-5, 2026-12-06, 06:05 to 06:37 by this Mac's clock)

**Verdict: holds after fixes.** Nothing blocks. B12 is cured as the record says: the Escape cells fold by the linger in both engines, and the keyboard's paths hold as in round 7. N22 and N23 hold. N25 is bound and reads clean in the consumers' source. On `24cb192d1` (rc.5 as tagged), every witness the brief names bites on the base and holds on the cure, in Chromium and Playwright WebKit, light and dark, with and without Reduce Motion. The stack, the semver and the writing law read as LANDING says. Three items are to fix in the same pass, none in `src`: the patch's tests pin Escape on the leading persistent region only, and removing both trailing bindings fails no test (N27); the outward texts say a mouse-opened overlay's returned focus holds only after Tab or an arrow, where a key typed in a field inside it counts too, as on fourier's About sign-in (N28); and on atlas, an Escape fold from the rail's lists or foot sends focus to the page, because atlas hides them on the disc (N29).

### What I read and on what

- `release/11.2.0` read `24cb192d1` at 06:05 and again at 06:31 (`~/Programming/.glass-release-1120` HEAD and the main checkout's ref). `v11.2.0-rc.5` is tagged on it; there is no `v11.2.0` tag.
- `cure.patch` is `126421447c898c0ced8c8e4197b50def8b056951090c944ab412efa7b3797894`, the sha in LANDING. It applies cleanly on a `git archive` of `24cb192d1` without `docs/` (9 files, +965 −108; each file's counts match LANDING's list), and the cured tree is `3f0caaf5`, as LANDING says. The rule file has 47 cases. On the 11.2.0 close's candidate tree (`71de34c`), `git apply --check` passes (a check only; nothing was written there).
- Trees, each its own git root with `node_modules` a link (`tools/critic-r8/tree.sh`): `k8b0`, the base; `k8`, the base with the cure; `k8stk` and its scratch `.k8stk-x`, for the stack.
- I read every file in the record folder, every hunk of the patch and round 7 of this file. I also read the cure's `GlassDock.vue` template, its Escape handler and fold hand-off; `useDockState.ts`'s state setup, `collapse()`, `expand()` and `onClickCollapsed()`; the dock and composables barrels and `package.json`'s entries; and the `tests-visual/` specs that press Escape or read the README's `(6000 ms)`.
- Consumers, read only:
  - atlas's newest line (`.u-build/o65-maps-atlas` `3c13a9b`): `Dock.vue`, `Dock.css`, `useDockCollapse.ts`, `DockSearch.vue`, `DockSearchPalette.vue`;
  - keyframes (`fae4b7c4`), fourier (`8fa4188`) and daraksha (`2ae018b`) at `origin/master`;
  - Home Assistant at `master` and `hassos/master`, with no difference in `shell_dock.ts` or `dock_fold.ts` (its `origin/master`, `a820751bb`, has no dock);
  - the invitation's `refine` branch (`SiteDock.vue`), and the tracker's `NavDock.vue` and `FilterDock.vue` (three docks, each `:collapse="false"`).

### Round 7's items, read again

- **B12.** Cured. The `focusin` record sets `keyFocus` only where `keyed && !handing && (nav || keyFocus === lastFocus)`, as `probe-k7h.diff` wrote it, with `nav` one regular expression. Escape closing a menu, select or popover a click opened folds the dock by the linger in every column read: with Escape before the leave (`menuescin`, `shareescin`), 952 to 980 ms after the leave, where the base waits 6,008 to 6,016 ms; with Escape after the leave (`menuesc`, `rateesc`), 698 to 922 ms after the Escape, where the base holds the dock until a press outside. The round-7 critic's case 1 passes on the cure.
- **N22.** Holds. SITES' general bullet now ends with the keys that hold the dock after a click (Tab, an arrow, Home or End moving focus) and those that leave it to fold (Space, Enter, Page Down, a letter, Escape). `k1-ArrowRight` holds and `k1-Space` folds at the floor, in both engines.
- **N23.** Holds. The atlas note says what 11.2.1 does once atlas lets its bloom go, and that the bloom holds the rail on that path today because it counts any key (`Dock.vue`'s `onKeyDown`, read).
- **N24.** The clause now says the focus a mouse-opened overlay hands back leaves the dock to fold. True after a pick or an Escape with no key typed in it; see N28.
- **N25.** Bound on the leading region and on the trailing region in both branches; the layer check reads the region the key came through. It reads clean in units and in the consumers' source (below), with N27 and N29 to fix.
- **N26.** No new tree from the build; the old ones remain.

### What holds, read again independently

- **Units** (vitest, two workers, through `guarded --light`; `tools/critic-r8/rule.sh`):
  - The rule file, the round-6 park cases, the round-7 critic's four cases and my first seven (`tools/critic-r8/k8-adv.test.ts`): 61 of 61 pass on the cure (`readings/critic-r8/unit-rule-k8.log`). On the base, 51 fail and 10 pass: the 9 ROOT names, and my case 3, which holds on both trees (`unit-rule-k8b0.log`). My eighth case (N28) passes on the cure (`unit-adv8-k8.log`).
  - My cases, on the cure: Escape on the trailing persistent seat folds the dock at once, with and without a capsule beside it (cases 1 and 2; both fail on the base); an open inline layer in a persistent region keeps its own Escape (case 3); an open layer in the face does not take Escape from a persistent seat (case 4); a letter that moves focus in a menu a click opened, then Enter, folds by the wait (case 5, a trade ROOT names); a script's focus move into the dock after a Tab elsewhere, with no key between, holds it (case 6, the other trade ROOT names); an arrow and then a mouse pick in the same menu folds by the wait (case 7).
  - The dock folder and the 18 neighbours, less drive-tokens, on the cure: 57 files, 574 passed, 2 expected fails, 1 skipped (`unit-dock-k8.log`), LANDING's figure.
  - `vue-tsc -p tsconfig.src.json` on the cure: no errors (`tsc-src-k8.log`).
  - `release-10-1-5.spec.ts`'s `m3 O-159`, replayed by node on the cure's sources: the README names every `DockProps` member and contains `(6000 ms)`.
- **Stack** (`tools/critic-r8/stack.sh`, the build's script on my own tree; `readings/critic-r8/stack-24cb192d1.log`). It reads line for line as the build's log, the base commit's message aside:
  - the row files' patch ids match the landed GM-12 and M-26;
  - the cure applies on the head and reverses on the cured head;
  - GM-12 as a whole does not reverse on the head, with or without the cure (`run.css:649`), and its README and `GlassDock.vue` hunks go back on top to `3f0caaf5`;
  - the cure fails without M-26's `useDockState.ts`, `GlassDock.vue` and capsule-test hunks, and M-26's README and `dockMorphMeasure.ts` hunks go back on top to `3f0caaf5`.
- **Semver.** `package.json` has 70 entries. `./dock` is the barrel, which exports `useDockState`'s types and not the function, and does not re-export `constants.ts`; the composables barrel takes `useDockState` alone from its module. So `DOCK_COLLAPSE_DELAY_MS` (still exported, still 6000), `dockLinger`, `handFocus` and `handingFocus` are on no entry. No public name is added or removed. Escape on a persistent seat folding the dock is a behaviour change in a patch release, which LANDING states.
- **The numbers.** Half the dwell, 400 ms to 6 s, as round 1 ruled from O-306; accepted. 4.8 s inside is the red-green cell for the long end.
- **Writing law.** `rg -P -i -f register-lint.pattern` finds no hit in ROOT.md, LANDING.md, SITES.md or cure.patch. The added src lines carry no ids. The nine notes are signed "Thanks,\nMike"; the only release names in them are public versions and a site's own branch names. The CHANGELOG line is 291 words; rc.5's longest bullet is 292.
- **Escape on the persistent seats, in the consumers' source.**
  - atlas: the search palette is a portalled `CommandDialog`, so an Escape in it never passes through the region. Atlas's own `onEscape` (capture, before glass) releases the bloom on an Escape with focus in the rail and no list open, so glass folding the rail at once is what atlas's code asks for.
  - Home Assistant: its sheets are drawn outside the dock (`world.draw()`). It keeps a hold, which `collapse()` does not read, so Escape on the faces seat folds the dock as Escape in the run already does.
  - keyframes: an Escape on Play also reaches keyframes' page-wide Escape ("Stop animation"), as one on Reset in the face already does.
  - fourier: the end seat is the pane toggle; About sits in the face.
  - daraksha: the motion page teleports seats into the end region, and their hints' content is portalled.
  - An always-expanded dock (the tracker, the phone bars) takes `collapse()` from `pinned` to `pinned`, a no-op.
- **Browser.** My page is the round-7 critic's (`tools/critic-r7/slim`), built from each tree's own src (`tools/critic-r8/build.sh`). My probe (`tools/critic-r8/probe.mjs`) is the build's round-8 probe with two more cells on the first dock, each a menu opened by a mouse click and closed by a key with the pointer on its trigger, then the leave, timed from the leave: `menuarrowesc` (Sections: ArrowDown moves focus to One, then Escape) and `menutype` (Views: the letter l moves focus to List by typeahead, then Enter picks it). One browser per run, one context per cell, each closed in a `finally`, the build served through `page.route`, with no server. Four runs, one at a time (`readings/critic-r8/matrix.log`): WebKit dark with Reduce Motion 06:16 to 06:21 (`guarded --exclusive webkit`), Chromium light 06:21 to 06:25, Chromium dark with Reduce Motion 06:25 to 06:28, WebKit light 06:28 to 06:31 (`--exclusive webkit`). None was refused or stopped, and no cell errored.

Base / cure, as the build's table reads them (`readings/critic-r8/table.md`): times from the leave (or Escape, or the key) to the class change that starts the fold; `f`, in-between width frames in the fold's first 1.2 s; `a`, the most animations running in the dock in any of them; "open (outside N)", still open 12 s on, and a press outside then folded it in N ms; `esctab`, the fold from the Escape, then the fold after a hover of 1 s on One and a leave.

| cell | chromium 149.0.7827.55, light, full | chromium 149.0.7827.55, dark, reduce | webkit 26.5, light, full | webkit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| sweep | 6,008 ms (31 f) / 409 ms (31 f) | 6,009 ms (0 f, 8 a) / 407 ms (0 f, 8 a) | 6,015 ms (15 f) / 415 ms (16 f) | 6,012 ms (0 f, 8 a) / 412 ms (0 f, 8 a) |
| d4800 | 6,010 ms (31 f) / 2,422 ms (31 f) | 6,008 ms (0 f, 8 a) / 2,422 ms (0 f, 8 a) | 6,014 ms (15 f) / 2,422 ms (15 f) | 6,012 ms (0 f, 8 a) / 2,422 ms (0 f, 8 a) |
| rest | open / open | open / open | open / open | open / open |
| focus | 6,008 ms (32 f) / 1,520 ms (32 f) | 6,008 ms (0 f, 8 a) / 1,517 ms (0 f, 8 a) | 6,014 ms (15 f) / 1,522 ms (15 f) | 6,010 ms (0 f, 8 a) / 1,523 ms (0 f, 8 a) |
| escape | 8 ms (31 f) / 7 ms (31 f) | 7 ms (0 f, 8 a) / 6 ms (0 f, 8 a) | 17 ms (15 f) / 14 ms (16 f) | 10 ms (0 f, 8 a) / 10 ms (0 f, 8 a) |
| outside | 7 ms (31 f) / 7 ms (31 f) | 9 ms (0 f, 9 a) / 8 ms (0 f, 9 a) | 14 ms (15 f) / 14 ms (15 f) | 10 ms (0 f, 9 a) / 9 ms (0 f, 9 a) |
| menuesc | open (outside 7) / 698 ms | not run | not run | open (outside 11) / 715 ms |
| rateesc | open (outside 8) / 881 ms | not run | not run | open (outside 14) / 922 ms |
| menuescin | 6,010 ms / 952 ms | 6,008 ms / 953 ms | 6,016 ms / 968 ms | 6,011 ms / 974 ms |
| shareescin | 6,010 ms / 955 ms | not run | not run | 6,012 ms / 980 ms |
| esctab | Esc: open; 6,008 ms / Esc 5 ms; 885 ms | Esc: open; 6,010 ms / Esc 8 ms; 888 ms | Esc: open; 6,008 ms [Home focused by script after the Tab] / Esc 6 ms; 908 ms [Home focused by script after the Tab] | Esc: open; 6,010 ms [Home focused by script after the Tab] / Esc 8 ms; 911 ms [Home focused by script after the Tab] |
| kbreturn | 6,815 ms / open Esc 8 | not run | not run | 6,817 ms / open Esc 12 |
| k1-ArrowRight | 6,010 ms / open (outside 8) | not run | not run | 6,011 ms / open (outside 11) |
| k1-Space | 6,010 ms / 410 ms | not run | not run | 6,013 ms / 412 ms |
| k2-Escape | 6 ms +reopen; 6,007 ms / 6 ms; 683 ms | not run | not run | 9 ms +reopen; 6,009 ms / 8 ms; 708 ms |
| field | 6,010 ms / open (outside 8) (31 f) | not run | not run | 6,013 ms / open (outside 12) (0 f, 8 a) |
| menuarrowesc | 6,010 ms / open (outside 7) | 6,008 ms / open (outside 7) | 6,015 ms / open (outside 14) | 6,012 ms / open (outside 11) |
| menutype | 6,010 ms / 1,030 ms | not run | not run | 6,012 ms / 1,045 ms |

- **The brief's witnesses**, in all four columns: a sweep folds 407 to 415 ms after the leave; 4.8 s inside waits 2,422 ms; 3 s of focus waits 1,517 to 1,523 ms after focus leaves; a resting pointer holds the dock; Escape and a press outside fold it in 6 to 14 ms (the base 7 to 17 ms). The base waits 6,008 to 6,015 ms on each wait. With full motion the fold travels through 31 or 32 in-between frames in Chromium and 15 or 16 in WebKit; under Reduce Motion it lands in one frame with 8 or 9 animations (GM-12's fade), the same on both trees. Every cell both of us read is within about 10 ms of the build's table.
- **N25** (`esctab`): Escape with the keyboard's focus on Home folds the dock in 5 to 8 ms in all four columns, with no reopen and focus still on Home; the next hover folds by its dwell, 885 to 911 ms after the leave. On the base Escape does nothing there. In Chromium the Tab reaches Home; in WebKit Home is focused by script after the Tab's keydown, as in the build's probe.
- **`menuarrowesc`** holds the dock on the cure in all four columns, until a press outside; the base folds it 6 s after the leave. That is the rule: the arrow moved focus, and Escape moved it on. It is the path the round-7 critic named when it proposed the narrowing, and ROOT's table lists it. **`menutype`** folds by the wait, 1,030 and 1,045 ms after the leave: a letter is no navigation key, as ROOT names.

### Blocking

None.

### Not blocking, to fix in the same pass

**N27. The patch's tests pin Escape on the leading persistent region only.** The rule file's N25 case and the round-7 critic's case 2 mount `#persistent`. I removed `@keydown="onFullKeydown"` from both trailing regions (`persistent-end` alone, and `persistent-end` beside a capsule) in the cure's tree and ran the dock folder: 39 files, 409 passed, none failed (`readings/critic-r8/mut-trailing-dock.log`; the file was put back from `tools/critic-r8/keep/`). SITES tells Home Assistant, fourier, daraksha, gaggle and atlas that Escape now folds the dock from a seat at its end. My cases 1 and 2 in `k8-adv.test.ts` read both bindings: they fail on the base, which has neither, and pass on the cure. Two such cases in the rule file would pin them.

**N28. The outward texts say a mouse-opened overlay's returned focus holds only after Tab or an arrow; a key typed in a field inside it counts too.** By ROOT's rule sentence, a field a key typed into is the keyboard's, and the overlay's return moves focus on from it. So a popover opened with the mouse, with its field typed into and closed by Escape, hands back focus that holds the dock until focus leaves or a press (my case 8). Home and End are left out of the same sentences. Where the text says otherwise:
- the README: "unless Tab or an arrow moved focus in it first";
- SITES' general bullet: "unless Tab or an arrow moved focus inside it first";
- the CHANGELOG line: "the focus a menu, select or popover opened with the mouse hands back on a pick or on Escape" leaves the dock to fold by the wait;
- fourier's note: "Escape closing Sections or About after you opened it with the mouse does the same once the pointer is off the dock". About moves focus to its sign-in field (`user-slug-input`, from `onAboutFocus`) while sign-in is pending. A reader who clicks About, types a slug and presses Escape keeps the dock open until focus leaves. 11.2.0 kept it open on that path too (the returned focus cleared the wait, B3's shape), so the note is wrong, not the dock.

The texts could name what moves focus as ROOT's sentence does: "unless a key moved focus in it, or typed in a field of it, first".

**N29. On atlas, an Escape fold from the rail's lists or foot sends focus to the page.** SITES' general bullet says "Focus stays on the control", and glass leaves it there. But atlas's `Dock.css` sets `display: none` on the site layer (Dashboards, Search, Glossary, Saved views) and on `.dock-persistent-end` once the rail settles folded, so the focused button drops out of the focus order and focus goes to the body. On 11.2.0 the same happened 6.8 s after the bloom let go; now it happens as the fold settles. The atlas note says Escape "folds it at once and it stays folded, from the crest, the rail's list buttons and the foot". It could add that focus on a list button or the foot goes to the page as the rail folds, since atlas hides them on the disc, and that atlas's `onEscape` can move focus to the crest first. Read from source; atlas's page was not run.

**N30. Trees.** Mine remain (Trees, below).

### Notes for the orchestrator

- **N27 to N29 are a test and text.** No line of `src` needs to change for them. With them, the patch holds.
- **The mixed holds.** `menuarrowesc`, `k1-ArrowRight`, `field` and a typed overlay field each hold the dock after the pointer has gone, until focus leaves or a press, where rc.5 folded six seconds after the leave or held by B3's shape. Each is the rule as ROOT states it; B12's narrowing kept them on purpose. If the owner wants a mouse leave to end the keyboard's hold, that is a different rule, not a defect in this one.
- **Not run, by me:**
  - Safari, devices and Firefox; touch in an engine; a real app or tab switch;
  - the consumers' own pages (N29 is read from source);
  - Escape on a trailing persistent seat in a browser (units only; the page has no trailing region);
  - the full unit suite past the dock folder and its neighbours; `tests-visual/` (the `m3 O-159` source check was replayed by node); the bundle ratchet;
  - `vue-tsc` on `tests` (the build and the round-7 critic read it: the two `FourierField.smoke.test.ts` errors only);
  - a minute inside, `railsim`, the hint cells, `ratepass`, `menupick` and `selpass` in a browser (the build and earlier critics read them).

### Trees

- Mine are `trees/k8b0` and `k8` (30 MB each), `k8stk` (29 MB) and its scratch `.k8stk-x` (488 KB). Every reading is taken. This session's permission check refused `rm -rf` on them, by a variable path and then by a literal one, so none was removed and no line went into `~/.dev-logs/disk-reclaim/DELETED.tsv`. They are left for the owner to delete and log.
- `tools/critic-r8/` remakes and reads them:
  - `tree.sh 24cb192d1 <name> [patch]` makes a tree; `k8` takes `cure-r8.patch`, a copy of `cure.patch`;
  - `build.sh` builds the page; `engine.sh` and `matrix.sh` run the probe; `table.py` prints its readings;
  - `stack.sh` reads the stack;
  - `rule.sh <tree> <log> [extra test]` runs the rule file, the park cases and the round-7 critic's cases, with `k8-adv.test.ts` (my eight cases) as the extra.

  Readings are in `readings/critic-r8/`.
