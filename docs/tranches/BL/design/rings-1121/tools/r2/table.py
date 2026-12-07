# table.py: LANDING's row table from rows/*.patch (diffstat and the sha256's first 16 hex digits), with each row's state
# and stack as given below.
import glob, hashlib, os, re
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121"
STATE = {
    "137": ("in review: B1 cured (the selection mark is off the outline)", "alone"),
    "138": ("ready (comment trued, N5)", "on 137"),
    "140": ("ready (a test comment trued)", "on 137 and 138"),
    "139": ("ready, unchanged", "alone"),
    "141": ("ready (S2: the ink from the firm plate's seat)", "alone"),
    "142": ("in review: B4 cured (the thumb tweens)", "alone"),
    "143": ("ready (S3: the comments say the Chip draws no border)", "alone"),
    "144": ("in review: B5 cured (an on toggle answers hover and press)", "alone"),
    "147": ("in review: S1 cured, and a host fill steps (rider 10)", "alone"),
    "145": ("in review: N3 cured, S6 cured", "on 144"),
    "235": ("ready, unchanged", "on 137, 138 and 139"),
    "236": ("in review: B2 and B3 cured (every ring, Reduce Motion included)", "on 137, 138, 140, 139, 142, 144 and 235"),
}
for p in sorted(glob.glob(f"{L}/rows/*.patch")):
    n = os.path.basename(p)
    row = n.split("-")[1]
    h = hashlib.sha256(open(p, "rb").read()).hexdigest()
    stat = next(l for l in open(p).read().splitlines() if re.match(r" \d+ files? changed", l)).strip()
    stat = re.sub(r" insertions?\(\+\)", " +", re.sub(r" deletions?\(-\)", " -", stat)).replace(" files changed", " files").replace(" file changed", " file")
    st, sk = STATE[row]
    print(f"| {row} | {st} | {sk} | `rows/{n}` | {stat} | `{h[:16]}` |")
