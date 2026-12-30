from ed import *
import re
p=T+"src/components/_shared/disclosure/disclosure.css"; s=open(p).read()
i=s.index("    /* THE ONE HEIGHT ENGINE."); j=s.index("    /* `--collapsible-gap` is",i)
b=s[i:j]
b=b.replace(""";
        color: var(--muted-foreground-strong);
        font-size: var(--type-small);
        line-height: var(--type-leading-small);
    }
""",""";
    }
""",1).replace(".disclosure-content > .disclosure-content-body",".disclosure-region > *").replace(".disclosure-content",".disclosure-region")
s=s[:i]+b+"""    .disclosure-content {
        color: var(--muted-foreground-strong);
        font-size: var(--type-small);
        line-height: var(--type-leading-small);
    }

"""+s[j:]
s=s.replace('.disclosure-content[hidden="until-found" i]','.disclosure-region[hidden="until-found" i]').replace(".disclosure-content[data-found] > .disclosure-content-body",".disclosure-region[data-found] > *").replace(".disclosure-content[data-found]",".disclosure-region[data-found]").replace(".disclosure-content[data-armed]",".disclosure-region[data-armed]")
s=s.replace("""        /* The region does not grow""","""        /* The region does not grow""")
open(p,"w").write(s)
for f in ("collapsible/CollapsibleContent","accordion/AccordionContent"):
    ed("src/components/%s.vue"%f,('class="disclosure-content"','class="disclosure-region disclosure-content"'))
p=T+"src/components/configurator/ConfiguratorLayer.vue"; s=open(p).read()
i=s.index("/* CLOSED, THE BODY CAN BE THE BROWSER'S"); j=s.index("const showActions",i)
s=s[:i]+"""/* The closed body stays in the page. By default it is `inert`; with `unmountOnHide` false it
   rests as `hidden="until-found"`, where a find or a text fragment inside it opens the layer. */
const triggerRef = ref<HTMLElement | null>(null);
const { region, bind } = useDisclosureRegion({
    open: () => !!open.value,
    kept: () => props.unmountOnHide === false,
    forceMount: () => true,
    disabled: () => false,
    trigger: () => triggerRef.value,
    show: () => void (open.value = true),
});

"""+s[j:]
s=s.replace('import { useFoundRegion } from "../_shared/disclosure/found";','import { useDisclosureRegion } from "../_shared/disclosure/region";')
s=s.replace("import { computed, nextTick, onMounted, ref, useId, useSlots, watch, type HTMLAttributes }","import { computed, ref, useId, useSlots, type HTMLAttributes }")
i=s.index("        <!--\n            CSS-only animated reveal"); j=s.index("                <!-- The inter-row divider",i)
s=s[:i]+"""        <!-- The body opens and closes on the one height engine (disclosure.css). It clips both
             axes: a layer that showed what does not fit would give the scroller around it a
             sideways range, so a row wider than the layer is cut at its edge, at rest and in
             motion, and the body lays out at the layer's width. -->
        <div
            v-bind="bind"
            :id="bodyId"
            ref="region"
            role="region"
            :aria-label="label"
            class="configurator-layer-region disclosure-region"
        >
"""+s[j:]
s=s.replace("""                    <slot />
                </div>
            </div>
        </div>
""","""                    <slot />
                </div>
        </div>
""")
i=s.index("<style scoped>\n/*\n * Section-reveal MOTION"); s=s[:i]+'<style src="../_shared/disclosure/disclosure.css"></style>\n'
# dedent the body
i=s.index("                <!-- The inter-row divider"); j=s.index("        </div>\n    </div>\n</template>",i)
s=s[:i]+"\n".join(l[4:] if l.startswith("    ") else l for l in s[i:j].split("\n"))+s[j:]
open(p,"w").write(s)
ed("demo/chassis/code/StoryCode.vue",('@animationend.self="colour = true"','@transitionend.self="colour = true"'))
