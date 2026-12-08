// The page sheet-flip.browser.test.ts drives: an open light glass Sheet with a muted line,
// mounted in dark, so the test can turn the scheme to light under it as a site's theme
// switch does (the `dark` class and `color-scheme` on the root, with no class that stills
// transitions). Three shapes: a right Sheet at the default weight, the same at `strong`, and
// a non-modal detented bottom Sheet, the shape of a phone's controls pane.

import "./sheet-flip.fixture.css";
import { createApp, h } from "vue";
import { Dialog, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

export type Shape = "right" | "right-strong" | "detented";

export function mount(shape: Shape): void {
    const root = document.documentElement;
    root.classList.add("dark");
    root.style.colorScheme = "dark";
    const host = document.createElement("div");
    document.body.append(host);
    const detented = shape === "detented";
    const App = {
        setup() {
            return () =>
                h(Dialog, { open: true, modal: !detented }, () =>
                    h(
                        SheetContent,
                        {
                            side: detented ? "bottom" : "right",
                            surface: "glass",
                            scrim: shape === "right-strong" ? "strong" : "default",
                            ...(detented ? { detents: [0.4, 0.9], detent: 0.4 } : {}),
                            onOpenAutoFocus: (event: Event) => event.preventDefault(),
                        },
                        () => [
                            h(DialogTitle, null, () => "Controls"),
                            h(
                                "p",
                                { "data-testid": "muted", style: "color: var(--muted-foreground)" },
                                "A muted line under the title.",
                            ),
                        ],
                    ),
                );
        },
    };
    createApp(App).mount(host);
}

/** Turns the scheme to light, as a site's theme switch does. */
export function toLight(): void {
    const root = document.documentElement;
    root.classList.remove("dark");
    root.style.colorScheme = "light";
}
