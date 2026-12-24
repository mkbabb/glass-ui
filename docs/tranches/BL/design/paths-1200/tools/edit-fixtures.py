import re
for p,up in [('tests/components/presentations/harness.ts','../../../'),('tests/components/_shared/shadow-root.browser.test.ts','../../../'),('tests/components/sheet/sheet-flip.browser.test.ts','../../../'),('tests/components/custom/constellation/constellation-rerender.browser.test.ts','../../../../'),('tests/components/custom/dock/dock-host.browser.test.ts','../../../../')]:
    s=open(p).read(); assert 'plugins: [tailwindcss(), vue()]' in s
    s=s.replace('plugins: [tailwindcss(), vue()]','plugins: [tailwindcss(), vue(), ...partSheets()]')
    m=list(re.finditer(r'^import [^;]+;\n',s,re.M))[-1]; s=s[:m.end()]+f'import {{ partSheets }} from "{up}vite.part-sheets";\n'+s[m.end():]
    open(p,'w').write(s)
for p in ['presentations/presentations','_shared/shadow-root','sheet/sheet-flip','custom/constellation/constellation-rerender','custom/dock/dock-host']:
    p=f'tests/components/{p}.fixture.css'; s=open(p).read()
    s=s.replace('@import "tw-animate-css";\n','').replace('Tailwind and tw-animate-css, the\n   overlay','Tailwind, the overlay')
    s=s.replace('Tailwind and tw-animate-css,\n   the','Tailwind, the').replace('Tailwind and tw-animate-css, the','Tailwind, the').replace('Tailwind and\n   tw-animate-css, the','Tailwind, the'); assert 'tw-' not in s; open(p,'w').write(s)
