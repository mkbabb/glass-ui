import { watch, type Ref } from "vue";

/**
 * A surface given `ariaLabel` renders a title only a screen reader reads. A `DialogTitle`
 * drawn beside it is a second title under the same id, so a site's development build says
 * so, once per surface. `anchor` is an element the content renders as its own child.
 */
export function warnTitleBeside(
    surface: string,
    label: () => string | undefined,
    anchor: Ref<HTMLElement | null>,
): void {
    let said = false;
    watch(
        [label, anchor],
        ([text, el]) => {
            if (said || !text || !el?.parentElement?.querySelector('[data-slot="dialog-title"]'))
                return;
            said = true;
            console.warn(
                `[glass-ui] <${surface}> was given aria-label "${text}" beside a <DialogTitle>. ` +
                    "Each renders a title, so the surface has two under one id. Pass aria-label " +
                    "only to a surface that draws no DialogTitle.",
            );
        },
        { flush: "post" },
    );
}
