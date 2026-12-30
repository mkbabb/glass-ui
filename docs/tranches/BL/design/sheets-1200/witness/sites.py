#!/usr/bin/env python3
"""sites.py: every file and line SITES.md names, read at its ref, holds what the letter says it does."""
import pathlib, re, subprocess, sys
here = pathlib.Path(__file__).resolve().parent; P = pathlib.Path.home() / "Programming"
repo = {"atlas": ("atlas", "u/o95-r13-atlas"), "sci-report": ("sci-report", "u/school-grades-sci"), "value.js": ("value.js", "val-431"), "keyframes.js": ("keyframes.js", "kf662"), "daraksha": ("daraksha", "origin/master"), "gaggle": ("gaggle", "site-r-w6"), "Home Assistant": ("hassio-config", "master"), "speedtest": ("speedtest", "glass-10.1"), "parkway": ("parkway", "npig/v3")}
want = {
 "FilterPanel.vue:664": "overscroll-behavior: contain", "FilterPanel.vue:645": "overscroll-behavior: contain", "DataViewerRoute.vue:362": "scroll", "tool/sheet/SheetHost.vue:191": "overscroll-behavior: contain", "preview/SheetHost.vue:257": "overscroll-behavior: contain", "ControlsPaneWrapper.css:72": "overscroll-behavior: contain", "ControlsPaneWrapper.css:212": "overscroll-behavior: contain", "PickerDrawer.vue:161": "overscroll-behavior: contain", "popup.css:128": "overscroll-behavior: contain", "css/sheet.css:118": "overscroll-behavior: contain",
 "FilterPanel.vue:483": "'right'", "EntityDetail.vue:1266": "'right'", "DataViewerRoute.vue:363": "'right'", "Dock.vue:355": 'side="right"', "FilterPanel.vue:544": "--sheet-travel", "EntityDetail.vue:1316": "--sheet-travel", "rc1-sheet-exit.spec.ts:20": "_sheet-below-floor", "rc1-sheet-exit.spec.ts:21": "_sheet-below-floor", "at-rest.ts:23": "--detent-t",
 "tool/sheet/SheetHost.vue:154": "'right'", "tool/sheet/SheetHost.vue:163": "containWheel", "DrawerHead.vue:189": "emit('grip')", "preview/SheetHost.vue:231": "containWheel", "preview/SheetHost.vue:242": "containWheel", "grades-controls.css:442": "sheet-content-region", "grades-controls.css:438": "z-index",
 "VersionHistoryDrawer.vue:6": 'side="right"', "ConsoleRail.vue:84": 'side="left"',
 "ControlsPaneWrapper.vue:672": '"right"', "useStageReserve.ts:46": '"right"', "useStageReserve.ts:61": '"right"', "useStageReserve.ts:65": "minBlockSize", "useStageReserve.ts:143": "minBlockSize", "useStageReserve.ts:86": "data-dragging", "live-session-mobile.mjs:289": "--detent-t",
 "PickerDrawer.vue:95": "'right'", "Leaf.vue:70": "side: 'bottom'",
 "src/App.vue:108": "'right'", "ItemSheet.vue:87": "'right'", "FeedSheet.vue:26": "'right'", "SendsDrawer.vue:108": 'side="right"', "F0/App.vue:332": "'right'", "F1/App.vue:795": "'right'", "F5/App.vue:576": "'right'", "RecordSheet.vue:26": "'right'", "M/App.vue:960": "'right'", "Page.vue:1132": "'right'", "Specimen.vue:619": "'right'", "ItemSheet.vue:163": 'data-side="right"', "PopupHost.vue:62": "function fitSheet",
 "sheet.ts:389": 'side: "bottom"', "sheet.ts:226": "closeAsked", "sheet.ts:92": "ladderOf", "sheet.ts:214": "getBoundingClientRect().height", "sheet.css:84": "bottom",
 "ResultDetailSheet.vue:27": 'side="right"', "DashboardMapControls.vue:39": "detents",
 "useSheetGesture.ts:17": "this file goes", "useSheetGesture.ts:66": "preventDefault", "src/App.vue:37": "useSheetGesture", "src/App.vue:134": "useSheetGesture", "src/App.vue:542": "phone-sheet", "src/App.vue:239": 'side="left"', "src/App.vue:266": 'side="right"', "src/App.vue:130": "useOcclusion"}
bad = seen = 0
for part in re.split(r"^## ", (here.parent / "SITES.md").read_text(), flags=re.M)[1:]:
    site, body = part.split("\n", 1); r, ref = repo[site]; path = None
    for path_, line in re.findall(r"`([\w@./-]+\.\w+)?:(\d+)`", body):
        path = path_ or path; seen += 1
        src = subprocess.run(["git", "-C", P / r, "show", f"{ref}:{path}"], capture_output=True, text=True).stdout.split("\n")
        text = src[int(line) - 1].strip() if len(src) >= int(line) else ""
        key = max((k for k in want if f"{path}:{line}".endswith(k)), key=len, default=None)
        if not key or want[key] not in text: bad += 1; print("WRONG", site, f"{path}:{line}", "|", text[:120], "| wants", want.get(key))
for p in set(re.findall(r"`(tests/unit/sheet-gesture\.spec\.ts)`", (here.parent / "SITES.md").read_text())):
    seen += 1; bad += subprocess.run(["git", "-C", P / "parkway", "cat-file", "-e", f"npig/v3:{p}"]).returncode != 0
t = subprocess.run(["git", "-C", P / "gaggle", "show", "tranche-c:dashboard/src/views/gaggle/SendsDrawer.vue"], capture_output=True, text=True).stdout.split("\n")[107]; bad += 'side="right"' not in t
print(f"{seen} places, {bad} wrong"); sys.exit(bool(bad))
