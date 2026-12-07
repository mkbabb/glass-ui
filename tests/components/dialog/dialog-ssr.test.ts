// A closed Dialog and a closed Sheet render on a server (a prerender, as vite-ssg runs one),
// with and without a ConfigProvider. A server has no DOM: the test lifts the DOM's globals
// for the render.
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";
import { ConfigProvider } from "reka-ui";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const DOM_GLOBALS = [
    "window",
    "document",
    "navigator",
    "Node",
    "Element",
    "HTMLElement",
    "Document",
    "DocumentFragment",
    "ShadowRoot",
    "getComputedStyle",
    "matchMedia",
    "requestAnimationFrame",
    "cancelAnimationFrame",
];

afterEach(() => vi.unstubAllGlobals());

async function renderOnServer(content: Component, provider: boolean) {
    const tree = () => h(Dialog, null, () => h(content, null, () => h(DialogTitle, () => "People")));
    const app = createSSRApp({
        render: () => h("main", [provider ? h(ConfigProvider, null, tree) : tree()]),
    });
    for (const name of DOM_GLOBALS) vi.stubGlobal(name, undefined);
    try {
        return await renderToString(app);
    } finally {
        vi.unstubAllGlobals();
    }
}

describe("a closed Dialog and Sheet on a server", () => {
    for (const [name, content] of [
        ["Dialog", DialogContent],
        ["Sheet", SheetContent],
    ] as const)
        for (const provider of [false, true])
            it(`a ${name}${provider ? " in a ConfigProvider" : ""} renders`, async () => {
                const html = await renderOnServer(content, provider);
                expect(html).toContain("<main>");
            });
});
