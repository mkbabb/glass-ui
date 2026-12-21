// The settle player and glass's motion tokens (with the registered properties, which give
// --motion-tempo its initial 1), as one script and one sheet for the player
// witness's page. Imports reach the landing's tree at whatever ref it is checked out on.
import "../../trees/t/src/styles/tokens/property-regs.css";
import "../../trees/t/src/styles/tokens/scheme-spring.css";
import "../../trees/t/src/styles/tokens/scheme-motion.css";
import { playSpring } from "../../trees/t/src/composables/motion/spring/playSpring";
(window as unknown as { playSpring: typeof playSpring }).playSpring = playSpring;
