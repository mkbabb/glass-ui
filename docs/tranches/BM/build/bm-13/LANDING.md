# BM-13, build round 3: landing

`cure.patch` (sha256 `f6ac98cadb6ee13a…`, 279 lines, 10 files, +73 −35) lands in 11.4.0,
BM's parts minor, after 11.2.0 merges to master. It is round 2's patch (`a30f96f71cb7ca20…`)
with one README sentence corrected. The README is not in the published files, so the build,
the pack and every reading are the same. Round 1's patch (`3f22dae64dc4c652…`) is kept at
`proof/round-1.patch` for the witness's round-1 rows only; it is not to land.

## Where it applies

release/11.2.0 moved twice during this round. Each head below was read with `git log` and
`ls-remote` when the round reached it (ROOT.md, the table at the top).

- **release/11.2.0 at `24cb192d1`**, the head at the round's end (read at 23:46 and again at 23:51): `f13257fad`
  (11.2.0-rc.5, version and CHANGELOG, 23:31:49) and `24cb192d1` (the bundle ratchet rebound
  to 3,233,902, 23:33:13), pushed 23:33:20. They change only the version line in both
  manifests, `CHANGELOG.md` and `.bundle-ratchet`. `git apply` is clean there. Both trees
  build rc 0, the pack grows by +605 B (3,233,902 → 3,234,507), the field and surface tests
  pass 144 of 144 on the cure, and `verify:package` is CLEAN once the ratchet is rebound
  (step 5).
- **release/11.2.0 at `3c9481d29`**, the head at the resume (23:28): `bd36094db` (the dock's
  run mark) and `3c9481d29` (the caption floor), both committed 04:36:24 and pushed 04:38:36,
  inside this round before its stop at about 04:44. They touch the dock, three token sheets
  and three tests, none of the patch's ten files. Every reading in ROOT.md §3 was re-taken
  there: builds, tests (the whole suite included), the fit in four engines, the story in
  three browser lanes, the pack and a consumer's bundle.
- **release/11.2.0 at `544f552aa`** (03:44:55, pushed 03:46:20), the head when this round
  started at 04:25: proved there before the stop (`readings/r3/`). It moved there from
  `90cb12268` during round 2 (03:37 to 04:03), which round 2's record missed.
- **master at `6abf957be`** (23:27, local; `origin/master` is behind it at `468f382cf`):
  `git apply --check` is clean on an archive of master's ten files.
- **master after 11.2.0 merges**: against the merge base `82d8691c8`, eight of the ten files
  are the same blob on master, on release/11.2.0 at `24cb192d1` and at the base.
  `package.json` and `package-lock.json` changed only on release/11.2.0 (the version lines).
  The merge therefore leaves release/11.2.0's text in all ten, which is the base the patch
  was built and proved on. FourierField's files are in no 11.2.0 row. No other BM or BL
  patch on disk touches the ten files. blob-1112's row on `useFourierField.ts` landed on
  release/11.2.0 as `6fc76cd5b`, and this patch leaves that file alone. The October
  engagement passes' patches touch `FourierField.vue`, and they are history, not rows.
- **The lock.** The `package-lock.json` hunks sit after the lock root's `workspaces` and
  between the `node_modules/@lucide/vue` and `node_modules/@mkbabb/glass-ui-tests-visual`
  entries. The first hunk's context carries the root's `@lucide/vue` and
  `@mkbabb/keyframes.js` devDependency lines, not the version line, so rc.5 and 11.2.0's
  final version do not touch it. BM-3's settle player (keyframes.js's sampler, in the same
  11.4.0) may move the keyframes.js line, and the dock-redesign minor (11.3.0) may move the
  lock too. If either lands first, run `npm install --package-lock-only @mkbabb/fourier@^0.2.0`
  on the tree rather than hand-merging the lock. Round 2's critic ran that on the base's
  manifests and got the patch's lock exactly.

## Steps

1. The heart's tied terms (ROOT.md §3, "The heart") need no ruling before the landing:
   the build and both critics recommend landing as built. Only the demo's Heart preset
   moves, no site mounts it, and the field paints the same input exactly as before. If the
   owner rules to keep glass's DFT for the story's shapes, drop the `fourier-paths.ts` and
   `fGlyphPoints.ts` hunks; everything else stands.
2. `git apply --index cure.patch` on the 11.4.0 branch.
3. `npm ci` (it fetches `@mkbabb/fourier@0.2.0` from the registry; the lock carries its
   integrity), then `npm run build` and `npm run demo:dist:build`.
4. `npx vitest run --maxWorkers=2 tests/components/fourier-field tests/public-surface.spec.ts tests/gates`
   with `dist/` built (the smoke test self-imports `@mkbabb/glass-ui/fourier-math`); then the
   whole suite, and `npm run typecheck`.
5. The bundle ratchet. The patch adds +605 B to the unpacked pack total over the same base
   build (`dist/fourier-field.js` +524, `package.json` +65, three declarations +16). That
   holds on `24cb192d1`, `3c9481d29`, `544f552aa` and `90cb12268` alike. On `24cb192d1` the
   ratchet is 3,233,902, the base's pack exactly, so `verify:package` refuses the patch until
   the rebind (`G-BUNDLE-RATCHET: bundle ratchet increase forbidden: 3234507 > 3233902`).
   Rebind `.bundle-ratchet` in its own commit, measured by `npm pack` after the
   committed-tree build at the landing commit, as the release steps do. Whatever lands
   between rc.5 and 11.4.0 moves the base figure, so the number is measured then, not copied
   from here.
6. `npm run verify:package` with pack and install. On `24cb192d1`, with the ratchet rebound
   to 3,234,507 in a scratch commit, it is CLEAN: the install sandbox has `@mkbabb/fourier`
   through glass's `dependencies`, the consumer typecheck passes in Bundler, Node16 and
   NodeNext, and every subpath imports at runtime (`readings/r3b/verify-c5.txt`).
7. The CHANGELOG line below, under 11.4.0.
8. `scripts/profile-bundle.mjs`'s `dist/fourier-field.js` row (raw 45,000, gzip 14,200) holds
   with room: the chunk is 32,001 B raw and 11,511 B gzipped.
9. Later, not this landing: once a `@mkbabb/fourier` 0.2.x adds components that share an
   index in `fromComponents` (asked in SITES.md), the fold in `mint.ts`'s `boundCurve` can go
   with the range raised to that release. The fold stays correct with either behaviour.

## CHANGELOG, 11.4.0

- **FourierField computes through `@mkbabb/fourier`.** glass now depends on
  `@mkbabb/fourier` ^0.2.0, the Fourier series package fourier.babb.dev runs on, and keeps it
  external in its build. The field's mint bounds each figure with the package's evaluator.
  Its props, events and paint are unchanged: every generated figure and every figure in
  `FOURIER_FIGURES` mints the same terms and the same fit as before, to the bit, and a
  `spectrum` that lists two terms at one index still fits the curve the field draws. A page
  that mounts the field bundles the package's evaluator where glass's used to be, about
  0.4 KB more gzipped. The `./fourier-math` subpath and the barrel's maths names
  (`dftFromPoints`, `partialSumAt`, `positionsAt`, `comp`, `BasisComponent` and the
  generators) are unchanged.
