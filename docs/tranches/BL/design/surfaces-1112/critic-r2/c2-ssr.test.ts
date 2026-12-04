// @vitest-environment node
// A closed Dialog rendered on a server (a prerender, as vite-ssg runs one), with no DOM globals.
import { describe, expect, it } from "vitest";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";

describe("a closed Dialog on a server", () => {
    it("renders to a string", async () => {
        expect(typeof globalThis.Element, "no DOM globals here").toBe("undefined");
        const app = createSSRApp({
            render: () => h("main", [h(Dialog, null, () => h(DialogContent, null, () => h(DialogTitle, () => "People")))]),
        });
        let error: unknown = null;
        let html = "";
        try {
            html = await renderToString(app);
        } catch (e) {
            error = e;
        }
        console.log(`C2 ssr ${JSON.stringify({ error: error ? String(error) : null, html: html.slice(0, 80) })}`);
        expect(error).toBeNull();
    });
});
