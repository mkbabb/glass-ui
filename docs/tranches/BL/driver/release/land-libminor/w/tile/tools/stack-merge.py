"""stack-merge.py <tree>: settles the two earlier lanes' own overlaps in the stacked tree, for the witness only: both sides kept, save three named blocks."""
import re, subprocess, sys
T = sys.argv[1]
files = subprocess.run(["git", "-C", T, "grep", "-ln", "^<<<<<<<"], capture_output=True, text=True).stdout.split()
def pick(m):
    a, b = m.group(1), m.group(2)
    if "NumberFieldRoot" in a: return 'import { NumberFieldRoot, useForwardProps } from "reka-ui";\n' + b.split("\n", 1)[1]
    if "provide(numberFieldContextKey" in a: return a.split("provide(")[0] + b.replace("size, hold", "size, name, hold")
    if "font-semibold" in a: return b
    return a + b
for f in files:
    s = open(f"{T}/{f}").read()
    s = re.sub(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", pick, s, flags=re.S)
    open(f"{T}/{f}", "w").write(s); print("settled", f)
