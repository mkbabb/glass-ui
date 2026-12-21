// The page the theme-turn browser tests drive: the page's ground, a line of words, a swatch
// in the words' ink, a glass card, the palette's amber token and the toggle's steps of its amber and indigo, and two toggles, the
// second drawn large so its glyph can be read by pixels. With `dock`, an open dock holds a
// toggle in its capsule, pressed directly, so the theme turns in glass's own transition. With
// `reads`, the page keeps what reads a token when the theme turns: a watcher on `isDark`,
// `installDarkModeSync` and a FourierField. With `named`, a box carries a name of the site's own.

import "./theme-turn.fixture.css";
import { createApp, h, watch } from "vue";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { DockControl, GlassDock } from "@glass/components/dock";
import FourierField from "@glass/components/fourier-field/FourierField.vue";
import { installDarkModeSync, useGlobalDark } from "@glass/composables/dark";

export interface How {
    dock?: boolean;
    disableTransitions?: boolean;
    /** Write `isDark` in the mount's own task, before the first frame, as a site seeding its scheme does. */
    seed?: boolean;
    named?: boolean;
    reads?: boolean;
}

/** What each reader of a token saw on a turn: the amber it read, and whether the class stood. */
export interface Read {
    by: "watch" | "sync" | "field";
    colour: string;
    isDark: boolean;
    dark: boolean;
    scheme: string;
}

const box = (id: string, style: string, cls = "") =>
    h("div", { id, class: cls, style });

function keepReads(dark: ReturnType<typeof useGlobalDark>): void {
    const reads: Read[] = [];
    (window as unknown as { reads: Read[] }).reads = reads;
    const native = window.getComputedStyle.bind(window);
    const root = document.documentElement;
    const note = (by: Read["by"], colour: string) =>
        reads.push({
            by,
            colour,
            isDark: dark.isDark.value,
            dark: root.classList.contains("dark"),
            scheme: root.style.colorScheme,
        });
    // The token a turn re-reads: the palette's amber itself, as the field reads it.
    const amber = () => native(document.getElementById("token")!).backgroundColor;
    // At once, as the flag turns, before anything else has run.
    watch(dark.isDark, () => note("watch", amber()), { flush: "sync" });
    installDarkModeSync(() => note("sync", amber()));
    // The field resolves its token through its own host.
    window.getComputedStyle = (el: Element, pseudo?: string | null) => {
        const style = native(el, pseudo);
        if (
            el.closest("#field") &&
            (el as HTMLElement).style.color.includes("section-color-5")
        )
            note("field", style.color);
        return style;
    };
}

export function mount(how: How): void {
    const dark = useGlobalDark();
    if (how.reads) keepReads(dark);
    (window as unknown as { dark: typeof dark }).dark = dark;
    if (how.seed) {
        const was = document.documentElement.classList.contains("dark");
        dark.isDark.value = !dark.isDark.value;
        void Promise.resolve().then(() => {
            (window as unknown as { seeded: unknown }).seeded = {
                was,
                now: document.documentElement.classList.contains("dark"),
                crossing: document.documentElement.matches(":active-view-transition"),
                mark: document.documentElement.getAttribute("data-glass-theme-turn"),
            };
        });
    }
    const host = document.createElement("div");
    document.body.append(host);
    const App = {
        setup() {
            return () =>
                h(
                    "main",
                    { style: "padding:16px;display:grid;gap:12px;justify-items:start" },
                    [
                        box("token", "position:absolute;width:1px;height:1px;background:var(--section-color-5)"),
                        h(
                            "div",
                            { style: "display:flex;gap:12px;align-items:center" },
                            [
                                box("ground", "width:48px;height:48px"),
                                box(
                                    "ink",
                                    "width:48px;height:48px;background:currentColor",
                                ),
                                box("card", "width:96px;height:48px", "glass-resting"),
                                box(
                                    "hero",
                                    `width:48px;height:48px;background:var(--foreground);view-transition-name:${how.named ? "hero" : "none"}`,
                                ),
                                box(
                                    "amber",
                                    "width:24px;height:48px;background:oklch(from var(--section-color-5) 0.49 c h)",
                                ),
                                box(
                                    "indigo",
                                    "width:24px;height:48px;background:oklch(from var(--section-color-2) 0.76 c h)",
                                ),
                                h(DarkModeToggle, {
                                    id: "toggle",
                                    size: "lg",
                                    disableTransitions: how.disableTransitions,
                                }),
                            ],
                        ),
                        h(
                            "p",
                            { id: "words", style: "margin:0;font-size:18px" },
                            "The page turns in one crossfade.",
                        ),
                        h(DarkModeToggle, {
                            id: "big",
                            disableTransitions: how.disableTransitions,
                            style: "--dark-mode-toggle-size:240px;--dark-mode-toggle-padding:0px",
                        }),
                        h(
                            "button",
                            {
                                id: "other",
                                type: "button",
                                style: "width:120px;height:44px",
                                onClick: () => {
                                    const w = window as unknown as { pressed?: number };
                                    w.pressed = (w.pressed ?? 0) + 1;
                                },
                            },
                            "Another control",
                        ),
                        how.reads
                            ? h(
                                  "div",
                                  { id: "field", style: "width:200px;height:80px" },
                                  [
                                      h(FourierField, {
                                          color: "var(--section-color-5)",
                                      }),
                                  ],
                              )
                            : null,
                        how.dock
                            ? h(
                                  "nav",
                                  {
                                      style: "position:fixed;inset-inline:1rem;inset-block-end:1rem;display:flex;justify-content:center",
                                  },
                                  [
                                      h(
                                          GlassDock,
                                          {
                                              collapse: "open",
                                              expandOn: "hover",
                                              fitContent: true,
                                              shape: "pill",
                                              backdropMode: "static",
                                              "aria-label": "Pages and the theme",
                                              collapsedLabel: "Open the dock",
                                              "data-testid": "dock",
                                          },
                                          {
                                              default: () =>
                                                  ["One", "Two", "Three"].map((word) =>
                                                      h(
                                                          DockControl,
                                                          { "aria-label": word },
                                                          () => word[0],
                                                      ),
                                                  ),
                                              capsule: () => [
                                                  h(DarkModeToggle, {
                                                      "data-glass-dock-seat": "",
                                                      size: "dock",
                                                      id: "seat",
                                                      "aria-label": "Day and night",
                                                  }),
                                              ],
                                              collapsed: () =>
                                                  h(
                                                      "span",
                                                      {
                                                          style: "padding-inline:0.75rem",
                                                      },
                                                      "Pages",
                                                  ),
                                          },
                                      ),
                                  ],
                              )
                            : null,
                    ],
                );
        },
    };
    createApp(App).mount(host);
}
