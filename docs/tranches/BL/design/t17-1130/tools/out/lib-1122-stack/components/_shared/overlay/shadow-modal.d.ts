import { type ComputedRef } from "vue";
import { injectDialogRootContext } from "reka-ui";
/**
 * Whether reka's portal puts its content inside a shadow root: its target is the
 * ConfigProvider's `teleportTo`, else `body`.
 */
export declare function useInShadow(): ComputedRef<boolean>;
/** Called by the dialog root: the modality it was declared with, for its content to read. */
export declare function provideDialogModal(modal: ComputedRef<boolean>): void;
/** reka's dialog root, its `modal` the declared one where a glass root declared it. */
export declare function useDialogRoot(): NonNullable<ReturnType<typeof injectDialogRootContext>>;
/**
 * The content's half: while a modal's content is mounted inside a shadow root, the page is
 * hidden at every level, a focus outside closes nothing, and a right press outside closes
 * nothing, as reka's modal content holds.
 */
export declare function useShadowModal(o: {
    modal: () => boolean;
    content: () => Element | null;
}): {
    focusOutside: (event: Event) => void;
    pointerDownOutside: (event: Event) => void;
};
