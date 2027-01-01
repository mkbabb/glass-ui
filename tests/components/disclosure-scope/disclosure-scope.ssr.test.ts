// A site's page and its own wrapper, compiled for a server as a prerender's build compiles
// them. A wrapper compiled so keeps no tree, and Vue adds no attribute when it takes the page
// over, so the box has to wear every scope in the markup itself.
import { describe, expect, it } from "vitest";
import * as Vue from "vue";
import * as renderer from "vue/server-renderer";
import { compileTemplate } from "vue/compiler-sfc";
import { Accordion, AccordionContent, AccordionItem } from "@glass/components/accordion";
import { Collapsible, CollapsibleContent } from "@glass/components/collapsible";

function forServer(name: string, source: string): Vue.Component {
    const id = `data-v-${name}`;
    const { code, errors } = compileTemplate({
        source,
        id,
        filename: `${name}.vue`,
        scoped: true,
        ssr: true,
        ssrCssVars: [],
        compilerOptions: { mode: "function", scopeId: id },
    });
    expect(errors).toEqual([]);
    const ssrRender = new Function("require", `${code}`)((from: string) =>
        from === "vue" ? Vue : renderer,
    );
    return { name, ssrRender, __scopeId: id } as Vue.Component;
}

async function prerender(page: string): Promise<string[][]> {
    const app = Vue.createSSRApp(forServer("site", page));
    for (const part of [Accordion, AccordionContent, AccordionItem, Collapsible, CollapsibleContent])
        app.component(part.name!, part);
    app.component("Fold", forServer("fold", `<CollapsibleContent class="inner"><slot /></CollapsibleContent>`));
    app.component("Row", forServer("row", `<AccordionContent class="inner"><slot /></AccordionContent>`));
    app.component("Outer", forServer("outer", `<Fold class="outer"><slot /></Fold>`));
    const html = await renderer.renderToString(app);
    const [, region, box] = html.match(
        /(<div[^>]*\bdisclosure-region\b[^>]*>)(<div[^>]*\bdisclosure-content-body\b[^>]*>)/,
    )!;
    expect(html).toContain("words");
    return [region, box].map((tag) => [...new Set(tag.match(/data-v-\w+/g))].sort());
}

describe("a fold on a server", () => {
    it.each([
        ["a CollapsibleContent", "<CollapsibleContent class='x'>words</CollapsibleContent>", ["data-v-site"]],
        ["a site's wrapper round it", "<Fold class='x'>words</Fold>", ["data-v-fold", "data-v-site"]],
        ["a wrapper in a wrapper", "<Outer class='x'>words</Outer>", ["data-v-fold", "data-v-outer", "data-v-site"]],
    ])("%s: its box wears the region's scopes", async (_name, fold, wanted) => {
        const [region, box] = await prerender(
            `<main><Collapsible default-open>${fold}</Collapsible></main>`,
        );
        expect(box).toEqual(wanted);
        expect(box).toEqual(region);
    });

    it.each([
        ["an AccordionContent", "<AccordionContent class='x'>words</AccordionContent>", ["data-v-site"]],
        ["a site's wrapper round it", "<Row class='x'>words</Row>", ["data-v-row", "data-v-site"]],
    ])("%s: its box wears the region's scopes", async (_name, fold, wanted) => {
        const [region, box] = await prerender(
            `<main><Accordion type="single" default-value="a"><AccordionItem value="a">${fold}</AccordionItem></Accordion></main>`,
        );
        expect(box).toEqual(wanted);
        expect(box).toEqual(region);
    });
});
