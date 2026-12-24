# What this lane leaves on disk

| path | what it is | keep or delete |
| --- | --- | --- |
| `rows/`, `cure.patch`, `cure-on-lanes.patch`, `LANDING.md`, `CHANGELOG-MINOR.md`, `SITES.md`, `sites-census.txt` | the deliverable | keep |
| `page/` | the page of five questions; git ignores its `*.png` | keep until the owner has read it |
| `readings/`, `harness/` | the readings and what makes them | keep |
| `trees/w` | the one tree, with `dist/`, `dist-demo/` and the scenes' `witness/`. Tag `base` is 11.4.0, branch `master` the cure, branch `try` the cure over material-minor's and a11y-minor's patches | keep until the lane closes |
| `trees/out/{base4,cure4,cure5,merged5,merged6}` | the scenes read in round 3: 11.4.0, round 2's cure, this cure, and the merged tree before and after a11y-minor's last move | keep until the critic has read them |
| `trees/out/` the rest | earlier rounds' pages and two copies of `dist/`, about 32 MB in all; `harness/build.sh <label>` and `npm run build` make them again | delete at the lane's close; no lane tree was deleted, so nothing was logged |

Nothing was written to the main checkout outside this folder, to a branch, or to a site. No server or browser is left running.
