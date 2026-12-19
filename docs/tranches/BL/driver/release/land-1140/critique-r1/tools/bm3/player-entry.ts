// The settle player as BM-3's witness page loads it (BM-3's proof/player-entry.ts), from the
// landing's tree.
import { playSpring } from "../../../trees/c-head/src/composables/motion/spring/playSpring";

(window as unknown as { playSpring: typeof playSpring }).playSpring = playSpring;
