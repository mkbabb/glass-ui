# Lists every CSS rule in a site's sources whose selector names a glass slider part and whose
# body sets transition or translate. Read-only: git grep and git show at the given ref.
import re, subprocess, sys
repo, ref, *paths = sys.argv[1:]
files = subprocess.run(["git", "-C", repo, "grep", "-l", "-E", r"slider-(thumb|range|lane|knob|readout|track)|glass-slider", ref, "--", *paths],
                       capture_output=True, text=True).stdout.split()
for f in files:
    path = f.split(":", 1)[1]
    if re.search(r"\.md$|docs/|bench/|corpus|dist/|test", path): continue
    src = subprocess.run(["git", "-C", repo, "show", f"{ref}:{path}"], capture_output=True, text=True).stdout
    for m in re.finditer(r"([^{}]*)\{([^{}]*)\}", src):
        sel, body = m.group(1), m.group(2)
        if re.search(r"slider-(thumb|range|lane|knob|readout)|glass-slider", sel) and re.search(r"\b(transition|translate)\b", body):
            line = src[: m.start(2)].count("\n") + 1
            print(f"{path}:{line}: {' '.join(sel.split())[-140:]} {{ {' '.join(body.split())[:200]} }}")
