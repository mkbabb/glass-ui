import re
def ed(p, pairs):
    s=open(p).read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:70]); s=s.replace(a,b)
    open(p,'w').write(s)
ed('README.md',[
('@import "tw-animate-css";\n',''),
('@source "../node_modules/@mkbabb/glass-ui/dist"; /* template-utility content-scan */\n',''),
('A Slider\'s colours have tokens','''`styles` is the foundation: the tokens, the theme, the type, the glass material and the shared
utilities. Each part brings its own stylesheet: the script you import a part from imports it,
with every utility the part's markup wears already compiled, so your Tailwind needs no
`@source` over this package.

Where a script's own CSS import does not reach (a shadow root, a sheet you build by hand),
import the part's sheet by name after the foundation, and the sheet of each part drawn inside
it:

```css
@import "@mkbabb/glass-ui/styles";
@import "@mkbabb/glass-ui/styles/button";
@import "@mkbabb/glass-ui/styles/card";
```

The sheets may come in any order. `scripts/lib/part-sheets.mjs` lists them.

A Slider's colours have tokens'''),
])
s=open('README.md').read()
a=s.index('The fonts come in two optional entries.'); b=s.index('To set your text in IBM Plex Sans:')
s=s[:a]+'''The fonts come in two optional entries. `styles/fonts` declares Plus Jakarta Sans and Fira
Code; `styles/font-files` declares those and IBM Plex Sans. Each face points at its WOFF2 file,
so your bundler copies the files and the browser downloads a face only when your text uses it.
Both draw with `font-display: swap`: the text shows at once in a face the machine has, scaled to
the brand face's width, and changes when the file lands. Import the sheet from CSS or from a
script, not with `?url`: a `?url` import copies the sheet and not the files it points at.

To have the brand face land sooner, preload its Latin file. With Vite:

```ts
import jakarta from "@mkbabb/glass-ui/fonts/plus-jakarta-sans/plus-jakarta-sans-latin.woff2?url";
```

```html
<link rel="preload" as="font" type="font/woff2" crossorigin href="<the jakarta URL>" />
```

The files are at `@mkbabb/glass-ui/fonts/*` if you declare the faces yourself. If you link the
package with `file:` in development, add the linked package's `dist` to Vite's
`server.fs.allow` so the dev server may serve them.

'''+s[b:]
open('README.md','w').write(s)
ed('README.md',[
('import { useSidebarState } from "@mkbabb/glass-ui/sidebar";\n',''),
('sits in `@layer components`**, and `./styles.css` opens with `@layer theme, base, components, utilities;` (the same order `./styles` declares), so a rule','sits in `@layer components` or `@layer utilities`**, and `./styles` and each part\'s sheet open with `@layer theme, base, components, utilities;`, so a rule'),
('| `vue` ^3.5                          |','| `vue` ^3.5.25                       |'),
('| `@mkbabb/keyframes.js` ^6.0.0       |','| `@mkbabb/keyframes.js` ^6.6.1       |'),
('useDark, createGlobalState, useEventListener (optional peer)      |','useDark, createGlobalState, useEventListener                      |'),
('| `tw-animate-css` ^1.2.5             | `animate-in`/`animate-out` data-state utilities (optional peer)   |','| `typescript` >=6.0                  | The declarations read its DOM library (optional peer)             |'),
])
s=open('README.md').read(); a=s.index('`tw-animate-css` is required only'); b=s.index('See [`docs/canon/dependencies.md`]',a); s=s[:a]+'npm refuses an install beside TypeScript 5, optional peer or not. '+s[b:]; open('README.md','w').write(s)
ed('DESIGN.md',[('@import "tw-animate-css";\n',''),('(`src/components/card/styles.css`), composed by','(`src/styles/utilities/components.css`), composed by'),('(e.g. `@mkbabb/glass-ui/sidebar`)','(e.g. `@mkbabb/glass-ui/keyboard`)')])
s=open('DESIGN.md').read(); s=re.sub(r'\| `useSidebarFollow` / `useTreeIndex`[^\n]*\n','',s); open('DESIGN.md','w').write(s)
ed('src/components/sheet/styles.css',[(''' * WHY PRECOMPILED. Position/inset/size/z-index is load-bearing GEOMETRY that DIES in
 * any consumer whose Tailwind content-scan does not reach glass-ui's compiled dist
 * (the configurator-drawer break). It ships as a plain attribute-selector rule so it
 * is emitted unconditionally, never JIT-scanned.
''',''' * Position, inset, size and z-index are plain attribute-selector rules here, so they
 * are in the part's sheet whether or not a class names them.
'''),(''' * EMISSION, stated truthfully: this partial is `@import`ed by `styles/index.css`, so
 * the rules ship in `dist/styles/index.css`. `dist/component-styles.css` is generated
 * from the build's own ordered style closure (`scripts/gen-component-styles.mjs`) and
 * carries only the members its `hasComponentStyles` probe selects — this file is not
 * one of them, by that generator's doctrine, and that is not a gap.
''',''' * It ships as `dist/styles/sheet.css`, which the Sheet's script imports.
''')])
ed('src/components/slider/styles.css',[('''`--value-mark-inset`, set on the slider's own selector: a rule naming
   `.glass-value-marks` in this sheet would enrol the whole stylesheet into the
   component-only `./styles.css` entry (`scripts/gen-component-styles.mjs`).''','''`--value-mark-inset`, set on the slider's own selector.''')])
ed('src/styles/transitions.css',[(" `tw-animate-css` stays a shipped optionalPeer for the other\n     * overlays' animate-in paths, but the Toast no longer depends on it. PRM"," PRM")])
ed('src/composables/motion/spring/exitClock.ts',[("holds tw-animate's fades to","holds a site's `animate-in` fades to")])
ed('src/styles/utilities/a11y-overrides.css',[("tw-animate's `animate-in` and `animate-out`","A site's own `animate-in` and `animate-out`")])
