def sub(p,pairs):
    t=open(p).read()
    for a,b in pairs:
        assert t.count(a)==1,(p,t.count(a),a[:90])
        t=t.replace(a,b)
    open(p,'w').write(t)
sub('vite.dark-stamp.ts',[('''            // After the stylesheet links: the probe waits on the GPU process, and nothing
            // it decides is read before a plate paints.''','''            // Last in the body: the probe waits on the GPU process, and the boot shell above
            // it has no glass to decide. The app's script runs after it, so no plate paints
            // before the mark.''')])
sub('index.html',[('''        <div id="app"></div>
''','''        <!-- What paints before any script or stylesheet arrives: the shell's own frame,
             the rail, the pager and a page of placeholder lines, on the ground colour
             vite.dark-stamp.ts sets. Vue's mount replaces it. The numbers are the shell's
             (demo/shell/dock-nav.css) and the colours are the light and dark plate and
             ink of the tokens, written out because no token is loaded yet. -->
        <div id="app">
            <style>
                .boot {
                    --boot-plate: hsl(30 85% 97% / 0.89);
                    --boot-ink: hsl(24 10% 10% / 0.08);
                    position: fixed;
                    inset: 0;
                }
                .dark .boot {
                    --boot-plate: oklch(0.17 0.03 70 / 0.5);
                    --boot-ink: hsl(36 14% 90% / 0.1);
                }
                .boot i {
                    position: absolute;
                    border-radius: 12px;
                    background: var(--boot-ink);
                }
                .boot .boot-rail,
                .boot .boot-pager {
                    border-radius: 32px;
                    background: var(--boot-plate);
                }
                .boot-rail {
                    display: none;
                    inset: 16px auto 16px 8px;
                    width: 64px;
                }
                .boot-pager {
                    bottom: 12px;
                    left: 50%;
                    width: min(300px, 80%);
                    height: 60px;
                    translate: -50%;
                }
                .boot-page {
                    position: absolute;
                    inset: 20px 16px auto;
                    height: 420px;
                }
                @media (width > 48rem) and (orientation: landscape) {
                    .boot .boot-rail {
                        display: block;
                    }
                    .boot-page {
                        inset-inline: 100px 20px;
                    }
                }
            </style>
            <div class="boot" aria-hidden="true">
                <i class="boot-rail"></i>
                <div class="boot-page">
                    <i style="inset: 0 auto auto 0; width: 45%; height: 36px"></i>
                    <i style="inset: 52px auto auto 0; width: 75%; height: 16px"></i>
                    <i style="inset: 92px 0 auto 0; height: 320px"></i>
                </div>
                <i class="boot-pager"></i>
            </div>
        </div>
''')])
sub('demo/vite.demo-dist.config.ts',[
('''// Cloudflare Pages reads `_headers`''','''// The built page's one stylesheet goes after the boot shell instead of in the head. A
// stylesheet holds back only what follows it, so the shell in `#app` paints on the first
// response, and the app's module script still waits for the styles.
function stylesAfterBootShell(): Plugin {
    return {
        name: "glass-ui:styles-after-boot-shell",
        apply: "build",
        transformIndexHtml: {
            order: "post",
            handler(html) {
                const links = html.match(/\\s*<link rel="stylesheet"[^>]*>/g) ?? [];
                const entry = '<script type="module"';
                const bare = links.reduce((page, link) => page.replace(link, ""), html);
                const end = bare.lastIndexOf("<script>");
                if (links.length === 0 || end < 0 || !bare.includes(entry)) {
                    throw new Error("the built index.html has no stylesheet, probe or entry");
                }
                return bare.slice(0, end) + links.join("").trim() + "\\n" + bare.slice(end);
            },
        },
    };
}

// Cloudflare Pages reads `_headers`'''),
('''        normalizeDemoCssAssets(),
        pagesHeaders(),''','''        normalizeDemoCssAssets(),
        stylesAfterBootShell(),
        pagesHeaders(),'''),
])
sub('demo/main.ts',[
('import { router } from "./router";','import { confirmGlassPower } from "@glass/composables/dark/glassPowerSyncScript";\nimport { router } from "./router";'),
('    void router.isReady().then(() => app.mount("#app"));','''    void router.isReady().then(() => {
        app.mount("#app");
        void confirmGlassPower();
    });'''),
])
sub('package.json',[('''        "prepare": "npm run build",''','''        "perf:count": "node scripts/perf/count.mjs",
        "prepare": "npm run build",''')])
