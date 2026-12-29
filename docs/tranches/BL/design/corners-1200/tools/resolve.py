"""resolve.py <tree>: the four files that conflict when this lane is merged over paths-1200, names-1200 and scroll-1200."""
import re, sys
T = sys.argv[1] + "/"
C = re.compile(r"<<<<<<< .*?\n(.*?)=======\n(.*?)>>>>>>> .*?\n", re.S)
def fix(f, pick):
    s = C.sub(pick, open(T + f).read()); assert "<<<<" not in s; open(T + f, "w").write(s)
fix("src/components/tabs/SegmentedTabs.vue", lambda m: "")                 # scroll drops the motion attribute, this lane the shape
fix("src/styles/glass.css", lambda m: m[1])                                # paths moved the Chip's sheet to its folder
fix("src/styles/tokens/manifest.ts", lambda m: m[2].replace(', "--focus-ring-shadow"', ""))  # names drops the ring's shadow
fix("vite.utility-emit.ts", lambda m: m[1])                                # paths rewrote the file
p = T + "vite.utility-emit.ts"; s = open(p).read().replace("rounded-panel", "rounded-surface"); open(p, "w").write(s)
# paths-1200 as of 10:09:54: the Chip's faces beside each size, the toast's destructive rules in its sheet
fix("src/components/chip/chipVariants.ts", lambda m: re.sub(r"text-(micro|base)\b", r"text-\1 font-sans", m[2]).replace(
    "/* An icon Chip takes its box and type from here, never SIZE's padding: joined, SIZE's\n * inline padding outlasted the icon shape's `p-0` and squeezed the glyph. The box is\n * square, and widens for a remove button. */",
    "/* An icon Chip's box is square, and widens for a remove button. */"))
fix("src/components/toast/ToastAction.vue", lambda m: m[1].replace("rounded-button", "rounded-control"))
# its new test took --radius-button as its example of a name a site sets
p = T + "tests/styles/utility-layer.test.ts"; s = open(p).read().replace("--radius-button", "--radius-media"); open(p, "w").write(s)
# the Chip's own test reads its sheet where paths-1200 keeps it
p = T + "tests/components/chip.contract.test.ts"; s = open(p).read().replace("src/styles/glass/glass-chip.css", "src/components/chip/glass-chip.css"); open(p, "w").write(s)
