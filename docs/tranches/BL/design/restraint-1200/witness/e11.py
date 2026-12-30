from ed import *
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/"
p=T+"MIGRATION.md"; s=open(p).read()
m=open(R+"MIGRATION-12.0.0.md").read().rstrip()+"\n\n"
i=s.index("## 12.0.0"); 
for a,b in (("### The press, the hover and the light","### Fields and editors"),):
    j=s.find(a,i); k=s.index("### Fields and editors",i)
    if 0<j<k: s=s[:j]+s[k:]; k=s.index("### Fields and editors",i)
    s=s[:k]+m+s[k:]
s=s.replace("""registered. To react to a press, read the Button's `:active` state, and list what your
  `:active` rule changes in that element's `transition`, so the press eases in. The property
  also ran while Enter was held; a browser sets `:active` for a pointer and the space bar and
  not for Enter, so a press by that key no longer reaches your rule:
""","""registered. To react to a press, read the Button's `data-press`, which a pointer, the space
  bar and Enter all set, and list what your rule changes in that element's `transition`, so the
  press eases in:
""").replace("  .mine:active > * { --press: 1; }\n","  .mine[data-press] > * { --press: 1; }\n")
tb="| `--z-index-fullscreen` | 150, or `var(--z-modal)` |\n"
if "| `scale-on-hover` | a `:hover` fill" not in s: s=s.replace(tb,tb+"| `scale-on-hover` | a `:hover` fill (_The press, the hover and the light_) |\n",1)
open(p,"w").write(s)
p=T+"CHANGELOG.md"; s=open(p).read()
c=open(R+"CHANGELOG-12.0.0.md").read().rstrip()+"\n\n"
i=s.index("## 12.0.0"); j=s.find("### The press, the hover and the light",i); k=s.index("### Names that did nothing",i)
if 0<j<k: s=s[:j]+s[k:]; k=s.index("### Names that did nothing",i)
s=s[:k]+c+s[k:]
s=s.replace("""- **A Button's press writes no custom property.** It draws the scale and the `:active` tone it
  drew before.
""","""- **A Button's press writes no custom property.** It shows in the Button's fill.
""")
open(p,"w").write(s)
