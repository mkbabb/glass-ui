// The page the strip-fold witness reads: a dock holding a strip that, told by its own observer
// that a label has grown (a font lands as the page loads), draws one wider seat in place of its
// four. The label alone is told its size and stands deeper than the seats, so the browser cannot
// tell of a seat's, the run's or the dock's in that delivery.
// `window.loops` counts the browser's "ResizeObserver loop" errors.

import "../../presentations/presentations.fixture.css";
import { createApp, defineComponent, h, onMounted, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { SegmentedTabs } from "@glass/components/tabs";

const Strip = defineComponent(() => {
    const word = ref<HTMLElement>();
    const folded = ref(false);
    onMounted(() => {
        let first = true;
        const sizes = new ResizeObserver(() => {
            if (first) return void (first = false);
            sizes.disconnect();
            folded.value = true;
        });
        sizes.observe(word.value!);
        setTimeout(() => (word.value!.style.inlineSize = "90px"), 200);
    });
    return () =>
        h("div", { class: "strip", style: "display: flex" }, folded.value
            ? h(DockControl, { key: "one", id: "one", shape: "tab", "aria-current": "page" }, () => h("span", { style: "inline-size: 150px" }, "Overview"))
            : ["Overview", "Plans", "Rooms", "Notes"].map((name, i) => h(DockControl, { key: name, shape: "tab", "aria-current": i ? undefined : "page" }, () =>
                  h("span", { style: "inline-size: 60px; overflow: hidden" }, h("span", { ref: i ? undefined : word, style: "display: inline-block" }, name)),
              )));
});

export function mount(): void {
    const page = window as unknown as { loops: number };
    page.loops = 0;
    addEventListener("error", (e) => /ResizeObserver loop/.test(e.message) && page.loops++);
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() => h(GlassDock, { collapse: false }, () => [h(DockControl, { "aria-label": "Home" }, () => "H"), h(Strip)])).mount(host);
}

/** glass's own strip in a dock too narrow for it. */
export function mountTabs(): void {
    const options = ["Overview", "Plans", "Rooms", "Notes", "Budget", "People"].map((name) => ({ label: name, value: name }));
    createApp(() => h("div", { style: "display: flex; inline-size: 320px" }, h(GlassDock, { collapse: false }, () => [h(SegmentedTabs, { options, modelValue: "Overview", responsive: true, ariaLabel: "Views" }), h(DockControl, { "aria-label": "Home" }, () => "H")])))
        .mount(document.body.appendChild(document.createElement("main")));
}
