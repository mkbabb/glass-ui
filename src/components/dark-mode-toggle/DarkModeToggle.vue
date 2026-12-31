<script setup lang="ts">
import { computed, useAttrs, useId, watchEffect } from "vue";
import { useGlobalDark } from "../../composables/dark";
import { cn } from "../_shared/class-names";
import { installPress } from "../../composables/motion/engage/engageMarks";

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

installPress();
</script>

<template>
    <!-- The glyph is the toggle's on-mark (`data-glyph-mark`): the button holds no on fill. -->
    <button
        data-engagement="chosen"
        type="button"
        :class="cn('dark-mode-toggle-button', attrs.class as string | undefined)"
        :data-size="props.size"
        data-glyph-mark
        data-motion-count="3"
        v-bind="forwardedAttrs"
        @keydown.enter="$event.repeat && $event.preventDefault()"
        @click="toggleDark()"
    >
        <!-- By day an eight-point star of two squares, by night a crescent. A luminance
             mask cuts only under black, so the night is filled black. Each part that moves
             carries `data-allow-motion`, so a page that keeps its own transitions still in a
             flip leaves these running. -->
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" data-allow-motion>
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
                    cx="14.6"
                    cy="9.6"
                    r="6.2"
                    fill="#000"
                />
            </mask>
            <g class="toggle-day" data-allow-motion>
                <g :mask="`url(#${night})`">
                    <path
                        class="toggle-star"
                        data-allow-motion
                        d="M12 1.82 14.98 4.8H19.2V9.02L22.18 12 19.2 14.98V19.2H14.98L12 22.18 9.02 19.2H4.8V14.98L1.82 12 4.8 9.02V4.8H9.02Z"
                    />
                    <circle class="toggle-disc" data-allow-motion cx="12" cy="12" r="7.2" />
                </g>
            </g>
            <path
                class="toggle-crescent"
                data-allow-motion
                d="M18.9 14.07A7.2 7.2 0 1 1 10.49 4.96a6.2 6.2 0 1 0 8.41 9.11Z"
            />
        </svg>
    </button>
</template>
