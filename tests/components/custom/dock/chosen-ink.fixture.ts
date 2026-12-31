// The page the chosen-ink witness reads: a dock of words and one of icons over one ground.

import "../../presentations/presentations.fixture.css";
import { createApp, h } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const PAGES = ["Home", "Reports", "People", "Settings"];

export function mount(dark: boolean): void {
    document.documentElement.classList.toggle("dark", dark);
    const host = document.body.appendChild(document.createElement("main"));
    const dock = (words: boolean) =>
        h("div", { "data-dock": words ? "words" : "icons", style: "margin: 24px" }, [
            h(GlassDock, { collapse: false, fitContent: true, "aria-label": "Site" }, () =>
                PAGES.map((page) =>
                    h(
                        DockControl,
                        { key: page, shape: words ? "tab" : "icon", "aria-label": page, "aria-current": page === "People" ? "page" : undefined },
                        () => (words ? page : h("svg", { viewBox: "0 0 24 24" }, [h("rect", { x: 4, y: 4, width: 16, height: 16, fill: "currentColor" })])),
                    ),
                ),
            ),
        ]);
    createApp(() => h("div", [dock(true), dock(false)])).mount(host);
}
