def sub(p,pairs):
    t=open(p).read()
    for a,b in pairs:
        assert t.count(a)==1,(p,t.count(a),a[:90])
        t=t.replace(a,b)
    open(p,'w').write(t)
sub('src/components/toggle-group/styles.css',[
('''the rim at 55%, and the words, 60%
       of the way from the page's ink to the tint so they stay legible on their own fill.''','''the rim at 55%, and the words,
       which keep the tint's hue and chroma and take its lightness no nearer the fill than
       0.45 in light and 0.80 in dark, so any tint reads 4.5:1 on its own fill.'''),
('''        --_on-ink: color-mix(
            in oklab,
            var(--toggle-tint, var(--foreground)) 60%,
            var(--foreground)
        );''','''        --_on-ink: oklch(from var(--toggle-tint, var(--foreground)) min(l, 0.45) c h);'''),
])
t=open('src/components/toggle-group/styles.css').read()
a='''    .toggle-group__item[data-state="on"]:hover'''
i=t.index(a)
t=t[:i]+'''    :where(.dark) .toggle-group__item[data-state="on"] {
        --_on-ink: oklch(from var(--toggle-tint, var(--foreground)) max(l, 0.8) c h);
    }

'''+t[i:]
open('src/components/toggle-group/styles.css','w').write(t)
sub('src/styles/tokens/dark-arm.css',[('--glass-plate-ceiling: 0.27;','--glass-plate-ceiling: 0.245;')])
sub('src/styles/glass/veil.css',[('(tokens/dark-arm.css, OKLab L 0.40)','(tokens/dark-arm.css, 0.245: OKLab L 0.37)')])
