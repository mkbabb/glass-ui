// one page that draws for 6 s; `leave` ends without closing, as a script that crashes does
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const [, , engine, how] = process.argv;
const b = await pw[engine].launch();
try {
  const p = await b.newPage();
  await p.setContent("<canvas width=800 height=600></canvas><script>const c=document.querySelector('canvas').getContext('2d');(function f(t){for(let i=0;i<400;i++){c.fillStyle=`hsl(${(t/9+i)%360} 80% 50%)`;c.fillRect((i*37+t/5)%800,(i*53)%600,40,40)}requestAnimationFrame(f)})(0)</script>");
  await p.waitForTimeout(6000);
  console.log(await p.evaluate(() => navigator.userAgent.split(" ").pop()));
  if (how === "leave") process.kill(process.pid, "SIGKILL");
} finally { await b.close(); }
