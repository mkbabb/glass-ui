# The static dock's edge witness: how 11.3.0 lands it

Build seat, rounds 1 and 2, claude-opus-5-5, 2026-12-08 (`date` stamps 12:05 to 12:29, then
12:43 to 13:11; the head last read at 13:11, still `fb3bb470c`). ROOT.md has the readings, the
ruling and the item for the orchestrator, SITES.md the note to the sites.

## What lands

One row, `rows/01-test-dock-static-edge-witness.patch`. It is one commit, author Mike Babb:
"test(dock): the edge witness reads a static dock's edge as 11.2.0 made it". It is cut over
v11.2.2 with `git format-patch --zero-commit`.

- **Bytes:** 11,729 B, sha256 `3f879a4d7990d4464bba8a70156d9d2df79b1d1c9d3bf40d194546ccca4f7d9e`.
  Round 2 re-cut it: the spec's comment above the test and the commit message now say that a
  static dock's edge is the dock hairline with neither end knob set. Only comment lines differ
  from round 1's bytes (`logs/r2.row-round1.patch`).
- **What it changes:** one file, `tests-visual/release-11-0-2.spec.ts` (+88 −74). It changes no
  `src`, no CHANGELOG and no harness page. v11.2.2 has no 11.3.0 section to carry the CHANGELOG
  line, so the line comes below, as its own commit.
- **Package bytes:** 0. `files` is `dist` and `MIGRATION.md`, so `.bundle-ratchet` stays as the
  head has it (3350682 at `fb3bb470c`). `npm run typecheck` reads `src/` and `tests/` only, and
  `npm test` does not run `tests-visual/`, so neither changes.
- **Applies on:** v11.2.2, giving the row's tree exactly; release/11.3.0's head `fb3bb470c` with
  `git am --3way` on an import of it (`logs/am.hfb3bb470c.txt`); and, with `git apply --check`
  against a throwaway index, the same head and the dock redesign's branch at `7f2d33d44` and again
  at `375aa7e8b`. The head's two commits since round 1's read (`937a1127f`, the boot graph's byte
  ceiling, and `fb3bb470c`, the ratchet rebind) touch none of the files the row or its readings
  depend on: the spec, the press harness, the release config, and the dock's
  `adaptive-legibility.css`, `dock.css`, `morph.css`, `shell.css` and `tokens/glass.css`, each
  byte-identical to v11.2.2's.

## How the release lands it

On release/11.3.0 in `/Users/mkbabb/Programming/.glass-release-1130`, before its battery, the
release seat runs these steps. This lane commits nowhere.

1. If the head has moved past `fb3bb470c`, check first:
   `git -C /Users/mkbabb/Programming/.glass-release-1130 apply --check <patch>`.
2. Land the row:
   `git -C /Users/mkbabb/Programming/.glass-release-1130 am --3way /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/edge493-1130/rows/01-test-dock-static-edge-witness.patch`
3. Add the CHANGELOG entry below first under 11.3.0's `### Documentation` heading, as a
   `docs(changelog)` commit, the way `96c8b11a3` added its line. `tools/changelog.py` places it
   that way, and on an import of `fb3bb470c` it changes `CHANGELOG.md` by +12 lines.
4. Run the battery as the release runs it. The row cannot move it: `scripts/release.sh` does not
   run `release-11-0-2.spec.ts`.
5. Read the restated test by hand, in Chromium and in both WebKit projects under
   `guarded --exclusive webkit`. It opens a harness page the dev server serves, and the config
   starts `npm run dev` on 5199 when nothing is there:
   `npx playwright test -c tests-visual/release-11-0-2.config.ts tests-visual/release-11-0-2.spec.ts -g "glass-border-floating colours the folded edge" --project=chromium-headless-new --workers=1`
   (then `--project=webkit` and `--project=webkit-2311`). This lane read the test on a build of
   the page instead (`tools/`), as the eleventh pass did. Two passes are expected in each
   project, light and dark.

**The entry's check.** `tests/docs/consumer-prose.test.ts` reads MIGRATION.md, README.md and
the 11.0.0 entry, never 11.3.0's section, so it says nothing about this entry. The entry is
checked by the register lint (0 hits) and by `tools/entry-ids.mjs`, which runs that test's own
seven id patterns, read from the head's copy of the test, over the entry: 0 hits
(`logs/entry-ids.hfb3bb470c.txt`).

## The CHANGELOG entry for 11.3.0

Under `### Documentation`, first:

```markdown
- **A static dock's edge takes `--glass-border-dock`.** Since 11.2.0, a dock with
  `backdrop-mode="static"` that sets neither `--dock-plate-expanded-border` nor
  `--dock-plate-collapsed-border` draws both ends of its edge in the dock's own hairline,
  `--glass-border-dock`. So your `--glass-border-dock` colours that edge, and your
  `--glass-border-floating` does not. 11.2.0's entry ("A static dock keeps its own
  hairline") left this out, and 11.0.2's said `--glass-border-floating` coloured it. Each
  knob still colours its own end of any dock. A static dock with
  `--dock-plate-expanded-border` alone still draws its folded end in
  `--glass-border-floating`, so set `--dock-plate-collapsed-border` beside it to choose that
  end as well. With neither knob set, `--glass-border-floating` still colours a live dock's
  folded end and the whole edge of a held dock.
```

It is a Documentation entry, not one of the section's opening list of default changes, because
nothing a site sees changes in 11.3.0. Each sentence is read on the head with the row (ROOT.md,
round 2): the static cells in the probe (neither knob; the expanded knob alone, its folded end on
the floating token or on the host's floating colour; the collapsed knob alone), the live and held
docks' host-floating clauses in the restated test, and each knob on a live dock in the end-knob
test.

## Readings the release can rely on

| Reading | Chromium (chromium-headless-new, coarse-touch) | WebKit 2287 | WebKit 2311 |
|---|---|---|---|
| 11.0.2 test on v11.2.2's page | red at "literal, static dock, t = 0" | red, same clause | red, same clause |
| 11.0.2 test on `fb3bb470c`'s page | red, same clause | red, same clause | red, same clause |
| 11.0.2 test on v11.1.4's page | green | green | green |
| Restated test on v11.2.2's page | green, light and dark | green, light and dark | green, light and dark |
| Restated test on v11.1.4's page | red at its static clause, light and dark | red, light and dark | red, light and dark |
| Restated test on `fb3bb470c` with the row | green, light and dark | green, light and dark | green, light and dark |
| Row 53's cell on `fb3bb470c` with the row (and on v11.2.2) | GREEN, light and dark | GREEN, light and dark | GREEN, light and dark |
| Row 53's unit test on `fb3bb470c` with the row | 1 of 1 | — | — |
| End-knob test (`:368`, a live dock) on `fb3bb470c` with the row | passed (chromium-headless-new) | not run | not run |
| Page crash in any edge run | none | none | none |

The `fb3bb470c` rows are round 2's, on the re-cut bytes (ROOT.md, round 2). The v11.2.2 and
v11.1.4 rows are round 1's and the critic's, on round 1's bytes; the re-cut changed comment
lines only. WebKit 2311 on v11.2.2 and v11.1.4 is the critic's reading.

## The orchestrator's ruling at the close (2026-12-08 13:26)

The run (`wf_9c6f9345-40f`) ended at about 13:25 after two rounds, and round 2's critic is clean. The spec is stale, not the dock. 11.2.0's `d853acd8d` ("a static dock keeps its own hairline") was atlas's ask (`6b65b361b` G1/1), was published, and is kept by RULINGS-10. So `release-11-0-2.spec.ts`'s edge test is restated, and no CSS changes.

- **Landing:** the 11.3.0 release seat lands `rows/01-test-dock-static-edge-witness.patch` (sha256 as LANDING records) with `git am --3way` on release/11.3.0's head, then the CHANGELOG entry under 11.3.0's Documentation, as its own `docs(changelog)` commit, before its battery. Critic note N2 applies: any dev-server run of the restated spec goes through a private-cacheDir wrapper, with port 5199 checked free first. Cite the test by its `-g` title, not its line (N1).
- **The single-knob fallback goes to the dock redesign:** `--_dock-edge-by-expanded` still falls back to `--glass-border-floating` for the folded end when a site sets `--dock-plate-expanded-border` alone. It is the same on v11.0.2 and v11.1.4, so it is not a regression, and no site sets one knob alone today. It goes to the redesign with RU-246's one-level mix, which rewrites that declaration, and that release's entry says what a single-knob site sees (N4). Booked in `design/dock/wi8/ORCH-LINES-10.md` as item 15.
- MEASURE-11 H5's "no later published change behind it" missed `d853acd8d`. The eleventh pass's verify reads this ruling.
