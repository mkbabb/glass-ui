import re
T='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material/trees/mm/'
p=T+'src/styles/tokens/glass.css'; t=open(p).read()
names=['wash','quiet','resting','floating','overlay','chassis','dock','crown','dialog','sheet']
line=lambda n: re.search(r'^    '+re.escape(n)+r':[^\n]*;\n',t,re.M)[0]
body=''.join(line('--glass-veil-'+n) for n in names)+''.join(line('--glass-plate-'+n) for n in ['wash','quiet','resting','floating','overlay','chassis','dialog'])+line('--control-surface-bg-hover')
rule='''/* A DARK SECTION IN A LIGHT PAGE (`.dark` below the root: a deck's dock over a dark
   slide). It takes the dark ink and base from tokens/dark-arm.css, but a rung is
   arithmetic resolved where it is declared, so it would inherit the light page's alphas
   and paint the dark ink nearly solid. The same sums are declared again here, on that
   element. A dark page has them from its own root. */
:where(:root:not(.dark)) .dark {
'''+body+'}\n\n'
m='/* `--glass-fill-tinted` is the ONE per-instance data-hue plate'
assert t.count(m)==1; t=t.replace(m,rule+m); open(p,'w').write(t); print(rule)
