import { createMemoryHistory, createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import {
    CATEGORIES,
    cardsRunCanvas,
    cardsSetCode,
    firstStoryPath,
} from "./stories/manifest";
import { loadCodeFace } from "./chassis/code/code-face";
import { installRouteArrivals } from "./chassis/routeTransition";

/**
 * Routes are derived from the manifest: `/`, a `/:category` section page per category
 * and a `/:category/:story` route per row. `meta.ownsCanvas` is read from the rows'
 * own `canvas` declarations: where the page (or a card on it) runs a live canvas, the
 * shell keeps its field static. `meta.codeFace` is read from the rows' `codeFace` the
 * same way: the code face's load starts as a navigation to the page starts.
 */
function buildRoutes(): RouteRecordRaw[] {
    const routes: RouteRecordRaw[] = [
        {
            path: "/",
            name: "home",
            component: () => import("./chassis/landing/CatalogLanding.vue"),
            meta: {
                landing: true,
                title: "Glass UI",
                ownsCanvas: cardsRunCanvas(
                    CATEGORIES.flatMap((c) => c.stories.slice(0, 1)),
                ),
                codeFace: cardsSetCode(CATEGORIES.flatMap((c) => c.stories.slice(0, 1))),
            },
        },
    ];

    for (const category of CATEGORIES) {
        // A category's landing is its title, its lede and a card per page.
        routes.push(
            category.stories.length > 0
                ? {
                      path: `/${category.id}`,
                      name: `category:${category.id}`,
                      component: () => import("./chassis/landing/SectionLanding.vue"),
                      meta: {
                          categoryId: category.id,
                          landing: true,
                          title: category.title,
                          ownsCanvas: cardsRunCanvas(category.stories),
                          codeFace: cardsSetCode(category.stories),
                      },
                  }
                : {
                      path: `/${category.id}`,
                      name: `category:${category.id}`,
                      redirect: () => firstStoryPath(),
                  },
        );

        for (const story of category.stories) {
            routes.push({
                path: `/${category.id}/${story.id}`,
                name: `story:${category.id}:${story.id}`,
                component: story.component,
                meta: {
                    categoryId: category.id,
                    storyId: story.id,
                    title: story.title,
                    section: category.title,
                    ownsCanvas: Boolean(story.canvas),
                    codeFace: Boolean(story.codeFace),
                },
            });
        }
    }

    // Retired, folded, relocated, and unknown paths all resolve honestly to the
    // semantic 404. Canonical category and story routes above remain unchanged.
    routes.push({
        path: "/:pathMatch(.*)*",
        name: "not-found",
        component: () => import("./shell/NotFound.vue"),
        meta: { title: "Page not found" },
    });

    return routes;
}

export const router = createRouter({
    // A server has no address bar: it renders the page it is asked for.
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes: buildRoutes(),
    // `<main>` owns route scroll, so a window scroll reset would duplicate the
    // AppShell `route.path` watch that scrolls `mainEl` to the top. The ONE scroll-reset
    // owner is the AppShell watch.
});

// The tab, the history list and a screen reader's page title name the page.
const SITE = "Glass UI";
router.afterEach((to, _from, failure) => {
    // A server has no tab to name; the first navigation in the browser names it.
    if (failure || import.meta.env.SSR) return;
    // A story's title holds its section too: two sections have a page called Navigation.
    document.title = [to.meta.title, to.meta.section, SITE].filter((part, i) => part && (i === 2 || part !== SITE)).join(" · ");
});

// A page whose first screen sets the code face starts the face's load as the navigation
// starts, beside its chunks (on a first visit, as the app starts), so the face is in
// hand by the page's first text layout. Nothing waits for it: the face is `optional`,
// and one that arrives later is never swapped in.
router.beforeEach((to) => {
    if (to.meta.codeFace) void loadCodeFace();
});

// Load each lazy route chunk before the arrival's transition starts, so the page keeps
// drawing while it loads and the new page's picture never holds an unresolved component.
router.beforeResolve(async (to) => {
    const comps = to.matched
        .map((r) => r.components?.default)
        .filter(
            (c): c is () => Promise<unknown> => typeof c === "function",
        );
    await Promise.all(comps.map((c) => c().catch(() => undefined)));
    return true;
});

// A server draws one page and crosses to none.
if (!import.meta.env.SSR) installRouteArrivals(router);
