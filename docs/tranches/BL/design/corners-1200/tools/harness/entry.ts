// The corners-1200 lane's harness entry. build.sh copies this folder into the tree's demo/__corners/ and wraps
// the demo entry: /?c=corners boots the page here, any other URL boots the demo.
import "../demo.css";
import { createApp, h } from "vue";
import { CATEGORIES } from "../stories/manifest";

export async function boot(params: URLSearchParams): Promise<void> {
    const w = window as unknown as { __ready?: boolean; __routes?: string[] };
    w.__routes = ["/", ...CATEGORIES.flatMap((c) => [`/${c.id}`, ...c.stories.map((s) => `/${c.id}/${s.id}`)])];
    const dark = params.get("scheme") === "dark";
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    // After demo.css, so its layer order stands first.
    const Page = (await import("./Page.vue")).default;
    createApp({ render: () => h(Page, { api: params.get("api") ?? "new" }) }).mount("#app");
    await document.fonts.ready;
    await new Promise<void>((r) => setTimeout(r, 400));
    w.__ready = true;
}
