// The lens on a dock's places (composables/motion/morph/lens.ts): the row that holds the current
// seat, a link to a page or a button that shows one. At rest each seat paints its own mark, so the
// lens is in the page only from a hand's arrival to its landing: a copy of the row's seats, made
// as a pointer comes to it, in one inert element beside the run.
//
// Let go, it presses the seat it lands on, once. A site that takes the press moves
// `aria-current`, and the seat takes its mark back; one that does not gets the lens back where it was.
import { onBeforeUnmount, onMounted, type Ref } from "vue";
import { copyOf, createLens, lensNode, type Lens } from "../../../composables/motion/morph/lens";
import { DOCK_SEAT_ATTR } from "../constants";

const CURRENT = '[aria-current]:not([aria-current="false"])';
/** How long a site may take to show the page it was asked for, ms. */
const PATIENCE = 1500;

export interface UseDockLensOptions {
    run: Ref<HTMLElement | null>;
    root: Ref<HTMLElement | null>;
    vertical: () => boolean;
    on: () => boolean;
    /** Hold the dock open while the hand has the lens. */
    held: (held: boolean) => void;
}

export function useDockLens(o: UseDockLensOptions): Pick<Lens, "follow" | "idle"> {
    let node: HTMLElement | null = null;
    let current: HTMLElement | null = null;
    let copies: HTMLElement[] = [];

    const isPlace = (el: Element): el is HTMLElement =>
        el instanceof HTMLElement && el.getClientRects().length > 0 && el.matches(`[${DOCK_SEAT_ATTR}], a[href], button`) && !el.matches("[aria-haspopup], [aria-expanded]");
    /** Not one of a layer the dock has put away. */
    const isOut = (el: Element): boolean => {
        const shut = el.closest("[inert]");
        return !!shut && shut !== o.run.value && !!o.run.value?.contains(shut);
    };
    /** The current seat's row: the seats beside it, up to a separator, of its own kind. A dock set inside this one lifts its own. */
    function places(): HTMLElement[] {
        const run = o.run.value;
        current = run ? ([...run.querySelectorAll<HTMLElement>(`${CURRENT}`)].find((el) => isPlace(el) && !isOut(el) && !node?.contains(el) && el.closest(".glass-dock") === o.root.value) ?? null) : null;
        if (!current) return [];
        const row: HTMLElement[] = [];
        // A seat a site also marks `active` says `aria-pressed`; beside one that does not, a toggle is no place.
        const [link, pressed] = [current.matches("a"), current.matches("[aria-pressed]")];
        for (const el of current.parentElement!.children) {
            if (el.matches(".dock-separator")) {
                if (row.includes(current)) break;
                row.length = 0;
            } else if (isPlace(el) && el.matches("a") === link && (pressed || !el.matches("[aria-pressed]"))) row.push(el);
        }
        return row;
    }
    /** Copy the row as a hand comes to it. */
    function make(): void {
        const run = o.run.value;
        if (!run || !o.on() || !lens.idle()) return;
        const row = places();
        if (row.length < 2) return remove();
        node ??= lensNode("dock-run-mark");
        copies = row.map((el) => {
            const copy = copyOf(el);
            copy.classList.add("is-active", "glass-lens__seat");
            return copy;
        });
        node.querySelector(".glass-lens__row")!.replaceChildren(...copies);
        // Beside the run, not in it: a run that scrolls would cut the lens at the bar's edge.
        if (node.parentElement !== run.parentElement) run.after(node);
    }
    function remove(): void {
        node?.remove();
    }

    const lens = createLens({
        host: () => o.run.value,
        bar: () => o.root.value,
        lens: () => (node?.isConnected ? node : null),
        places,
        chosen: () => {
            const row = places();
            return current ? row.indexOf(current) : -1;
        },
        copies: () => copies,
        vertical: o.vertical,
        on: o.on,
        rests: false,
        pans() {
            for (let el = current?.parentElement ?? null; el && el !== o.root.value; el = el.parentElement) {
                const [far, room] = o.vertical() ? [el.scrollHeight, el.clientHeight] : [el.scrollWidth, el.clientWidth];
                if (far > room + 1 && getComputedStyle(el)[o.vertical() ? "overflowY" : "overflowX"] !== "visible") return el;
                if (el === o.run.value) break;
            }
            return null;
        },
        choose: (i) => places()[i]?.click(),
        patience: PATIENCE,
        held: o.held,
        drawn(now) {
            const run = o.run.value;
            if (!run) return;
            // The seat takes its mark back in the frame the lens goes: its style is worked out here
            // once with no transition, so none is left to start.
            const goes = !now && run.hasAttribute("data-lensed");
            run.toggleAttribute("data-unlensed", goes);
            run.toggleAttribute("data-lensed", now);
            if (goes) for (const seat of run.querySelectorAll(CURRENT)) void getComputedStyle(seat).backgroundColor;
            run.removeAttribute("data-unlensed");
        },
    });

    let off = (): void => {};
    onMounted(() => {
        const run = o.run.value;
        if (!run) return;
        const arrive = (e: PointerEvent): void => {
            if (e.type === "pointerdown" ? e.pointerType !== "mouse" || !node?.isConnected : e.pointerType === "mouse") make();
        };
        run.addEventListener("pointerenter", arrive);
        run.addEventListener("pointerdown", arrive);
        const detach = lens.attach(run);
        off = () => {
            run.removeEventListener("pointerenter", arrive);
            run.removeEventListener("pointerdown", arrive);
            detach();
        };
    });
    onBeforeUnmount(() => {
        off();
        // One in the air is drawn on, and goes with the dock.
        const still = lens.idle();
        lens.unmount();
        lens.stop();
        if (still) remove();
    });
    return lens;
}
