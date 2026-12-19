// The settle player and glass's motion tokens from the critic's tree (trees/c2), as one script
// and one sheet for the critic's continuity witness.
import "../../../trees/c2/src/styles/tokens/property-regs.css";
import "../../../trees/c2/src/styles/tokens/scheme-spring.css";
import "../../../trees/c2/src/styles/tokens/scheme-motion.css";
import { playSpring } from "../../../trees/c2/src/composables/motion/spring/playSpring";
(window as unknown as { playSpring: typeof playSpring }).playSpring = playSpring;
