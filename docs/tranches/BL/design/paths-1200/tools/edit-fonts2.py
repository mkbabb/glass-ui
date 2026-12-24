p='demo/shell/configurator/preset-editor/defaults.ts'; s=open(p).read()
s=s.replace('''// The shipped-canon font picker.''','''/** The library's `--font-stack-text` (src/styles/tokens/scheme-motion.css). */
const BRAND_STACK =
    '"Plus Jakarta Sans", "Plus Jakarta Sans Fallback SF", "Plus Jakarta Sans Fallback Segoe", "Plus Jakarta Sans Fallback Roboto", "Plus Jakarta Sans Fallback Arial", system-ui, sans-serif';

// The shipped-canon font picker.''').replace('its Capsize-calibrated "* Fallback" wrapper','its "* Fallback" stand-ins'); open(p,'w').write(s)
p='demo/demo.css'; s=open(p).read()
a=0; b=s.index('/* ── Fira Code (canonical mono)')
c=s.index('@font-face'); 
s='''/*
 * The demo paints the published brand faces, Plus Jakarta Sans and Fira Code, from the
 * files `@mkbabb/glass-ui/styles/fonts` points at, with the same families, weights, ranges
 * and `swap`. It declares them itself: the Latin text face in index.html's head, beside its
 * preload, and the Latin code face from script (demo/chassis/code/code-face.ts). Here are
 * the two Latin-ext faces, which no route's first screen uses. Font declarations come first
 * so the bundler hoists them above all rules.
 */

/* ── Plus Jakarta Sans (text and display), variable, wght 200..800. */
'''+s[c:]
s=s.replace('font-display: optional;','font-display: swap;').replace('''/* ── Fira Code (canonical mono) — published OFL face, variable wght
   300..700. `font-display: swap` mirrors fonts.css (post-LCP register). */''','/* ── Fira Code (code), variable, wght 300..700. */')
s=s.replace('''   `emitComponentUtilities` (vite.style-assets.ts, dist-only) but that the DEMO dev''','''   its part sheets (vite.part-sheets.ts, dist-only) but that the DEMO dev''').replace('''   published library ships these same rules for a BARE consumer via
   emitComponentUtilities (dist components.css); this is the demo's own scan. */''','''   published library ships these same rules in its part sheets; this is the demo's own
   scan. */''')
a=s.index("/* The demo's development cascade imports"); b=s.index('@import "../src/styles/index.css";')
s=s[:a]+'''/* The foundation's source, which `@mkbabb/glass-ui/styles` publishes. The parts' own sheets
   come with the parts (vite.part-sheets.ts). */
'''+s[b:]
open(p,'w').write(s)
p='index.html'; s=open(p).read()
a=s.index('        <!-- What the first screen paints'); b=s.index('        <style>',a)
s=s[:a]+'''        <!-- What the first screen paints: Latin text in the text face on every
             route, and on a few (the home page, the tables, the metrics) figures
             or code in the code face. No first screen uses a Latin-ext character,
             so the Latin text face is declared and preloaded here, the Latin code
             face is added from script by demo/chassis/code/code-face.ts (which says
             why), and the two Latin-ext faces stay in demo.css. Every face is
             `font-display: swap`: text paints at once in a stand-in as wide as the
             face and takes the face when it arrives. A page whose first screen sets
             the code face says so in its route row (`codeFace`), and the router
             starts the face's load as a navigation to it starts, beside its chunks;
             elsewhere the face loads when code first appears. -->
        <link
            rel="preload"
            as="font"
            type="font/woff2"
            crossorigin
            href="/src/fonts/plus-jakarta-sans/plus-jakarta-sans-latin.woff2"
        />
'''+s[b:]
s=s.replace('font-display: optional;','font-display: swap;')
a=s.index('        <script>\n            document.fonts.load'); b=s.index('</script>',a)+len('</script>\n')
s=s[:a]+s[b:]
a=s.index('        <!-- The /styles cascade is the one'); b=s.index('-->',a)+4
s=s[:a].rstrip('\n ')+'\n'+s[b:]
open(p,'w').write(s)
p='demo/chassis/code/code-face.ts'; s=open(p).read()
s=s.replace('display: "optional"','display: "swap"')
a=s.index(' * finishing out of order), Chromium'); b=s.index(' */',a)
s=s[:a]+''' * finishing out of order), Chromium makes a new object for every `@font-face` rule, which
 * loads again, and code on the page falls back for a frame. A face added from script is
 * kept.
'''+s[b:]
open(p,'w').write(s)
p='demo/router.ts'; s=open(p).read()
s=s.replace('''// hand by the page's first text layout. Nothing waits for it: the face is `optional`,
// and one that arrives later is never swapped in.''','''// hand by the page's first text layout. Nothing waits for it: code paints in the stand-in
// and takes the face when it arrives.''')
open(p,'w').write(s)
