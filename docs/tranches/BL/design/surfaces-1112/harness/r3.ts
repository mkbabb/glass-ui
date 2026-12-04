// Round 2's second pass: Home Assistant's own nesting, as its live check of 2026-12-04 reads it.
// Imports are relative to `src/`.
//   body holds <home-assistant>, its scripts and <action-handler>; the sheet's card sits seven
//   open shadow roots down (home-assistant, home-assistant-main, ha-panel-lovelace, hui-root,
//   hui-sections-view, hui-grid-section, glass-home), each level with a sibling of its own;
//   glass-home's root holds the kit box: `.glass-root` (the tile: the headline's live region with
//   its button inside, a room row's go button, a Lights button) and `.glass-layer`.
// The sheet is Home Assistant's (`tiles/sheet.ts`, `tiles/world.ts` at its live master
// 8d76c2d6e): a press sets the world's sheet; the sheet mounts with its modal Dialog already
// open, its title taking focus; a way out sets `open` false, and at close-auto-focus the host
// focuses its opener and clears the world's sheet, which unmounts the Dialog. At 600 px and
// under it is a bottom SheetContent on rungs 0.55 and 1, else a DialogContent.
//   light=1   the same tree with no shadow roots (reka's own hide runs)
//   hand=1    the host focuses the opener it was handed before mounting the sheet
//   opener=   pass (the house sheet: the press hands its button over), drop (the room sheet: the
//             world falls back to what held focus at the press), or trigger (glass's own
//             DialogTrigger on a Dialog that stays mounted, and no host return)
import "../../demo/demo.css";
import { createApp, defineComponent, h, nextTick, ref, shallowRef } from "vue";
import { ConfigProvider, DialogTrigger } from "reka-ui";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogContent from "../../src/components/dialog/DialogContent.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import Button from "../../src/components/button/Button.vue";

const params = new URLSearchParams(location.search);
const light = params.get("light") === "1";
const mode = params.get("opener") ?? "pass";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";
// Home Assistant's body holds no app root of the page's own.
document.getElementById("app")?.remove();
const phone = matchMedia("(max-width: 600px)").matches;

const CHAIN = [
    "home-assistant",
    "home-assistant-main",
    "ha-panel-lovelace",
    "hui-root",
    "hui-sections-view",
    "hui-grid-section",
    "glass-home",
];
const script = () => Object.assign(document.createElement("script"), { type: "application/json", textContent: "{}" });
const top = document.createElement(CHAIN[0]!);
document.body.append(top, script(), script(), document.createElement("action-handler"), script());
let host: HTMLElement = top;
for (const [i, name] of CHAIN.entries()) {
    const level: ParentNode = light ? host : host.attachShadow({ mode: "open" });
    const beside = document.createElement("div");
    beside.innerHTML = `<button>Beside ${i + 1}</button>`;
    const next = i + 1 < CHAIN.length ? document.createElement(CHAIN[i + 1]!) : document.createElement("div");
    level.append(beside, next);
    host = next;
}

// Home Assistant's kit box adopts the library's stylesheet into the card's shadow root; here the
// page's own style elements are copied into it, so the plate inside is styled as on the page.
if (!light) {
    const card = host.getRootNode() as ShadowRoot;
    for (const sheet of Array.from(document.querySelectorAll("style, link[rel='stylesheet']")))
        card.prepend(sheet.cloneNode(true));
}

/** The element holding focus, through every shadow root (Home Assistant's `focused()`). */
function focused(): HTMLElement | undefined {
    let active = document.activeElement;
    while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
    return active instanceof HTMLElement && active !== document.body ? active : undefined;
}

const open = ref(false);
const sheetOn = shallowRef(false);
const opener = shallowRef<HTMLElement | undefined>();
const layer = ref<HTMLElement>();
const w = window as unknown as { __reports: number };
w.__reports = 0;

// hand=1: the host focuses the opener it was handed before it mounts the sheet, as a press in
// Chromium does and one in Safari does not, so the plate learns its opener as it mounts.
const hand = params.get("hand") === "1";

function present(from?: HTMLElement) {
    // `world.present`: the opener handed over, else what holds focus now.
    if (hand) from?.focus({ preventScroll: true });
    opener.value = from ?? focused();
    sheetOn.value = true;
}
const fromEvent = (e: Event) => (e.currentTarget instanceof HTMLElement ? e.currentTarget : undefined);

const onOpenAutoFocus = (event: Event) => {
    event.preventDefault();
    const plate = event.target instanceof Element ? event.target : null;
    void nextTick(() => plate?.querySelector<HTMLElement>(".sheet-title")?.focus({ preventScroll: true }));
};
const onCloseAutoFocus = (event: Event) => {
    event.preventDefault();
    w.__reports += 1;
    if (opener.value?.isConnected) opener.value.focus({ preventScroll: true });
    sheetOn.value = false;
};

const content = () => {
    const shared =
        mode === "trigger"
            ? { "data-testid": "s-content" }
            : { "data-testid": "s-content", onOpenAutoFocus, onCloseAutoFocus };
    const kids = () => [
        h(DialogHeader, null, () => h(DialogTitle, { class: "sheet-title", tabindex: -1 }, () => "Home")),
        h("div", { "data-testid": "s-body" }, [h("p", null, "3 devices need you"), h(Button, null, () => "Lock the door")]),
    ];
    return phone
        ? h(SheetContent, { ...shared, side: "bottom", surface: "opaque", detents: [0.55, 1] }, kids)
        : h(DialogContent, shared, kids);
};

/** Home Assistant's `Sheet`: mounted open by the world, unmounted once it has reported. */
const Sheet = defineComponent({
    setup() {
        const shown = ref(true);
        return () =>
            h(Dialog, { open: shown.value, modal: true, "onUpdate:open": (v: boolean) => v || (shown.value = false) }, () => content());
    },
});

const dialog = () =>
    mode === "trigger"
        ? h(Dialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
              h(DialogTrigger, { "data-testid": "trigger" }, () => "Open the house"),
              content(),
          ])
        : sheetOn.value
          ? h(Sheet)
          : null;

createApp({
    setup: () => () =>
        h(ConfigProvider, layer.value ? { teleportTo: layer.value } : {}, () =>
            h("div", { class: "glass-root" }, [
                h("section", { class: "tile" }, [
                    h("h1", { class: "home-headline" }, [
                        h("span", { "aria-live": "polite" }, [
                            mode === "trigger"
                                ? null
                                : h(
                                      "button",
                                      {
                                          class: "home-open",
                                          "data-testid": "home-open",
                                          "aria-haspopup": "dialog",
                                          onClick: (e: Event) => present(mode === "pass" ? fromEvent(e) : undefined),
                                      },
                                      "3 devices need you",
                                  ),
                        ]),
                    ]),
                    h("div", { class: "room-row" }, [
                        h("span", null, "Office"),
                        h(
                            Button,
                            {
                                class: "opens-go",
                                "data-testid": "opens-go",
                                emphasis: "quiet",
                                "aria-label": "Office. Open the room",
                                onClick: (e: Event) => present(mode === "pass" ? fromEvent(e) : undefined),
                            },
                            () => "›",
                        ),
                    ]),
                    h(Button, null, () => "Lights"),
                ]),
                dialog(),
                h("div", { ref: layer, class: "glass-layer" }),
            ]),
        ),
}).mount(host);
document.body.dataset.ready = "1";
