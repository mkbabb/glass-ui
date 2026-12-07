# The 11.2.x dock lane, round 4: root

Seat: claude-opus-5-5, BUILD round 4 of brief B5, 2026-12-07 from 01:44 EST by this Mac's clock (end time in `LANDING.md`). Nothing on any branch was changed, staged or committed. The patches, their states and what each stacks with are in `LANDING.md`; what each site sees is in `SITES.md`; the critiques of rounds 1 to 3 are in `critique.md`. Round 3's records are replaced by these; round 3's readings stay in `readings/r3/` and its tools in `tools/r3/`.

## Base, stack and tree

- **What moved since round 3.**
  - `v11.2.0` is tagged on `8c931641b`, which is also release/11.2.0's head (read at 01:44). Outside `docs/` it differs from rc.5 (`24cb192d1`) in the version, the ratchet, CHANGELOG, DESIGN, two token files, the pager-dots README and tests. No file under `src/components/dock` changed.
  - release/11.2.1 is cut from `v11.2.0`: 71 commits to `6eff5bca9` (the 11.2.1 version commit `0d247e5ba`, authored at 00:29, and the ratchet rebind at 00:42). It carries the three lanes this lane stacks over: the dwell fold (`5481c4655`, with the round-8 critic's two Escape cases), reduced-1121's rows 01 to 06 and 08 to 13 (row 07 waits for the owner), and controls-1121's 22 rows. It also carries menus, sheets, surfaces and demo. It is not tagged or published (`driver/release/land-1121/LANDING.md`).
- **Base.** release/11.2.1 at `6eff5bca9`, read at 01:44. That is the base the resume note names (release/11.2.0 rebased onto `v11.2.0`) with the stack it names (the fold, reduced, controls) as landed. Its dock files equal round 3's stack (`stack3`) byte for byte, apart from the dock's and the pager dots' READMEs and `GlassDock.linger.test.ts` (the fold's two added Escape cases). So round 3's dock readings on `stack3` read the same base, and this round's base cells read the same as round 3's `stack3` cells wherever both read one.
- **Tree.** `trees/d1`, reused. New tags, each built from the main repository's ref by `git archive` without `docs/` (`tools/r4/import.sh`; each checked equal to `git ls-tree -r` of its ref outside `docs/`):
  - `v1120` (`v11.2.0`), `fold1121` (`5481c4655`, `v11.2.0` with the fold as landed), `h1121` (`6eff5bca9`, the base);
  - `r4-replay`: round 3's twelve row commits cherry-picked onto `h1121` (`tools/r4/restack.sh`). All twelve applied with no conflict, and each one's added and removed lines are round 3's;
  - branch `r4` and tag `r4-d`: the rows again from `h1121`, with this round's changes folded into rows 01 and 04 and row 12 rebuilt over the new row 01 (`tools/r4/rows.sh`, `edit-row01.py`, `edit-row04.py`, `edit-row12.py`). `cure.patch` is `git diff h1121 r4`.
- **Witness page and probes.** The round-3 critic's page and probes (`tools/critic-r3/`), copied to `tools/r4/` and pointed at `trees/d1`, with one cell added (`cedit4`, below). Built by `tools/r4/build-pages.sh` three times into round 2's directories: over `h1121` (`page2-dist-stack`, the base), over `r4-replay` (`page2-dist-slim`, round 3's cure) and over `r4-d` (`page2-dist`, round 4's cure). Each bundle carries its tree's lines (checked by `grep` on the built CSS and script). After a comment rewrap in `capsule.css`, the page built again over the final `r4-d` matched the read `page2-dist` byte for byte.
- **Engines.** Chromium headless shell 149.0.7827.55 in one guarded run (`tools/r4/chromium.sh`), then Playwright WebKit 26.5 in one `guarded --exclusive webkit` run (`tools/r4/webkit.sh`), one browser at a time, a new context per cell and tree, each closed in a `finally`. The WebKit run waited from 02:21 to about 02:51 for the machine-wide WebKit lock, behind other sessions' runs, and finished at 02:53.
- **Unit witnesses** use `tools/r4/unit.sh`: guarded light vitest, `--maxWorkers=2`; with `--red`, the named source files go back to `h1121`'s (or `REDTAG`'s) for the run and return after.

## The round-3 critic's items

| item | round 4 | where |
| --- | --- | --- |
| B1. Row 01's lines claim "whether its seats fit or its run scrolls"; a run scrolled from its start still steps its leading corner, and on a scrolled vertical card the two seam corners part by up to 4.45 px during the open, where the base parts by 1.17 | Cured at its root for the seam: the card's growing corner moved off the plate's `--dock-cap-rest` onto its own property, read only by the outer corners and the cut cap's leading arm, so the seam reads the root's rest corner again. The scrolled cells read the base's gap, in both engines, light and dark. The leading corner's step at the morph's two ends is the cut cap's on every shape and every tree. It is narrowed out of the CHANGELOG, `SITES.md` and this file, named under "Not claimed" and routed with the plain dock's step | row 01, row 12 |
| S1. Row 04 counts `contenteditable="inherit"` or a value that is no keyword as editable | The press test asks the element itself (`isContentEditable`), so only text the engine edits counts. Read in both engines and in the unit | row 04 |
| S2. Row 04 prevents a middle press, which stops autoscroll | Only the main button's press is held. Read in Chromium and in the unit; WebKit's middle press reads the same on every tree | row 04 |

## Rows

### 01. The capsule's plates keep the dock's own corner (CAPSULE-RADIUS; round 1's B3, round 2's B2, round 3's B1)

- **Cause** (rounds 1 and 2). The dock's own plate takes `border-radius: inherit` (`dock.css`), and a capsule dock writes only the plate's seam corners, so its leading corners inherit the root's. A host rule on `.glass-dock` (the invitation's unlayered `border-radius: 999px`) reaches the plate, and the engine scales every corner by the plate's edge over the sum of its two radii, so a 999 px corner beside the seam's 28 px paints the seam at 0.5 to 1 px, square. On a card, the cut cap's keyframes left from the open card's 24 px while the card's corner grew from 16 with `--dock-expand-t`, so the open's first frame stepped 16 to 24 px.
- **Round 3's fault (the critic's B1).** Round 3 set the plate's `--dock-cap-rest` to the card's growing corner. The cut cap's trailing arm on that plate is the seam (`run.css`'s keyframes times the seam factor), and it reads the same property. So on a scrolled run, whose trailing arm rests at its `from`, the dock plate's seam corner followed the growing corner while the capsule plate's seam corner kept the root's 24 px. Round 3's "both seams keep the root's rest corner" held only while the cut cap was off.
- **Cure** (`capsule.css`).
  - Each capsule dock declares `--_dock-capsule-lead`: its rest corner, or on a card the corner that grows from the pill's to the card's with the scalar (the expression the shell's card rule uses). A dock inside a capsule dock declares its own.
  - It is read where the dock's own corner shows, and nowhere else: the dock plate's leading corners in every posture (counter-scaled by the plate's morph scale on the morph axis), the leading arm of that plate's cut cap, and the capsule plate's trailing corners.
  - The plate's `--dock-cap-rest` is no longer set. The root's rest corner stays on both seams, the cut cap's trailing arm, the folded face's corner (`morph.css`) and the run's clip.
  - With row 12, the shared keyframes in `run.css` read the leading arm's corner as `var(--_dock-cap-lead, var(--dock-cap-rest))`, and the capsule dock's own plate sets `--_dock-cap-lead` beside the two factors row 12 already sets. Any other plate has none of the three and reads the rest corner, 1 and 1.
- **Readings** (Chromium light, all capsule cells on the three trees: `readings/r4/chromium-light.json`, `.summary.txt`, `.seam.txt`). Cells as round 3's critic named them: `cap-…` (three seats that fit), `ovf-…` (twelve seats in a 300 px box, the run at its start), `end:ovf-…` (the same, scrolled to its end before the fold) and `plain-…` (overflowing, no capsule), for pill, rounded and card, horizontal and vertical, with a host corner of 999 px or none. Each rests open, folds by an outside press, rests folded and opens by hover, the plates' painted corners read every frame. A step is the largest change between two frames where the plate paints, in px.
  - **The seam on a scrolled run** (the largest gap between the two plates' seam corners, all on morph frames of the open):

    | cell | base | round 3's cure | round 4's cure |
    | --- | --- | --- | --- |
    | `end:ovf-card-v-none` | 1.17 | 4.46 | 1.17 |
    | `end:ovf-card-v-999` | 1.17 | 4.44 | 1.17 |
    | `end:ovf-card-h-none` | 12.83 | 13.11 | 12.83 |
    | `end:ovf-card-h-999` | 12.83 | 13.10 | 12.83 |

    Chromium dark reads the same (`end:ovf-card-v-none` 1.17, 4.45, 1.17; `end:ovf-card-h-none` 12.83, 13.1, 12.83). WebKit reads the same gaps (light: `end:ovf-card-v-none` 1.17, 4.36, 1.17; `end:ovf-card-v-999` 1.17, 4.39, 1.17; `end:ovf-card-h-none` 12.83, 13.11, 12.83; dark, on the base and round 4: `end:ovf-card-v-none` 1.17 and 1.17; `webkit-light.summary.txt`, `.seam.txt`, `webkit-dark.summary.txt`). The base's own gap comes from the reopened run: it comes back 4 px short of its end vertically (360 of 364) and 44 px short horizontally (312 of 356), so its trailing cut shows in part beside the capsule's round seam. Pill and rounded cells read 1 to 1.33 px vertically and 11 px horizontally, the same on the three trees.
  - **Seats that fit, and a run at its start** (as round 3):
    - Card: the corners ease 16 to 24 px over the morph at 0.56 to 0.67 px a frame in Chromium, fold and open, on round 3's and round 4's cures, and at 1.06 to 1.44 in WebKit, whose frames fall farther apart. The base steps 11.2 to 25.5 in both.
    - Rounded and pill: 0 on both cures. The base steps 11.2 to 25.5 on rounded and 0 on pill.
    - Host corner: the seam is round at rest (28 px on a horizontal pill, 32 vertical, 16 rounded, 24 card), where the base paints 0.45 to 1.03.
  - **Rest corners.** Open, folded and reopened read as round 3 on every cell.
  - **A dock inside a card capsule dock** (`nest`). The outer card's `--_dock-capsule-lead` is the growing corner and its plate's `--dock-cap-rest` is the root's 1.5rem (round 3 set it to the growing corner). The inner pill capsule dock and a capsule dock alone declare their own lead, their rest corner, and paint 28 px.
  - **Reduce Motion** (`chromium-reduce.json`, `chromium-reduce-dark.json`; the critic's `reduce.mjs`): `cap-card-h-999`, `cap-card-v-none`, `ovf-card-h-none`, `ovf-card-v-999`, `end:ovf-card-h-none`, `end:ovf-card-v-none`, `end:ovf-rounded-h-999`, `cap-rounded-h-999` and `cap-pill-h-999` light, and two dark, on the base and round 4's cure. Every fold and open ran the fade with nine copies. No plate or copy changed a corner between two frames where it paints, on either tree. On a card, the real plates change their corner once in each phase while hidden under the copies: both plates on the cure, and the dock's own plate on the base where no host corner is set (`tools/r4/copies.mjs`). WebKit, light, reads the same on `cap-card-h-999`, `end:ovf-card-v-none`, `end:ovf-card-h-none` and `cap-rounded-h-999` (`webkit-reduce.json`, `webkit-reduce.copies.txt`).
- **Not claimed.**
  - **A run scrolled from its start steps its leading corner at the morph's two ends**, on every capsule shape read, on the three trees. The cut cap comes off on the fold's first morph frame and comes back near the open's end, so the leading corner jumps from the cut to the rest corner and back. On round 4's cure: card 14 at the fold and 6 at the open, rounded 12 and 12, pill 12 and 12 horizontally and 16 and 16 vertically, and the same in WebKit on the cells it read. The base steps as much or more: the same on pill; with no host corner, card 14 and 12.8 and rounded 12.7 and 12.8; under a host corner, 22.3 to 28. Under Reduce Motion nothing steps where it paints.
  - **An overflowing dock with no capsule steps its leading corner at the morph's start** (`plain-…`): card 25 px horizontally and 12.9 vertically at both ends, pill 22.8 at the open, the same on the three trees. Round 3 traced the card's: its corner has no counter-scale through the morph on any card dock, so a cure changes every card dock's morph. The pill's step at the open is not traced.
  - **A reopened scrolled run comes back short of its end** (above), on the three trees.
  - All three are routed together (`LANDING.md`).

### 02. The separator's caps (row 95)

Unchanged from round 2 (patch sum unchanged). `border-radius: var(--radius-stadium)` on `.dock-separator`.

### 03. The tab seat's icon and word (row 100)

Unchanged from round 2 (patch sum unchanged). `gap: var(--icon-label-gap)` (4 px) on `.dock-tab-button`. Reduced-1121's row 06, landed on the base, changes the same file in another hunk.

### 04. A press between seats keeps focus where it was (row 97 (1), O-238 (1); round 1's B2, round 2's B1, round 3's S1 and S2)

- **Cause** (round 2). The run's pane (`.dock-layer--full`) and a layered dock's active face (`.dock-face`) carry `tabindex="-1"`, so a mouse press on the plate between two seats focused that container, and a key after it ringed the whole run or face.
- **Round 3's faults.**
  - S1: the press test named `[contenteditable]:not([contenteditable="false" i])`, which also names an element whose value is `inherit`, or not a keyword at all, outside an editing host. Such an element is not editable, so the base's press focused the run, and the cure let it.
  - S2: the listener prevented a press of any button. A middle press on a scrollable area starts autoscroll on Windows and Linux, and the run scrolls when it overflows.
- **Cure** (`GlassDock.vue`). The press target is the nearest element, from the one pressed up, that is either editable (`isContentEditable`) or matches the focusable selector (the shared `FOCUSABLE_SELECTOR`, any `[tabindex]`, a frame, media with controls). If that is the pane or the active face, the press is prevented. Only a main-button press is tested; any other button keeps its default.
  - A `False` island inside a host is not editable and matches nothing, so the climb reaches the host, as on the base.
  - An `inherit` span inside a host is editable and keeps its press.
- **Readings.**
  - Unit (`GlassDock.press-focus.test.ts`, 4 cases; `readings/r4/unit-new-cure4.log`, `unit-press-focus-r3src.log`, `unit-press-focus-h1121src.log`). The editing case presses a `plaintext-only` host, a `true` host with a bold run, a `false` island and an `inherit` span inside it, a `TRUE` host and a text field, each of which keeps its press, and a `false` span, an `inherit` span and a `contenteditable="yes"` span alone, each prevented. The first case adds a middle press on the pane, which keeps its default.
    - On the cure, all four pass.
    - With `GlassDock.vue` at round 3's, two fail: the first (its middle press) and the editing case (at the first span that is not editable, the `inherit` span alone).
    - With it at the base's, three of the four fail.
    - happy-dom reads `contenteditable=""` as `inherit` (its getter's default), where an engine reads an editing host, so that form is read in the browser cells only.
  - Browser, `cedit4` (the critic's `cedit3` with an `inherit` span inside the host and a `contenteditable="yes"` span alone): focus on a button outside the dock, then a click on each element, a Shift, and a read of the focused element and of whether the `mousedown` was prevented. `midgap` is a middle press on the run between seats.

    | target | base | round 3's cure | round 4's cure |
    | --- | --- | --- | --- |
    | `plaintext-only`, `""` and a bold run inside it, `TRUE`, `true` | the host | the host | the host |
    | a `False` island, an `inherit` span inside a `true` host | the host | the host | the host |
    | a text field, a `<summary>` | focused | focused | focused |
    | a `False` span alone | the run | the outside button | the outside button |
    | an `inherit` span alone | the run | the run (S1) | the outside button |
    | `contenteditable="yes"` alone | the run | the run | the outside button |
    | the run between seats, after a click in the field | the run | the field keeps focus | the field keeps focus |
    | a middle press on the run | not prevented | prevented (S2) | not prevented |

    Chromium light and dark (`chromium-light.json`, `chromium-dark.json`). WebKit light and dark (`webkit-light.json`, `webkit-dark.json`) read the same on every row but the middle press. There the press is not prevented on any of the three trees, round 3's included, and focus leaves the field for the page, so WebKit's cell does not tell the trees apart and Chromium's is the witness for S2.
- **Not claimed.** A middle press between seats focuses the run in Chromium, as on the base, so a key after it rings the run. Holding that press back is what stops autoscroll, so the row leaves it, and a right press likewise.

### 05. The reserve attribute (rows 94 and 128, O-395)

Unchanged from round 2 (patch sum unchanged). `[data-reserve]:has(.glass-dock)`.

### 06. The coarse floor (row 195, with O-104 (14))

Unchanged from round 2 (patch sum unchanged), with round 2's phone reading at 360, 390 and 430 in both engines. The DockTrigger paints a 34 px box and takes taps over 44 px through its hit slop.

### 07. The wait on web fonts (row 87)

Unchanged from round 2 (patch sum unchanged). It applies beside reduced-1121's rows 09 and 12 in `dockMorphMeasure.ts`, which are on the base.

### 08. A tap into a frame folds the dock (row 93, O-299 (c), O-243)

Unchanged from round 2 (patch sum unchanged). It applies on the fold as landed.

### 09. The bare rail's end dot (row 57, `3c24e5b4c`)

Unchanged from round 2 (patch sum unchanged). Controls' 0020 (`effce595d`, on the base) changes `PagerDots.vue` in another hunk.

### 10. A finger resting on the dock holds it open (the slider lane's note; round 1's B4)

Its lines are round 2's. Its sum moved only because `GlassDock.linger.test.ts`, one of whose cases it changes, carries the fold's two added Escape cases on the base.

### 11. Withdrawn

Controls-1121's row 0008 cures it in `useDragMorph.ts`, now on the base. Round 1's patch stays in `rows-r1/`.

### 12. The capsule's plate runs the dock's own cut-cap keyframes (DOCK-BYTES)

Rebuilt over round 4's row 01: round 2's lines, with the leading arm's `from` in `run.css` reading `var(--_dock-cap-lead, var(--dock-cap-rest))` in both axes, the capsule dock's plate setting `--_dock-cap-lead`, and the lattice test's pattern (`g-dock-lattice.test.ts`) accepting the leading arm's form. It still applies only on row 01. Every capsule cell above ran with it.

### 13. A LabeledSwitch reads no label text at mount (92 (c), O-293 (c))

Unchanged from round 2 (patch sum unchanged).

## DOCK-BYTES

- **The ruling** (`ORCH-RULINGS.md`, 08:28): the two script costs, GM-12's fade (+3,426 B gzipped in `dock.js`) and the capsule's script (+1,688 B gzipped), go to 11.3.0 with the dock redesign, which deletes `dockMorphMeasure.ts`. The tenth dock pass counts them as inputs. The capsule's CSS slim (row 12) lands with these fixes. The axis fold (at most 239 B) needs no row.
- **Round 4's bytes** (`tools/r4/bytes.sh`; `readings/r4/bytes.tsv`): the library build, `tools/r1/size.mjs` and `npm pack --dry-run --ignore-scripts`, on the base, round 3's cure replayed on it and round 4's cure.

| state | `dock.js` minified, gzipped | the dock's CSS, gzipped | packed | unpacked |
| --- | --- | --- | --- | --- |
| the base (`h1121`) | 24,809 | 9,087 | 1,176,968 | 3,254,548 |
| round 3's cure on it (`r4-replay`) | 25,002 (+193) | 9,026 (−61) | 1,177,165 (+197) | 3,254,685 (+137) |
| round 4's cure (`r4-d`) | 25,027 (+218) | 9,020 (−67) | 1,177,201 (+233) | 3,254,875 (+327) |
| rows 01 to 10 alone (`9107ef3`) | 25,027 | 9,161 | 1,177,253 | 3,256,100 |

- Row 12 takes 141 B gzipped and 1,270 raw off the dock's CSS (rows 01 to 10 alone against all twelve). Round 3 read 158 on its base. This round's row 12 also carries the leading arm's corner.
- Round 4's script is 25 B gzipped over round 3's: row 04's test for editable text and the button.
- The base's unpacked figure is release/11.2.1's ratchet, 3,254,548, to the byte.

## Not built this round, with what each needs

Round 4 is the brief's last build round. Its time went to the critic's three items and the move onto the 11.2.1 head, and it built none of round 3's open items. Each is routed in `LANDING.md` with its destination:
- **168 and 96** (Escape and focus through a dock's Select, menu and Dialog): browser cells over the fold's Escape rule, which is on the base now.
- **88, 89 and 90** (a pinned dock's pane measurer; layout reads in observer deliveries; writes only on change): all three live in `dockMorphMeasure.ts`, which the redesign deletes.
- **35, 183, 99, 211 and 198, and dock-safari's (a) to (e) with B6 to B8 and the onset witness**: frame captures in both engines at 1440 and 390. Dock-safari's (a) changes the morph's `will-change: transform` (`layers.css:106`, `shape.css:137` and `:143`) on every dock.
- **G-C1-1 and 98**: round 3's box read did not reproduce them on glass's own docks in either engine; the read starts from the page they were seen on.
- **201** (`#search` and the layers on one stage): gaggle's composition at 1440. `#search` is removed on `bl/dock/wi8`, so its 11.3.0 fate decides whether 11.2.x cures it.
- **dock-hover round 5's rest-measured wait, and ports' key in a hover dock cancelling a fold**: cells against the fold's keyboard rule, now on the base. **64a** on a touch laptop is the owner's device read.
- **Row 09 at the rail's own size**, **193's lighter centre** and **atlas's two rc.1 notes** (which `SITES.md` passes to sites).

## Unit and type checks

- **The cure's tests** (8 files, and `tests/styles/token-graph.test.ts`; `readings/r4/unit-new-cure4.log`): 9 files, 100 passed and 1 expected fail (the base's own `it.fails` in `g-dock-lattice.test.ts`).
- **Suites on the cure** (`tools/r4/suites.sh`; `readings/r4/suites-cure4.log`; the dock's two test folders, motion, pager dots, the theme toggle, the labeled field, the switch and LabeledSwitch, the button and the styles tests): 114 files, 1,100 passed, 3 expected fails and 1 fail. The fail is `dissolve.test.ts`'s reduced-motion case, which reads a file under `docs/`. The tree carries no `docs/` on any tag, and round 3's run failed the same case the same way. The cure changes nothing under `src/styles` or `tests/styles`.
- **Type check** (`vue-tsc --noEmit`, `tsconfig.src.json` and `tsconfig.test.json`, guarded light): both exit 0 with no output (`readings/r4/typecheck-src.log`, `typecheck-test.log`).
- **Register lint** (`rg -P -i -f …/register-lint.pattern`) over ROOT, LANDING and SITES, over the lines `cure.patch` adds and over the rows' commit messages: no match. No added source comment names an internal id.

## Not run

- Every Safari, iPhone, iPad, touch laptop, Windows and Firefox read, the middle press's autoscroll among them (no headless engine here shows it; the readings show whether the press was prevented).
- WebKit for the cells not named above; Chromium covers every cell.
- A site's own build over this cure.
- The open items above.
- capsule-fission's patch with this cure (they conflict in `capsule.css`; `LANDING.md`).

## Trees that remain

- `trees/d1` (`node_modules` is a link). Kept for round 4's critic:
  - branch `r4` (the cure, tag `r4-d`), and round 3's branches and tags (`r3`, `r2`, `r2c3`, `bytes`; `stack`, `stack2`, `stack3`, `r1-rows`, `r2-rows`, `r2-slim`, `r2-all`, `r3-a` to `r3-d`);
  - this round's tags `v1120`, `fold1121`, `h1121`, `r4-replay`, `r4-d0` (the cure before a comment rewrap in `capsule.css`) and `r4-d`;
  - `dist` (the library build of the last state `bytes.sh` built, `9107ef3`);
  - the witness page `page2` and its builds `page2-dist-stack` (over `h1121`), `page2-dist-slim` (over `r4-replay`) and `page2-dist` (over `r4-d`), rebuilt in place.
- `trees/c1` is the critics'. It no longer serves this lane, and the permission check refuses `rm -rf` on lane trees, so it stays listed here.
- No tree was added this round and nothing was deleted, so `DELETED.tsv` has no line from it. The one scratch build (a page check) went to the session's scratch directory and was removed there.
