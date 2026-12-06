# fix118-186.py <tree> <row>: round 3's nits for 118 (the comment names the focus it keeps shut) and
# 186 (the 4 px before the arrow, and the button's own data-align, which its header cell already sets).
import sys
T, row = sys.argv[1], sys.argv[2]
def sub(path, pairs):
    p = f"{T}/{path}"
    s = open(p).read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:60])
        s = s.replace(old, new)
    open(p, "w").write(s)
if row == "118":
    sub("src/components/tooltip/Tooltip.vue", [(
"""    <!-- A hint opens on a pointer that moves over its trigger or on keyboard focus, never
       on focus a script returned: a Dialog's, a Sheet's or a menu's close hands focus
       back to its trigger, and a tap focuses what it touched. -->""",
"""    <!-- A hint opens on a pointer over its trigger or on keyboard focus. A focus handed
       back after a pointer or touch close (a Dialog's, a Sheet's or a menu's) leaves it
       shut, as does a tap's own focus; one handed back after Escape opens it, since that
       reader is on the keyboard. -->""")])
elif row == "186":
    sub("src/components/data-table/DataTable.vue", [(
"""                                    class="data-table-sort focus-ring"
                                    :data-align="col.align ?? 'left'"
                                    @click="toggleSort(col)\"""",
"""                                    class="data-table-sort focus-ring"
                                    @click="toggleSort(col)\"""")])
    sub("src/components/data-table/styles.css", [(
"""    .data-table-sort > span {
        flex: 1 1 auto;
    }
""",
"""    .data-table-sort > span {
        flex: 1 1 auto;
    }

    /* The arrow keeps its 4 px from the label. */
    .data-table-sort > span > span {
        margin-inline-start: 0.25rem;
    }
""")])
print(row, "fixed")
