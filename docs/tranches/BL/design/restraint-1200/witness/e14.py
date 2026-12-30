from ed import *
ed("src/components/_shared/disclosure/region.ts",("""            inert: (held.value && !open()) || undefined,
""","""            inert: (held.value && !open()) || undefined,
            "aria-hidden": (held.value && !open()) || undefined,
"""))
ed("tests/components/disclosure-found.test.ts",("""expect([body().attributes("inert"), body().attributes("hidden")]).toEqual(["", undefined]);""","""expect([body().attributes("inert"), body().attributes("aria-hidden"), body().attributes("hidden")]).toEqual(["", "true", undefined]);"""))
