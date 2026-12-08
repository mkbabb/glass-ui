# Trees and build outputs this lane leaves

Measured 2026-12-08 at the close of round 3 on release/11.2.2 (afc09b646). All sit under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/`, and each one is regenerable. Every removal is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

This round removed, each with its line in that log: round 2's demo, marks and substrate-harness builds on v11.2.1 and on the 63f stack (`tools/out/demo-v1121-{stack,cure,both,o388e,b19}`, `demo-cure-r3`, `marks-cure3`, `marks-stack`, `marks-v1121-cure`, `l3-v1121-*`, `l3b-v1121-*`, `l3c-v1121-*`, about 30 MB), round 2's marks frames on the 63f stack (`readings/r2/marks/{base,cure,cure3,relrest}/png`, 59 MB), and the cure's demo build the full suite read (`tools/out/demo-1122-cure-suite`, 3.4 MB, the same graph as `demo-1122-cure`). Their JSON readings stay.

| Path | Size | What it is | Keep or delete |
|---|---|---|---|
| `trees/r1` | 55 MB | The lane's tree, its own git root; `node_modules` is a symlink to the main checkout. Tag `stack1122` (`36426e7`) is release/11.2.2 at afc09b646 without `docs/`; tags `stack` (v11.2.1) and `stack-63f` stay. One branch per row over `stack1122` (`row-O375-L1` over `row-O375-L3`), `cure` (`0aac78b`), `r3c` (round 2's rows carried to 11.2.2 unchanged, the control), `r3w` (the cure before the boot-graph comment's numbers), `both1122` (the API lane's `cure.patch` over this cure), `s1122` (= `stack1122`), and `r2/<row>`, `r2a/<row>`, `r1/<row>` (earlier rounds). Untracked and excluded: `dist/` (the cure's library), `docs/` (the eight files CI checks out, for the suite), `l3/`. Checked out at `cure`. | Keep until the lane lands: the rows are its branches, and `tools/r3/cure.sh` rebuilds the patches from them. |
| `trees/precepts` | 216 KB | The three precept files with the seven edits `precepts.patch` holds. | Delete once the patch lands in the precepts repo. |
| `tools/out/lib-1122-{stack,r2,cure}` | 5.3 MB each | The library built on the 11.2.2 stack, on round 2's rows carried to it (`r3c`), and on the cure: the Constellation probe (`tools/r3/l1/`) serves them, read in both engines. | Delete after round 3's critic has read them. |
| `tools/out/demo-1122-{stack,cure,both}` | 3.4 MB each | The demo built on 11.2.2, on the cure and with both lanes' cures: the eager graph reads them. | Delete once 11.3.0 is cut (the cut measures again). |
| `tools/out/pack-{stack,r3c,cure}` | 108 KB each | `npm pack`'s file lists for the packed-size readings; the tarballs are removed. | Delete with the readings. |
| `readings/r2/v1121/marks/cure/png` | 29 MB | Round 2's marks frames on v11.2.1, both engines: W-B.16's readings' evidence, which stands on 11.2.2. | Keep until the lane lands. |

To delete one, remove the path and log a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` (date, path, size, reason).
