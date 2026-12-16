// The critic's round-3 page: the theme-turn fixture, with controls the witness does not press.
import { createApp, h, ref } from "vue";
import { Slider } from "@glass/components/slider";
import { mount as mountTurn, type How } from "./theme-turn.fixture";

export function mount(how: How & { only?: string }): void {
    mountTurn(how);
    const want = (k: string) => !how.only || how.only === k;
    const w = window as unknown as Record<string, unknown>;
    const log: string[] = [];
    w.log = log;
    const fixed = (el: HTMLElement, css: string) => {
        el.style.cssText = `position:fixed;${css}`;
        document.body.append(el);
        return el;
    };
    if (want("drag")) for (const [id, top] of [
        ["da", 24],
        ["db", 96],
    ] as const) {
        const b = fixed(document.createElement("button"), `right:24px;top:${top}px;width:160px;height:44px`);
        b.id = id;
        b.type = "button";
        b.textContent = id;
        b.addEventListener("pointerdown", () => log.push(`${id}:down`));
        b.addEventListener("click", (e) => log.push(`${id}:click${e.isTrusted ? "" : "*"}`));
    }
    if (want("drag")) {
    const a = fixed(document.createElement("a"), "right:24px;top:168px;width:160px;height:44px;display:block;background:#8884");
    a.id = "lk";
    a.href = "#landed";
    a.textContent = "a link";
    }
    if (want("shadow")) {
    // A control in an open shadow root, as a web component draws it.
    const host = fixed(document.createElement("div"), "right:24px;top:240px;width:160px;height:44px");
    host.id = "sh";
    const inner = host.attachShadow({ mode: "open" });
    inner.innerHTML = `<button style="width:160px;height:44px">shadow</button>`;
    const sb = inner.querySelector("button")!;
    sb.addEventListener("pointerdown", () => log.push("sh:down"));
    sb.addEventListener("click", () => log.push("sh:click"));
    }
    if (want("frame")) {
    // An embed.
    const frame = fixed(document.createElement("iframe"), "right:24px;top:312px;width:160px;height:44px;border:0");
    frame.id = "fr";
    frame.srcdoc = `<body style="margin:0"><button id=b style="width:160px;height:44px">in frame</button><script>window.n=[];b.addEventListener("pointerdown",()=>n.push("down"));b.addEventListener("click",()=>n.push("click"))</script></body>`;
    }
    if (want("menu")) {
    // A target with a context menu of its own.
    const cx = fixed(document.createElement("div"), "right:24px;top:384px;width:160px;height:44px;background:#8884");
    cx.id = "cx";
    cx.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        log.push("cx:menu");
    });
    }
    if (!want("slider")) return;
    // glass's Slider.
    const sl = fixed(document.createElement("div"), "right:24px;top:456px;width:320px;height:44px");
    sl.id = "sl";
    const value = ref([20]);
    w.slider = value;
    createApp({
        setup: () => () =>
            h(Slider, {
                modelValue: value.value,
                "onUpdate:modelValue": (v: number[] | undefined) => {
                    if (v) value.value = v;
                },
                min: 0,
                max: 100,
                step: 1,
                "aria-label": "Amount",
            }),
    }).mount(sl);
}
