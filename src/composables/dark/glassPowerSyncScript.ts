/**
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
