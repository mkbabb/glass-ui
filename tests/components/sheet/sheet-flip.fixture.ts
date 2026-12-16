// The page sheet-flip.browser.test.ts drives: an open light glass Sheet with a muted line,
// mounted in dark, so the test can turn the scheme to light under it through glass's own
// dark mode (`useGlobalDark`, which `DarkModeToggle` drives), as keyframes' controls pane
// does. Three shapes: a right Sheet at the default weight, the same at `strong`, and a
// non-modal detented bottom Sheet, the shape of a phone's controls pane.

import "./sheet-flip.fixture.css";
import { createApp, h } from "vue";
import { Dialog, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { useGlobalDark } from "@glass/composables/dark";

export type Shape = "right" | "right-strong" | "detented";

let toggle = (): void => {};

export function mount(shape: Shape): void {
    const host = document.createElement("div");
    document.body.append(host);
    const detented = shape === "detented";
    const App = {
        setup() {
            const { isDark } = useGlobalDark({ initialValue: "dark" });
            isDark.value = true;
            toggle = () => void (isDark.value = false);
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

/** Turns the scheme to light: through glass's dark mode, which marks the flip, or as a site's
 *  own switch does (the class and `color-scheme` on the root, unmarked). */
export function toLight(by: "glass" | "site" = "glass"): void {
    if (by === "glass") return toggle();
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "light";
}
