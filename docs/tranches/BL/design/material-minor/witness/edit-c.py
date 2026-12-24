import re,glob
def sub(p,pairs):
    t=open(p).read()
    for a,b in pairs:
        assert t.count(a)==1,(p,t.count(a),a[:90])
        t=t.replace(a,b)
    open(p,'w').write(t)
# tiers and the perimeter
c='src/styles/tokens/color-radius.css'
sub(c,[
('''    --tier-featured: oklch(0.841 0.173 84.2);
    --tier-saved:    oklch(0.676 0.176 252.3);''','''    /* The two tiers are words as well as marks: 5:1 on the page under a 10% amber wash. */
    --tier-featured: oklch(0.500 0.103 84.2);
    --tier-saved:    oklch(0.500 0.150 252.3);'''),
('''       3:1 on the page, and under it against a light glass plate, so a plate that seats
       controls carries the rung at 0.55 (glass/glass-capsule.css). */''','''       3:1 on the page and on every light plate. */'''),
('''       not care what is beside them: 0.48 on the page. Against a light glass plate 0.48
       reads under 3:1, so a plate that seats controls carries the rung at 0.55
       (glass/glass-capsule.css): the rung moves, and every edge that reads it moves
       with it. A control on a glass plate that seats nothing still reads 0.48.''','''       not care what is beside them: 0.55, which reads 3:1 on the page and on a light
       plate over any ground.'''),
('''         · the *indicator* = 2px @ 0.24 — the perimeter rung spread over 2px: same ink
           mass (2 × 0.24 == 0.48), twice the height,''','''         · the *indicator* = 2px @ 0.24 — close to half the perimeter rung over 2px,
           twice the height,'''),
('''       varies on ONE ratio: seam : edge : perimeter = 1 : 2 : 6.''','''       varies by rung: seam 0.08, edge 0.16, perimeter 0.55.'''),
('--ink-perimeter: 0.48; /* a control\'s own edge · the selection indicator — 3.0:1 on the page */','--ink-perimeter: 0.55; /* a control\'s own edge · the selection indicator — 3:1 on the page and on a light plate */'),
])
t=open('src/styles/tokens/light-dark.css').read()
t=t.replace('light-dark(oklch(0.841 0.173 84.2),','light-dark(oklch(0.500 0.103 84.2),').replace('light-dark(oklch(0.676 0.176 252.3),','light-dark(oklch(0.500 0.150 252.3),')
open('src/styles/tokens/light-dark.css','w').write(t)
sub('src/components/_shared/field/control.css',[('''(`--ink-perimeter`, 0.48 —
           tokens/color-radius.css §1.2, the 3.0:1 rung landed by #68)''','''(`--ink-perimeter`, 0.55 —
           tokens/color-radius.css §1.2, the 3:1 rung)''')])
# the low-power mark takes the switch's path everywhere the switch has a rule
A=':root[data-glass="opaque"]'; B=':root:is([data-glass="opaque"], [data-glass-power="low"])'
n=0
for p in ['src/styles/glass/focus-veil.css','src/styles/glass/surface-axis.css','src/styles/glass/deep.css','src/styles/glass/a11y-fallback.css','src/components/dialog/styles.css','src/components/sheet/styles.css']:
    t=open(p).read(); n+=t.count(A); open(p,'w').write(t.replace(A,B))
print('switch selectors',n)
sub('src/styles/glass/a11y-fallback.css',[('''   one element that carries it as a card. */
:root:is''','''   one element that carries it as a card.

   `data-glass-power="low"` on `<html>` takes the same path, by the same rules. It is a
   reading of the machine and not a choice: `glassPowerSyncScript()` (the `./dark`
   subpath) writes it before first paint where the browser has no GPU to composite with,
   and there one blurred full-bleed plate halves the frame rate. A site that never runs
   the script never carries the mark. */
:root:is''')])
open('src/composables/dark/glassPowerSyncScript.ts','w').write('''/**
 * The low-power glass register: solid plates on a machine that composites without a GPU.
 *
 * With no GPU the browser blurs every backdrop on the CPU: one full-bleed glass plate
 * halves the frame rate and five leave about 20 frames a second. The signal a page can
 * read is that neither WebGL nor WebGPU is there. `data-glass-power="low"` on `<html>`
 * carries it, and the stylesheet (styles/glass/a11y-fallback.css) then paints every plate
 * as the solid card with no blur, the path reduced transparency takes.
 *
 * The mark has two halves because WebGL answers at once and WebGPU does not:
 * `glassPowerSyncScript()` writes it before first paint from WebGL alone, and
 * `confirmGlassPower()` lifts it after mount where a WebGPU adapter answers.
 *
 * A browser that draws WebGL in software reads as capable, so it keeps the blur.
 */

/** The attribute on `<html>`; its one value is `low`. */
export const GLASS_POWER_ATTRIBUTE = "data-glass-power";

/**
 * Return the inline `<head>` script STRING that marks a machine with no GPU before first
 * paint. Put it beside `darkModeSyncScript()`:
 *
 * ```html
 * <script>${glassPowerSyncScript()}</script>
 * ```
 *
 * The probe context is released at once, so it does not count against the page's own.
 */
export function glassPowerSyncScript(): string {
    // fail-explicit: befitting — the emitted `<head>` script must never break first paint.
    // A browser that refuses the probe keeps the blur.
    return `(function(){try{var c=document.createElement("canvas"),g=c.getContext("webgl2")||c.getContext("webgl");if(g){var x=g.getExtension("WEBGL_lose_context");x&&x.loseContext()}else document.documentElement.setAttribute("${GLASS_POWER_ATTRIBUTE}","low")}catch(_){}})();`;
}

/**
 * The second half, once the app has mounted: where the script marked the page and a
 * WebGPU adapter answers, the mark comes off and the plates ease back to glass. Resolves
 * to `true` where the page stays in the low-power register. It never adds the mark.
 */
export async function confirmGlassPower(): Promise<boolean> {
    const root = document.documentElement;
    if (root.getAttribute(GLASS_POWER_ATTRIBUTE) !== "low") return false;
    const gpu = (navigator as { gpu?: { requestAdapter(): Promise<unknown> } }).gpu;
    // fail-explicit: befitting — a refused adapter is the answer "no GPU".
    const adapter = await gpu?.requestAdapter().catch(() => null);
    if (!adapter) return true;
    root.removeAttribute(GLASS_POWER_ATTRIBUTE);
    return false;
}
''')
sub('src/composables/dark/index.ts',[('export type { DarkModeSyncScriptOptions } from "./darkModeSyncScript";','''export type { DarkModeSyncScriptOptions } from "./darkModeSyncScript";
// The low-power glass mark: a head script like the one above, and its check after mount.
export {
    glassPowerSyncScript,
    confirmGlassPower,
    GLASS_POWER_ATTRIBUTE,
} from "./glassPowerSyncScript";''')])
# demo: the head script, the check, the boot shell
sub('vite.dark-stamp.ts',[
('import { darkModeSyncScript } from "./src/composables/dark/darkModeSyncScript";','import { darkModeSyncScript } from "./src/composables/dark/darkModeSyncScript";\nimport { glassPowerSyncScript } from "./src/composables/dark/glassPowerSyncScript";'),
('''            { tag: "script", children: darkModeSyncScript(), injectTo: "head-prepend" },''','''            { tag: "script", children: darkModeSyncScript(), injectTo: "head-prepend" },
            // After the stylesheet links: the probe waits on the GPU process, and nothing
            // it decides is read before a plate paints.
            { tag: "script", children: glassPowerSyncScript(), injectTo: "body" },'''),
])
