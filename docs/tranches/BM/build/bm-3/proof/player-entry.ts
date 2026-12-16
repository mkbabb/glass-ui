// The settle player as the witness page loads it: the tree's own module, with keyframes.js
// 6.6.1 (the version the cure pins), bundled once for the page.
import { playSpring } from "../trees/t/src/composables/motion/spring/playSpring";

(window as unknown as { playSpring: typeof playSpring }).playSpring = playSpring;
