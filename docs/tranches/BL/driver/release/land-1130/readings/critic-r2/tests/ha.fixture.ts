// Critic round 2 fixture: glass in an open shadow root in Home Assistant's own form, its parts
// copied from `apx/ui-r18`: `core/sheet.ts`'s adoption (each bare :root also :host, the flip
// root paired with :host, @property on the document), `core/define.ts`'s KitBox (reka's
// ConfigProvider teleporting into the box's last child once it exists, `glass-root dark` on the
// box), and `tiles/sheet.ts`'s sheet: a component mounted into the box with `open =
// shallowRef(true)`, on a phone a bottom SheetContent whose detent ladder and opening detent are
// re-fitted from the body's measured height after it lays out (`fit`), wider a DialogContent,
// glass in dark and opaque in light. Plus the same surfaces opened by a DialogTrigger.

import "../components/_shared/shadow-root.fixture.css";
import { ConfigProvider } from "reka-ui";
import { createApp, defineComponent, h, onBeforeUnmount, onMounted, ref, shallowRef, type Component } from "vue";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

export type Kind = "phone" | "desk" | "trigger-phone" | "trigger-desk";

const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
const FLIP_ROOT = /:where\(:root:not\(\[data-glass-scheme-flip\]\)\)/g;
const DETENTS = [0.55, 1] as const;

let shadow: ShadowRoot;
const dark = ref(false);
const shown = ref(false);
const openT = ref(false);
let leave = (): void => {};
export const log: string[] = [];

function adopt(host: HTMLElement): ShadowRoot {
    const scoped: string[] = [];
    const props: string[] = [];
    for (const sheet of [...document.styleSheets]) {
        for (const rule of [...sheet.cssRules]) (rule.cssText.startsWith("@property") ? props : scoped).push(rule.cssText);
        sheet.disabled = true;
    }
    const docSheet = new CSSStyleSheet();
    docSheet.replaceSync(props.join("\n"));
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, docSheet];
    const el = new CSSStyleSheet();
    el.replaceSync(
        scoped.join("\n").replace(BARE_ROOT, ":root,:host").replace(FLIP_ROOT, ":where(:root:not([data-glass-scheme-flip]), :host)"),
    );
    const root = host.attachShadow({ mode: "open" });
    root.adoptedStyleSheets = [el];
    return root;
}

// core/define.ts KitBox, verbatim in shape.
const KitBox = defineComponent({
    props: { dark: { type: Boolean, default: false } },
    setup(props, { slots }) {
        const layer = shallowRef<HTMLElement>();
        return () =>
            h(ConfigProvider as Component, layer.value === undefined ? {} : { teleportTo: layer.value }, {
                default: () =>
                    h("div", { class: props.dark ? "glass-root dark" : "glass-root" }, [
                        slots.default?.(),
                        h("div", { ref: layer, class: "glass-layer" }),
                    ]),
            });
    },
});

const naturalOf = (body: HTMLElement): number => {
    const last = body.lastElementChild;
    if (last === null) return body.scrollHeight;
    const pad = Number.parseFloat(getComputedStyle(body).paddingBlockEnd) || 0;
    return last.getBoundingClientRect().bottom - body.getBoundingClientRect().top + body.scrollTop + pad;
};

// tiles/sheet.ts's sheet, cut to what reaches glass: mounted open, fitted after layout.
const HaSheet = defineComponent({
    props: { phone: Boolean, dark: Boolean },
    setup(props) {
        const open = shallowRef(true);
        const body = ref<HTMLElement | null>(null);
        const ladder = shallowRef<readonly number[]>(DETENTS);
        const opening = shallowRef<number>(DETENTS[0]);
        const fit = (): void => {
            const scroller = body.value;
            const plate = scroller?.closest<HTMLElement>("[data-slot=sheet-content]");
            if (!scroller || !plate) return;
            const content = plate.getBoundingClientRect().height - scroller.clientHeight + naturalOf(scroller);
            if (content <= 0) return;
            const room = window.innerHeight;
            const rungs = content <= room * DETENTS[0] ? [Math.min(DETENTS[0], (Math.ceil(content) + 1) / room), 1] : DETENTS;
            ladder.value = rungs;
            opening.value = rungs === DETENTS ? 1 : (rungs[0] as number);
            log.push(`fit ${rungs.map((r) => r.toFixed(3)).join(",")} at ${performance.now().toFixed(0)}`);
        };
        let ro: ResizeObserver | undefined;
        onMounted(() => {
            requestAnimationFrame(() => {
                if (!body.value) return;
                ro = new ResizeObserver(fit);
                ro.observe(body.value);
            });
        });
        onBeforeUnmount(() => ro?.disconnect());
        leave = () => void (open.value = false);
        const bodyNode = () =>
            h("div", { ref: body, class: "sheet-body", style: "overflow:auto;padding:12px" }, [
                h("p", "Kitchen light is on at 40 %."),
                h("button", { type: "button" }, "Turn off"),
            ]);
        const header = () => h(DialogHeader as Component, null, () => h(DialogTitle as Component, () => "Kitchen light"));
        return () =>
            h(
                Dialog as Component,
                { open: open.value, modal: true, "onUpdate:open": (next: boolean) => void (next || leave()) },
                () =>
                    props.phone
                        ? h(
                              SheetContent as Component,
                              { side: "bottom", surface: "opaque", detents: ladder.value, detent: opening.value },
                              () => [header(), bodyNode()],
                          )
                        : h(DialogContent as Component, { surface: props.dark ? "glass" : "opaque" }, () =>
                              h("div", { class: "sheet-frame" }, [header(), bodyNode()]),
                          ),
            );
    },
});

const Triggered = defineComponent({
    props: { phone: Boolean },
    setup(props) {
        leave = () => void (openT.value = false);
        return () =>
            h(Dialog as Component, { open: openT.value, modal: true, "onUpdate:open": (v: boolean) => (openT.value = v) }, () => [
                h(DialogTrigger as Component, { asChild: true }, () =>
                    h("button", { type: "button", "data-testid": "trigger" }, "Open"),
                ),
                props.phone
                    ? h(SheetContent as Component, { side: "bottom", detents: [0.4, 0.9], detent: 0.4 }, () => [
                          h(DialogTitle as Component, () => "Kitchen light"),
                      ])
                    : h(DialogContent as Component, null, () => [h(DialogTitle as Component, () => "Kitchen light")]),
            ]);
    },
});

export function mount(kind: Kind, isDark: boolean): void {
    dark.value = isDark;
    shown.value = false;
    openT.value = false;
    const host = document.createElement("glass-card");
    document.body.append(host);
    const root = adopt(host);
    const at = document.createElement("div");
    root.append(at);
    shadow = root;
    const phone = kind === "phone" || kind === "trigger-phone";
    createApp({
        render: () =>
            h(KitBox, { dark: dark.value }, () => [
                h("div", { class: "card", style: "padding:16px" }, "Kitchen"),
                kind.startsWith("trigger")
                    ? h(Triggered, { phone })
                    : shown.value
                      ? h(HaSheet, { phone, dark: dark.value })
                      : null,
            ]),
    }).mount(at);
}

/** Opens the surface as its kind does: mounted open into the box, or by its trigger. */
export function show(kind: Kind): void {
    if (kind.startsWith("trigger")) shadow.querySelector<HTMLElement>('[data-testid="trigger"]')!.click();
    else shown.value = true;
}
export const close = (): void => leave();
export const q = (selector: string): HTMLElement | null => shadow.querySelector(selector);
export const scheme = (selector: string): string => getComputedStyle(q(selector) ?? shadow.host).colorScheme;
