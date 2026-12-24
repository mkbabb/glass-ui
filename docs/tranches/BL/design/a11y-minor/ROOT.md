# What this lane leaves on disk

| path | what it is | keep or delete |
| --- | --- | --- |
| `rows/`, `cure.patch`, `LANDING.md`, `CHANGELOG-MINOR.md`, `SITES.md`, `critique.md` | the deliverable, and the critic's record | keep |
| `readings/`, `witness/`, `tools/` | the readings, what takes them, and four tools: `patches.py` writes the patches from `trees/a`; `rows-check.sh`, `stack.sh` and `bytes.sh` use `trees/m` | keep |
| `critic1/`, `critic2/`, `critic3/` | the critic's pages and drivers. `TREE=c critic3/build.sh <name>` rebuilds the last one | keep |
| `trees/a` | the working tree: 11.4.0 without `docs/`, its commit `base`, the cure as the working diff, and `dist/` from its library build | keep until the lane closes |
| `trees/m` | a second tree at the same base. The tools check out what they need there; `dist/` is the tag's | delete at the lane's close |
| `trees/c` | the critic's tree. Branch `critic3` is round 3's cure, `stack3` the three patches of that hour, and `723737f` the tag | delete at the lane's close |
| `trees/out-cure4`, `trees/out-base`, `trees/out-on-stack` | the witness page and the demo at this round's cure, the tag and the stack; `witness/build.sh` replaces them | delete at the lane's close |
| `trees/out-round3` | the same page at round 3's patch over material-minor's | delete at the lane's close |
| `trees/out-critic3-base`, `-cure`, `-stack`, `-cure4` | the critic's last page at the tag, round 3's cure, its stack, and this cure | delete at the lane's close |
| every other `trees/out-*` | earlier rounds' builds, 1 to 6 MB each | delete at the lane's close |
| `trees/round2.patch`, `trees/*.sh`, `trees/cache` | round 2's patch; run lists; Vite's cache | delete at the lane's close |

No tree was added this round. The permission check refuses `rm -rf` on these, so they stand until the lane closes. No branch, site or
main-checkout file outside this folder was written.
