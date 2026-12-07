<script setup lang="ts">
import { computed, nextTick, ref, watch, type HTMLAttributes } from "vue";
import { createScrollReader } from "../../composables/motion/scroll/scrollReader";
import { cn } from "../_shared/class-names";

const props = defineProps<{
    /**
     * Requires `.card-scroll-host` on the scrollable ancestor — an element INSIDE
     * the plate, NEVER the plate itself. The host wears `overflow-y` and the
     * trailing feather MASK, and a mask clips the element's whole rendering: put
     * it on the `<Card>` and the plate's own bottom edge dissolves and the cast it
     * casts is clipped away with it. The host is the viewport the header sticks
     * to; the plate stays crisp around it.
     */
    shrink?: boolean;
    class?: HTMLAttributes["class"];
}>();

/* The hysteresis band sits on the space series, like every other distance in the
   card: condense at `--space-family` (20) down, release at `--space-body` (12)
   up. The shipped 24/24/12 put two of the three off the series and left the two
   ends asymmetric for no stated reason. The band is real — a header that
   condensed and released at one threshold flickers across it. */
const CONDENSE_PX = 20;
const RELEASE_PX = 12;

const root = ref<HTMLElement | null>(null);
const condensed = ref(false);
/* Armed by the FIRST real crossing, never at mount: the scale glide is a
   response to a threshold the reader crossed, not an entrance animation. */
const glide = ref(false);
/* How far the title's centre moved at the last flip; the glide starts from there. */
const shift = ref(0);
const scrollRoot = computed(() =>
    props.shrink
        ? (root.value?.closest<HTMLElement>(".card-scroll-host") ?? null)
        : null,
);

function hasRoomToCondense(host: HTMLElement): boolean {
    const header = root.value;
    if (!header) return false;
    const overflow = host.scrollHeight - host.clientHeight;
    return overflow > header.getBoundingClientRect().height / 2 + CONDENSE_PX;
}

function titleCentre(): number {
    const box = root.value
        ?.querySelector(':scope > [data-slot="card-title"]')
        ?.getBoundingClientRect();
    return box ? box.top + box.height / 2 : 0;
}

/* The box flips at once; the title is read where it stood and where the flip put it, so
   the glide starts from its own place at any line count, size or padding. The glide is
   dropped for the second read, so that read is the layout's and not a frame of a glide. */
async function flip(next: boolean): Promise<void> {
    const from = titleCentre();
    glide.value = false;
    condensed.value = next;
    await nextTick();
    shift.value = from - titleCentre();
    glide.value = true;
}

function syncInitialState(): void {
    const host = scrollRoot.value;
    /* A re-resolved scroll root is a NEW binding, not a crossing. Whatever the
       previous host armed does not travel to this one — a header re-parented
       into a fresh viewport must not play the glide it inherited. */
    glide.value = false;
    condensed.value =
        !!host && host.scrollTop >= CONDENSE_PX && hasRoomToCondense(host);
}

/* The header reads its host's scroll, and only while it shrinks: the reader starts when
   `shrink` finds a host and stops when it loses one. A header without `shrink` has no host,
   and the shared reader would take no host as the window. */
watch(
    scrollRoot,
    (host, _, onCleanup) => {
        syncInitialState();
        if (!host) return;
        const reader = createScrollReader(host, () => {
            /* Compute the NEXT state first. The glide is armed by an actual FLIP,
               never by a crossing: a condense crossing on a header with no room to
               condense changes nothing, and a glide that answers no change is an
               animation on a state that never moved. */
            const next = condensed.value
                ? host.scrollTop >= RELEASE_PX
                : host.scrollTop >= CONDENSE_PX && hasRoomToCondense(host);
            if (next !== condensed.value) void flip(next);
        });
        onCleanup(reader.stop);
    },
    { immediate: true, flush: "post" },
);
</script>

<template>
    <div
        ref="root"
        data-slot="card-header"
        :data-condensed="shrink ? String(condensed) : undefined"
        :data-shrink-glide="glide || undefined"
        :style="glide ? { '--_title-shift': `${shift}px` } : undefined"
        :aria-live="shrink ? 'polite' : undefined"
        :class="cn('card-header', shrink && 'card-header--shrink', props.class)"
    >
        <slot />
    </div>
</template>
