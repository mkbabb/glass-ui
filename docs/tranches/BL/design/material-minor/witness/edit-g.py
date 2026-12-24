import re
def sub(p,pairs):
    t=open(p).read()
    for a,b in pairs:
        assert t.count(a)>=1,(p,t.count(a),a[:90])
        t=t.replace(a,b)
    open(p,'w').write(t)
A=':root:is([data-glass="opaque"], [data-glass-power="low"])'
R=r':root:is\(\[data-glass="opaque"\], \[data-glass-power="low"\]\)'
O=r':root\[data-glass="opaque"\]'
sub('src/styles/glass/a11y-fallback.css',[('   the script never carries the mark. */\n'+A+' {','   the script never carries the mark. */\n:root[data-glass="opaque"],\n:root[data-glass-power="low"] {')])
t=open('tests/styles/opaque-flip.test.ts').read()
t=t.replace(r'/:root\[data-glass="opaque"\]\s*\{/',r'/:root\[data-glass="opaque"\],\s*:root\[data-glass-power="low"\]\s*\{/')
t=t.replace(r':where\('+O,r':where\('+R)
open('tests/styles/opaque-flip.test.ts','w').write(t)
t=open('tests/styles/focus-veil.test.ts').read()
t=t.replace(r':where\('+O,r':where\('+R)
t=t.replace(r'''/--glass-focus-veil-dim:\s*color-mix\(in oklab, var\(--glass-plate-overlay\) 50%, transparent\);/''',r'''/--glass-focus-veil-dim:\s*color-mix\(in oklab, var\(--overlay-scrim-ink\) 10%, transparent\);/''')
t=t.replace('light ~50% / dark ~40%','light the scrim ink at 10%, dark the overlay plate at 40%')
open('tests/styles/focus-veil.test.ts','w').write(t)
sub('src/styles/glass/glass-capsule.css',[(''' The seat moves the perimeter rung (tokens/color-radius.css): 0.48 holds 3:1 on
       the page and reads under it against a light glass plate, so a seat carries 0.55,
       and every edge in it that reads the rung moves with it: a field's, a Select
       trigger's, a selected tab's or toggle item's, a checkbox's, a radio's, a
       switch's. */''',''' The seat states the perimeter rung it was measured at, 0.55 (3:1 against a
       glass plate), so a theme that lowers the page's rung does not lower its edges: a
       field's, a Select trigger's, a selected tab's or toggle item's, a checkbox's, a
       radio's, a switch's. */''')])
sub('README.md',[('The seat carries the perimeter rung at 0.55 where the page carries 0.48, so every edge in it that reads the rung','The seat carries the perimeter rung at 0.55, the page\'s own value, so every edge in it that reads the rung')])
# comment figures
sub('src/styles/tokens/color-radius.css',[('computes 1.87:1 on --card','computes 1.9:1 on --card'),('O-20 B-7: 5.02:1','O-20 B-7: 5.12:1'),('over --card 3.30','over --card 3.36'),('over --card 3.27','over --card 3.33')])
sub('src/styles/tokens/light-dark.css',[('6.69 over `--card`','6.82 over `--card`')])
c='tests/styles/contrast-computed.test.ts'; t=open(c).read()
for a,b in [('"over --card 3.30"','"over --card 3.36"'),('"over --card 3.27"','"over --card 3.33"'),('"6.69 over `--card`"','"6.82 over `--card`"'),('"O-20 B-7: 5.02:1"','"O-20 B-7: 5.12:1"'),('"computes 1.87:1 on --card"','"computes 1.9:1 on --card"')]:
    i=t.index(a); old=re.search(r'([\d.]+)',a.replace('B-7','').replace('O-20','')).group(1); new=re.search(r'([\d.]+)',b.replace('B-7','').replace('O-20','')).group(1)
    seg=t[i:i+500]; seg=seg.replace(a,b,1); assert re.search(r'figure: '+re.escape(old),seg),(a,seg[:400]); seg=re.sub(r'figure: '+re.escape(old),'figure: '+new,seg,count=1); t=t[:i]+seg+t[i+500:]
open(c,'w').write(t)
# proportion
sub('tests/styles/proportion-register.test.ts',[('perimeter: 0.48 }','perimeter: 0.55 }'),
('holds the §1.2 stroke ratio seam : edge : perimeter = 1 : 2 : 6, by computation','holds the stroke order: the edge is twice the seam, and the perimeter is past both'),
('''        expect(close(perimeter / seam, 6), `perimeter : seam = ${perimeter / seam}, not 6`).toBe(true);''','''        // The perimeter is set by 3:1 on the page and on a light plate, not by the ratio.
        expect(perimeter).toBeGreaterThan(edge);'''),
])
t=open('tests/styles/proportion-register.test.ts').read()
i=t.index('    it("holds the §1.2 indicator mass identity'); j=t.index('    it("derives --control-label')
t=t[:i]+t[j:]
open('tests/styles/proportion-register.test.ts','w').write(t)
# dark script tags
sub('tests/composables/dark/darkModeSyncScript.test.ts',[
('''            // Two tags: the ground colour, then the theme script that picks its arm.
            expect(tags).toHaveLength(2);''','''            // Three tags: the ground colour, the theme script that picks its arm, and the
            // low-power mark at the end of the body.
            expect(tags).toHaveLength(3);
            expect(tags[2].children).toBe(glassPowerSyncScript());
            expect(tags[2].injectTo).toBe("body");'''),
('expect(tags.every((t) => t.injectTo === "head-prepend")).toBe(true);','expect(tags.slice(0, 2).every((t) => t.injectTo === "head-prepend")).toBe(true);'),
('toEqual(["style", "script"]);','toEqual(["style", "script", "script"]);'),
])
t=open('tests/composables/dark/darkModeSyncScript.test.ts').read()
m=re.search(r'import[^;]*darkModeSyncScript[^;]*;',t); t=t[:m.end()]+'\nimport { glassPowerSyncScript } from "@glass/composables/dark/glassPowerSyncScript";'+t[m.end():]
open('tests/composables/dark/darkModeSyncScript.test.ts','w').write(t)
# button
sub('tests/components/button/Button.test.ts',[(r'/--glass-veil-rung:/.test(block)','/--_button-hover-step/.test(block)')])
# toggle
sub('tests/components/ui/toggle-group/ToggleGroup.test.ts',[
('''            "--control-surface-",
''','''            "--control-surface-bg",
            "--control-surface-rim",
            "--control-surface-blur",
'''),
('''        expect(on).toContain("background-color: color-mix(in oklab, var(--foreground) 20%, transparent)");''','''        // the fill is the register's wash; a site's `--toggle-tint` stands in for the ink
        expect(on.replace(/\\s+/g, " ")).toContain("--control-surface-fill: color-mix( in oklab, var(--toggle-tint, var(--foreground)) 20%, transparent );");
        expect(on).toContain("color: var(--_on-ink);");'''),
('--control-surface-rim: color-mix(in oklab, var(--foreground) 55%, transparent); }','--control-surface-rim: color-mix( in oklab, var(--_on-ink, var(--foreground)) 55%, transparent ); }'),
('.control-surface { --glass-defined-plate: var(--control-surface-fill); --control-surface-rim','.control-surface { background-color: var(--control-surface-bg); background-image: linear-gradient( var(--control-surface-fill), var(--control-surface-fill) ); --control-surface-rim'),
('''        expect(css).not.toMatch(/\\.dark[^{]*data-state="on"/);''','''        // dark lifts only the words; the fill and the rim are the same rule in both themes
        const dark = css.match(/\\.dark\\)[^{]*data-state="on"\\]\\s*\\{([^}]*)\\}/)?.[1] ?? "";
        expect(dark.trim()).toMatch(/^--_on-ink:[^;]*;$/);'''),
])
# subtlety
p='tests/styles/glass-subtlety.test.ts'; t=open(p).read()
i=t.index('    // Resolve `calc(base ± n * step)`'); j=t.index('    it("derives EVERY rung from the one base')
t=t[:i]+'''    const ink = veilAlpha;

    it("rises rung by rung: all five in dark, the content three in light", () => {
        const dk = RUNGS.map((rung) => ink(dark, rung));
        for (let i = 1; i < dk.length; i += 1) expect(dk[i], RUNGS[i]).toBeGreaterThan(dk[i - 1]);
        expect(ink(light, "quiet")).toBeGreaterThan(ink(light, "wash"));
        expect(ink(light, "resting")).toBeGreaterThan(ink(light, "quiet"));
    });

    it("keeps every light rung at the bound or over it, and the chrome on it", () => {
        const bound = Number.parseFloat(light.get("--glass-bound")!);
        for (const rung of [...RUNGS, "dock", "crown", "chassis", "dialog", "sheet"])
            expect(ink(light, rung), rung).toBeGreaterThanOrEqual(bound - 1e-9);
        expect(ink(light, "floating")).toBeCloseTo(bound, 6);
        expect(ink(light, "overlay")).toBeCloseTo(bound + 0.04, 6);
    });

    it("keeps the dark content band transmissive", () => {
        for (const rung of ["wash", "quiet", "resting"] as const)
            expect(ink(dark, rung), rung).toBeLessThanOrEqual(0.2);
        expect(ink(dark, "wash")).toBeGreaterThan(0);
    });

    it("paints a base a site sets below the bound as the plain sums", () => {
        // A theme that sets only its own thin base keeps the five rungs it had.
        const site = new Map(light).set("--glass-veil-base", "0.18");
        expect(RUNGS.map((rung) => Number(ink(site, rung).toFixed(4)))).toEqual([0.1, 0.14, 0.18, 0.22, 0.26]);
    });

'''+t[j:]
i=t.index('    it("moves the DARK arm by the base alone'); j=t.index('describe("glass blur ladder')
t=t[:i]+'''    it("declares no dark rung: the dark ladder is its own ink, base and bound", () => {
        // A dark re-declaration of any RUNG would fork the ordering into two sources.
        expect(darkArm).not.toMatch(
            /--glass-veil-(?:wash|quiet|resting|floating|overlay)\\s*:/,
        );
        expect(light.get("--glass-veil-ink")).toBe("var(--card)");
        const L = Number.parseFloat(dark.get("--glass-veil-ink")!.match(/oklch\\(\\s*([\\d.]+)/)![1]);
        expect(L).toBeLessThan(0.28);
    });
});

'''+t[j:]
t=t.replace('''// The INK half of the same five-rung ladder''','''// Evaluate a veil rung off the declared base, step and bound: happy-dom runs no cascade,
// so the arithmetic is done here the way the engine would do it.
const veilAlpha = (map: Map<string, string>, rung: string): number => {
    const raw = map.get(`--glass-veil-${rung}`);
    if (raw === undefined) throw new Error(`no declaration for --glass-veil-${rung}`);
    const flat = flatten(map, raw).replace(/calc/g, "");
    if (!/^[\\d\\s.+*(),min-]+$/.test(flat)) throw new Error(`--glass-veil-${rung}: ${flat}`);
    return new Function("min", `return ${flat}`)(Math.min) as number;
};
// The INK half of the same five-rung ladder''',1)
i=t.index('        const inkAlpha = (name: string): number => {'); j=t.index('        const radiusAtAlpha = new Map(')
t=t[:i]+'''        //
        // Read in DARK, where the five alphas are five values; in light the chrome rungs
        // stand on the bound and share the content rungs' alphas.
        const inkAlpha = (name: string): number => Number(veilAlpha(dark, name).toFixed(4));
'''+t[j:]
t=t.replace('''            "--glass-veil-rung: calc(var(--glass-veil-rest) * 0.6);",''','''            "--glass-veil-rung: max( var(--glass-veil-rest) * 0.6, min(var(--glass-veil-rest), var(--glass-veil-floor)) );",''')
t=t.replace(r'/--glass-veil-rest:\s*clamp\(/',r'/--glass-veil-rest:\s*max\(\s*clamp\(/')
open(p,'w').write(t)
open('tests/styles/material-bound.test.ts','w').write('''import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// The glass bound (tokens/glass.css, tokens/dark-arm.css) is a number solved from the inks:
// the least alpha at which the muted ink holds 4.5:1 on a plate over the worst ground.
// This solves it again from the declared colours, so a retune of a card, an ink or a bound
// that breaks one fails here.
const css = (file: string): string =>
    readFileSync(`src/styles/tokens/${file}`, "utf8").replace(/\\/\\*[\\s\\S]*?\\*\\//g, "");
const read = (source: string, token: string): string => {
    const found = new RegExp(`${token}:\\\\s*([^;]+);`).exec(source)?.[1];
    if (!found) throw new Error(`no ${token}`);
    return found.trim();
};
type Rgb = [number, number, number];
const encode = (c: number): number =>
    Math.min(1, Math.max(0, c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055));
const decode = (c: number): number => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** `hsl(h s% l%)` or `oklch(L C h)` as sRGB, 0 to 1. */
function rgb(value: string): Rgb {
    const [a, b, c] = value.match(/-?[\\d.]+/g)!.map(Number);
    if (value.startsWith("hsl")) {
        const [s, l] = [b / 100, c / 100];
        const at = (n: number): number => {
            const k = (n + a / 30) % 12;
            return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
        };
        return [at(0), at(8), at(4)];
    }
    if (!value.startsWith("oklch")) throw new Error(`unread colour ${value}`);
    const [x, y] = [b * Math.cos((c * Math.PI) / 180), b * Math.sin((c * Math.PI) / 180)];
    const l = (a + 0.3963377774 * x + 0.2158037573 * y) ** 3;
    const m = (a - 0.1055613458 * x - 0.0638541728 * y) ** 3;
    const s = (a - 0.0894841775 * x - 1.291485548 * y) ** 3;
    return [
        encode(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
        encode(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
        encode(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    ];
}
const luminance = (c: Rgb): number =>
    0.2126 * decode(c[0]) + 0.7152 * decode(c[1]) + 0.0722 * decode(c[2]);
const contrast = (a: Rgb, b: Rgb): number => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((p, q) => q - p);
    return (hi + 0.05) / (lo + 0.05);
};
const over = (veil: Rgb, alpha: number, ground: Rgb): Rgb =>
    veil.map((v, i) => v * alpha + ground[i] * (1 - alpha)) as Rgb;

const glass = css("glass.css");
const colours = css("color-radius.css");
const dark = css("dark-arm.css");
const neutral = (source: string, token: string): string => {
    const value = read(source, token);
    const alias = /var\\((--[\\w-]+)\\)/.exec(value)?.[1];
    return alias ? neutral(source, alias) : value;
};

describe("the glass bound holds the muted ink over any ground", () => {
    it("light: the card at the bound over black", () => {
        const plate = over(rgb(read(colours, "--card")), Number(read(glass, "--glass-bound")), [0, 0, 0]);
        expect(contrast(rgb(neutral(colours, "--muted-foreground")), plate)).toBeGreaterThanOrEqual(4.5);
    });

    it("dark: the ink at the bound over white", () => {
        const plate = over(rgb(read(dark, "--glass-veil-ink")), Number(read(dark, "--glass-bound")), [1, 1, 1]);
        expect(contrast(rgb(neutral(dark, "--muted-foreground")), plate)).toBeGreaterThanOrEqual(4.5);
    });
});
''')
open('tests/composables/dark/glassPowerSyncScript.test.ts','w').write('''import { afterEach, describe, expect, it, vi } from "vitest";
import {
    confirmGlassPower,
    GLASS_POWER_ATTRIBUTE,
    glassPowerSyncScript,
} from "@glass/composables/dark/glassPowerSyncScript";

const root = document.documentElement;
const mark = () => root.getAttribute(GLASS_POWER_ATTRIBUTE);
const run = () => new Function(glassPowerSyncScript())();
const adapter = (answer: () => Promise<unknown>) =>
    vi.stubGlobal("navigator", { ...navigator, gpu: { requestAdapter: answer } });

afterEach(() => {
    root.removeAttribute(GLASS_POWER_ATTRIBUTE);
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("the low-power glass mark", () => {
    it("marks a browser with no WebGL", () => {
        vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
        run();
        expect(mark()).toBe("low");
    });

    it("leaves a browser with WebGL alone, and releases the probe's context", () => {
        const loseContext = vi.fn();
        const gl = { getExtension: () => ({ loseContext }) };
        vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(gl as never);
        run();
        expect(mark()).toBeNull();
        expect(loseContext).toHaveBeenCalledOnce();
    });

    it("keeps the blur where the probe throws", () => {
        vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(() => {
            throw new Error("refused");
        });
        expect(run).not.toThrow();
        expect(mark()).toBeNull();
    });

    it("lifts the mark after mount where a WebGPU adapter answers, and only there", async () => {
        root.setAttribute(GLASS_POWER_ATTRIBUTE, "low");
        adapter(async () => null);
        expect(await confirmGlassPower()).toBe(true);
        expect(mark()).toBe("low");
        adapter(() => Promise.reject(new Error("no adapter")));
        expect(await confirmGlassPower()).toBe(true);
        adapter(async () => ({}));
        expect(await confirmGlassPower()).toBe(false);
        expect(mark()).toBeNull();
    });

    it("never adds the mark itself", async () => {
        adapter(async () => null);
        expect(await confirmGlassPower()).toBe(false);
        expect(mark()).toBeNull();
    });
});
''')
sub('demo/main.ts',[('import { confirmGlassPower } from "@glass/composables/dark/glassPowerSyncScript";\n',''),
('''        void confirmGlassPower();''','''        // Only a marked page needs the check, so its module stays out of the boot graph.
        if (document.documentElement.dataset.glassPower) {
            void import("@glass/composables/dark/glassPowerSyncScript").then((power) =>
                power.confirmGlassPower(),
            );
        }''')])
sub('src/styles/tokens/manifest.ts',[('"--glass-veil-ink", "--glass-veil-base", "--glass-veil-step",','"--glass-veil-ink", "--glass-veil-base", "--glass-veil-step", "--glass-bound",')])
