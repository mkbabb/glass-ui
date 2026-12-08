# eager.py <dist-demo>: the demo's eager graph (modulepreloads and the entry), each file's size.
import re, os, sys
D = sys.argv[1]
html = open(D + "/index.html").read()
hrefs = re.findall(r'<link rel="modulepreload"[^>]*href="([^"]+)"', html) + re.findall(r'<script type="module"[^>]*src="([^"]+)"', html)
for h in hrefs:
    print(os.path.getsize(D + "/" + h.lstrip("/")), re.sub(r"-[A-Za-z0-9_-]{8}(?=\.js$)", "", h))
