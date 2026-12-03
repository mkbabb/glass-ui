<script setup lang="ts">
// The blob lane's page: one Blob per load, ?bl=1&cfg=<defaults|hero>&size=<px>&color=<css>.
//   cfg=defaults  BLOB_CONFIG_DEFAULTS, cloned
//   cfg=hero      color's hero register over the defaults, as its HeroBlob builds it on
//                 value.js origin/master: body 0.29, orbit 0.40, satellites 0.15,
//                 eccentricity 0.03, four satellites, fission 0.8, no contact shadow,
//                 the membrane at 0.7/0.6/0.7, morphT 0.3, a four-stop analogous ramp
//   rec=1         records every drawn frame off the canvas (the glass-field-paint event):
//                 its time, the alpha-weighted centroid, the covered area and the edge
//                 radius on 90 rays, in CSS px from the canvas centre
//   mount=0       mounts the Blob only when window.__bl.mount() is called
//   press=1       gives the Blob a press label (the hero's pointer host)
//   cues=20:curious,26:excited   sets those moods (the Blob's setMood) that many seconds
//                 after mount, as color's hover, scrub and save do
// window.__bl also carries setColor, setStops, setConfig, pause, resume, wake-free reads.
// Copied into <tree>/demo/__bl/ by build.sh; ?bl=1 boots it.
import { nextTick, onMounted, reactive, ref, shallowRef, useTemplateRef } from "vue";
import { Blob, BLOB_CONFIG_DEFAULTS, type BlobConfig } from "@glass/components/blob";
import { cssToOklch, deriveBlobPalette, oklchStopToHex } from "@glass/composables/color";

const q = new URLSearchParams(window.location.search);
const cfgName = q.get("cfg") ?? "defaults";
const size = Number(q.get("size") ?? "180");
const dark = q.get("dark") === "1";
const rec = q.get("rec") === "1";
const press = q.get("press") === "1";
const mounted = ref(q.get("mount") !== "0");
if (dark) document.documentElement.classList.add("dark");

const color = ref(q.get("color") ?? "oklch(0.62 0.15 250)");

function heroStops(css: string): string[] {
    const seed = cssToOklch(css);
    return deriveBlobPalette(css, {
        stopCount: 4,
        harmony: "analogous",
        chromaCeiling: Math.max(0.16, seed.C),
        bodyLightness: seed.L,
    }).map(oklchStopToHex);
}

function makeConfig(): BlobConfig {
    const base = structuredClone(BLOB_CONFIG_DEFAULTS) as BlobConfig;
    if (cfgName !== "hero") return base;
    const d = BLOB_CONFIG_DEFAULTS;
    return {
        ...base,
        geometry: {
            ...base.geometry,
            bodyRadius: 0.29,
            orbitRadius: 0.4,
            satelliteRadius: 0.15,
            eccentricity: 0.03,
            satelliteCount: 4,
        },
        surface: { ...base.surface, fissionAmp: 0.8, shadow: false },
        membrane: {
            ...base.membrane,
            noiseAmp: d.membrane.noiseAmp * 0.7,
            noiseSpeed: d.membrane.noiseSpeed * 0.6,
            warpAmp: d.membrane.warpAmp * 0.7,
        },
        morphT: 0.3 * d.morphT,
        color: { ...base.color, paletteStops: heroStops(color.value) },
    };
}
const config = reactive(makeConfig()) as BlobConfig;
const configProp = shallowRef<BlobConfig>(config);

type Frame = { t: number; cx: number; cy: number; a: number; r: number[] };
const N_RAYS = 90;
const bl = {
    frames: [] as Frame[],
    raf: [] as number[],
    status: [] as unknown[],
    renderer: "",
    paints: 0,
    mountAt: 0,
    rec,
    mount: () => {
        bl.mountAt = performance.now();
        mounted.value = true;
    },
    setColor: (css: string) => {
        color.value = css;
    },
    setStops: (stops: string[]) => {
        config.color.paletteStops = stops;
    },
    heroStops,
    // Row 126: a fresh config object with one geometry atom changed, as a site's
    // computed re-emits it.
    setConfig: (patch: Partial<BlobConfig["geometry"]>) => {
        configProp.value = { ...config, geometry: { ...config.geometry, ...patch } };
    },
    blob: null as unknown,
    canvas: null as HTMLCanvasElement | null,
    sample: null as null | (() => Frame),
};
(window as unknown as { __bl: typeof bl }).__bl = bl;

const blobRef = useTemplateRef<InstanceType<typeof Blob>>("blobRef");

function sampler(canvas: HTMLCanvasElement) {
    const cssW = canvas.getBoundingClientRect().width;
    const n = Math.round(cssW); // one sample per CSS px
    const off = document.createElement("canvas");
    off.width = n;
    off.height = n;
    const ctx = off.getContext("2d", { willReadFrequently: true })!;
    return (): Frame => {
        ctx.clearRect(0, 0, n, n);
        ctx.drawImage(canvas, 0, 0, n, n);
        const d = ctx.getImageData(0, 0, n, n).data;
        let sa = 0;
        let sx = 0;
        let sy = 0;
        for (let j = 0; j < n; j++) {
            for (let i = 0; i < n; i++) {
                const a = d[(j * n + i) * 4 + 3]! / 255;
                if (a <= 0) continue;
                sa += a;
                sx += a * i;
                sy += a * j;
            }
        }
        const c = n / 2;
        const alphaAt = (x: number, y: number) => {
            const i = Math.round(x);
            const j = Math.round(y);
            if (i < 0 || j < 0 || i >= n || j >= n) return 0;
            return d[(j * n + i) * 4 + 3]!;
        };
        const r: number[] = [];
        for (let k = 0; k < N_RAYS; k++) {
            const th = (k / N_RAYS) * Math.PI * 2;
            const ux = Math.cos(th);
            const uy = Math.sin(th);
            let edge = 0;
            let prev = alphaAt(c + ux * c, c + uy * c);
            for (let s = c - 0.5; s >= 0; s -= 0.5) {
                const a = alphaAt(c + ux * s, c + uy * s);
                if (a >= 128 && prev < 128) {
                    // linear interpolation of the 128 crossing between s and s + 0.5
                    edge = s + (0.5 * (a - 128)) / Math.max(1, a - prev);
                    break;
                }
                prev = a;
            }
            r.push(Math.round(edge * 100) / 100);
        }
        return {
            t: Math.round(performance.now() * 100) / 100,
            cx: sa ? Math.round((sx / sa - c) * 1000) / 1000 : 0,
            cy: sa ? Math.round((sy / sa - c) * 1000) / 1000 : 0,
            a: Math.round(sa),
            r,
        };
    };
}

function onPaint() {
    bl.paints++;
    if (!bl.rec || !bl.sample) return;
    bl.frames.push(bl.sample());
}

function onStatus(s: unknown) {
    bl.status.push(JSON.parse(JSON.stringify(s)));
}

function rafLoop(t: number) {
    if (bl.rec) bl.raf.push(Math.round(t * 100) / 100);
    requestAnimationFrame(rafLoop);
}

async function attach() {
    await nextTick();
    if (bl.canvas) return;
    for (const cue of (q.get("cues") ?? "").split(",").filter(Boolean)) {
        const [at, m] = cue.split(":");
        setTimeout(() => (blobRef.value as { setMood?: (m: string) => void } | null)?.setMood?.(m!), Number(at) * 1000);
    }
    const canvas = document.querySelector<HTMLCanvasElement>("[data-testid=goo-blob-canvas]");
    if (!canvas) return;
    bl.canvas = canvas;
    bl.blob = blobRef.value;
    bl.sample = sampler(canvas);
    canvas.addEventListener("glass-field-paint", onPaint);
}

onMounted(async () => {
    bl.mountAt = performance.now();
    try {
        const gl = document.createElement("canvas").getContext("webgl2");
        const ext = gl?.getExtension("WEBGL_debug_renderer_info");
        bl.renderer = ext ? String(gl!.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
        bl.renderer = "";
    }
    requestAnimationFrame(rafLoop);
});
// A late mount attaches on its own nextTick.
const mountedWatch = () => attach();
</script>

<template>
    <main class="bl-stage">
        <div class="bl-seat" :style="{ width: size + 'px' }">
            <Blob
                v-if="mounted"
                ref="blobRef"
                :color="color"
                :config="configProp"
                :press-label="press ? 'Pulse blob' : undefined"
                @renderer-status="onStatus"
                @vue:mounted="mountedWatch"
            />
        </div>
    </main>
</template>

<style>
html,
body {
    margin: 0;
}
.bl-stage {
    min-height: 100vh;
    display: grid;
    place-items: center;
    background: var(--background);
}
.bl-seat {
    position: relative;
}
</style>
