"""1-paths.py: paths-1200 over release/11.5.0. The part keeps the minor's rule and takes the lane's layer, sheet and class form."""
import json
from settle import *
# The two files where the lane's records and the minor's stand one over the other.
fix("MIGRATION.md", rboth)
fix("README.md", none)                      # neither side's: 11.5.0 dropped the chassis line, this lane the sidebar's
fix("package.json", lambda o, b, t: '        "perf:count": "node scripts/perf/count.mjs",\n')  # the minor's script; the lane ends `prepare`
B, O, N = (json.loads(show(r, "scripts/data/payload.json")) for r in ("refs/corners-tags/base", "r1150", "6878fcd"))
# A bound is the lane's, with what the minor moved it by, until the last stage sets them all.
def merge(b, o, n):
    if isinstance(n, dict): return {k: merge((b or {}).get(k) if isinstance(b, dict) else None, (o or {}).get(k) if isinstance(o, dict) else None, v) for k, v in n.items()}
    return n + o - b if all(isinstance(x, int) for x in (b, o, n)) else n
(T / "scripts/data/payload.json").write_text(json.dumps(merge(B, O, N), indent=4 if "\n    \"" in show("6878fcd", "scripts/data/payload.json") else 2) + "\n")
# The menu's rows live in the menu's sheet now, so the minor's three changes to them go there.
HEAD = """/* A row also wears `.interactive-item` (utilities/base.css), whose sheet may load before or
   after this one. Where the two set one property, this file writes the row's class twice. */

"""
fix("src/components/_shared/menu/menu.css",
    lambda o, b, t: HEAD + o.split("\n\n", 1)[1],
    lambda o, b, t: o + t.split("\n", 1)[1])
fix("src/styles/glass/overlay-plate.css", none)
edit("src/components/_shared/menu/rows.css",
     ("padding-block: 0.375rem;\n        padding-inline: 0.5rem;\n        cursor", "padding-block: 0.25rem;\n        padding-inline: 0.5rem;\n        cursor"),
     ("font-weight: 600;", "font-weight: 400;"),
     ("    .menu__sub-chevron {\n", "    .menu__sub-chevron:dir(rtl) {\n        scale: -1 1;\n    }\n\n    .menu__sub-chevron {\n"))
# The Chip: the minor's `text-body` names its face and is the size; `select-none` is where the minor put it.
fix("src/components/chip/chipVariants.ts",
    sub(ours, (" font-sans", "")),
    lambda o, b, t: o.replace(" disabled:cursor-not-allowed", "") + t.split("\n", 1)[1].replace("`text-caption` and `text-small`\n * carry", "`text-caption`, `text-small`\n * and `text-body` carry"),
    ours, ours)
fix("src/components/configurator/ConfiguratorLayer.vue", lambda o, b, t: o.split("\n", 1)[1])
# The Select's value lines: two utilities for one property, so the pair is a rule of the Select's sheet.
fix("src/components/select/SelectTrigger.vue", sub(ours, ("flex cursor-pointer", "flex not-disabled:cursor-pointer"), ("                VALUE_LINES,\n", "")))
edit("src/components/select/SelectTrigger.vue", ("""/* One line at the shipped sizes; past a 30px line, text a reader has enlarged, the value
 * takes the lines it needs. An engine without unit division keeps the one line. */
const VALUE_LINES =
    "[&>span]:line-clamp-1 [&>span]:[-webkit-line-clamp:calc(1_+_9_*_clamp(0,_(1lh_-_30px)/1px,_1))]";

""", ""))
(T / "src/components/select/styles.css").write_text("""/* The Select's own rules, over the shared field (glass/control-surfaces.css). */
@layer components.glass {
    /* The value takes one line at the shipped sizes. Past a 30px line, which is text a reader
       has enlarged, it takes the lines it needs. An engine without unit division keeps the
       one line. */
    [data-slot="select-trigger"] > span {
        display: -webkit-box;
        overflow: hidden;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;

        @supports (-webkit-line-clamp: calc(1 + (1lh - 30px) / 1px)) {
            -webkit-line-clamp: calc(1 + 9 * clamp(0, (1lh - 30px) / 1px, 1));
        }
    }
}
""")
edit("scripts/lib/part-sheets.mjs", ("    select: [],\n", ""), ('    "sortable-list": ["sortable-list/styles.css"],\n', '    select: ["select/styles.css"],\n    "sortable-list": ["sortable-list/styles.css"],\n'))
# The Table: the inset reads from the end side, so the minor's `pe-0` is the variable, and the head turns with the page.
fix("src/components/table/TableCell.vue", theirs)
fix("src/components/table/TableHead.vue", sub(theirs, ("text-muted-foreground ", "text-muted-foreground-strong ")))
edit("src/components/table/styles.css", ("A head's text starts at the left, where the browser centres it", "A head's text starts at its line's start, where the browser centres it"),
     ("        text-align: left;", "        text-align: start;"), ("            text-align: right;", "            text-align: end;"))
fix("src/components/toast/ToastAction.vue", sub(theirs, ("h-[calc(2rem*var(--ui-scale))]", "h-[calc(--spacing(8)*var(--ui-scale))]")))
fix("tests/components/easing.contract.test.ts", sub(ours, ('"duration-0"', '"motion-safe:duration-0"')))
fix("vite.iter.config.ts", lambda o, b, t: t + 'import { baseSize } from "./vite.base-size";\n')
fix("vite.style-assets.ts", sub(theirs, ("                minifyStyleAssets(distStyles);", "                baseSizeStyleAssets(distStyles);\n                minifyStyleAssets(distStyles);")))
fix("vite.utility-emit.ts", theirs)         # the spacing step is a theme value the foundation names, with its default behind it
left()
