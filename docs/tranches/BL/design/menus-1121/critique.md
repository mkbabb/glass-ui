# The 11.2.1 menus lane: critique

## Round 1

Critic seat, run on claude-opus-5-5 (Opus), 02:22 to 02:50 EST on 2026-12-06. Verdict: **does not hold.** Three items block: the morph's new-trigger cut (113), the phone sheet with an off-screen trigger (192, and 108 over it), and the grasp host class (120). The other thirteen ready rows hold on my reads.

### What I applied and checked

- Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), read with `git log` at 02:22. It was unchanged, and v11.2.0 is not tagged.
- Trees: `trees/crit-base` and `trees/crit-cure`, git archives of the base without `docs/`. Each tree is its own git root, with `node_modules` symlinked to the main checkout.
- Patches:
  - Every sha256 in LANDING matches its file.
  - Each row applies alone over the base, except 108, which needs 192.
  - The sixteen row patches, applied with `git am` in LANDING's order, give a tree identical to `cure.patch` applied (`ls-tree` compared).
  - The two routed patches apply over the cure. The CommandDialog test passes on the routed branch, 4 of 4.
- Vitest (`--maxWorkers=2`) over the lane's ten test files:
  - On the cure, 76 passed and 1 failed. The failure is the docs-dependent easing case (the consumer addendum lives under `docs/`).
  - The cure's test files over the base source fail all 16 new or changed cases, so each new test bites.
- `vue-tsc`: the app project is clean. The test project has two errors, both the `fourier-math` dist import, as the seat recorded.
- Browser reads used the seat's page plus five cells of mine (`tools/crit-r1/`; built per tree by `tools/crit-r1/build.sh`).
  - Engines: Playwright Chromium 1.61.1 and Playwright WebKit 26.5.
  - Readings: `readings/crit-r1-chromium.json`, `-chromium-seat.json` (the seat's cells run on my trees), `-chromium-b.json`, `-chromium-c.json`, `-webkit.json` and `-webkit-b.json`.
  - Their timestamps are UTC.

### Blocking

**B1. Row 113: a play from a new trigger cuts a visible plate in one frame.** Cell `morph`: a bloom from trigger A, then a play from trigger B 200 ms into A's episode, read on every frame.

| | Chromium base | Chromium cure | WebKit base | WebKit cure |
|---|---|---|---|---|
| opacity, frame before → frame after B's play | 0.806 → 0.826 | 0.806 → 0 | 0.752 → 0.805 | 0.758 → 0 |
| translate, frame before → frame after | (−119, −68) → (−107, −61) | (−119, −68) → (462, 323) | (−152, −87) → (−120, −69) | (−149, −86) → (462, 323) |
| largest opacity step per frame | 0.056 | 0.806 | 0.098 | 0.758 |

- What the table shows: on the cure, the plate goes from 81 % to nothing and jumps about 700 px in one frame, then blooms again from B.
- The owner's tween law is "nothing changes instantly, ever". ROOT reads this half only in jsdom and does not name the cut. O-237 (c) asks for a fresh episode; it does not ask for a cut.
- The cure: start B's episode from the frame on screen (its opacity and box), or let A's plate leave on its own clock while B's blooms. Otherwise, take a ruling.
- The settle-clock half holds, and it can land alone:
  - On the real token, the clock is 1680 ms on the base and 580 ms on the cure, in both engines.
  - The curve up to the settle is the same spring.
  - Reduce Motion is unchanged: the morph lands at once on both trees.

**B2. Row 192: with its trigger out of view, the phone sheet leaves the viewport.** Cell `offscreen`, 390 × 844, 40 rows: the Select is opened by script while its trigger is scrolled out of view.

| | base | cure |
|---|---|---|
| trigger below the viewport (1025 to 1065) | sheet 32 to 844, inside | seated, 189 to **1017**: 173 px below the screen |
| trigger above the viewport (−75 to −35) | sheet 32 to 844, inside | **−27** to 843.6: 27 px above the screen |

- The cause: the seat reads the raw trigger rect.
  - `trigger.bottom > innerHeight / 2` seats a trigger that is below the screen.
  - `trigger.top − 8` then becomes the reference, past the viewport foot.
  - Above the screen, `padTop = trigger.bottom + 8` is negative.
- The base kept the sheet inside the viewport in both cases, so this is a regression the cure adds.
- The fix: clamp before deciding. Seat only a trigger whose rect meets the viewport. Clamp `padTop` to at least 16. Take the reference top as `min(trigger.top − 8, innerHeight)`. Add the two cells.
- Row 108 stacks on this hunk, so it is re-cut with 192.
- Everything else in 192 and 108 holds (see "Holds").

**B3. Row 120: the grasp opt-in changes in a patch, and the brief's witness does not bite.**
- The carriers alone were the consumer contract. grasp.css's own header said "THE OPT-IN IS THE CARRIERS, NOT A CLASS LIST", and the material harness reads plates "carrying the consumer grasp contract".
- After the patch, a host also needs `.glass-grasp-host`. That is a new public class, and a host without it loses the grasp silently.
- None of the seven consumers mounts the carriers (`git grep` at each origin/master), so nothing breaks today. But the brief allows a new public name only by routing it.
- The brief's witness for 120 is the insertion trace within 0.2 ms of the rules-removed page, and it holds on the base already:
  - the seat's read: 3.7 vs 3.8 ms;
  - mine: 3.0 vs 2.8 on the base and 2.7 vs 2.5 on the cure.
- So the patch moves no reading; only the static test bites. Either route 120 to B16 with its static test, or close it in 11.2.1 as met by the trace and route the subject rule.
- I found no cascade fault from the added class. The grasp rules gain one class of specificity, and the only dock-plate rule they now meet on `transition` (morph.css, `.glass-dock[data-held] .dock-plate`) applies while held, not during the release.

### Should fix (round 2)

- **S1, 113's settle source.** `settleSeconds` reads `--spring-<row>-settle` from computed style, with a silent four-response fallback.
  - The same number is `springSettleDurationSeconds(springPreset(name))` (`spring/springProjection.ts:71`), the function that generates the token.
  - Taking it from there removes a style read per play and the fallback, which would hide a missing stylesheet. That is the no-masking-fallback law and a cure at the root.
- **S2, 190's duplicate block.** `surface-axis.css` now carries the firm plate's literal `hsl(28 25% 22%)`, its dark ink and its two a11y brackets twice. Add the three selectors to the firm plate's zero-specificity seats, and keep one set of brackets.
- **S3, the seated card's width.** 192's seated card is `100vw` wide with four 16 px corners at both screen edges. A card that stands free of the foot reads as a mis-sized sheet beside every other anchored plate, which keeps 16 px from the edges. Give it the 16 px inline gutter, or put the look to the owner.
- **S4, SITES coverage.** Section 6.3 has the notes name each row by the site that asked. Missing:
  - gaggle asked for 186 (O-363 (5)), and there is no gaggle note. fourier's note carries it, but fourier sets `headerClass` only for `whitespace-nowrap`.
  - keyframes asked for 118 (O-416 K2). The keyframes note leaves it out.
  - atlas asked for 113 (O-237), 120 (O-229) and 118 (O-350 (9)). The atlas note names none of them.
  - color asked for 247 (O-154, the badge under the help popover). The color note leaves it out. value.js's `.error-badge` (`demo/shell/dock/ColorInput.vue:582`) sits on `var(--z-tooltip)`, so it now stands above a Dialog and a toast as well as the popover.
  - Home Assistant asked for 184 (O-361 L6), and daraksha asked for 112 (O-234). Both are met on the base and neither is named.
  - The firmer plate (190) and the trailing check (105) change every site's menus. keyframes, daraksha and gaggle get no line on either.
  - fourier:
    - Its fullscreen rule (`FullscreenViewer.vue:191-193`) sets `--z-tooltip` to the modal plus 1 and `--z-popover` to the modal plus 2, so a tooltip still opens under a popover in fullscreen at 170.
    - `PaperSearchModal.vue` uses Dialog with Command because CommandDialog dropped `ignore-filter`; 119 lets it move.
    - Both deserve a line.
- **S5, wording that claims more than was read.**
  - 118's CHANGELOG line says the Tooltip no longer opens on a focus "a script gave it". A focus handed back after an Escape close still opens it, correctly, since that is keyboard use (cell `tipret`). Name the case read: a focus handed back after a pointer or touch close.
  - 118's commit subject claims "a moving pointer only". O-350 (9)'s resting-pointer half was not read.
  - 119: `class`, `id`, `style` and ARIA attributes set on CommandDialog now land on the palette's root, where before they were dropped. Say so.
  - 247: any site element on `var(--z-tooltip)` moves with the token.
- **S6, the daraksha note.** "Your test can go back to clicking" rests on a desktop Chromium read. daraksha's clock specs also run in its `phone-390` project, with touch and `isMobile`. Read that project, or qualify the sentence.
- **S7, LANDING's stack line.** The phone cure (cec95c8e5) and repin-leave (c55b2add5) are already on the base, so `SelectContent.vue` stacks over them by construction. Say that rather than state a port order.
  - I checked every `design/*/cure.patch`: no 11.2.1 lane in flight touches this lane's files.
- **Nits.**
  - 206 reads `attrs["aria-current"]`, so a render function that passes `ariaCurrent` gets 102's paint but not 206's inert row.
  - `radius.css`'s comment puts the thumb rule in `slider/styles.css`; it lands in `squircle.css`.
  - The 190 patch's author line carries a personal address where the other rows carry `menus@local`.

### Holds (read on my trees)

- **102.**
  - The current row rests at half the fill: 0.05 of 0.1 in light and 0.07 of 0.14 in dark.
  - With the keyboard on it, it takes the full fill, the same as any highlighted row.
  - When the highlight leaves, it eases on the release clock (0.1, then 0.091 at 40 ms, then 0.05), in both engines.
- **103.**
  - CommandDialog with row 93 chosen: on the base the row is out of view; on the cure it is in view.
  - Read per frame: the first frame has the plate at opacity 0 and scrollTop 0. The second frame, at opacity 0.19, is already at 3732 with the row in view, so no jump shows.
  - In the combobox shape (Command inside a Popover, my cell `cmdpop`) at 1440 and 390, the base reads scrollTop 0 and the cure reads 3876 with the row 184 px down a 240 px list. Both engines agree.
  - It works by countering reka's mount-time scroll a frame later; reka's first-row highlight remains the root.
- **104.** Vitest bites. All 29 of keyframes' named curves equal value.js's catalogue to 1e-9 (`animationDescriptions.ts` at origin/master), so keyframes' seeds will match.
- **105.** The checkable row's glyph moves from x 32 to x 8, with the check trailing at 106.5. The indicator span always renders, so ticking a row does not change its width.
- **108 and 192**, at nine trigger heights and two viewport heights (cell `reach`, both engines):
  - The trigger is never covered, and the sheet is inside the viewport.
  - At 390 × 844 the sheet is seated from a trigger top of 400 on (trigger bottom 465, past 422), with an 8 px gap each side.
  - End reaches the last option inside the plate, so the name row costs no reach.
  - The name reads "Country", and so does the listbox's accessible name.
  - Except B2.
- **110.** Forced colours, a pointer-opened Select: the outline is `none` on the base and `solid 2px` on the cure (Chromium; WebKit has no emulation).
- **118.** A focus handed back after a mouse close, or after a tap close (390, touch), opened the tooltip on the base. It does not open on the cure. Both engines agree.
  - Tab still opens it, in Chromium.
  - A focus handed back after Escape opens it on both trees.
- **119.** Vitest bites. The routed G-RC1-4 test passes over it.
- **175.** The page stays at 200 across 20 wheels on the list on the cure; on the base it goes to 1800.
- **186.** The "Year" label moves to 16 px from the end, and "Pages" and "Title" keep their sides.
- **190.**
  - The plate's alpha is 0.18 or 0.22 on the base and 0.795 or 0.805 on the cure.
  - The blur stays `blur(20px) saturate(1.5)` in both engines, so "keeps its own blur" holds.
  - Minima over white, black and cream, in both schemes: names 6.14, the highlighted row's shortcut 5.01 and popover text 6.14. On the base they were 1.15, 1.12 and 1.15.
- **206.** Vitest bites. fourier's section menu (`AppDock.vue:668-672`) sets `aria-current` and navigates on `@select`, so its current row goes inert as its note says.
- **247.** The tooltip is at z 120 on the base and 170 on the cure. It is the hit element at the shared point on the cure.
- **Semver.** `cure.patch` adds no export. Its new markup names are `data-slot="select-name"` and `data-seated`, which are inherent to 108 and 192. The routed rows are routed correctly.

### Not read by me

- Forced colours in WebKit, and the keyboard cells in WebKit, where Tab skips buttons.
- Rows 101, 112, 116, 184 and 253: I took the seat's reads, and the seat's `pop` cell (112) reproduced on my trees.
- Rows 106, 114 and 64/b are owed, as LANDING says.
- repin-leave's same-frame re-lay with `SCROLL_N=2`, and O-106 (the third part of row 247): the seat ran neither, and they stay round 2's.
- A real phone, Safari itself and a screen reader.

### Machine events and deletions

- Every run went through `guarded`:
  - two WebKit runs under `--exclusive webkit` (the second waited a few seconds for the lock);
  - three Chromium runs, three vitest runs, one typecheck run (both projects) and four page builds (two per tree).
- None was refused, stopped or killed.
- The removal of my two trees was denied by the session's permission check, and I did not retry it. `trees/crit-base` and `trees/crit-cure` (30M each, `node_modules` a symlink) remain on disk with their readings taken. They are not logged in `DELETED.tsv`, because they were not deleted. The next seat or the owner removes them and logs each one.

## Round 2

Critic seat, run on claude-opus-5-5 (Opus), 03:51 to 04:30 EST on 2026-12-06. Verdict: **does not hold.** One item blocks: 192's seated card follows its trigger when the page scrolls and shrinks to 2 px high (108 stacks on it). Round 1's three blocking items are cleared on my reads, and the other fourteen ready rows hold.

### What I applied and checked

- Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), read with `git log` at 03:51 and again at 04:21, and the same on origin. v11.2.0 is not tagged.
- Trees, made by `tools/crit-r2/trees.sh`, each a git archive of the base without `docs/`, its own git root, `node_modules` a symlink to the main checkout:
  - `trees/c2-base`, the base;
  - `trees/c2-cure`, with `cure.patch` applied;
  - `trees/c2-rows`, the sixteen row patches applied with `git am` in LANDING's order, and the three routed patches on a branch over them.
- Patches:
  - Every sha256 in LANDING matches its file (twenty files).
  - Each row applies alone over the base, except 108, which needs 192.
  - The replayed rows give the same tree as `cure.patch` (tree 4d03ba5b).
  - The three routed patches apply over the cure, and their tests pass there (CommandDialog and has-subject, 6 of 6).
- Vitest (`--maxWorkers=2`):
  - The lane's twelve test files, with the dialog, select, command and motion folders, on the cure: 230 of 230 pass.
  - The cure's test files over the base source: 20 of 94 fail. They are every new or changed case, the docs-dependent easing case, and one CommandDialog case that runs after a failing one.
  - The whole suite: on the cure 39 fail and 2,940 pass; on the base 39 fail and 2,919 pass. The 39 failing names are the same on both; they need `dist/` or `docs/`.
- `vue-tsc --noEmit -p tsconfig.src.json` on the cure: clean.
- Browser reads used my page and probe (`tools/crit-r2/`, built into each tree).
  - Engines: Playwright Chromium 149.0.7827.55 and Playwright WebKit 26.5.
  - Readings: `readings/crit-r2/chromium.json`, `chromium-lvl.json`, `chromium-off.json`, `webkit.json`, `webkit-b.json`, `webkit-off.json` and `webkit-cmd.json`. Their timestamps are UTC.

### Blocking

**B1. Row 192, and 108 over it: the seated card follows its trigger when the page scrolls, and shrinks to nothing.** Cell `scroll192`: 390 × 844, a page 300vh tall, the trigger at 600 px (in the lower half), opened by a click, then the page wheeled 250 px three times.

| page scrolled | trigger top | base sheet | cure card |
|---|---|---|---|
| 0 | 625 | 32 to 844 | seated, 16 to 617 |
| 250 | 375 | 32 to 844 | 16 to 367 |
| 500 | 125 | 32 to 844 | 16 to 117: 101 px high, with 680 px free below the trigger |
| 750 | −125, off the screen | 32 to 844 | 14 to 16: **2 px high** |

- Chromium and WebKit read the same numbers to the pixel.
- Where it is reached:
  - A list a mouse opens leaves the page free (SelectContent's own comment). So in a window under 30rem with a mouse, such as a zoomed or narrow window or a frame, the wheel scrolls the page under an open card.
  - The touch context holds the page against a swipe. But a script's scroll, or a layout shift above the trigger, moves the card the same way: the cell's touch rows, scrolled by script, read 16 to 620, then 370, then 120, then 2 px high.
- The cause:
  - `seated` is decided once, at the open. But `viewportFoot.getBoundingClientRect` reads the trigger live, and floating-ui calls it again on every scroll.
  - With `avoidCollisions: false` and a top bound of 16, the card's room is `trigger.top − 8 − 16`. It goes to 0 as the trigger rises, and the bottom anchor clamps at 16 once the trigger leaves the screen.
- The base keeps the sheet at the foot through any scroll, so this is a regression the cure adds. The brief's witness, "SelectContent bounded at 390 with its trigger in view", fails after the scroll.
- The fix is the lane's choice. Three ways:
  - take the card's reference from the rect read at the open, as the plain sheet holds the foot;
  - decide the form again when the trigger leaves the lower half, with the change tweened;
  - or close the list when the page under it scrolls.
- Add the cell either way. Round 3's cure for 106 ("place the sheet form without floating-ui") reworks the same placement, so it carries the fix.

### Round 1's blocking items

- **B1 (113), cleared.** Cell `morph`, through `useLiquidReveal`, with B played 200 ms into A's episode:
  - Chromium cure: no cut. The plate fades in place over 26 frames, its largest opacity step 0.055, and stands at B's seat at opacity 0 at 241 ms.
  - WebKit cure: largest step 0.099; at B's seat at 258 ms.
  - After rest (B at 1.5 s): at B's seat at 240 ms in Chromium and 256 ms in WebKit, with no step above 0.1. The base plays nothing visible there.
  - Reduce Motion: the reveal lands at once on both trees, in both engines.
  - A reveal after a `conceal()` blooms from B at once, at its seat at opacity 0 within 6 to 9 ms, on both trees.
- **B2 (192), cleared for a list opened with its trigger off the screen.** Cell `off192`, touch at 390, with the trigger below the screen, above it (its bottom at 8) and wholly under the foot:
  - On the cure the sheet is 16 to 844 in each case, with the trigger uncovered, in both engines.
  - On the base it is 32 to 844.
- **B3 (120), cleared.** `cure.patch` carries no grasp change. The subject rule and its class ride the routed patch.

### Should fix

- **S1, 113: a plate hidden without a `conceal()` flashes at rest before it blooms.** Cell `morph`, case `vshow`: a reveal from A comes to rest, the host hides the plate with `v-show`, then shows it and reveals from B after the DOM update.
  - Cure: the plate paints at opacity 1 on its own box, fades for 244 ms (Chromium, 26 frames) or 272 ms (WebKit, 14 frames), then blooms from B.
  - Base: B's seat at opacity 0 on the first frame (4 to 9 ms), then the bloom.
  - The cause: `shownEl` is recorded at rest and tested only at the next play, when the element is visible again. `checkVisibility` cannot see the hide in between.
  - Reach: the composable's own example pairs `reveal` with `conceal`, which clears the record. No consumer calls `useLiquidReveal` or `useElementMorph` (`git grep` at each origin/master and on atlas's newest branches). So it reaches no site today.
  - The fix: drop the record when the plate stops showing (an observer on it), or state the conceal rule in `useLiquidReveal`'s doc. Add the cell.
- **S2, SITES: color's note says "in Safari".** The double click was read in Playwright WebKit and Chromium, not in Safari. Say WebKit, or read Safari.
- **S3, SITES: atlas's reveal paragraph.** It opens by describing the readout's new bloom, and only its last sentence says none of it reaches a readout without `useLiquidReveal`. No atlas code calls it, at origin/master (bbcbd503) or on its newest branches (`u/p3-sci`, `u/o68-mapdata-sci`). Lead with that: the change reaches atlas only if a readout calls `useLiquidReveal` again.
- **S4, LANDING's stack line.** The reduced-motion lane (`reduced-1121`, an 11.2.1 lane in flight, cut at 04:10) now changes `menu.css`, in its row 06, as a hunk at line 9. It applies over this lane's cure without a conflict (`git apply --check`). Name it beside the rows that touch `menu.css`.
- **S5, LANDING's routing of PagerDots' restyle.** The restyle itself (a short pill, ends that shrink) adds no public name; only the `#count` slot and the ink token do. The reason given covers the slot and the token. Give the restyle its own reason (a design pass, or a look that wants a ruling), or build it here.

### Nits

- 186: the label loses the 4 px flex gap before its arrow, and only the arrow's leading space remains (the gap to the arrow's span goes from 4 to 0, in both engines). The button's `data-align` now drives nothing.
- 114, wording:
  - The CHANGELOG line and the keyframes note say a slide-off releases at once.
  - With a list opened on the press, no further leave arrives, so a slide-off holds until the button comes up. Cell `press114` reads 1.033 × 0.911 after a 400 px move, in both engines.
  - That behaviour is defensible, since the press is still down. Say "where nothing has taken the pointer".
- 114: the window listener ends the press on any pointer's `pointerup`, so a second finger lifting ends the first finger's press. The rc.5 dock row (90cb12268) matches `pointerId`.
- 118: the comment in `Tooltip.vue` says the tooltip never opens "on focus a script returned". A focus handed back after Escape does open it, correctly (round 1's cell `tipret`).
- 247 (O-106): a `locked` confirm opened by a double click in WebKit still takes the trailing press as a refusal and shakes. That is outside O-106's ask; name it for the dialog's owner.
- LANDING's ready table is headed "in review for round 3's critic"; this review is round 2's.
- The row patches' subjects lead with row ids (`102:`, `G-RC1-4 (minor):`), where the release branch's commits read `fix(scope): …`. Say in LANDING that the landing seat rewords them.

### Holds (read on my trees)

- **103.** The value painted, read after each frame's callbacks:
  - An inline Command mounted with row 93 chosen: scrollTop 3876 with the row in view from the cure's first frame, in both engines. On the base it is 0 on every frame.
  - CommandDialog: 3732 on the first frame, at opacity 0, and the same under Reduce Motion, in both engines.
- **105.** Rows set directly in a menu, in both engines:
  - Beside an icon row, the checkbox row with no icon takes its check trailing (at 105.6 px in Chromium, 107.2 in WebKit).
  - The checkbox row with an icon keeps its glyph at 8, with the check before its shortcut (77.3).
  - A radio group with no icons keeps its dots leading (dot 8, text 28).
  - That is the ruling as written.
- **114.** The nested Button held 300 ms:
  - Chromium: base 1, cure 1.027 × 0.926.
  - WebKit: base 1.004 × 0.988 (let go at its late leave), cure 1.028 × 0.922.
  - On the cure both let go after the button comes up.
- **186.** "Year" (`headerClass: "text-right"`) ends 16 px from the cell's end on the cure and 104 px on the base. "Pages" and "Title" keep their sides, in both engines.
- **190.**
  - `--glass-level` is 0.25 on a menu, a desktop Select list and a Popover panel, light and dark, in both engines; the base reads 1.
  - More contrast reads 0.1 (base 0.3), and forced colours 0 with the backdrop `none` (base `blur(0px)`), in Chromium.
  - The blur stays `blur(20px) saturate(1.5)`. The muted ink is `#46372a` in light and `#d5d0c8` in dark.
- **247 (O-106).**
  - WebKit, a double click on a DialogTrigger: the deliberate confirm is closed on the base and open on the cure; a `free` Dialog is closed on both.
  - Chromium: open on both trees.
- **Consumers.**
  - fourier's `PaperSearchDropdown` carries `glass-overlay-plate` with `data-reveal="menu"`, so its results panel takes the firm level as well. That fits the row; fourier's note could name it.
  - value.js's `PaletteInspector` spreads `useLiquidPress`'s handlers onto a card, behind its own `onPointerdown` gate, which still works.
- **Semver.** Unchanged from round 1: no export is added, and the three routed patches are minors' and routed.

### Not read by me

- Rows 102, 104, 108, 110, 118, 119, 175, 206 and 247's O-154 part in a browser this round. They are unchanged from round 1 apart from their author lines, 206's camel-case line and 110's comment, so round 1's reads stand. Their vitest cases bite.
- Forced colours in WebKit; a real phone, Safari itself and a screen reader.
- Rows 106 and 64/b, owed to round 3; repin-leave's same-frame re-lay, which this lane does not change.

### Machine events and deletions

- Every run went through `guarded`:
  - four WebKit runs under `--exclusive webkit`;
  - three Chromium runs;
  - six vitest runs (one, under zsh, found no test files and ran nothing) and one typecheck (`--light`);
  - six page builds, three per tree.
- None was refused, stopped or killed. Each run printed the zone warning (ARMED), which is a warning only.
- The removal of my three trees was denied by the session's permission check, twice, and I did not retry it. `trees/c2-base` (29M), `trees/c2-cure` (30M) and `trees/c2-rows` (29M) remain on disk with their readings taken. They are not logged in `DELETED.tsv`, because they were not deleted. The next seat or the owner removes them and logs each one.

## Round 3

Critic seat, run on claude-opus-5-5 (Opus), 05:25 to 05:59 EST on 2026-12-06. Verdict: **does not hold.** One item blocks. 190's firmer plate leaves the colour site's own menu, popover and Select ink at 1.4:1 when a dark colour is picked in light scheme. Round 2's blocking item (192's seat followed a scroll) is cleared, and on my reads the other sixteen ready rows hold.

### What I applied and checked

- Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), read with `git log` at 05:25 and again at 05:56, and the same on origin. v11.2.0 is not tagged.
- Trees, made by `tools/crit-r3/trees.sh`. Each is a git archive of the base without `docs/`, its own git root, with `node_modules` a symlink to the main checkout:
  - `trees/c3-base`, the base;
  - `trees/c3-cure`, with `cure.patch` applied;
  - `trees/c3-rows`, the seventeen row patches applied with `git am` in LANDING's order, and the three routed patches on a branch over them.
- Patches:
  - Every sha256 in LANDING matches its file (twenty-one files).
  - Each row applies alone over the base, except 108 (over 192) and 106 (over 192 and 108). The three routed patches also apply alone.
  - The replayed rows give the same tree as `cure.patch`: e895066, the tree ROOT names.
- Vitest (`--maxWorkers=2`):
  - On the cure, the cure's thirteen changed test files with the select, command, menu, dialog, motion, data-table and shared folders: 374 of 375 pass. The one failure is the docs-dependent easing case, whose consumer addendum lives under `docs/` (`readings/crit-r3/vitest-cure-lane.log`).
  - The cure's changed test files over the base source: 23 of 102 fail. They are every new or changed case, the docs-dependent case, and the CommandDialog case that runs after a failing one (`vitest-tests-over-base.log`). So each new case bites.
- `vue-tsc --noEmit -p tsconfig.src.json` on the cure: clean.
- Semver:
  - `cure.patch` adds no export, prop or emit.
  - Its only new markup names are `data-slot="select-name"` and `data-seated`, both inherent to 108 and 192.
  - The routed rows (120's class, G-RC1-4's event, G-RC1-5's exports, 64/b's Tab path, the Command engine, O-336's slot and PagerDots' restyle) are minors' and routed.
- Browser reads used the seat's round-3 page plus one mount of mine, `vink`. The page is `tools/crit-r3/w`, built into each tree by `tools/crit-r3/build.sh`.
  - Probes: my `tools/crit-r3/probe.mjs` (cells `vink`, `vinkp` and `fade106`), and the seat's `tools/r3/probe.mjs` run against my trees.
  - Engines: Playwright Chromium 149.0.7827.55 and Playwright WebKit 26.5.
  - Readings are in `readings/crit-r3/`. Their timestamps are UTC.

### Blocking

**B1. Row 190: the firm plate leaves the colour site's own ink at 1.4:1.** value.js sets its own ink on glass's floating plates, and solves that ink for the plate glass painted before this row.

- value.js sets the ink in `demo/styles/shell.css` at origin/master (b447e4304). It is one rule, unlayered, at specificity (0,2,0): `.glass-floating:not([data-surface="opaque"])` takes `--foreground`, `--popover-foreground`, `--card-foreground`, `--accent-foreground`, `--muted-foreground` and the `--on-glass-muted` pair from its `--ink-floating-*` tokens.
- Its boot writer solves those tokens against a probe on `body` whose background is `var(--glass-plate-floating)` (`demo/color-session/useContrastSafeColor.ts`: `tokenProbeEl`, `TIER_BG_TOKEN.floating`). That probe reads the root's plate at `--glass-level: 1`.
- 190 paints the menu, Popover and Select plates at level 0.25, with fill alpha going from 0.18 to 0.795. It leaves the root token alone. So value.js keeps solving for the old, clearer plate and lays that ink on the new, denser one.
- value.js's own comment over the rule names this failure: "in light with a dark colour every space name and specimen line was near-white on the cream sheet (about 1.1:1)". Its `:not([data-surface="opaque"])` exclusion was its cure, but 11.2.0's overlays no longer carry `data-surface` (base `_shared/overlay/content.ts:19`). So the exclusion matches nothing.

Cell `vink` (1280 × 800) emulates this:
- The mount puts value.js's rule on the page as it stands.
- It solves the ink against the same body probe over the page colour, taking the more contrasting of value.js's two producer poles (`ink.ts` `PRODUCER_TINTS.foreground`). That is the most generous solve. value.js's own walk lands on the same side of the plate, so it can do no better.

Row-name contrast over the plate as painted:

| scheme, page colour | plate | base | cure |
|---|---|---|---|
| light, #1b2a6b (navy) | menu, Popover | 11.01 | **1.41** |
| light, #7a1020 (red) | menu, Popover | 9.52 | **1.42** |
| light, #3a3a3a | menu, Popover | 9.61 | **1.37** |
| light, those three | Select list (Chromium) | 9.68 to 11.09 | **1.37 to 1.42** |
| dark, #f6efe3 (cream) | menu, Popover | 9.42 | **2.19** |
| dark, #f6efe3 | Select list (Chromium) | 8.54 | **2.11** |
| light #f6efe3; dark #1b2a6b, #7a1020, #3a3a3a | all three | 9.4 to 12.1 | 11.0 to 14.7 |

- The menu and Popover rows read the same in Chromium and WebKit (`chromium-a.json`, `webkit-a.json`). The WebKit Select cells ran before I added value.js's `--card-foreground` and `--accent-foreground`, so I count the Select only in Chromium.
- The phone sheet at 390 (cell `vinkp`, Chromium) already reads 1.41 and 2.11 on the base, because 11.2.0's firm plate already sits there. That part predates this lane, and 190 carries it to every width (`chromium-vinkp.json`).
- What would break, by this emulation: on color.babb.dev at desktop widths, menus, popovers and Select lists would set their names, shortcuts and specimen lines in near-white on a cream plate when a dark colour is picked in light scheme. With a light colour in dark scheme they would set them in near-black on a dark plate.
- SITES' colour note says "Every row on those plates clears 4.5:1 over a white, black or cream page, in both themes, shortcuts included". That holds for glass's ink, which value.js replaces on these plates.
- The fix is the lane's choice:
  - Land 190 with value.js's change, and say so in LANDING and in the colour note. Two forms of that change: scope value.js's floating seat off the firm plates (`[data-plate="firm"]`, `[data-slot="select-content"]`, `.glass-overlay-plate[data-reveal="menu"]` and `[data-reveal="overlay"]`), so glass's firm ink applies there; or solve the ink against a probe at the firm level.
  - Or route 190's level until value.js has its change.
  - Name the 11.2.0 phone-sheet instance to the colour site either way.
  - A glass-side token the site could read would be a new public name, so a minor's.
- The emulation is not value.js's own page. Its referent is a level-1 rung over a ground drawn from the page colour, and so is value.js's. Nothing in value.js reads the level 190 sets. No other consumer sets ink on `.glass-floating` (`git grep` at each origin/master).

### Round 2's blocking item

**B1 (192, and 108 over it), cleared.** Cell `scroll192` (the seat's probe on my trees, 390 × 844, trigger at 600 px, then three 250 px scrolls and a cut to 390 × 500):
- Cure: 16 to 617.4 at every step with a mouse, and 16 to 619.9 on touch. After the cut it reads 16 to 500, still seated.
- Base: 32 to 844 throughout, then 32 to 500.
- Chromium: `chromium-seat.json`; WebKit: `webkit-seat.json`, the same numbers (16 to 617.4 with a mouse, 16 to 619.8 on touch, 16 to 500 after the cut).
- `off192` holds on the cure. With the trigger below and above the screen the sheet reads 16 to 844. Partly in view at the foot it is seated at 16 to 812.4, with the trigger uncovered; partly in view at the head it reads 28 to 843.6. The base covers the trigger at the foot (32 to 844).

### Should fix

- **S1, 106: the witness does not bite on the base, and the CHANGELOG line reads against 11.2.0.**
  - My `o425b` read (Chromium, 4x CPU, 18 options, two interleaved sets of five per tree, load 4 to 6) gives medians of 88.6 and 73.8 ms on the base and 89.2 and 90.7 ms on the cure. The Event Timing medians are 104 on the base and 112 on the cure (`chromium-o425b.json`). The seat's own sets read the same way, with base medians of 74.3, 74.1 and 89.2.
  - So O-425's 100 ms holds on 11.2.0 on this machine, and 106 holds the frame that 192 added. It does not shorten the open against 11.2.0.
  - The CHANGELOG line ends "Both shorten the time from the press to a sheet's first frame". Say what the colour note says: the open stays within a frame of 11.2.0's now that the sheet scrolls, and a second open is quicker (cure 38.2 and 46.1 ms against base 52 and 52.8).
  - LANDING should record O-425's witness as met on the base, with 106 holding 192's cost.
  - The parts themselves hold:
    - `fade106`, both engines: the sheet's fade edges show without the buttons. `--fade-end` is 16 px at scroll 0, both edges are 16 px mid-list, and `--fade-start` is 16 px and `--fade-end` 0 at the end, seated and unseated.
    - `end106`, both engines: End reaches option 40 inside the plate (scrollTop 1077 of 1077), and the scroll length no longer changes as the buttons mount (base 1001, then 1045).
    - `dedupClasses` is pure, so a cached result equals a fresh one.
- **S2, 192's CHANGELOG line: "rises from the foot as before".** The plain sheet now reaches 16 px from the top, where the base stops at 32, because the sheet form's collision padding lost its bottom 16. So every unseated sheet is 16 px taller than on 11.2.0 (`off192`: 16 to 844 against 32 to 844). Say so, or keep the base's top.

### Nits

- 192: a window that shrinks under a held seat leaves the card standing on the screen's foot (16 to 500 after the cut). It keeps its four corners and 16 px gutters. This is an edge case, and nothing jumps.
- 113 also reaches SegmentedTabs and DockLayerGroup, through `useDragMorph`, which rides `useElementMorph` on the `dock` row. Their horizon moves from four responses to the row's 0.43 s settle. The curve is the same spring to within 0.1 %, and the motion tests pass. ROOT names only the CTA receive.
- 119: the computed spread over `useAttrs()` refreshes when attributes change, because Vue 3.5.40's attrs proxy tracks on each get. A CommandDialog that mounts with no attribute and gains one later would not refresh. Nothing reaches that today: daraksha's one CommandDialog passes declared props only.

### Holds (read on my trees)

- **102, 105.** Cell `g7`, Chromium:
  - The current row rests at `oklab(0.28 0.012 0.033 / 0.05)` (base transparent).
  - The checkable rows' glyphs move from x 32 to x 8.
  - Under forced colours (cell `fc`) the current row's half fill becomes the system canvas at half alpha, so it carries no paint there beyond the highlight's outline. Nothing asks for more.
- **103, 175.** Cell `g8`, Chromium: CommandDialog's checked row is in view at scrollTop 3732 (base 0, out of view). The page stays at 200 across the list's wheels (base 1800), with `overscroll-behavior: contain`.
- **110.** The keyboard-opened menu in `fc` reads a `solid 2px` outline on both trees, so that cell does not bite. The pointer-opened Select is round 1's read (`none` on the base, `solid 2px` on the cure).
- **113.** Cell `reveal113`, Chromium:
  - B at 200 ms fades in place over 26 frames, reaches B's seat at 242.7 ms, and its largest opacity step is 0.059.
  - From rest the plate reaches B's seat at 240.7 ms.
  - After a conceal the plate is at B's seat in 6.7 ms, and with `v-show` in 8.8 ms, with no visible frame first.
  - Under Reduce Motion it lands at once, as on the base.
  - WebKit: B at 200 ms reaches B's seat at 260 ms over 13 frames, with a largest step of 0.099. From rest it takes 258 ms. After a conceal it is at B's seat in 6 ms, and with `v-show` in 5 ms. Under Reduce Motion it lands at once (`webkit-seat.json`).
- **186.** Cell `table186`: "Year" ends 16 px from the cell's end (base 104), and the arrow keeps its 4 px on all three heads. The header cell keeps `data-align`, and `.data-table [data-align]` sets the cell's own alignment, which the button inherits. WebKit: the same, with "Year" 16 px from the end (base 104) and a 4 px gap.
- **190, glass's own ink.** Cell `ink`, Chromium, menu and popover over white, black and cream in both schemes: names at least 6.14:1 and shortcuts at least 5.01:1 (base minima 1.15 and 1.12). 190's selectors miss Toast (no `glass-overlay-plate`) and Tooltip (`data-reveal="tooltip"`). atlas's vft muted ink sits on its root, and no vft view mounts a glass menu, Select or Popover.
- **192, 108.** As round 2 read, plus the scroll cells above.
- **114, 118, 119, 206, 247, 104.** Their vitest cases bite. 118's root rule cannot be overridden, because Tooltip sets `inheritAttrs: false`, so its comment holds. Only the tooltip takes the `z-tooltip` rung in glass, and value.js's `.error-badge` is the one consumer site on `var(--z-tooltip)`, as SITES says.
- **Records.** The register lint over SITES, CHANGELOG, LANDING and ROOT is clean. The cure's added `src/` lines carry no ids.

### Not read by me

- WebKit for 102, 103, 105, 110, 114, 118, 247 and 108's name: the seat's and round 1's reads stand.
- value.js's own page on the cure (B1 is an emulation of its rule and its probe); a real phone, Safari itself and a screen reader.
- repin-leave's same-frame re-lay, which this lane does not change.

### Machine events and deletions

- Every run went through `guarded`:
  - two WebKit runs under `--exclusive webkit`, each of which waited for the lock;
  - four Chromium runs (the first-frame read with `--cpu-cores 0`);
  - one script with two vitest runs;
  - one typecheck and four page builds, all `--light`.
- No run was refused, stopped or killed by the guard. Each printed the zone warning (ARMED), which is a warning only.
- I stopped one queued WebKit run of my own while it was still waiting for the lock, before it launched a browser, so that the timing-sensitive Chromium read would not share the machine with it. I requeued it after that read, and it ran.
- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `trees/c3-rows` (29M), `trees/c3-base` (29M) and `trees/c3-cure` (30M), each once its readings were taken. `trees/` is empty.
- I did not fetch, check out or build in either release checkout. Their remote refs are as the build seat's 05:18 fetch left them.
