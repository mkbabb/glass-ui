import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { collectStyleClosure } from "../vite.style-fold";
import * as Aurora from "@glass/components/aurora";
import * as BlobSurface from "@glass/components/blob";
// @ts-expect-error the component-internal renderer contract is not public
import type { UseMetaballRendererOptions } from "@glass/components/blob";
import * as CarouselSurface from "@glass/components/carousel";
import * as CardSurface from "@glass/components/card";
import * as CommandSurface from "@glass/components/command";
import * as Glass from "@glass/index";
import * as DarkModeToggleSurface from "@glass/components/dark-mode-toggle";
import * as Dark from "@glass/composables/dark";
import * as DataTableSurface from "@glass/components/data-table";
import * as DialogSurface from "@glass/components/dialog";
import * as Dock from "@glass/components/dock";
import * as DockTriggerSurface from "@glass/components/dock/trigger";
import * as MenuSurface from "@glass/components/menu";
import * as ExpandableContainerSurface from "@glass/components/expandable-container";
import * as InputSurface from "@glass/components/input";
import * as TextareaSurface from "@glass/components/textarea";
import * as CheckboxSurface from "@glass/components/checkbox";
import * as RadioGroupSurface from "@glass/components/radio-group";
import * as SheetSurface from "@glass/components/sheet";
import * as HandMarkSurface from "@glass/components/handmark";
import * as InfiniteScrollSurface from "@glass/components/infinite-scroll";
import * as Keyboard from "@glass/composables/keyboard";
import * as LabeledFieldSurface from "@glass/components/labeled-field";
import * as MetricSurface from "@glass/components/metric";
import * as Motion from "@glass/composables/motion";
import * as MotionCore from "@glass/composables/motion/core";
import * as PopoverSurface from "@glass/components/popover";
import * as ProgressSurface from "@glass/components/progress";
import * as SelectSurface from "@glass/components/select";
import * as Sidebar from "@glass/composables/sidebar";
import * as ScrollProgressRimSurface from "@glass/components/scroll-progress-rim";
import * as SortableListSurface from "@glass/components/sortable-list";
import * as StatusDotSurface from "@glass/components/status-dot";
import * as DotRingSurface from "@glass/components/dot-ring";
import * as AlertSurface from "@glass/components/alert";
import * as SkeletonSurface from "@glass/components/skeleton";
import * as AccordionSurface from "@glass/components/accordion";
import * as SurfacePackage from "@glass/components/surface";
import * as TabsSurface from "@glass/components/tabs";
import * as TimelineSurface from "@glass/components/timeline";
// [2026-09-17 · O-20 GAP] The nameability doors, type-only. Each of these three is spent
// by a signature the package already publishes — `FourierFieldConfig.source`, the
// `rendererStatus` emit/expose, `backend: () => GpuBackend` — and none of them resolved
// from any of the 68 entries, so the library's own stories deep-imported them and the
// demo wrote an indexed-access cast instead of the name. These imports ARE the
// assertion: they fail to typecheck when a door closes.
import type { FourierSource } from "@glass/components/fourier-field";
import type { GpuBackend, RendererStatus } from "@glass/index";
// [2026-09-22 · register wave 10-3] The mirror door: `ColorResolver` is CUT from
// `./color` at 10.0.0 with the const it annotated. The directive is the assertion —
// it goes unused, and fails, if the name comes back.
// @ts-expect-error — `ColorResolver` is no longer exported from `./color`.
import type { ColorResolver as _RetiredColorResolver } from "@glass/composables/color";
import * as ColorSurface from "@glass/composables/color";
import * as FourierFieldSurface from "@glass/components/fourier-field";
import * as ChipSurface from "@glass/components/chip";
import * as TypewriterSurface from "@glass/components/typewriter";

function runVerifierProbe(probe: string, ...args: string[]): string {
    return execFileSync(process.execPath, ["--input-type=module", "-e", probe, ...args], {
        cwd: process.cwd(),
        encoding: "utf8",
    });
}

const uiRuntimeExports = [
    "Accordion",
    "Alert",
    "Avatar",
    "Badge",
    "Button",
    "Card",
    "Checkbox",
    "Collapsible",
    "Command",
    "DataTable",
    "Dialog",
    "DotRing",
    "ContextMenu",
    "DropdownMenu",
    // HoverCard folded onto <Popover trigger="hover"> (clean break).
    "Label",
    // MultiSelect + the Combobox wrapper family retired: the reka Combobox
    // substrate is wrapped by the ONE Command family (clean break); any
    // anchored-input (field-mode) selection-list surfaces there.
    "NumberField",
    "Popover",
    "Progress",
    "RadioGroup",
    "Select",
    "Separator",
    // `Sheet` (the reka wrapper family) stays off this list: the side surface ships as
    // the single `SheetContent` root key below, composed inside `<Dialog>`.
    "Skeleton",
    "Slider",
    // [2026-08-08 · BK #87 W-MARKS] StatusDot reaches the ROOT barrel. It shipped
    // publicly while being absent from BOTH barrels — findable only through its
    // `./status-dot` subpath, which is how all seven of its external importers
    // reach it. The subpath is unchanged; this ends the third public-surface
    // grammar.
    "STATUS_DOT_STATES",
    "StatusDot",
    "Switch",
    "Table",
    // `ui/Tabs` (the reka wrapper family) LEFT the public root barrel
    // (the canonical panel-nav surface is now `<SegmentedTabs variant="underline">`
    // on `@mkbabb/glass-ui/tabs`; the reka substrate stays INTERNAL for the dock-rail
    // consumer only). The retirement is asserted in nonCoreRootRetirements below.
    "Toast",
    "ToggleGroup",
    "Tooltip",
];

// Vueuse-bearing form primitives (Input, Textarea, Combobox*) and the
// Carousel family moved to the `/forms` + `/carousel` subpaths; the dark-mode
// + keyboard composables moved to `/dark` + `/keyboard`. Root barrel no
// longer re-exports any vueuse-bearing symbol (SCC trap closure).
//
// keyframes.js-bearing motion composables (`useScrollProgress`,
// `useAnimatedNumber`, `useRAFLoop`,
// `useIntersectionPause`, `installDarkModeSync`, `DAMPING`, `SNAP_THRESHOLD`)
// moved to `/motion`. Root barrel no longer reaches `@mkbabb/keyframes.js`
// statically.
const composableRuntimeExports = [
    "useTouchGate",
    "useTimer",
    "useInterval",
    // UseGlassRenderer/createGlassFilter/destroyGlassFilter
    // retired off the root barrel (the detection-cascade cluster; its binary
    // consumer GlassPanel retired at the prune, no second consumer).
    // UseClipboard composable promotion.
    // The stateless clipboard door is writeClipboard,
    // the honest primitive shared with useClipboard; the lossy copyToClipboard
    // boolean wrapper is cut, its boolean+callback sugar demoted to a consumer
    // preset (value.js adopts writeClipboard).
    "useClipboard",
    "writeClipboard",
];

const rootRuntimeExports = [
    ...uiRuntimeExports,
    ...composableRuntimeExports,
    "AccordionContent",
    "AccordionItem",
    "AccordionTrigger",
    "AlertDescription",
    "AlertTitle",
    "AvatarFallback",
    "AvatarImage",
    "CONFIGURATOR_SIZE_KEY",
    "CardContent",
    "CardDescription",
    "CardFooter",
    "CardHeader",
    "CardTitle",
    "CollapsibleContent",
    "CollapsibleTrigger",
    "CommandDialog",
    "CommandEmpty",
    "CommandGroup",
    "CommandInput",
    "CommandItem",
    "CommandList",
    "CommandSeparator",
    "CommandShortcut",
    "Configurator",
    "ConfiguratorLayer",
    "ConfiguratorRow",
    "DialogClose",
    "DialogContent",
    "DialogDescription",
    "DialogFooter",
    "DialogHeader",
    "DialogTitle",
    "DialogTrigger",
    "DropdownMenuCheckboxItem",
    "DropdownMenuContent",
    "DropdownMenuGroup",
    "DropdownMenuItem",
    "DropdownMenuLabel",
    "DropdownMenuRadioGroup",
    "DropdownMenuRadioItem",
    "DropdownMenuSeparator",
    "DropdownMenuShortcut",
    "DropdownMenuSub",
    "DropdownMenuSubContent",
    "DropdownMenuSubTrigger",
    "DropdownMenuTrigger",
    // [2026-08-08 · BK #82 W-FIELD] `NumberFieldContent` retired with the wrapper
    // node it rendered and the two byte-twin steppers folded into one
    // `NumberFieldStep direction=`. This is the LANE's own component retirement, not
    // a bump of the subpath surface: ~~the four `./input`/`./textarea`/`./checkbox`/
    // `./radio-group` mints and the `./forms` retirement remain the ONE batched
    // export-surface cut's (CWT-3 §2 C-10), and `regen-exports.mjs` still reproduces
    // exportKeys 66/66 EXACT.~~ [2026-08-09 · BK #66 CLOSE · RT-65-C] THE CUT LANDED, whole and once:
    // the four mints + `./sheet` + `./menu` in, `./forms` + `./dropdown-menu` out,
    // `regen-exports.mjs` reproduces exportKeys ~~70/70~~ EXACT. [2026-08-10 · BK #21
    // W-DAG-REDUCE] The batched cut was not the last one: `./canvas` is CUT here and the
    // reproduction is ~~**69/69 EXACT**~~. The six names it published all live on the root
    // barrel below and are unmoved — this list did not change by a byte, which is the
    // point of citing it: a subpath cut that touches the root surface is a different act.
    // [2026-08-25 · BK #42 W-SEARCH] Nor was THAT the last one: `./search` is CUT and
    // the reproduction is **68/68 EXACT**. Same shape as `./canvas` and cited for the
    // same reason — this list is again unchanged by a byte, because the root barrel
    // never carried `SearchBar` or the fuzzy names in the first place. That is what
    // made the cut TOTAL rather than a narrowing: `./search` was the only door.
    "NumberFieldInput",
    "NumberFieldStep",
    "PopoverContent",
    "PopoverTrigger",
    "RadioGroupItem",
    "SelectContent",
    "SelectGroup",
    "SelectItem",
    "SelectLabel",
    // [BK #81 W-PICKER] `SelectScrollUpButton` + `SelectScrollDownButton` were two
    // SFCs reachable from neither barrel — the listbox's scroll affordance could not
    // be restyled or replaced at all. ONE component keyed by `direction`, published
    // here and on `./select`. A types-and-one-component addition to an existing
    // surface, not a subpath mint: C-10's batched export cut is untouched.
    "SelectScrollButton",
    "SelectSeparator",
    "SelectTrigger",
    "SelectValue",
    // The side sheet is its own component again (BK #38): `SheetContent` is a ROOT
    // barrel key. The `./sheet` package subpath is a separate byte and rides the one
    // batched export cut (RT-38D → #65) — this list is the root surface, not the map.
    "SheetContent",
    "TableBody",
    "TableCaption",
    "TableCell",
    "TableEmpty",
    "TableHead",
    "TableHeader",
    "TableRow",
    "ToastAction",
    "ToastClose",
    "ToastDescription",
    "ToastTitle",
    "Toaster",
    "ToggleGroupItem",
    "TooltipContent",
    "TooltipProvider",
    "TooltipTrigger",
    "alertVariants",
    "auroraCursorMapping",
    "badgeVariants",
    "blobPullMapping",
    "cn",
    "constellationWellMapping",
    "createSpecularWriter",
    "createTokenColorCache",
    "fuzzyMatch",
    "provideConfiguratorSize",
    "resolveCanvasColor",
    "resolveTokenColor",
    "snapshotField",
    "startViewTransition",
    "supportsScrollTimeline",
    "supportsViewTimeline",
    "supportsViewTransitions",
    "toast",
    "useBreakpoint",
    "useCanvas2D",
    "useConfiguratorState",
    "useDragVelocity",
    "useIdleReady",
    "useLiquidFlex",
    "useOptionalConfiguratorSize",
    "usePointerVelocityField",
    "useResizeObserver",
    "useRootScrollLock",
    "useRoutePointer",
    "useSpecularTracking",
    "useToast",
    "useTokenColor",
    "useUserInvalidAria",
    "useViewportReady",
    "vReveal",
    "vSpecular",
] as const;

const subpathRuntimeExports = [
    // `./drawer` RETIRED with its directory (BK #39): the family was a placement plus a
    // scalar, and both are props on `<SheetContent>` now — `detents` and `detent`.
    // [2026-08-25 · BK #42 W-SEARCH] ~~`{ subpath: "search", surface: Search, name:
    // "useFuzzySearch" }`~~ — STRUCK WITH ITS SUBPATH. `./search` is CUT: `SearchBar`
    // went DELETE-with-relay and the fuzzy engine is INTERNAL at
    // `src/composables/search/` (TR:192 ⊕⁵ SE-4). There is no row to weaken here,
    // because there is no door left to assert a runtime name behind — the `import * as
    // Search` binding this row read is struck with it. The cut is proven POSITIVELY
    // instead, by the export-key census below and by `regen-exports` reproducing
    // package.json exactly at 68 keys.
    // The `ProgressiveSidebar` SFC is gone; the `./sidebar` subpath now
    // surfaces composables only.
    { subpath: "sidebar", surface: Sidebar, name: "useScrollTracker" },
    { subpath: "sidebar", surface: Sidebar, name: "useSidebarFollow" },
    { subpath: "sidebar", surface: Sidebar, name: "useTreeIndex" },
    { subpath: "sidebar", surface: Sidebar, name: "buildTreeIndex" },
    {
        subpath: "dark-mode-toggle",
        surface: DarkModeToggleSurface,
        name: "DarkModeToggle",
    },
    {
        subpath: "infinite-scroll",
        surface: InfiniteScrollSurface,
        name: "InfiniteScroll",
    },
    {
        subpath: "infinite-scroll",
        surface: InfiniteScrollSurface,
        name: "useInfiniteScroll",
    },
    { subpath: "tabs", surface: TabsSurface, name: "SegmentedTabs" },
    { subpath: "typewriter", surface: TypewriterSurface, name: "TypewriterText" },
    { subpath: "typewriter", surface: TypewriterSurface, name: "useTypewriter" },
    { subpath: "aurora", surface: Aurora, name: "Aurora" },
    { subpath: "aurora", surface: Aurora, name: "useAurora" },
    { subpath: "status-dot", surface: StatusDotSurface, name: "StatusDot" },
    { subpath: "dot-ring", surface: DotRingSurface, name: "DotRing" },
    { subpath: "alert", surface: AlertSurface, name: "Alert" },
    { subpath: "alert", surface: AlertSurface, name: "AlertDescription" },
    { subpath: "alert", surface: AlertSurface, name: "AlertTitle" },
    { subpath: "alert", surface: AlertSurface, name: "alertVariants" },
    { subpath: "skeleton", surface: SkeletonSurface, name: "Skeleton" },
    { subpath: "accordion", surface: AccordionSurface, name: "Accordion" },
    { subpath: "accordion", surface: AccordionSurface, name: "AccordionContent" },
    { subpath: "accordion", surface: AccordionSurface, name: "AccordionItem" },
    { subpath: "accordion", surface: AccordionSurface, name: "AccordionTrigger" },
    { subpath: "handmark", surface: HandMarkSurface, name: "HandMark" },
    // ToggleChip + SelectableChip FOLDED onto the ONE <Chip>
    // (shape × tone; clean break, no alias). Chip ships subpath-ONLY (/chip, OFF the
    // value.js-free root barrel — the value.js-bearing ink solve rides the dynamic
    // accent-tone-solve leaf; the dynamic color-leaf precedent).
    { subpath: "chip", surface: ChipSurface, name: "Chip" },
    {
        subpath: "scroll-progress-rim",
        surface: ScrollProgressRimSurface,
        name: "ScrollProgressRim",
    },
    { subpath: "sortable-list", surface: SortableListSurface, name: "SortableList" },
    { subpath: "timeline", surface: TimelineSurface, name: "Timeline" },
    // [2026-09-17 · O-20 A-8] The hue-wrap law gets a door. `accentFor(i)` and the
    // `(HUE_OFFSET + HUE_STRIDE·i) % HUE_STOPS` constants it walks were shipped in
    // `geometry.d.ts` and named on no entry, so a consumer painting a legend beside the
    // Timeline had to re-derive the wrap — and index-interpolated past stop 13 instead
    // (the named needs: value.js B-7's L-10 and keyframes.js KF-W7 C-15).
    // `layout`/`fillFor`/`aggregate` stay internal.
    { subpath: "timeline", surface: TimelineSurface, name: "accentFor" },
    { subpath: "timeline", surface: TimelineSurface, name: "HUE_OFFSET" },
    { subpath: "timeline", surface: TimelineSurface, name: "HUE_STRIDE" },
    { subpath: "timeline", surface: TimelineSurface, name: "HUE_STOPS" },
    {
        subpath: "expandable-container",
        surface: ExpandableContainerSurface,
        name: "ExpandableContainer",
    },
    // Vueuse-bearing subpaths. [2026-08-09 · BK #66 CLOSE · RT-65-C] `./forms` RETIRED — a curated
    // union of four components was a second door onto the same source. Each
    // component now has exactly one subpath, which is the stateable rule.
    { subpath: "input", surface: InputSurface, name: "Input" },
    { subpath: "textarea", surface: TextareaSurface, name: "Textarea" },
    { subpath: "checkbox", surface: CheckboxSurface, name: "Checkbox" },
    { subpath: "radio-group", surface: RadioGroupSurface, name: "RadioGroup" },
    { subpath: "radio-group", surface: RadioGroupSurface, name: "RadioGroupItem" },
    // RT-38D — `./sheet` MINTS. Two consumer roots already import this specifier
    // against a key that did not exist; the mint repairs a live break.
    { subpath: "sheet", surface: SheetSurface, name: "SheetContent" },
    { subpath: "carousel", surface: CarouselSurface, name: "useCarousel" },
    { subpath: "dark", surface: Dark, name: "useGlobalDark" },
    // installDarkModeSync (keyframes-free, vueuse-bearing) lives on the /dark
    // subpath (its vueuse home).
    { subpath: "dark", surface: Dark, name: "installDarkModeSync" },
    { subpath: "keyboard", surface: Keyboard, name: "registerShortcut" },
    { subpath: "keyboard", surface: Keyboard, name: "useRegisteredShortcuts" },
    { subpath: "keyboard", surface: Keyboard, name: "formatCombo" },
    { subpath: "keyboard", surface: Keyboard, name: "isMac" },
    // keyframes.js-BEARING motion composables on the `/motion` subpath.
    { subpath: "motion", surface: Motion, name: "useAnimatedNumber" },
    // the keyframes-free leaves live on the flat `/motion-core` subpath (a
    // cheap-leaf import no longer statically reaches the keyframes engine).
    // `constants` (DAMPING/SNAP_THRESHOLD) is duplicate-exported on both.
    { subpath: "motion-core", surface: MotionCore, name: "useScrollProgress" },
    { subpath: "motion-core", surface: MotionCore, name: "useRAFLoop" },
    { subpath: "motion-core", surface: MotionCore, name: "useReducedMotion" },
    { subpath: "motion-core", surface: MotionCore, name: "readReducedMotion" },
    { subpath: "motion-core", surface: MotionCore, name: "useIntersectionPause" },
    // The two-way scroll latch: the headless observer and the directive.
    { subpath: "motion-core", surface: MotionCore, name: "useScrollLatch" },
    { subpath: "motion-core", surface: MotionCore, name: "vLatch" },
    // The INP-under-load lever. Engine-free (`/motion-core`).
    { subpath: "motion-core", surface: MotionCore, name: "useYieldToMain" },
    // The strip's overflow reading, each end apart, with its pan.
    { subpath: "motion-core", surface: MotionCore, name: "useStripOverflow" },
    { subpath: "motion-core", surface: MotionCore, name: "yieldToMain" },
    { subpath: "motion", surface: Motion, name: "DAMPING" },
    { subpath: "motion", surface: Motion, name: "SNAP_THRESHOLD" },
    { subpath: "motion-core", surface: MotionCore, name: "DAMPING" },
    { subpath: "motion-core", surface: MotionCore, name: "SNAP_THRESHOLD" },
    // Sub-barrel publishing phase 2. Six remaining
    // `ui/` primitive families a consumer still imports from the root barrel
    // get flat-name subpaths so consumers can shake unrelated families out
    // of the entry chunk. Closes AL-CARRY-REMAINING-ROOT-BARREL-IMPORTS.
    { subpath: "popover", surface: PopoverSurface, name: "Popover" },
    { subpath: "popover", surface: PopoverSurface, name: "PopoverTrigger" },
    { subpath: "popover", surface: PopoverSurface, name: "PopoverContent" },
    { subpath: "select", surface: SelectSurface, name: "Select" },
    { subpath: "select", surface: SelectSurface, name: "SelectContent" },
    { subpath: "select", surface: SelectSurface, name: "SelectItem" },
    { subpath: "select", surface: SelectSurface, name: "SelectTrigger" },
    { subpath: "select", surface: SelectSurface, name: "SelectValue" },
    // [BK #81 W-PICKER] The two ends of the listbox were two SFCs, neither
    // reachable from the barrel — so a consumer could not restyle or replace the
    // scroll affordance at all. ONE component keyed by `direction`, published.
    { subpath: "select", surface: SelectSurface, name: "SelectScrollButton" },
    { subpath: "data-table", surface: DataTableSurface, name: "DataTable" },
] as const;

const retiredSubpathRuntimeMembers = [
    { subpath: "card", surface: CardSurface, name: "ScrollCard" },
    { subpath: "card", surface: CardSurface, name: "ScrollCardHeader" },
    // 0 external importers across the twelve-repo census; one in-repo site; the
    // body was four grid placements against a `:has()` fork in the header.
    { subpath: "card", surface: CardSurface, name: "CardAction" },
    { subpath: "carousel", surface: CarouselSurface, name: "GlassCarouselPager" },
    { subpath: "dialog", surface: DialogSurface, name: "DialogScrollContent" },
    { subpath: "data-table", surface: DataTableSurface, name: "DataTablePagination" },
    { subpath: "progress", surface: ProgressSurface, name: "ProgressDefault" },
    { subpath: "progress", surface: ProgressSurface, name: "ProgressGradient" },
    { subpath: "progress", surface: ProgressSurface, name: "ProgressLiquid" },
    { subpath: "progress", surface: ProgressSurface, name: "ProgressSectioned" },
    { subpath: "handmark", surface: HandMarkSurface, name: "InkMark" },
    { subpath: "select", surface: SelectSurface, name: "SelectScrollUpButton" },
    { subpath: "select", surface: SelectSurface, name: "SelectScrollDownButton" },
    // [2026-09-22 · register wave 10-2/10-3] Off the barrels at 10.0.0: `ringsAt` stays
    // exported from `renderer/mint.ts` (its test is the one external site);
    // `defaultBlobColorResolver` is `oklchToGammaRgb(cssToOklch(css))`, both on `./color`.
    { subpath: "fourier-field", surface: FourierFieldSurface, name: "ringsAt" },
    { subpath: "color", surface: ColorSurface, name: "defaultBlobColorResolver" },
] as const;

const exactSubpathRuntimeSurfaces = [
    {
        subpath: "surface",
        surface: SurfacePackage,
        names: ["Surface"],
    },
    {
        subpath: "metric",
        surface: MetricSurface,
        // [2026-08-08 · BK #87 W-MARKS · SL-2] `MetricCell` LEAVES this list. A
        // cell is a POSTURE of the one readout (`<Metric posture="cell">`), not a
        // second component; three of the family's four members had been
        // re-implementing one readout. `coalesceMetric` and `metricPolarity` join
        // it — the family's one data-shaping seam is published with the family,
        // not re-derived at each call site.
        names: [
            "Metric",
            "MetricRow",
            "MetricStack",
            "coalesceMetric",
            "metricPolarity",
        ],
    },
    {
        subpath: "labeled-field",
        surface: LabeledFieldSurface,
        names: ["LabeledField", "LabeledInput", "LabeledSlider", "LabeledSwitch"],
    },
    {
        subpath: "command",
        surface: CommandSurface,
        names: [
            "Command",
            "CommandDialog",
            "CommandEmpty",
            "CommandGroup",
            "CommandInput",
            "CommandItem",
            "CommandList",
            "CommandSeparator",
            "CommandShortcut",
            "fuzzyMatch",
        ],
    },
    {
        // [2026-08-09 · BK #66 CLOSE · RT-65-C] DAG-RULINGS §4.4 — the directory is
        // `components/menu/` and the subpath is `./menu`. The SFC NAMES are
        // deliberately unchanged: the rename was of the family's home and its
        // door, not of fourteen public symbols.
        subpath: "menu",
        surface: MenuSurface,
        names: [
            // [U/B7c C3-3] The region-anchored root: `<DropdownMenu trigger="context">`
            // became its own root, so a click-only consumer bundles no reka ContextMenu.
            "ContextMenu",
            "DropdownMenu",
            "DropdownMenuCheckboxItem",
            "DropdownMenuContent",
            "DropdownMenuGroup",
            "DropdownMenuItem",
            "DropdownMenuLabel",
            "DropdownMenuRadioGroup",
            "DropdownMenuRadioItem",
            "DropdownMenuSeparator",
            "DropdownMenuShortcut",
            "DropdownMenuSub",
            "DropdownMenuSubContent",
            "DropdownMenuSubTrigger",
            "DropdownMenuTrigger",
        ],
    },
    {
        subpath: "dock",
        surface: Dock,
        // added the dock-context canonical DI primitives so
        // consumers can migrate from the retired pre- string keys
        // without reaching for the deep-import path. The DOCK_CONTEXT_KEY
        // symbol + 3 helpers join the SFC default-exports here.
        //
        // Regenerated from disk. The retired DockIconButton /
        // DockTabButton / DockSelectTrigger / DockDropdownTrigger / DockPopoverTrigger
        // fold onto DockControl + DockTrigger (the survivors); the fission
        // (DOCK_SPLIT_SIGNATURES / useDockFission), the V↔H morph
        // (useDockOrientationMorph), and the Siri island (SIRI_* / SiriDockCapability /
        // useSiriDock) are DEFINITION-ABSENT. This list is EXACT to
        // the `@mkbabb/glass-ui/dock` runtime barrel.
        names: [
            "DOCK_CONTEXT_KEY",
            "DockBackgroundToggle",
            // The ONE dock control (folds the
            // retired DockIconButton + DockTabButton onto a shape axis).
            "DockControl",
            // The thin controlled face-swap core.
            "DockCrossfade",
            "DockLayer",
            "DockLayerGroup",
            // The orientation+layout-aware divider primitive.
            "DockSeparator",
            // `DockTrigger` is OFF this barrel (U/B8 PF, G-M1-3b): it publishes on
            // `./dock-trigger`, so its reka triggers leave every entry that renders a dock.
            "GlassDock",
            // The external-CTA-morphs-into-dock receive seam
            // (the /motion export STAYS — a re-export, not a move).
            "useDockCtaReceive",
            // The dock-as-native-dynamic-search-bar seam.
            "useDockSearch",
            "provideDockContext",
            "useDockContext",
            "useOptionalDockContext",
        ],
    },
    {
        // U/B8 PF (G-M1-3b): the ONE overlay trigger on its own door.
        subpath: "dock-trigger",
        surface: DockTriggerSurface,
        names: ["DockTrigger"],
    },
] as const;

describe("public runtime surface", () => {
    it("keeps the package subpath cut exact", () => {
        const manifest = JSON.parse(readFileSync("package.json", "utf8"));
        expect(manifest.exports).toHaveProperty("./metric");
        expect(manifest.typesVersions["*"]).toHaveProperty("metric");
        expect(manifest.exports).toHaveProperty("./dot-ring");
        expect(manifest.typesVersions["*"]).toHaveProperty("dot-ring");
        for (const door of ["alert", "skeleton", "accordion"]) {
            expect(manifest.exports).toHaveProperty(`./${door}`);
            expect(manifest.typesVersions["*"]).toHaveProperty(door);
        }
        for (const retired of [
            // [2026-08-09 · BK #66 CLOSE · RT-65-C] the batched export cut's own falsifiers:
            // the two keys it RETIRED must be gone from both maps, or the "clean
            // break, no alias" claim is unproven.
            "dropdown-menu",
            "forms",
            "notification",
            "color-swatch",
            "focus-scope",
            "spa-view",
            "icon-tooltip",
            "icon-chip",
            "metric-badge",
            "metric-cell",
            "metric-stack",
            // [2026-08-25 · BK #42 W-SEARCH] `search` — the POSITIVE proof of this
            // unit's cut, and the only proof left: the `subpathRuntimeExports` row that
            // used to assert `useFuzzySearch` behind `./search` is struck with the door
            // it read, so absence is now the whole assertion. Both maps, because a key
            // surviving in `typesVersions` alone is a type-only ghost door that
            // resolves at editor time and 404s at runtime.
            "search",
        ]) {
            expect(manifest.exports).not.toHaveProperty(`./${retired}`);
            expect(manifest.typesVersions["*"]).not.toHaveProperty(retired);
        }
    });

    it("keeps the exact root runtime surface", () => {
        expect(Object.keys(Glass).sort()).toEqual([...rootRuntimeExports].sort());
    });

    it("keeps the Blob renderer implementation private", () => {
        expect(BlobSurface).not.toHaveProperty("useMetaballRenderer");
    });

    it("names every type its published signatures spend", () => {
        // The runtime half is trivial; the assertion is the annotations, which only
        // typecheck while the doors are open (`vue-tsc -p tsconfig.test.json`).
        const source: FourierSource = "elliptic";
        const status: RendererStatus = {
            phase: "ready",
            engine: "webgpu",
            adapter: "probe",
        };
        const backend: GpuBackend = "webgpu";
        expect([source, status.phase, backend]).toEqual(["elliptic", "ready", "webgpu"]);
    });

    it.each(subpathRuntimeExports)(
        "exports $subpath subpath symbol $name",
        ({ surface, name }) => {
            expect(surface).toHaveProperty(name);
        },
    );

    it.each(retiredSubpathRuntimeMembers)(
        "does not export retired $subpath member $name",
        ({ surface, name }) => {
            expect(surface).not.toHaveProperty(name);
        },
    );

    it.each(exactSubpathRuntimeSurfaces)(
        "keeps exact $subpath runtime surface",
        ({ surface, names }) => {
            expect(Object.keys(surface).sort()).toEqual([...names].sort());
        },
    );
});

describe("Row 8 package falsifiers", () => {
    it("keeps the required peer and CSS manifest contract", () => {
        const manifest = JSON.parse(readFileSync("package.json", "utf8"));
        const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));
        expect(manifest.peerDependencies["@mkbabb/keyframes.js"]).toBe("^6.6.1");
        expect(manifest.peerDependenciesMeta).not.toHaveProperty("@mkbabb/keyframes.js");
        // [2026-08-25] The pencil peer is RETIRED: the hand voice derives its own
        // geometry from five closed-form laws, so the one subpath that named this peer
        // no longer has anything to resolve. The assertion inverts — a peer that comes
        // back is a peer nobody consumes.
        expect(manifest.peerDependencies).not.toHaveProperty("@mkbabb/pencil-boil");
        expect(manifest.peerDependenciesMeta).not.toHaveProperty("@mkbabb/pencil-boil");
        expect(manifest.devDependencies).not.toHaveProperty("@mkbabb/pencil-boil");
        expect(lock.packages[""]["peerDependencies"]).not.toHaveProperty("@mkbabb/pencil-boil");
        // The exact devDep pin, the registry `resolved` URL, and the sha512
        // integrity are REMEMBERED LITERALS — the very class this row's verifier
        // comment condemns. A routine dev bump or a mirror re-resolve REDs them
        // with zero semantic change. The structural contract is what binds: a
        // caret peer range, its optionality, and lock/manifest agreement (asserted
        // whole in the next case).
        expect(manifest.peerDependenciesMeta["@mkbabb/value.js"]).toEqual({ optional: true });
        expect(manifest.exports["./styles.css"]).toBe("./dist/component-styles.css");
    });

    it("keeps package and lock root metadata in exact agreement", () => {
        const manifest = JSON.parse(readFileSync("package.json", "utf8"));
        const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));
        const lockRoot = lock.packages[""];
        for (const field of [
            "name",
            "version",
            "license",
            "engines",
            "workspaces",
            "dependencies",
            "devDependencies",
            "optionalDependencies",
            "peerDependencies",
            "peerDependenciesMeta",
        ]) {
            expect(Object.hasOwn(lockRoot, field)).toBe(Object.hasOwn(manifest, field));
            expect(lockRoot[field]).toEqual(manifest[field]);
        }
    });

    it("rejects an isolated lock-only root mismatch in the existing verifier", () => {
        const fixture = mkdtempSync(resolve(tmpdir(), "glass-package-lock-drift-"));
        try {
            writeFileSync(resolve(fixture, "package.json"), `${JSON.stringify({ name: "fixture", version: "1.0.0" })}\n`);
            writeFileSync(
                resolve(fixture, "package-lock.json"),
                `${JSON.stringify({ packages: { "": { name: "fixture", version: "2.0.0" } } })}\n`,
            );
            const verifier = pathToFileURL(resolve("scripts/verify-export-types.mjs")).href;
            const probe = `
                import { verifyExportTypes } from ${JSON.stringify(verifier)};
                try {
                    verifyExportTypes({ repositoryRoot: process.argv[1], artifactRoot: process.argv[1] });
                    console.log("NO_ERROR");
                } catch (error) {
                    console.log(error.message);
                }
            `;
            expect(runVerifierProbe(probe, fixture)).toContain(
                "package.json/package-lock.json root metadata mismatch: version",
            );
        } finally {
            rmSync(fixture, { recursive: true, force: true });
        }
        // Subprocess probe — verifier module load flakes vitest's 5s default under the full battery.
    }, 30_000);

    // A-1 (O-20): the published `./styles` closure must PARSE, not merely resolve.
    // The walker strips comments with the naive regex `scripts/lib/minify-css.mjs:18`
    // names as THE bug, then only chases @import/url — so a stylesheet no consumer's
    // toolchain can read walked through CLEAN. Nine of ten siblings import `./styles`.
    // The plant is the BadString shape: a newline spliced into the `@source "../*.js"`
    // string interior. postcss tolerates it, which is why the two dist-CSS postcss arms
    // (`tests/styles/emitted-utility-vars.test.ts:64`,
    // `tests/styles/backdrop-prefix-normalization.test.ts:141`) cannot see this class —
    // and why they stay load-bearing in the other direction: an unclosed trailing
    // comment throws for postcss and NOT for lightningcss. Neither parser is a superset
    // of the other; pruning either side reopens a hole.
    it("rejects published CSS that does not parse", () => {
        const fixture = mkdtempSync(resolve(tmpdir(), "glass-css-parse-"));
        try {
            const verifier = pathToFileURL(resolve("scripts/verify-export-types.mjs")).href;
            const probe = `
                import { mkdirSync, writeFileSync } from "node:fs";
                import { verifyExportTypes } from ${JSON.stringify(verifier)};
                const root = process.argv[1];
                mkdirSync(root + "/dist/styles", { recursive: true });
                writeFileSync(root + "/package.json", JSON.stringify({
                    name: "fixture",
                    version: "1.0.0",
                    exports: { "./styles": "./dist/styles/index.css" },
                }));
                writeFileSync(root + "/package-lock.json", JSON.stringify({
                    packages: { "": { name: "fixture", version: "1.0.0" } },
                }));
                writeFileSync(root + "/dist/styles/tokens.css", ":root{--probe:1px}");
                const clean = '@layer theme,base,components,utilities;@import "./tokens.css";@source "../*.js";';
                const at = clean.indexOf("/*");
                const planted = clean.slice(0, at) + "/*\\n  the fold block's own prose\\n" + clean.slice(at);
                const attempt = (css) => {
                    writeFileSync(root + "/dist/styles/index.css", css);
                    try {
                        // A synthetic root has no \`.published-roster\` and is not owed
                        // one — this arm plants a CSS parse defect, not a name removal.
                        // Same opt-out the byte ratchet takes for the same reason.
                        const evidence = verifyExportTypes({ repositoryRoot: root, artifactRoot: root + "/dist", allowMissingRatchet: true });
                        return { terminal: "CLEAN", css: evidence.css };
                    } catch (error) {
                        return { terminal: "FAILED", message: error.message };
                    }
                };
                console.log(JSON.stringify({ clean: attempt(clean), planted: attempt(planted) }));
            `;
            const results = JSON.parse(runVerifierProbe(probe, fixture));
            expect(results.clean).toEqual({ terminal: "CLEAN", css: 2 });
            expect(results.planted.terminal).toBe("FAILED");
            expect(results.planted.message).toContain(
                "styles/index.css: published CSS does not parse",
            );
        } finally {
            rmSync(fixture, { recursive: true, force: true });
        }
        // Subprocess probe — verifier module load flakes vitest's 5s default under the full battery.
    }, 30_000);

    // U/B7b X3: a component sheet a published chunk imports is a CSS entry. The packed
    // comparison called the six F5 sheets (and the deck partials) unreachable because
    // the closure was seeded from the `exports` sheets alone.
    it("seeds the CSS closure from sheets a published chunk imports", () => {
        const fixture = mkdtempSync(resolve(tmpdir(), "glass-script-css-"));
        try {
            const verifier = pathToFileURL(resolve("scripts/verify-export-types.mjs")).href;
            const probe = `
                import { mkdirSync, writeFileSync } from "node:fs";
                import { verifyExportTypes } from ${JSON.stringify(verifier)};
                const root = process.argv[1];
                mkdirSync(root + "/dist/styles", { recursive: true });
                mkdirSync(root + "/dist/components/widget", { recursive: true });
                writeFileSync(root + "/package.json", JSON.stringify({
                    name: "fixture",
                    version: "1.0.0",
                    exports: { "./widget": "./dist/widget.js", "./styles": "./dist/styles/index.css" },
                }));
                writeFileSync(root + "/package-lock.json", JSON.stringify({
                    packages: { "": { name: "fixture", version: "1.0.0" } },
                }));
                writeFileSync(root + "/dist/styles/index.css", ":root{--probe:1px}");
                writeFileSync(root + "/dist/widget.js", 'import { t as e } from "./chunk-A.js";\\nexport { e as Widget };');
                writeFileSync(root + "/dist/components/widget/part.css", ".widget__part{color:red}");
                writeFileSync(root + "/dist/components/widget/styles.css", '@import "./part.css";.widget{color:blue}');
                const attempt = (chunk) => {
                    writeFileSync(root + "/dist/chunk-A.js", chunk);
                    try {
                        const evidence = verifyExportTypes({ repositoryRoot: root, artifactRoot: root + "/dist", allowMissingRatchet: true });
                        return { terminal: "CLEAN", css: evidence.css };
                    } catch (error) {
                        return { terminal: "FAILED", message: error.message };
                    }
                };
                console.log(JSON.stringify({
                    sheet: attempt('import "./components/widget/styles.css";\\nconst t = 1;\\nexport { t };'),
                    dangling: attempt('import "./components/widget/missing.css";\\nconst t = 1;\\nexport { t };'),
                }));
            `;
            const results = JSON.parse(runVerifierProbe(probe, fixture));
            // index.css, the chunk's sheet and the partial it imports
            expect(results.sheet).toEqual({ terminal: "CLEAN", css: 3 });
            expect(results.dangling.terminal).toBe("FAILED");
            expect(results.dangling.message).toContain(
                "chunk-A.js: unresolved script import ./components/widget/missing.css",
            );
        } finally {
            rmSync(fixture, { recursive: true, force: true });
        }
    }, 30_000);

    it("G-BARREL-EXPLICIT: keeps the root barrel explicit", () => {
        const source = readFileSync("src/index.ts", "utf8");
        expect(source).not.toMatch(/^\s*export\s+\*\s+from/m);
        expect(source).toMatch(/export\s+type\s*\{/);
        expect(source).toMatch(/export\s*\{/);
    });

    it("rejects duplicate and escaping normalized tar members", () => {
        const verifier = pathToFileURL(resolve("scripts/verify-export-types.mjs")).href;
        const probe = `
            import { normalizeTarMembers } from ${JSON.stringify(verifier)};
            const rejection = (members) => {
                try {
                    normalizeTarMembers(members);
                    return null;
                } catch (error) {
                    return error.message;
                }
            };
            const acceptedMembers = (members) => [...normalizeTarMembers(members)];
            console.log(JSON.stringify({
                normalizedCollision: rejection("package/dist/a.css\\ndist/a.css\\n"),
                exactDuplicate: rejection("package/dist/a.css\\npackage/dist/a.css\\n"),
                parentAlias: rejection("package/dist/index.js\\npackage/dist/x/../index.js\\n"),
                dotAlias: rejection("package/dist/./index.js\\n"),
                rootEscape: rejection("package/../../escape.js\\n"),
                regularAncestorFirst: rejection("package/dist/index.js\\npackage/dist/index.js/payload\\n"),
                regularAncestorLast: rejection("package/dist/index.js/payload\\npackage/dist/index.js\\n"),
                directoryAncestorFirst: rejection("package/dist/index.js/\\npackage/dist/index.js/payload\\n"),
                directoryAncestorLast: rejection("package/dist/index.js/payload\\npackage/dist/index.js/\\n"),
                conflictingKinds: rejection("package/dist/index.js/\\npackage/dist/index.js\\n"),
                packageRootRegularFirst: rejection("package\\npackage/dist/index.js\\n"),
                packageRootRegularLast: rejection("package/dist/index.js\\npackage\\n"),
                packageRootDirectoryFirst: acceptedMembers("package/\\npackage/dist/index.js\\n"),
                packageRootDirectoryLast: acceptedMembers("package/dist/index.js\\npackage/\\n"),
            }));
        `;
        const results = JSON.parse(runVerifierProbe(probe));
        expect(results.normalizedCollision).toMatch(/tar membership is not unique after package normalization/);
        expect(results.exactDuplicate).toMatch(/tar membership is not unique after package normalization/);
        expect(results.parentAlias).toContain('".." path alias');
        expect(results.parentAlias).toContain('"package/dist/x/../index.js"');
        expect(results.dotAlias).toContain('"." path alias');
        expect(results.dotAlias).toContain('"package/dist/./index.js"');
        expect(results.rootEscape).toContain("tar member escapes the package root");
        expect(results.rootEscape).toContain('"package/../../escape.js"');
        expect(results.regularAncestorFirst).toContain("tar member has a non-directory ancestor");
        expect(results.regularAncestorFirst).toContain('"package/dist/index.js"');
        expect(results.regularAncestorFirst).toContain('"package/dist/index.js/payload"');
        expect(results.regularAncestorLast).toBe(results.regularAncestorFirst);
        expect(results.directoryAncestorFirst).toBeNull();
        expect(results.directoryAncestorLast).toBeNull();
        expect(results.conflictingKinds).toContain("tar membership is not unique after package normalization");
        expect(results.conflictingKinds).toContain("(directory)");
        expect(results.conflictingKinds).toContain("(regular)");
        expect(results.packageRootRegularFirst).toContain("tar member has a non-directory package root");
        expect(results.packageRootRegularLast).toBe(results.packageRootRegularFirst);
        expect(results.packageRootDirectoryFirst).toEqual(["dist/index.js"]);
        expect(results.packageRootDirectoryLast).toEqual(["dist/index.js"]);
        // Subprocess probe — verifier module load flakes vitest's 5s default under the full battery.
    }, 30_000);

    // Both directions are a REBIND. A growth was always loud; a shrink used to pass
    // silently, accumulating headroom until the ceiling meant nothing — so the
    // later-coordinate mode now demands the datum move deliberately, in both
    // directions, and only exact equality rides through.
    it("G-BUNDLE-RATCHET: rejects datum±1 — every movement of the datum is a deliberate rebind", () => {
        const fixture = mkdtempSync(resolve(tmpdir(), "glass-ratchet-hostile-"));
        try {
            writeFileSync(resolve(fixture, ".bundle-ratchet"), "1097643\n");
            const verifier = pathToFileURL(resolve("scripts/verify-export-types.mjs")).href;
            const probe = `
                import { ratchetEvidence } from ${JSON.stringify(verifier)};
                const root = process.argv[1];
                const results = [];
                const attempt = (bytes, options) => {
                    try {
                        return ratchetEvidence(root, bytes, options);
                    } catch (error) {
                        return error.message;
                    }
                };
                results.push(attempt(1097642, { firstAdoption: true }));
                await import("node:fs").then(({ writeFileSync }) => writeFileSync(root + "/.bundle-ratchet", "1097642\\n"));
                results.push(attempt(1097642, { firstAdoption: true }));
                results.push(attempt(1097643));
                results.push(attempt(1097641));
                results.push(attempt(1097642));
                console.log(JSON.stringify(results));
            `;
            const results = JSON.parse(runVerifierProbe(probe, fixture));
            expect(results[0]).toMatch(/first-adoption bundle ratchet requires exact equality/);
            expect(results[1]).toMatchObject({ mode: "first-adoption", equal: true });
            expect(results[2]).toMatch(/bundle ratchet increase forbidden/);
            expect(results[3]).toMatch(/bundle ratchet shrink — rebind down deliberately/);
            expect(results[4]).toMatchObject({ mode: "later-coordinate", equal: true });
        } finally {
            rmSync(fixture, { recursive: true, force: true });
        }
        // Subprocess probe — verifier module load flakes vitest's 5s default under the full battery.
    }, 30_000);

    // The NAME ratchet, hostile the same way. `.bundle-ratchet` pins the package's
    // size; `.published-roster` pins the names it publishes — the `@theme` tokens and
    // the `@utility` classes a consumer reaches by name. It exists because thirteen
    // tokens and three utilities left at 8.0.0 with no MIGRATION row and nothing
    // noticed for two majors.
    //
    // A SHRINK is excused by exactly one thing: a MIGRATION.md removal ROW whose FIRST
    // cell is the departed name. A sentence about the name is not a row, and neither is
    // the name cited in another row's successor cell — the first spelling of this arm
    // tested the whole file for the substring and would have gone silent on most of the
    // live roster. The removal is fine; the SILENCE is the defect. A GROWTH is excused
    // by nothing, and an ABSENT datum throws — same posture as the byte ratchet, and
    // for the same reason.
    it("G-NO-ORPHAN-EXPORT: the published-roster ratchet bites in both directions, and MIGRATION excuses only a shrink", () => {
        const fixture = mkdtempSync(resolve(tmpdir(), "glass-roster-hostile-"));
        try {
            const verifier = pathToFileURL(resolve("scripts/verify-export-types.mjs")).href;
            const probe = `
                import { writeFileSync } from "node:fs";
                import { rosterRatchetFailures } from ${JSON.stringify(verifier)};
                const root = process.argv[1];
                const datum = ["theme --gone", "theme --kept", "utility kept-util"];
                const write = (name, text) => writeFileSync(root + "/" + name, text);
                const bind = (lines) => write(".published-roster", lines.join("\\n") + "\\n");
                const results = [];
                const attempt = (roster, options) => {
                    try {
                        return rosterRatchetFailures(root, roster, options);
                    } catch (error) {
                        return error.message;
                    }
                };
                // 0 · no datum at all — a synthetic root is not this repo. An absent
                //     datum THROWS, the way the byte ratchet's does; the caller has to
                //     ask for the armless read.
                results.push(attempt(["theme --kept"]));
                results.push(attempt(["theme --kept"], { allowMissingRatchet: true }).status);
                bind(datum);
                write("MIGRATION.md", "nothing relevant here\\n");
                // 2 · a name left the roster and MIGRATION is silent
                results.push(attempt(["theme --kept", "utility kept-util"]).failures);
                // 3 · the same shrink, now carrying a real removal ROW
                write("MIGRATION.md", "| \`--gone\` | removed 8.0.0 |\\n");
                results.push(attempt(["theme --kept", "utility kept-util"]).failures);
                // 4 · prose that MENTIONS the name — a sentence about it, and another
                //     row citing it as a successor — is not a row, and excuses nothing
                write("MIGRATION.md", "The token --gone was removed at 8.0.0.\\n\\n| \`--other\` | use \`--gone\` instead |\\n");
                results.push(attempt(["theme --kept", "utility kept-util"]).failures);
                // 5 · a GROWTH, which MIGRATION does not excuse
                results.push(attempt([...datum, "utility brand-new"]).failures);
                // 6..8 · byte discipline on the datum itself
                bind(["theme --b", "theme --a"]);
                results.push(attempt(["theme --a", "theme --b"]));
                write(".published-roster", "theme --a\\ntheme --a\\n");
                results.push(attempt(["theme --a"]));
                write(".published-roster", "theme --a");
                results.push(attempt(["theme --a"]));
                console.log(JSON.stringify(results));
            `;
            const results = JSON.parse(runVerifierProbe(probe, fixture));
            expect(results[0]).toMatch(/\.published-roster is missing/);
            expect(results[1]).toBe("ABSENT");
            expect(results[2]).toHaveLength(1);
            expect(results[2][0]).toMatch(
                /left the emitted roster with no MIGRATION\.md row: theme --gone/,
            );
            expect(results[3]).toEqual([]);
            expect(results[4]).toHaveLength(1);
            expect(results[4][0]).toMatch(/no MIGRATION\.md row: theme --gone/);
            expect(results[5]).toHaveLength(1);
            expect(results[5][0]).toMatch(
                /not in the datum — rebind deliberately: utility brand-new/,
            );
            expect(results[6]).toMatch(/\.published-roster is not sorted/);
            expect(results[7]).toMatch(/\.published-roster carries a duplicate/);
            expect(results[8]).toMatch(/\.published-roster must end in exactly one LF/);
        } finally {
            rmSync(fixture, { recursive: true, force: true });
        }
        // Both roster arms spawn a node subprocess that imports the verifier, which
        // pulls in `typescript` and `lightningcss` — seconds of module load before a
        // line of this file's own work runs. Under the whole battery that overruns
        // vitest's 5s default, so the budget is stated rather than inherited (the
        // house idiom: `tests/composables/dark/darkModeSyncScript.test.ts`'s
        // config-loading arms carry the same explicit 30s).
    }, 30_000);

    // The datum this repo actually ships is bound to the emitted roster, and the
    // committed pair agrees — the same equality the byte ratchet asserts, on names.
    // Driven through the verifier's own staged path (a subprocess, like every probe
    // here), so what it measures is exactly what `npm run verify:package` measures.
    it("G-NO-ORPHAN-EXPORT: the committed .published-roster equals the emitted roster", () => {
        expect(existsSync("dist"), "dist/ is absent — run `npm run build` first").toBe(true);
        const verifier = pathToFileURL(resolve("scripts/verify-export-types.mjs")).href;
        const probe = `
            import { verifyExportTypes } from ${JSON.stringify(verifier)};
            console.log(JSON.stringify(verifyExportTypes({}).roster));
        `;
        const roster = JSON.parse(runVerifierProbe(probe));
        expect(roster.status).toBe("PRESENT");
        expect(roster.datum).toBeGreaterThan(200);
        expect(roster.emitted).toBe(roster.datum);
    }, 30_000);
});

// Build ACCEPTANCE: these read `dist/`. The arm is LOAD-BEARING — it is the only
// place the shipped CSS closure and the packed-set drift are asserted — so an absent
// `dist/` FAILS LOUD with the build command rather than skipping. A skipped
// acceptance greens an unbuilt (or a regressed) artifact; that is the masking
// fallback this tranche forbids. Same idiom as the boot-graph build arm
// (`tests/gates/boot-graph.test.ts`, "fail loud, never skip").
describe("Row 8 built-artifact acceptance", () => {
    const built = existsSync("dist");
    const buildHint =
        "dist/ is absent — run `npm run build` first; the dist arm is load-bearing";

    it("has a built dist/ to accept", () => {
        expect(built, buildHint).toBe(true);
    });

    const filesUnder = (directory: string, prefix = ""): string[] =>
        readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
            const name = prefix ? `${prefix}/${entry.name}` : entry.name;
            return entry.isDirectory()
                ? filesUnder(resolve(directory, entry.name), name)
                : [name];
        });

    it("ships exactly the style closure, the chunk sheets and the two generated members", () => {
        expect(built, buildHint).toBe(true);
        const closure = collectStyleClosure(process.cwd());
        const sourceRoot = resolve(process.cwd(), "src");
        // src/styles and src/components are copied whole-tree, so the src-relative
        // path IS the dist-relative path; the lifecycle then writes two members that
        // have no source file (utility emit, component entry), and the library build
        // writes one SFC sheet beside each chunk that owns styles, which that chunk
        // imports (U/B7b X3).
        const chunkSheets = filesUnder("dist")
            .filter((file) => !file.includes("/") && file.endsWith(".js"))
            .flatMap((chunk) =>
                [...readFileSync(resolve("dist", chunk), "utf8").matchAll(/^import\s+"\.\/([^"/]+\.css)";$/gm)].map(
                    (match) => match[1],
                ),
            );
        expect(chunkSheets.length).toBeGreaterThan(0);
        const expected = new Set([
            ...[...closure.copySources]
                .filter((path) => path.endsWith(".css"))
                .map((path) => relative(sourceRoot, path)),
            ...chunkSheets,
            "styles/components.css",
            "component-styles.css",
        ]);
        const shipped = new Set(filesUnder("dist").filter((file) => file.endsWith(".css")));
        expect([...shipped].sort()).toEqual([...expected].sort());
    });

    it("rejects packed CSS drift against the built artifact", () => {
        expect(built, buildHint).toBe(true);
        const verifier = pathToFileURL(resolve("scripts/verify-export-types.mjs")).href;
        const probe = `
            import { readdirSync } from "node:fs";
            import { join } from "node:path";
            import { packedCssSetFailures } from ${JSON.stringify(verifier)};
            const filesUnder = (directory, prefix = "") => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
                const path = join(directory, entry.name);
                const name = prefix ? [prefix, entry.name].join("/") : entry.name;
                return entry.isDirectory() ? filesUnder(path, name) : [name];
            });
            const artifactCss = new Set(filesUnder("dist").filter((file) => file.endsWith(".css")));
            const packedCss = new Set([...artifactCss].map((file) => ["dist", file].join("/")));
            const withOrphan = new Set([...packedCss, "dist/orphan.css"]);
            const withoutKnown = new Set(packedCss);
            withoutKnown.delete("dist/component-styles.css");
            console.log(JSON.stringify({
                exactCss: packedCssSetFailures(artifactCss, packedCss),
                addedCss: packedCssSetFailures(artifactCss, withOrphan),
                removedCss: packedCssSetFailures(artifactCss, withoutKnown),
            }));
        `;
        const results = JSON.parse(runVerifierProbe(probe));
        expect(results.exactCss).toEqual([]);
        expect(results.addedCss).toEqual(["packed CSS closure has unreachable member orphan.css"]);
        expect(results.removedCss).toEqual(["packed CSS closure is missing component-styles.css"]);
        // Subprocess probe — verifier module load flakes vitest's 5s default under the full battery.
    }, 30_000);

    it("walks every shipped sheet from an export or a published chunk (U/B7b X3)", () => {
        expect(built, buildHint).toBe(true);
        const verifier = pathToFileURL(resolve("scripts/verify-export-types.mjs")).href;
        const probe = `
            import { verifyExportTypes } from ${JSON.stringify(verifier)};
            console.log(JSON.stringify(verifyExportTypes({}).css));
        `;
        const shipped = filesUnder("dist").filter((file) => file.endsWith(".css"));
        expect(JSON.parse(runVerifierProbe(probe))).toBe(shipped.length);
    }, 30_000);

    // U/B7b X3: vue-tsc copies an SFC's `import "./styles.css"` into its `.d.ts`. A
    // declaration needs no side effect, and an installed consumer's TypeScript
    // rejects it (TS2882, no declarations for the side-effect import).
    it("keeps side-effect stylesheet imports out of the declarations", () => {
        expect(built, buildHint).toBe(true);
        const carriers = filesUnder("dist")
            .filter((file) => /\.d\.(?:ts|mts|cts)$/.test(file))
            .filter((file) => /^\s*import\s+["'][^"']+\.css["']/m.test(readFileSync(resolve("dist", file), "utf8")));
        expect(carriers).toEqual([]);
    });

    it("keeps raw code-bearing sources out of the built artifact", () => {
        expect(built, buildHint).toBe(true);
        const files = filesUnder("dist");
        expect(files.filter((file) => /\.vue$/.test(file))).toEqual([]);
        expect(files.filter((file) => /\.(?:ts|tsx|jsx|mts|cts)$/.test(file) && !/\.d\.(?:ts|mts|cts)$/.test(file))).toEqual([]);
    });
});
