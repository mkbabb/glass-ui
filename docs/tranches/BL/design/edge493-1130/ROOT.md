# A host's edge colour on a static dock: the build seat, rounds 1 and 2

Seat edge493-build, claude-opus-5-5 (asserted from its own system identity), 2026-12-08. Round 1
from 12:05, round 2 from 12:43 (`date` stamps below). The brief:
`tests-visual/release-11-0-2.spec.ts`'s edge test ("edge · a host's --glass-border-floating
colours the folded edge and a held or static dock's edge", the eleventh pass's `:493`; its `test(`
stands at line 490 on every tag read here) fails on v11.2.2's own build at its first clause,
"literal, static dock, t = 0" (MEASURE-11 part H5).

**Answer.**
1. The first red tag is **v11.2.0**. The commit is **`d853acd8d` "fix(dock): a static dock keeps
   its own hairline"** (11.2.0), which moved both ends of a static plate's edge, with neither end
   knob set, from `--glass-border-floating` to `--glass-border-dock`. Its parent `e9af5121b`
   reads green and it reads red, on builds of each.
2. **The spec is stale.** The change was meant, asked for, published with its own CHANGELOG line
   and witness, and kept by a later ruling. Its own record names the replacement: a host colours
   a static dock's edge with `--glass-border-dock`. Under RU-246's disposition, the static
   clauses are restated in their own file, with that change's reason. No CSS changes.
3. **The row** is `rows/01-test-dock-static-edge-witness.patch`, one commit over v11.2.2 that
   changes only the spec. It applies on release/11.3.0's head as it stood at each read
   (`d4f549d19`, `fb28b7742`, then `fb3bb470c`). The 11.0.2 test is red on v11.2.2, on the head
   and on every tag from v11.2.0, and green on v11.1.4. The restated test is green on v11.2.2 and
   on the head with the row, and red on v11.1.4 at its static clause, light and dark. That holds
   in Chromium and in both WebKit projects (2287 and 2311). Row 53's own cell is green on the row
   in both engines and schemes. The CHANGELOG line for 11.3.0 and the landing are in LANDING.md,
   and the sites in SITES.md.
4. **Round 2 (the critic's B1).** The CHANGELOG line, section 3 below, SITES.md and the row's own
   comment and message said a static dock's edge never takes `--glass-border-floating`. That holds
   only with neither end knob set: with `--dock-plate-expanded-border` alone, the folded end still
   falls back to `--glass-border-floating`. Each text now says only what holds, and the fallback
   goes to the orchestrator as its own item, in the declaration RU-246 rewrites (the item below).

## Round 2: the critic's B1, and how it was cured

**B1.** A static dock's edge takes `--glass-border-dock` at both ends only while the host sets
neither end knob. `--_dock-edge-by-expanded` (`dock.css:152-156` on v11.2.2 and on
release/11.3.0's head, `:157-161` on the dock redesign's branch) mixes a host's
`--dock-plate-expanded-border` toward `var(--dock-plate-collapsed-border,
var(--glass-border-floating))`. `d853acd8d` moved the static rule's two declarations in
`adaptive-legibility.css` and left that fallback on the floating token. So a static dock with the
expanded knob alone rests folded on the 5 % floating ring, or on the host's
`--glass-border-floating` when the host sets one. Four texts said otherwise: the CHANGELOG line,
section 3, SITES.md and, which the critic did not list, the row's own comment above the test
and its commit message ("so it never drops to the fainter floating ring", "A host's
--glass-border-floating no longer reaches it").

**The cure taken is the critic's (a): each text says only what holds, and the fallback goes to
the orchestrator as its own item.** The reasons:
- It is not a regression of a published behaviour. v11.0.2 and v11.1.4 carry the same fallback
  (`dock.css:152-156`) and no static edge rule, and v11.1.4 reads the single-knob cell as v11.2.2
  does (folded end floating, open end the knob), so 11.0.2 published the same fold. It is
  11.2.0's aim ("it never drops to the fainter floating ring") left unmet at one fallback.
- The fallback sits in the declaration RU-246's one-level mix rewrites on the merged tree. A
  second patch in 11.3.0 (a private folded-end ink, the critic's (b)) adds a property and lines
  to a declaration that rewrite replaces, and conflicts with it when the branch lands. Cured
  there, it is cured once.
- No site sets one end knob without the other (SITES.md, read again this round), so no site sees
  it now.
- A `src` change would move package bytes and need a ratchet rebind on a release already
  assembled. The row moves none.

**What changed this round.**
- **The CHANGELOG line** (`tools/changelog-line.md`, LANDING.md). It scopes the static edge to a
  dock that sets neither knob, says each knob colours its own end, and names the one case 11.2.0
  missed: with `--dock-plate-expanded-border` alone the folded end is `--glass-border-floating`,
  and setting `--dock-plate-collapsed-border` beside it chooses that end. Every sentence is read
  on the head with the row (the readings below; LANDING.md names which reads which). +12 lines
  in CHANGELOG.md.
- **Section 3** below: the restated clause pins row 53 for a dock with neither end knob set, and
  the test, which sets no knob, neither pins nor hides the single-knob case.
- **SITES.md.** The same scope, a paragraph on the single-knob case and how to choose both ends,
  and the site lines read again: atlas's live line named by date with the 7 and 8 December
  branches (critic note N4), Home Assistant's dock now at `shell_dock.ts:292` on today's master,
  daraksha's gilt ring at `occasion/dress.css:122-123`.
- **The row**, re-cut over v11.2.2: the comment above the test and the commit message scoped to
  "with neither end knob set" (the comment also says the test sets no knob). Only comment lines
  differ from round 1's bytes, kept as `logs/r2.row-round1.patch`; the assertions are unchanged.
  11,729 B, sha256 `3f879a4d7990d4464bba8a70156d9d2df79b1d1c9d3bf40d194546ccca4f7d9e`.
- **The critic's notes.** N1: `webkit-2311` read this round, in the spec, row 53's cell
  (`tools/cell.mjs` takes it now) and the probe; LANDING step 5 names it. N2: WebKit read on the
  head this round, so the "Not run" line goes. N3: LANDING no longer cites the prose test; the
  entry is checked by the register lint and by `tools/entry-ids.mjs`, that test's seven id
  patterns read from the head's copy and run over the entry, 0 hits. N4: SITES names atlas's
  branches by date; the brief's `~/Programming/.u-build/lv-atlas` does not exist, and the live
  line read is `u/lv-atlas` (`d581ebb`, 2 December) in `~/Programming/atlas`. N5 asked nothing.
  N6 is in the item below.

### For the orchestrator: a static dock's folded end with one knob set

- **Where.** `src/components/dock/styles/dock.css`, `--_dock-edge-by-expanded`: `:152-156` on
  v11.2.2 and on release/11.3.0's head `fb3bb470c` (byte-identical), `:157-161` on
  `bl/dock/wi8` (`7f2d33d44`, and `375aa7e8b` at 13:09). Its second arm is
  `var(--dock-plate-collapsed-border, var(--glass-border-floating))`.
- **What a site sees.** A static dock with `--dock-plate-expanded-border` alone draws its folded
  end in the 5 % floating ring, or in the host's `--glass-border-floating` when the host sets
  one, where 11.2.0 meant the dock's own hairline. No site does this today.
- **Read.** The critic's probe (`tools/critic/probe.mjs`, cells `staticExpandedKnob` and
  `staticExpandedKnobHostFloating`; `tools/probe-read.py` names each end), Chromium, WebKit 2287
  and WebKit 2311, light and dark: on v11.2.2 and on `fb28b7742` with the row
  (`logs/critic/probe.*.jsonl`), and this round on `fb3bb470c` with the row
  (`logs/r2.probe.*.hfb3bb470c.jsonl`). Folded end: floating, and host; open end: the knob.
- **Where it is cured.** In RU-246's one-level rewrite of this declaration on the merged tree,
  so the declaration changes once. One form that does it: the folded end's library ink as one
  private property beside `--_dock-edge-expanded-ink` (the floating token by default and on a
  held plate, `--glass-border-dock` on a static plate), read wherever the folded end falls back
  to the library. Whatever form RU-246 takes must keep row 2's law (no glass mix takes two
  host-settable tokens as both arms).
- **Witness.** The single-knob static cell: with `--dock-plate-expanded-border` alone, and again
  with a host `--glass-border-floating` beside it, a static dock's folded end (t = 0) equals the
  `--glass-border-dock` token and its open end (t = 1) the knob. RED on v11.2.2, GREEN on the
  cure, Chromium and WebKit, light and dark. Plant: the fallback back on
  `--glass-border-floating`. Row 53's cell and unit test and the restated `:493` stay GREEN.
- **N6.** `:493`, in its 11.0.2 form and restated, sets no end knob, so `--_dock-edge-by-*` are
  invalid there and RU-246's plant ("the two-host-arm mix back, RED on `:493`") cannot bite
  through it. The single-knob cell above, or a cell that sets both knobs, can.

### Round 2's runs

The tree is round 1's `trees/t`, reused. `tools/tree.sh fb3bb470c=hfb3bb470c` imported the head,
`fb3bb470c` from 12:44 to the last read at 13:11 (`logs/tree.log`). Its `src`, `tests` and
`tests-visual` tree hashes equal the head's. `tools/round2.sh` holds the legs. Each ran under
`~/.claude/guard/guarded`, except the re-cut, which is git alone:

| Leg | Guard | Time | Result |
|---|---|---|---|
| prep: `git am --3way` of the row on `hfb3bb470c` (branch `am1130b`), the CHANGELOG commit, the entry's id check, row 53's unit test, the page build | `--timeout 10` | 12:49:02 to 12:51:48 | am rc 0; +12 lines; 0 id hits; unit 1 of 1 |
| the row re-cut and re-landed on `am1130b` (git only, no build) | none | 12:54 | am rc 0; only comment lines differ |
| WebKit: `webkit` and `webkit-2311` | `--exclusive webkit --timeout 30` | queued 12:52:17, the lock taken about 13:06 (its first log at 13:06:09), done 13:06:32 | below |
| Chromium: `chromium-headless-new` and `coarse-touch`, on the re-cut row | `--timeout 20` | 13:06:37 to 13:06:56 | below |
| knobs: the spec's end-knob test (`:368`, a live dock), `chromium-headless-new` | `--timeout 10` | 13:07:29 to 13:09:00 | 1 passed |

A first Chromium leg ran at 12:51:54 on round 1's bytes, before the re-cut, with the same results.
The re-run overwrote its logs, and the re-run's readings stand. No run was refused or stopped by
the guard.

### Round 2's readings, release/11.3.0's head `fb3bb470c` with the row

On the edge page built over the head with the row (`dist-edge-hfb3bb470c`). "11.0.2 test" is
the head's own spec, copied to `tests-visual/orig/`; "restated" is the row's
(`logs/r2.<orig|row>.<project>.hfb3bb470c.*`, `logs/r2.cell.*`, `logs/r2.probe.*`):

| Reading | chromium-headless-new | coarse-touch | webkit (2287) | webkit-2311 |
|---|---|---|---|---|
| the 11.0.2 test (the head's own) | red at "literal, static dock, t = 0" | red, same clause | red, same clause | red, same clause |
| the restated test (light, dark) | green, green | green, green | green, green | green, green |
| the end-knob test, `:368` (a live dock) | passed | not run | not run | not run |
| a page crash | none | none | none | none |

The red clause reads 28.00002, 24.999996, 23.0000055 at 0.08 in Chromium and 28.00002,
24.999945, 22.99998 at 0.08 in both WebKit builds, against 200, 0, 0 at 0.5, as H5 read it.

Row 53's own cell (`tools/cell.mjs`), per engine, light and dark:

| Engine | Row 53 | the 11.0.2 static clause (host floating) | the restated static clause (host dock) |
|---|---|---|---|
| Chromium | GREEN, GREEN | RED, RED | GREEN, GREEN |
| WebKit 2287 | GREEN, GREEN | RED, RED | GREEN, GREEN |
| WebKit 2311 | GREEN, GREEN | RED, RED | GREEN, GREEN |

Row 53's unit test, `tests/styles/dock-static-edge.test.ts`, on the head with the row: 1 of 1
(`logs/unit53.hfb3bb470c.txt`). So the change that turned `:493` red keeps its witness green on
the landing, in both engines and both schemes.

The probe, each end named by the token it equals (the spec's tolerance), the same in every
engine and both schemes on this head, and the same as the critic's on v11.2.2 and `fb28b7742`:

| The host sets, on a static dock (the last row a held one) | Folded end (t = 0) | Open end (t = 1) |
|---|---|---|
| nothing | dock | dock |
| `--glass-border-floating` | dock | dock |
| `--glass-border-dock` | host | host |
| `--dock-plate-expanded-border` alone | **floating** | knob |
| that knob and `--glass-border-floating` | **host** | knob |
| `--dock-plate-collapsed-border` alone | knob | dock |
| `--dock-plate-expanded-border`, held | floating | knob |

## Round 1: the tree and the runs

`trees/t` is one directory, its own git root (`tools/tree.sh`). Ten commits were imported: the
six tags, release/11.3.0's head twice (tree tag `r1130` from `d4f549d19` at 12:08, and
`hfb28b7742` at 12:24), and the commit with its parent (`c53`, `pre53`). Each came in as a
`git archive` without `docs/`, one commit apiece (`logs/tree.log`), and each one's `src`,
`tests` and `tests-visual` tree hashes equal its source's. `node_modules` is a
symlink to the main checkout's. Vite's and vitest's caches are kept in the tree (`.cache/vite`),
and the shared `node_modules/.vite` gained nothing from these runs. Nothing was checked out,
built or committed in the main checkout or in any release worktree. Those were read with
`git -C`, `git show`, `git archive`, and `git apply --check` against a throwaway index.

The harness page is built by `tools/vite.edge.config.ts`, the eleventh pass's
`m11/hbuild/vite.harness.config.ts` cut to the one page the test opens
(`tests-visual/release-11-0-2/press-harness.html`). It is served by `vite preview`, and the
test runs by title under the tree's own `tests-visual/release-11-0-2.config.ts`, one worker
and no retries (`tools/lib.sh`, after `m11/hbuild/hspec11.sh`). The test, its harness page and
its config are byte-identical on all six tags. So every change in the reading comes from `src`.

Runs, each under `~/.claude/guard/guarded`:

| Run | Guard | Started | Result |
|---|---|---|---|
| smoke, v11.2.2 | `--timeout 15` | 12:10 | red, as H5 read it |
| bisect, six tags (`tools/bisect.sh`) | `--timeout 40` | 12:11 | below |
| bisect, `pre53` and `c53` | `--timeout 15` | 12:13 | below |
| Chromium leg (`tools/cure.sh chromium`) | `--timeout 20` | 12:15 | below |
| row 53's unit test on the row | `--light --timeout 5` | 12:16 | 1 of 1 |
| WebKit leg (`tools/cure.sh webkit`) | `--exclusive webkit --timeout 30` | queued 12:17:37, the lock taken about 12:23:45 | done 12:24:08, below |
| landing check (`tools/land-check.sh hfb28b7742`) | `--timeout 15` | 12:24 | below |
| the prose test with the two design docs | `--light --timeout 5` | 12:25 | 6 of 6 |

No run was refused or stopped by the guard.

## 1. Which published change turned it red

On each tag's own build, Chromium (`chromium-headless-new`), the tag's own test
(`logs/bisect.<tag>.txt` and `.json`; `tools/edge-read.py` prints each read):

| Build | Test | Static edge, host literal `rgb(200 0 0 / 0.5)` | Static edge, host mix (`--foreground` 55 %) | Held edge, literal |
|---|---|---|---|---|
| v11.0.2 | passed | 200, 0, 0, 0.5 | `--foreground` at 0.55 | 200, 0, 0, 0.5 |
| v11.1.0 | passed | the same | the same | the same |
| v11.1.4 | passed | the same | the same | the same |
| `e9af5121b` (`pre53`) | passed | the same | the same | the same |
| `d853acd8d` (`c53`) | **failed** | `--foreground` at 0.08 (28, 25, 23) | `--foreground` at 0.08 | 200, 0, 0, 0.5 |
| v11.2.0 | **failed** | `--foreground` at 0.08 | `--foreground` at 0.08 | 200, 0, 0, 0.5 |
| v11.2.1 | **failed** | the same | the same | the same |
| v11.2.2 | **failed** | the same | the same | the same |

Every failure is at "literal, static dock, t = 0: 28.00002,24.999996000000003,23.0000055,0.08
against 200,0,0,0.5", the clause and values H5 read. The live and held clauses before it pass on
every build, and no page crashed. On the red builds the static edge equals the test's own
`library` read, the live dock's edge at t = 1, which is the library's `--glass-border-dock`.

**`git log -p` over the dock's edge rules, v11.1.4..v11.2.0** (`adaptive-legibility.css`,
`dock.css`, `morph.css`, `shell.css`, `tokens/glass.css`): three commits.
- `816751aab` merges release/11.1.2. Its edge-word lines are the stagger rows' "edge-in" comments,
  not the plate's edge.
- `a763218bb` (reduced motion fades a dock). It touches no edge declaration.
- `d853acd8d` changes the static plate's two edge declarations in `adaptive-legibility.css`,
  `--_dock-edge-expanded-ink` and `--_dock-edge-lerp`, from `var(--glass-border-floating)` to
  `var(--glass-border-dock)`. It changes `dock.css`'s comment to say so, and adds
  `tests/styles/dock-static-edge.test.ts`.

Building the commit and its parent (rows `pre53` and `c53` above) confirms the reading.

## 2. The ruling: the spec is stale

**The change's own record**, traced back from the commit:
- `d853acd8d`'s message names the ports lane's row 53
  (`design/ports-1112/patches/53-static-dock-hairline.patch`). ROOT row 53 there gives the cause
  and cure ("A static plate's edge rides `--glass-border-dock`, not the fainter floating ring").
  Its readings: 0.05 against the live dock's 0.08 on both bases, and 0.08 with the row, both
  engines, both themes. Its unit test is red 1 of 1 on the bases. Its critic held it, and LANDING
  marks it "ready to land (a fix)".
- The row is the integration line's `30f28f478` (sp-integ CLASSIFY row 53, PORT 11.1.2). Its
  message says what the change is for and what replaces the old behaviour: "Both ends now read
  `--glass-border-dock`, still as the token alone and unmixed, so a host's
  `--glass-border-dock` colours the static edge as it does the live one."
- That ports the atlas line's `6b65b361b`, "U/FOLD/G1", item G1/1: "static dock keeps the 18%
  --glass-border-dock rim on both endpoints (the 5% floating re-point is deleted)." That is the
  asker's word.
- 11.2.0's CHANGELOG publishes it: "A static dock keeps its own hairline" (v11.2.2's
  `CHANGELOG.md:921`, in 11.2.0's section).
- RULINGS-10's line-group table keeps it after: "`d853acd8d` (11.2.0) | 2 | a static dock keeps
  its own hairline | the ports order, row 53 | kept".

**RU-246's disposition decides it.** "Failing on the tag's build because a later published change
altered the behaviour at an asker's word: the spec is restated in its own file with that change's
citation." That is this case. H5's line "with no later published change behind it" missed
`d853acd8d`. It read v11.2.2 and the tip, not the tags before them. The 11.0.2 behaviour holds in
part: a host's `--glass-border-floating` still colours a live dock's folded end and both ends of
a held dock's edge, on every build. Only the static half was replaced, and only for a static
dock with neither end knob set.

**Why no CSS cure keeps both.** The library itself declares `--glass-border-floating` at `:root`
(`tokens/glass.css:212`, 5 %). So a static plate cannot tell a host's value from the library's.
To read a host's floating colour on a static plate and still rest at 8 % by default, the dock would
have to declare the public token on a static dock's root. That hides a value a host sets on `:root`
or any ancestor, which is where atlas's notes for 11.2 put its glass register. It would also move
every rule in a static dock that reads the token, such as an `.input-bar` field's border
(`utilities/components.css:21`). The cell below shows the two clauses exclude each other on every
build: wherever row 53 reads green, the 11.0.2 static clause reads red, and the reverse. Putting
the floating token back would also drop the six static docks on atlas's live line (2 December)
to the 5 % ring its own line removed (SITES.md).

**What 11.2.0 left unsaid.** Its CHANGELOG line does not say which token colours a static dock's
edge now, and 11.0.2's entry still says `--glass-border-floating` does. That gap is a sentence for
11.3.0's notes (LANDING.md), and nothing in the paint changes.

## 3. The row

`rows/01-test-dock-static-edge-witness.patch`. Its commit is "test(dock): the edge witness reads a
static dock's edge as 11.2.0 made it", over v11.2.2, changing `tests-visual/release-11-0-2.spec.ts`
(+88 −74). The test is restated, not narrowed away:
- It runs once per scheme, light and dark, by toggling `dark` on the root as the static harness
  does. The title keeps "glass-border-floating colours the folded edge", so `-g` and
  `m11/hbuild/hspec11.sh` still find both runs.
- The live clauses (t = 0 and t = 0.5) and the held clauses (t = 0 and 1) are unchanged.
- With the host's `--glass-border-floating` set and no end knob, a static dock's edge is the
  library's dock edge at t = 0 and 1. That pins row 53 for a dock with neither end knob set:
  there the floating token does not reach the static edge. With `--dock-plate-expanded-border`
  alone it still reaches the folded end (round 2, B1). The test sets no knob, so it neither pins
  nor hides that case.
- With the host's `--glass-border-dock` set, a static dock's edge is the host's colour at t = 0 and
  1. That pins the replacement the change's record names. It is read for both forms, the literal
  and the translucent `color-mix()`, and the page stays alive (WebKit's crash case).
- The comment above the test says why, citing 11.2.0's entry by its title.

**Readings, Chromium** (`tools/cure.sh chromium`). Builds: v11.2.2's page (the row changes no
`src`, so it is the row's page) and v11.1.4's (the last tag before the change).

| Project | 11.0.2 test on v11.2.2 | on v11.1.4 | Restated test on v11.2.2 (light, dark) | on v11.1.4 (light, dark) |
|---|---|---|---|---|
| chromium-headless-new | failed at "literal, static dock, t = 0" | passed | passed, passed | failed, failed |
| coarse-touch | failed, same clause | passed | passed, passed | failed, failed |

On v11.1.4 the restated test fails at its row-53 clause, "literal as --glass-border-floating,
static dock, t = 0: 200,0,0,0.5 against 28,25,23,0.08" (dark: against 233,230,226,0.08). So it
bites where the static edge still takes the floating token. The host-dock clause comes after it
in the test; the cell below reads it alone, RED on v11.1.4. Logs:
`logs/cure.<project>.<orig|row>.<build>.*`.

**Row 53's own cell** (`tools/cell.mjs`, the ports lane's `dock-static` reading on this page: a
static edge equal to the `--glass-border-dock` token is GREEN, equal to `--glass-border-floating`
is RED). It reads both ends, light and dark, with the two host forms beside it
(`logs/cell.<engine>.jsonl`):

| Engine | Build | Scheme | Row 53 | 11.0.2 static clause (host floating) | Restated static clause (host dock) | Static edge |
|---|---|---|---|---|---|---|
| Chromium | v11.2.2 | light | GREEN | RED | GREEN | `--foreground` at 0.08 |
| Chromium | v11.2.2 | dark | GREEN | RED | GREEN | 0.08 |
| Chromium | v11.1.4 | light | RED | GREEN | RED | 0.05 |
| Chromium | v11.1.4 | dark | RED | GREEN | RED | 0.05 |
| WebKit | v11.2.2 | light | GREEN | RED | GREEN | 0.08 |
| WebKit | v11.2.2 | dark | GREEN | RED | GREEN | 0.08 |
| WebKit | v11.1.4 | light | RED | GREEN | RED | 0.05 |
| WebKit | v11.1.4 | dark | RED | GREEN | RED | 0.05 |

No page crashed in any cell.

**Row 53's unit test**, `tests/styles/dock-static-edge.test.ts`, on the row's tree: 1 of 1
(`logs/unit53.row.txt`; its red on the bases is the ports lane's reading).

**Readings, WebKit** (Playwright WebKit 2287, the `webkit` project, `guarded --exclusive webkit`).
The 11.0.2 test fails on v11.2.2 at "literal, static dock, t = 0: 28.00002,24.999945,22.99998,0.08
against 200,0,0,0.5", and passes on v11.1.4. The restated test passes on v11.2.2 in light and
dark, and fails on v11.1.4 in both, at "literal as --glass-border-floating, static dock, t = 0"
(against 28,25,23,0.08 in light and 233,230,226,0.08 in dark). No page crashed. That includes
the translucent `color-mix()` set as `--glass-border-dock` on a static dock, which the static arm
paints as the token alone (`logs/cure.webkit.*`).

**On release/11.3.0's head.** Read at 12:24, at `fb28b7742`. Four commits had landed on
`d4f549d19` between 12:16 and 12:17, none in the edge files, the spec or its harness.
`git am --3way` applies the row cleanly on an import of that head (`logs/am.hfb28b7742.txt`).
Round 1's CHANGELOG entry went first under 11.3.0's Documentation heading (+9 lines). The restated
test passes, light and dark, in Chromium (chromium-headless-new) on that tree's page
(`logs/land.chromium-headless-new.row.hfb28b7742.*`). Round 1 also cited the release's prose
test (`logs/prose.hfb28b7742.*`), which never reads 11.3.0's section; round 2 checks the entry
with that test's id patterns instead, and reads the head again at `fb3bb470c` (round 2, above).

## What remains

- `trees/t`, 42 MB (its `.git` 23 MB), the lane's one tree, reused in round 2. It holds the
  eleven imports (`logs/tree.log`: the six tags, `pre53`, `c53`, `r1130`, `hfb28b7742`,
  `hfb3bb470c`) and three branches: `row` (v11.2.2 with the re-cut row), `am1130` (`fb28b7742`
  with round 1's row and CHANGELOG commit) and `am1130b` (`fb3bb470c` with the re-cut row and
  round 2's CHANGELOG commit, checked out). Also `edge.config.ts`, `vitest.edge.config.ts` and
  the `node_modules` symlink, all three excluded from the tree's git.
- In `trees/t`, round 2's page build `dist-edge-hfb3bb470c` (596 KB), `.cache` (4 KB) and
  `tests-visual/test-results` (4 KB). The readings are taken, but the permission check refused
  `rm -r`, first with the path in a variable and then as a literal absolute path, so they stay
  for the owner to remove. Nothing was deleted this round, so `DELETED.tsv` gains no line.
  Round 1's nine builds, its `.cache` and its `test-results` were deleted and logged there.
- `trees/c1`, the critic's tree (35 MB, with its three builds `dist-c-*`), as its record lists.
- No server, browser or probe of this lane is left running (ports 5741 to 5743 are free).
- The records: this file, LANDING.md, SITES.md, `rows/`, `tools/` (round 2 adds `round2.sh`,
  `entry-ids.mjs` and `probe-read.py`, and `cell.mjs` takes `webkit-2311`) and `logs/` (round
  2's are `logs/r2.*`, `logs/am.hfb3bb470c.txt`, `logs/entry-ids.hfb3bb470c.txt` and
  `logs/unit53.hfb3bb470c.txt`).

## Not run

- The critic's fix (b), a second patch with a private folded-end ink. It is the item above, for
  RU-246's rewrite on the merged tree.
- The restated test on v11.2.2's and v11.1.4's pages with the re-cut bytes. The re-cut changed
  comment lines only; round 1 and the critic read those pages in all four projects.
- The end-knob test (`:368`) in coarse-touch and WebKit. The head's dock files are v11.2.2's,
  and the row changes no `src`.
- Row 53's unit test on the bases. The ports lane read it red there, 1 of 1.
- Reduce Motion. The row moves nothing, and the edge reads are computed values with the plate's
  transition off.
- The dev server's run of the test, the release's own way of running it (LANDING step 5). The
  lane read built pages, as the eleventh pass did. RU-246's record (M2) read the 11.0.2 test
  failing on the dev server too, on master's v11.2.0 snapshot.
