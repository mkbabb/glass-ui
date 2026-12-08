import { type ComputedRef } from "vue";
export type ShortcutEventType = "keydown" | "keyup";
export interface ShortcutOptions {
    /** Fire even when focus is in input/textarea/contenteditable. Default: false */
    allowInInput?: boolean;
    /** Call preventDefault on the event. Default: false */
    preventDefault?: boolean;
    /** Human-readable label for the shortcuts modal */
    label?: string;
    /** Group name for display (e.g. "Playback", "Navigation") */
    group?: string;
    /** Keyboard event phase to match. Default: keydown */
    event?: ShortcutEventType;
}
export interface RegisteredShortcut {
    combo: ShortcutCombo;
    raw: string;
    handler: (e: KeyboardEvent) => void;
    options: ShortcutOptions;
}
/**
 * A registration the help UI can render: the element type of
 * `useRegisteredShortcuts()`, which filters on the label the registrar supplied.
 * Type-only narrowing — `options.label` is the field the runtime guarantees, so
 * that is the field the type promises.
 */
export interface LabeledShortcut extends RegisteredShortcut {
    options: ShortcutOptions & {
        label: string;
    };
}
export interface ShortcutCombo {
    key: string;
    ctrl: boolean;
    meta: boolean;
    shift: boolean;
    alt: boolean;
    mod: boolean;
}
export declare const isMac: boolean;
export declare function formatComboParts(raw: string): string[];
export declare function formatCombo(raw: string): string;
/**
 * The spoken form of a combo, for an `aria-label` beside the `<kbd>` glyphs.
 * `"mod+shift+z"` → "Control Shift Z" (or "Command Shift Z" on a Mac);
 * `"delete"` → "Delete or Backspace".
 */
export declare function formatComboLabel(raw: string): string;
export declare function registerShortcut(combo: string, handler: (e: KeyboardEvent) => void, options?: ShortcutOptions): () => void;
/**
 * Quiet every shortcut registered SO FAR for non-Escape keys, and return the
 * release. A modal owns the keyboard while it is open: the nineteen app-level
 * accelerators behind it must not fire, and nothing but the modal's own bindings
 * should answer a keystroke aimed at it.
 *
 * ORDERING — call this BEFORE the modal registers its own bindings. The barrier is
 * `seq > topBarrier`, so anything registered after the call is still live and
 * anything registered before is not; suspending afterwards would silence the modal
 * along with the app. The in-house overlays wire it in that order.
 *
 * Content that stays mounted across a close (`force-mount`, `unmount-on-hide="false"`,
 * a reopen inside the exit spring) keeps the registration seq it took at mount and
 * so falls BELOW the next barrier. Register on open and release on close, as the
 * in-house overlays do — ExpandableContainer registers its Escape inside its open
 * watch, not at mount.
 *
 * Escape is exempt by design and keeps its reversed LIFO walk, so the top-most
 * overlay is always dismissable. Within a layer the forward first-registered-wins
 * order is untouched, so a late registrant cannot shadow a destructive binding.
 *
 * `useRegisteredShortcuts()` is NOT barrier-filtered, deliberately: it is the
 * reference list of what the app answers to, not a live capability probe. A help
 * overlay is itself a modal, and filtering would hand it an empty list.
 *
 * The returned release is idempotent and order-free — it splices out its own
 * barrier by identity, so nested suspensions can resume in any order.
 */
export declare function suspendShortcuts(): () => void;
export declare function useRegisteredShortcuts(): ComputedRef<LabeledShortcut[]>;
