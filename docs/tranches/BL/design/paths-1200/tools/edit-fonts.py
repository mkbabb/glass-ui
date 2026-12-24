import re
p='src/styles/typography/scale.css'; s=open(p).read()
a=s.index('/* The payload-bearing "Plus Jakarta Sans" faces'); b=s.index('/* ═══',a)
def face(name,srcs,adj,asc,desc,w=None,gap=True):
    return f'''@font-face {{
    font-family: "Plus Jakarta Sans Fallback {name}";
{f"    font-weight: {w};{chr(10)}" if w else ""}    src: {", ".join(f'local("{x}")' for x in srcs)};
    size-adjust: {adj}%;
    ascent-override: {asc}%;
    descent-override: {desc}%;
    line-gap-override: 0%;
}}
'''
new='''/* The "Plus Jakarta Sans" files are declared in `fonts.css`
   (`@mkbabb/glass-ui/styles/fonts`). These stand in until they arrive, each a face the
   reader's machine has, scaled so a line of Latin text is as long as the brand face sets
   it. Each has a name of its own, and `--font-stack-text` lists them in this order, so a
   machine takes the first it has: faces that share a name and a weight replace one another.

   SF and Arial are solved by scripts/fonts/calibrate-fallback.mjs, within 1% of the brand
   face on its text line and its heading line. Segoe UI's and Roboto's numbers are
   Capsize's, from the average width of Latin text, and are not measured. */
'''+face('SF',["System Font","-apple-system","SFPro-Regular"],'112.1110','92.5868','19.8018','200 500')\
+face('SF',["System Font","-apple-system","SFPro-Bold"],'106.4411','97.5187','20.8566','600 800')\
+face('Segoe',["Segoe UI","SegoeUI"],'105.5577','98.3348','21.0311')\
+face('Roboto',["Roboto Regular","Roboto-Regular"],'105.2101','98.6597','21.1006')\
+face('Arial',["Arial","ArialMT"],'103.6518','100.1430','21.4179','200 500')\
+face('Arial',["Arial Bold","Arial-BoldMT"],'101.1915','102.5777','21.9386','600 800')+'\n'
s=s[:a]+new+s[b:]
a=s.index('/* The payload-bearing "Fira Code" faces'); b=s.index('@font-face',a)
s=s[:a]+'''/* The "Fira Code" files are declared in `fonts.css` too. The stand-in holds its place:
   the platforms' code faces are within about 2% of one another. */
'''+s[b:]
open(p,'w').write(s)
STACK='"Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif'
NEW='"Plus Jakarta Sans", "Plus Jakarta Sans Fallback SF", "Plus Jakarta Sans Fallback Segoe", "Plus Jakarta Sans Fallback Roboto", "Plus Jakarta Sans Fallback Arial", system-ui, sans-serif'
p='src/styles/tokens/scheme-motion.css'; s=open(p).read()
a=s.index('consumers render Plus Jakarta everywhere).'); b=s.index('--font-stack-display aliases the text')
s=s[:a]+'''consumers render Plus Jakarta everywhere). After it come four stand-ins, one a
       platform, and Fira Code's one (typography/scale.css): local faces scaled to the
       brand face's width, for the time before its file arrives. '''+s[b:]
assert STACK in s
s=s.replace('        '+STACK+';','''        "Plus Jakarta Sans", "Plus Jakarta Sans Fallback SF",
        "Plus Jakarta Sans Fallback Segoe", "Plus Jakarta Sans Fallback Roboto",
        "Plus Jakarta Sans Fallback Arial", system-ui, sans-serif;''')
open(p,'w').write(s)
p='demo/shell/configurator/preset-editor/defaults.ts'; s=open(p).read(); assert s.count("'"+STACK+"'")==4
s=s.replace("'"+STACK+"'","BRAND_STACK"); open(p,'w').write(s)
p='DESIGN.md'; s=open(p).read()
s=s.replace('`"Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif`','`"Plus Jakarta Sans"`, its four stand-ins, `system-ui, sans-serif`').replace('--font-stack-text: "Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif;','--font-stack-text: "Plus Jakarta Sans", /* its four stand-ins */ system-ui, sans-serif;')
a=s.index('The library ships two OFL face families as bundled woff2 assets.'); b=s.index('| Family                | Role')
s=s[:a]+'''The library ships two OFL face families as woff2 files. Each has stand-ins: local faces scaled with `size-adjust`, `ascent-override` and `descent-override` to the room the brand face takes, for the time before its file arrives.

'''+s[b:]
s=s.replace('latin, latin-ext | `optional`     |','latin, latin-ext | `swap`         |')
a=s.index(' The `font-display` policy differs by register:'); b=s.index('\n',a)
s=s[:a]+' `styles/fonts` declares both by URL (`dist/fonts/`, exported as `./fonts/*`) with `font-display: swap`: text paints at once in a stand-in and takes the brand face when it arrives, on the first visit too. Preload the Latin file and it is there for the first frame (README, "Fonts").'+s[b:]
a=s.index('#### Capsize metric calibration'); b=s.index('#### Consumer activation')
s=s[:a]+'''#### The stand-in faces

Plus Jakarta Sans has four, one a platform, each a family of its own: `"Plus Jakarta Sans Fallback SF"`, `"… Segoe"`, `"… Roboto"` and `"… Arial"`. Two faces with one name and one weight replace each other, so one shared name would leave only the last. `--font-stack-text` lists them in that order and a machine takes the first it has.

`node scripts/fonts/calibrate-fallback.mjs` solves them: it reads the advance width of a line of text in the brand face and in each local face, and prints the scale and the two overrides. SF and Arial are solved for text and for headings, each within 1% of the brand face on its line. Segoe UI and Roboto carry Capsize's numbers, from the average width of Latin text, until a machine that has them runs the script. Fira Code has one stand-in: the platforms' code faces are within about 2% of one another.

'''+s[b:]
open(p,'w').write(s)
