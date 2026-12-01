// The audit page: /?c=<name>[&scheme=dark]. Copied into <tree>/demo/__anim/ by
// build-tree.sh; the tree's demo/main.ts is wrapped so this runs only when ?c= is set.
import "../demo.css";
import { createApp, defineAsyncComponent, h, nextTick, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import { REGISTRY } from "./registry";
import "./anim.css";

declare global {
    interface Window {
        __animReady?: boolean;
        __animError?: string;
        __animInfo?: Record<string, unknown>;
    }
}

const hands = import.meta.glob("./mounts/*.vue");
const stories = import.meta.glob(["../stories/**/*.vue", "!../stories/**/_*/**"]);

export async function boot(name: string, params: URLSearchParams): Promise<void> {
    const el = document.documentElement;
    const dark = params.get("scheme") === "dark";
    el.classList.toggle("dark", dark);
    el.style.colorScheme = dark ? "dark" : "light";
    el.setAttribute("data-anim", name);

    const row = REGISTRY[name];
    let loader: (() => Promise<unknown>) | undefined;
    let source = "";
    if (!row) {
        window.__animError = `unknown component "${name}"; known: ${Object.keys(REGISTRY).join(", ")}`;
    } else if (row.mount === "hand") {
        source = `./mounts/${name}.vue`;
        loader = hands[source];
    } else if (row.story) {
        source = `../stories/${row.story}.vue`;
        loader = stories[source];
    }
    if (!loader) {
        window.__animError ??= `no page for "${name}" (${source})`;
        document.body.textContent = window.__animError;
        window.__animReady = true;
        return;
    }

    const Page = defineAsyncComponent(loader as () => Promise<Component>);
    // Stories may read the route; give them a memory router parked on their own path
    // so nothing touches window.location.
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [{ path: "/:p(.*)*", component: { render: () => null } }],
    });
    const app = createApp({
        render: () =>
            h("main", { class: "anim-root", "data-testid": "anim-root", "data-c": name }, [
                h(Page),
            ]),
    });
    app.use(router);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[anim] app error", info, err);
        window.__animError = String(err);
    };
    await router.push(row?.story ? `/${row.story}` : "/");
    app.mount("#app");

    // Wait for the async page, fonts, and two frames, then stamp test ids.
    await nextTick();
    const t0 = performance.now();
    while (!document.querySelector(".anim-root > *") && performance.now() - t0 < 8000) {
        await new Promise((r) => setTimeout(r, 30));
    }
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    if (row?.root) {
        document.querySelectorAll(row.root).forEach((node, i) => {
            if (!node.hasAttribute("data-testid")) node.setAttribute("data-testid", `${name}-${i}`);
        });
    }
    window.__animInfo = {
        name,
        source,
        stamped: row?.root ? document.querySelectorAll(row.root).length : 0,
        testids: [...document.querySelectorAll("[data-testid]")].map((n) => n.getAttribute("data-testid")),
    };
    window.__animReady = true;
}
