// host3.fixture.ts: hosts that read the dock's own `expanded` and lay out by it in the same flush, and atlas's figure header (r-films.vue).
import "./dock-host.fixture.css";
import { computed, createApp, h, nextTick, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import Films from "./r-films.vue";
export function mount(form: string): void {
    const page = window as any;
    const at = document.body.appendChild(document.createElement("main"));
    if (form === "atlas") return void createApp(Films).mount(at);
    const dock = ref<any>(null), seated = ref(false), mode = ref(false);
    const open = computed(() => { const e = dock.value?.expanded; return typeof e === "boolean" ? e : Boolean(e?.value); });
    page.act = (what: string) => {
        if (what === "open") document.querySelector<HTMLElement>(".dock-layer--summary")!.click();
        if (what === "fold") document.querySelector(".dock-layer--full")!.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        if (what === "mode") (seated.value = !seated.value), (mode.value = !mode.value);
        return nextTick();
    };
    const seat = (id: string) => h(DockControl, { key: id, "aria-label": id }, () => h("span", { class: "ink", "data-ink": id }, id[0]));
    const row = "display:flex;align-items:center;gap:12px;padding:24px 8px;";
    createApp(() => {
        const d = h(GlassDock, { ref: dock, "aria-label": "figure", collapse: form.startsWith("mode") ? "open" : "closed", expandOn: "press", fitContent: true }, {
            default: () => [seat("Sort"), seat("Theme"), seated.value ? seat("New") : null, seat("Wide")],
            collapsed: () => h("span", { class: "ink", "data-ink": "face", style: "padding-inline:8px" }, "Week"),
        });
        const title = h("b", { style: "inline-size:120px;flex:none" }, "Wages");
        if (form === "title") return h("div", { id: "row", style: row + "justify-content:center" }, [open.value ? null : title, d]);
        if (form === "start") return h("div", { id: "row", style: row }, [open.value ? null : title, d]);
        if (form === "banner") return [open.value ? null : h("div", { style: "block-size:40px" }), h("div", { id: "row", style: row + "justify-content:center" }, [d])];
        if (form === "class") return h("div", { id: "row", style: open.value ? "position:fixed;bottom:8px;left:50%;translate:-50% 0" : "position:fixed;bottom:8px;right:20px" }, [d]);
        if (form === "mode") return h("div", { id: "row", style: row }, [mode.value ? null : title, d]);
        return h("div", { id: "row", style: row }, [d]);
    }).mount(at);
}
