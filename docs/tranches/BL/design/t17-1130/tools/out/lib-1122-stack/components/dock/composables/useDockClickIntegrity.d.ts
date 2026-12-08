import { type Ref } from "vue";
export interface DockClickIntegrity {
    /** Capture-phase `pointerdown` handler — records the press-time element + state. */
    onPointerDownCapture: (event: PointerEvent) => void;
    /** Capture-phase `pointercancel` handler — clears an abandoned press identity. */
    onPointerCancelCapture: () => void;
    /** Capture-phase `click` handler — swallows an identity-changed post-swap click. */
    onClickCapture: (event: MouseEvent) => void;
    /** Mark the collapsed→expanded flip so the settle window opens (call on expand). */
    markExpandFlip: () => void;
    /** The region retained for the witnessed press (the run's pane or the capsule), or
        null. */
    pressKeepaliveLayer: Readonly<Ref<"full" | "capsule" | null>>;
}
export interface UseDockClickIntegrityOptions {
    /** The dock root element ref — the morph-state owner (`[data-morphing]`). */
    rootEl: Ref<HTMLElement | null>;
    /** `true` whenever the dock is visually expanded (collapsed = !this). */
    visualExpanded: Ref<boolean>;
}
/**
 * The dock click-integrity guard. Returns the three capture-phase handlers
 * the GlassDock SFC wires onto its root. The guard is a pure DOM-timing concern: it
 * holds the press-time element identity + the settle-window deadline and decides, on
 * the click, whether the click landed on the SAME control it was aimed at. Owns its
 * own unmount cleanup.
 */
export declare function useDockClickIntegrity(options: UseDockClickIntegrityOptions): DockClickIntegrity;
