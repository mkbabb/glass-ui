// Boxes that scroll, each fitted to one Slider: read by scroll.mjs.
import "@glass/../tests/components/presentations/presentations.fixture.css";
import { createApp, h } from "vue";
import { Slider } from "@glass/components/slider";
const boxes = (["sm", "md", "lg"] as const).flatMap((size) =>
    ([["y", "overflow-y:auto"], ["x", "overflow-x:auto"], ["y, 6px of padding", "overflow-y:auto;padding-block:6px"], ["vertical", "overflow:auto;inline-size:max-content;block-size:120px"], ["vertical, 6px of padding", "overflow:auto;inline-size:max-content;block-size:120px;padding-inline:6px"]] as const).map(([way, style]) => ({ id: `${size} ${way}`, size, way, style })));
export function mount(): void {
    document.head.appendChild(document.createElement("style")).textContent = ".box::-webkit-scrollbar{inline-size:12px;block-size:12px;background:#ccc}";
    createApp(() => h("div", { style: "display:grid;gap:40px;padding:40px" }, boxes.map((b) => h("div", { key: b.id, id: b.id, class: "box", style: `inline-size:200px;${b.style}` }, [h(Slider, { "aria-label": b.id, size: b.size, modelValue: [50], orientation: b.way.startsWith("vertical") ? "vertical" : "horizontal", style: b.way.startsWith("vertical") ? "block-size:100%" : undefined })])))).mount(document.body.appendChild(document.createElement("main")));
}
