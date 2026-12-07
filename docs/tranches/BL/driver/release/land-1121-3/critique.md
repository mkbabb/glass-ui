# glass-ui 11.2.1, the landing's third part: critique

## Round 1

Critic seat, `claude-opus-5-5`, 12:21 to 12:36 EST on 2026-12-07 by this Mac's clock. I did not
write the landing. Verdict: **holds after fixes.** Two sentences in the CHANGELOG commit claim more
than the landing's own readings show (B1, B2). Each is a one-line fix in that commit's place, and
nothing in `src/` has to change. Every row, its ruling's fixes, the boot graph and the ratchet
hold as recorded.

### What I read and ran

- **My own tree.** `trees/c1`: `git archive 63f2dc716` with `docs/` left out, made its own git
  root, `node_modules` linked to the main checkout's. Branch `base` is that commit. On branch
  `cure` I applied the landing's 21 patches (`~/.dev-logs/glass-1121/land3/patches/`) with `git
  am`. Outside `docs/`, `base` lists the same 1,704 paths and blobs as `63f2dc716`, and `cure` the
  same 1,709 as `fbd940fd7` (`git ls-tree -r`, compared by blob id). The release worktree is
  clean at `fbd940fd7`, and all 21 commits are Mike Babb's.
- **Each row against its lane.** `git patch-id --stable`: rings' twelve rows, the Slider's touch
  target and the caption test are their lanes' row patches byte for byte. Rings' `cure.patch`
  applied over the race row gives the tree after rings' twelve rows exactly. Over the head's
  rings row, the Chip flood's `cure.patch` differs from the landed row only by S1 (`glass-chip.css`,
  +4 -2: the comment and `inset: 0` in dark). Over the Chip row, item 70's `cure.patch` differs
  from the landed rows only in S2 (`escape.ts`, `TooltipContent.vue`, the three unit cases) and S4
  (`adaptive-legibility.css`, the walker gone from `dock-static-edge.test.ts`). Part two's
  critic's `capsule-race-cure.patch` differs from the landed race row only by N1 (the condition on
  the write, its comment and the third unit case). The four sha256 prefixes are the ones the
  rulings name.
- **Units** (`critic/r1/units.sh`, guarded `--light`): the race file and the Escape file on the
  cure pass 24 of 24. The cure's two test files over the base's source fail 11: the eight Escape
  cases and the race file's three new cases (Reduce Motion fade, long press, no capsule). The
  other 13 race cases pass on both (`critic/r1/units-cure.log`, `units-base.log`).
- **Builds** (`critic/r1/builds.sh`, guarded): on the cure, `npm run build` exit 0;
  `npm pack --dry-run` 3,274,331 B unpacked, 929 files, equal to `.bundle-ratchet`; typecheck
  exit 0 after the build; the demo build exit 0; `boot-graph.test.ts` 14 of 14. My reading of
  `dist-demo/index.html`: 57 modulepreloads and one entry, 507,706 B on the cure and 506,758 B on
  the base, the record's figures. The count holds because no new eager file is added. The chunk
  that held reka's `PopperContent` on the base is named `escape` on the cure, because the hook's
  module now comes first in it. "Not a new eager module" holds.
- **Browser tests:** `dock-static-nested`, `slider.touch-target` and
  `segmented-tabs.caption-floor`. On the cure: 17 of 17 in Chromium, and 17 of 17 in Playwright
  WebKit (`critic/r1/webkit.sh`, one `guarded --exclusive webkit` run per tree, queued at 12:30
  and admitted at 12:35). In WebKit, the cure's test files over the base's source fail 12 of 17:
  the Slider's four cases and eight of the static dock's ten, with its two hover cases passing.
  The caption test passes 3 of 3, since it holds what 11.2.0 already does. These are the
  LANDING's figures (`critic/r1/cure-btests-*.log`, `base-btests-webkit.log`).
- **The full suite** I did not run again. My tree is the head's, blob for blob, and the build
  seat's logs on the worktree itself (`~/.dev-logs/glass-1121/land3/head/`) read 362 files, 3,168
  passed and 5 expected failures; test:browser 59 of 59; verify:package exit 0.
- **The witnesses' readings,** summarized with the seat's own scripts: `esc2.py` over
  `escape2-{chromium,webkit}.json` (base, as cut and head, light and dark, 1440 and 390, both
  engines) reads as the LANDING's `escape2` table. `holdtable.py` over `hold-webkit.json` reads
  as the held-dock table: 15 of 15 acted under Reduce Motion on the base, 0 on the head, and the
  four errored cells it names.
- **Semver.** No new public name. Every custom property the diff declares existed on the base.
  `useLayerEscape` is exported only from the internal `_shared/overlay` barrel, which no
  `package.json` export or `src/index.ts` line reaches.
- **The writing law.** The register lint is clean on LANDING, SITES, ROOT, the 21 messages and the
  CHANGELOG's added lines. No internal ids appear in the messages, the CHANGELOG or the added
  `src/` lines. The one dated comment is in `tests/gates/boot-graph.test.ts`, in that file's own
  style.

### Blocking

- **B1. The ring line's "8.5:1 and up in light" is false by this landing's own reading.** The
  CHANGELOG's "Glass's focus rings are drawn in `--focus-ring-color` at full strength" says "now
  they read 3:1 and up on paper, cards, tinted cards and glass in both schemes, and 8.5:1 and up
  in light." LANDING's own table of every ring at rest on the head reads 4.83 to 15.71 in light in
  Chromium (lowest: SegmentedTabs on the glass sheet) and 6.98 to 15.71 in WebKit. Rings' own
  record has SegmentedTabs at 4.52 to 7.81 in light, the pager dot at 5.22 to 11.11 and the
  command field at 7.44 in WebKit (`rings-1121/LANDING.md`, "Round 1's cells"). The 8.5 is row
  140's figure for the main family (Button to disclosure, 8.54 and up), written before rows 138
  and 139 put the dot's and the tab's rings where they read lower. Fix in the CHANGELOG commit:
  "and 4.5:1 and up in light", or "most read 8.5:1 and up in light". No letter repeats the figure.
- **B2. The lead's "one Escape closes only the top layer, and marks the key for the page" covers
  layers that do not mark.** A glass Dialog or Sheet is not on the hook. Under one, a page
  listener still hears the key unmarked, and a page panel under it closes with it. The sci letter
  says so ("A glass Sheet or Dialog does not mark its own Escape yet"). The entry's bold heading
  makes the same broad claim, under the section headed "Dialog, sheets and overlays". The
  sentences after it name the layers that do mark, and they hold. The S2 ruling asks the line to
  claim what the cure does. Fix in the same commit: the lead reads "one Escape closes only the
  `Select`, `Popover`, menu, `Command` list or `Tooltip` on top, and marks the key for the page"
  (a submenu closes with its menu, as reka's menus do), and the entry adds the letter's sentence
  about a Dialog or Sheet.

### Each row, tried

- **The race row.** B1's rule (`:is([data-morphing], [data-fading])`) and B2's `pointerAtTouch`
  are as the critic cut them. N1 sits on the one write, `markRace(...)`, as one condition. The
  mark is read nowhere but `capsule.css`, whose rule already needs `[data-capsule]`, so N1 changes
  no paint. It keeps the attribute off a dock with no capsule. `data-capsule` comes from
  `rootBindings` whenever the slot is authored, so it is on the root before any flip. The mark
  outlives the Reduce Motion fade until the pointer moves or the dock folds. The rule keys on
  `[data-fading]`, so the capsule is live again once the fade ends: the three Chromium cells that
  act on the head press at 136 to 163 ms with the seat at 1.00, as the CHANGELOG's narrowed line
  allows. Edge, not built: on a hybrid device, a dock that slides under a still mouse after a
  finger's touch would find `pointerAtTouch` still set and raise no mark. That is the same family
  as S2, routed to the tenth dock pass.
- **Rings.** The rows are byte for byte, and five critic rounds stand behind them. I added nothing
  but B1.
- **The Chip flood's S1** is the dark rule's `inset: 0`, at higher specificity than the base rule,
  and the comment says why each scheme differs. The `edge` table bites on the row as cut and holds
  on the head in both engines.
- **The static dock's S4.** Each plate colour and the rest fill are `var(--card)`, and the five
  blurs and `--control-surface-blur` are `none`. At the dock's level 0 the copied recipes resolved
  to exactly the card, so the computed values are those of the row as cut, and the browser test
  holds them in both inks and both schemes. The base's
  `:is(.glass-capsule, .glass-capsule-track) { backdrop-filter: none }` is gone. The capsule reads
  `var(--glass-blur-floating)` and its track `var(--glass-blur-quiet)` at the element, so the
  dock's `none` reaches both. Every level-composed blur and plate token in `tokens/glass.css` is
  covered.
- **Escape's S2.** The order is `matches`, then `querySelector`, then `closest`. For a nested
  Popover the outer finds its own layer first in document order, and `covered()` lets the inner
  take the key. The Tooltip closes through `tooltipRoot.onClose()`, reka's own dismissal channel.
  reka's tooltip listener then finds the key marked and does nothing more. A dock seat's tooltip
  behaves as on the base: GlassDock's element-level handler sees the open layer and leaves the
  fold. ExpandableContainer's `layerAbove` already deferred to a tooltip that follows it.
  `useKeyboardShortcuts` listens on `window`, after the hook's `document` listener, so its
  `defaultPrevented` check applies.
- **The boot graph and the ratchet.** Both commits stand alone, give their reasons and are
  measured on the committed tree, as above.

### Notes (not blocking)

- **N1. The static dock's "a choice still shows."** The selected segment's fill reads 1.047 on
  its track in light and 1.078 in dark on the head, against 1.39 and 1.19 on the base with
  glass's ink. The sci letter says how the segment stands out: by its label, its lifted shape
  and its shadow. The CHANGELOG could say the same in a clause. The owner's question and the
  11.3.0 booking stand.
- **N2. "8:1" for the light glass Dialog's words** (CHANGELOG and the value.js, keyframes and
  fourier letters). The head reads 7.93 to 8.26. "About 8:1" holds.
- **N3. The record's "as `[data-surface="opaque"]` does"** (S4). The opaque rung sets its own
  `background` and the five blurs. It does not set the `--glass-plate-*` tokens, and its comment
  says why a nested surface under it stays translucent. The static dock matches it on the blurs
  only. The row's own comment says "as on an opaque surface", which holds for what a site sees.
- **N4. The Escape unit file leaks across cases.** As cut, the hover case fails only when the file
  runs whole and passes alone (`readings/units/escape-ascut-alone-opens-on-hover.log`). A failed
  case leaves its wrapper mounted, and with it the hook's `document` listener. LANDING says this.
  An `afterEach` that unmounts would make each red independent.
- **N5. An inline `Command` marks every Escape on its page.** Its combobox opens by default, and
  reka mounts a dismissable layer for its list. While the list is mounted and nothing follows it,
  any Escape on the page closes the list and is marked, so a page listener that checks
  `defaultPrevented` waits for a second press. On the base reka closed the list too, unmarked.
  Item 70's critic noted it ("An inline Command also closes and now marks"), and the ruling did
  not take it up. sci's `SciFilter` mounts its list only while a query is typed, so its reach
  there is narrow. Book it beside the held-open Popover and the shadow-root notes.

### Disk

- No run was refused or stopped. The guard admitted every run. The WebKit run waited about five
  minutes for the lock and then ran.
- At 12:36 I deleted `trees/c1` (39M, with its `dist/` 5.3M and `dist-demo/` 3.4M), after
  every reading was taken. I unlinked its `node_modules` link first. The deletion is logged in
  `~/.dev-logs/disk-reclaim/DELETED.tsv`. The empty `trees/` folder is gone too. What remains
  is `critic/r1/`: three scripts and their logs, the pack listing and the two eager-graph files.
- I changed nothing on any branch and nothing in the release worktree, and I wrote only in this
  folder.

## Round 2

Critic seat, `claude-opus-5-5`, 12:46 to 12:58 EST on 2026-12-07 by this Mac's clock. I did not
write the landing. Verdict: **holds after fixes.** Round 1's two items are cured as asked, and the
head's reads stand. Two more sentences in 11.2.1's CHANGELOG section claim what the release does
not do (B1, B2). Each is a CHANGELOG line, fixed in one new commit on top, and nothing in `src/`
has to change.

### What I read and ran

- **The branch.** `release/11.2.1` at `d33b59362`, 22 commits over `63f2dc716`. Round 2's one
  commit changes only `CHANGELOG.md`, 10 lines in and 6 out, every hunk above `## 11.2.0` (line
  581). The worktree is clean. The scratch tree's `land3f` is at `aebc280`, as ROOT says.
- **My own tree.** `trees/c2`: `git archive 63f2dc716` with `docs/` left out, its own git root,
  `node_modules` linked. On it I applied round 1's 21 patches and round 2's one with `git am`.
  Outside `docs/` it lists the same 1,709 paths and blobs as `d33b59362` (`git ls-tree -r`,
  compared by blob id; the one extra row was my committed `node_modules` link).
- **Units** (guarded `--light`, `critic/r2/units-cure.log`): `layer-escape.test.ts` and
  `GlassDock.click-integrity.test.ts` on the cure, 24 of 24, as in round 1. A first run with the
  shipped-prose test added failed that file 2 of 6 with ENOENT on `docs/design/`, which my archive
  leaves out. The 24-case run overwrote its log. The seat's run on the worktree passes 6 of 6
  (`head-r2/prose.log`).
- **The head's reads** (`~/.dev-logs/glass-1121/land3/head-r2/`): build, pack, typecheck, demo
  build, boot graph 14 of 14, prose 6 of 6, vitest 362 files (3,168 passed and 5 expected
  failures), test:browser 6 files, verify:package, each exit 0. The pack is 3,274,331 B and 929
  files, equal to `.bundle-ratchet`, and its only Markdown is `MIGRATION.md` and `README.md`, so the
  CHANGELOG commit moves neither the ratchet nor the boot graph.
- **Round 1's B1.** "4.5:1 and up in light" holds. The lowest light ring is SegmentedTabs on the
  glass sheet: 4.52 in rings' record and 4.83 in this landing's `rings` cell. The pager dot reads
  5.22. Every other family reads 7.44 and up. The commit message's "Most do" holds too.
- **Round 1's B2.** The lead and the entry's heading name the five layers on the hook. I read the
  `escape` cell's raw cells (`readings/sci70/main-*.json`, both engines, 1440 and 390). On the head
  an Escape in a submenu closes the submenu and its menu, and the panel stays, with the key marked.
  A second Escape reaches the page unmarked. On the base all three close, unmarked. That is
  `DropdownMenuSubContent`'s hook closing through the menu's root, as reka's submenu does, so
  "a submenu closes with its menu" holds. ContextMenu renders through the same menu family, so
  "menu" covers it.
- **The Dialog and Sheet sentence.** Neither is on the hook, and the modal shortcut barrier lets
  Escape through, so a page listener under one hears the key unmarked. reka's Toast closes on any
  Escape that reaches `window` unmarked, so with a toast up, a Select's Escape now leaves the toast
  alone. That also fits "closes only the ... on top".
- **The writing law.** The register lint is clean on round 2's added CHANGELOG lines, its commit
  message, LANDING, ROOT and SITES. No internal ids appear.

### Blocking

- **B1. The lead's "every focus ring is an outline in `--focus-ring-color` at full strength, and
  it fades in and out" claims what its own entries take back.** The full-strength entry says three
  rings keep their own ink: the `.input-pill` class's ring, "still a faint shadow", the music
  staff's window and the Blob's ring. The fade entry says "The dock's ring and the Blob's ring are
  unchanged and still appear at once" (rings' rider 11: the dock ring "still cuts in"; the
  `.dock-icon-button:focus-visible` group in `dock/styles/index.css` sets its outline with no
  transition). The value.js, keyframes and daraksha letters each say the dock's ring still cuts.
  This is round 1's B2 again, for rings: rings' critics struck "like every other ring" from its
  lines (rings ROOT, N3), and the landing's lead puts "every" back.
  - Stacking makes it worse. The reduced-motion lead, already on `63f2dc716`, says "a dock's ring"
    fades where it cut, meaning a site's inset ring on `.dock-plate` (its entry's heading: "a ring
    on the dock's plate"). Next to this landing's "the dock's ring ... still appear[s] at once", a
    site cannot tell the two apart.
  - Fix, in one new CHANGELOG commit: the lead reads "glass's focus rings are outlines in
    `--focus-ring-color` at full strength and fade in and out, but for the few the entries name"
    (or "most focus rings ..."). The reduced-motion lead reads "a ring on a dock's plate" for "a
    dock's ring". The fade entry's heading, "Every focus ring fades in and out", drops "Every".
    Its body already names the two exceptions.
- **B2. "darker" is wrong in dark for a disabled Button's words and a Slider's marks.** The lead
  says "a disabled `Button`'s words, a destructive quiet or text `Button`'s words in light and a
  `Slider`'s marks are darker", and the controls entry says "A disabled `Button`'s words,
  `LabeledField`'s description in light and a `Slider`'s marks are darker". Only the destructive
  words and the description carry "in light". The row sets a disabled Button's ink to
  `oklch(from var(--foreground) l 0 h / 0.6)`, where it was at 0.5. It sets the Slider's mark
  default to `var(--foreground)` in both schemes, where it was 34 %. In dark `--foreground` is the
  light ink, so both get lighter: this landing's own dark readings rise from 3.71 to 4.24 to 4.63 to
  5.48 (disabled words) and from 2.70 to 13.09 (marks off the range), over a dark ground. A dark
  site that reads "darker" will see its marks turn into near-white dots. Fix in the same commit:
  "read more clearly", or "darker in light and lighter in dark". No letter carries the word for
  these. atlas's "darker in light" is about LabeledField and holds.

### Notes (not blocking)

- **N1. A held static dock still samples its plate.** I read this in the code and did not
  measure it. On a pointer hold, `GlassDock` mounts the grasp carriers inside `.dock-plate` whatever
  the backdrop mode. The static dock's plate sets `--glass-level: 1`, so the carrier reads
  `blur(calc(var(--glass-blur-resting-radius) * 1.625 * 1)) saturate(...) brightness(0.96)`. The
  plate is opaque, so the page behind the dock is not seen, but a backdrop surface is allocated
  while held. That is against the lead's "nothing in it samples a backdrop", the static arm's own
  comment ("no backdrop-filter surface is allocated") and sci's "nothing in it blurs a backdrop".
  It was already so on 11.2.0. Narrow the claim to "at rest", or hold the carrier at level 0 in a
  static dock, in the next dock pass.
- **N2. "its words read 4.6:1 on a card"** (the light Chip) is the untoned Chip's figure, 4.64. A
  toned Chip on a light card reads 3.94 (static) and 4.24 (pressable) in Chromium on the head
  (rings' rider 2, an owner question). "An untoned Chip's words" would match it.
- **N3. A `dismiss="locked"` Dialog does mark its Escape.** `DialogContent`'s `refuse` calls
  `preventDefault()`, but from reka's `window` listener, so a page listener added before the
  Dialog opened still hears the key unmarked. A `CommandDialog` marks through its list. The
  sentence holds for what a page listener under a free Dialog sees.
- **N4.** Rings' 137 heading, "A focus ring drawn as a faint shadow is an outline", is general
  while `.input-pill` keeps its shadow. Its list names the rings it means, so it holds, but B1's
  commit could make it plural ("The focus rings drawn as a faint shadow are outlines").
- Round 1's N1 to N5 stand as LANDING records them.

### Disk

- No run was refused or stopped. Every run was guarded `--light`, with no browser, and no WebKit
  lock was taken.
- At 12:56 I deleted `trees/c2` (31M), after its readings were taken. I unlinked its
  `node_modules` link first. I also deleted the two tree listings and the empty `trees/` folder.
  The deletion is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. What remains is
  `critic/r2/units-cure.log`.
- I changed nothing on any branch, in the release worktree or in the scratch tree, and I wrote
  only in this folder.

## Round 3

Critic seat, `claude-opus-5-5`, 13:15 to 13:30 EST on 2026-12-07 by this Mac's clock. I did not
write the landing. Verdict: **holds after fixes.** Both of round 3's commits do what round 2
asked, and the branch needs nothing more. The fix is in the letters and the record. Round 3
checked each letter's ring line against what its site mounts, and three of its readings are
wrong (B1).

### What I read and ran

- **The branch.** `release/11.2.1` at `72e05af35`, 24 commits over `63f2dc716`, all Mike Babb's,
  the worktree clean. Round 3's two commits change only `CHANGELOG.md` (26 lines in and 23 out,
  then 5 and 5), every hunk above `## 11.2.0` (line 583 at the head). `git diff --stat fbd940fd7
  72e05af35` lists `CHANGELOG.md` alone.
- **My own tree.** `trees/c3`: `git archive 63f2dc716` with `docs/` left out, its own git root,
  `node_modules` linked. On it, round 1's 21 patches, round 2's one and round 3's two with `git
  am`. Outside `docs/` it lists the same 1,709 paths and blobs as `72e05af35` (`git ls-tree -r`,
  by blob id). My archive's exclude first dropped `tests/docs/` as well; I put it back from the
  base before comparing.
- **Units** (guarded `--light`, `critic/r3/units-cure.log`): `layer-escape.test.ts` and
  `GlassDock.click-integrity.test.ts` on the tree, 24 of 24.
- **The head's reads** (`~/.dev-logs/glass-1121/land3/head-r3b/`): build, pack (3,274,331 B, 929
  files, equal to `.bundle-ratchet`), typecheck, demo build, boot graph 14 of 14, prose 6 of 6,
  vitest 362 files (3,168 passed and 5 expected failures), test:browser 59 of 59, verify:package
  CLEAN, each exit 0. The prose test reads only the 11.0.0 entry, so nothing in the suite reads
  11.2.1's prose; the lint and this read are its only checks.
- **Browser cells:** none. Outside `CHANGELOG.md` the head's tree is `fbd940fd7`'s blob for blob,
  and round 1's critic ran the item-70 browser tests on that tree in both engines.
- **The writing law.** The register lint is clean on round 3's two messages, its added CHANGELOG
  lines, LANDING, SITES and ROOT. No internal ids appear in the messages or the CHANGELOG.

### Round 2's items, as round 3 cured them

- **B1, the rings' lead.** "Most focus rings are outlines in `--focus-ring-color` at full
  strength, and they fade in and out" holds. The exceptions in the head's source are the
  `.input-pill` ring (a 30 % shadow, `control-surfaces.css`), the music staff's (its accent), an
  invalid field's (`--destructive`, `field/control.css`), the dock's ring
  (`.dock-icon-button` and its group set the outline with no transition on it, so it cuts) and
  the Blob's (a background gradient with no transition). The reduced-motion lead's "a ring on a
  dock's plate" matches its entry's heading. The fade entry's heading drops "Every", and its body
  names the dock's ring and the Blob's.
- **B2, "darker in light and lighter in dark".** The disabled ink is `oklch(from var(--foreground)
  l 0 h / 0.6)`, where it read `--opacity-disabled` (0.5). The marks' default is
  `var(--foreground)`, where it was 34 %. Both move as the line says, and the landing's readings
  agree (base / head: disabled words 2.57 to 3.14 / 3.14 to 4.12 in light and 3.71 to 4.24 / 4.63
  to 5.48 in dark). "A site's `--value-mark-color` still sets the marks" holds:
  `value-marks.css` reads `var(--value-mark-color, var(--_value-mark-default, ...))`, no glass
  rule sets the public token, and no consumer sets it on its `origin/master`.
  `--_value-mark-default` is private, so no new public name.
- **N1, "at rest".** I listed every `backdrop-filter` in the head's `src` that is not `none`.
  Inside a static dock at rest each resolves to `none`: the five rung blurs and the control blur
  by the static rule; `--dock-surface-blur`, declared on the dock's root as
  `var(--glass-blur-resting)`, so it resolves to `none` there; and the plate's own `none`. The
  grasp carriers exist only while a control is held ("at rest neither carrier exists",
  `grasp.css`). The rest carrier reads `--dock-surface-blur`. The grasp carrier multiplies by
  `--glass-level`, which the plate sets to 1, so it blurs while held, as the commit says. The
  focus veil is mounted only while engaged and portaled to the body, and the dissolve rule
  reaches only a closing overlay. The lead's "at rest nothing in it samples a backdrop" holds.
- **N2, the untoned Chip.** 4.64 in Chromium and 5.21 in WebKit (`chips`). keyframes' readout
  Chips are untoned on its `origin/master`, the square scene's (`SquareScene.vue`) too, which the
  record does not name.

### Blocking

- **B1. Three letters still say the rings fade where the site mounts a ring that cuts, and the
  record's reasons for keeping them are false** (`critic/r3/consumers.txt`, `git grep` on each
  ref):
  - **atlas** mounts glass's dock: `GlassDock` in `Dock.vue`, `DockControl` and `DockTrigger` in
    `VizPlate.vue` on its `origin/master` (`e46ec71`), and `GlassDock` and `DockControl` in
    `Dock.vue` and `PlateDock.vue` on its 8.0.0 line (`49100bc`). Its letter says "The rings also
    fade in and out instead of cutting", with no word of the dock's.
  - **gaggle**'s `origin/master` (`648b2b05`) has no glass-ui at all, so the letter's chips and
    sort headers are not there either. Every gaggle line that has them mounts `GlassDock` with
    `DockControl` and `DockTrigger` (`host-wk10`: `App.vue`, beside the Chips in
    `ItemFilters.vue`; `site-r-w6`: `PageDock.vue`). Its letter says "glass's focus rings are drawn
    at full strength and fade in and out instead of cutting".
  - **value.js** mounts glass's Blob with a press label. `HeroBlob.vue` imports `Blob` from
    `@mkbabb/glass-ui/blob` and passes `pressLabel`, "Pulse blob" on a GPU device and on the blob
    route, so the Blob renders its `.goo-blob-hit` button. Its ring is a background gradient that
    appears at once (`Blob.vue`, which this landing does not touch; the CHANGELOG says the Blob's
    ring "still appear[s] at once"). The letter says "The dock's ring is the one that still cuts."
  - LANDING's round 3 says value.js "uses no `.input-pill`, staff or Blob (`git grep` on its
    `origin/master`)" and "atlas's and gaggle's ring lines hold: neither mounts glass's dock.
    `SITES.md`'s opening list says so." The first two are false on those refs, and the opening
    list says nothing of atlas or gaggle.
  - This is round 2's B1 again, in the letters round 3 set out to fix. Fix, in `SITES.md` and
    LANDING only, with no commit: atlas's and gaggle's letters add "The dock's ring still cuts."
    after their fade sentence; value.js's reads "The dock's ring and the hero blob's ring still
    cut."; LANDING's sentence says what each site mounts; and SITES' opening list names the
    letters that now carry the dock's sentence.

### Notes (not blocking)

- **N1. The static dock's source comment still says what the lead took back.** In
  `adaptive-legibility.css` (row `156ef0ec5`): "A static dock's level is 0 and is never set above
  it, ... and no surface in the dock samples a backdrop". The next rule sets `.dock-plate {
  --glass-level: 1 }`, under which the grasp carriers blur while held. It does not ship (neither
  phrase is in the worktree's built `dist/`). Narrow it with the carrier's level-0 fix in the
  tenth dock pass.
- **N2. Marks under the filled range.** "each reaching the contrast its kind needs" holds on the
  track (15.76 in light, 13.09 in dark). Under the range the landing reads 1.09 / 1.30 in light
  and 2.25 / 7.55 in dark (`marks`). The Slider does not mark a passed checkpoint consumed (only
  `ScrollProgressRim` sets `data-consumed`), and its marks sit under its fill, so a passed mark
  stays ghosted in light and now reads at full ink in dark. The register's own rule swallows a
  passed mark, so I do not block the sentence. The new change in dark, and the two schemes
  disagreeing, belong to the Slider's next pass.
- **N3. `--opacity-disabled` no longer reaches a disabled Button's words.** It is still a public
  token (`tokens/manifest.ts`) with nine other readers. A site that set it to tune its disabled
  Buttons now gets 0.6. No consumer sets it for a Button: daraksha sets 0.382 on its head dock,
  where a `DockControl`'s icon still reads it. The entry says a site's `--value-mark-color` still
  sets the marks. One clause at the next CHANGELOG touch would say the words no longer follow
  `--opacity-disabled`.
- **N4. value.js's "every glass ring reads `--focus-ring-color` at full strength".** A refused stop
  colour (`GradientStopInspector.vue`, a glass `Input` with `:invalid`) rings in `--destructive`,
  as on 11.2.0. Round 3 chose "most" for the CHANGELOG lead for this reason. A red error ring is
  what a site expects, but the letter could add the exception in a clause.
- **N5. daraksha's static docks.** `HeadDock` and `PhraseTray` are `backdrop-mode="static"`, and
  no daraksha letter names the static row. Each holds only `DockControl` seats. Their fills come
  from tokens composed at `:root` (`tokens/sizing.css`), and their capsule hover's blur goes to
  `none` as the base's own rule set it. I found no change at rest by reading, and did not
  measure one.

### Disk

- No run was refused or stopped. One run, guarded `--light`, with no browser; no WebKit lock was
  taken.
- At 13:28 I deleted `trees/c3` (31M), after its readings were taken. I unlinked its
  `node_modules` link first and removed the empty `trees/` folder. The deletion is logged in
  `~/.dev-logs/disk-reclaim/DELETED.tsv`. What remains is `critic/r3/units-cure.log` and
  `critic/r3/consumers.txt`.
- I changed nothing on any branch, in the release worktree or in the scratch tree, and I wrote
  only in this folder.
