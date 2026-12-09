# 11.3.0: the critique

## The publish check

An independent checker (claude-opus-5-5, asserted at the start), 2026-12-09 from 02:24 to 02:28
by `date`. Read-only: git log, show, ls-remote and cat-file, `gh run view`, `npm view`, and curl
of the public registry. No build, test or browser ran. Each claim in `PUBLISH.md` was read
against the world.

Verdict: **clean**. Nothing blocks.

### What was read, and what it showed

- **The tag.** `ls-remote origin`: `refs/tags/v11.3.0` is `831c5228c`, peeling to
  `f4f316d1db4e0b4baffd3e8ef777ea01f92a5c31`. The tag object is annotated, "glass-ui v11.3.0",
  tagged at 02:13:45 EST, as recorded.
- **The commits.** `14698ffe7..v11.3.0` is four commits, a straight line on `14698ffe7`, all by
  Mike Babb: `ca49dbfc8` (the edge row, `tests-visual/release-11-0-2.spec.ts` only, +88 −74),
  `7276c27a1` (`CHANGELOG.md` +12), `eea111a6f` (CHANGELOG, the Constellation README,
  `useConstellation.ts`), `f4f316d1d` (CHANGELOG line 3 only). 58 over `v11.2.2`, 54 of them
  under `14698ffe7`.
  - The row patch's sha256 is `3f879a4d…ca4f7d9e`, and its `git patch-id --stable` equals the
    commit's (`38b008b6e`).
  - The CHANGELOG entry is word for word the one in `design/edge493-1130/LANDING.md`, placed first
    under 11.3.0's `### Documentation`.
  - The wording commit makes the ruling's three notes and nothing else: the "On 11.2.2" sentence
    names the anchor and rest a repeated `pinNode` moved; "falls to or below" in the CHANGELOG and
    README, "at or past" in the `pinnedIndex` row; the "is not a new pin" comment leaves `repin`
    for `pinNode` and the `pinned` watch.
  - The date commit changes `## 11.3.0 — 2026-12-08` to `2026-12-09`, today.
- **The branch.** `refs/heads/release/11.3.0` on origin is `f4f316d1d`, equal to the tag's commit
  and to the worktree's HEAD.
- **Precepts.** Origin's `refs/heads/main` is `af883ee548a7…`; the submodule checkout and the
  local clone `/Users/mkbabb/Programming/precepts` are on `main` at it. `docs/precepts` at
  `v11.3.0` (and at `14698ffe7`) names `af883ee548a7…`. The pushed precepts range
  `576ef9d..af883ee` is the one commit "Depth and parallax, spent once where they mean
  something".
- **ci.yml run 48249750019.** push on `release/11.3.0`, head `f4f316d1d`, attempt 1, success on
  every step (npm ci, typecheck, demo:dist:build, build, test).
- **release.yml run 48250223116.** push on `v11.3.0`, head `f4f316d1d`, attempt 1, success on
  every step, the tag-version check and the OIDC step among them. Its log: "publishing 11.3.0 as
  latest (registry latest: 11.2.2)"; `npm publish --ignore-scripts --access public --provenance
  --tag "latest"`; total files 954; "Signed provenance statement with source and build information
  from GitHub Actions"; transparency log index 4305163672; "+ @mkbabb/glass-ui@11.3.0".
- **npm.** `dist-tags`: `latest` 11.3.0, `next` 11.2.0-rc.5, `release-10` 10.1.6. 11.3.0's
  `dist.integrity` `sha512-YkHKKlCu…aSNeI0A==`, `dist.shasum` `31121cb0…f482f280`, fileCount 954,
  unpackedSize 3,350,697, `gitHead` `f4f316d1d`.
- **Attestations** (`/-/npm/v1/attestations/@mkbabb%2fglass-ui@11.3.0`, 200): npm publish v0.1
  and SLSA provenance v1, both on subject `pkg:npm/%40mkbabb/glass-ui@11.3.0` with sha512
  `6241ca2a…48d788d0`, which is the integrity above decoded. The provenance names workflow
  `.github/workflows/release.yml` at `refs/tags/v11.3.0`, the resolved dependency
  `git+https://github.com/mkbabb/glass-ui@refs/tags/v11.3.0` at gitCommit `f4f316d1d…`, and the
  invocation `actions/runs/48250223116/attempts/1`.
- **The tarball** (downloaded from the registry into this checker's scratch, read without
  extracting): 1,204,838 B; sha1 and sha512 equal the shasum and integrity; 954 files,
  3,350,697 B unpacked; `package/package.json` reads 11.3.0; `dist/index.d.ts` present. File by
  file and byte for byte, it equals the landing's dry pack of `14698ffe7`
  (`land-1130/readings/r5/head/npm-pack-dry.clean.json`: 954 files, 3,350,697 B): no path on
  one side only, no size that differs. So the four step-2 commits moved no packed byte, as the
  record says. `.bundle-ratchet` at the tag reads 3350697. The battery's `verify:package` log
  reads CLEAN, roster 295 of 295, pack 1,204,480 B.
- **The CHANGELOG's 11.3.0 section.** The package's `files` is `dist` and `MIGRATION.md`, so the
  tarball holds no CHANGELOG; the section was read at the tag instead: line 3 `## 11.3.0 —
  2026-12-09`, 272 lines to `## 11.2.2`. No private path, no hit on the four id patterns in
  `rel-final/`, no hit on `register-lint.pattern`, and none on this checker's own id pattern
  (T-17, G-CH-n, RU-n, R70-n, ORCH, MEASURE, W-x.n, O-n, tranche, lane, ruling, critic, wave).
- **Private paths in pushed commits.** `git log -p --binary` over `v11.2.2..v11.3.0`, diffs and
  messages: no `O41`, `O62` or `daraksha-*.png`; in the added lines and messages, no `daraksha`,
  `/Users/`, `.dev-logs` or `docs/tranches`. No binary file changes. The only `docs/` change is
  the `docs/precepts` gitlink. The pushed precepts commit has no such path either. Internal ids
  in messages, by this checker's own pattern: exactly the ones the record lists (the subjects
  of `ab0cb4d2a`, `f64de76dd`, `557fce23a`, and the "lane"/"rulings" words in the bodies of
  `c6b8e6b40` and `ebe05c3ef`), and no other.
- **deploy-demo.yml run 48250751124.** workflow_run, attempt 1, success. It checked out
  `f4f316d1d` with `TAG: v11.3.0`, read `latest` 11.2.2 on tries 1 to 9, then "npm latest =
  11.3.0: deploying v11.3.0" at 07:19:53Z. The deployment went to `640760eb.glass-8m7.pages.dev`;
  the Production list's first row names `f4f316d`; "served-build PASS: https://glass.babb.dev/
  serves the built asset set (61 in the index, 439 in dist-demo/assets) …". No rerun.
- **master.** `3afd38c5b` "Merge release/11.3.0 (v11.3.0) into master", parents `a8df6fafe` and
  `f4f316d1d`. `git diff release/11.3.0 master -- src package.json CHANGELOG.md tests` is empty,
  and so is the diff outside `docs/`; the merge's only change to master's `docs/` is the
  gitlink, now `af883ee`. Origin's master is `468f382cf`; `3afd38c5b` is not reachable from it.
  master is 565 ahead and not pushed.
- **The release worktree.** On `release/11.3.0` at `f4f316d1d`; `git status --porcelain` is
  empty; `find -maxdepth 2 -name '.rel-*'` finds nothing; the ignored entries are only
  `node_modules`, `dist/`, `dist-demo/`, `tests-visual/.cache/` and `tests-visual/test-results/`.
- **The battery's records** (`~/.dev-logs/glass-1130/rel-final/`), read against step 4:
  vitest 388 files, 3,329 passed and 5 expected fail; test:browser 14 files, 271 of 271; the
  floors GREEN, planted "2 floors RED-ed … the floors bite", flood "1 floors RED-ed … the floors
  bite"; the renderer Chrome for Testing 149.0.7827.55, ANGLE Metal. The 16 exits reports
  (`x-*.json`) equal 11.2.2's (`glass-1122/rel-final/x-*.json`) in expected and skipped on every
  part, each with 0 unexpected and 0 flaky. The edge test: 2 passed in each of `webkit`,
  `webkit-2311` and `chromium-headless-new`.
- **Deletions.** `DELETED.tsv` holds the three 02:22 lines (`vite-cache-final`,
  `registry-tgz/x1130`, `registry-tgz/x1122`); the three paths are gone, and
  `registry-tgz/glass-ui-11.3.0.tgz` stays.
- **No process of the seat.** No process has its working directory in the release worktree or
  in `glass-1130`; no guard run marker names either; `seat.lock` is gone. Each listening port at
  02:26 belongs to another session's tree (the dock wi8 harness on 5591 and 5594, the wedding
  previews on 4180, 4191 and 4192, a `.u-build/o82` server on 9856), and the two live headless
  browsers are the wi8 harness's and a `.u-build/o82-views-sci` vitest's.
- **SITES.md.** `land-1130/SITES.md` is committed (`827115b86`), unmodified, last written at
  00:26. Its 11.3.0 lines are in the present tense ("lands in 11.3.0", "is sharper in 11.3.0");
  the one future line (24) is about the dock redesign. It has no byte figure. Leaving it as it was
  holds under "change nothing else".
- **The register lint** finds nothing in `PUBLISH.md`.

### Notes, none blocking

- The task asks for the CHANGELOG 11.3.0 section from the tarball; the package does not ship
  `CHANGELOG.md` (`files`: `dist`, `MIGRATION.md`), so the section was read at the tag, which is
  the source the tarball was packed from.
- The tarball was compared with the landing's dry pack of `14698ffe7`, not with the battery's
  pack of `f4f316d1d`, which `verify:package` wrote to a temporary folder it then removed. The
  battery log gives that pack's bytes (1,204,480) and sha256 only, and the step-2 commits touch
  no packed path, so the landing's listing stands for it.
- The record's run times are the jobs' (07:10:30Z to 07:13:11Z, 07:13:51Z to 07:17:24Z); the
  runs' created and updated times are 2 to 3 seconds wider. Nothing turns on it.
- The main checkout's root holds two untracked files with shell-fragment names (`,echo` and one
  beginning `")\nopen(p,`), both dated 2026-12-05 23:33:57. They predate this seat and are not
  the release's; they are left for their owner.
