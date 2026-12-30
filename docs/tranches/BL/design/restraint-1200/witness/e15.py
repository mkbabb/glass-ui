from ed import *
ed("src/components/_shared/disclosure/disclosure.css",("""    .disclosure-region > * {
        align-self: start;
""","""    /* A `grid-area` in a site's class would open a second row, which never closes. */
    .disclosure-region > * {
        grid-area: 1 / 1 !important;
        align-self: start;
"""))
