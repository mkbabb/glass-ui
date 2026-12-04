// The witness page's boot (round 5; round 7's page for ?am=r7-*): the builder's page, the SCI critic's page for ?am=sci-*,
// round 3's page for ?am=r3-*, round 4's for ?am=r4-*, and round 5's touch page for ?am=r5-*. Two page-wide knobs, set before
// anything mounts:
//   busy=<ms>  every animation frame's callback holds the main thread for <ms>, so the page
//              paints at about 30 Hz with busy=25 (a page painting steadily slower than 60 Hz).
//   mm=0|1     matchMedia answers `(prefers-reduced-motion: reduce)` with false or true while
//              the stylesheet keeps the context's own setting, so the script's reduced path
//              and the stylesheet's reduced rules can be read apart.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";
import SciPage from "./SciPage.vue";
import R3Page from "./R3Page.vue";
import R4Page from "./R4Page.vue";
import R5Page from "./R5Page.vue";
import C5Page from "./C5Page.vue";
import R7Page from "./R7Page.vue";
import C7Page from "./C7Page.vue";
import R9Page from "./R9Page.vue";
import C9Page from "./C9Page.vue";

declare global {
    interface Window {
        __amReady?: boolean;
        __amError?: string;
    }
}

const params = new URLSearchParams(window.location.search);
// Round 9: the page follows the context's colour scheme as a site does, through glass's
// `.dark` class on the root, so a dark context reads a dark page (round 8's pages stayed light).
if (window.matchMedia("(prefers-color-scheme: dark)").matches)
    document.documentElement.classList.add("dark");
const busy = Number(params.get("busy") ?? "0");
if (busy > 0) {
    const hold = () => {
        const t = performance.now();
        while (performance.now() - t < busy);
        requestAnimationFrame(hold);
    };
    requestAnimationFrame(hold);
}
// stop=1: the round-6 harness switch, the fold's widths stopped under reduced motion (a tree
// built without the switch ignores it).
if (params.get("stop") === "1") (globalThis as { __amFoldStop?: boolean }).__amFoldStop = true;
const mm = params.get("mm");
if (mm === "0" || mm === "1") {
    const real = window.matchMedia.bind(window);
    window.matchMedia = (query: string): MediaQueryList => {
        const list = real(query);
        if (!/prefers-reduced-motion:\s*reduce/.test(query)) return list;
        return new Proxy(list, {
            get(target, key) {
                if (key === "matches") return mm === "1";
                const value = Reflect.get(target, key, target);
                return typeof value === "function" ? value.bind(target) : value;
            },
        });
    };
}

export async function boot(): Promise<void> {
    const mode = params.get("am") ?? "";
    const page = mode.startsWith("c9-") ? C9Page : mode.startsWith("r9-") ? R9Page : mode.startsWith("c7-") ? C7Page : mode.startsWith("r7-") ? R7Page : mode.startsWith("c5-") ? C5Page : mode.startsWith("r5-") ? R5Page : mode.startsWith("r4-") ? R4Page : mode.startsWith("r3-") ? R3Page : mode.startsWith("sci-") ? SciPage : Page;
    const app = createApp(page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[am] app error", info, err);
        window.__amError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__amReady = true;
}
