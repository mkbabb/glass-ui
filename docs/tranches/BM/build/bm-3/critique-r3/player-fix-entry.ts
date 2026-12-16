import { playSpring } from "./playSpring.fix";
(window as unknown as { playSpring: typeof playSpring }).playSpring = playSpring;
