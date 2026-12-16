// The Blob as the figure of a title scene, toned per theme. Its body paints its config's
// palette stops (its `color` prop does not tint the body), so the tone is written as
// stops: a light body under dark ink, a deep one under light ink. In dark the stock
// highlight and warm rim are light patches on a deep body that light ink cannot cross
// at 4.5:1, so both are quieted there.
import { computed } from "vue";
import { BLOB_CONFIG_DEFAULTS, type BlobConfig } from "@glass/components/blob";
import { useGlobalDark } from "@glass/composables/dark";

const STOPS = {
    light: ["oklch(0.84 0.06 250)", "oklch(0.88 0.05 244)", "oklch(0.93 0.035 238)"],
    dark: ["oklch(0.24 0.08 268)", "oklch(0.27 0.09 262)", "oklch(0.30 0.08 256)"],
} as const;

export function useDepthBlob() {
    const { isDark } = useGlobalDark();
    const stops = computed(() => [...STOPS[isDark.value ? "dark" : "light"]]);
    const config = computed<BlobConfig>(() => ({
        ...BLOB_CONFIG_DEFAULTS,
        color: {
            ...BLOB_CONFIG_DEFAULTS.color,
            paletteStops: stops.value,
            satelliteColors: stops.value.slice(1),
        },
        surface: {
            ...BLOB_CONFIG_DEFAULTS.surface,
            ...(isDark.value ? { rimColor: "#2b3350", rimStrength: 0.06, specStrength: 0.04 } : {}),
        },
    }));
    return { color: computed(() => stops.value[0]), config };
}
