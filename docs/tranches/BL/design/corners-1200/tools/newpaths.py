"""newpaths.py <tree> [lane]: settles the merge of a newer paths-1200 cut under names-1200 and scroll-1200 (diff3 markers). Each conflict keeps
the lanes' side, with paths-1200's layer name; the Configurator's two root tokens went to tokens/sizing-config.css, so only the
@property that names-1200 added stays in its sheet. Every other `@layer components` of the sources outside the dock takes the name too."""
import pathlib, re, sys
t = pathlib.Path(sys.argv[1]); n = 0
SIDE = 2 if sys.argv[2:] == ["lane"] else 1 # `lane`: this lane merged over the lanes ahead, whose side is the second
C = re.compile(r"<<<<<<< [^\n]*\n(.*?)\|\|\|\|\|\|\| [^\n]*\n.*?=======\n(.*?)>>>>>>> [^\n]*\n", re.S)
for f in (t / "src").rglob("*"):
    if not f.is_file() or f.suffix not in (".css", ".vue", ".ts") or "/components/dock/" in str(f): continue
    s = o = f.read_text(errors="surrogateescape")
    def pick(m):
        a = m[SIDE]
        if f.name == "styles.css" and "configurator" in str(f): a = re.sub(r"/\* The ONE section-vs-chrome.*?\n}\n\n?", "", a, flags=re.S)
        return a
    s = C.sub(pick, s)
    if f.suffix in (".css", ".vue"): s = re.sub(r"(?m)^(\s*@layer components)( \{)", r"\1.glass\2", s)
    if s != o: f.write_text(s, errors="surrogateescape"); n += 1; print("settled", f.relative_to(t))
