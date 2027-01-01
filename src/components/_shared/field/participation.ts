import { nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch, type Ref } from "vue";

/* A FIELD AND ITS FORM ARE ONE VALUE, READ IN BOTH DIRECTIONS. The library's fields paint
   themselves and carry their value to the form through a hidden native control. The form
   speaks to that control alone: a reset rewrites it, a disabled `<fieldset>` turns it off,
   a blocked submit marks it and focuses it. These read each of those back, so the field a
   person sees says the same. */

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** The field's own element: the one a person sees and focuses. */
type Host = () => Element | null | undefined;

/** The element a reka part renders, through the part's own `$el`. */
export function partElement(part: unknown): HTMLElement | undefined {
    const el = (part as { $el?: unknown } | null | undefined)?.$el;
    return typeof HTMLElement !== "undefined" && el instanceof HTMLElement ? el : undefined;
}

/** Whether a `<fieldset>` turns this element off, by the platform's rule: any disabled one
 *  around it, unless the element sits in that fieldset's first `<legend>`. */
function fieldsetDisables(el: Element): boolean {
    for (let set = el.closest("fieldset"); set; set = set.parentElement?.closest("fieldset") ?? null) {
        if (set.disabled && !set.querySelector(":scope > legend")?.contains(el)) return true;
    }
    return false;
}

/** `true` while a disabled `<fieldset>` holds the field. The platform turns off only native
 *  controls, so a field built from other elements asks here. */
export function useFieldsetDisabled(host: Host): Readonly<Ref<boolean>> {
    const disabled = ref(false);
    let watcher: MutationObserver | undefined;
    onMounted(() => {
        const el = host();
        if (!el?.closest("fieldset")) return;
        const read = () => (disabled.value = fieldsetDisables(el));
        watcher = new MutationObserver(read);
        for (let set = el.closest("fieldset"); set; set = set.parentElement?.closest("fieldset") ?? null) {
            watcher.observe(set, { attributes: true, attributeFilter: ["disabled"] });
        }
        read();
    });
    onBeforeUnmount(() => watcher?.disconnect());
    return disabled;
}

interface ValueProps<T> {
    readonly modelValue?: T | null;
    readonly defaultValue?: T;
}

/**
 * What a reset gives back: the value the site itself last gave the field, at mount or later
 * (a saved record that loads). A value that answers the field's own change, as it was sent
 * or tidied by the site on the way back, is the person's and is not kept here. A change is
 * answered once, at once or late (a site that saves first); every value after is the site's.
 */
export function useGivenValue<T>(
    source: () => T,
    same: (a: T, b: T) => boolean = Object.is,
) {
    let given = source();
    /** The change the site has not answered yet. */
    let sent: { value: T } | undefined;
    let answering = 0;
    watch(
        source,
        (next) => {
            if (answering === 0 && !(sent && same(next, sent.value))) given = next;
            sent = undefined;
        },
        { flush: "sync" },
    );
    /** Send the field's own change through `write`. */
    function change(value: T, write: (value: T) => void): void {
        sent = { value };
        answering += 1;
        write(value);
        void nextTick(() => (answering -= 1));
    }
    return { given: () => given, change };
}

/** The field's value: the site's while it gives one, the field's own otherwise. */
export function useFieldValue<T>(props: ValueProps<T>, emit: (value: T) => void) {
    const value = shallowRef(props.modelValue ?? props.defaultValue) as Ref<T | null | undefined>;
    const { given, change } = useGivenValue(() => value.value);
    watch(
        () => props.modelValue,
        (next) => (value.value = next),
        { flush: "sync" },
    );
    function set(next: T): void {
        change(next, () => {
            if (props.modelValue === undefined) value.value = next;
            emit(next);
        });
    }
    return { value, set, initial: () => props.defaultValue ?? given() };
}

function formOf(el: Element): HTMLFormElement | null {
    return (el as Partial<FormControl>).form ?? el.closest("form");
}

/** The native controls that carry a field to its form: the field itself when it is one,
 *  else the hidden ones inside it, else the hidden one written next after it. */
function carriers(host: Element, name: string | undefined): FormControl[] {
    if (host.matches("input, textarea")) return [host as FormControl];
    const form = formOf(host);
    if (!form || !name) return [];
    const hidden = ([...form.elements] as FormControl[]).filter(
        (el) =>
            el.getAttribute("aria-hidden") === "true" &&
            (el.name === name || el.name.startsWith(`${name}[`)),
    );
    const within = hidden.filter((el) => host.contains(el));
    if (within.length > 0) return within;
    const next = hidden.find(
        (el) => host.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING,
    );
    return next ? [next] : [];
}

/** Write a value to the control that carries it, as the field itself would have. */
function carry(el: FormControl, value: unknown): void {
    if (el.type === "checkbox") (el as HTMLInputElement).checked = value === true || value === "indeterminate";
    else el.value = value == null ? "" : String(value);
}

function userInvalid(el: Element): boolean {
    try {
        return el.matches(":user-invalid");
    } catch {
        return false;
    }
}

/** The attributes a control's validity is read from. */
const RULES = [
    "disabled", "max", "maxlength", "min", "minlength", "multiple",
    "pattern", "readonly", "required", "step", "type",
];

/**
 * Hear each change of the rules that decide whether these controls are valid: an attribute,
 * a `<fieldset>` around one, a message from `setCustomValidity`, which the platform writes
 * nowhere, and a hidden control drawn anew. Returns what stops it.
 */
function watchRules(controls: readonly FormControl[], host: Element, read: () => void): () => void {
    const watcher = new MutationObserver(read);
    const undo = controls.map((el) => {
        watcher.observe(el, { attributes: true, attributeFilter: RULES });
        for (let set = el.closest("fieldset"); set; set = set.parentElement?.closest("fieldset") ?? null) {
            watcher.observe(set, { attributes: true, attributeFilter: ["disabled"] });
        }
        if (el !== host && el.parentNode) watcher.observe(el.parentNode, { childList: true });
        const own = Object.hasOwn(el, "setCustomValidity");
        const write = el.setCustomValidity;
        const heard = (message: string) => {
            write.call(el, message);
            read();
        };
        el.setCustomValidity = heard;
        return () => {
            if (el.setCustomValidity !== heard) return;
            if (own) el.setCustomValidity = write;
            else delete (el as Partial<FormControl>).setCustomValidity;
        };
    });
    return () => {
        watcher.disconnect();
        for (const put of undo) put();
    };
}

export interface FormParticipationOptions<T> {
    host: Host;
    /** The field's form name; a field without one takes no part in the form's data. */
    name: () => string | undefined;
    value: () => T;
    /** The value a reset gives back (`useGivenValue`), or the site's `defaultValue`. */
    initial: () => T;
    reset: (value: T) => void;
    /** Where focus goes when the form sends it to the hidden control. */
    focus?: () => HTMLElement | null | undefined;
}

/**
 * The form's reset and its failed checks, on the field a person sees.
 *
 * - A reset gives the field `initial()` through its own model, one task later, once the
 *   platform has rewritten its controls. A reset a handler cancels does nothing, and a
 *   value the site writes in its own handler stands.
 * - `invalid` is the platform's `:user-invalid`: a check that failed after the person
 *   tried to submit, never on a field nobody has reached. From the first check on it is read
 *   again as the control's rules change, so it goes the moment the field is valid.
 */
export function useFormParticipation<T>(options: FormParticipationOptions<T>): {
    invalid: Readonly<Ref<boolean>>;
} {
    const invalid = ref(false);
    let root: Node | undefined;
    let live = false;

    const own = (): FormControl[] => {
        const host = options.host();
        return host ? carriers(host, options.name()) : [];
    };
    let watched: FormControl[] = [];
    let unwatch: (() => void) | undefined;
    /** A marked field stays marked while its control fails. The platform's own mark goes with
     *  the control when a part draws a new one, as a Select does once its options are read. */
    function check(): void {
        if (!live) return;
        const controls = own();
        invalid.value = controls.some(
            (el) => userInvalid(el) || (invalid.value && el.willValidate && !el.validity.valid),
        );
        if (controls.length === watched.length && controls.every((el, i) => el === watched[i])) return;
        unwatch?.();
        watched = controls;
        const host = options.host();
        unwatch = host && controls.length > 0 ? watchRules(controls, host, check) : undefined;
    }

    function onReset(event: Event): void {
        const host = options.host();
        if (!host || event.target !== formOf(host)) return;
        const before = options.value();
        setTimeout(() => {
            if (!live || event.defaultPrevented) return;
            if (options.value() === before) options.reset(options.initial());
            void nextTick(() => {
                const value: unknown = options.value();
                own().forEach((el, i) => carry(el, Array.isArray(value) ? value[i] : value));
                invalid.value = false;
                check();
            });
        });
    }
    function onInvalid(event: Event): void {
        const target = event.target as FormControl;
        if (target !== options.host() && target.getAttribute("aria-hidden") !== "true") return;
        if (own().includes(target)) check();
    }
    // A form that is sent has passed its checks, whatever changed them.
    function onSubmit(event: Event): void {
        const host = options.host();
        if (host && event.target === formOf(host)) check();
    }
    // A native field's check also runs as the person leaves it.
    function onBlur(event: Event): void {
        if (event.target === options.host()) check();
    }
    function onFocus(event: Event): void {
        const target = event.target as FormControl;
        if (target.getAttribute?.("aria-hidden") !== "true" || !own().includes(target)) return;
        const host = options.host() as HTMLElement | null | undefined;
        (options.focus?.() ?? host)?.focus();
    }

    onMounted(() => {
        live = true;
        root = options.host()?.getRootNode();
        // Heard on the way down: `invalid`, `focus` and `blur` do not bubble, and a reset is read
        // before the site's own handler writes.
        root?.addEventListener("reset", onReset, true);
        root?.addEventListener("invalid", onInvalid, true);
        root?.addEventListener("submit", onSubmit, true);
        root?.addEventListener("focus", onFocus, true);
        root?.addEventListener("blur", onBlur, true);
    });
    onBeforeUnmount(() => {
        live = false;
        unwatch?.();
        root?.removeEventListener("reset", onReset, true);
        root?.removeEventListener("invalid", onInvalid, true);
        root?.removeEventListener("submit", onSubmit, true);
        root?.removeEventListener("focus", onFocus, true);
        root?.removeEventListener("blur", onBlur, true);
    });
    // Once a check has failed, the next value answers it (the control is written first).
    watch([options.value, options.name], () => invalid.value && void nextTick(check));

    return { invalid };
}
