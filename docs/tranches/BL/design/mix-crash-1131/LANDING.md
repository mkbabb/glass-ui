# The dock's edge mix: how the note lands

Build seat, round 3, claude-opus-5-5, 2026-12-16 from 02:49 (stamps by `date`, in ROOT.md
and `logs/runs.log`). ROOT.md has the reproduction, the rule, why neither CSS nor script
cures it, and every reading. SITES.md is the note to the sites.

## The owner's decision

No change to glass's CSS or script keeps the published edge and survives two host mixes
in WebKit build 2311, the build Playwright 1.61.0 and 1.61.1 install. Round 1 showed it,
and both critics checked it and agreed (ROOT.md, round 1, point 4; round 2, point 1). So
the brief's cure and its witness, a crash page green on the cure in that build, cannot be
met by glass.

Round 3 read the real dock (v11.3.0's GlassDock, 15 host colour sets) in the WebKit of
every Playwright release from 1.60 to 1.66. Build 2311 crashes 10 of the 15. Every other
build draws all 15, and its colours match Chromium's to within 0.30 of a level. The other
builds are 2287 (1.60), 2336 (1.62), 2359 (1.63), 2370 (1.64), 2388 (1.65) and 2405
(1.66). So the fault belongs to one Playwright release. Playwright labels 2336 "WebKit
26.5" as it does 2311, so the text names the release and the build, not the WebKit
number. Real Safari is still unread. The choice is the owner's:

1. **Land on any 11.3.1.** This row writes the `## 11.3.1` heading and its opening line,
   and the WCAG lane's lines go under them (`../wcag-1131/CHANGELOG-11.3.1.md` and its
   LANDING say so). If the WCAG rows ship as 11.3.1, this row lands first on the same
   release worktree. The row changes no installed byte, so it is no reason to cut an
   11.3.1 on its own.
2. **No 11.3.1.** Send SITES.md now. The redesign takes the README paragraph by hand and
   puts the CHANGELOG bullet under its own version heading. It does not take an
   `## 11.3.1` section: the 11.3 line it merges would carry none. An 11.3.1 cut for the
   WCAG rows alone also needs this row's heading and opening line, which is to say this
   row (or the release seat writes the two lines by hand).
3. **Safari first.** Open `safari-look.html` in Safari, and on an iPhone if one is to
   hand, at `#knobs`, `#ink` and `#dark` (the last turns dark a second after load). A page
   that draws prints "drawn" and the edge's colour under the box. A page that crashes
   shows Safari's reload banner and never prints the line. If any Safari crashes, the
   fault reaches visitors. The WebKit report in `../colormix-crash/WEBKIT-REPORT.md` is
   ready to file with this page beside its own, and the CHANGELOG and README then name
   that Safari as well. Glass still cannot cure two host mixes in CSS.

The seat recommends sending SITES.md now in every case. Land the row on whatever 11.3.1
ships (1); if none ships, take 2. Take 3 whenever a Safari is to hand.

## What lands

One row, `rows/01-dock-edge-mix-warning.patch`, author Mike Babb: "docs(dock): name the
colours the edge mixes, and the WebKit build that crashes on two mixes". It keeps round
1's file name because the permission check refused moving the file. Round 1's bytes (the
development warning) are kept as `logs/r1-withdrawn-dock-edge-mix-warning.patch`, and
round 2's as `logs/r2-withdrawn-dock-edge-mix.patch`. The row is cut over v11.3.0 from
the tree's working files with no stage and no commit (`tools/r3-row.sh`): a mail header
over `git diff`, which `git am` applies.

- **Bytes:** 4,411 B, sha256
  `c99cdaeb67624364a6c7718a479817e4841e10f8e4780fbc0b48141c3bc728e1`. `git mailinfo` reads
  its author, subject and date as `git am` will.
- **What it changes:** two files, +35, nothing removed. `CHANGELOG.md` +23: the 11.3.1
  section with one Dock bullet. `src/components/dock/README.md` +12: a paragraph in
  "GlassDock props" after `backdropMode`.
- **Package bytes:** none change. The package carries `dist`, `MIGRATION.md`, the root
  `README.md`, `LICENSE` and `package.json` (`files` in `package.json`; round 1's dry
  pack, `logs/pack.row.json`). No build step reads either file, so the build,
  `.bundle-ratchet` (3,350,697), the edge's computed colours, the restated edge tests and
  the browser suite are v11.3.0's.
- **Tests that read the two files:** `tests/docs/consumer-prose.test.ts` (the CHANGELOG's
  11.0.0 entry) and `tests/styles/dock-name-canon.test.ts` (every file under
  `src/components/dock`, the README included). On the row, 11 pass and 2 fail
  (`logs/r3-unit.row.txt`), the same as on v11.3.0 (`critic-r2/logs/unit.base.txt`). The
  two failures read `docs/design` files that the archive leaves out. The test's
  internal-id patterns, and `rail`, get 0 hits on the row's added lines.
- **Applies on:** v11.3.0 (`git apply --check --cached` on the tree's index, which is
  v11.3.0's), release/11.3.0's head `f4f316d1d`.

## How a release lands it

On a release worktree for 11.3.1 cut from v11.3.0, never the main checkout. This lane
commits nowhere.

1. `git -C <release worktree> am /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/rows/01-dock-edge-mix-warning.patch`
2. If the WCAG rows ship: apply their patch (it shares no file with this row: eight
   files, none of them `CHANGELOG.md` or the dock README), then merge
   `../wcag-1131/CHANGELOG-11.3.1.md` into this row's section. Its first block goes after
   the opening line "A patch on 11.3.0. Nothing is removed or renamed.", and its
   `### Colour and contrast` section goes before `### Dock`, as that file says.
3. Date the heading in `CHANGELOG.md` and set the version, as the release does.
4. Nothing else: no ratchet rebind, no new test, no gate entry.

## How the dock redesign takes it

`bl/dock/wi8` is at `c92788531` (03:06 on 16 December, read again at 03:19). It does not
contain v11.3.0, and its edge declarations are v11.3.0's (`dock.css:152-167`).
`git apply --check` on an archive of its two files outside the work tree fails on both
(`logs/r3-wi8-apply.txt`):

- `README.md`: wi8 adds three paragraphs after the `backdropMode` one. The paragraph goes
  in by hand after wi8's `:153-154`, before "A plate outside a dock" (`:156`).
- `CHANGELOG.md`: wi8's top is 11.2.2. If an 11.3.1 carrying this row ships, the section
  comes in when wi8 merges it. If none ships, the bullet goes under the redesign's own
  version heading, worded for that release.

The paragraph is RU-311's README line. It names the two colours each state mixes, and it
names the build, as RU-311 asks when cell (a) or (c) crashes. Round 1 read RU-311's three
cells on v11.3.0, whose edge wi8 still has. (a) Both knobs a translucent `color-mix()`
crashes build 2311, live and static. (b) Both knobs daraksha's relative gilt draws. (c)
Neither knob, with both rings a `color-mix()`, crashes a live dock and draws a static
one. When the redesign changes a pair the edge mixes, the paragraph's state sentences
change with it. RU-254's static single-knob change is one: a static dock with the open
knob alone then takes `--glass-border-dock` at its folded end, and the paragraph gains
that clause.

Registering the edge's carriers as `<color>` does not cure 2311 (ROOT.md, round 1, point
4), so the redesign should not count on it. Glass's release-11.0.2 spec keeps a
`webkit-2311` project (`tests-visual/release-11-0-2.config.ts:20`), so a cell with two
mixed ends that the redesign adds to that spec, such as RU-311's (a) or (c), crashes in
that project.

## The CHANGELOG entry for 11.3.1

```md
## 11.3.1 — unreleased

A patch on 11.3.0. Nothing is removed or renamed.

### Dock

- **Playwright 1.61's WebKit crashes a page whose dock edge mixes two mixes.** The dock's
  edge mixes its open colour (`--dock-plate-expanded-border`, or `--glass-border-dock`)
  into its folded colour (`--dock-plate-collapsed-border`, or `--glass-border-floating`)
  as it folds. In the WebKit build that Playwright 1.61.0 and 1.61.1 install (build
  2311), the page crashes when both colours hold a `color-mix()` or `currentcolor`, on
  load or at a theme turn that makes them so. A registered `<color>` or a relative colour
  made from a mix holds one. Glass writes its two rings as relative colours of the root's
  `--foreground`, so a root `--foreground` that is a `color-mix()` makes both rings mixes,
  and a live dock's page crashes there with neither knob set. Chromium and the WebKit
  builds of Playwright 1.60 and of 1.62 to 1.66 draw these pages. Safari has not been
  tried, and 11.0.2's note that Safari was never affected was not read in Safari either.
  The edge is unchanged: in that build a registered colour that holds your mix crashes
  the page as well, so glass cannot settle the mix first. If your tests run on Playwright
  1.61, move them to 1.62 or later, or keep your root's `--foreground` free of a mix and
  at most one of the four colours a mix or `currentcolor`. The dock's README names the
  colours the edge mixes in each state.
```

## The README paragraph

```md
The plate's edge mixes two colours by how far the dock is open. The open colour is
`--dock-plate-expanded-border`, or with it unset `--glass-border-dock`; the folded colour
is `--dock-plate-collapsed-border`, or with it unset `--glass-border-floating`. Set them
on `.glass-dock` or an ancestor. A live dock that is held, with no open colour set, takes
`--glass-border-floating` as its open colour, and a static dock with neither set draws
`--glass-border-dock` alone. Glass writes both rings as relative colours of the root's
`--foreground`, so a root `--foreground` that is a `color-mix()` makes both of them mixes.
The WebKit build that Playwright 1.61.0 and 1.61.1 install crashes the page when both
colours the edge mixes hold a `color-mix()` or `currentcolor` (a registered `<color>` or a
relative colour made from a mix holds one); the builds of Playwright 1.60 and of 1.62 to
1.66 draw it.
```

## The orchestrator's ruling at the close (2026-12-16 03:45)

The run (`wf_1781df92-0ef`) ended after three rounds, none clean. Every critic agreed on what it found. The page abort belongs to one WebKit build, 2311, which Playwright 1.61.0 and 1.61.1 install. Builds 2287 (1.60), 2336 (1.62), 2359 (1.63), 2370 (1.64), 2388 (1.65) and 2405 (1.66) draw every cell within half a level of Chromium's colours. The installed Safari is 26.4, the 2287 line. No change to glass's CSS or script keeps the published edge and survives 2311. Glass's edge is right in every engine but one test build, so the ruling is:

1. **11.3.1 carries this lane's docs-only row** (CHANGELOG and README; no installed byte changes), because 11.3.1 ships anyway for the WCAG rows. Round 3's B2 is fixed at the landing: the text's "holds a mix" also names a relative colour of `currentcolor` and a `light-dark()` whose arms hold a mix, and the ink sentence names a root `--foreground` of either form. N2's wording ("with nothing set") is taken.
2. **The dock redesign** takes the README sentences on merging 11.3.1. N1 holds: `bl/dock/wi8` merged v11.3.0 at 03:26 (`515e7c059`), so LANDING's two reasons about wi8's base are restated at the landing.
3. **Glass's own Playwright moves off 1.61.1** (`package.json:578` pins it; `browsers.json` installs WebKit 2311). Every WebKit reading glass's own lanes take runs in the one build that aborts on two unresolved colour arms. It moves to the newest release (1.66, build 2405) as its own row at the 11.4.0 landing, once the running lanes close, with the visual baselines read again. Changing `node_modules` under live lanes would change their readings mid-round.
4. **For the WCAG lane** (`design/wcag-1131/`, which was told to run G-1's mixed-`--foreground` cell with this lane's patch): there is no CSS cure to apply. A root `--foreground` that is a `color-mix()` ends every live-dock page in 2311 whatever glass does. Run that cell in WebKit 2370 or 2388, both installed in `~/Library/Caches/ms-playwright` (an `executablePath` launch under `guarded --exclusive webkit`). Record 2311's result as the known engine abort, not as a G-1 failure.
5. **Owner question:** open `design/mix-crash-1131/safari-look.html` in Safari to read the shipping browser. *Default: not needed for 11.3.1.* Safari 26.4 is the line that draws, and the row changes no drawing.

**Sites:** the wedding site's registered `--dock-line` stays harmless. Moving to Playwright 1.62 or later also clears the abort in its tests. No other site has a mix at both ends today.

**Amended (2026-12-16 12:54), item 3.**
- `playwright` is an exact devDependency pin (`"playwright": "1.61.1"`), and the release worktrees' `node_modules` is a symlink to the main checkout's, which the dock redesign's running pass also uses. Moving it inside the 11.4.0 landing would swap the WebKit build under a pass's measure. The move ships no byte.
- It is therefore its own step on master, run while no glass run uses `node_modules` (between two dock passes):
  - the pin and the lockfile go to the newest release;
  - `node_modules` is reinstalled;
  - the browsers are installed through guarded;
  - the visual baselines are read again;
  - release branches take it by merge.
- 11.4.0's WebKit gates stay on build 2311, with any colour-mix abort read again in 2370 or 2388.
