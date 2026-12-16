# What this landing keeps, and what remains

## The branch

- `release/11.3.1` at `6d061ebb1`, in the worktree
  `/Users/mkbabb/Programming/.glass-release-1131` (15 commits on v11.3.0; LANDING.md lists
  them). Not pushed, not tagged, not published.
- In that worktree, untracked and ignored: `dist/` (the library build of `6d061ebb1`, each
  file equal to round 1's build of `4dab8abb7`; 5.4 MB) and `dist-demo/` (the demo build of
  `6d061ebb1`, each file equal to round 1's of `c5f8d67d1`; 3.5 MB). The release run builds
  its own; they go with the worktree. `node_modules` there is the main checkout's, through
  a link.

## The scratch trees, deleted

Round 1's were deleted at 09:26 once every reading was taken, each logged in
`~/.dev-logs/disk-reclaim/DELETED.tsv`:

- `trees/t` (34 MB): its own git root, imported by `git archive` without `docs/`
  (`tools/tree.sh`), with tags `v11.3.0`, `rows` (= `9fa168b88`), `fix` (= `c897e1ab7`),
  `land-head` (= `c5f8d67d1`) and `land-final` (= `c403bf10c`), whose `src`, `tests` and
  `tests-visual` tree hashes equalled the main repository's at each; the probe builds
  `dist-rows`, `dist-base` and `dist-fix`; its own caches; `node_modules` a link.
- `trees/vite-cache` (10 MB): the exits gate's private Vite cache.

Round 2's were deleted at 12:58:15 once every reading was taken, each logged in
`DELETED.tsv`:

- `trees/t` (31 MB): the same kind of tree, with tags `v11.3.0` and `r2head`
  (= `6d061ebb1`; `src`, `tests`, `tests-visual`, `package.json`, `CHANGELOG.md` and
  `.bundle-ratchet` equal), and the witness pages `dist-head`. Its `node_modules` link was
  removed as a link; the main checkout's `node_modules` is untouched.
- `trees/vite-cache` (10 MB): the exits gate's private Vite cache.
- `trees/step.diff` (44 KB): `tools/tree.sh`'s diff from v11.3.0 to the head, applied.

`trees/` itself is gone. To read again, `tools/tree.sh` and `tools/build.sh` rebuild the tree
and the probe pages from the repository.

## Elsewhere

- No tree in `/tmp`. One scratch copy of wi8's two doc files (in round 1's scratchpad) was
  read and removed at 08:15, logged in `DELETED.tsv`.
- No server, probe or monitor of this seat is left running (the preview ports 4870 to 4889
  checked at 12:59), and the seat lock `logs/.seat` is free.

## The record

`LANDING.md`, `SITES.md`, this file, `crops/` (48 PNGs and `index.html`), `readings/`
(round 2's in `readings/r2/`), `logs/` and `tools/`, as LANDING's last section lists them.
`critique.md` and `critic-r1/` are the critic's.
