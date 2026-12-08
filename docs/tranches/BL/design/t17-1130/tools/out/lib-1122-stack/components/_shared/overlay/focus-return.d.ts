/**
 * THE QUIET RETURN (U/B7b L · O-11, O-19). reka's modal content answers its
 * close-auto-focus with a bare `triggerElement.focus()`. In WebKit a clicked button
 * takes no focus, so reka records the nearest focusable ancestor as the trigger (a
 * figure plate, a section), and the bare focus scrolls the page to it on every close.
 * Glass owns the return instead: the same element, with `preventScroll`. A consumer
 * that cancels the event (its own `@close-auto-focus` runs first) keeps its say.
 *
 * The return is for focus the plate holds or has dropped: inside the plate, which fires
 * the event before it leaves the page, or on `<body>`. Focus anywhere else was put there,
 * by the person (a field beside a non-modal dialog) or by the close itself, and stays.
 */
export declare function returnFocusQuietly(trigger: () => HTMLElement | null | undefined): (event: Event) => void;
/**
 * Whether focus sits inside `el`, across shadow roots. Each tree names the focus by the
 * host it passes through (the document its outermost host, each shadow root the next),
 * and `contains` stops at a shadow root. So the read steps down that chain and asks at
 * each level: a plate inside a shadow root finds the focus at its own level, and a plate
 * holding a web component finds it at the component's host.
 */
export declare function holdsFocus(el: Element | null | undefined): boolean;
