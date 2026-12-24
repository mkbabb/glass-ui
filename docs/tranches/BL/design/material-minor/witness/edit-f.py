import json
def sub(p,pairs):
    t=open(p).read()
    for a,b in pairs:
        assert t.count(a)==1,(p,t.count(a),a[:90])
        t=t.replace(a,b)
    open(p,'w').write(t)
sub('src/styles/glass/veil.css',[('''than `--glass-plate-ceiling` (tokens/dark-arm.css, 0.215: OKLab L 0.40 at
   most, on a saturated ground, and 0.34 on white): with''','''than `--glass-plate-ceiling` (tokens/dark-arm.css, 0.215: OKLab L 0.40 at most, on a
   saturated ground, and 0.34 on white): with''')])
sub('demo/main.ts',[
('''const app = createApp(App_).use(router);''','''// The built page links its stylesheet after the boot shell, so the shell paints first
// (demo/vite.demo-dist.config.ts). A route's own stylesheet is added to the head and has to
// come after this one, so it moves there before the router starts. The browser reads it
// again from its cache; the boot shell, which has its own styles, stands meanwhile.
const styles = document.querySelector('body > link[rel="stylesheet"]');
const styled = new Promise<void>((resolve) => {
    if (!styles) return resolve();
    styles.addEventListener("load", () => resolve(), { once: true });
    styles.addEventListener("error", () => resolve(), { once: true });
    document.head.append(styles);
});

const app = createApp(App_).use(router);'''),
('''    void router.isReady().then(() => {''','''    void Promise.all([router.isReady(), styled]).then(() => {'''),
('''    await router.isReady();
    appInstance.mount("#app");''','''    await Promise.all([router.isReady(), styled]);
    appInstance.mount("#app");'''),
])
p='scripts/perf/budget.json'; d=json.load(open(p)); d['routes'][-1]['steps']=["Escape","On"]; json.dump(d,open(p,'w'))
