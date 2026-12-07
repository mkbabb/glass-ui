# glass-ui 11.2.1, part three: the trees the landing leaves

Build seat, rounds 1 to 3, `claude-opus-5-5`.

## What stays

- **The release worktree**, `/Users/mkbabb/Programming/.glass-release-1121`, on `release/11.2.1`
  at `72e05af35` (round 1 left it at `fbd940fd7`; round 2 added a CHANGELOG cure, `d33b59362`, and
  round 3 two more, `a1b2a008c` and `72e05af35`). It is the
  branch the release is cut from, so it stays. Its working tree is clean. Its ignored `dist/` and
  `dist-demo/` are round 3's head reads' builds; the next build replaces them. `node_modules` is a link to the main checkout's.
- **The landing's logs**, `~/.dev-logs/glass-1121/land3/`: the commit messages (`msg/`), the 21
  patches the branch took in round 1 (`patches/`), the one in round 2 (`patches-r2/`) and the two
  in round 3 (`patches-r3/`), the head's reads (`head/` on `fbd940fd7`, `head-r2/` on
  `d33b59362`, `head-r3/` on `a1b2a008c`, `head-r3b/` on `72e05af35`), the byte measures
  (`measure/rows`, `measure/groups`, `measure/packs`), the page builds' logs (`pages/`), the batch
  outputs and the seat lock (`seat.lock`, an empty file). They are logs, not trees.
- **The records, tools and readings** in this folder: LANDING, SITES, this file, `tools/`
  (`tools/node_modules` is a link to the main checkout's) and `readings/` (`runs.txt` is the
  witness timeline).

## The scratch tree

The first landing's scratch tree, `../land-1121/trees/stack`, carried this part as it carried part
two. It stays for a person to remove with the first landing's trees (its ROOT says why the
permission check keeps them). This part added:
- Branch `land3f`, checked out at `c530739`, its working tree clean: the 24 commits over `land2r3`
  (`072e1c7`). Its tree equals the release head's outside `docs/`.
- Branch `land3`, the working branch the series was cut on, and the three as-cut rows the red
  reads build over: `land3-chiprow` (`5a0e189`, the Chip flood's row over rings as its lane cut
  it), `land3-r702` (`9574c9e`, the static dock as cut) and `land3-escrow` (`a2176a3`, Escape as
  cut).
- Nothing of this part's is left untracked in it. The untracked `slim-dist-06b5a13/` and
  `slim-dist-8767a02/` (02:07) and the ignored `slim*/`, `w-src/`, `.rel-vite.config.ts` and
  `tests-visual/` files are earlier seats', as their ROOTs list them.

## What this landing deleted

Each removed with `git -C <the scratch tree> clean` on the named path after its readings were
taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
- 11:17: the scratch tree's `dist/` (5.3 MB) and `dist-demo/` (3.4 MB), the committed tree's
  library and demo builds, read for the pack (3,274,331 B) and the boot graph (507,706 B).
- 12:19: the fourteen witness-page directories at the scratch tree's top, after the last cell
  was read: the builds `cpage-base-dist`, `cpage-head-dist`, `cw-dist-base`, `cw-dist-chiprow`,
  `cw-dist-head`, `rw-dist-base`, `rw-dist-head`, `sw-dist-base`, `sw-dist-escrow` and
  `sw-dist-head`, and the source copies `cpage-src`, `cw-src`, `rw-src` and `sw-src` (8,668 KB in
  all). `tools/build-pages.sh` builds them again from `tools/pages/`.
- Round 3 made no tree and deleted nothing. Its scripts are `tools/changelog-r3.py`,
  `tools/changelog-r3b.py`, `tools/heads3.sh` and `tools/heads3b.sh`.
