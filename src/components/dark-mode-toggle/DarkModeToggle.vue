<script setup lang="ts">
import { computed, useAttrs, useId, watchEffect } from "vue";
import { useGlobalDark } from "../../composables/dark";
import { cn } from "../_shared/class-names";

defineOptions({ inheritAttrs: false });

export type DarkModeToggleSize = "sm" | "md" | "lg" | "control" | "dock";

export interface DarkModeToggleProps {
    size?: DarkModeToggleSize;
    /** Keep the page's own transitions still while the theme crosses. */
    disableTransitions?: boolean;
}

const props = withDefaults(defineProps<DarkModeToggleProps>(), {
    size: "md",
    disableTransitions: false,
});
const attrs = useAttrs();
const night = `${useId().replace(/[^\w-]/g, "")}-night`;
const { isDark, toggleDark, setDisableTransitions } = useGlobalDark();

const forwardedAttrs = computed(() => {
    const { class: _class, type: _type, ...rest } = attrs;
    return {
        // One pattern: a fixed name and the pressed state. A name that names the
        // action and a pressed state together read as "Switch to light mode, pressed".
        "aria-label": "Dark mode",
        "aria-pressed": isDark.value,
        ...rest,
    };
});

watchEffect(() => setDisableTransitions(props.disableTransitions));
</script>

<template>
    <!-- The glyph is the toggle's on-mark and its press's answer (`data-glyph-mark`): the
         button holds no on fill and no press of its own. A tap runs three legs, the rays,
         the night and the colour. -->
    <button
        type="button"
        :class="cn('dark-mode-toggle-button', attrs.class as string | undefined)"
        :data-size="props.size"
        data-glyph-mark
        data-motion-count="3"
        v-bind="forwardedAttrs"
        @click="toggleDark()"
    >
        <!-- A sun: a disc and eight round rays. Going dark the rays draw in under the
             disc and a night slides across inside the mask to carve the crescent. A
             luminance mask cuts only under black, so the night is filled black. -->
        <svg viewBox="0 0 24 24" aria-hidden="true" data-allow-motion>
            <mask
                :id="night"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="24"
                height="24"
            >
                <rect width="24" height="24" fill="#fff" />
                <circle
                    class="toggle-night"
                    data-allow-motion
                    cx="15.5"
                    cy="8.5"
                    r="5.75"
                    fill="#000"
                />
            </mask>
            <g :mask="`url(#${night})`">
                <path
                    class="toggle-rays"
                    data-allow-motion
                    d="M20.5 12h2M18 18l1.4 1.4M12 20.5v2M6 18l-1.4 1.4M3.5 12h-2M6 6 4.6 4.6M12 3.5v-2M18 6l1.4-1.4"
                />
                <circle cx="12" cy="12" r="6.5" />
            </g>
        </svg>
    </button>
</template>
