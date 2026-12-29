"""layer.py <tree>: every rule of glass's that says `@layer components` says `components.glass`; the dock's files keep theirs."""
import pathlib, re, sys
T = pathlib.Path(sys.argv[1])
for p in [*T.glob("src/**/*.css"), *T.glob("src/**/*.vue")]:
    if "src/components/dock/" in str(p): continue
    s = p.read_text(); t = re.sub(r"@layer components(\s*\{)", r"@layer components.glass\1", s)
    if t != s: p.write_text(t)
