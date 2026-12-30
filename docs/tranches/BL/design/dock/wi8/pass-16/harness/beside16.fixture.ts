// The critic's page (critique-1/crit.fixture.ts), with `vjsv`, the same seat in a vertical dock.
import "./dock-host.fixture.css";
import { createApp, h, nextTick, ref } from "vue";
import { DockControl, DockCrossfade, DockLayer, GlassDock } from "@glass/components/dock";
export function mount(form: string): void {
    const page = window as any;
    const face = ref("short"), seated = ref(false), tall = ref(false), n = ref(14);
    page.act = (what: string) => {
        if (what.includes("swap")) face.value = face.value === "short" ? "long" : "short";
        if (what.includes("seat")) seated.value = !seated.value;
        if (what.includes("block")) tall.value = !tall.value;
        if (what.includes("drop")) n.value -= 9;
        if (what.includes("top")) window.scrollTo(0, 0);
        return nextTick();
    };
    const seat = (id: string) => h(DockControl, { key: id, "aria-label": id }, () => h("span", { class: "ink", "data-ink": id }, id[0]));
    const xf = () => h(DockCrossfade, { active: face.value }, () => [
        h(DockLayer, { id: "short", label: "Short" }, () => [seat("Grid")]),
        h(DockLayer, { id: "long", label: "Long" }, () => [seat("One"), seat("Two"), seat("Three")]),
    ]);
    const word = () => h("span", { class: "ink", "data-ink": "Kept", style: "align-self:center;padding:0 8px" }, "Kept");
    const dock = () => h(GlassDock, { "aria-label": "figure", collapse: "open", fitContent: true, orientation: form === "vjsv" ? "vertical" : "horizontal" }, () =>
        form === "sibling" ? [h("div", { style: "display:flex" }, [word(), xf()])]
        : form === "vjs" ? [h("div", { style: "display:flex" }, [seat("Back"), h("div", { style: "display:flex" }, [xf(), seat("Toggle")])])]
        : form === "vjsv" ? [h("div", { style: "display:flex;flex-direction:column" }, [seat("Back"), h("div", { style: "display:flex;flex-direction:column" }, [xf(), seat("Toggle")])])]
        : form === "beside" ? [seat("Kept"), h("div", { style: "display:flex" }, [xf()]), seated.value ? seat("New") : null]
        : form === "seats" ? [seat("Kept"), seated.value ? seat("New") : null, seat("End")]
        : form === "run" ? Array.from({ length: n.value }, (_, i) => seat("s" + i))
        : [h("div", { style: "display:flex" }, [xf()])]);
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() => [
        tall.value ? h("div", { style: "block-size:40px" }) : null,
        h("div", { id: "row", style: "position:sticky;top:0;display:flex;align-items:center;justify-content:center;gap:12px;padding:24px 8px" }, [dock()]),
        h("div", { style: "block-size:3000px" }),
    ]).mount(host);
}
