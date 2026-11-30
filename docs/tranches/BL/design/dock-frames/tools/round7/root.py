"""root.py: round 7's edits to ROOT.md. It places `root-section.md` before "## Files", puts a
pointer into each earlier passage the round changes, and adds the round's files. Each edit asserts
its old text stands once, so a second run stops before writing. The section was edited in ROOT
after it was placed (the release head moved); `root-section.md` is copied back from ROOT as it
stands, and the Files lines below are the ones first placed."""
import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(os.path.dirname(os.path.dirname(HERE)), "ROOT.md")

EDITS = [
    # Round 1, item 6.
    (
        "A transition that replays a spring on its own clock moves as before until its end, where it no longer steps. A bezier,",
        "A transition that replays a spring on its own clock moves as before until its end, where it no longer steps. (Round 7: a spring curve played over any other length now runs its spring faster, by its row's factor; *Second challenge, round 7*, E1.) A bezier,",
    ),
    # Round 3, M2's kept bullet.
    (
        "- **Kept.** `deck/styles/turn.css:99`, the visibility delay that is the turn spring's own end; `sortable-list/styles.css:226`, a spring curve on an exit clock, as on v11.1.1. Outside this ruling: `turn.css:174`, the flat-push arm, plays the world curve on the panel clock, as on v11.1.1.",
        "- **Kept.** `deck/styles/turn.css:99`, the visibility delay that is the turn spring's own end. ~~`sortable-list/styles.css:226`, a spring curve on an exit clock, as on v11.1.1. Outside this ruling: `turn.css:174`, the flat-push arm, plays the world curve on the panel clock, as on v11.1.1.~~ (Corrected in round 7. On v11.1.1 the press exit clock was also the press curve's own length; on this patch the curve runs to its horizon, 0.28 s, so over the 0.12 s exit clock the ghost's fade ran the press spring 2.33 times as fast. By the orchestrator's ruling on item 6 the fade now plays the press spring on its own clock, and the flat push the world spring on its own: *Second challenge, round 7*, E1.)",
    ),
    # Round 5, the rule under the list over 0.4.
    (
        "Every step over 0.4 on this patch, listed above, is the step across one frame of 31 ms or more:",
        "Every step over 0.4 on this patch, listed above, is the step across one frame of 31 ms or more (round 7: of about 29 ms or more, since the round-6 critic read one step of 0.434 across 29 ms in WebKit; *Second challenge, round 7*, minor 2):",
    ),
    # Round 5, the critic's minor 3.
    (
        "`deck/styles/turn.css` now plays the world curve over `calc(var(--duration-slow) * var(--motion-tempo))`, 0.45 s, the clock the panel row had at v11.1.1. No consumer uses the deck turn. |",
        "`deck/styles/turn.css` now plays the world curve over `calc(var(--duration-slow) * var(--motion-tempo))`, 0.45 s, the clock the panel row had at v11.1.1. No consumer uses the deck turn. (Round 7: the push plays the world spring on its own clock, 0.72 s, by the ruling on item 6; *Second challenge, round 7*, E1.) |",
    ),
    # Round 6, D2's quote.
    (
        "The scope's \"where 11.1.1 took 1.5 s\" reads 1262 to 1300 ms in both runs of both engines.",
        "The scope's \"where 11.1.1 took 1.5 s\" reads 1262 to 1300 ms in both runs of both engines. (Round 7 restates the quote: \"about one of the page's frames\", and 1.26 to 1.31 s, the round-6 critic's WebKit run reading up to 1309 ms; *Second challenge, round 7*, minor 1 and *The release train*.)",
    ),
    # Round 6, minor 2.
    (
        "Every step over 0.4 in either run crosses a frame of 31 ms or more, so the rule under the list holds. The notes now give 0.29 to 0.42 in Chromium. |",
        "Every step over 0.4 in either run crosses a frame of 31 ms or more, so the rule under the list holds. The notes now give 0.29 to 0.42 in Chromium. (Round 7: the round-6 critic's run reads 0.29 to 0.46 in Chromium and 0.29 to 0.49 in WebKit, and one step of 0.434 across a 29 ms frame; the notes and the rule take both, *Second challenge, round 7*, minor 2.) |",
    ),
    # Round 6, the phone-scroll line.
    (
        "> From 11.1.2 a Dialog or a Sheet leaves the page on the frame after its exit's last, once its end has shown, so an exit ends one frame later than its own clock gives. On a page painting every 80 ms that frame is 80 ms: a Dialog closed there leaves 550 to 559 ms after its close and a side Sheet 708 to 716 ms in Chromium (560 to 572 and 723 to 733 ms in WebKit).\n\n### The stack\n\n`tools/round6/stack.sh",
        "> From 11.1.2 a Dialog or a Sheet leaves the page on the frame after its exit's last, once its end has shown, so an exit ends one frame later than its own clock gives. On a page painting every 80 ms that frame is 80 ms: a Dialog closed there leaves 550 to 559 ms after its close and a side Sheet 708 to 716 ms in Chromium (560 to 572 and 723 to 733 ms in WebKit).\n\n(Round 7 gives this line with the three runs' ranges: *Second challenge, round 7*, *The release train*.)\n\n### The stack\n\n`tools/round6/stack.sh",
    ),
]

FILES_ADD = """
- `tools/round7/cure-r7.patch`: this round's patch as built, the same bytes as `cure-11.1.2.patch`. Each earlier round's `cure-rN.patch` is the patch `cure-11.1.2.patch` was in that round. `tools/round7/r7-cure-apply-r6.log`, `r7-cure-apply.log`, `r7-ship-ps.log` and `r7-ship-cure.log`: the trees' apply logs.
- `tools/round7/sweep.py <root> [<dir>...]`: every place in glass's code that plays a spring curve, through its aliases, with its length (`readings/sweep.txt`). `tools/round7/sites.py <repo> <ref>`: the same at a consumer's ref, by `git grep`.
- `tools/round7/fit.py <base> <cure> [sites]`: each line's two cures fitted engine-free against its v11.1.1 curve (`readings/fit-glass.md`, `fit-sites.md`).
- `tools/round7/probe.mjs <engine> <out> [trees] [cells]`: the `ghost`, `vt`, `turn` and `cascade` cells, on `tools/round7/mounts/r7-sort.vue` (the ghost) and `r7-turn.vue` (the turn), the view transition's rule and the cascade written into the slim page's fourier dock page, which loads glass's styles; one browser per run and a context per tree and cell, closed in `finally`. `tools/round7/tables.py` prints `readings/tables.md`.
- `tools/round7/stack.sh <patch>`: round 6's stack check on this round's trees (`readings/stack.txt`, `lane-hashes.txt`). `tools/round7/units.sh <tree> <out>`: the unit files and the typecheck (`readings/units-base.txt`, `units-cure.txt`, `units-ship.txt`).
- `tools/round7/notes.py`: this round's edits to `SITES.md` and `STUDY.md`. `tools/round7/root.py` and `root-section.md`: this section and its pointers.
- `tools/round7/readings/`: `probe-chromium.json`, `probe-webkit.json` and their logs (`log-probe-*.txt`), and the files above. `tools/round7/build.txt`: the three trees' builds.
- `trees/r7-base`, `r7-cure`, `r7-rel` and `r7-ship` (14 to 18 MB each), `trees/r7-index.git`, the bare index the patch is cut from, and `trees/r7-v`, the scratch copy of the re-cut patch's apply check: their readings are taken, but this session's permission check refused the removal of a directory late in the round, so they are still on disk for the owner or a later seat to delete; each holds only a `node_modules` link into the main checkout. `trees/r7-chk`, an earlier scratch copy, was removed and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`, and the stack check's scratch copy `trees/r7-x` by each pass.

From round 7 on, the trees are `r7-base` (the archive), `r7-cure` (this patch), `r7-rel` (release/11.1.2's head) and `r7-ship` (`r7-rel` with phone-scroll's `cure.patch` and this patch), each built by `tools/root/slim/build.sh trees/<tree>`. The browser runs are `guarded -- node tools/round7/probe.mjs chromium tools/round7/readings/probe-chromium.json r7-base,r7-cure,r7-ship` and `guarded --exclusive webkit -- node tools/round7/probe.mjs webkit tools/round7/readings/probe-webkit.json r7-base,r7-cure,r7-ship`. For the stack, `bash tools/round7/stack.sh cure-11.1.2.patch`.
"""


def main():
    text = open(ROOT).read()
    for old, new in EDITS:
        n = text.count(old)
        if n != 1:
            sys.exit(f"expected 1 of {old[:80]!r}, found {n}")
        text = text.replace(old, new)
    section = open(os.path.join(HERE, "root-section.md")).read().rstrip("\n") + "\n\n"
    anchor = "## Files\n"
    if text.count(anchor) != 1 or "## Second challenge, round 7" in text:
        sys.exit("ROOT.md: Files anchor missing, or round 7 already placed")
    text = text.replace(anchor, section + anchor)
    text = text.rstrip("\n") + "\n" + FILES_ADD
    open(ROOT, "w").write(text)
    print("ROOT.md written")


main()
