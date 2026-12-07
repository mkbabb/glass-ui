<script setup lang="ts">
/* A disclosure chevron that draws both of its faces: the glyph at rest and the same
   glyph turned half a turn. With motion the whole glyph turns as it always has (each
   site's own rotate rule) and the turned face stays hidden: its `opacity="0"` holds
   without any stylesheet. Under reduced motion the glyph holds still and the two faces
   cross-fade where they stand (utilities/a11y-overrides.css), so the state changes
   without travel and without a cut. `open` names the face the state shows. One `<svg>`,
   so a site's size, class and `> svg` rules reach it as they reached the icon it
   replaces. */
defineProps<{ open: boolean }>();
</script>

<template>
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        data-slot="disclosure-chevron"
        :data-turned="open || undefined"
    >
        <path d="m6 9 6 6 6-6" data-face="rest" />
        <path
            d="m6 9 6 6 6-6"
            transform="rotate(180 12 12)"
            opacity="0"
            data-face="turned"
        />
    </svg>
</template>
