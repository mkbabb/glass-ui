# Totality audit: the git reader

Seat: read:git, claude-opus-5-5 (asserted from its own system identity), 2026-12-04 14:26 EST. Read only: `git log`, `show`, `diff`, `branch`, `for-each-ref`, `rev-list`, `ls-tree`, `status` in glass-ui and its worktrees. Nothing fetched, built, tested or run. The ledger is `git.json` beside this file (42 items).

## What was read

- `census-git.txt` whole. Its ahead counts were recomputed at 14:15 against the current master (`fac22777a`, not the census's `361a22881`) and `origin/release/11.2.0` (`b172fbfed`). The census's `(eval):9` lines are a failed date test in its own script; the counts it printed agree with the recount.
- For each branch outside master: `git log --cherry-mark` against master and against the release line, a subject match against master, release/11.2.0, release/11.1.2 and release/11.1.1, and, where neither matched, a read of the commit's files against `origin/release/11.2.0`.
- Every remote branch (13 hold commits outside master; each has a local copy), every worktree's `status`, the ten stashes (`git show --stat`, untracked parents for 3 and 4), and the main checkout's `status --short` (48 entries, all under `docs/`) with file dates.
- Records cited: `RELEASE-TRAIN.md` §3 rows and §6, `RELEASE-TRAIN-CHECK.md`, `audit/sp-integ/CLASSIFY.md`, `design/ports-1112/LANDING.md`, `design/carousel/ROOT.md`, the slider, specular, intent-motion and BM study records, `resume/PAUSE-2026-12-03-zone.md` and its uncommitted diff, the two sheet-rows run journals, and the peer readers' ledgers (train, lanesA, lanesB, inbound, bm, blplan, resume) to align ids.

## Not read

- atlas's u/* lines commit by commit (atlas's; CLASSIFY's table was taken as read). The banked 8.0.2 tree and the wi8 diff were read by file and hunk, not line by line. No ref was fetched, so `origin/*` is as of the last fetch or push. The census-runs half and the wedding desk's runs are other readers'.

## Findings that change the live list

- **Sheet-rows' live run is `wf_52bc6987-897` (round 9), not `wf_1fdf93a4-e78`.** Round 7's run returned at 12:46; round 9 launched in its seat, and only the uncommitted PAUSE edit records the id. Its critic-9 seat started at 14:11.
- **Master is 116 commits ahead of `origin/master`** (last pushed 12-01 12:01). The 12-01 to 12-04 records exist on this Mac only. A master push runs no workflow.

## Open items by state

**needs-run (4)**
- `bl/dock/wi8`: W-I.8's 216 commits (110 touching src) wait on B19, which is not written (`dock-pass-10.js`, `dock-rulings-10.js`). 11.3.0, the dock-redesign minor.
- Row 57, `3c24e5b4c` (the ring-off end dot): the one commit of atlas's 15 that no release carries. Routed to B5, whose driver `bl-1112-dock.js` has never run.
- Merge release/11.1.2 (v11.1.2 to v11.1.4, 25 commits) into master, then master into release/11.2.0; remove `.glass-release-1112` once no 11.1.5 is planned (train §6.1 steps 9 and 10).
- Push master.

**routed (5)**
- `bl/slider/proto`'s expanded view to 11.4.0 (BM-5, F-10); `bl/intent/proto` to 11.3.0 (T-4, B20), 11.4.0 (F-1, F-4) and 12.0.0 (Z-7); `bl/depth/proto` to 11.3.0 (T-17).
- atlas's u/* lines: the DM inputs to W-I.8, PM to 11.4.0, the register to 12.0.0, the read-first rows to B4, B6, B9 and B10, and atlas's rc.4 note with `ATLAS-STOPGAPS.md`.
- release/11.2.0 into master at 11.2.0 final (B18, not written).

**dropped (1)**
- `bank/segmented-tabs-8.0.2` (`67f8f34cf`): an 8.0.2 tree idle since 08-11, banked 11-16. Two fixes in it reach no release and no record: SegmentedTabs' drag interrupt (a newer selection cancels a late fling settle) and Input's `enterkeyhint` declaration for older Vue 3.5 pins, with their specs and two export-type script changes. A controls seat should read both on release/11.2.0 and book or retire them.

**live (7)**
- The main checkout's uncommitted and untracked docs are all live lanes' records: dock-rail (`wf_6c03b5bb-14e`; `r11/` is round 11's archive made by round 12), sheet-rows (`wf_52bc6987-897`; `r6/`'s three records and `rows/b172fbfed/` are the archive round 9 made), capsule-slot (`wf_975d0deb-ffc`), slider-press (`wf_9a8fcf33-968`), the PAUSE pointer, and these readers. Each lane's `trees/` is gitignored.
- `.glass-release-1120` (clean at `b172fbfed`; rc.4's tag waits on slider-press).

**Left from a finished lane:** only `design/surfaces-1112/cache/`, 16 empty lock files from the surfaces lane closed at `085694d1b`. Nothing in them to commit; delete them.

## Done and obsolete

- Done (7): atlas's fix branch on 11.1.0 (14 of 15 landed by other commits, mapped in the ledger; nine of them reach npm with rc.4), the u/* halves glass took (11.1.2 ports, M1 in rc.3, the carousel port), release/10.1.6 (v10.1.6 under `release-10`), the 621 local branches with no commit outside master, `.glass-port-atlas`, the bl/demo worktree (P17 closed), atlas's `.u-build` trees.
- Obsolete (18): `bm/study`'s two commits (kept as BM-10's proof base), both specular prototypes (`697e7b750` in v11.1.2; V-B dropped), the 11.1.0 fix-2 backup (redone per row), the two old worktree-* prototypes, all ten stashes (BG, BH, BI and BK closed, or landed), value.js's pinned glass tree, the surfaces lock files.
- Disk residue outside git: `glass-ui/.claude/worktrees/` holds 10.1.x close and critic folders and logs from June to November (gitignored, no worktree registered).
