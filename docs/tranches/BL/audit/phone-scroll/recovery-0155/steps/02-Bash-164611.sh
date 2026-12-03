cat >> /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md <<'EOF'
### What I ran

Trees under `trees/`, each a `git archive` less `docs/`, `tests/docs/` and `tests-visual/`
(the scratch ones hold only `src` and `tests`), with `node_modules` linked from the main
checkout:

- `c8-plain`: `82d8691c8` as it is;
- `c8-cure`: it with `cure.patch`;
- `c8-1112`: `release/11.1.2` at `697e7b750` with `cure.patch`;
- `c8-fixb`: `c8-cure` with the one line of the cure below, from a fresh archive;
- `c8-p1112`: `697e7b750` as it is, for the half-rate exits (note 2);
- `c8-m11` and `c8-m12`: `82d8691c8` and `697e7b750` with `cure.patch`, then repin-leave's
  patch, merged by `harness/merge-c8.py` as the record's notes say;
- scratch: `c8-comb` (the application checks), `c8-v` (fresh patched archives against the
  trees), `c8-merge` (the same merge by hand, equal to `c8-m11`), `c8-s11` and `c8-s12`
  (`slide.patch`'s application), and `c8-fix` (the first trial, `src` and `tests` only).

Before the pause I checked that `c8-cure`'s and `c8-1112`'s `src` equal a fresh archive with
`cure.patch`, file for file, and did so again today. Every heavy run went through the guard,
one at a time; the WebKit ones held the WebKit lock. No run was refused or stopped by the
guard. Free disk read 44 to 48 GB, and the zone 2.1 million elements.

| What | How | Result |
|---|---|---|
| application | `harness/combine-c8.sh`, `patch -p1 -F0 -N` on `src`, `tests`, `scripts` and one `tests-visual` file of `82d8691c8` and `697e7b750`; lanes' patches copied and hashed in `logs/c8/lane-patches.sha` (11:20 today) | `cure.patch` alone: rc 0 on both; on `697e7b750` 13 hunks at an offset in the four files the record names (`logs/c8/apply-1112-verbose.log`). Note 1 for the lanes |
| merge notes | `merge-c8.py` on `c8-m11` and `c8-m12`, `vue-tsc --noEmit -p tsconfig.src.json`, then the sheet, dialog, `_shared`, popover, menu, select and exit-clock suites | tsc rc 0 on both; 234 of 234 tests on 11.1.1, 237 of 237 on 11.1.2 (`logs/c8/tsc-c8-m1*.log`, `vitest-c8-m*.log`, `vitest-c8-merge.log`) |
| `slide.patch` | `patch --dry-run` over `cure.patch` on `697e7b750`, and over `c8-fixb`'s `src` | applies on `697e7b750`; over the cured floor one `SheetContent.vue` hunk fails (the block it removes) |
| the patch's tests on 11.1.1 | `logs/c8/bite-plain.log` (before the pause) | 10 of 25 in `sheet-motion` and `exit-clock` fail, both exit-clock tests among them (the seventh critic's note 4 is answered); the raised-ladder test passes on 11.1.1, as the record says |
| the witness | `harness/c8-leave-lower.test.ts`, copied into each tree's `tests/c8/` | fails both arms on `c8-cure` and `c8-1112`; passes on `c8-plain` and `c8-fixb` (`logs/c8/leave-lower-*.log`) |
| the trial | `c8-fixb`: the witness, the sheet, dialog and exit-clock suites, tsc | 117 of 118, the one failure `dialog-dismiss`'s scan of `demo/` on every built tree; tsc rc 0 |
| `critic-c8.mjs floor` | my lane: a modal detented sheet whose host moves its ladder around the open and the close (`critic-c8/Critic.vue`, `?c8=1&c=floor`), nine cells, two runs, both engines, four trees | the blocking item; the rest under "Checked and holding" |
| the record's lanes | `critic-q7.mjs` edge, refit, strip, lands; `witness-r8.mjs` halo, held; `exits.mjs`; `witness-r7.mjs rtl`; `probe.mjs` | as the verdict says; tables below |
| `extra-c8.sh` | the detented exits again in WebKit on four trees; `witness-r6.mjs sheet` (the ring room by touch and wheel) in both engines | note 2; "Checked and holding" |
EOF
echo ok