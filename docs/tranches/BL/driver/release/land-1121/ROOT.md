# glass-ui 11.2.1: the trees the landing leaves

Build seat, round 1, `claude-opus-5-5`.

## What stays

- **The release worktree**, `/Users/mkbabb/Programming/.glass-release-1121`, on `release/11.2.1`
  at `6eff5bca9`. It is the branch the release is cut from, so it stays. Its working tree is
  clean. Its ignored `dist/` (5.2 MB) and `dist-demo/` (3.4 MB) are the head's own build and
  demo build from the head's reads; the next build replaces them. `node_modules` is a link to
  the main checkout's.
- **The landing's logs**, `~/.dev-logs/glass-1121/land/` (3.8 MB): `assemble.py`, `messages.txt`,
  `series-patches/`, `dry.log`, `lane-eager.txt`, `table.py` and the head's read logs in
  `head/`. They are logs, not a tree.
- **The records and tools** in this folder: LANDING, SITES, this file, `tools/` and
  `readings/`.

## What the permission check kept

The readings are taken, and every tree below can go. The permission check refused `rm -rf` on
them (before 02:24, on `trees/menus-page` by its literal path), so nothing was deleted and nothing is
logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. They wait for a person to remove them:
- `trees/stack` (49 MB): the scratch tree, its own git root on branch `stack` at `468f14c` (the
  release head's tree outside `docs/`). Untracked in it, all excluded from its git: the witness
  pages' sources and builds (`slim`, `slim-dist`, `slim-r4` with `scan.css`, `slim-dist-r4`,
  `w-src`), the two bisect builds of the fold page (`slim-dist-06b5a13`, `slim-dist-8767a02`),
  the surfaces specs under `tests-visual/surfaces1121` with `s1.config.ts`, and
  `.rel-vite.config.ts`. `node_modules` is a link to the main checkout's.
- `trees/menus-page` (1.0 MB), `trees/controls-page` (960 KB), `trees/sheets-dist` (3.3 MB): the
  menus, controls and sheets witness pages, built.
- `cache/vite-stack` (11 MB): the surfaces run's Vite cache.

`tools/witness.sh build` rebuilds every page from the scratch tree.

## For the lanes in flight

The capsule-fission lane fetched the scratch tree's head (`468f14c`) into its own tree.
`468f14c` holds the same tree as `6eff5bca9` outside `docs/`, so a
lane that needs the head reads it from `release/11.2.1` (with `git -C <worktree> archive`).
