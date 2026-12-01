"""root.py: places round 8's section (tools/round8/root-section.md) in ROOT.md before "## Files", puts
its pointers into round 7's section, and adds round 8's files to "## Files". Every replacement asserts
how many times its old text occurs. Run from the record folder."""
import sys

p = "ROOT.md"
text = open(p).read()


def sub(old, new, count=1):
    global text
    n = text.count(old)
    if n != count:
        sys.exit(f"expected {count} of {old[:70]!r}, found {n}")
    text = text.replace(old, new)


section = open("tools/round8/root-section.md").read().rstrip("\n") + "\n\n"
sub("\n## Files\n", "\n" + section + "## Files\n")

sub("- daraksha and gaggle play no spring curve over another length.\n",
    "- ~~daraksha and gaggle play no spring curve over another length.~~ gaggle plays none. daraksha plays"
    " glass's world spring through its `--page-ease` over its own clocks, on twelve lines (round 8, F1:"
    " *Second challenge, round 8*).\n")

sub("and in any other view transition glass's default; the note says so.\n",
    "and in any other view transition glass's default; the note says so. (Round 8: each pill, with"
    " `TransportDock.vue:454` and the die, is named only while a scene swap runs, so glass's default never"
    " reaches them; and the scene swap's fades, delays and fold trades on `--vt-duration` double at 11.1.2:"
    " *Second challenge, round 8*, F2 and minor 1.)\n")

sub("and its release variant after phone-scroll's (`dialog/DialogContent.vue`, hunk 1).\n- The negative control",
    "and its release variant after phone-scroll's (`dialog/DialogContent.vue`, hunk 1). (Round 8: six"
    " hunks in four files; *Second challenge, round 8*, *The stack*.)\n- The negative control")

FILES = """
- `cure-11.1.2.patch` and `cure-release-11.1.2.patch` are round 8's: `tools/round8/cure-r8.patch` and `tools/round8/cure-release-r8.patch`, the same bytes.
- `tools/round8/trees.sh`: round 8's trees (`r8-base`, `r8-cure`, `r8-rel`, `r8-relc`), with round 7's patch and variant applied and logged. `tools/round8/cut.sh <base> <cure> <index.git> <out.patch>`: cuts a patch from two plain trees through a bare index of its own, re-applies it to a fresh copy of the base, and compares the copy with the cure tree.
- `tools/round8/sweep.py <glass-tree> <repo> [<ref>]`: every line that reads a glass spring curve or clock, through glass's aliases and the site's own at any depth (`readings/sweep-*.txt`, atlas's at both refs).
- `tools/round8/fit.py <base> <cure>`: the cascade's columns, engine-free (`readings/fit-columns.md`). `tools/round8/fold_trade.py <base> <cure>`: keyframes' fold trade against its glide (`readings/fold-trade.md`). `readings/fit-daraksha.md` and `curves-dock.md`: the round-7 critic's `fit_daraksha.py` and `curves.py` on this round's trees.
- `tools/round8/probe.mjs <engine> <out> [trees]`: the cascade's column variant in the browser, on the slim page's fourier dock page; one browser per run, a context per tree, each closed in `finally` (`readings/probe-chromium.json`, `probe-webkit.json`, their logs, and `tables.md` from `tools/round8/tables.py`).
- `tools/round8/stack.sh <patch>`: round 7's stack check with the landing order and its forced step (`readings/stack.txt`, `stack-force-repin-leave-rel.log`, `lane-hashes.txt`; the 29 November run `stack-1129.txt`, `lane-hashes-1129.txt`). `tools/round8/units.sh <tree> <out>`: the unit files and the typecheck (`readings/units-*.txt`). `tools/round8/suite.sh <tree>...`: the whole suite (`readings/suite-r8-*.txt`).
- `tools/round8/notes.py` and `notes2.py`: this round's edits to `SITES.md` and `STUDY.md` (`readings/notes-sites.diff`, `notes-study.diff`, `notes2.diff`). `tools/round8/root.py` and `root-section.md`: this section and its pointers.
- `readings/atlas-readers-*.txt`: atlas's script readers of glass's clocks at 0adfdff and 13f7c6e.
- `trees/r8-base`, `r8-cure`, `r8-cure-v`, `r8-rel`, `r8-relc`, `r8-relc-v`, `r8-ship` and `r8-lo` (14 to 18 MB each), and the bare indexes `trees/r8-idx.git`, `r8-index.git`, `r8-ix1.git`, `r8-ix3.git` and `r8-ix4.git` (up to 11 MB): their readings are taken, but this session's permission check refused their removal on 1 December, so they are still on disk for the owner or a later seat to delete, with round 7's `trees/r7-*` and the round-7 critic's `trees/c9-*`. Each tree holds only a `node_modules` link into the main checkout. Nothing was deleted this round, so `~/.dev-logs/disk-reclaim/DELETED.tsv` has no line from it.

From round 8 on, the trees are `r8-base` (the archive), `r8-cure` (this patch), `r8-rel` (release/11.1.2's head) and `r8-ship` (`r8-rel` with phone-scroll's `cure.patch` and this patch's variant), each built by `tools/root/slim/build.sh trees/<tree>`. The browser runs are `guarded -- node tools/round8/probe.mjs chromium tools/round8/readings/probe-chromium.json r8-base,r8-cure,r8-ship` and `guarded --exclusive webkit -- node tools/round8/probe.mjs webkit tools/round8/readings/probe-webkit.json r8-base,r8-cure,r8-ship`. For the stack, `CUREREL=tools/round8/cure-release-r8.patch bash tools/round8/stack.sh tools/round8/cure-r8.patch`.
"""
text = text.rstrip("\n") + "\n" + FILES
open(p, "w").write(text)
print("ROOT placed")
