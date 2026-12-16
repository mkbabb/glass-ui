# The dock's edge mix for 11.3.1: critique

## Round 1

Critic seat, claude-opus-5-5 (asserted from its own system identity), 2026-12-16 00:43 to 01:24
by `date`. I read ROOT.md, LANDING.md, SITES.md and `rows/01-dock-edge-mix-warning.patch` in
full; the build seat's probes and logs (`tools/isolate*.mjs`, `tools/dock-cells.mjs`, the harness,
`logs/cells.*`, `logs/isolate*`, `logs/compare.row-base.chromium.txt`,
`logs/try-registered-carriers.diff`); RU-311 (`dock/wi8/RULINGS-11.md:497-521`), RU-246
(`RULINGS-10.md`) and `edge493-1130/LANDING.md:55-115`; v11.3.0's `dock.css:131-164`,
`morph.css:410-415`, `adaptive-legibility.css:118-130`, `capsule.css:105-116`,
`tokens/glass.css:212-217`, `GlassDock.vue` (the root ref and the `data-backdrop-mode`
binding), the dock README's sections, `tests/gates/dev-warnings.test.ts` and
`release-11-0-2.spec.ts:318-560`; the crash report `com.apple.WebKit.WebContent.Development-2026-12-14-163802.ips`
(its crashing thread); the wedding site's `refine` (`package.json`, `src/styles.css`); and each
consumer's origin/master (origin/main for slides), atlas also at `u/o82-int5-atlas` `3a39df8`.
My scripts, readings and run log are in `critic-r1/` (`critic-r1/logs/runs.log`).

**Verdict: does not hold as the cure the brief asks for.** The row cures nothing: WebKit 2311
still ends the same pages on it. I could not find a CSS form that cures it either, so that part
is a decision for the owner, not a fix for the seat. The row's text has two errors that change
what a site would do: it leaves out that newer Playwright WebKit builds draw these pages, and it
leaves out the most likely way a site triggers the abort, its own `--foreground`.

### What I ran

One tree, `trees/c1`: a `git archive` of v11.3.0 without `docs/`, its own git root, no commit,
`node_modules` a symlink to the main checkout's. Every run went through
`~/.claude/guard/guarded`, WebKit under `--exclusive webkit`, one at a time.

| Leg | Guard | Result |
|---|---|---|
| `git apply --check` of the row on the tree's files | `--timeout 20` (with the next three) | rc 0; four files modified, one new (`logs/tree-status.txt`) |
| the row's new unit test alone on v11.3.0's GlassDock | | 3 fail, 2 pass, the three that expect a warning (`logs/unit.base.txt`) |
| library build on the row, then the new test, the dev-warnings gate and `tests/components/custom/dock` | | build rc 0; 45 files, 456 pass, 1 expected fail (`logs/unit.row.txt`) |
| my 15 cells, Chromium 149, v11.3.0 (production) and the row (development build) | `--timeout 15`, 01:07 to 01:08 | 15 draw on both |
| the same cells, WebKit 2311 (26.5), v11.3.0 and the row | `--exclusive webkit --timeout 30`, lock 01:11, ran to 01:23 | 10 end, 5 draw, on both, the same 10 |
| the same cells, WebKit 2370 (27.2, Playwright 1.64.1's, driven by its own `playwright-core`) | same run | 15 draw |
| the restated edge tests (`-g "edge ·"`) on the row, `webkit-2311` | same run | 5 pass, 1 skip (the t = 0, 0.5, 1 test skips in WebKit, as the spec says) |
| WebKit 2388 (27.2, Playwright 1.65.0's) | first under glass's Playwright 1.61.1 | hung at the first `newPage` (protocol error), killed after 10 min, no reading |
| WebKit 2388 again under its own `playwright-core` 1.65.0 | `--exclusive webkit --timeout 10` | **REFUSED** by the guard, disk low (39 GB free). Stopped, not retried. No 2388 reading |

My cells (`critic-r1/cells.mjs`, `critic-r1/harness/`) use the build seat's harness shape and add
four forms its harness has no way to write: the site's `--foreground` as a `color-mix()`; both
knobs reading one registered `<color>` that holds a mix; mixes declared only under `.dark` and
turned on after mount; and a page with no dock.

### What holds

- **The row applies and passes its own tests.** The new unit test bites on v11.3.0 (3 red) and
  holds on the row; the dev-warnings gate finds the warning in `dist` behind its gate.
- **It changes no drawing.** In Chromium the forced-t edges at 0, 0.5 and 1 are the same strings
  on v11.3.0 and on the row in every dock cell. In WebKit 2311 the same cells end on both, and
  every cell that draws gives the same strings on both. The restated edge test passes on the row
  in `webkit-2311` as the seat read it. No CSS changes and nothing moves, so Reduce Motion has
  nothing to read here.
- **The reproduction and its cause.** WebKit 2311 ends the page on load for both knobs a mix
  (light, dark, static), both rings a mix on a live dock, the site's `calc()` pair, a capsule
  dock's rings, and `currentcolor` against a mix. One mix alone and daraksha's relative pair draw.
  The Dec 14 report's crashing thread ends in `applyValueBorderTopColor` →
  `Style::toStyleColor(CSS::ColorMix)` → `Style::Color::resolvedColor()` → `std::terminate`, as
  ROOT says.
- **No CSS form cures it in 2311.** I checked this claim and agree with it. isolate3's S0 ends the
  page with two mixes of literal colours, no `var()` and no `calc()`, so the share's form is not
  the trigger. isolate's B to E end it with registered carriers in every placement. isolate5's
  K3 and K4 show a paused animation keeping its load-time colour in both WebKit builds. RU-311
  had already ruled that a tween between two host colours needs both as arms and refused a second
  clock. My own reading: drawing the edge as two composited borders gives a different computed
  colour from the mix, so it could not meet the brief's within-one-level witness either.
- **The warning's pairs match the edge.** In Chromium's development build the warning fires on
  every two-mix cell, `currentcolor` against a mix and the capsule's rings included. It stays
  quiet on one mix, on the relative pair and on a static dock with a mixed ink. The seat's
  "cannot see" list names the registered-colour gap, and my reading confirms it: 2311 ends the
  page, and Chromium gives no warning.
- **SITES, as far as it goes.** daraksha's relative gilt and `transparent` pairs, atlas's relative
  `--glass-border-dock` and `transparent` rail at `3a39df8`, slides' single floating mix, the
  wedding site's registered `--dock-line` holding `var(--rule)` or the gilt: as SITES says. No
  consumer at origin/master sets `--foreground` to a mix (atlas's is a literal `oklch()`; the
  wedding site's is `var(--ink)`, a registered literal), so no site needs to change today.
- **LANDING's account of the redesign.** `bl/dock/wi8` is at `804f6829c`, does not contain
  v11.3.0, has the same three edge declarations, and has no `tests/gates/dev-warnings.test.ts`.
- **Semver.** No new export and no new public name. The change is a development-build warning.
- **Register lint.** 0 hits on ROOT.md, LANDING.md, SITES.md and the patch.

### Blocking

**B1. The brief's cure and its witness are not met.** The brief asks for a page that ends on
v11.3.0 and draws on the cure in WebKit. On the row, the same 10 of my 15 cells still end in 2311
(`critic-r1/logs/cells.rowdev.webkit.txt`), as the seat's 26 of 66 do. The seat's reason holds
(above), so the seat cannot fix this. The owner has to choose among three options:

- ship an 11.3.1 that changes no drawing;
- ship no 11.3.1, sending the note to the sites now and carrying RU-311's README line in the
  redesign;
- ask for a reading in real Safari first.

See N1.

**B2. The text a site reads gets the fault's scope wrong.** The CHANGELOG entry, the README
bullet, SITES.md, the console message and the commit message all need fixing:

- *(a) Engine range.* WebKit 2370 (WebKit 27.2, the build Playwright 1.64.1 installs) draws all
  15 of my cells on v11.3.0, including all 10 that 2311 ends. Its colours match Chromium's to
  within 0.2 of a level (both knobs a mix at t = 0.5: alpha 0.625 against 0.6256). The seat read
  2287 (26.4) drawing all 66, and the earlier colour-mix row read 2388 drawing what 2311 ends.
  The Safari installed on this Mac is 26.4. So among the builds read, the abort is one
  Playwright build's, the WebKit that Playwright 1.61 ships. The entry says "Chromium and
  Playwright's WebKit 26.4 draw it" and stops there. It never says that a newer Playwright's
  WebKit draws the page, which is the first thing a site whose tests die should try. The README
  states "At most one end may be a `color-mix()`" as a standing rule of the dock. The console
  message says "WebKit 26.5 ends the page", which reads as Safari 26.5. Each should name the
  build ("the WebKit in Playwright 1.61") and say that Playwright 1.64's WebKit 27.2 draws it.
- *(b) The ink.* A site's `--foreground` as a `color-mix()`, with no knob set, ends every page
  with a live dock in 2311 ("fg mix, no knob | live": CRASH on v11.3.0 and on the row). The same
  page with no dock draws, and a static dock draws. Glass writes both rings as relative colours
  of `--foreground` (`tokens/glass.css:212`, `:217`), so a mixed ink makes both ends mixes. The
  entry and the README name only the four border colours, and say "a static dock with neither
  knob set" and "one `color-mix()` at either end is fine". A site with a mixed ink would read
  itself as safe. The development warning does fire on that page in Chromium, but it names
  `--glass-border-dock with --glass-border-floating`, two tokens the site never wrote. The text
  should say that a mixed `--foreground` (or a registered colour holding a mix that the ink
  reads) makes both rings mixes. SITES should say each site's ink was read, not only the four
  names.
- *(c) Theme turns.* The warning reads once, on mount. Mixes that apply only under `.dark` are
  not named in Chromium after the turn (warned 0), and 2311 ends the page at the turn
  ("e+c mix under .dark only, turned dark after mount": CRASH at the turn, on v11.3.0 and on the
  row). ROOT's "What the warning cannot see" leaves this out. The README's "the dock warns in your
  development build" should not promise it.

### Notes

- **N1. Parsimony, for the B1 decision.** RU-311 asked for one README line with the engine and
  its version. The row adds 39 lines of runtime code to `GlassDock.vue` (+812 B in
  `dist/dock.js`), a 53-line test and a gate entry. They serve a warning that the crashing engine
  never shows, since the page ends before the console, about an abort that one Playwright build
  has and the builds on either side of it do not. The README is not packed (LANDING), so an
  11.3.1 without the warning would change nothing a site installs. If the owner rules out a CSS
  cure, I would send SITES (with B2 applied) now, put RU-311's README line, corrected by B2, into
  the redesign, and leave `GlassDock.vue` alone. That is the orchestrator's call.
- **N2. Stacking.** Another 11.3.1 lane (`wcag-1131`, opened 00:49, no rows yet) will add its own
  `## 11.3.1` section, and whichever row lands second has to merge into the first's. LANDING
  should name it. The 11.4.0 lane's `cure.patch` (22 files) touches none of this row's files.
- **N3.** The new README bullet sits under "### The capsule" (`README.md:148-203`), as the existing
  edge bullet at `:182` does, but the rule applies to every dock. It belongs under the props or
  with `backdropMode`.
- **N4.** ROOT point 3 cites isolate3's S1 as `color-mix(in srgb, currentcolor 50%,
  currentcolor)`. S1 uses `calc(var(--t) * 100%)` with `--t` at 0.5. S0 is the cell that rules
  out the share's form.
- **N5.** Glass's Playwright 1.61.1 cannot drive WebKit 2388 (it hangs at `newPage` with a
  protocol error). A reading of 2370 or 2388 needs the `playwright-core` that installed it, as
  `critic-r1/cells.mjs` does.

### What remains

- `trees/c1`: v11.3.0's files without `docs/`, untracked in its own git root (no commit), with
  the row applied as working changes, and the `node_modules` symlink. Its build outputs (`dist`,
  `dist-base`, `dist-rowdev`, `.cache`), the harness copy and the two configs were removed at
  01:23 with `git -C <tree> clean -fdX` on named paths. Each is logged in
  `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- `critic-r1/`: `tree.sh`, `build.sh`, `browser.sh`, `cells.mjs`, `crit.config.ts`, the harness,
  and `logs/` with every reading above.

## Round 2

Critic seat, claude-opus-5-5 (asserted from its own system identity), 2026-12-16 02:22 to 02:49
by `date`. I read ROOT.md, LANDING.md, SITES.md, `safari-look.html` and
`rows/01-dock-edge-mix-warning.patch` in full; round 1's critique and logs; the seat's probes
and logs (`tools/isolate*.mjs`, `tools/r2-*`, `logs/isolate*`, `logs/r2-*`); RU-311
(`dock/wi8/RULINGS-11.md:497-521`); RU-246's close ruling (`edge493-1130/LANDING.md:60-115`);
the WCAG lane's `CHANGELOG-11.3.1.md` and rows as they stood at 02:15; v11.3.0's `dock.css:131-164`,
`morph.css:410-416`, `adaptive-legibility.css:118-130`, `shell.css:137-141`, `capsule.css:105-116`
and `tokens/glass.css:6-251`; the edge, the rings and the knob defaults at v3.10.0, v3.13.0,
v6.0.0, v7.0.0, v10.1.0, v10.1.4, v10.1.6, v11.0.0 and v11.0.2; CHANGELOG.md's 11.0.2, 11.1.1 and
11.3.0 lines on this crash; `release-11-0-2.spec.ts:318-560`; the wedding record's Playwright
import; and each site at the ref SITES names, with its glass and Playwright versions from its
`package.json` and lockfile. My page, runner and logs are in `critic-r2/`
(`critic-r2/logs/runs.log`).

**Verdict: does not hold.** As a cure, the row cannot hold in WebKit 2311, and I agree that no
CSS or script change can make it hold. That is the owner's decision (B1). As a note, it needs
four text fixes the seat can make (B2 to B5). The new reading is that only 2311 crashes: builds
2336 (Playwright 1.62, also labelled 26.5) and 2359 (Playwright 1.63, 26.6) draw every cell
2311 crashes.

### What I ran

One tree, `trees/c2`: a `git archive` of v11.3.0 without `docs/`, its own git root, no commit
(its index emptied after one `git add` I ran by mistake, before any reading), `node_modules` a
symlink to the main checkout's. Its `src` and `tests` tree hashes equal the tag's. Every run went
through `~/.claude/guard/guarded`, and WebKit ran under `--exclusive webkit`, one run at a time.

| Leg | Guard | When | Result |
|---|---|---|---|
| `consumer-prose` and `dock-name-canon` on v11.3.0 | `--light --timeout 8` | 02:31:40-45 | 11 pass, 2 fail (the two `docs/design` files the archive leaves out) |
| the row applied (`git apply`), the same two tests | `--light --timeout 8` | 02:31:49-55 | the same 11 pass and the same 2 fail |
| Playwright 1.62.0 and 1.63.0's `playwright-core` and their WebKit builds 2336 and 2359, installed into the session scratchpad | `--timeout 10` | 02:32:50 to 02:33:06 | rc 0 |
| `critic-r2/edge-cells.html`, 11 cells, Chromium 149 | `--timeout 3` | 02:34:04-15 | 11 draw |
| the same 11 cells in WebKit 2311, 2287, 2336, 2359 and 2370 (each build driven by the Playwright release that installs it), then `safari-look.html`'s 5 cells in 2336 and 2359 (`critic-r2/browser.sh`) | `--exclusive webkit --timeout 15` | queued 02:34:27, lock 02:45:25, done 02:46:38 | below |

No run was refused or stopped. The guard printed its kernel-zone ARMED warning, a warning only.

The page copies two edges onto a box, as `safari-look.html` copies one. Cells `a-*` are v11.3.0:
the rings as relative colours of `--foreground` on `:root`, and dock.css's three mixes and
border. Cells `b-*` are 10.1.0 to 10.1.6 and 11.0.0 to 11.0.1: the rings as
`color-mix(in srgb, var(--foreground) 8%/5%, transparent)`, shell.css's knob defaults
(`--dock-plate-expanded-border: var(--glass-border-dock)`,
`--dock-plate-collapsed-border: var(--glass-border-floating)`), one mix as the border, and the
static rule's open knob set to the floating ring.

| Cell | Chromium 149 | 2311 (1.61) | 2287 (1.60) | 2336 (1.62) | 2359 (1.63) | 2370 (1.64) |
|---|---|---|---|---|---|---|
| `a-none`, nothing set | draws | draws | draws | draws | draws | draws |
| `a-knobs`, both knobs the wedding site's `calc()` mix | draws | **crashes** | draws | draws | draws | draws |
| `a-ink-root`, `--foreground` a mix on `:root` | draws | **crashes** | draws | draws | draws | draws |
| `a-ink-dock`, `--foreground` a mix on the dock's host only | draws | draws, the rings unmixed | draws | draws | draws | draws |
| `a-ink-reg`, `--foreground` a registered colour that holds a mix | draws | **crashes** | draws | draws | draws | draws |
| `a-cc-one`, the open knob `currentcolor` | draws | draws | draws | draws | draws | draws |
| `a-cc-both`, both knobs `currentcolor` | draws | **crashes** | draws | draws | draws | draws |
| `a-slides`, `--glass-border-floating` a mix (slides' form) | draws | draws | draws | draws | draws | draws |
| `b-none`, 10.1.x with nothing set | draws | **crashes** | draws | draws | draws | draws |
| `b-static`, 10.1.x static | draws | **crashes** | draws | draws | draws | draws |
| `b-slides`, 10.1.0 with slides' floating mix | draws | **crashes** | draws | draws | draws | draws |

`safari-look.html` in 2336 and 2359: all five cells draw (`#dark` after the turn), and the edge
colours agree with 2370's to the last digit (`critic-r2/logs/look.webkit-23{36,59}.txt`).
Wherever a cell draws, its colours agree across the engines to within 0.0004 of a channel.

### What holds

- **The bytes.** 4,397 B, sha256 `89a827fa…f2d0` as LANDING says. The row applies to v11.3.0, and
  `git mailinfo` reads its author, subject and date. On `bl/dock/wi8` (`804f6829c`, which does not
  contain v11.3.0) neither hunk applies. The paragraph's place there is after `backdropMode`,
  before "A plate outside a dock", as LANDING says.
- **Round 1's B2 and notes are taken.** The engine is named as Playwright's, the ink is named, and
  so are theme turns. `GlassDock.vue` is untouched (N1), the paragraph sits in the props section
  (N3), and N4 and N5 are corrected.
- **The README's state sentences match v11.3.0's CSS.** The open end falls back to
  `--glass-border-dock`, and the folded end to `--glass-border-floating` (`dock.css:147-163`). A held
  dock's open end is the floating ring (`morph.css:410-415`). A static dock with no knob draws
  `--glass-border-dock` alone (`adaptive-legibility.css:127-128`). They also agree with 11.3.0's
  published Documentation entry.
- **The safe form is sufficient.** A `--foreground` free of a mix, with at most one of the four
  colours a mix or `currentcolor`, draws in every cell read (`a-none`, `a-cc-one`, `a-slides`; round
  1's single-colour cells). Two mixes, two `currentcolor`s, a root ink mix and a registered ink
  holding a mix each crash 2311, as the text says.
- **Why the restated edge test passes.** It sets one ring at a time, and the other stays glass's
  relative colour (`release-11-0-2.spec.ts:496-547`). ROOT's account holds.
- **No CSS cure exists for 2311.** I agree, and I re-read the logs that show it: S0 crashes on two
  literal mixes, B to E crash in every registered placement, and K3 to K5 freeze a paused
  animation. I weighed one more vehicle: two border layers, each one colour mixed with
  `transparent`, summed with `plus-lighter` in an isolated group. That would paint the
  `in srgb` mix exactly. It needs blend modes and isolated groups on the plate, which
  dock.css's grasp precondition shows break the carriers' backdrop roots. It also leaves no single
  computed colour for the brief's witness or for the capsule seam's relative colour. So I refuse
  it too.
- **Sites.** I confirmed these at their refs:
  - **atlas.** On 15 December's lines (glass 11.3.0, Playwright 1.60.0), `--glass-border-dock` is a
    relative colour of a plain `oklch()` ink and both knobs read it. The paged rail sets
    `transparent`. Its July master is on glass 6.0.0, whose edge is one colour.
  - **daraksha.** The occasion's gilt is a relative colour of a plain gilt, and the head dock and
    the tray use `transparent`. Its Playwright 1.61.0 is pinned and locked.
  - **Home Assistant.** On 11.2.1 it sets none of the four, and it runs Playwright 1.64.1.
  - **The wedding site.** On `refine`, `--dock-line` is registered and holds `--rule` (a relative
    colour of a plain gilt) or the gilt. `--ink` is registered and plain in both schemes. Its
    probes import glass's Playwright 1.61.1 (`check/*.mjs`).
  - **fourier.** On glass 11.1.0, with Playwright 1.61.0 locked, it sets none of the four.
  - **keyframes and value.js** are on 11.1.0. **sci-report** is atlas's parent repository: its
    dashboards are on glass 7.0.0, whose edge is one colour. **speedtest** is on 3.x, whose edge is
    one colour. **gaggle** does not use glass.
  - No site at its ref writes a `color-mix()` or `currentcolor` on the ink or the four names.
- **Semver, motion and package.** No installed byte changes and no name is added. Nothing moves, so
  there is no Reduce Motion reading and no instant change. The ratchet and the browser suite are
  v11.3.0's.
- **Register lint.** 0 hits on ROOT.md, LANDING.md, SITES.md, the patch, `safari-look.html`,
  this critique and `critic-r2/edge-cells.html`. The test's internal-id patterns get 0 hits over the
  11.3.1 entry and the paragraph.

### Blocking

**B1. The brief's cure and witness are not met, and cannot be in WebKit 2311 (the owner's
decision, carried from round 1).** The seat cannot clear this; the orchestrator should put it to
the owner with the new reading. 2311 is the only build that crashes among the six read between
26.4 and 27.2: 2287, 2311, 2336, 2359, 2370, and the seat's 2388. So the fault lives in one
Playwright release, 1.61 (1.61.0 and 1.61.1 both install 2311), and was gone again by the next.
Two consumers lock 1.61.0 (daraksha, fourier's web app), and the wedding probes and glass's own
tests run 1.61.1. A real Safari is still unread. LANDING's option 3 (Safari first) would settle
whether any visitor can see it.

**B2. The text names the fault's builds wrongly.** The CHANGELOG bullet, the README paragraph,
SITES.md and the commit message call the build "the WebKit that Playwright 1.61 installs (WebKit
26.5)", and advise "1.64 or later".
- Playwright 1.62's WebKit is also labelled 26.5, and it draws every cell (`cells.webkit-2336`).
  So the label "WebKit 26.5" names a build that crashes and one that does not, and a reader on
  1.62 would think they are exposed.
- 1.62 and 1.63 draw every cell the copies read, so "1.64 or later" sends sites further than the
  readings need.

Fix: name the release only ("the WebKit in Playwright 1.61.0 and 1.61.1"). Drop the bare "26.5",
or write "build 2311". Say that 1.60 and 1.62 to 1.65 draw these pages. To advise "1.62 or later",
read one real-dock cell in 2336 first (round 1's `critic-r1/cells.mjs` takes a driver path). That
is because my 2336 and 2359 readings are on copies of the edge. Otherwise keep "1.64 or later" and
say why.

**B3. SITES.md is wrong about the sites on glass before 11.0.2.** Glass 10.1.0 to 10.1.6 and
11.0.0 to 11.0.1 write both rings as `color-mix()`es. Their edge mixes the two knobs, which
default to those rings. So every dock on those versions crashes 2311 with nothing set, live or
static (`b-none`, `b-static`; the 11.0.2 entry says so too).
- **slides.** SITES reads slides' local `main` (24 September), which locks glass 10.1.0, and says:
  "The open end is glass's ring, a relative colour of your plain ink, and that draws." On 10.1.0
  the open end is a mix, so with slides' floating mix the edge mixes two mixes, and 2311 crashes it
  (`b-slides`).
- **parkway.** It is on glass 10.1.4, where glass's two rings already make two mixes.
- "Nobody gives the edge two mixes today" is false for both.

Neither site is hurt in its tests today: slides locks Playwright 1.60.0 and parkway 1.64.1, and
both builds draw. SITES should say this to each. Slides' line should say that its dock mixes two
mixes on 10.1.0, that 1.60's WebKit draws it, and that moving to glass 11 makes the open end a
relative colour (`a-slides` draws). Parkway's should say the same about 10.1.4. The general line
should name the 10.1 and 11.0.0 to 11.0.1 releases.

**B4. LANDING describes the stacking with the WCAG lane wrongly.** At 02:13 the WCAG lane wrote
that its lines go "under `## 11.3.1`, which the dock's row writes", and that its own "Colour and
contrast" section goes before the dock's section (`../wcag-1131/CHANGELOG-11.3.1.md`). LANDING step 2
says the reverse: the WCAG lane adds its own `## 11.3.1` section, and whichever row lands second
merges. Under the seat's recommendation (option 2, no release for this row), an 11.3.1 cut for
the WCAG rows alone would have no heading.

LANDING should say one of two things:
- this row's heading and opening line land on any 11.3.1, so option 2 means only "no release cut
  for this row alone"; or
- the WCAG lane writes the heading.

LANDING should also say where the bullet goes under option 2 when no 11.3.1 ships. The redesign
cannot take a `## 11.3.1 — unreleased` section "when it merges the 11.3 line", because that line
would not contain it. The bullet goes under the redesign's own version heading.

**B5. The CHANGELOG would carry two answers about Safari.** 11.0.2's published entry says of this
crash that "every page with a dock died in it (Safari was never affected)" (`CHANGELOG.md:2177-2179`
at v11.3.0). That was never read: the colour-mix lane records "Real Safari has not been checked"
(`../colormix-crash/ROOT.md:152`, `WEBKIT-REPORT.md:5`). The new bullet says "Safari itself has not
been tried". A site reading both gets two answers. One clause in the 11.3.1 bullet fixes it, for
example "11.0.2's note that Safari was never affected was not read in Safari either".

### Notes

- **N1.** ROOT round 2, point 5, says "the row's two files are read by no build step and no test".
  Two tests read them:
  - `tests/docs/consumer-prose.test.ts` reads `CHANGELOG.md`, for its 11.0.0 entry.
  - `tests/styles/dock-name-canon.test.ts` walks every file under `src/components/dock`, the README
    included.

  Both give the same result on v11.3.0 and on the row (`critic-r2/logs/unit.{base,row}.txt`). So
  the conclusion holds, but the sentence should name the two tests.
- **N2.** The ink sentence ("both rings hold one when `--foreground` is a `color-mix()`") holds for
  the root's ink, where glass computes the rings (`tokens/glass.css:6-251`). The same mix set on
  the dock or a wrapper leaves both rings unmixed, and 2311 draws it (`a-ink-dock`). "Your root's
  `--foreground`" would be exact. The sentence errs safe, so this is not blocking.
- **N3. Parsimony.** The README outlasts the release, and "If your tests run on Playwright 1.61..."
  is advice about one test tool's release. The pairs the edge mixes in each state are durable
  documentation. The Playwright advice fits the CHANGELOG and SITES. RU-311 asked for one line.
  Keeping the state sentences and one sentence on the build would meet it.
- **N4. A lead for `WEBKIT-REPORT.md`, unread.** WebKit bug 316483, "Update color-mix resolution
  for new 0% rules", landed as 314714@main on 2026-06-06. That date falls between 2287 and 2311.
  The range for a bisect is now 2287 to 2311, and the crash is gone by 2336.
- **N5.** fourier's web app locks Playwright 1.61.0 and sets none of the four. SITES could tell
  fourier that a mix at both ends would show in its tests, as it tells daraksha.

### What remains

- `trees/c2` was removed at 02:47 (its `node_modules` symlink first, then the tree), and is logged
  in `~/.dev-logs/disk-reclaim/DELETED.tsv`. So were the scratchpad's Playwright 1.62.0 and 1.63.0
  drivers with WebKit 2336 and 2359 (625 MB), and its archive of wi8's two files.
- Both unit runs updated vitest's shared results cache, `node_modules/.vite/vitest/…/results.json`,
  in the main checkout through the symlink, as the seat's runs did. It is a cache file, and I left
  it.
- `critic-r2/`: `edge-cells.html`, `cells.mjs`, `browser.sh` and `logs/` with every reading above.
- `trees/t` (the seat's) and `trees/c1` (round 1's critic's) are untouched.

## Round 3

Critic seat, claude-opus-5-5 (asserted from its own system identity), 2026-12-16 03:24 to 03:44
by `date`. I read ROOT.md, LANDING.md, SITES.md and `rows/01-dock-edge-mix-warning.patch` in
full, and both earlier rounds of this critique. I also read:
- the seat's round-3 tools and logs (`tools/r3-*`, `logs/r3-*`) and round 1's critic page
  (`critic-r1/harness/`, `crit.config.ts`);
- RU-311 (`dock/wi8/RULINGS-11.md:497-521`);
- the WCAG lane's `CHANGELOG-11.3.1.md` and `cure.patch`;
- v11.3.0's `dock.css:131-163`, `morph.css:395-416`, `adaptive-legibility.css:110-132`,
  `shell.css:120-141`, `capsule.css:105-112`, `tokens/glass.css:200-217`,
  `tokens/light-dark.css`'s `--foreground`, and `ladder.css:275-285`;
- 10.1.4's knob defaults;
- the CHANGELOG's 11.0.2 and 11.1.2 lines on this crash;
- `release-11-0-2.spec.ts:484-547` and its config, `consumer-prose.test.ts` and
  `dock-name-canon.test.ts`;
- `bl/dock/wi8` as it stands now;
- each site at the ref SITES names, and atlas's newest branch.

My scripts and readings are in `critic-r3/` (`critic-r3/logs/runs.log`).

**Verdict: does not hold.**
- **As a cure.** B1 stands. No change glass can make cures build 2311, and that is the owner's
  decision.
- **As a note.** The rule it states is incomplete (B2). Two forms the text does not name crash
  build 2311: a relative colour of `currentcolor`, and a `light-dark()` that holds a mix. A site
  that uses either on both ends, or on its root ink, would read itself safe. The fix is one
  clause in three places.
- **Since LANDING was written.** `bl/dock/wi8` merged v11.3.0 at 03:26 (N1).

### What I ran

One tree, `trees/c3`: a `git archive` of v11.3.0 without `docs/`, its own git root, with no
stage and no commit, and `node_modules` a symlink to the main checkout's. The row was applied
with `git apply` to the working files. Every run went through `~/.claude/guard/guarded`, and
WebKit ran under `--exclusive webkit`, one run at a time. No run was refused or stopped. The
guard printed its kernel-zone ARMED warning, which is a warning only.

| Leg | Guard | When | Result |
|---|---|---|---|
| the tree, the row's metadata, `git apply --check` and `git apply` (`critic-r3/tree.sh`) | none (git only) | 03:28 | below, under the bytes |
| round 1's critic page built over the tree's `src`, production (`critic-r3/build.sh`) | `--timeout 10` | 03:34 | rc 0 |
| 15 cells in Chromium 149, then WebKit 2311 (1.61.1), 2287 (by path under 1.61.1) and 2370 (Playwright 1.64.1's own driver) (`critic-r3/browser.sh`, `cells.mjs`) | `--exclusive webkit --timeout 20` | queued 03:34:25, ran 03:35:16 to 03:39:00, exit 0 | 15 draw; 10 draw, 5 crash; 15 draw; 15 draw |
| the held edge with the plate's transition off, Chromium and 2311 (`critic-r3/held.sh`, `held.mjs`) | `--exclusive webkit --timeout 5` | 03:41:17 to 03:41:31, exit 0 | 5 draw in each |
| `consumer-prose`, `dock-name-canon` and `color-mix-endpoints` on the row (`critic-r3/unit.sh`) | `--light --timeout 8` | 03:41:54 | 14 pass, 2 fail |
| the same with the row reversed (v11.3.0's two files), then the row applied again | `--light --timeout 8` | 03:42:06 | 14 pass, 2 fail |

The two failures in both are the `docs/design` files that the archive leaves out.

The cells (`critic-r3/logs/cells.<engine>.{txt,json}`) are of two kinds. Rule cells test the
row's rule with forms no round had read. State cells hold plain colours, to read the README's
sentences on the real dock.

| Rule cell | Chromium 149 | 2311 (1.61) | 2287 (1.60) | 2370 (1.64) |
|---|---|---|---|---|
| nothing set | draws | draws | draws | draws |
| both knobs a mix (the control) | draws | **crashes on load** | draws | draws |
| both knobs a `light-dark()` of plain colours, light | draws | draws | draws | draws |
| the same, dark | draws | draws | draws | draws |
| both knobs `rgb(from currentcolor r g b / α)` | draws | **crashes on load** | draws | draws |
| the open knob that relative colour, the folded knob a mix | draws | **crashes on load** | draws | draws |
| both knobs a `light-dark()` holding a mix in each arm | draws | **crashes on load** | draws | draws |
| the open knob a mix, the folded a `light-dark()` of plain colours | draws | draws | draws | draws |
| both knobs system colours (`CanvasText`, `GrayText`) | draws | draws | draws | draws |
| root `--foreground` a `light-dark()` of two mixes, no knob, live | draws | **crashes on load** | draws | draws |

Where a cell draws, its colours at t = 0, 0.5 and 1 match Chromium's to within 0.50 of a level:
27 colours in 2311, and 42 each in 2287 and 2370 (`critic-r3/logs/compare.txt`). I left out
the system colours, since each engine defines `GrayText` itself.

### What holds

- **The bytes.**
  - The row is 4,411 B, sha256 `c99cdaeb…28e1`, as LANDING says.
  - Its index lines name v11.3.0's blobs (`3e813f4`, `e29e5c9`). Applied, it gives the
    post-image blobs it names (`0a05517`, `1357f03`).
  - `git mailinfo` reads Mike Babb, the subject and 03:18:52.
  - `release/11.3.0` is `f4f316d1d`, the tag.
  - The WCAG lane's `cure.patch` (eight files, none of them the row's) applies over the row
    (`git apply --check` rc 0).
- **Red on v11.3.0.** Both knobs a mix crash WebKit 2311 on load on the real dock, built from
  the tree. The same cell draws in Chromium, 2287 and 2370. The row changes no file the build
  reads, so the row's dock is v11.3.0's.
- **The README's state sentences, on the real dock.** Chromium and 2311 give the same colours,
  at rest (`cells.*`) and held with the transition off (`held.*`):

  | Host colours | live, at rest | static | held |
  |---|---|---|---|
  | rings red and blue (`--glass-border-dock`, `--glass-border-floating`) | t = 1 red, t = 0 blue | red at both | blue at both |
  | the same, and the folded knob green | t = 1 red, t = 0 green | t = 1 red, t = 0 green | t = 1 blue, t = 0 green |
  | the same, and the open knob yellow (no folded knob) | t = 1 yellow, t = 0 blue | t = 1 yellow, t = 0 blue | t = 1 yellow, t = 0 blue |

  So:
  - the open end falls back to `--glass-border-dock` and the folded end to
    `--glass-border-floating`;
  - a held dock with no open knob takes the floating ring as its open colour, and an open knob
    outranks the hold (`morph.css:410-415` sets only the expanded ink and the lerp);
  - a static dock with neither knob draws `--glass-border-dock` alone.

  My first held reads gave the start of the held rule's `border-color` transition. The settled
  reads turn the transition off, as the spec's edge test does (`release-11-0-2.spec.ts:518`).
- **What the fix must not name.** Two `light-dark()`s of plain colours draw in 2311, light and
  dark. So does a mix beside one, and so do system colours. Glass's own `--foreground` is a
  `light-dark()` (`tokens/light-dark.css:137`) and draws. So `light-dark()` as such is safe,
  and only one that holds a mix crashes.
- **Why the restated edge test passes.** It sets one ring at a time, and the other stays
  glass's relative colour (`release-11-0-2.spec.ts:530-537`), as ROOT says. I did not re-run it
  or the browser suite: the row changes no byte that either reads, and round 1 read both.
- **Tests and package.**
  - On base and row alike: `consumer-prose`, `dock-name-canon` (which walks the README) and
    `color-mix-endpoints` give 14 pass and 2 fail.
  - The row's 30 added lines get 0 hits from the test's internal-id patterns and from `rail`.
  - `package.json`'s `files` is `dist` and `MIGRATION.md`. Round 1's pack adds only npm's own
    `LICENSE`, `README.md` and `package.json`, so neither of the row's files ships.
- **The build map.** The registry lists twelve releases from 1.60.0 to 1.66.0, the ones in
  `logs/r3-playwright-webkit-builds.txt`. Its `browsers.json` gives 2311 for 1.61.1, 2336 for
  1.62.1, 2359 for 1.63.0 and 2405 for 1.66.0.
- **Sites.**
  - **The wedding site.** On `refine` (`c7fa8a1`, 23:03 on 15 December, glass 11.2.2),
    `--dock-line` is a registered colour holding `var(--rule)` (a relative colour of a plain
    gilt) or `var(--gilt-body)`. Its seats reset it to `initial`, the registered plain value.
    `--ink` is registered and plain in both schemes. The invitation is this site (the Extras
    page is "on the invite"), so one entry is right.
  - **atlas.** The newest branch, `u/o95-c-atlas` (22:57, glass 11.3.0, Playwright 1.60.0),
    is as SITES says: a relative `--glass-border-dock`, both knobs set to it, a `transparent`
    rail, and a plain `oklch()` ink in both schemes. `~/Programming/.u-build/lv-atlas` is not
    on disk, as SITES says.
  - **daraksha.** At origin/master (`33b37e7`), the occasion's knobs are a relative colour of
    a plain gilt, and the head dock and the tray are `transparent`. The `.o-lit` copy
    re-points `--gilt-body` to a plain `--gilt-light`. Playwright 1.61.0 is pinned.
  - **Home Assistant.** On local master (`bb4dbe8a6`, glass 11.2.1, Playwright 1.64.1),
    `--foreground` on `:host` reads the theme's plain `rgb()`, and none of the four is set.
  - **fourier's web app.** Playwright 1.61.0 is locked, and its projects are Chromium (Desktop
    Chrome, Pixel 7).
  - **value.js.** It sets `--foreground` on `.pane-wrapper`, not the root, so the rings are
    unchanged.
  - No site writes a relative colour of `currentcolor` or a `light-dark()` of mixes on the
    four or on its root ink. The only hits are atlas's `FigureSlug.vue` chart ink and
    value.js's parser tests. So B2 changes no site's entry.
- **Semver, motion, register.**
  - No installed byte changes and no name is added.
  - Nothing moves, so there is nothing to read under Reduce Motion and no instant change.
  - The register lint gives 0 hits on ROOT.md, LANDING.md, SITES.md, the patch,
    `safari-look.html` and this round.

### Blocking

**B1. The brief's cure and witness are not met (the owner's decision, carried).** I agree that
no CSS or script change cures 2311, so the seat cannot clear this. I weighed one vehicle that no
round named. The edge could be drawn as a `linear-gradient(in srgb, A, B)` layer clipped to
the border box and sized so the box shows its colour at t, with the plate's fill clipped to the
padding box. A gradient interpolates at paint and never builds a nested mix. I refuse it:
- The plate's fill is the translucent glass plate, so a border-box layer would show through it.
  Only `background-clip: border-area` clips a layer to the border alone, and only WebKit has it.
- It leaves no computed border colour for the brief's witness, or for the capsule seam's
  relative colour (`capsule.css:105-112`).
- 2311 has not been read on a gradient whose stops are host mixes.

The orchestrator should put LANDING's three options to the owner as written.

**B2. The rule the text states misses two forms that crash 2311.**
- **Where.** The CHANGELOG bullet says the page crashes "when both colours hold a `color-mix()`
  or `currentcolor`", and defines "holds" as "A registered `<color>` or a relative colour made
  from a mix holds one". The README has the same parenthesis. SITES says "A colour holds a mix
  when it is one, or when it is a relative colour or a registered `<color>` made from one".
- **What crashes.** The readings above crash three cells in 2311 that 2287, 2370 and Chromium
  draw:
  - both knobs `rgb(from currentcolor r g b / α)`;
  - one knob that colour beside a mix;
  - both knobs a `light-dark()` whose arms are mixes.

  A root `--foreground` that is a `light-dark()` of two mixes crashes a live dock with no knob
  set.
- **Why it misleads.** None of these is "a `color-mix()` or `currentcolor`" by the text's own
  definition, which names only a registered colour or a relative colour made from a mix. The
  ink sentence names only "a root `--foreground` that is a `color-mix()`". A site with an edge
  that follows its text (`rgb(from currentcolor …)` on both knobs) reads "at most one of the four
  colours a mix or `currentcolor`" and stays on 1.61. So does a site that folds a mixed ink into
  `light-dark()`, the form glass's own tokens use.
- **The fix.** Make the definition depth-free, in the bullet, the README parenthesis and SITES.
  For example: "A colour holds one when it is one, or when it is a relative colour, a
  `light-dark()` or a registered `<color>` made from one". The ink sentence then reads "a root
  `--foreground` that holds a `color-mix()`", and the advice reads "at most one of the four
  colours holding a mix or `currentcolor`". `light-dark()` must not be named on its own: a
  `light-dark()` of plain colours draws.
- **Whether a site is hurt today.** No site does this today, so no site entry changes. The
  general paragraph of SITES does.

### Notes

- **N1. `bl/dock/wi8` moved after LANDING was written.** It is at `515e7c059` (03:26), "M0, the
  published tag v11.3.0 into bl/dock/wi8". So LANDING's "It does not contain v11.3.0" and
  "wi8's top is 11.2.2" no longer hold. I read its three files from an archive outside any
  work tree:
  - On `515e7c059` the CHANGELOG hunk applies as it stands, and the README hunk does not.
  - The paragraph's anchors still hold: `backdropMode` at `:153`, "A plate outside a dock" at
    `:156`.
  - Its edge is still v11.3.0's (`dock.css:152-168`). No line about the edge, the four colours
    or the expanded ink differs between v11.3.0 and wi8 in the dock styles or `tokens/glass.css`.

  LANDING's rule for the redesign stays right, but two of its reasons should change:
  - under option 1, wi8 takes the 11.3.1 section when it merges that tag, as it merged v11.3.0;
  - under option 2, it must not take the hunk's `## 11.3.1 — unreleased` heading, even though
    the hunk now applies.

  Re-read wi8's head at landing.
- **N2. SITES's fourth way in says too much.** It says that from 3.10.0 to 11.0.1 "a page with
  glass's dock can crash that build whatever you set". On 10.1.4 the library sets both knobs to
  its rings on `.glass-dock` (`shell.css:147-149`). A site that sets both knobs, or both rings,
  to plain colours gives the edge one mix at most, even held or static, where the open knob
  becomes the floating ring. "With nothing set" is exact. ROOT dates the edge's two-ring mix
  from 3.8.0 (on `variant-dock`), and SITES from 3.10.0. Neither changes what a site does.
- **N3. 11.1.2's published line says "Playwright's WebKit 26.5"** (`CHANGELOG.md:1546-1547` at
  v11.3.0), the label that round 2's B2 retired from this row because 1.62's build carries it
  too. The 11.3.1 bullet already corrects 11.0.2's Safari line. A clause naming the build there
  as well ("the WebKit 26.5 that 11.1.2 names is build 2311") would leave the CHANGELOG with one
  answer. This is optional.

### What remains

- `trees/c3` is removed: first its build outputs (`dist-c3`, `.cache`, the page and config
  copies), at 03:42:43, then the `node_modules` symlink, then the tree, at 03:42:52. My scratchpad
  copies are removed too (the archive of wi8's files, v11.3.0's `dock.css` and the file lists).
  Each removal is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- The unit runs wrote vitest's cache in the tree (`cacheDir` set in a one-line config), not in
  the main checkout.
- No browser, server or node process of mine is running, and port 5861 is free.
- `critic-r3/` holds `tree.sh`, `build.sh`, `browser.sh`, `cells.mjs`, `held.sh`, `held.mjs`,
  `unit.sh`, `compare.py` and `logs/` with every reading above.
- `trees/t` (the seat's) and `trees/c1` (round 1's critic's) are untouched.
