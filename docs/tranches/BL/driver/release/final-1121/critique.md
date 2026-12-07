# 11.2.1: the release critique

## The publish check

An independent checker, claude-opus-5-5 (asserted at the start), 2026-12-07 from 16:33 to
16:37 EST (times from `date`). It ran no build, test or browser. It read git, `gh run list`,
`npm view`, the public registry, the seat's logs in `~/.dev-logs/glass-1121/rel-final/` and
`PUBLISH.md`.

**Verdict: the record holds.** 11.2.1 is not published. The stop at step 3 follows the brief.
Nothing is half-done: there is no branch on origin, no tag, no publish, no deploy and no merge.

### Nothing went out

- `git ls-remote origin` (16:34): no `refs/heads/release/11.2.1` and no `v11.2.1` tag. The
  newest tag is `v11.2.0` (`560a98be1` on `8c931641b`). There is no local `v11.2.1` tag either.
- npm (`npm view` and the registry document): `latest` 11.2.0, `next` 11.2.0-rc.5,
  `release-10` 10.1.6. 11.2.1 is not in `versions`. The document was last modified at
  2026-12-07T04:53:40Z, the 11.2.0 publish.
- `gh run list`: the newest runs are 11.2.0's ci, release and deploy-demo, from 04:44Z to
  04:51Z. No run names release/11.2.1 or 72e05af35.
- Master in the main checkout is at `49ba1d579`, the orchestrator's 13:32 commit. Its reflog has
  no entry after it. `72e05af35` is not an ancestor of master, there is no `MERGE_HEAD`, and
  master is 326 commits ahead of `origin/master` (`468f382cf`), unpushed as held.
- The three landing parts' `SITES.md` are clean in git (mtimes 01:23, 08:56 and 13:30), and
  each still says the letters go "once 11.2.1 is published on `latest`". That is right while
  11.2.1 is not on `latest`.

### The release worktree

`/Users/mkbabb/Programming/.glass-release-1121` is on `release/11.2.1` at
`72e05af350db81d7a1f5cfee05ecbddbcadb8954` with no upstream, and `git status --porcelain` is
empty. The three wrappers (`.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`,
`tests-visual/.rel-pf.config.ts`) are gone. The ignored entries are `dist/`, `dist-demo/`,
`node_modules`, `tests-visual/.cache/` and `tests-visual/test-results/`, as the record says.
`package.json` reads 11.2.1 and `.bundle-ratchet` reads 3274331 at HEAD. `dist/index.d.ts`
exists.

### The stop

Each part of the stop was read again:

- **The cell.** `tests-visual/release-11-1-1-reduce.spec.ts:482` reads the computed
  `transition-duration` of the Slider's root, track, fill, the fill's `::before` and thumb,
  and expects each to be zero (line 536). `git diff v11.2.0 HEAD -- tests-visual/` is empty,
  so the spec is the one 11.2.0 passed.
- **The cause.** The reduced-motion rule
  `.slider-track, .slider-thumb { transition: outline-color var(--duration-instant) ... }` is
  in `8967ead83` and in HEAD. It is not in `v11.2.0` or in the parent `ad72ae71c`. The only
  later commit to touch `src/components/slider/styles.css` is `f26827dc1`, and that change is
  outside the block. `--duration-instant` is `0.1s` (`src/styles/tokens/scheme-motion.css:83`),
  which matches the failing read: track 0.1s, thumb 0.1s, the other parts 0s.
- **The intent.** The commit body says "Under reduced motion a ring's ink still fades, since
  it moves nothing", and CHANGELOG 11.2.1 says the same at its line 293 ("They still fade with
  reduced motion on").
- **The exits gate.** All 16 JSON reports are on disk. Compared with 11.2.0's
  (`glass-1120/rel-final/x-*.json`), the 12 green parts match on expected and skipped, with no
  flaky. Each part 4 has one fewer expected and one unexpected, in all four projects. The
  webkit-phone part 4 log shows the error with the clocks above.
- **The A-B-A.** `aba.sh` runs A in `rel-final/v1120-tree` and B in the release worktree, each
  on its own cache, and the reports' `rootDir` confirm it. In both engines, the A legs passed
  2 and 2 with every clock 0s. The candidate legs failed 2, 2 and 2 with track and thumb at
  0.1s. The load was 4 to 15. The brief's rule ("fails on 11.2.0 too, or on one of three
  candidate runs") does not clear it, so it is a regression by the rule, and the range
  `ad72ae71c..8967ead83` is correct.
- **What `release.sh` does.** It runs `gate:exits` (line 60) under `set -euo pipefail`, before
  `git tag` (line 67). It would stop here too.
- **The landing parts.** None of the three LANDING.md files names `gate:exits` or the reduce
  spec, so no landing record explains the cell. The roster clause in the brief covers only
  verify:package.

The seat did not choose the cure, and that is correct. A cure is a commit on release/11.2.1,
and the orchestrator decides it. For the decision: narrowing the spec's clock read so it leaves
out the ring's `outline-color` leg keeps the commit and the CHANGELOG line true. Dropping the
Slider's rule also needs a change to that CHANGELOG line, since the Slider's rings would then
cut under Reduce Motion.

### The other steps' claims

- **Step 2.** 127 commits over `v11.2.0`, all by Mike Babb. I grepped the added lines of
  `git log -p --binary v11.2.0..HEAD` for `O41`, `O62`, `daraksha-*.png`, `/Users/mkbabb`,
  `.dev-logs` and `docs/tranches`, and found nothing. The one binary added is
  `demo/public/icons/apple-touch-icon.png`. Across the messages, the only private or internal
  hit is `23b08e18f`'s "As 3c24e5b4c on inbound/atlas-fixes-on-11.1.0, unchanged.", as
  recorded. The landing critics passed that message as having no ids. There is no shared
  id-pattern file in the landing records (their `msg/` folders hold message drafts), so the
  seat's own patterns, kept in `rel-final/`, stand in for it.
- **Step 3a.** `a-summary.txt` shows every step rc 0 and the tree clean after. The counts match
  the record.
- **Step 3b.** The verifier logs say GREEN, the planted run gives "2 floors RED-ed", and the
  flood run gives "1 floors RED-ed". The renderer was Chrome for Testing 149.0.7827.55 on ANGLE
  Metal.
- **Step 3f.** `demo-probe.json` covers 11 routes, all 200, with 0 console errors and 0 warnings
  over the tree at the release worktree. All 15 canvases draw (sd 7.3 to 25.6, 9 to 124
  colours).
- **Deletions.** `DELETED.tsv` has the three lines at 16:32:37, 16:32:41 and 16:32:44, and the
  three paths are gone.
- **Servers.** No process names the release worktree or `glass-1121`, and port 63538 is free.
  The six node listeners belong to other work by their working directories and commands. They
  are the wi8 worktree's preview on 5591 (`.claude/worktrees/bl/dock/wi8/.m10-tip`, started
  about 16:32), two `pages-serve` processes on 9696 and 9697 (cwd in sci-report, started about
  13:50 and 14:18), and the wedding servers on 4180, 4191 and 4192 (started about 07:00).

### Notes, not blocking

- The record's "two `vite preview` servers on port 4180" is one server: an `npm exec` wrapper
  (98934) and its node child (98959), from another session.
- The next attempt needs part 4 of the exits gate green in all four projects on the cured head,
  besides the full battery.
- The release worktree, `.glass-release-1120` and `.glass-release-1112` are left, as recorded.
