// The names 12.0.0 removes, renames or moves, as grep keys.
// re: a PCRE that git grep -P and JS RegExp both read; ctx: a file must also match it.
// comp: a component whose template tags are parsed; props: its attributes read (camel or kebab).

export const KEYS = [
  // BM-9
  { id: "useSpringMount", group: "BM-9", re: String.raw`\buseSpringMount\b` },
  { id: "useSelectionIndicator", group: "BM-9", re: String.raw`\buseSelectionIndicator\b` },
  { id: "useTabDragMorph", group: "BM-9", re: String.raw`\buseTabDragMorph\b` },
  { id: "useDockCtaReceive", group: "BM-9", re: String.raw`\buseDockCtaReceive\b|\bDockCtaReceive\w*` },
  { id: "useLiquidReveal", group: "BM-9", re: String.raw`\buseLiquidReveal\b|\bLiquidReveal\w*` },
  { id: "cta-seat", group: "BM-9", re: String.raw`cta-seat|data-cta-seat|dock-cta` },
  { id: "fourier-math", group: "BM-9", re: String.raw`glass-ui/fourier-math|fourier-math\b` },
  { id: "fourier-maths-names", group: "BM-9", re: String.raw`\b(dftFromPoints|partialSumAt|positionsAt|BasisComponent)\b` },
  { id: "switcher", group: "BM-9", re: String.raw`\b(show-switcher|showSwitcher|switcher-position|switcherPosition)\b|dock-layer-switcher|--dock-layer-switcher` },
  { id: "--ease-cartoon-punch", group: "BM-9", re: String.raw`--ease-cartoon-punch` },
  { id: "useScrollChrome", group: "BM-9", re: String.raw`\buseScrollChrome\b|UseScrollChrome\w*|scroll-chrome\.css` },
  { id: "velocityGate", group: "Z-27", re: String.raw`\bvelocityGate\b` },
  // Z-15, the dock release's 17, and the dock's other 12.0.0 names
  { id: "DockBackgroundToggle", group: "Z-15", re: String.raw`\bDockBackgroundToggle\b|dock-background-toggle` },
  { id: "useDockSearch", group: "Z-15", re: String.raw`\buseDockSearch\b|\bUseDockSearch\w*` },
  { id: "useDockSearch-options", group: "Z-15", re: String.raw`\b(collapseOnScroll|scrollContainer|chromeRef|scrollChrome)\b`, ctx: String.raw`useDockSearch` },
  { id: "search-slot", group: "Z-15", re: String.raw`#search\b|v-slot:search\b|slot=["']search["']|dock-search|--dock-search`, ctx: String.raw`GlassDock|glass-dock|dock-search` },
  { id: "dock-context", group: "Z-15", re: String.raw`\b(useDockContext|provideDockContext|DOCK_CONTEXT_KEY)\b` },
  { id: "graspHeld", group: "Z-15", re: String.raw`\bgraspHeld\b` },
  { id: "keepDockOpen", group: "Z-15", re: String.raw`\bkeepDockOpen\b|keep-dock-open` },
  { id: "dock-12-tokens", group: "Z-15", re: String.raw`--dock-plate-collapsed-tier|--dock-icon-padding|--dock-open-pitches|--dock-open-seat\b|\bfitCurve\b|fit-curve` },
  // Z-10
  { id: "focus-ring-shadow", group: "Z-10", re: String.raw`--focus-ring-shadow|--shadow-focus-ring|\bshadow-focus-ring\b` },
  { id: "dock-ring", group: "Z-10", re: String.raw`--dock-ring\b` },
  // Z-11
  { id: "HandMark", group: "Z-11", re: String.raw`\bHandMark\b|glass-ui/handmark|<hand-mark\b` },
  { id: "handmark-pen", group: "Z-11", re: String.raw`\b(handLine|handRing|handBand|strokeRibbon|minJerk|markDuration)\b` },
  { id: "handmark-css", group: "Z-11", re: String.raw`--hm-[a-z-]+|\bhm-(mark|reveal|settle|ink|band)\b` },
  // W-G.7 (Z-8)
  { id: "styles.css-entry", group: "Z-8", re: String.raw`glass-ui/styles\.css|component-styles\.css` },
  { id: "glass-styles-import", group: "Z-8", re: String.raw`@import\s+["'](?:@mkbabb/glass-ui|[^"']*node_modules/@mkbabb/glass-ui)[^"']*["']|from\s+["']@mkbabb/glass-ui/(?:styles|fonts)[^"']*["']|import\s+["']@mkbabb/glass-ui/(?:styles|fonts)[^"']*["']` },
  { id: "source-over-glass", group: "Z-8", re: String.raw`@source[^;\n]*glass-ui` },
  { id: "glass-dist-path", group: "Z-8", re: String.raw`glass-ui/dist/[\w./-]+` },
  { id: "aurora-derive", group: "Z-8", re: String.raw`\b(deriveAurora|paletteToCssGradient|resolveRenderMode)\b` },
  // Z-14
  { id: "data-reserve", group: "Z-14", re: String.raw`\bdata-reserve\b` },
  // specular's deprecations, and W-R.1's specular deletions (Z-7)
  { id: "glass-capsule-hover", group: "specular", re: String.raw`\bglass-capsule-hover\b` },
  { id: "--glass-btn-press-t", group: "specular", re: String.raw`--glass-btn-press-t\b` },
  { id: "specular", group: "Z-7", re: String.raw`\bvSpecular\b|\bv-specular\b|\bcreateSpecularWriter\b|\buseSpecularTracking\b|\bSpecularWriter\b|\bUseSpecularTracking\b|\bglass-specular-track\b|--glass-specular-[a-z-]+` },
  { id: "press", group: "Z-7", re: String.raw`--scale-press(?:-sm|-dock)?\b|\btap-squish\b|\buseLiquidPress\b|\binteractive-item\b|--spring-press\b` },
  { id: "--scale-hover", group: "Z-7", re: String.raw`--scale-hover\b` },
  { id: "glass-grain", group: "Z-7", re: String.raw`--glass-grain-(?:opacity|engage-duration)\b|\bglass-grain\b` },
  { id: "enter-blur", group: "Z-7", re: String.raw`--lq-enter-blur|--glass-reveal-blur|--enter-overlay-blur|--enter-menu-blur|--enter-tooltip-blur|--top-layer-enter-blur` },
  { id: "--lq-stretch", group: "Z-7", re: String.raw`--lq-stretch-[xy]\b` },
  { id: "enter-slide", group: "Z-7", re: String.raw`--enter-overlay-slide|--enter-menu-slide` },
  { id: "is-cel", group: "Z-7", re: String.raw`\bis-cel\b|gl-cel-slam` },
  // COLO-2
  { id: "sidebar", group: "COLO-2", re: String.raw`glass-ui/sidebar|composables/sidebar` },
  // Z-19
  { id: "data-reveal", group: "Z-19", re: String.raw`\bdata-reveal\b(?!-)` },
  { id: "vReveal", group: "Z-19", re: String.raw`\bvReveal\b|\bv-reveal\b` },
  { id: "z-fullscreen", group: "Z-19", re: String.raw`--z-fullscreen|--z-index-fullscreen|\bz-fullscreen\b` },
  { id: "useModalShortcutBarrier", group: "Z-19", re: String.raw`\buseModalShortcutBarrier\b` },
  // Z-18
  { id: "--dock-fg-on-aurora", group: "Z-18", re: String.raw`--dock-fg-on-aurora` },
  { id: "--glass-veil-ink", group: "Z-18", re: String.raw`--glass-veil-ink\b` },
  { id: "--glass-backdrop-luma", group: "Z-18", re: String.raw`--glass-backdrop-luma` },
  { id: "--control-surface-blur", group: "Z-18", re: String.raw`--control-surface-blur` },
  { id: "--input-on-glass", group: "Z-18", re: String.raw`--input-on-glass` },
  { id: "--ink-perimeter", group: "Z-18", re: String.raw`--ink-perimeter` },
  { id: "backgroundCanvas", group: "Z-18", re: String.raw`\bbackgroundCanvas\b|background-canvas` },
  { id: "backdropMode", group: "Z-18", re: String.raw`\bbackdropMode\b|backdrop-mode` },
  // Z-20 (W-C.4)
  { id: "--radius", group: "Z-20", re: String.raw`--radius(?![-\w])` },
  { id: "--control-pill-h", group: "Z-20", re: String.raw`--control-pill-h\b|\bcontrolSizeClass\b` },
  // Z-21
  { id: "ChipMode", group: "Z-21", re: String.raw`\bChipMode\b` },
  { id: "--radius-panel", group: "Z-21", re: String.raw`--radius-panel|\brounded-panel\b` },
  { id: "--radius-strip", group: "Z-21", re: String.raw`--radius-strip|\brounded-strip\b` },
  // Z-23
  { id: "aurora-atoms", group: "Z-23", re: String.raw`\b(resolveAtoms|configToAtoms|DEFAULT_ATOMS|DEFAULT_VIVIDNESS|VIVID_TARGET|AuroraHuePath|AuroraAtoms|AuroraZones)\b` },
  { id: "aurora-medium", group: "Z-23", re: String.raw`\b(pastel|crayon|watercolor|vangogh|oil-pastel|kuwahara|metal-gradient)\b`, ctx: String.raw`Aurora|aurora` },
  // Z-27
  { id: "--configurator-stage-min", group: "Z-27", re: String.raw`--configurator-stage-min` },
  { id: "disableTransitions", group: "Z-27", re: String.raw`\bdisableTransitions\b|disable-transitions|\bsetDisableTransitions\b` },
  { id: "warp", group: "Z-27", re: String.raw`\bWARP_RESPONSE\b|\bWARP_ZETA\b` },
  { id: "dissolve-dialects", group: "Z-27", re: String.raw`\bDISSOLVE_DIALECTS\b|\bdissolveDialect\b|\bDissolveDialect\w*` },
  { id: "cut-cap", group: "Z-27", re: String.raw`--dock-cap-(?:rest|cut)\b|gl-dock-cap-|--dock-run\b` },
  { id: "earlier-major", group: "Z-27", re: String.raw`critical-partition|\buseBloomUp\b|\buseDockFission\b|\buseDockContextSilhouette\b|\buseLiquidSpine\b|canon/primitives\.json` },
  { id: "MetricStack", group: "Z-27", re: String.raw`\bMetricStack\b|metric-stack|\bmetric-cell\b|\bMetricCell\b|glass-ui/metric\b` },
];

// Template props, read from each tag of the component (a file must import the component from glass for a tag to count as glass's).
export const COMP_PROPS = [
  { id: "DockBackgroundToggle-props", group: "Z-15", comp: ["DockBackgroundToggle"], props: ["paused", "pauseLabel", "playLabel", "update:paused"] },
  { id: "DockLayerGroup-props", group: "Z-15", comp: ["DockLayerGroup"], props: ["orientation", "switcherPosition", "motion", "showSwitcher"] },
  { id: "DockControl-as", group: "Z-15", comp: ["DockControl"], props: ["as", "asChild"] },
  { id: "DockSeparator-anchor", group: "Z-15", comp: ["DockSeparator"], props: ["anchor"] },
  { id: "GlassDock-props", group: "Z-15", comp: ["GlassDock"], props: ["*"] },
  { id: "SegmentedTabs-draggable", group: "BM-9", comp: ["SegmentedTabs"], props: ["draggable", "motion"] },
  { id: "SegmentedTabs-tags", group: "BM-9", comp: ["SegmentedTabs"], props: ["*"] },
  { id: "Slider-loupe", group: "Z-2", comp: ["Slider", "LabeledSlider"], props: ["loupe"] },
  { id: "Chip-mode", group: "Z-21", comp: ["Chip"], props: ["mode"] },
  { id: "Command-open", group: "Z-21", comp: ["Command"], props: ["open", "defaultOpen", "update:open"] },
  { id: "Sheet-side", group: "Z-21", comp: ["Sheet", "SheetContent"], props: ["side"] },
  { id: "DialogContent-scroll", group: "Z-19", comp: ["DialogContent"], props: ["scroll"] },
  { id: "EasingCurve-travel", group: "Z-27", comp: ["EasingCurve"], props: ["travel"] },
  { id: "DarkModeToggle-disableTransitions", group: "Z-27", comp: ["DarkModeToggle"], props: ["disableTransitions"] },
  { id: "Popover-keepDockOpen", group: "Z-15", comp: ["Popover", "PopoverContent"], props: ["keepDockOpen"] },
  { id: "HandMark-tags", group: "Z-11", comp: ["HandMark"], props: ["*"] },
  { id: "Aurora-medium", group: "Z-23", comp: ["Aurora", "AuroraBackground"], props: ["medium", "config"] },
];
