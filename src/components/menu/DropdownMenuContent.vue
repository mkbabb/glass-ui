<script setup lang="ts">
import { computed, ref, useAttrs, type HTMLAttributes } from "vue";
import { unrefElement } from "@vueuse/core";
import { injectDropdownMenuRootContext } from "reka-ui";
import { provideRowList } from "../_shared/menu/rowList";
import GrowPlate from "../_shared/overlay/GrowPlate.vue";
import { useGrowOrigin, useGrows } from "../_shared/overlay/grow";
import { useGrowHost } from "../_shared/overlay/grow-host";
import { useLeavingPopper } from "../_shared/overlay/leaving-popper";
import type {
    FocusOutsideEvent,
    PointerDownOutsideEvent,
} from "../_shared/interaction";
import {
    outsideAttrs,
    OVERLAY_EDGE,
    overlayContentAttrs,
    placementOf,
    restingAnchor,
    useDockParticipation,
    useLeaveFinished,
    useOverlayLayer,
    useOverlayOutside,
    type FloatingPlacementProps,
} from "../_shared/overlay";
import { useMenuFamily } from "./context";

export interface DropdownMenuContentProps extends FloatingPlacementProps {
    class?: HTMLAttributes["class"];
}

export interface DropdownMenuContentEmits {
    escapeKeyDown: [event: KeyboardEvent];
    pointerDownOutside: [event: PointerDownOutsideEvent];
    focusOutside: [event: FocusOutsideEvent];
    interactOutside: [event: PointerDownOutsideEvent | FocusOutsideEvent];
    closeAutoFocus: [event: Event];
    leaveFinished: [];
}

defineOptions({ name: "DropdownMenuContent", inheritAttrs: false });

const props = withDefaults(defineProps<DropdownMenuContentProps>(), {
    side: "bottom",
    align: "start",
    alignOffset: 0,
});
const emit = defineEmits<DropdownMenuContentEmits>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
provideRowList();
const forwardedAttrs = computed(() => {
    const { loop: _loop, ...forwarded } = attrs;
    return forwarded;
});

const family = useMenuFamily();
const ContentComp = family.parts.Content;
const PortalComp = family.parts.Portal;
const placementProps = computed(() =>
    family.trigger === "context"
        ? {
              alignOffset: props.alignOffset,
              avoidCollisions: true,
              collisionPadding: OVERLAY_EDGE,
          }
        : placementOf(props, layer.gap.value),
);
/* The root overhead publishes `open` and `modal`; the family reads its own reka root
   context. */
const menuRoot = family.injectRoot();

/* A menu a dock seat opened closes when that dock collapses: the collapse owns the
   close, through the menu root's own open channel (O-102 (3)). */
const grows = useGrows();
const origin = useGrowOrigin();
const dock = useDockParticipation({
    hold: () => (grows() || origin() != null) && family.trigger === "click" && (menuRoot?.open.value ?? false),
    close: () => {
        if (menuRoot?.open.value) menuRoot.onOpenChange(false);
    },
});
/* A DOCK MENU AT SHEET WIDTH (U/B7 D-6). Below 30rem a menu a dock opened covers the
   page it sits over, as the Select's sheet form does, so it wears the firm plate. The
   register decides from two facts it already holds (the dock stamp and the viewport);
   the content carries no material prop (BK #66). An anchored menu outside a dock, or
   any menu above 30rem, keeps the floating plate. On touch, at any width, every open
   menu, a context menu included, takes the touch beside it and holds the page
   (`useOverlayOutside`); a modal menu holds it through reka's own lock. */
const { sheet: sheetWidth, layer: outsideLayer } = useOverlayOutside(
    () => menuRoot?.open.value ?? false,
    () => menuRoot?.modal.value ?? false,
);
const firm = computed(
    () => sheetWidth.value && "data-glass-dock-portal" in dock.portalAttrs.value,
);
/* ONE CLASS SPELLING. The root used to carry BOTH `dropdown-menu-content` and
   `menu__content` — two names for one element, feeding two different
   unlayered sheets. Both are gone; the register is `.glass-overlay-plate`, which
   `overlayContentAttrs` writes. */
/* Once the exit has finished, the menu says so (`_shared/overlay/leave-finished.ts`). */
const leave = useLeaveFinished({
    kind: "menu",
    open: () => menuRoot?.open.value ?? false,
    emit: () => {
        grow.left();
        emit("leaveFinished");
    },
});
/* A leaving menu holds where it is, takes nothing and returns focus itself
   (`_shared/overlay/leaving-popper.ts`); a context menu stands at a point already. */
const dropdownRoot = family.trigger === "context" ? null : injectDropdownMenuRootContext(null);
/* A menu that grows lies over the glass that holds its trigger, and is that glass. A context
   menu has no trigger to grow from. */
const grow = useGrowHost({
    open: () => menuRoot?.open.value ?? false,
    trigger: () => (attrs.reference ? undefined : dropdownRoot?.triggerElement.value),
    side: () => props.side,
    content: () => unrefElement(contentRef),
    close: () => menuRoot?.onOpenChange(false),
});
const contentRef = ref();
const leaving = useLeavingPopper({
    open: () => menuRoot?.open.value ?? false,
    // Against the trigger at rest, so a press does not move the menu.
    anchor: () =>
        (attrs.reference as Element | undefined) ?? grow.anchor.value ?? restingAnchor(dropdownRoot?.triggerElement.value),
    trigger: () => dropdownRoot?.triggerElement.value,
    content: () => unrefElement(contentRef),
});
// Where it stands, what holds it and its Escape are the contract's
// (`_shared/overlay/contract.ts`).
const layer = useOverlayLayer({
    role: "menu",
    modal: () => menuRoot?.modal.value ?? false,
    trigger: () => (attrs.reference as Element | undefined) ?? dropdownRoot?.triggerElement.value,
    open: () => menuRoot?.open.value ?? false,
    element: () => unrefElement(contentRef),
    emit: (event) => emit("escapeKeyDown", event),
    outside: (event) => {
        emit("pointerDownOutside", event);
        emit("interactOutside", event);
    },
    close: () => menuRoot?.onOpenChange(false),
});
const contentAttrs = computed(() =>
    overlayContentAttrs({
        role: "menu",
        slot: "menu-content",
        dock: dock.portalAttrs.value,
        class: props.class,
    }),
);
</script>

<template>
    <component :is="PortalComp" :to="layer.to.value">
        <div v-if="outsideLayer" v-bind="outsideAttrs(layer.z.value, dock.portalAttrs.value)" />
        <component
            :is="ContentComp"
            v-bind="{
                ...placementProps,
                ...forwardedAttrs,
                reference: leaving.reference.value,
                ...grow.host(contentAttrs),
                ...grow.placement.value,
                ...leave.attrs,
            }"
            :data-plate="firm && !grow.on.value ? 'firm' : undefined"
            :inert="leaving.inert.value"
            :style="{ '--overlay-z': layer.z.value }"
            ref="contentRef"
            @escape-key-down="layer.onEscapeKeyDown"
            @pointer-down-outside="emit('pointerDownOutside', $event)"
            @focus-outside="emit('focusOutside', $event)"
            @interact-outside="
                emit('interactOutside', $event),
                    layer.keepOutside($event),
                    menuRoot?.modal.value || leaving.outside($event)
            "
            @close-auto-focus="emit('closeAutoFocus', $event), leaving.closeAutoFocus($event)"
        >
            <GrowPlate
                v-if="grow.on.value"
                :open="menuRoot?.open.value ?? false"
                :trigger="dropdownRoot?.triggerElement.value"
                :lender="grow.lender.value"
                :body="{
                    ...grow.body(contentAttrs, forwardedAttrs.style),
                    'data-plate': firm ? 'firm' : undefined,
                }"
                head
                @shut="menuRoot?.onOpenChange(false)"
            >
                <slot />
            </GrowPlate>
            <slot v-else />
        </component>
    </component>
</template>
