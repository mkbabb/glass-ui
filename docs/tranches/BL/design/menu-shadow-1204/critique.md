# A surface's own trigger closes it in a shadow root: critique

## Round 1 (critic: claude-opus-5-5, 2026-12-05, 02:26 to 03:10 by this Mac's clock)

**Verdict: holds after fixes.** One item blocks: B1, the record's touch claim, which is wrong and goes out in the notes to Home Assistant and the other sites. The code holds as cut. It bites on the base and holds on the cure in Chromium and in Playwright's WebKit, in light and dark, under Reduce Motion, and with the spring's motion on. It stacks with every queued row, adds no public name, and changes nothing for any consumer I read. Five smaller defects and five notes follow.

### What I read and on what

- `release/11.2.0` read at 02:27 and again at 02:59: `90cb12268` both times (the touch-press row on top of `76414be25`), the head LANDING names. `v11.2.0-rc.4` is `7985347cf`.
- The whole record: ROOT.md, LANDING.md, SITES.md, `rows/menu-shadow-1120.patch` (sha256 `9c00a713…0a6`, 15,154 bytes, as LANDING gives) and the build's tools and readings. I also read the source the patch touches and its neighbours at `90cb12268`: `leaving-popper.ts`, `outside.ts`, `shadow-modal.ts`, `exit-press.ts`, `DropdownMenu.vue`, `DropdownMenuTrigger.vue`, `DropdownMenuContent.vue`, `PopoverContent.vue`, `DialogContent.vue`, `SheetContent.vue`, `CommandList.vue`, and the dock's focus handlers. From reka-ui 2.10.1 (the main checkout's `node_modules`) I read `DismissableLayer.js`, `DismissableLayer/utils.js`, `handleAndDispatchCustomEvent.js`, `DropdownMenuContent.js`, `DropdownMenuTrigger.js`, `PopoverContentNonModal.js`, `PopoverTrigger.js`, `DialogContentNonModal.js` and `DialogTrigger.js`. I did not read 2.11.0 or 2.12.0 again; those readings are the build's.
- Two trees, each `git archive 90cb12268` without `docs/`, its own git root, `node_modules` a link: `trees/c1` with the patch's tests alone (`git apply --include='tests/*'`), `trees/c1s` with the whole patch. Both were deleted at 03:02, once their readings were taken, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` (28 MB and 29 MB).
- Every run went through `guarded`, and every WebKit run through `guarded --exclusive webkit`. None was refused or stopped by the guard. I queued a first WebKit run at 02:37 and stopped it myself at 02:43, while it still waited for the lock and before it started (`critic-r1/readings/base-webkit.guard.txt`). Every WebKit reading then ran in one session, 02:56 to 03:01 (`critic-r1/tools/webkit.sh`).
- My own cases are in `critic-r1/tools/case/` (they go in a tree at `tests/components/_shared/critic/`). The runners are in `critic-r1/tools/`, and every reading is in `critic-r1/readings/`.

### What holds, read again

- **The cause.** As ROOT says. reka's document `pointerdown` listener reads the retargeted host. For a mouse it dispatches `interactOutside` synchronously inside that listener, so the press's `composedPath()` is live when glass's handler runs. Each of the three contents tests `trigger.contains(event.target)`, each trigger toggles on click, and glass never cancelled. Vue's `mergeProps` runs glass's listener before reka's own in all four contents, so glass's cancel lands before reka's test reads `defaultPrevented`. In the Dialog's non-modal content, that also keeps reka's `hasPointerDownOutsideRef` unset.
- **The witness, on `90cb12268`** (the row's `trigger-press.browser.test.ts`, 30 cases):

| engine | tests alone | the patch | file in `critic-r1/readings/` |
| --- | --- | --- | --- |
| Chromium | 8 failed, 22 passed | 30 passed | `base-chromium`, `cure-chromium` |
| WebKit | 8 failed, 22 passed | 30 passed | `base-webkit`, `cure-webkit` |

  The 8 are the ones ROOT names, each at "closed by its trigger".
- **My cases** (`critic.browser.test.ts`, 50 cases; the `OBS` lines are readings, not assertions):

| engine | tests alone | the patch | what still fails with the patch |
| --- | --- | --- | --- |
| Chromium | 16 failed, 34 passed | 48 passed, 2 failed | menu and popover in a closed shadow root (D2) |
| WebKit | 16 failed, 34 passed | 46 passed, 4 failed | menu, popover, Dialog and Sheet in a closed shadow root (D2) |

  With the patch, these hold in both engines:
  - two open shadow roots deep, the content in the inner root or in `body`, as Home Assistant nests its cards: each of the four surfaces closes once on its own trigger and stays closed, and a press beside it or on the page still closes it (red on the base for the trigger, both engines);
  - the Dialog and Sheet with the spring's motion on, which the row's witness turns off (`motion: "off"` in its fixture): red on the base in a shadow root, green with the patch, both engines (D1);
  - the dock seat's `action="pointerdown"` trigger, on the page and in a shadow root: closes once and stays closed, on the base and with the patch, both engines. ROOT had this as read, not run;
  - a Popover with no trigger, placed against a `reference`: a press beside it and one on the page each close it, on the page and in a shadow root. The `o.trigger()` choice over the popper's fallback holds;
  - two menus in one shadow root: B's trigger closes A and opens B;
  - a tap on a non-modal Dialog's or Sheet's own trigger: see B1.
- **Styled.** The page and every shadow root load glass's stylesheet (tailwind, `tw-animate-css`, `src/styles/index.css` and the SFC sheets, built in memory). Each of the four surfaces, on the page and in both shadow-root placements, with the spring's motion on, closes once on its own trigger, stays closed, opens again, and closes on a press beside it and on the page:

| run | tests alone | the patch |
| --- | --- | --- |
| Chromium, light | 8 failed (every shadow-root case), 4 passed | 12 passed |
| Chromium, dark, Reduce Motion | | 12 passed |
| WebKit, dark, Reduce Motion | | 12 passed |

  My first styled run failed the Sheet's "closed by outside" on the page too: my page's outside button sat under the right-side Sheet. I moved the button to the bottom left and reran. The readings above are from the rerun.
- **Units.** `leaving-popper.test.ts`: 1 failed, 11 passed with the tests alone; 12 passed with the patch. The menu, popover, dialog, sheet, select and `_shared` suites, plus the two dock-overlay files: 51 files, 370 passed and 1 failed with the tests alone (the new case), 371 passed with the patch (`unit-c1`, `unit-c1s`). `vue-tsc --noEmit -p tsconfig.src.json` with the patch: clean.
- **Stack.** I stacked the four rows still queued against this patch on `90cb12268`: opening a dock moves no persistent seat (`G-1.patch`, `33a13d4718a21205`), the dwell fold (`dock-linger/cure.patch`, now `7ab178e10142c847`), and the run-mark lane's two rows (`gr-1-1120.patch`, `9f4c92d59559d64e`; `r68-1-1120.patch`, `bee5177321d8f4c2`). Each applies alone, all four apply together, and this patch applies over them and under them. Both orders give one tree (`2700805d`) (`stack.txt`). None of them shares a file with this patch.
- **Semver.** `_shared/overlay/` reaches no entry in `package.json`'s 70 exports, and no public barrel re-exports it, so `keepTriggerPress` is not a public name. A fix in a minor's candidate, as LANDING says.
- **Consumers.** Home Assistant's round 16 (`apx/ui-r16`, `945f342b9`, on glass-ui 11.1.4 and reka-ui 2.11.0) has `ownPress` at `frontend/src/cards/glass-day/phases.ts:179`, wired at `:319`, and the two `test.fails` cases in `tests/frontend/component/core/day_menu.component.ts:214`, as SITES says. Its handler runs before glass's and cancels the same events, and glass's bookkeeping reads the same `defaultPrevented` either way, so taking it out changes nothing. The house has no Popover and no `modal: false` Dialog or Sheet, and `phases.ts` is its one DropdownMenu site. On `origin/master`, atlas (`sci-report` and `atlas`), value.js, fourier-analysis, daraksha and gaggle have no `attachShadow`, `defineCustomElement` or `shadowRoot` outside notes. keyframes.js has one, in its ingest test. Gregg has no commits, and its tree has none. No consumer test I found reads focus after a trigger press closes a menu or popover. The focus reads I found follow Escape or the keyboard.
- **The owner's laws.** The cure is glass's at the shared seam (one helper, the leaving popper's `outside()`, the dialog family's `@interact-outside`), with an upstream note drafted for reka's own root. It adds no fallback, it makes no change instant, and it changes no motion. 25 source lines. `rg -P -i -f register-lint.pattern` on ROOT.md, LANDING.md, SITES.md and the patch: 0 hits each. The patch's src comments carry no ids.

### Blocking

**B1. The record says touch never set this off and the cure leaves touch unchanged. For the non-modal Dialog and Sheet that's wrong.**

- In Chromium on the base, a tap on the open trigger of a `modal={false}` Dialog or Sheet whose content is in `body`, with the trigger in a shadow root, closes it and opens it again ("closed by its trigger: expected true to be false", `critic-base-chromium.txt`, both surfaces). With the patch, both close once and stay closed (`critic-cure-chromium.txt`). In WebKit they pass on the base and with the patch.
- The cause is the focus, not the press. Chromium focuses a tapped button, and reka reads that focus as a focus outside, dispatched within the `focusin`'s dispatch. The patch reads its path and cancels it. A non-modal Dialog or Sheet lays no clear layer (`outside.ts`'s header says so), so nothing takes the tap first.
- So these lines are wrong:
  - ROOT, "A finger is spared ... the touch cases below close once and stay closed on the base and on the cure", and "The cure doesn't hold for a finger";
  - SITES' shared fault paragraph, "a finger never set it off, because a surface opened by touch lays a clear layer over the page that takes the tap". This goes out to Home Assistant and every other site;
  - LANDING's account of the touch cases, which covers the menu and the popover only.
- The fix:
  - Say it as measured: a tap is spared where the clear layer takes it (a menu, a popover); in Chromium a tap on a non-modal Dialog's or Sheet's trigger did the same thing through the focus it gives the trigger, and the fix covers that too.
  - Add the two touch cases (dialog and sheet, three placements each) to `trigger-press.browser.test.ts`'s touch block. They bite in Chromium and hold in both engines.
  - The CHANGELOG line doesn't mention touch and can stay.

### Smaller defects (fix in the same pass)

- **D1. The witness turns the spring off.** The fixture passes `motion: "off"` to the Dialog and Sheet, so the row's own witness never runs their default motion. I ran it, with and without the stylesheet, light and dark, under Reduce Motion: it bites and holds as the motion-off cases do. Drop `motion: "off"`, or add the motion-on cases, so the shipped path is the witnessed one.
- **D2. Closed shadow roots.** A document listener's `composedPath()` leaves out the nodes of a closed shadow root, so the cure can't see a trigger inside one. With the patch the menu and popover in a closed root still reopen in Chromium, and all four do in WebKit. Home Assistant's roots are open, so this is outside the report. ROOT's "The path lists every node the event crossed, through every shadow root" and the reka note's "through every shadow root" should both say open shadow roots, and ROOT's surface list should name the limit.
- **D3. The stack table is stale.** The dwell fold's patch is now `7ab178e10142c847`, not `88a75ae8c32ff9b0`, and the run-mark lane now has `gr-1-1120.patch` and `r68-1-1120.patch`, which LANDING calls empty. Both stack clean (above). Update the table.
- **D4. The patch carries rc.4's lines.** On `90cb12268` its hunks land at offsets of 11, 122, −10 and −43 lines, and its index lines name `7985347cf`'s blobs. The brief asked for a cut on the head as it stands. Re-cut it there.
- **D5. One line number.** ROOT's dock reference `useDockState.ts:524` is `:529` at `90cb12268` (`:115` holds).

### Notes

- **N1. A right press.** Before the patch, inside a shadow root, a right press on the open trigger closed the menu or popover. On the page it stays open, because reka's trigger test cancels it. With the patch it stays open in a shadow root too, in both engines (`OBS right-press`). That's correct and worth one line in ROOT.
- **N2. The focus half rests on reka's timing.** In Chromium the patch holds only because reka dispatches its focus-outside after two `await nextTick()`s. Those resolve in the microtask checkpoint inside the `focusin`'s dispatch, while its path is live. If reka ever moves that wait to a task, the focus outside would close the menu again on the press, and the click would reopen it. The browser test would catch that, but CI doesn't run it. ROOT gives the right conclusion from the readings; it should name this as the reason.
- **N3. The focus change on a page, measured.** With the patch, in WebKit, a press on its own trigger leaves focus on the trigger after a menu or popover closes, where the base left it on `body`. Chromium already put it on the trigger. `:focus-visible` stays false in both engines, so no ring shows. The dock seat's `action="pointerdown"` arm keeps focus on `body` in WebKit, on the base and with the patch, so dock seats don't change (`OBS focus-*`). It's Playwright's WebKit, not Safari, as SITES says.
- **N4. Already there before this patch, and the same kind of read.** In a shadow root, after a menu item closes the menu, focus falls to `body` in both engines, where on the page it returns to the trigger (`OBS focus-item-close`, base and patch alike). The leaving popper's `lost()` reads `document.activeElement`, which in a shadow root is the host: it is neither `body` nor inside the content, so glass cancels reka's return and returns nothing itself. This isn't this row's to fix, but it is the next read of the same kind, in the same file. Home Assistant's pick opens a confirm sheet, which takes focus, so it doesn't show there today.
- **N5. Not run by either seat.** The sub-menu's focus test and the Command list's root test stay read, not run, here too. ROOT names them and asks for a site's repro first, which is fair, since neither has a trigger that toggles on click.

## Round 2 (critic: claude-opus-5-5, 2026-12-05, 03:25 to 03:43 by this Mac's clock)

**Verdict: holds after fixes. Nothing blocks.** Round 1's blocking item is cured: ROOT, SITES and LANDING now say what a finger does, as measured, and the touch block covers all four surfaces in all three places. The source is round 1's line for line, and I took my own readings on this cut. The witness bites on the base and holds on the cure in Chromium and in Playwright's WebKit, plain and styled (dark, Reduce Motion, the spring on). On the cure, a mouse press or a tap on an open trigger changes `aria-expanded` once, on the default spring, in every place and both engines. The patch stacks with every row still queued, adds no public name, and changes nothing for any consumer I read. Three text fixes follow (the changelog line, one line of SITES, three code comments), with two smaller items and five notes. None of them changes what the code does.

### What I read and on what

- `release/11.2.0` read at 03:25 and again at 03:41: `90cb12268` both times. `v11.2.0-rc.4` is `7985347cf`.
- The whole record, round 1's critique, and `rows/menu-shadow-1120.patch` (sha256 `b8400c52…629d`, 15,795 bytes, as LANDING gives). Against round 1's cut (`readings/r1-menu-shadow-1120.patch`), only the two browser-test files differ. The five source files and the happy-dom case have the same lines.
- The source at `90cb12268` the patch touches and its neighbours: `outside.ts`, `leaving-popper.ts`, `exit-press.ts`, `shadow-modal.ts`, `DropdownMenu.vue`, `DropdownMenuContent.vue`, `PopoverContent.vue`, `SelectContent.vue`, `DialogContent.vue`, `SheetContent.vue`, and the dock's focus handlers (`useDockState.ts`).
- reka-ui 2.10.1 (the main checkout's `node_modules`) and 2.11.0 (Home Assistant's `frontend/node_modules`):
  - `DismissableLayer.js`, `DismissableLayer/utils.js`, `handleAndDispatchCustomEvent.js`, `DropdownMenuContent.js`, `DropdownMenuTrigger.js`, `PopoverContentNonModal.js`, `PopoverTrigger.js`, `DialogContentNonModal.js` and `DialogTrigger.js`;
  - for the reka note, `ContextMenuContent.js`, `MenuSubContent.js`, `ComboboxContentImpl.js`, `TooltipContentImpl.js` and `DrawerContent.js`.
  
  Every line ROOT cites holds, with one nit (N4). Each test the reka note lists is in that source as the note writes it.
- Two trees, each a `git archive 90cb12268` without `docs/`, its own git root, `node_modules` a link: `trees/r2b` with the patch's tests alone, `trees/r2c` with the whole patch. `git apply -v` lands every hunk clean, and the six index lines name `90cb12268`'s blobs. Two more git-only trees held the stack (`r2s`, `r2s2`). All four were deleted once their readings were taken, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- Every run went through `guarded`, and every WebKit run through `guarded --exclusive webkit`. None was refused or stopped. Each WebKit run waited for the lock and then ran. My tools are in `critic-r2/tools/`, my readings in `critic-r2/readings/`, and my cases in `critic-r2/tools/case/` (in a tree they go at `tests/components/_shared/critic2/`).

### What holds, read again

- **The cause.** It is as ROOT says, on 2.10.1 and 2.11.0 alike.
  - Each content's `mergeProps` runs glass's emitted handler before reka's own `onInteractOutside`, and reka's menu content returns at once on a cancelled event.
  - `SelectContent` uses the leaving popper but never calls `outside()`, and the Popover's hover arm passes no trigger, so neither changes.
  - ROOT's surface list is complete for what glass imports from reka: the dropdown and context menus and their sub-menus, Popover and HoverCard, Dialog (with the Sheet over it), Select, Tooltip, and Combobox (Command's list). glass imports no Menubar, NavigationMenu, DatePicker or Drawer.
- **The row's witness on `90cb12268`** (`trigger-press.browser.test.ts`, 36 cases):

| engine | tests alone | the patch | file in `critic-r2/readings/` |
| --- | --- | --- | --- |
| Chromium | 10 failed, 26 passed | 36 passed | `witness-base-chromium`, `witness-cure-chromium` |
| WebKit | 8 failed, 28 passed | 36 passed | `witness-base-webkit`, `witness-cure-webkit` |

  The ten and the eight are the cases ROOT names. In Chromium they are the eight press cases in a shadow root, plus the Dialog's and Sheet's touch cases with the content in `body`.
- **My cases** (`critic2.browser.test.ts`, 33 cases). Each of the four surfaces runs on its default spring, in the three places (on the page; in an open shadow root with the content in the root; with it in `body`). I press its open trigger once, by Playwright's mouse and then by its touchscreen. A MutationObserver's `oldValue` chain logs every change of the trigger's `aria-expanded` through that one press, and I record where focus ends. Last, a keyboard return: open by Enter, then Shift+Tab.

| engine | tests alone | the patch | file in `critic-r2/readings/` |
| --- | --- | --- | --- |
| Chromium | 10 failed, 23 passed | 33 passed | `critic2-base-chromium`, `critic2-cure-chromium` |
| WebKit | 8 failed, 25 passed | 33 passed | `critic2-base-webkit`, `critic2-cure-webkit` |

  - **Mouse, in a shadow root** (both placements, all four surfaces, both engines). On the base, `true -> false -> true`. With the patch, `true -> false`, with focus on the trigger.
  - **Touch, Chromium.** On the base, the Dialog and Sheet with their content in `body` go `true -> false -> true -> false` within the tap, as ROOT's spring paragraph says. In the other placements they change once. With the patch, all twelve change once.
  - **Touch, WebKit.** Each surface changes once, on the base and with the patch.
  - **Touch, menu and popover.** One change on the base and with the patch, with focus on `body`: the clear layer takes the tap.
  - **On a page.** The base and the patch each change once. In WebKit the patch moves the menu's and popover's focus from `body` to the trigger, as ROOT says. Chromium already had it there.
  - **Keyboard.** With each non-modal content opened by Enter, Shift+Tab keeps focus inside the content (it loops), in every place, on the base and with the patch, in both engines. So the keyboard never reaches the trigger, and SITES' "anything opened from the keyboard" holds as far as these cases reach.
- **Styled.** I ran round 1's styled cases on this round's trees. They load glass's stylesheet in the page and in each shadow root, and they run dark, under Reduce Motion, with the spring on:

| run | tests alone | the patch | file in `critic-r2/readings/` |
| --- | --- | --- | --- |
| Chromium, dark, Reduce Motion | 8 failed (every shadow-root case), 4 passed | 12 passed | `styled-dark-rm-r2b-chromium`, `styled-dark-rm-r2c-chromium` |
| WebKit, dark, Reduce Motion | 8 failed (every shadow-root case), 4 passed | 12 passed | `styled-dark-rm-r2b-webkit`, `styled-dark-rm-r2c-webkit` |

  Round 1's light styled runs used the same source at the same commit, so they stand.
- **Units.** `leaving-popper.test.ts` fails 1 and passes 11 with the tests alone, and passes all 12 with the patch. The wider suites and both type checks ran on the same source in the build's round and in round 1, and those readings stand.
- **Stack.** The four queued rows' patches have the sha256s LANDING gives. On an archive of `90cb12268`, two orders give the same tree (`3ce41647`) and keep every line of this patch (`stack.txt`): the four in order and then this patch, or this patch and then the four. The five landed rows are under the cut.
- **Semver.** None of `package.json`'s exports reaches `_shared/overlay/`, so the patch adds no public name.
- **Home Assistant.** Round 16 is now at `b3a9e5c1f` (round 1 read `945f342b9`).
  - `ownPress` is still at `phases.ts:179`, wired at `:319`. It reads the path the same way (`composedPath().includes(opener())`), so glass's cancel and its own agree. Nothing changes with both in place, and nothing changes when it goes.
  - `opener()` has a second use (the confirm sheet's return, `:201`), so SITES is right to name only the handler, its comment and its wiring.
  - The tripwire is the two `test.fails` cases at `day_menu.component.ts:214`, under "a bare glass-ui DropdownMenu, a second press of Playwright's mouse", as SITES says.
- **The other sites.** On `origin/master`, atlas (`sci-report` `bbcbd503`), value.js (`b447e4304`), fourier-analysis (`8fa4188`), daraksha (`2ae018b`) and gaggle (`648b2b05`) have no `attachShadow`, `defineCustomElement` or `shadowRoot` outside their notes. keyframes.js (`fae4b7c4`) has one, in its ingest test.
- **The dock.** In WebKit, closing a menu with its own trigger now leaves focus on that trigger, which can sit in a dock. The dock's `onFocusIn` only opens a collapsed dock, and nothing in `useDockState.ts` keeps a dock open on focus once the pointer leaves, so no dock stays open because of it. Chromium already worked this way.
- **The owner's laws.**
  - The cure sits at glass's shared seam with reka (the leaving popper's `outside()`, the dialog family's `@interact-outside`), with an upstream note for reka's own root.
  - It adds no fallback, makes no change instant and changes no motion. On the default spring each press now changes `aria-expanded` once, where the base changed it two or three times.
  - It is 25 source lines. The barrel's split is needed: on one line it would be 89 columns against `.prettierrc`'s 88.
  - `rg -P -i -f register-lint.pattern` finds 0 hits in each of ROOT.md, LANDING.md, SITES.md and the patch. The patch's src comments carry no ids.

### Blocking

None.

### Fix in the same pass (text only)

- **F1. The changelog line.**
  - Its title says "a menu, popover or non-modal sheet" and leaves out the Dialog, which its body names. Say "a menu, popover, or non-modal Dialog or Sheet".
  - "In Chromium a tap on such a `Dialog` or `Sheet` did the same" holds only with `motion="off"`. On the default spring the tap closed the surface, opened it and closed it again within the tap, and it ended closed (ROOT's reading, and mine above). Say what a reader on the default saw. For example: "In Chromium a tap on such a `Dialog` or `Sheet` whose content sat outside the shadow root also closed it and opened it again, through the focus the tap gives the trigger; on the default motion it then closed once more in the same tap. A tap now closes it once."
  - LANDING files the line "under Fixes", but rc.4's entry has no Fixes heading: each change is a bullet under the version's heading. Say "a bullet under the 11.2.0-rc.5 heading".
- **F2. SITES' "Still open."** "A menu or popover still reopens there" leaves out what ROOT's table has from round 1's reading: in a closed shadow root a non-modal Dialog or Sheet reopens too, in WebKit. Add it, so the note to every site matches ROOT.
- **F3. Three code comments still say every shadow root.** Round 1's D2 changed the record to say open shadow roots, but the code comments the patch adds weren't changed:
  - `leaving-popper.ts`: "A press on the trigger is never outside, shadow root or not";
  - `outside.ts`: "the press's composed path holds every node it crossed";
  - `leaving-popper.test.ts`: "The path runs through every shadow root".

  A closed root is the exception to each, and the record now says so. One or two words each ("in an open shadow root or not", "every node it crossed in open shadow roots", "every open shadow root").

### Smaller

- **S1. The touch block runs the Dialog and Sheet with the spring off.** It bites only there, because on the default spring the tap ends closed on the base too. So the shipped path's extra close and reopen within one tap isn't in the row's witness. A count of `aria-expanded` changes, as my case does, bites on the default spring in Chromium (Dialog and Sheet, content in `body`) and holds in both engines. It also makes "closes it once" in the press block literal: every press case in a shadow root changes twice on the base and once with the patch, in both engines. Round 1's D1 asked that the shipped path be the witnessed one, and this carries that to the touch block. It's a tests-only change, and the motion-off cases can stay beside it. My form, in `critic-r2/tools/case/critic2.fixture.ts`, is a MutationObserver on the trigger's `aria-expanded` with `attributeOldValue`, read back as the `oldValue` chain plus the current value, and `expect(flips).toEqual(["true", "false"])`.
- **S2. The stack table's G-1 row** says "queued" for rc.5, but `driver/RELEASE-TRAIN.md` section 10 moved G-1 (M-27) to 11.2.1 at 00:54. It still applies alone, over this patch and under it, so only the label is stale.

### Notes

- **N1. The modal arm.** DialogContent and SheetContent bind the cancel on the modal arm too. With the scrim and reka's body lock, no outside event there has the trigger on its path, so nothing changes, as ROOT's table says. If a consumer passes `disableOutsidePointerEvents={false}` to a modal surface and leaves its trigger pressable, a press on the trigger would now close it once, where the base closed it and opened it again. That is the same fix. I read this but didn't run it.
- **N2. Still unfiled from round 1 (N4 there).** In a shadow root, after a menu item closes the menu, focus falls to `body`, because the leaving popper's `lost()` reads `document.activeElement`, which there is the host. It isn't this row's, but it should be booked: 11.2.1's surfaces lane, beside the sub-menu and Command list reads ROOT names.
- **N3. The focus half's reach.** Keyboard Tab can't leave the open content, so a keyboard user never meets this fault's focus half. Its only roads are a pointer's own focus (Chromium's mouse press and tap) and the press itself.
- **N4. One citation.** ROOT gives `DismissableLayer/utils.js:95` / `:102` for reka's focus test, "the same `event.target` read". Those are the `handleFocus` lines; the read itself is `:99` / `:106`.
- **N5. Not run in this round:** real Safari (the machine law forbids safaridriver); reka 2.11.0 and 2.12.0 on this cut (the source is round 1's, whose 2.11.0 and 2.12.0 readings stand); the sub-menu and the Command list (read, not run, as ROOT says).
