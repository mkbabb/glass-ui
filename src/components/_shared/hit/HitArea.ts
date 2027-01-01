import { defineComponent, h, onBeforeUnmount, onMounted, shallowRef } from "vue";
import { joinCrowd } from "./crowd";

/**
 * A control's 44px touch target, as an area around the control and not its size
 * (`styles/utilities/responsive.css`). It goes inside the control, after its content, and is
 * not drawn except on a coarse pointer.
 *
 * It is an element because the area must not count as content: `contain: layout` on it keeps
 * what hangs past the control out of every scroller's `scrollWidth`, and the same line on the
 * control itself would take the control's baseline away. Its own tag, so a site's
 * `.my-button > span` finds the site's spans and not this.
 *
 * The area stops at the edge of a neighbour it would lie over (`crowd.ts`). With `shared` its
 * limits are written on the control, for a control whose own parts draw a target too (a
 * Slider's thumbs).
 */
export const HitArea = defineComponent({
    name: "HitArea",
    props: { shared: Boolean },
    setup(props) {
        const area = shallowRef<HTMLElement | null>(null);
        let leave: (() => void) | undefined;
        onMounted(() => (leave = area.value ? joinCrowd(area.value) : undefined));
        onBeforeUnmount(() => leave?.());
        return () => h("glass-hit", { ref: area, "aria-hidden": "true", "data-shared": props.shared ? "" : undefined });
    },
});
