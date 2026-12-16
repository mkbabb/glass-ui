import { playSpring } from "../trees/critic2/src/composables/motion/spring/playSpring";
(window as unknown as { playSpring: typeof playSpring }).playSpring = playSpring;
