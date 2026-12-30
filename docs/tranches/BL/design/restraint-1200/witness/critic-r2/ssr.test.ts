// A site's own wrapper round a CollapsibleContent, compiled for a server as its build compiles it (`ssrRender`), rendered closed.
import { expect, it, vi } from "vitest";
import * as Vue from "vue";
import { createSSRApp, defineComponent, h, resolveComponent } from "vue";
import { renderToString, ssrRenderComponent } from "vue/server-renderer";
import { Collapsible, CollapsibleContent } from "@glass/components/collapsible";
import { Accordion, AccordionContent, AccordionItem } from "@glass/components/accordion";
void Vue; void resolveComponent;
const wrap = (C: Vue.Component) => defineComponent({
    // what compiler-ssr emits for `<template><C class="x">words</C></template>`
    ssrRender(_c: unknown, push: (s: unknown) => void, parent: unknown, attrs: object) {
        push(ssrRenderComponent(C as never, Vue.mergeProps({ class: "x" }, attrs), { default: Vue.withCtx(() => [Vue.createTextVNode("words")]), _: 1 } as never, parent as never));
    },
} as never);
for (const provider of [false]) {
    it("a wrapped CollapsibleContent renders on a server", async () => {
        const W = wrap(CollapsibleContent);
        const app = createSSRApp({ render: () => h(Collapsible, { defaultOpen: true }, () => h(W)) });
        const html = await renderToString(app); console.log(html);
        expect(html).toContain("words");
    });
    it("a wrapped AccordionContent renders on a server", async () => {
        const W = wrap(AccordionContent);
        const app = createSSRApp({ render: () => h(Accordion, { type: "single", defaultValue: "a" }, () => h(AccordionItem, { value: "a" }, () => h(W))) });
        expect(await renderToString(app)).toContain("words");
    });
}
