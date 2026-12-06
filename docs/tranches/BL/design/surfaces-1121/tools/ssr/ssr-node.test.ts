// @vitest-environment node
// Read only: a Dialog and a Sheet, closed and open, rendered in node with no DOM at all and
// no setup file, as a site's prerender renders them.
import { describe, expect, it } from "vitest";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";
import { ConfigProvider } from "reka-ui";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

describe("node, no DOM", () => {
    for (const [name, content] of [["Dialog", DialogContent], ["Sheet", SheetContent]] as const)
        for (const open of [false, true])
            for (const provider of [false, true])
                it(`${open ? "open" : "closed"} ${name}${provider ? " in a ConfigProvider" : ""}`, async () => {
                    expect(typeof globalThis.window).toBe("undefined");
                    const tree = () => h(Dialog, { defaultOpen: open }, () => h(content as Component, null, () => h(DialogTitle, () => "People")));
                    const app = createSSRApp({ render: () => h("main", [provider ? h(ConfigProvider, null, tree) : tree()]) });
                    let error: unknown = null;
                    let html = "";
                    try { html = await renderToString(app); } catch (e) { error = e; }
                    console.log(`SSR ${name} open=${open} provider=${provider} ${JSON.stringify({ error: error ? String(error) : null, dialog: html.includes('role="dialog"') })}`);
                    expect(error).toBeNull();
                });
});
