from ed import *
# configurator
C="src/components/configurator/Configurator.vue"
cut(C,"        // the single-column band sets EXPLICIT rows so the",'        "min-h-0",\n',"""        // One column, three rows: gallery, stage, controls. The controls keep a floor and
        // the stage gives way to it; both ship from the sheet's base rule
        // (configurator/styles.css), whose `@container` arm sets the wide layout.
""")
S="src/components/configurator/styles.css"
s=(R/S).read_text()
a="""     * column, three rows: gallery → stage → aside. The base `grid-template-rows`
     * (`auto minmax(stage-min,auto) 1fr`) ships from ~~the SFC~~ [2026-09-22 · BK
     * register wave 10-1 — the base rule below]; these rules pin each
"""
assert a in s
s=s.replace(a,"""     * column, three rows: gallery → stage → aside. These rules pin each
""")
i=s.index("    /* The base template — the ONE source"); j=s.index("    /* `layout=\"detached\"`: no shell plate")
s=s[:i]+"""    /* The base template — the ONE source the `@container (inline-size >= 64rem)` arm
     * below overrides. THE STAGE GIVES WAY TO THE CONTROLS: in a bounded shell the
     * controls keep three control rows or 40% of it, whichever is less, and scroll inside
     * that. The stage takes what is left, up to its own content or the strut's 18rem,
     * whichever is more, and the controls take the rest. The strut also gives a stage
     * whose child is `h-full` a height in a shell with none of its own. */
    [data-slot="configurator"] {
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows:
            auto
            minmax(0, auto)
            minmax(min(3 * var(--control-h-md), 40%), 1fr);
    }
    [data-slot="configurator"]::before {
        content: "";
        grid-area: 2 / 1;
        inline-size: 0;
        block-size: 18rem;
        max-block-size: 100%;
        pointer-events: none;
    }
"""+s[j:]
b="""            grid-template-columns: minmax(0, 1fr) var(--configurator-aside-track);
            grid-template-rows: auto minmax(0, 1fr);
        }
"""
assert s.count(b)==1
s=s.replace(b,b+"""        [data-slot="configurator"]::before {
            content: none;
        }
""")
(R/S).write_text(s)
cut("src/styles/tokens/sizing-config.css","    /* The SINGLE-COLUMN stage-row FLOOR.","    /* 2. Preset-row")
sub("demo/chassis/layout.css","    /* The editor's stage floor at narrow widths. */\n    --configurator-stage-min: 18.75rem;\n","")
# warp
sub("src/components/constellation/index.ts","    WARP_RESPONSE,\n    WARP_ZETA,\n","")
K="src/components/constellation/constants.ts"
cut(K,"/**\n * Warp spring DEFAULTS","/**\n * Gravity-well tuning defaults.")
Y="src/components/constellation/constellationTypes.ts"
s=(R/Y).read_text(); i=s.index("/**\n * The warp-spring tuning the integrator reads."); j=s.index("/**\n * The gravity-well tuning. The held-pointer")
s=s[:i]+"""/** The spring the warp rides, by its preset name: one row of `SPRING_PRESETS`. */
export interface ConstellationWarpConfig {
    /** `world` when absent: critically damped, so a focal mark never rings. */
    spring: SpringPresetName;
}

"""+s[j:]
(R/Y).write_text(s)
I="src/components/constellation/constellationInteraction.ts"
sub(I,"    WARP_RESPONSE,\n    WARP_ZETA,\n","")
sub(I,"""// The CONFIG-DEFAULT constants (the warp spring + gravity-well + wander cadence
// defaults the""","""// The CONFIG-DEFAULT constants (the gravity-well + wander cadence defaults the""")
sub(I,""" * Read the NUMERIC interaction-tuning tokens (the warp spring + the gravity-well
 * gains) off a canvas's""",""" * Read the NUMERIC interaction-tuning tokens (the gravity-well gains and the wander
 * cadence) off a canvas's""")
sub(I," * Returns `{ warp, well }` configs the field carries;"," * Returns the `{ warp, well, wander }` configs the field carries;")
sub(I,"The tokens are PLAIN numbers (`0.55`, `12000`), immune","The tokens are PLAIN numbers (`340`, `12000`), immune")
sub(I,"const warp: ConstellationWarpConfig = { response: WARP_RESPONSE, zeta: WARP_ZETA };","const warp: ConstellationWarpConfig = { spring: WARP_SPRING };")
sub(I,"""    warp.response = readNum("--constellation-warp-response", WARP_RESPONSE);
    warp.zeta = readNum("--constellation-warp-zeta", WARP_ZETA);
""","")
cut(I,"// The warp-spring DEFAULTS (`WARP_RESPONSE`","/** dt clamp (s)","""/** The warp's spring: the `world` row, critically damped, so a focal mark never rings.
 *  The integrator reads the row as keyframes.js does (`ω₀ = 2π/response`). */
const WARP_SPRING: SpringPresetName = "world";

""")
sub(I," * Reads `(response, ζ)` from `field.warpCfg` (the tokenised override),\n * falling back to the shipped `WARP_RESPONSE`/`WARP_ZETA` defaults. `ω = 2π/response`"," * Reads `(response, ζ)` off the preset `field.warpCfg.spring` names, `world` when it\n * names none. `ω = 2π/response`")
sub(I,"""    // ω/ζ from the tokenised config, else the shipped defaults —
    // `ω = 2π/response` (the keyframes.js angular-period convention, unchanged).
    const response = field.warpCfg?.response ?? WARP_RESPONSE;
    const zeta = field.warpCfg?.zeta ?? WARP_ZETA;
""","""    // ω/ζ off the preset's row — `ω = 2π/response` (the keyframes.js angular-period
    // convention).
    const { response, dampingFraction: zeta } = springPreset(field.warpCfg?.spring ?? WARP_SPRING);
""")
s=(R/I).read_text(); k=s.index("import type {\n    ConstellationField,"); s=s[:k]+'import { springPreset, type SpringPresetName } from "../../composables/motion/spring/springPresets";\n'+s[k:]; (R/I).write_text(s)
D="src/components/constellation/README.md"
rx(D,r"\| `--constellation-warp-response` \|[^\n]*\n\| `--constellation-warp-zeta` \|[^\n]*\n","")
sub(D,"The warp / well / wander mechanics read a 9-member numeric token cohort","The well / wander mechanics read a 7-member numeric token cohort")
cut(D,"Note the keyframes.js convention: `--constellation-warp-response`","**Recessive-by-default","The warp rides a named spring, `world`: critically damped, so a focal mark does not ring. A\nfield you step yourself takes another by name, `field.warpCfg = { spring: \"bloom\" }`.\n\n")
R_="src/styles/tokens/color-radius.css"
s=(R/R_).read_text(); i=s.index("       `--constellation-warp-response` is the keyframes.js"); j=s.index("    --constellation-well-gain:")
s=s[:i].rstrip()+" */\n"+s[j:]; s=s.replace("§interaction — the warp spring + the gravity-well tunings","§interaction — the gravity-well and wander tunings"); (R/R_).write_text(s)
# dissolve
G="src/composables/motion/dissolve/dissolveGrammar.ts"
s=(R/G).read_text(); i=s.index("// THE EXIT DIALECTS"); j=s.index("/**\n * The vaporize's measured constants")
s="""// The vaporize: the one dismissal the library builds. The backdrop filter releases in three
// channels on three clocks while the ink drops first.
//
// It mints no clock: the recipe reads `--exit-overlay-duration` (derived from the `panel`
// row's own settle) and spends it in the measured ratio, so a dismissal never outlasts the
// arrival it reverses.

"""+s[j:]
(R/G).write_text(s)
# easing
E="src/components/easing/EasingCurve.vue"
sub(E,'import { FRAME_MAX, FRAME_MIN, SVG_FLIP, VIEW_BOX } from "./constants";','import { FRAME_MAX, FRAME_MIN, VIEW_BOX } from "./constants";\nimport { strokeY } from "./strokeY";')
sub(E,"""        /** Normalized travel position; the dot rides the FIRST `ink` stroke's curve. */
        progress?: number;
        /** The travelling dot's value at `progress`, in curve space (0 bottom). */
        travel?: number | null;
""","""        /** Where the marker sits, 0 to 1 along the first `ink` stroke. None when absent. */
        progress?: number | null;
""")
sub(E,"        progress: 0,\n        travel: null,\n","        progress: null,\n")
sub(E,"const GRID = [0.25, 0.5, 0.75];\n","""const GRID = [0.25, 0.5, 0.75];

/** The marker, read off the drawn path itself, so it can never leave the stroke. */
const marker = computed(() => {
    const ink = props.strokes.find((stroke) => stroke.tone !== "ghost");
    if (props.progress === null || !ink) return null;
    const y = strokeY(ink.d, props.progress);
    return y === null ? null : { x: props.progress, y };
});
""")
sub(E,'import type { HTMLAttributes } from "vue";','import { computed, type HTMLAttributes } from "vue";')
sub(E,'''            <template v-if="props.travel !== null">
                <line :x1="0" :y1="SVG_FLIP(0)" :x2="props.progress" :y2="SVG_FLIP(props.travel)" stroke''','''            <template v-if="marker">
                <line x1="0" y1="1" :x2="marker.x" :y2="marker.y" stroke''')
sub(E,'<circle :cx="props.progress" :cy="SVG_FLIP(props.travel)" r="0.03"','<circle :cx="marker.x" :cy="marker.y" r="0.03"')
(R/"src/components/easing/strokeY.ts").write_text('''/**
 * The height of a plotted curve at `x`, in the plot's SVG space, read off its path `d`.
 *
 * It reads the absolute commands a curve is plotted with (`M`, `L`, `H`, `V` and `C`); a
 * path holding any other gives `null`, as does an `x` the path never reaches. Where a
 * staircase rises at `x`, the answer is the tread it rises to.
 */
export function strokeY(d: string, x: number): number | null {
    let px = 0;
    let py = 0;
    let found: number | null = null;
    for (const [, cmd, args] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*(?:e-?\\d+[^a-zA-Z]*)*)/g)) {
        const n = (args!.match(/[-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[-+]?\\d+)?/gi) ?? []).map(Number);
        const size = { M: 2, L: 2, H: 1, V: 1, C: 6 }[cmd!];
        if (!size || n.length === 0 || n.length % size) return null;
        for (let i = 0; i < n.length; i += size) {
            const nx = cmd === "V" ? px : cmd === "H" ? n[i]! : n[i + size - 2]!;
            const ny = cmd === "H" ? py : n[i + size - 1]!;
            // A move draws nothing, but a second pair after it is a line.
            const draws = cmd !== "M" || i > 0;
            if (draws && nx > px && x >= px && x <= nx) {
                let t = (x - px) / (nx - px);
                if (cmd === "C") {
                    let lo = 0;
                    let hi = 1;
                    for (let step = 0; step < 30; step++) {
                        t = (lo + hi) / 2;
                        if (cubic(px, n[i]!, n[i + 2]!, nx, t) < x) lo = t;
                        else hi = t;
                    }
                    found = cubic(py, n[i + 1]!, n[i + 3]!, ny, t);
                } else found = py + (ny - py) * t;
            }
            px = nx;
            py = ny;
        }
    }
    return found;
}

const cubic = (a: number, b: number, c: number, d: number, t: number): number =>
    (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;
''')
P="src/components/easing/EasingPicker.vue"
sub(P,"""const travel = computed<number | null>(() =>
    props.playback && playbackState.value !== "idle" ? easingFn.value(progress.value) : null,
);""","""const marker = computed<number | null>(() =>
    props.playback && playbackState.value !== "idle" ? progress.value : null,
);""")
sub(P,'                :progress="progress"\n                :travel="travel"\n','                :progress="marker"\n')
# data, tests
rx("scripts/data/surface.json",r'        "DISSOLVE_DIALECTS",\n','')
rx("scripts/data/surface.json",r'        "dissolveDialect",\n','')
rx("scripts/data/surface.json",r'        "WARP_RESPONSE",\n        "WARP_ZETA",\n','')
sub(P,"    easingFn,\n","") if (R/P).read_text().count("easingFn")==1 else None
sub("src/composables/motion/core/index.ts","// The typed EXIT-DIALECT table + the vaporize's measured constants","// The vaporize's measured constants")
Q="tests/styles/dissolve.test.ts"
sub(Q,"    DISSOLVE_DIALECTS,\n",""); sub(Q,"    dissolveDialect,\n","")
cut(Q,'describe("the dialect table — five exits','    it("keeps the measured ratio in ONE place','describe("the measured ratio", () => {\n')
