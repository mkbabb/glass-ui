# What this landing leaves on disk

| path | what it is | keep or delete |
| --- | --- | --- |
| `LANDING.md`, `readings/`, `captures/`, `tools/`, `texts/rows.txt` | the record, the readings, the owner's pictures, the scripts and the commits' words | keep |
| `w/<lane>/` without its builds | each lane's witnesses, copied so that they read this tree, and `w/cures`, this landing's own | keep for part 2 |
| `trees/t` | the one scratch tree: 11.4.1 without `docs/`, with every row on its branch `land` | part 2 can build in it; delete after the cut |
| `trees/demo-base141` | 11.4.1's demo, for the captures and the Buttons' colours | delete after the cut |
| `w/*/trees/*head1*`, `w/material/witness/builds/head1` | the head's library, demo and witness pages | keep for part 2, then delete |
| 23 more builds, 117 MB, named in `trees/.stage` | the pages as each lane left the branch; their readings are taken | **delete first** |
| `trees/critic1`, `trees/critic1-*` | the round 1 critic's copy (32 MB) and its scripts, whose deletion the permission check refused | delete |
| `trees/.msg`, `.row`, `.u`, `.cured.css`, `.stage` | scratch of the scripts | delete |
| `trees/t/node_modules`, `w/cures/node_modules` | links to 11.4.0's | delete |

The permission check refused the deletion of the 23 stage builds at about 08:53, since the command named them through a variable. I did not try another way. Nothing of this folder has been deleted but one empty scratch page in `trees/t`, so `DELETED.tsv` has no line from this seat.

Round 2 built nothing and deleted nothing. It read the head's builds (`*head1*`), and added a cell to `w/cures/cures.mjs`, two flags to `w/parts/witness/routes.mjs` and seven chunks to `tools/wk2.sh`.

Nothing outside this folder was written, but for the commits on `release/11.5.0`. No server or browser is left running.
