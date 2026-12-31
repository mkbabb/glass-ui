# What the approved motion study already settled (2026-12-31 06:09, from the orchestrator)

Every seat of this lane reads this before DESIGN.md, and the design says how it stands to each line. The study is `docs/tranches/BM/` (BM.md, `waves/BM-6.md`, `study/`), approved by the owner on 23 November. Do not study its article again.

- **Shipped in 11.4.0** (CHANGELOG on release/11.5.0, about lines 915 to 960 and 1127 to 1135): springs as single `cubic-bezier()` curves Safari's compositor takes, and `playSpring`; a menu or Select that shows its first row on its first frame and grows from there by a clip; a Dialog with `origin` that grows from its opener. Shipped in 11.2.0: ExpandableContainer's `origin`, out and back. `_shared/overlay/origin.ts` is the rule both read. Start from these; add no second mechanism beside them.
- **One choice is reversed.** 11.4.0 took away a Dialog's travel back to its opener (it fades where it stands, by the study's choice). The owner's words of 31 December ask for the return. The later words win: a Dialog that grew from a press goes back into it. Say so in the changelog line.
- **One rule stands in the way.** `originFrame` scales the surface, words and all. The new law is that words are never stretched. Say how each part meets it, and what it costs in Safari, where `clip-path` runs on the page's thread.
- What is new in his words: the pressed glass itself becomes the panel, in every part, and goes back.

## A site already does it (2026-12-31 06:10)

Gaggle's record popup grows from the card or row that was pressed and goes back into it. Read, change nothing, and never load its live site: `/Users/mkbabb/Programming/gaggle-site/.worktrees/misses/dashboard/src/report/motion/grow.ts` (the growth, with its ghosts), `morph.ts` beside it (a plate whose height travels on transform and opacity alone: a top cap that stands, a middle band scaled with no corners in it, a foot that rides; it replaced an animated `clip-path` for the reason above), and `../page/popup.ts`. That is one answer to "words are never stretched, and Safari's compositor carries it": the design says whether it takes it, and why. The shared piece must be able to replace both files; the critic reads that against gaggle's own calls.

## The first site that will take it (2026-12-31 06:13)

`~/.dev-logs/constellation-1231/sheets/school-grades.md` (local, never commit its text) lists every press on /school-grades that opens something: Find, Filters, the Menu, Notes, the pickers, About. Each opens through a small wrapper the shared piece can replace. Read the design against that list. Other sites' sheets land in the same folder.
