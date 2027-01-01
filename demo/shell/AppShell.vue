<script setup lang="ts">
import {
    computed,
    defineAsyncComponent,
    nextTick,
    onMounted,
    ref,
    shallowRef,
    watch,
} from "vue";
import { useRoute } from "vue-router";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@glass/components/dialog";
import {
    formatComboLabel,
    formatComboParts,
    registerShortcut,
    useRegisteredShortcuts,
} from "@glass/composables/keyboard";
import { useStoryNavigation } from "../chassis/useStoryNavigation";
import { arrival } from "../chassis/routeTransition";
import { warmFieldHue } from "../chassis/hero/warm-field";
import {
    shellAuroraConfig as buildShellAuroraConfig,
    shellAuroraConfigDark as buildShellAuroraConfigDark,
} from "../chassis/hero/aurora-hero";
import { useGlobalDark } from "@glass/composables/dark/useGlobalDark";
import { useHydrating } from "@glass/composables/dom/useHydrating";
// The palette-derived ground is the shell field's FRAME-0 surface and, on the
// `renderMode:"auto"` -> "css" substrate (low-power / reduced-motion / save-data), its
// PERMANENT one. It must not ride the async chunk: an empty `-z-10` plane until that
// chunk resolves is a first-paint regression, not a diet. Its deps
// (`composables/color`, the type-only `aurora/constants/presets`) are already eager.
import { auroraFallbackGround, auroraServerGround } from "@glass/components/aurora/composables/auroraFallbackGround";
// The docks stay EAGER: they are the always-visible nav chrome, and their bytes are
// small next to the two deferred surfaces below (deferring them trades KB for a
// flash of missing navigation on the first frame).
import SidebarDock from "./SidebarDock.vue";
import BottomDock from "./BottomDock.vue";
import "./dock-nav.css";

// The two async boundaries that keep the eager boot graph to what first paint needs.
//
// The configurator is a right-side Sheet opened ONLY by the dock gear or the `,`
// shortcut, so it is never visible at first paint; its reka
// dropdown/select/tooltip/floating stack has no business in the boot graph.
const PresetEditor = defineAsyncComponent(
    () => import("./configurator/PresetEditor.vue"),
);

// The live field rides its own async chunk; the static ground below paints first.
const Aurora = defineAsyncComponent(
    () => import("@glass/components/aurora/Aurora.vue"),
);

const { next, prev, nextCategory, prevCategory } = useStoryNavigation();

const showHelp = ref(false);
const shortcuts = useRegisteredShortcuts();

// The shell uses a static vertical sidebar rail. Crossfading layers is the supported
// orientation-change model; the platform cannot continuously interpolate row/column topology.

// `<main>` owns route scroll now (the shell itself is a fixed viewport frame),
// so the router's window-targeted scrollBehavior can't reset it. Reset the
// container to the top on every navigation so a new route never inherits the
// prior offset. This is the single scroll-reset owner, keyed off `route.path` (a query/hash
// change is not a page swap and must not re-scroll). Under the bare keyed
// `<component>` swap there is no <Transition> leave window to race.
const route = useRoute();
// The ground is painted on every route. Only the live canvas is conditional: a
// route whose page runs its own canvas keeps the static ground and starts no second.
const shellFieldLive = computed(() => !route.meta?.ownsCanvas);
const mainEl = ref<HTMLElement | null>(null);
const showRouteFocus = ref(false);
let pendingRouteInput: "keyboard" | "pointer" | null = null;

function markKeyboardInput(): void {
    pendingRouteInput = "keyboard";
}

function markPointerInput(): void {
    pendingRouteInput = "pointer";
}

// The page's title, announced once it has arrived. The swap can strand focus at <body>,
// so the same moment moves focus into <main tabindex="-1">, the new page's top.
const routeAnnounce = ref("");

// The ONE "put focus in the page body" act, shared by the two callers that need it:
// the arrival watch below (which cures the atomic swap stranding focus at
// <body>) and the skip link (W1-E). Two mechanisms for one intent is how the shell
// ends up with two disagreeing definitions of "the top of the page".
function focusMain(): void {
    mainEl.value?.focus({ preventScroll: true });
}

let focusAtSwap: Element | null = null;
watch(
    () => route.path,
    () => {
        mainEl.value?.scrollTo({ top: 0 });
        routeAnnounce.value = "";
        showRouteFocus.value = pendingRouteInput === "keyboard";
        pendingRouteInput = null;
        void nextTick(() => (focusAtSwap = document.activeElement));
    },
);

// One move of focus and one announcement an arrival, both once its transition has
// finished: during it the page is a picture, and a focus ring or a reader would be on a
// page still in motion. Focus a person has moved meanwhile stays where they put it.
watch(arrival, (to) => {
    routeAnnounce.value = String(to?.meta.title ?? "");
    if (document.activeElement === focusAtSwap || document.activeElement === document.body) focusMain();
});

// THE SKIP LINK (A11Y W1-E). Its target is the SAME <main tabindex="-1"> the arrival
// watch focuses, reached through the same call — the href carries the semantic
// contract AT announces, the handler carries the move. The default is prevented
// because the native jump would write `#demo-main` into a history-mode SPA URL to
// perform a focus move the shell already owns; nothing is lost, since the native
// behaviour for a `tabindex="-1"` target IS exactly `focus()`.
function onSkipToContent(): void {
    mainEl.value?.scrollTo({ top: 0 });
    focusMain();
}

// The per-route warm-field hue feeds the single shell `<Aurora>`. `warmFieldHue`
// derives the number from the route's category via the ONE documented `categoryHue`
// source (NO third color registry), warm-projected into [25,95] (cool is
// unrepresentable). `shellAuroraConfig` is a recessive vividness:0 aurora on that
// hue; it re-uploads on the persisted shell node per non-focal nav (no re-mount).
const fieldHue = computed(() =>
    warmFieldHue(String(route.meta?.categoryId ?? "foundations")),
);

// The shell field is dark-mode-aware. In dark mode
// the field swaps to the LOW-L warm-EMBER `shellAuroraConfigDark` (the luminous-dark
// model) so it composites DARK (composite L ≈ 0.12–0.16 at the kept opacityCeiling
// 0.5) and the light hero h1, muted body clear AA, while still reading WARM-ember.
// The persisted shell node re-uploads on the dark flip (no re-mount).
const { isDark } = useGlobalDark();
const shellAuroraConfig = computed(() =>
    isDark.value
        ? buildShellAuroraConfigDark(fieldHue.value)
        : buildShellAuroraConfig(fieldHue.value),
);

const hydrating = useHydrating();
const ground = computed(() =>
    hydrating.value
        ? auroraServerGround(shellAuroraConfig.value)
        : auroraFallbackGround(shellAuroraConfig.value),
);

// Vue throws a lazy part's server markup away if a prop of it changes before its chunk
// comes. So over that markup the field keeps the config the server drew until it is in.
const field = ref(null);
const servedConfig = shallowRef(
    hydrating.value && shellFieldLive.value ? shellAuroraConfig.value : null,
);
watch([field, shellFieldLive], () => (servedConfig.value = null), { once: true });

// The shell field is a recessive enhancement, NEVER a legibility dependency — a GL
// init failure leaves the placeholder/cream floor, logged but non-fatal (the M0
// onInitError contract threaded onto every Aurora mount).
function onShellAuroraError(err: Error): void {
    console.error("[demo] shell aurora init failed", err);
}

// Vue Router awaits each lazy `component: () => import()` during navigation, so the
// current page stays mounted until the new one resolves. The keyed component swaps atomically.

onMounted(() => {
    registerShortcut("]", () => next(), {
        label: "Next story",
        group: "Navigation",
    });
    registerShortcut("[", () => prev(), {
        label: "Previous story",
        group: "Navigation",
    });
    registerShortcut("}", () => nextCategory(), {
        label: "Next category",
        group: "Navigation",
    });
    registerShortcut("{", () => prevCategory(), {
        label: "Previous category",
        group: "Navigation",
    });
    registerShortcut(
        ",",
        () =>
            window.dispatchEvent(new CustomEvent("glass-ui-demo:toggle-configurator")),
        { label: "Toggle configurator", group: "UI" },
    );
    registerShortcut("?", () => (showHelp.value = !showHelp.value), {
        label: "Toggle keyboard help",
        group: "UI",
    });
});
</script>

<template>
    <!-- The site's one ground: a static plane from the shell field's own palette,
         on every route from the first frame. The live field fades in over it where
         the page does not run a canvas of its own. -->
    <div
        class="shell-ground fixed inset-0 -z-10"
        aria-hidden="true"
        :style="{
            backgroundImage: ground.backgroundImage,
            backgroundColor: ground.backgroundColor,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.5,
        }"
    />
    <Aurora
        v-if="shellFieldLive"
        ref="field"
        :config="servedConfig ?? shellAuroraConfig"
        :opacity-ceiling="0.5"
        :on-init-error="onShellAuroraError"
        class="shell-aurora fixed inset-0 -z-10"
        data-glass-field-canvas
        aria-hidden="true"
    />

    <!-- The shell grid is `"rail main"`; the pager dock is laid over the end of
         `main`, so content passes under its glass. -->
    <div
        class="demo-app-shell relative text-foreground"
        data-paper-field
        @keydown.capture="markKeyboardInput"
        @pointerdown.capture="markPointerInput"
    >
        <!-- THE SKIP LINK (A11Y W1-E) — FIRST tabbable in the shell, and it has to be
             first in the DOM to be first in the tab order. Without it a keyboard user
             tabs the entire persistent SidebarDock on every first load; the
             arrival focus move covers navigations and covers first load not at
             all, which is precisely when a visitor arrives. Hidden until focused (the
             `sr-only` / `focus:not-sr-only` pair) so it costs the pointer user
             nothing, then paints as a real control at the rail's own inset. -->
        <a
            href="#demo-main"
            class="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-pill focus-visible:bg-card focus-visible:px-4 focus-visible:py-2 focus-visible:text-small focus-visible:font-medium focus-visible:text-foreground focus-visible:shadow-[var(--focus-ring-shadow)]"
            data-shell-region="skip-to-content"
            @click.prevent="onSkipToContent"
            >Skip to content</a
        >
        <!-- Fixed vertical sidebar rail dock (off-canvas below the mobile breakpoint —
             see dock-nav.css; the BottomDock owns the off-canvas Sheet trigger).
             The shell dock is a static vertical sidebar rail. -->
        <!-- PERSISTENT CHROME IS NOT THE WORLD. The route grammar's `zoom`/`collapse`
             classes recede the root snapshot — blur, dim and travel — and the rail and
             the footer dock sit inside it, so without a name of their own they ghost
             against their own unmoved copies for the length of the flight. Naming them for the
             flight (`data-route-chrome`, routeTransition; a name held at rest stops their blur)
             lifts both out of BOTH root snapshots: they are the continuity object
             GREENFIELD-TERMINAL R-D says the dock already is, and they simply stay put.
             This is the consumer naming its own chrome; the LIBRARY still names no dock,
             and R-D's rejection of View Transitions as the dock's own collapse mechanism
             is untouched — nothing here animates a dock. -->
        <nav
            class="demo-sidebar-rail"
            data-route-chrome="gl-shell-rail"
            style="view-transition-class: gl-route-chrome"
            aria-label="Category navigation"
            data-shell-region="category-navigation"
        >
            <SidebarDock />
        </nav>

        <!-- `<main>` owns route scroll and runs the full height; `tabindex="-1"`
             lets the arrival watch move focus here. -->
        <main
            id="demo-main"
            ref="mainEl"
            tabindex="-1"
            :data-route-focus="showRouteFocus ? 'keyboard' : null"
            class="demo-main-scroller smooth-scroll relative min-h-0 min-w-0 overflow-y-auto"
        >
            <!-- The screen reader's word of a new page: the arrival watch writes its
                 title here. -->
            <p class="sr-only" aria-live="polite" role="status">
                {{ routeAnnounce }}
            </p>
            <!-- The route mutation is wrapped by the demo's native View Transition
                 owner. This keyed node carries no local animation, so native snapshots
                 and the immediate unsupported/reduced path never compete. -->
            <RouterView v-slot="{ Component }">
                <component :is="Component" :key="route.path" />
            </RouterView>
        </main>

        <!-- The pager dock, laid over the end of `main`. -->
        <BottomDock
            data-route-chrome="gl-shell-footer"
            style="view-transition-class: gl-route-chrome"
        />
    </div>

    <!-- the in-situ V↔H dock-morph stage is DEFINITION-ABSENT
         (decided-terminal). No modal, no goo teardrop, no `startViewTransition` on the
         morph path — the shell dock is a static vertical sidebar rail. -->

    <!-- The glass-ui demo Configurator — a right-side Sheet, opened by the
         SidebarDock gear control or the `,` shortcut (: the
         floating FAB is gone; the open is rehomed onto the dock gear + the
         keyboard/event path). It mounts at the shell root so the Sheet portals
         correctly regardless of the active route. -->
    <PresetEditor />

    <!-- Keyboard shortcut help dialog -->
    <Dialog v-model:open="showHelp">
        <DialogContent class="max-w-md">
            <DialogHeader>
                <DialogTitle>Keyboard shortcuts</DialogTitle>
                <DialogDescription>
                    Move around the storybook without the mouse.
                </DialogDescription>
            </DialogHeader>
            <dl class="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-small">
                <template v-for="shortcut in shortcuts" :key="shortcut.raw">
                    <!-- The glyphs are the SIGHTED form; the accessible name is the
                         spoken one. `⌘⇧Z` read aloud is punctuation, and a `delete`
                         binding also answers to Backspace, which no glyph says. -->
                    <dt
                        class="flex gap-1"
                        :aria-label="formatComboLabel(shortcut.raw)"
                    >
                        <kbd
                            v-for="part in formatComboParts(shortcut.raw)"
                            :key="part"
                            class="rounded bg-muted px-1.5 py-0.5 font-mono text-micro"
                        >
                            {{ part }}
                        </kbd>
                    </dt>
                    <dd>{{ shortcut.options.label }}</dd>
                </template>
            </dl>
        </DialogContent>
    </Dialog>
</template>

<!-- the in-situ V↔H dock-morph scoped CSS (the `[data-dock-morphing]`
     dissolve + the `[data-shell-dock-orientation="horizontal"]` fixed-floating reshape) is
     DEFINITION-ABSENT (the morph retired decided-terminal; the shell dock is a static
     vertical sidebar rail styled by dock-nav.css). -->
