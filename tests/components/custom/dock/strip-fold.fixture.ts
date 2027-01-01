// The page the strip-fold witness reads: a dock holding a strip that, told by its own observer
// that it has no room, draws one wider seat in place of its four as the page loads.
// `window.loops` counts the browser's "ResizeObserver loop" errors.

import "../../presentations/presentations.fixture.css";
import { createApp, defineComponent, h, onMounted, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const Strip = defineComponent(() => {
    const el = ref<HTMLElement>();
    const folded = ref(false);
    onMounted(() => new ResizeObserver(() => (folded.value = true)).observe(el.value!));
    return () =>
        h("div", { ref: el, class: "strip", style: "display: flex" }, folded.value
            ? h(DockControl, { key: "one", id: "one", shape: "tab", "aria-current": "page" }, () => h("span", { style: "inline-size: 150px" }, "Overview"))
            : ["Overview", "Plans", "Rooms", "Notes"].map((name, i) => h(DockControl, { key: name, shape: "tab", "aria-current": i ? undefined : "page" }, () => name)));
});

export function mount(): void {
    const page = window as unknown as { loops: number };
    page.loops = 0;
    addEventListener("error", (e) => /ResizeObserver loop/.test(e.message) && page.loops++);
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() => h(GlassDock, { collapse: false }, () => [h(DockControl, { "aria-label": "Home" }, () => "H"), h(Strip)])).mount(host);
}
