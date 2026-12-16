// The critic's page: a toggle, a plain button, a FourierField on a palette token, an
// installDarkModeSync reader, a named box, and a dock, with glass's sheet.
import "@sheet";
import { createApp, h } from "vue";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { useGlobalDark, installDarkModeSync } from "@glass/composables/dark";
import FourierField from "@glass/components/fourier-field/FourierField.vue";

export function mount(how: { named?: boolean; field?: boolean; dt?: boolean }) {
    const w = window as any;
    w.reads = { field: [], sync: [], clicks: [], watch: [] };
    const native = window.getComputedStyle.bind(window);
    const host = document.createElement("div");
    document.body.append(host);
    const App = {
        setup() {
            const dark = useGlobalDark();
            w.dark = dark;
            installDarkModeSync(() => {
                const el = document.getElementById("probe")!;
                w.reads.sync.push({ color: native(el).color, dark: document.documentElement.classList.contains("dark"), isDark: dark.isDark.value });
            });
            return () =>
                h("main", { style: "padding:24px;display:grid;gap:16px;justify-items:start" }, [
                    h("div", { id: "ground", style: "width:60px;height:60px" }),
                    h("div", { id: "probe", style: "color:var(--section-color-5);width:60px;height:20px" }, "ink"),
                    h(DarkModeToggle, { id: "t", size: "lg", disableTransitions: how.dt }),
                    h("button", { id: "other", type: "button", style: "width:120px;height:44px", onClick: () => w.reads.clicks.push(performance.now()) }, "Other"),
                    how.named
                        ? h("div", { id: "hero", style: "width:120px;height:80px;background:var(--foreground);view-transition-name:hero" })
                        : null,
                    how.field
                        ? h("div", { id: "fieldhost", style: "width:200px;height:120px" }, [h(FourierField, { color: "var(--section-color-5)" })])
                        : null,
                ]);
        },
    };
    if (how.field) {
        window.getComputedStyle = ((el: Element, p?: string) => {
            const s = native(el, p);
            if (el.closest?.("#fieldhost") && (el as HTMLElement).style.color.includes("section-color-5"))
                w.reads.field.push({ color: s.color, dark: document.documentElement.classList.contains("dark"), scheme: document.documentElement.style.colorScheme });
            return s;
        }) as typeof window.getComputedStyle;
    }
    createApp(App).mount(host);
}
