
### M4. The budget

(`logs/m14m/codelines.txt`, `names.txt`, `names-plant.txt`, `g16-tip.json`; v11.3.1's G-16 is the thirteenth's read of the same tag, `logs/m13m/g16-v1131.json`.)

| | code lines (`src/components/dock`, `s8/codelines.mjs`) | G-16 (gzip 6) | names (`m14/names14.mjs`) |
|---|---|---|---|
| v11.1.0 | 4,741 (the bound) | 104,297 (the bound) | 80 |
| v11.3.1 | 6,893 | 116,663 | 85 |
| the thirteenth tip `d344b45af` | 6,658 | 112,804 | 80 |
| **`ae083394b`** | **6,667: 1,926 over the bound, 226 under v11.3.1** | **113,023: 8,726 over, 3,640 under v11.3.1** | **80** |

- The fourteenth's own change is +9 lines on the thirteenth tip, inside RULINGS-13's projection (6,661 to 6,696), part S's counts. G-16's entry is 32,391 B and its union closure 71,360 (v11.3.1's 80,255).
- Names: 80 by RU-63's method as RU-425 restates it (SURFACE.md's eleven, the site-set inputs and every `data-*` the dock README documents: `data-morphing`, `data-anchor`, `data-capsule`, `data-glass-dock-seat`). The bound is "fewer than 80" (ORCH-LINES-13 item 2), so the line is one over; part S found no counted name that can go without dropping a site's use (S7), so it goes to the owner with question 26. The plant (a README line documenting `data-dock-lines`) reads 81. Written and not counted on the tip: `data-run`, `data-persistent`, `data-summary`, `data-run-whole`, `data-run-fits`, `data-dock-lines`, `data-dock-leaving`, `data-press-race`, `data-dock-press-origin`. The kept additions' site lines are the step-10 seat's grep (RU-426); this part did not grep the sites.

### M6. The pack

`m14m/pack14m.sh` (18:24 on 21 December): `npm pack` of the library built from `.s13-tree` at `ae083394b` (npm's `prepare` built `dist/` under the guard; the tree checked equal to the tip before). **`/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.cache/glass-ui-dock14.tgz`: 1,202,418 bytes**, 948 files, sha256 `4df1eaa7db5617fa4ed8b1d673beb3cd4f9425b6e23a6f5ae6c2713397ddef38`, its `package.json` `@mkbabb/glass-ui` at 11.3.1 (the branch's version; the release takes its number when it ships). It is the build this part measured, for value.js's budget run.
