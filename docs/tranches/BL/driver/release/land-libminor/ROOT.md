# What this landing leaves on disk

Read again on 2026-12-30 at 06:45. Nothing outside this folder was written, but for the commits on `release/11.5.0` and the lines in `DELETED.tsv`. No site's checkout was written to.

| path | what it is | keep or delete |
| --- | --- | --- |
| `LANDING.md`, `SITES.md`, `critique.md`, `readings/`, `captures/`, `tools/`, `texts/` | the record, the letters, the readings, the pictures (`captures/index.html`, and `captures/sites/needle/` for value.js), the scripts (round 2's begin with `r2-`, round 3's with `r3-` and `r4-`) and the commits' words. Round 2's readings are in `readings/round2/`, and round 3's in `readings/round3/` | keep |
| `w/<lane>/` without its builds | each lane's witnesses pointed at this tree, and `w/cures`, this landing's own | keep until the tag |
| `trees/t` (676 MB) | the one scratch tree: the head's files but for `docs/`, with its `dist` and `dist-demo` | delete after the tag |
| `rows/dock-says-once.patch` | the nested dock's cure, for 11.4.2 and 12.0.0 | keep until both have it |
| `trees/pack-r4` | the head `42ccd63b3`, packed. Every site was built on it | delete after the tag |
| `trees/site3` (1.7 GB) | round 3's first site builds, on `e4336598b`. Built again since | **delete first** |
| `trees/site4`, `trees/site5`, `trees/site6` (2.7 GB) | the site builds on the head. Their readings are taken, and their `node_modules` are mostly links | delete |
| `trees/pack-r3` | `e4336598b`, packed; the needle's pictures ran on it | delete |
| `trees/pack-r2b` | `071c5df3b`, packed | delete |
| `trees/pack-r2` | the commit before it, packed. The sites' second builds ran on it; it differs by `MIGRATION.md` alone | delete |
| `trees/mkbabb-glass-ui-11.5.0.tgz` | round 1's pack, of `222fe6487`. Don't publish it | delete |
| `trees/packed.tgz` | an earlier pack of round 1's | delete |
| `trees/demo-base141` | 11.4.1's demo, for the captures and the motion readings | delete after the tag |
| `trees/site/value-431` (484 MB) | value.js built at its pin and on the pack, for the needle's pictures | delete after the tag |
| `trees/site/gaggle-1229b`, `trees/site/hassio-1229b` (about 560 MB) | the two sites built again at 17:55. Their readings are taken | **delete first** |
| `w/*/trees/*r4*` | the head's library, demo and witness pages | delete after the tag |
| `w/*/trees/*r3*`, `*r2*` | the same for `e4336598b` and `071c5df3b`, which the pixel readings compare | delete after the tag |
| `trees/.seat`, `trees/one.lock` | an empty folder a stopped run left, and the lock that replaced it | delete |
| `w/*/trees/*fin*`, `trees/px-fin` | the same for round 1's head, which the pixel reading compares with, and a link to it | delete after the tag |
| `w/*/trees/*p2a*`, `*p2b*`, `*head1*` (about 90 MB) and the builds each lane left (`trees/.stage` names them) | earlier builds; their readings are taken | delete |
| `trees/critic1`, `trees/critic2` (593 MB) and their `critic*` files | the critics' copies, not this seat's | theirs to delete |
| `trees/motion`, `trees/look`, `trees/vite-cache`, `trees/.msg`, `.row`, `.u`, `.cured.css`, `.stage`, `browser-files` | links, an empty folder, a cache and scratch | delete |
| `trees/t/node_modules`, `w/cures/node_modules` | links to 11.4.0's | delete the links |

**Deleted on 2026-12-29 at 14:38: twenty copies of the sites, each with its line in `DELETED.tsv`.** The disk went from 24 GB free to 35.

**Refused, and left where it is:** at about 02:29 the permission check refused the removal of one empty folder, `trees/look`. At about 14:40 it refused `trees/packed.tgz` and the `p2a`, `p2b` and `head1` builds, because the command named them through shell variables. At about 15:00 it refused `trees/site/value-431/node_modules` (341 MB). I tried none of them again.

**Round 3 deleted nothing.** At about 19:40 on 29 December the check refused `trees/site/hassio-1229b`, and refused the `p2a` and `p2b` builds under `w/upkeep`, `w/parts` and `w/a11y`. At about 02:30 on the 30th it refused a command that would have removed the empty `trees/.seat` and rewritten `tools/seat.sh`. The folder and that script are as they were; the queue now uses its own lock file, `trees/one.lock`. I tried none of them again.

**The disk ran low once in round 3.** The guard's low-disk flag stood from 20:43 to about 21:38 on the 29th. It refused one run of mine, parts' `rim` in Chromium, which passed 24 of 24 on the final head. I asked the main session and the five others then open to free finished trees of their own.

No server and no browser of this seat's is left running.
