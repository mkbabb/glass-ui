import { type Ref } from "vue";
export interface TouchGateReturn {
    isActive: Ref<boolean>;
    isTouchDevice: boolean;
    handleTouchStart: (el: HTMLElement, clientY: number) => boolean;
    handleScrollCheck: (event: TouchEvent) => void;
    handleTouchEnd: () => void;
    resetTimer: () => void;
    deactivate: () => void;
    suppressDeactivate: (suppress: boolean) => void;
}
/**
 * Per-control tap-to-activate guard for mobile touch controls.
 *
 * Desktop pointers pass through immediately. On touch devices, the first tap
 * activates the control unless it turns into a vertical scroll gesture.
 */
export declare function useTouchGate(deactivateDelayMs?: number): TouchGateReturn;
