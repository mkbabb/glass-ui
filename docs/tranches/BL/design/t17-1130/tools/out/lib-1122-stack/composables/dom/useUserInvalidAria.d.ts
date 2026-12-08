/**
 * Options for {@link useUserInvalidAria}. Empty because `:user-invalid` is
 * Baseline on the target set (no `fallbackClasses` knob); the shape is the
 * canonical options seam for future extension.
 */
export interface UseUserInvalidAriaOptions {
}
export interface UseUserInvalidAriaReturn {
    /**
     * Attach the bridge to a scope root (a `<form>`, `<fieldset>`, or field
     * wrapper). Wires capture-phase `blur` + `input` + `submit` listeners that
     * sync `aria-invalid` (and, in fallback mode, the validity classes) on the
     * scope's form controls. Idempotent per call; returns a stop fn that
     * removes the listeners and clears the per-control interaction tracking.
     */
    bind: (root: HTMLElement) => () => void;
}
/**
 * The `:user-invalid` → `aria-invalid` bridge. Wired on `blur` (capture —
 * show error on field-exit), `input` (clear error on correction), and
 * `submit` (sync all controls; submission counts as interaction). The setting
 * of `aria-invalid="true"` is gated on first interaction per control (a
 * `WeakSet`) so a pristine required-empty field is never flagged on mount;
 * the `input` handler only CLEARS — never sets — so a programmatic `v-model`
 * write can at worst clear a stale error, never mint a false one.
 */
export declare function useUserInvalidAria(_opts?: UseUserInvalidAriaOptions): UseUserInvalidAriaReturn;
