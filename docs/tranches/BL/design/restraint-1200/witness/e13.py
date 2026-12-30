from ed import *
D="src/components/_shared/disclosure/disclosure.css"
ed(D,("""        .disclosure-region[data-armed] {
            transition:
                opacity 150ms var(--exit-curve),
                grid-template-rows 0s linear !important;
        }

        .disclosure-region[data-armed][data-state="closed"] {
            opacity: 0;
            transition:""","""        .disclosure-region[data-state="closed"] {
            opacity: 0;
        }

        .disclosure-region[data-armed]:not([data-found]) {
            transition:
                opacity 150ms var(--exit-curve),
                grid-template-rows 0s linear !important;
        }

        .disclosure-region[data-armed][data-state="closed"]:not([data-found]) {
            transition:"""))
