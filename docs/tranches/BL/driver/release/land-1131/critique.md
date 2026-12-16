# The 11.3.1 landing: critique

## Round 1

Critic, claude-opus-5-5, 2026-12-16 from 09:27 (stamps by `date`, in `critic-r1/logs/runs.log`).
`release/11.3.1` was at `c403bf10c` when the round started and when it ended.

**Verdict: does not hold, by one blocking item (B1), a text fix in the dock note.** Every
other claim I read holds, and the press step holds in every edge I tried.

### What I ran

- **The tree.** `trees/c1`, its own git root, from `git archive v11.3.0` without `docs/`,
  `node_modules` a link. On it: the mix-crash row by `git am` and `cure.patch` by
  `git apply --index` (`lanes`), and the branch's 14 commits by `git format-patch` and
  `git am` (`branch`). `branch` equals `release/11.3.1` in the tree hashes of `src`, `tests`
  and `tests-visual` and the blobs of `package.json`, `package-lock.json`, `CHANGELOG.md`,
  `.bundle-ratchet` and `DESIGN.md`. `lanes` against commit 10 (`9fa168b88`) differs in
  `.bundle-ratchet` (row 9) and the B2 text alone, as LANDING says. Commit 10 to the head
  adds the press step, its unit row, the Button test fix, the version, the CHANGELOG and
  the ratchet. The tree and its lists were deleted at 10:12, each logged in `DELETED.tsv`.
- **Units** (guarded, light): the two files at the head, 134 of 134. At commit 11
  (`c897e1ab7`) the toned-arm count fails, 1 of 134, as LANDING says. The head's press-step
  row on the rows' sheet (commit 10) fails, so the row bites.
- **The ratchet.** `npm run build` of the head in my tree, then
  `npm pack --dry-run --ignore-scripts --json`: 954 files, 3,351,839 B unpacked, version
  11.3.1, equal to `.bundle-ratchet` (`critic-r1/logs/lib.pack.json`).
- **The press witness, again.** The witness pages (`tools/harness`) built from my tree at
  commit 10 (`dist-rows`) and the head (`dist-tip`); the build seat's `tools/press.mjs` on
  both. Chromium 149.0.7827.55 and WebKit 2311: 100 of 100 paired readings in each engine
  and build equal the landing's `readings/press.*` to the hundredth. Held down, the rows
  build reads 24 of 40 under 4.5:1 in Chromium (lowest 3.67) and 20 of 40 in WebKit (3.70);
  the head reads none under, lowest 4.72 and 4.76. Every press engaged `:active`.
- **The press step's edges** (`critic-r1/probe.mjs`, Reduce Motion unless named, on both
  builds, Chromium, WebKit 2311 and WebKit 2370):
  - *It tweens.* On press and on release the words' colour runs through 11 to 18 frames
    over about 120 ms each way, in both engines, dark and light; nothing jumps.
  - *Without Reduce Motion nothing steps.* Held down, the plate keeps its rest fill (coarse)
    or its hover fill (fine), the words keep their ink, and the Button squishes (scale
    0.97). A light Card's primary held under a mouse reads 4.65 (Chromium) and 5.22
    (WebKit), the hover's figure.
  - *Disabled and `aria-disabled` take no step,* in both schemes.
  - *A site's `--button-ink` on the element holds* when pressed, in both schemes.
  - *A Space press* engages `:active` and steps the words (4.77 Chromium, 4.76 WebKit).
  - *A site whose `--foreground` is a `color-mix()`* (the harness's `fg=mix`, with and
    without `red=mix`). Chromium and WebKit 2370: held down, the rows build reads 3.67 to
    4.46 in light Cards and on dark pages and Cards; the head reads 4.59 or more in Chromium
    and 4.72 or more in 2370. WebKit 2311: the light page draws on both builds (head 5.25
    or more); the dark page dies after load, when pressed, on the rows build and on the head
    alike; the page whose ink and red are both mixes dies at load on the rows build (on the
    head that page was read in 2370 only). Each is the known two-arm abort, there before the
    press step, and 2370 draws all of them.
- **The WCAG lane's mixed-`--foreground` pill set** (`tools/wcag-cells.mjs`, set `mix`),
  which LANDING did not read at the head. Chromium, 8 cells alive: the edge reads 4.78 or
  more in light and 4.37 or more in dark, as the lane read on its stack.
- **The dock text's `light-dark()` clause** (`critic-r1/dockx.mjs`, on the head's copy of the
  mix-crash critic's dock page, live, 1440). See B1.
- **Writing.** `rg -P -i -f register-lint.pattern` over LANDING, SITES, ROOT, the CHANGELOG
  section, the README's added lines, the added src and test lines and the 14 commit
  messages: no hit. No ids in src comments.
- **Consumers**, read-only: value.js, keyframes.js and fourier at origin/master draw
  destructive glass Buttons with no ink of their own, so the press step reaches them as
  SITES says. The wedding admin's confirm (`refine`) sets `--button-ink` unlayered on the
  element, so its words hold held down. Home Assistant draws destructive Badges only.
  daraksha, gaggle and sci-report draw no destructive glass Button.

Runs: every build and probe went through `guarded`, WebKit under `--exclusive webkit`, one
at a time under this seat's lock. **Two of my WebKit steps were stopped by me.** At 09:47 the
first batch hung after the rows page with a mixed ink and red crashed in `page.goto`; I
killed it (exit 143) and moved its work into the second batch. At 10:02 the second batch's
rows probe sat idle 4 min after the dark mixed-ink page died mid-read; I added a 25 s
watchdog per cell to both probes, stopped that probe, and the batch read the rows build
again at its end. Neither was retried in a loop, and neither was refused by the guard. No
server or browser of mine is left running.

### What holds

- The press step is what the WCAG ruling named and nothing more: two rules in the first
  Reduce Motion block, on the private seam, with the plate step's own exclusions
  (`:disabled`, `aria-disabled`). No corner, size, clock or public name moves; the src
  diff declares only `--button-ink` and `--destructive` among public names, both existing.
- The witness bites on the rows build and holds on the head, by pixels, in both engines,
  fine and coarse, on the page, a Card and a Dialog. In WebKit the light rows build reads
  4.57 at its lowest, so the light arm bites in Chromium only. That is the critic's own
  table, and LANDING says so.
- The version commit has 11.3.0's shape (`package.json` and the lock's two entries). The
  11.3.0 section loses no line. The ratchet, regen-exports, the roster (295) and the
  surface (75 export keys, 68 typesVersions) read as LANDING says.
- The dock row lands B2's wording for currentcolor, the registered colour and the root ink,
  names build 2311 with 1.61.0 and 1.61.1 and the drawing builds, and SITES takes "with
  nothing set". wi8 is at `01bbb68e7`, contains v11.3.0, and its anchors are where LANDING
  restates them.
- N2 to N5 are taken in the CHANGELOG, SITES and LANDING as the ruling lists them. The
  crops are the 48 LANDING names, and they show what it says they show.

### Blocking

**B1. "A `light-dark()` holds a mix when either arm does" is false for the arm the page does
not draw.**

- **Where.** The CHANGELOG's Dock bullet ("and a `light-dark()` holds a mix when either arm
  does") and SITES's dock section ("and a `light-dark()` holds a mix when either of its arms
  does"). The README's "a `light-dark()` made from one" leaves the point open.
- **The reading.** The landing's dock cells read only `light-dark(mix, mix)`. I read one arm
  a mix and the other plain, in each scheme. In 2311, both knobs `light-dark(mix, plain)` in
  dark, both `light-dark(plain, mix)` in light, and a root `--foreground` of
  `light-dark(mix, plain)` in dark or `light-dark(plain, mix)` in light, with no knob set:
  all four draw. The same four in the scheme whose arm is the mix all crash, as does the
  mix control. WebKit 2370 and Chromium draw all eleven pages
  (`critic-r1/logs/dockx.tip.*.txt`).
- **Why it matters.** The note's job is the exact rule. B2 was cured because the text
  missed forms that crash. This clause now names pages that draw as pages that crash, and it
  contradicts SITES's own third way in ("a mix that applies only in dark ... crashes the page
  when the page turns to it rather than on load"), which is the rule the readings show.
- **The fix.** Replace the clause in both files with the arm the page draws, for example:
  "and a `light-dark()` holds a mix in a scheme whose arm does, so the crash comes on load
  in that scheme or at the turn to it". "A `light-dark()` of plain colours holds neither"
  and the ink sentence ("as a mix or a `light-dark()` of mixes does") can stay. One new docs
  commit on top; no installed byte changes. Witness: `dockx.mjs`'s eleven cells, lint clean.

### Notes

- **N1. "Nobody has to change anything for 11.3.1"** (SITES's opening) is not true for Home
  Assistant. It pins glass 11.2.1 exactly, and its `gate:theme-drift` fails until it runs
  `npm --prefix frontend run theme`, as its own paragraph says. Suggest "Nobody has to
  change anything for 11.3.1 beyond what your own paragraph names." The lane's SITES has the
  same line.
- **N2. The history carries two marks the no-amend rule keeps.** Commit 2's body is a
  fragment ("The note on the dock edges"). Commits 11 to 13 fail one unit test, which commit
  14 fixes, so a `git bisect` across them meets it. The release seat should know both.
- **N3. The heading is dated 2026-12-16.** If the tag is cut on another day, re-date it at
  the release, as 11.3.0's `f4f316d1d` did.
- **N4. The landing's own dock cells never read one arm of a `light-dark()` alone** (B1),
  and its WebKit cells never read the mixed-ink pages, which this round read in 2311 and
  2370.

### What remains

`trees/` is gone: `trees/c1` (33 MB) and the format-patch, list and lint files, deleted at
10:12 and logged. My library build (`trees/c1/dist`, 5.4 MB) went at 09:54, also logged.
`critic-r1/` keeps the tools (`build.sh`, `serve.sh`, `seat.sh`, `engine.sh`, `webkit2.sh`,
`chromium2.sh`, `pack.sh`, `probe.mjs`, `dockx.mjs`, `read.py`, `press_cmp.py`) and the logs.

## Round 2

Critic, claude-opus-5-5, 2026-12-16 from 12:59 to 13:23 (stamps by `date`, in
`critic-r2/logs/runs.log`). `release/11.3.1` was at `6d061ebb1` when the round started and
when it ended; the worktree's tree was clean, with `dist/`, `dist-demo/` and the
`node_modules` link ignored, as ROOT.md says.

**Verdict: clean.** Commit 15 cures round 1's B1, its text holds in every cell I read,
including three forms no earlier round read, and nothing installed or drawn moved. No
blocking item.

### What I ran

- **The tree.** `trees/c2`, its own git root: `git archive v11.3.0` without `docs/`, then
  the 15 commits by `git format-patch v11.3.0..6d061ebb1 -- . ':(exclude)docs'` and
  `git am`. Every one of its 1,774 blobs equals `6d061ebb1`'s outside `docs/`
  (`critic-r2/logs/tree.*.txt`). Commit 15 against commit 14 touches `CHANGELOG.md` and the
  dock's README only, and `src` from commit 11 to the head differs in that README alone,
  so the crops' "after" builds show the head.
- **The package** (guarded): `npm run build` at the tip, then `npm pack --dry-run --json`:
  954 files, 3,351,839 B (the ratchet, equal), shasum `21dc9cba…`, the build seat's round-2
  pack to the byte. The pack carries the root README only. verify:package: CLEAN at
  11.3.1, 212 claims, 480 declarations, 157 CSS files, roster 295 of 295, the tarball's
  sha256 `04721fbd…` at 1,204,693 B, as LANDING says. Typecheck after the build: exit 0.
  The minified CSS carries no source comment.
- **The unit suite** (`--no-cache --maxWorkers=2`): 380 of 388 files pass. The other 8
  files (30 tests) read `docs/` or `dist-demo/`, which an archive without `docs/` and with
  no demo build lacks; the same 30 fail at v11.3.0 in the same tree and nowhere else
  (`env8.*.txt`). The seat's 388 of 388 in the worktree stands.
- **The press witness, again** (the seat's `tools/press.mjs` on witness pages built from my
  tree at commit 10's twin and at the tip; Chromium 149.0.7827.55 and WebKit 2311). 100 of
  100 readings per engine and build equal the seat's to the hundredth. Held down, commit
  10 reads 20 of 20 dark under 4.5:1 in both engines (3.67 Chromium, 3.70 WebKit) and 4 of
  20 light in Chromium (4.09); the tip reads none under (4.72 and 4.76 Chromium, 4.76 and
  5.32 WebKit). Every press engaged `:active`. Rest and hover read the same on both builds.
- **The dock text** (live, fine 1440): round 1's `dockx.mjs` (11 pages), the seat's
  `dockx-r2.mjs` (11 pages with turns) and this round's `critic-r2/dockx-r3.mjs`
  (10 pages), in Chromium, WebKit 2311 and WebKit 2370.
  - `dockx` equals round 1's reading line for line in all three engines; `dockx-r2` equals
    the seat's line for line in all three. Where 2311 draws, its edge strings equal 2370's.
  - `dockx-r3` reads the scheme rule composed with the other forms the same sentence
    names: a registered `<color>` holding `light-dark(mix, plain)` (the form a site reaches
    for on the note's own advice), a relative colour made from such a `light-dark()`, and
    a `light-dark()` whose one arm is `currentcolor` itself. In 2311 each draws in the
    scheme whose arm is plain and crashes in the other at load; the registered one also
    crashes at the turn into the mix's scheme. A registered plain colour draws; the mix
    control crashes. Chromium and 2370 draw all ten. The text predicts each of these.
- **The 11.4.0 stack.** Of the eleven lanes' patches the 11.4.0 landing takes, BM-3's and
  shape-1140's touch the Button's sheet or its test; each of those file hunks applies on
  the tip with `git apply --check`. No lane patch touches the dock README or the CHANGELOG.
- **Writing.** `rg -P -i -f register-lint.pattern` over LANDING, SITES, ROOT, the 11.3.1
  CHANGELOG section, the README's added lines and the 15 commit messages: no hit. The
  shipped-prose test's internal-id families (`tests/docs/consumer-prose.test.ts`, which
  scans the 11.0.0 entry only) over the 11.3.1 section, the README's added lines and SITES:
  no hit (`critic-r2/idscan.mjs`).
- **Consumers**, read-only at origin/master (sci-report, hassio-config, value.js,
  keyframes.js, fourier-analysis, daraksha, gaggle): no root `--foreground` and no dock
  knob is a `light-dark()`, a mix or `currentcolor`, on one line or across lines; daraksha's
  two knobs are relative colours of its plain gilt, as its letter says. So the scheme rule
  moves no site's standing, and no letter needed to change for it.

Runs: every build, test and probe went through `guarded`, the WebKit batch under
`--exclusive webkit` (queued at 13:04:43, waited on the lock, ran 13:15:17 to 13:22:36),
one at a time under this seat's lock. Each probe launched one headless browser, a new
context per cell, both closed in `finally`; each preview server was stopped on exit. No run
was refused or stopped, and none crashed outside the dock pages meant to. The guard warned
that the zone watch is armed, a warning only.

### What holds

- **B1, cured.** The CHANGELOG's "a `light-dark()` holds one only in a scheme whose arm
  does, so the crash comes on load in that scheme or at the turn to it", the README's same
  rule, and SITES's "With a mix in its dark arm alone, it holds a mix in dark and nothing
  in light" each read what 2311 does in every page above. The ink sentence ("as a mix or a
  `light-dark()` of mixes does") is the ruling's and stays true, since both forms it names
  hold a mix in either scheme, and the rule two sentences on covers one arm.
- **No installed byte changes**: the pack's shasum and the tarball's sha256 are round 1's.
- **Round 1's notes**: N1 is taken in SITES's opening; N2 and N3 are in LANDING for the
  release seat; N4's dock cells are read (above).
- The press step, the semver line (no new public name; `--_button-plate-ink` is private),
  the version commit's shape, the additions-only CHANGELOG diff and the 11.3.0 section as
  published read as round 1 found them.
- ROOT.md is true at the round's start: the seat's trees and caches gone and logged, no
  listener on 4870 to 4889, the seat lock free.

### Notes (not blocking)

- **N1. Home Assistant's HEAD moved this morning** (`5c943ecec`, 10:39, the thermostat
  merge). It adds a glass `NumberField` with a "–" placeholder and a `ToggleGroup`, and
  changes no dock knob, ink, destructive Button or `SegmentedTabs`; its pin stays 11.2.1
  and its Playwright 1.64.1. The letter's lines hold for the new HEAD (its placeholder line
  covers the new field). Its date reads 15 December; 16 December would match what a
  reader finds.
- **N2. The unit suite needs `docs/`.** Run in a tree without it, 30 tests in 8 files fail
  on any ref. The release seat's run should stay in a checkout that carries the docs the
  sparse pattern keeps, as the worktree does.

### What remains

`trees/c2` (39 MB) and `trees/c2-patches` (96 KB) were deleted at 13:22:51, each logged in
`DELETED.tsv`; the tree's `node_modules` link was unlinked first, and the main checkout's
`node_modules` is intact. `trees/` was empty and is removed. `critic-r2/` keeps the tools
(`seat.sh`, `pages.sh`, `serve.sh`, `lib.sh`, `env8.sh`, `chromium.sh`, `webkit.sh`,
`dockx-r3.mjs`, `press_cmp.py`, `idscan.mjs`) and the logs. No server, browser or lock of
mine is left.
