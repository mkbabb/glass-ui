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
