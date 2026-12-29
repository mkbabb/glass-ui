import { shallowRef, watch, type Ref } from "vue";
import { deepActive } from "../focus";
import { holds, hostOf } from "./contract";

/**
 * THE QUIET RETURN (U/B7b L · O-11, O-19). reka's modal content answers its
 * close-auto-focus with a bare `triggerElement.focus()`, which scrolls the page to it on
 * every close. Glass owns the return instead: what opened the surface (`useOpener`), with
 * `preventScroll`. A consumer
 * that cancels the event (its own `@close-auto-focus` runs first) keeps its say.
 *
 * The return is for focus the plate holds or has dropped: inside the plate, which fires
 * the event before it leaves the page, or on `<body>`. Focus anywhere else was put there,
 * by the person (a field beside a non-modal dialog) or by the close itself, and stays.
 */
export function returnFocusQuietly(trigger: () => HTMLElement | null | undefined) {
    return (event: Event): void => {
        if (event.defaultPrevented) return;
        event.preventDefault();
        const at = deepActive();
        if (at && at !== document.body && !holdsFocus(event.target as Element)) return;
        trigger()?.focus({ preventScroll: true });
    };
}

/**
 * What opened a Dialog or a Sheet, for its focus to go back to.
 *
 * reka takes the element that holds the focus as the content mounts for the trigger. In
 * WebKit a clicked button takes no focus, so that is the box round the button: a Dialog's
 * plate, an enlarged figure, a section. reka then read every press in that box as a press on
 * the trigger, and a live Sheet opened from it never closed on one. So a box is not kept as
 * the trigger: the button the box holds is, where a `DialogTrigger` named one. With none, the
 * surface has no trigger, and the box is only where the focus returns.
 */
export function useOpener(
    trigger: Ref<HTMLElement | undefined>,
): () => HTMLElement | undefined {
    const opener = shallowRef(trigger.value);
    watch(
        trigger,
        (now, was) => {
            if (!now) return;
            const button = was?.isConnected && was !== now && holds(now, was) ? was : undefined;
            opener.value = button ?? now;
            if (button || now.matches("[data-dismissable-layer]") || hostOf(now) === now)
                trigger.value = button;
        },
        { flush: "sync" },
    );
    return () => trigger.value ?? opener.value;
}

/**
 * Whether focus sits inside `el`, across shadow roots. Each tree names the focus by the
 * host it passes through (the document its outermost host, each shadow root the next),
 * and `contains` stops at a shadow root. So the read steps down that chain and asks at
 * each level: a plate inside a shadow root finds the focus at its own level, and a plate
 * holding a web component finds it at the component's host.
 */
export function holdsFocus(el: Element | null | undefined): boolean {
    for (let at = document.activeElement; el && at; at = at.shadowRoot?.activeElement ?? null)
        if (el.contains(at)) return true;
    return false;
}
