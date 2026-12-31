import { ref, type Ref } from "vue";

const paused = ref(false);

/**
 * One switch for every ground on the page. Set `paused` and each Aurora and Constellation eases
 * to a stop where it is, and each GridPaper stops answering the pointer; clear it and they ease
 * back. WCAG 2.2.2 asks a page for such a control over anything that moves by itself.
 */
export function useGrounds(): { paused: Ref<boolean> } {
    return { paused };
}
