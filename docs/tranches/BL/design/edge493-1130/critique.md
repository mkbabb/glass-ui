# The static dock's edge row: the critic

## Round 1

Critic seat, claude-opus-5-5 (asserted from its own system identity), 2026-12-08, 12:29 to
12:44 (`date` stamps). I read ROOT.md, LANDING.md, SITES.md, `rows/01-test-dock-static-edge-witness.patch`
and every file in `tools/` in full, then the record the ruling cites, and read the row on
my own tree, `trees/c1` (`tools/critic/tree.sh`, `logs/critic/tree.log`).

**Verdict: holds after fixes.** The bisect, the ruling (the spec is stale) and the
restated witness hold, read in all four of the release config's projects, light and
dark. One claim does not hold. The CHANGELOG line, ROOT section 3 and SITES.md say a
static dock draws both ends of its edge in `--glass-border-dock` and that a host's
`--glass-border-floating` no longer reaches it. On v11.2.2 and on release/11.3.0's head,
a static dock whose host sets `--dock-plate-expanded-border` alone draws its folded end in
`--glass-border-floating`, and in the host's colour when the host sets that token too
(B1).

### What I ran

My tree `trees/c1` is its own git root, with `node_modules` linked to the main checkout's.
It holds three `git archive` imports without `docs/`: v11.2.2, v11.1.4, and
release/11.3.0's head at `fb28b7742` (still the head at 12:32). Each import's `src`,
`tests` and `tests-visual` tree hashes equal its source's. The row went on with
`git am --3way`, cleanly, on v11.2.2 (branch `row`) and on the head (branch `am1130`). I
checked nothing out, built nothing and committed nothing in the main checkout or in any
release worktree; those I read with `git -C`, `git show`, `git archive`, and
`git apply --check` against a throwaway index.

| Run | Guard | Time | Result |
|---|---|---|---|
| Chromium leg (`tools/critic/run.sh chromium`): three page builds, 10 spec runs, the probe | `--timeout 25` | 12:35:19 to 12:35:57 | below |
| WebKit leg (`tools/critic/run.sh webkit nobuild`): `webkit` (2287) and `webkit-2311` | `--exclusive webkit --timeout 30` | queued 12:38:06, done 12:39:40 | below |
| Row 53's unit test, `tests/styles/dock-static-edge.test.ts` | `--light --timeout 5` | about 12:39 | 1 of 1 (`logs/critic/unit53.am1130.txt`) |

The guard refused and stopped nothing. The unit test ran while the WebKit leg had the tree
on v11.2.2, whose dock files are byte-identical to the head's and the row's, so the
reading stands for all three.

**The witness**, the edge page built over each tree's own `src` (`tools/vite.edge.config.ts`)
and served by `vite preview`, with the tree's own spec run by title under
`tests-visual/release-11-0-2.config.ts`, one worker, no retries (`logs/critic/*.txt` and
`.json`):

| Spec | Page | chromium-headless-new | coarse-touch | webkit (2287) | webkit-2311 |
|---|---|---|---|---|---|
| the 11.0.2 test | v11.2.2 | red | red | red | red |
| the 11.0.2 test | v11.1.4 | green | green | green | green |
| restated (light, dark) | v11.2.2 | green, green | green, green | green, green | green, green |
| restated (light, dark) | v11.1.4 | red, red | red, red | red, red | red, red |
| restated (light, dark) | the head with the row | green, green | green, green | green, green | green, green |

Every red of the 11.0.2 test is at "literal, static dock, t = 0" (28, 25, 23 at 0.08
against 200, 0, 0 at 0.5). Every red of the restated test is at "literal as
--glass-border-floating, static dock, t = 0", against 28, 25, 23 at 0.08 in light and
233, 230, 226 at 0.08 in dark, so the dark arm reads the dark scheme. No page crashed in
any run. That includes webkit-2311, the WebKit build the repo's Playwright resolves, with
the translucent `color-mix()` set as a static dock's `--glass-border-dock`.

**The probe** (`tools/critic/probe.mjs`, `logs/critic/probe.*.jsonl`): a static dock's
edge at t = 0 and t = 1, named by the token it equals (the spec's tolerance). Chromium,
WebKit 2287 and WebKit 2311 agree in every cell, light and dark:

| The host sets, on the dock | v11.1.4 | v11.2.2, and the head with the row |
|---|---|---|
| nothing | floating, floating | dock, dock |
| `--glass-border-floating` | host, host | dock, dock |
| `--glass-border-dock` | floating, floating | host, host |
| `--dock-plate-expanded-border` alone | floating, knob | **floating**, knob |
| that knob and `--glass-border-floating` | host, knob | **host**, knob |
| `--dock-plate-collapsed-border` alone | knob, floating | knob, dock |

### What holds

- **The first red tag and the commit.** `d853acd8d` is in v11.2.0, its rcs 4 and 5, v11.2.1
  and v11.2.2 (`git tag --contains`), and not in v11.1.4. Its diff moves the static
  plate's `--_dock-edge-expanded-ink` and `--_dock-edge-lerp` from
  `var(--glass-border-floating)` to `var(--glass-border-dock)` and changes `dock.css`'s
  comment, as ROOT says. My v11.1.4 and v11.2.2 readings match the seat's bisect at both
  ends.
- **The ruling: the spec is stale.** I read the trail behind it, and each link is as cited:
  - the message of `d853acd8d`, which names the ports row;
  - the message of `30f28f478`: "Both ends now read `--glass-border-dock` ... so a host's
    `--glass-border-dock` colours the static edge";
  - the atlas line's `6b65b361b`, G1/1: "the 5% floating re-point is deleted";
  - 11.2.0's entry, "A static dock keeps its own hairline" (v11.2.2 `CHANGELOG.md:921`);
  - 11.0.2's published contract (`CHANGELOG.md:1913-1915`);
  - RULINGS-10's line-group row for `d853acd8d`, "kept" (`:599`);
  - RU-246's second disposition (`:620-622`).

  The asker removed the floating ring from a static dock by name, so ask 10's condition
  ("with no later published change behind it") does not hold, and H5's line missed
  `d853acd8d`.

  I agree that no CSS keeps both contracts. They differ at the default: 11.0.2's static
  edge is the floating token, at 5 %, and the asked one is the dock hairline, at 8 %. While
  the library declares `--glass-border-floating` at `:root`, a static plate cannot tell a
  host's value from the library's. Taking the declaration off `:root` would hand any
  host's global floating value back to its static docks, which is what the asker removed.
- **The patch.** Its sha256 and size match LANDING. It applies with `git am --3way` on
  v11.2.2 and on `fb28b7742`, and with `git apply --check` on `bl/dock/wi8`, whose
  changes to the spec stay clear of lines 482 to 565. So it stacks with the dock
  redesign as that branch stands.
- **What the readings depend on is identical on both bases.** On v11.2.2 and
  `fb28b7742` these files are byte-identical:
  - the dock's `adaptive-legibility.css`, `dock.css`, `morph.css` and `shell.css`;
  - `src/styles/tokens/glass.css`;
  - the spec, the press harness, `release-11-0-2.config.ts`, `playwright.config.ts` and
    `webkit-2287.config.ts`.
- **The title.** The `-g` string LANDING step 5 and `m11/hbuild/hspec11.sh` use
  ("glass-border-floating colours the folded edge") finds both restated runs. Nothing
  outside `docs/` on the head names the old title.
- **The package and the battery.** `files` is `dist` and `MIGRATION.md`. vitest includes
  only `tests/**` and `scripts/**`. `scripts/release.sh` runs only `gate:pixel-floor` and
  `gate:exits` from `tests-visual/`. So the row moves no package byte and nothing in the
  battery.
- **Semver.** No new public name. `backdropMode` and the two end knobs are public (the
  dock's README and the CHANGELOG). The entry sits under 11.3.0's `### Documentation`,
  which exists at line 237 of the head's CHANGELOG.
- **The consumers**, each at origin/master, plus atlas's live line `u/lv-atlas` (`d581ebb`)
  and Home Assistant's master. None sets either glass token, or only one end knob, on a
  static or held dock:
  - atlas: its July master sets `--glass-border-floating` only on the VizOptions popover.
  - daraksha: sets both end knobs, on the head dock, the phrase tray and the occasion's
    dress.
  - value.js: its two static pieces are a `Surface` and a `div`.
  - Home Assistant: its static pieces are Cards, and its glass bundles declare only the
    library's defaults.
  - sci-report, keyframes, fourier, gaggle and the invitation: no hits.

  So SITES.md's site lines are right for the lines it read.
- **The register lint.** It reads 0 on every file the seat wrote, and on this one.

### Blocking

**B1. The CHANGELOG line, ROOT section 3 and SITES.md claim more than the dock does.**
- The line (LANDING.md and `tools/changelog-line.md`) says a static dock "draws both ends
  of its edge in the dock's own hairline ... and your `--glass-border-floating` no longer
  does".
- ROOT section 3 says the restated clause "pins row 53: the floating token never reaches
  the static edge".
- SITES.md says the same to the sites.

In v11.2.2's `dock.css` (`:152-156`; the same lines on `fb28b7742`, and `:157-161` on
`bl/dock/wi8`), `--_dock-edge-by-expanded` mixes the
host's expanded knob toward
`var(--dock-plate-collapsed-border, var(--glass-border-floating))`. `d853acd8d` moved the
static rule's two declarations, but it left this fallback on the floating token. So:
- a static dock with `--dock-plate-expanded-border` alone rests folded on the 5 % floating
  ring;
- with a host's `--glass-border-floating` beside the knob, it rests folded on the host's
  colour.

That is read in three engines and both schemes, on v11.2.2 and on the head with the row
(the probe table, row 4 and row 5). It is also the 11.2.0 change's own aim left unmet
("it never drops to the fainter floating ring", its own comment), which ROOT's "keeps
what it was for" reading did not test. Row 53's unit test reads only the static rule's
declarations, so it cannot see it. No site sets one end knob alone today, so no site
sees it now.

Either fix closes this:
- (a) **The minimum.** The three texts say only what holds. For example, "with neither end
  knob set" in the line, and in ROOT and SITES. The single-knob fallback goes to the
  orchestrator as its own item. It sits in the declaration RU-246's one-level mix rewrites
  on the merged tree, where it can be cured once.
- (b) **The root cure** in this row, as a second patch over v11.2.2. The folded end's
  library ink becomes one private property beside `--_dock-edge-expanded-ink`: the floating
  token by default and on a held plate, the dock hairline on a static plate.
  `--_dock-edge-by-expanded` reads it in place of `--glass-border-floating`. Its witness is
  the single-knob static cell, folded end equal to `--glass-border-dock`: red on v11.2.2,
  green on the cure, in both engines and both schemes, with `:493` restated and row 53's
  cell still green.

  This fix touches the dock's CSS in a row ruled spec-only. Its mix still takes two
  host-settable arms, as today, which row 2's law forbids. So (a) is the parsimonious
  choice unless the orchestrator wants the cure in 11.3.0.

### Notes (not blocking)

- **N1. RU-246's four projects.** The config's fourth project, `webkit-2311`, was not in
  the seat's readings. I read it (the witness table): the same result as `webkit` in every
  cell, with no crash. LANDING's readings table and step 5 can add
  `--project=webkit-2311`.
- **N2. WebKit on the head.** ROOT's "Not run" lists it. I read it green, light and dark,
  in `webkit` and `webkit-2311`, so the line can go.
- **N3. The prose test proves nothing about the entry.** LANDING's sentence that
  `tests/docs/consumer-prose.test.ts` "reads 6 of 6 with the entry in place" checks
  nothing about it. That test reads MIGRATION.md, README.md and the 11.0.0 entry, never
  11.3.0's section. The entry's check is the register lint, plus the test's id patterns
  run over the entry by hand (0 hits, my run). Say that instead.
- **N4. atlas's live line.** The brief's `~/Programming/.u-build/lv-atlas` does not exist.
  The line SITES reads as "your live branch (2 December)" is `u/lv-atlas` in
  `~/Programming/atlas`. atlas's branches from 7 and 8 December set
  `--glass-border-dock: rgb(from var(--foreground) r g b / 18%)` at `:root`, with both end
  knobs set to `var(--glass-border-dock)` (`src/design/tokens/elevation.css:144`,
  `:162-163`). So the next live line already does what SITES's "If atlas sets
  `--glass-border-dock`, for an 18 % rim say" anticipates. With both knobs set, B1's case
  does not reach it. SITES may say so, naming those branches by date only, since the note
  goes outward.
- **N5. The dark arm.** It toggles `dark` on the root after mount, where the other 11.0.2
  harnesses add it at load from `?theme=dark`. For computed reads it is the same:
  `--foreground` reads `#e9e6e2` at once, and v11.1.4's dark failures read 233, 230, 226.
  No change asked.
- **N6. RU-246's plant.** The plant ("the two-host-arm mix back, RED on `:493`") cannot
  bite through `:493`, before or after the restatement, because neither form sets an end
  knob. That is the merged tree's to read. The orchestrator should know it when it reads
  RU-246's witness on the restated `:493`.

### What remains

- `trees/c1`, 35 MB: its `.git` and the three imports, the branches `row` and `am1130`,
  and the `node_modules` link. It also holds the three page builds (`dist-c-v1122` 588 KB,
  `dist-c-v1114` 520 KB, `dist-c-h1130` 596 KB), `.cache` (4 KB) and
  `tests-visual/test-results` (4 KB). The permission check refused `rm -rf` on them, with
  the paths written as variables and then as literal absolute paths. So they stay, for
  the owner to remove or the next round to reuse. Nothing is logged in `DELETED.tsv`,
  since nothing was deleted.
- No server, browser or probe of mine is left running (ports 5751 to 5753 are free).
- The records: this file, `tools/critic/` and `logs/critic/`.

## Round 2

Critic seat, claude-opus-5-5 (asserted from its own system identity), 2026-12-08, 13:11 to
13:25 (`date` stamps). I read ROOT.md, LANDING.md, SITES.md, round 1's critique, the re-cut
`rows/01-test-dock-static-edge-witness.patch` and every file in `tools/` and `tools/critic/` in
full. I then read the record the ruling rests on: `d853acd8d`'s diff and message, `30f28f478`,
`6b65b361b`'s G1/1, the ports lane's row 53, v11.2.2's CHANGELOG at `:921` and `:1908-1916`, and
RULINGS-10's RU-246, its line-group row and ask 10. I applied the row to my own archives and
tried to break it.

**Verdict: clean.** Round 1's B1 is cured: every text now says only what holds. I read each
claim of the CHANGELOG entry, ROOT, LANDING and SITES against the dock in three engines and both
schemes, and none overclaims. The bisect, the ruling (the spec is stale) and the restated witness
hold. The witness bites on both of its static halves, not only the first; my plant B shows the
second (below). The release's own way of running it, on the dev server, which neither seat had
read, passes. Nothing blocks. Four notes follow.

### What I ran

My tree is round 1's critic tree, `trees/c1`, reused (`tools/critic2/tree.sh`,
`logs/critic2/tree.log`). release/11.3.0's head was still `fb3bb470c` at 13:15. I imported it as
`h1130b`, a `git archive` without `docs/`; its `src`, `tests` and `tests-visual` tree hashes equal
the head's. `git am --3way` of the re-cut row applies cleanly on v11.2.2 (branch `row2`) and on
`h1130b` (branch `am1130c`). There `tools/changelog.py` places the entry first under 11.3.0's
`### Documentation` (`CHANGELOG.md:237`, +12 lines). The re-cut spec differs from round 1's
only in the comment above the test. The patch is 11,729 B, sha256 `3f879a4d…7d9e`, as LANDING
says.

**Plant B** (branch `plantB`, over `row2`). The static plate's two edge declarations
(`adaptive-legibility.css:127-128`) become the library's dock value written out,
`rgb(from var(--foreground) r g b / var(--glass-edge-dock))`, in place of
`var(--glass-border-dock)`. Its default equals row 53's, so row 53's cell and the restated
host-floating clause stay green. Only a host's `--glass-border-dock` stops reaching the static
edge. On v11.1.4 the restated test fails at its first static clause, so the second, "a host's
`--glass-border-dock` colours a static dock's edge", never runs there. The plant reads whether
that second clause bites on its own.

Each leg ran under `~/.claude/guard/guarded`. Each served its pages with `vite preview`, or with
a dev server, and stopped them on exit:

| Leg | Guard | Time | Result |
|---|---|---|---|
| Chromium (`tools/critic2/run.sh chromium`): four page builds (v11.2.2, v11.1.4, `am1130c`, plant B), 16 spec runs, the probe | `--timeout 25` | 13:16:47 to 13:17:44 | below |
| WebKit (`run.sh webkit nobuild`): `webkit` (2287) and `webkit-2311` | `--exclusive webkit --timeout 30` | queued 13:17:48, the lock taken about 13:20, done 13:21:56 | below |
| Dev server, Chromium (`tools/critic2/dev.sh`): LANDING step 5's own way, on `am1130c` | `--timeout 15` | 13:22:03 to 13:22:38 | below |
| Dev server, WebKit (`PROJECTS="webkit webkit-2311" dev.sh`) | `--exclusive webkit --timeout 15` | queued 13:22:49, the server up 13:24:40, done 13:24:58 | below |

The guard refused and stopped nothing.

**The witness on built pages**, each tree's own spec, by title, one worker, no retries
(`logs/critic2/<orig|row|land>.<project>.<page>.txt`):

| Spec | Page | chromium-headless-new | coarse-touch | webkit (2287) | webkit-2311 |
|---|---|---|---|---|---|
| the 11.0.2 test | v11.2.2 | red | red | red | red |
| the 11.0.2 test | v11.1.4 | green | green | green | green |
| the 11.0.2 test | the head with the row | red | red | red | red |
| restated (light, dark) | v11.2.2 | green, green | green, green | green, green | green, green |
| restated (light, dark) | v11.1.4 | red, red | red, red | red, red | red, red |
| restated (light, dark) | plant B | **red, red** | **red, red** | **red, red** | **red, red** |
| restated (light, dark) | the head with the row and the entry | green, green | green, green | green, green | green, green |
| the end-knob test (`:368`, a live dock) | the head with the row and the entry | passed | passed | passed | passed |

- Every red of the 11.0.2 test is at "literal, static dock, t = 0". It reads 28, 25, 23 at 0.08
  against 200, 0, 0 at 0.5, in every project, the WebKit builds included.
- The restated test's red on v11.1.4 is at "literal as `--glass-border-floating`, static dock,
  t = 0": 200, 0, 0 at 0.5 against 28, 25, 23 at 0.08 in light and 233, 230, 226 at 0.08 in dark.
- On plant B the red is at "literal as `--glass-border-dock`, static dock, t = 0": 28, 25, 23 at
  0.08 in light (233, 230, 226 in dark) against 200, 0, 0 at 0.5. So the restated test's second
  static half bites on its own, in both engines and both schemes.
- No page crashed.
- The end-knob test is the CHANGELOG's "each knob still colours its own end" on a live dock. The
  seat read it in one project; it holds in all four.

**The probe** (round 1's `tools/critic/probe.mjs`; `logs/critic2/probe.*.jsonl`, named by
`tools/probe-read.py`). On the head with the row and the entry, Chromium, WebKit 2287 and WebKit
2311 agree in every cell, light and dark. They match ROOT's round-2 table row for row: nothing,
dock/dock; the host's floating colour, dock/dock; the host's dock colour, host/host; the expanded
knob alone, floating/knob; that knob with the host's floating colour, host/knob; the collapsed
knob alone, knob/dock; held with the expanded knob, floating/knob. On plant B only the host's
dock colour moves, to dock/dock. On v11.1.4 they read as round 1 read them.

**The dev server** (`logs/critic2/dev.*`). LANDING step 5 tells the release to read the restated
test on the dev server, the config's own way, with "two passes expected in each project". Neither
seat read it there. I served `am1130c` with `vite` from the tree's own `vite.config.ts`, through
an untracked `dev.config.ts` that adds only a private `cacheDir`, on `localhost:5765`:

| Spec on the dev server | chromium-headless-new | coarse-touch | webkit (2287) | webkit-2311 |
|---|---|---|---|---|
| restated (light, dark) | green, green | green, green | green, green | green, green |
| the head's own 11.0.2 test | red at "literal, static dock, t = 0" | red, same clause | red, same clause | red, same clause |

The dev server's red reads 28.05, 24.99, 22.95 at 0.08, the same colour as the build's to within
0.05 a channel.

### What holds

- **The first red tag and the commit.** In v11.1.4..v11.2.0 three commits touch the edge files:
  `816751aab`, `d853acd8d` and `a763218bb`, newest last. `d853acd8d`'s parent `e9af5121b` reads
  green and `d853acd8d` red (`logs/bisect.pre53.txt`, `bisect.c53.txt`), so it is the first red.
  Its diff is the only change to an edge declaration. My v11.1.4 and v11.2.2 readings agree, at
  both ends, in four projects.
- **The ruling: the spec is stale.** 11.0.2's entry published the contract
  (`CHANGELOG.md:1913-1915` on v11.2.2: "if you set `--glass-border-floating`, it colours the
  folded end and the whole edge of a held or a static dock"). The asker took it back by name.
  atlas's `6b65b361b`, G1/1, reads "static dock keeps the 18% `--glass-border-dock` rim on both
  endpoints (the 5% floating re-point is deleted)", and 11.0.2's change was that re-point.
  `30f28f478` names the replacement ("a host's `--glass-border-dock` colours the static edge as
  it does the live one"), and RULINGS-10's line-group row keeps it. That is RU-246's second
  disposition. Row 53's own record never mentions the host-floating contract, and 11.2.0's entry
  says only "A static dock keeps its own hairline". So 11.2.0 changed a published sentence without
  saying so, and 11.3.0's entry is where that is said. That is the right cure for a meant change
  under the owner's rule that consumer dependence does not preserve an obsolete API. No site
  depends on the old sentence (below).
- **No CSS keeps both.** I agree, and there is one more route ROOT does not name. The library
  could stop declaring `--glass-border-floating` at `:root` and write its default as a `var()`
  fallback at every read. Then a static plate could read
  `var(--glass-border-floating, var(--glass-border-dock))`. That breaks every reader of the public
  token, glass's own `--control-surface-border` (`tokens/glass.css:248`) among them, and every
  site that reads it. The conclusion stands.
- **The texts after the B1 cure.** The CHANGELOG entry, ROOT section 3, SITES.md, the spec's
  comment and the commit message each scope the static edge to "neither end knob set", and name the
  single-knob fold. Each sentence of the entry reads true in the probe, the restated test or the
  end-knob test, in four projects.
  - The entry sits first under 11.3.0's `### Documentation`, outside the section's list of default
    changes, and nothing a site sees changes.
  - The register lint reads 0 on ROOT.md, LANDING.md, SITES.md, critique.md,
    `tools/changelog-line.md` and the patch. The release's id patterns read 0 on the entry.
  - SITES.md and the entry carry no internal ids. SITES is signed "Thanks,\nMike".
- **Package and battery.** `files` is `dist` and `MIGRATION.md`. The installed copies in atlas
  (10.1.0), keyframes (10.1.3) and the invitation (11.1.2) hold `LICENSE`, `MIGRATION.md`,
  `README.md`, `dist` and `package.json`, and no `CHANGELOG.md`. So neither the row nor the
  CHANGELOG commit moves a package byte or the ratchet. `typecheck` covers `src/`, `demo/` and
  `tests/`, never `tests-visual/`. `scripts/release.sh` runs only `gate:pixel-floor` and
  `gate:exits` there.
- **Semver.** No new public name: a test and a Documentation entry.
- **What it stacks with.** The 11.3.0 landing (`driver/release/land-1130`) touches neither the
  edge files nor the spec. Between v11.2.2 and `fb3bb470c`, `src/components/dock/styles`,
  `tokens/glass.css`, the spec, its harness and its configs are unchanged.
  `git apply --check` of the row against a throwaway index of `bl/dock/wi8` (`375aa7e8b`) passes.
  That branch's static rule (`adaptive-legibility.css:101-102`) and held rule (`morph.css:319-320`)
  are v11.2.2's. So the restated assertions hold on the redesign's tree as it stands. I did not
  build it.
- **The consumers**, each read-only:
  - atlas: origin/master (`e46ec71`, 16 July) sets `--glass-border-floating` only on the
    VizOptions popover. On the live line `u/lv-atlas` (`d581ebb`, 2 December), the six
    `backdrop-mode="static"` elements SITES lists are each a `GlassDock`. The seventh,
    `src/editorial/StoryCard.vue:137`, is a `Card`, so SITES rightly leaves it out. The paged
    rail's pair is at `Dock.css:116-117`. On the 7 and 8 December branches (`u/o45-atlas`,
    `u/o82-controls-atlas`, `u/o73-int1-atlas`), `--glass-border-dock` (18 %) and both end knobs
    sit at `:root` (`elevation.css:133-145`, `:161-164`), as SITES says.
  - daraksha (`2ae018b`): both knobs set in `HeadDock.vue:182-183`, `PhraseTray.vue:381-382` and
    `occasion/dress.css:122-123`, and nothing else.
  - value.js (`b447e4304`): its only hits are the two minified bench sheets under
    `bench/paired/sheets/`, glass's built CSS.
  - Home Assistant: the config's master (`49ea123f3`, 8 December) mounts one live `GlassDock`
    (`shell_dock.ts:292`). Its static pieces are cards, plates and chips, and it sets no edge
    token or knob.
  - sci-report, keyframes, fourier, gaggle and the invitation: no hits in source.

  So SITES.md is right site by site.

### Notes (not blocking)

- **N1. The line number moves.** With the row the test's `for` stands at `:495` and its `test(`
  at `:496`; it was `:490` on the tags and is `:493` on `bl/dock/wi8`. RU-246's witness, G-14's
  ready line and MEASURE-11 name it `release-11-0-2.spec.ts:493`, and a Playwright `file:line`
  filter at either old line selects nothing on the landed tree. The title `-g` that LANDING step 5
  and the eleventh pass use finds both runs. The orchestrator item can cite the test by that title.
- **N2. Step 5's dev server shares Vite's cache.** The release worktree's `node_modules` links to
  the main checkout's (`.glass-release-1130/node_modules ->
  /Users/mkbabb/Programming/glass-ui/node_modules`). The head's `vite.config.ts` scopes the dep
  scan (`optimizeDeps.entries`) but sets no `cacheDir`, so the webServer's `npm run dev` writes to
  the shared `node_modules/.vite`, the cache every lane's dev server uses. I read step 5 on a
  private `cacheDir` (`tools/critic2/dev.sh`); it passes there. Step 5 can run the same way, or
  read the built page as the lane did. Either way it should check that port 5199 is free first,
  since `reuseExistingServer` would test another tree's server.
- **N3. The entry's heading says more than its body.** "A static dock's edge takes
  `--glass-border-dock`." holds with neither knob set, and the next sentence scopes it there. Only
  a reader who stops at the bold line misses the single-knob case. A heading such as "Which token
  colours a static dock's edge" would claim nothing. This is optional.
- **N4. The single-knob sentence becomes history when RU-246 cures it.** The entry tells sites
  that a static dock with the expanded knob alone draws its folded end in the floating token, and
  to set both knobs. When the redesign's rewrite moves that end to the dock hairline, that
  release's entry should say so: a site that set the expanded knob alone sees its folded end move
  from 5 % to 8 %. A site that took the advice and set both knobs sees nothing. The orchestrator
  item already names the witness.

### What remains

- `trees/c1`, the critic tree, reused. It holds round 1's imports and branches, plus this
  round's: tag `h1130b` (`fb3bb470c`) and branches `row2`, `am1130c` (checked out) and
  `plantB`. Untracked and excluded: `edge.config.ts`, `dev.config.ts`, `.cache` (with
  `.cache/vite-dev`), `tests-visual/test-results` and four page builds. Those are
  `dist-c-v1122` (588 KB), `dist-c-v1114` (520 KB) and `dist-c-h1130` (596 KB), which overwrote
  round 1's builds of the same names, and the new `dist-c-plantB` (588 KB). Their readings are
  taken. The permission check refused `rm -r` on `dist-c-plantB`, given as a literal absolute
  path, so I did not try the others. They stay for the owner to remove, and `DELETED.tsv` gains
  no line.
- No server, browser or probe of mine is left running. Ports 5761 to 5765 are free.
- The records: this section, `tools/critic2/` (`tree.sh`, `lib.sh`, `run.sh`, `dev.sh`) and
  `logs/critic2/`.
