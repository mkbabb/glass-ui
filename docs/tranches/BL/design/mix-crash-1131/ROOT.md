# The dock's edge mix in Playwright 1.61's WebKit (build 2311): the build seat

## Round 3

Seat mix-crash-build, claude-opus-5-5 (asserted from its own system identity), from 02:49
on 2026-12-16 to the stamps below (`date` read at each step). I read both rounds of
`critique.md`, and ROOT.md, LANDING.md, SITES.md and the row as round 2 left them. I read
the critics' scripts and logs (`critic-r1/`, `critic-r2/`) and the WCAG lane's
`CHANGELOG-11.3.1.md` (02:40) and LANDING (02:42). From v11.3.0's CHANGELOG I read the
11.0.2 and 11.1.2 lines on this crash. I read the earlier colour-mix lane's ROOT, the
rings and the dock's edge at every glass release tag from v3.0.0 to v11.0.2, and each
site's glass and Playwright versions and test projects at the refs SITES.md names. Round
1's tree, `trees/t`, is reused.

**Answer.**

1. **B1, the cure, stays the owner's decision.** No change to glass's CSS or script keeps
   the published edge and survives two host mixes in build 2311. Round 3 adds no vehicle
   and reads the build range on the real dock: every Playwright release from 1.60 to 1.66
   except 1.61 draws all 15 cells (table below). LANDING's options are rewritten for B4.
2. **B2, the builds.** Every text now names the release and the build: "the WebKit build
   that Playwright 1.61.0 and 1.61.1 install (build 2311)". No text says "26.5" alone.
   Each says that Chromium and the WebKit builds of Playwright 1.60 and of 1.62 to 1.66
   draw these pages. Before advising "1.62 or later", round 3 read the real dock in 2336
   (1.62), 2359 (1.63), 2388 (1.65) and 2405 (1.66). All 15 cells draw in each, the
   opening included, with colours within 0.30 of a level of Chromium's. Round 1's critic
   read 2370 (1.64) and round 1 read 2287 (1.60) on the same dock. Each release from
   1.60.0 to 1.66.0, patch releases included, installs one of those builds or 2311
   (`logs/r3-playwright-webkit-builds.txt`). Playwright 1.60.0 labels 2287 "26.4", but the
   browser reports "26.5" when 1.61.1 drives it, so the WebKit number is no guide.
3. **B3, sites on glass before 11.0.2.** The critic's correction holds, and it reaches
   further back than 10.1. At every release tag from v3.0.0 to v11.0.1 both rings are
   `color-mix(in srgb, var(--foreground) N%, transparent)`
   (`logs/r3-release-rings.txt`). The dock's edge mixes the two from 3.8.0:
   - 3.8.0 and 3.9.0: on `.glass-dock.variant-dock:not(.vertical)`;
   - 3.10.0 to 4.0.x: on `.glass-dock:not(.vertical)`;
   - 4.1.0 to 7.0.0: on the horizontal plate and its vertical twin;
   - 8.0.0 to 11.0.1: on every plate, through the two knobs, which default to the rings
     in `shell.css`.

   From 3.10.0 to 7.0.0 the morph's background also mixes two mixes. Copies of those
   rules on a box (`tools/r3-old-edges.html`) each crash 2311 and draw in 2287, 2336 and
   Chromium (table below). The critic's `b-none`, `b-static` and `b-slides` read the
   8.0.0 to 11.0.1 shape. So round 2's critic's "speedtest's 3.x edge is one colour" and
   "sci-report's 7.0.0 edge is one colour" do not hold either. SITES.md now lists glass
   itself before 11.0.2 as the fourth way in and corrects each site:
   - slides: its origin/main is on 3.13.0 and its local `main` on 10.1.0. On both, glass's
     `--glass-border-dock` is a mix too, so the edge mixes two mixes.
   - parkway (10.1.4), speedtest (3.10.0) and atlas's July master (6.0.0, a vertical dock)
     are the same.
   - sci-report's dashboards (7.0.0) mount no dock.

   None of those lines tests in 2311. slides runs Playwright 1.60.0 in Chromium only, and
   speedtest runs 1.60.0 Chromium projects. parkway runs 1.64.1, and atlas's July master
   has no Playwright. "Nobody gives the edge two mixes today" is gone.
4. **B4, stacking.** LANDING now says that this row writes the `## 11.3.1` heading and
   the opening line the WCAG lane's lines go under. So option 1 lands the row on any
   11.3.1, and an 11.3.1 cut for the WCAG rows alone needs this row's two lines. Option 2
   means no 11.3.1 at all, and the bullet then goes under the redesign's own version
   heading. The heading and the opening line are round 2's, which the WCAG lane's text
   quotes. The WCAG lane's patch shares no file with the row.
5. **B5, Safari.** The bullet says "Safari has not been tried, and 11.0.2's note that
   Safari was never affected was not read in Safari either", and the commit message says
   the same. 11.0.2's entry (`CHANGELOG.md:2177-2179` at v11.3.0) stays as published, and
   the 11.3.1 line corrects it.
6. **The critic's notes.**
   - *N1.* Round 2's point 5 was wrong that no test reads the row's two files.
     `tests/docs/consumer-prose.test.ts` reads the CHANGELOG, and
     `tests/styles/dock-name-canon.test.ts` walks the dock folder, its README included.
     On round 3's row they give 11 pass and 2 fail (`logs/r3-unit.row.txt`), as on
     v11.3.0. The two failures read `docs/design` files the archive leaves out.
     LANDING names both tests.
   - *N2.* "Your root's `--foreground`" in the CHANGELOG, the README, SITES.md and the
     commit message. An ink set on the dock or a wrapper leaves the rings unmixed
     (`a-ink-dock` draws in 2311).
   - *N3.* The README keeps the state sentences and one sentence on the build, 12 lines.
     The Playwright advice lives in the CHANGELOG and SITES.md.
   - *N4.* The critic's lead is recorded and unread here. WebKit bug 316483, "Update
     color-mix resolution for new 0% rules", landed as 314714@main on 2026-06-06. A
     bisect, if one is run, goes from 2287 to 2311, and the crash is gone by 2336.
   - *N5.* fourier's web app locks Playwright 1.61.0, but its projects are Chromium
     (Desktop Chrome, Pixel 7). SITES.md tells it that a mix at both ends would show only
     on a WebKit project on 1.61. daraksha runs a WebKit project on 1.61.0, and SITES.md
     tells it so.
7. **The witness (3).** As in round 2, glass cannot make the crash page green in 2311.
   What was read: the real dock in six engines (below), the older releases' rules in four,
   the row's checks (it applies to v11.3.0's index, `git mailinfo` reads it, the two tests
   are as on v11.3.0, and 0 register-lint, internal-id or `rail` hits on its added
   lines). The row changes no CSS, so the edge's computed colours, at rest and through a
   fold, are v11.3.0's in every engine.

### The real dock in each Playwright's WebKit

Round 1's critic page (`critic-r1/harness/`, copied in, not changed) is built over
`trees/t`'s `src`, which is v11.3.0's, in production (`tools/r3-build.sh`). It mounts one
GlassDock whose host sets the cell's colours in a sheet before the dock mounts.
`tools/r3-cells.mjs` opens each cell in a fresh context. It reads whether the page dies,
the edge at a forced t of 0, 0.5 and 1, the edge after a dark turn where the cell has
one, every frame of an opening for 1.4 s, and the held edge.

| Cell | Chromium 149 | 2311 (1.61) | 2336 (1.62) | 2359 (1.63) | 2388 (1.65) | 2405 (1.66) |
|---|---|---|---|---|---|---|
| none | draws | draws | draws | draws | draws | draws |
| both knobs a mix, live, light | draws | **crashes on load** | draws | draws | draws | draws |
| the same, dark | draws | **crashes on load** | draws | draws | draws | draws |
| the same, static | draws | **crashes on load** | draws | draws | draws | draws |
| both rings a mix | draws | **crashes on load** | draws | draws | draws | draws |
| both knobs the wedding site's `calc()` mix | draws | **crashes on load** | draws | draws | draws | draws |
| the open knob a mix alone | draws | draws | draws | draws | draws | draws |
| both knobs daraksha's relative gilt | draws | draws | draws | draws | draws | draws |
| root `--foreground` a mix, no knob, live | draws | **crashes on load** | draws | draws | draws | draws |
| the same, static | draws | draws | draws | draws | draws | draws |
| the same, no dock | draws | draws | draws | draws | draws | draws |
| both knobs a registered colour holding a mix | draws | **crashes on load** | draws | draws | draws | draws |
| both knobs a mix under `.dark` only, turned dark | draws | **crashes at the turn** | draws | draws | draws | draws |
| the open knob `currentcolor`, the folded a mix | draws | **crashes on load** | draws | draws | draws | draws |
| a capsule dock, both rings a mix | draws | **crashes on load** | draws | draws | draws | draws |

`logs/r3-cells.<engine>.{txt,json}`; `logs/r3-compare.txt` sets each WebKit build's
colours against Chromium's in the same cell. In 2336, 2359, 2388 and 2405, 59 colours
each, the largest difference is 0.30 of a level: the mixed knobs' t = 0 alpha, 0.7
against 0.701176. In 2311's five cells that draw, it is 0.02. In each WebKit build an
opening gives 137 or 138 frames, 19 or 20 of them mid-fold (t between 0.02 and 0.98). In
Chromium it gives 181 to 190 frames, 25 to 28 mid-fold. The fold back read t = 0 on the
first plate from its first frame in every engine, so it gives no mid-fold reading; the
opening does.

### The older releases' own rules

`tools/r3-old-edges.html` copies a release's rings and its horizontal morph rule onto a
box, with nothing set by a site (`tools/r3-old.mjs`).

| Cell | Chromium 149 | 2311 (1.61) | 2287 (1.60) | 2336 (1.62) |
|---|---|---|---|---|
| `c3-edge`, 3.10.0 to 5.0.0's edge (rings 11% and 15%) | draws | **crashes on load** | draws | draws |
| `c3-bg`, the same releases' background | draws | **crashes on load** | draws | draws |
| `c7-edge`, 6.0.0 and 7.0.0's edge (rings 8% and 5%) | draws | **crashes on load** | draws | draws |

Where they draw, the engines give the same colours (`logs/r3-old.<engine>.txt`).

### Round 3's runs

Every run went through `~/.claude/guard/guarded`, WebKit under `--exclusive webkit`, one
at a time (`logs/runs.log`).

| Leg | Guard | When | Result |
|---|---|---|---|
| the harness build, first try | `--timeout 10` | 03:00:20 | rc 1 by the script's own check: the row's README is in `src`; the check now passes that one file |
| the harness build | `--timeout 10` | 03:05:31 | rc 0 |
| Playwright 1.62.0 and 1.63.0 with WebKit 2336 and 2359, into the scratchpad | `--timeout 10` | 03:07:50 to 03:08:05 | rc 0 |
| the cells in Chromium | `--timeout 5` | 03:08:16 to 03:09:09 | 15 draw |
| the cells in WebKit 2311, 2336, 2359, 2388 | `--exclusive webkit --timeout 15` | queued 03:09:25, lock at once, to 03:12:49 | 10 crash and 5 draw; 15; 15; 15 |
| the older rules in Chromium | `--timeout 3` | 03:12:56 | 3 draw |
| the older rules in WebKit 2311, 2287, 2336 | `--exclusive webkit --timeout 5` | queued 03:13:06, lock 03:13:10, to 03:13:22 | 3 crash; 3 draw; 3 draw |
| the harness build again, and Playwright 1.66.0 with WebKit 2405 | `--timeout 10` | 03:16:10 to 03:16:19 | rc 0 |
| the cells in WebKit 2405 | `--exclusive webkit --timeout 5` | 03:16:27 to 03:17:32 | 15 draw |
| `consumer-prose` and `dock-name-canon` on the row | `--light --timeout 8` | 03:19:07 to 03:19:12 | 11 pass, 2 fail, as on v11.3.0 |

Some reads used no browser and no build:
- the release-to-build map, from each release's `browsers.json` on unpkg;
- the ring census, by `git grep` on the tags;
- each site's versions and projects, by `git show` on its ref;
- the row's cut and its `git mailinfo`;
- the apply checks on v11.3.0 and on `bl/dock/wi8`'s two files, from an archive in the
  scratchpad that was then removed.

No run was refused or stopped. The guard printed its kernel-zone ARMED warning, which is
a warning only. No browser, server or node process of this lane was left running.

### What remains

- `trees/t` holds:
  - v11.3.0's files without `docs/`;
  - its git directory (one commit, v11.3.0, tag `v11.3.0`) and the `node_modules` symlink;
  - round 3's row as working changes to `CHANGELOG.md` and `src/components/dock/README.md`;
  - round 1's harness copy (`tests-visual/mix-crash/`, untracked) and round 1's
    `mix.config.ts` (ignored).

  Round 3's two builds (`dist-r3`), the harness copies, vitest's cache and its config
  were removed with `git -C <tree> clean` on named paths. Each removal is logged in
  `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- `trees/c1` is round 1's critic's tree, untouched.
- The scratchpad's Playwright drivers (1.62.0, 1.63.0 and 1.66.0) and their WebKit
  builds were removed and logged, as were the two archives of wi8's two files.
- The permission check refuses `rm -rf` on a lane tree, so `trees/t` and `trees/c1`
  stay for the owner to remove. They hold no build output.

## Round 2

Seat mix-crash-build, claude-opus-5-5 (asserted from its own system identity), from 01:26
on 2026-12-16 to the stamps below (`date` read at each step). I read round 1's records,
the critique (`critique.md`), the critic's logs and cells (`critic-r1/`), RU-311, the
earlier colour-mix lane's build range (`../colormix-crash/ROOT.md`, its second critic of
27 November) and each site again at the refs SITES.md names. Round 1's tree, `trees/t`, is
reused.

**Answer.**

1. **B1, the cure.** No CSS or script change keeps the published edge and survives two
   host mixes in WebKit build 2311, the one Playwright 1.61 installs (WebKit 26.5). Round
   1 showed the CSS half (below, round 1, point 4) and the critic checked it. Round 2
   weighed the one vehicle round 1 did not try, resolving the host's colours in script and
   handing the edge plain colours, and refused it:
   - The plate's first style must never see the knobs, since 2311 crashes at first style,
     before any script runs. So the edge would read only script-written colours, and it
     would have none until the dock mounts and reads them.
   - A script read cannot follow a host's own transition (the wedding site's
     `--dock-line` tweens), a theme turn, a `:hover` rule or a media query without reading
     every frame, which is the second clock RU-311 refused. Every engine draws the live
     CSS correctly today, and each would get frozen or stepped host colours. That is the
     paused animation's flaw again (round 1, point 4), in every engine, to spare one
     Playwright build.
   - The fault is not glass's to mask: a site that mixes both ends gets the crash in that
     build, and the text tells it why and what to do.

   The build range settles what the fault is. 2287 (Playwright 1.60, WebKit 26.4) draws
   all 66 of round 1's cells; 2370 (Playwright 1.64, WebKit 27.2) draws all 15 of the
   critic's; 2388 (Playwright 1.65) drew every row of the colour-mix lane's report and
   glass 11.1.1's unpatched base on 27 November; and all four other engines draw the look
   page below, where 2311 crashes three of its five cells. The Safari on this Mac is 26.4.
   Two builds between are unread and not installed here: 2336 (Playwright 1.62, also
   labelled 26.5) and 2359 (Playwright 1.63, 26.6) (`logs/r2-playwright-webkit-builds.txt`,
   each release's `browsers.json`). The text names Playwright 1.61, whose 1.61.0 and
   1.61.1 both install 2311, and advises 1.64 or later.

   That leaves the cure to the owner, among the critic's three: ship the note on a release
   that is going out anyway, ship nothing and send the note, or read Safari first. LANDING
   says how each lands and recommends the second now and the third when a Safari is to
   hand. `safari-look.html` is the page for that read: v11.3.0's edge declarations as
   they ship, on a plain box, one cell per URL fragment.

2. **B2, the scope.** Every text a site reads is rewritten: the CHANGELOG bullet, the
   README paragraph, SITES.md and the commit message. There is no console message any
   more (point 3).
   - *(a) The engine.* Each names the build as "the WebKit that Playwright 1.61 installs
     (WebKit 26.5)" and says Chromium, Playwright 1.60's WebKit 26.4 and Playwright 1.64's
     WebKit 27.2 draw the same pages. The CHANGELOG and SITES.md add that Safari has not
     been tried; the README, which outlasts the release, leaves that out. The README's
     rule is conditional: "If your tests run on Playwright 1.61, run them on 1.64 or later,
     or keep..." It is no standing rule of the dock.
   - *(b) The ink.* Each says glass writes both rings as relative colours of
     `--foreground`, so a `--foreground` that is a `color-mix()` makes both rings mixes and
     crashes a live dock's page there with neither knob set. The safe form names the ink
     first: "keep `--foreground` free of a mix and at most one of the four colours a mix or
     `currentcolor`". SITES.md read each site's ink, light and dark, to its value
     (`logs/r2-site-colours.txt`, `logs/r2-ink-chase.txt`): none is a mix.
   - *(c) Theme turns.* Each says the page crashes "on load or at a theme turn that makes
     them so". SITES.md read every scheme and mode a site swaps the colours in (dark, the
     ink scheme, daraksha's occasion), and lists the turn as the third way in. No text
     promises a warning.

3. **The critic's notes.**
   - *N1.* Taken. `GlassDock.vue`, the new unit test and the gate entry are gone. The row
     is the README paragraph and the CHANGELOG bullet, +36 lines, 0 package bytes. Round
     1's row is kept as `logs/r1-withdrawn-dock-edge-mix-warning.patch`. A truthful warning
     would have had to read the ink and watch every theme turn, in a script an engine that
     crashes never runs.
   - *N2.* LANDING names the WCAG lane's 11.3.1 and how the two sections merge.
   - *N3.* The paragraph sits in "GlassDock props" after `backdropMode`, not under "The
     capsule".
   - *N4.* Corrected in round 1's point 3 below: S1 is `currentcolor` in both arms at a
     `calc()` share, and S0, two literal mixes with no `var()` and no `calc()`, is the
     cell that rules out the share's form.
   - *N5.* The look run drives 2370 and 2388 with the `playwright-core` that installed
     each (`tools/r2-look.mjs`), as the critic's cells do.

4. **The row**, `rows/01-dock-edge-mix-warning.patch`: 4,397 B, two files, +36, applies on
   v11.3.0. It keeps round 1's file name because the permission check refused moving the
   file out of `rows/`. LANDING has the bytes and the landing.

5. **The witness.** The brief's witness (3), the crash page green on the cure in WebKit
   2311, cannot be met by any change glass can make (point 1). What was read:
   - the look page in five engines (below): 2311 red on both knobs, the ink and the dark
     turn, green on no knob and one knob; every other engine green on all five;
   - the row applies to v11.3.0's index, and `git mailinfo` reads it;
   - the row's two files are read by no build step and no test (`grep` over `src`,
     `scripts`, `tests` and the build config), and the package carries neither
     (`logs/pack.row.json`: `LICENSE`, `MIGRATION.md`, `README.md`, `package.json` and
     `dist`). So the edge's computed colours in both engines, at rest and through a fold,
     the restated edge tests and the browser suite are v11.3.0's: round 1 read them there
     (6 of 6 in each Chromium project, 5 and a skip in each WebKit project, 271 browser
     tests), and the critic read the edge tests again in `webkit-2311`;
   - the register lint: 0 hits on every file round 2 wrote; the shipped-prose patterns of
     `tests/docs/consumer-prose.test.ts`: 0 hits on the row's added lines.

### The look page

`safari-look.html` copies v11.3.0's two rings (`tokens/glass.css:212-217`) and the edge's
three mixes and border (`dock.css:147-163`) onto a box at t = 0.5, a live dock's edge. The
fragment picks the host: `#none`, `#one` (the open knob a mix), `#knobs` (both knobs the
wedding site's `calc()` mix), `#ink` (no knob, `--foreground` a mix), `#dark` (both knobs
mixes under `.dark` only, turned a second after load). `tools/r2-look.mjs` opens each in a
fresh context and reads whether the page dies and the line it prints.

| Cell | Chromium 149 | WebKit 2311 (1.61) | 2287 (1.60) | 2370 (1.64) | 2388 (1.65) |
|---|---|---|---|---|---|
| `#none` | 0.065 | 0.065 | 0.065 | 0.065 | 0.065 |
| `#one` | 0.3 | 0.3 | 0.3 | 0.3 | 0.3 |
| `#knobs` | 0.775 | **crashes on load** | 0.775 | 0.775 | 0.775 |
| `#ink` | 0.065 | **crashes on load** | 0.065 | 0.065 | 0.065 |
| `#dark` | 0.6256 | **crashes at the turn** | 0.625 | 0.625 | 0.625 |

Each figure is the edge's alpha. Its colour channels agree to within 0.0004 across the
engines that draw (`logs/r2-look.<engine>.{txt,json}`). `#none` and `#ink` give the
same colour, channels and alpha, as the critic's real dock at t = 0.5 in 2370
(`critic-r1/logs/cells.base.webkit-2370.txt`, "none" and "fg mix, no knob", live), so the
copy draws as the dock does. A Chromium precheck before the lock came free read the same
five (`logs/r2-look.precheck.chromium.txt`).

### Runs

Every run went through `~/.claude/guard/guarded`, WebKit under `--exclusive webkit`, one
at a time (`logs/runs.log`).

| Leg | Guard | When | Result |
|---|---|---|---|
| the look page, Chromium precheck | `--timeout 3` | 01:37 | 5 draw |
| the look page in Chromium, WebKit 2311, 2287, 2370, 2388 (`tools/r2-look.sh`) | `--exclusive webkit --timeout 10` | queued 01:32, lock 02:19, ran to 02:20 | the table above; exit 0 |

Reads with no browser and no build: each site's colours and ink at its ref
(`tools/r2-site-colours.sh`, `tools/r2-ink-chase.sh`, `tools/r2-consumers.sh`, git grep
and git show on the ref only); the Playwright-to-WebKit map; the row's cut and its apply
checks on v11.3.0 and on `bl/dock/wi8`'s two files (an archive in the session scratchpad,
outside any work tree). No run was refused or stopped. The guard printed its kernel-zone
ARMED warning, which is a warning only. No browser or node process of this lane was left
running.

### What remains

- `trees/t`: v11.3.0's files without `docs/`, its git directory (one commit, v11.3.0, tag
  `v11.3.0`), the `node_modules` symlink, the row as working changes to `CHANGELOG.md` and
  `src/components/dock/README.md`, and round 1's harness copy
  (`tests-visual/mix-crash/`, untracked). Round 2 built nothing in it, so there is nothing
  to delete. Round 1's test file was removed from it with `git -C <tree> clean -f` on its
  one path.
- `trees/c1`: the critic's tree, as the critique leaves it. Round 2 did not touch it.
- The permission check refuses `rm -rf` on a lane tree, so both stay for the owner to
  remove: they hold no build output.

## Round 1

Seat mix-crash-build, claude-opus-5-5, from 23:03 on 2026-12-15. The record folder was
empty, so nothing was carried from an earlier attempt. Points 5 and 6 and "What the warning
cannot see" describe round 1's row, which round 2 withdrew.

1. **Reproduced on v11.3.0.** On a page with one GlassDock (`tools/harness/`), Playwright
   WebKit build 2311, the build Playwright 1.61.1 resolves and the one the wedding site's
   films ran, ends the page on load in 26 of 66 cells. Those are the cells where both colours
   of the edge mix the plate draws hold a `color-mix()`: both end knobs; the expanded knob
   with `--glass-border-floating`; the collapsed knob with `--glass-border-dock`; on a live
   dock, the two rings with neither knob set; and the same on a capsule dock. Light and dark,
   live and static, crash alike, on load, before any fold. Chromium 149 and WebKit build
   2287 draw all 66. The declaration is the plate's `border` (`dock.css:162-163`), through
   `--_dock-edge-by-expanded` (`:152-156`), `--_dock-edge-by-collapsed` (`:157-161`) or
   `--_dock-edge-lerp` (`:147-151`). The capsule's seam (`capsule.css:107-115`) reads the
   same mix. Each of the wedding site's eleven WebContent reports of 14 December ends in
   `applyValueBorderTopColor` → `Style::toStyleColor(CSS::ColorMix)` →
   `Style::Color::resolvedColor()` → `std::terminate`.
2. **Why the restated edge test passes.** It sets one token at a time to a `color-mix()`
   (`release-11-0-2.spec.ts:496-547`). The edge's other arm stays glass's own token, a
   relative colour of `--foreground`, which WebKit resolves as it reads the style. One mixed
   arm draws. The site set both end knobs to one mix, so both arms held one.
3. **WebKit 2311's rule** (`tools/isolate*.mjs`, plain pages, no glass): a `color-mix()`
   aborts the page when both of its colours are unresolved as the style is built. An arm is
   unresolved when it is a `color-mix()`, a relative colour of one, a registered `<color>`
   that holds one, or `currentcolor`. `currentcolor` in both arms of the edge's mix, at its
   `calc()` share with t at 0.5 and `color: red`, aborts (`isolate3`, S1). Two mixes of
   literal colours with no `var()` and no `calc()` abort too (S0), so the share's form is
   not the trigger. Beside a plain colour, a relative colour of one, `transparent` or a
   `light-dark()` of plain colours, one unresolved arm draws. Build 2287 draws every cell,
   as Chromium does.
4. **The cure the brief names cannot be built for 2311.** A registered `<color>` does not
   settle a mix before the edge reads it there. Every form crashed: the carrier set on the
   parent, on the element itself, with `inherits: false`, fed from an unregistered host
   variable, and with a transition (`isolate`, B to E). The `color` property read through
   `currentcolor` crashes too (`isolate2`). One level cannot be had either: a tween between
   two host colours needs both as arms, as RU-311 found. One vehicle does resolve. A
   registered colour set only by a paused CSS animation draws in 2311, its colour equal to
   2287's to the last digit (`isolate3`, S7). But both WebKit builds take the keyframe's
   `var()` once, when the animation starts, and never again: a host colour changed after
   load, a theme turn and a host transition all leave it at the load value (`isolate5`, K3
   to K5; Chromium follows each). A plain declaration of the carrier beside the animation
   ends the page at first style (`isolate4`). An edge on that vehicle would freeze its host
   colours at mount in every WebKit, which is worse than the fault. So no CSS form keeps the
   edge glass publishes and survives two host mixes in 2311. My first cut, registered
   carriers, is kept as `logs/try-registered-carriers.diff`. It is not the row.
5. **Round 1's row** (withdrawn in round 2, `logs/r1-withdrawn-dock-edge-mix-warning.patch`)
   changed no CSS. A site's development build named the two colours when both ends of a
   dock's edge held a `color-mix()` or `currentcolor`, read once on mount. The critic found
   it blind to a mixed `--foreground` by name and to theme turns, and never shown by the
   engine that crashes. On it the edge computed v11.3.0's colours exactly at rest and at a
   forced t, and within 0.55 of a level on fold frames matched by t, in Chromium, WebKit
   2311 and WebKit 2287, and WebKit 2311 still ended the same 26 pages.
6. **For the orchestrator** (round 1). The brief's witness cannot be met by a CSS change.
   Round 2, point 1, takes this up.

### The reproduction on v11.3.0

The harness (`tools/harness/mix-harness.{html,ts}`, built by `tools/vite.mix.config.ts` with
the library's CSS options) mounts the press harness's dock shape and writes the cell's host
colours in a sheet on `.glass-dock` before it mounts, as a site writes them.
`tools/dock-cells.mjs` opens each cell in a fresh context and reads the plate's edge folded
at rest, at a forced t of 0, 0.5 and 1, open at rest, and on every frame of a fold. Fifteen
colour sets, live and static, light and dark, plus three capsule sets: 66 cells.

| Host colours (mixes unless named) | WebKit 2311, live | WebKit 2311, static | WebKit 2287, Chromium 149 |
|---|---|---|---|
| none | draws | draws | draws |
| one of the four alone | draws | draws | draws |
| both knobs | **ends** | **ends** | draws |
| both knobs one `calc()` mix (the site's form) | **ends** | **ends** | draws |
| `--glass-border-dock` and `--glass-border-floating` | **ends** | draws (one token, unmixed) | draws |
| expanded knob and `--glass-border-floating` | **ends** | **ends** | draws |
| collapsed knob and `--glass-border-dock` | **ends** | **ends** | draws |
| expanded knob and `--glass-border-dock` | draws | draws | draws |
| collapsed knob and `--glass-border-floating` | draws at rest, **ends** held | draws, held too | draws |
| all four | **ends** | **ends** | draws |
| both knobs daraksha's relative gilt | draws | draws | draws |
| both knobs literal colours | draws | draws | draws |
| capsule dock: the two rings, or the site's pair | **ends** | | draws |

Logs: `logs/cells.base.{webkit,webkit-2287,chromium}.{txt,json}`. A held live dock mixes
the collapsed knob with the floating ring (`morph.css:413-414`). Held, that pair of mixes
ends the page in 2311 in light and dark; static, it draws
(`logs/cells.base.held-cf.webkit.*`). The hold was also read on 50 cells, every static
cell, every capsule cell and every live cell with the collapsed knob set, and no other
cell changed from rest (`logs/cells.base.held-c.webkit.*`). The critic's cells
(`critic-r1/logs/`) add a mixed `--foreground` with no knob (ends a live dock, draws a
static one and a page with no dock), a registered colour holding a mix on both knobs
(ends), and mixes under `.dark` only (end the page at the turn), each in 2311 alone.

### Round 1's runs

The tree is `trees/t` (`tools/tree.sh`, `logs/tree.log`): v11.3.0 (`f4f316d1d`) as a
`git archive` without `docs/`, its `src`, `tests` and `tests-visual` tree hashes equal to
the tag's, `node_modules` a symlink to the main checkout's. Nothing was checked out, built,
staged or committed in the main checkout or on any branch. No run was refused or stopped.

| Leg | Guard | When | Result |
|---|---|---|---|
| isolation 1 to 5, WebKit 2311 and 2287 | `--exclusive webkit --timeout 10`, five runs | 23:15 to 23:36 | above, points 3 and 4 |
| isolation 1 to 5, Chromium | `--timeout 5` | 23:13 to 23:33 | every cell draws |
| cells on v11.3.0: Chromium; WebKit 2311 and 2287 | `--timeout 15`; `--exclusive webkit --timeout 25` | 23:34 to 23:47 | 66 draw; 26 end, 40 draw; 66 draw |
| unit leg on the row and on v11.3.0 | `--timeout 25` | 23:47 to 23:53 | tsc 0, build 0; the two `docs/` failures on both trees |
| Chromium leg on the row: cells, the edge spec in `chromium-headless-new` and `coarse-touch` | `--timeout 30` | 23:57 to 00:04 | 66 draw; 6 of 6, 6 of 6 |
| WebKit leg on the row: cells in 2311 and 2287, the edge spec in `webkit` and `webkit-2311` | `--exclusive webkit --timeout 40` | 00:16 to 00:27 | 26 end, 40 draw; 66 draw; 5 pass and 1 skip, twice |
| the row's library build, its dry pack, the browser suite (Chromium) | `--timeout 25` | 00:37 to 00:41 | build 0; 3,351,509 B; 14 files, 271 pass |

Round 1 removed its build outputs from `trees/t` at 00:42 with `git -C <tree> clean -dX`
on named paths, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
