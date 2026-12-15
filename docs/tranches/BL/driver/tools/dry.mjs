// Dry-run a workflow driver: stub agent() and report the call count and return value.
import fs from 'node:fs'
const src = fs.readFileSync(process.argv[2], 'utf8').replace(/^export const meta/m, 'const meta')
let n = 0
const agent = async (p, o) => { n++; if (n === 1) console.log('PROMPT1', p.length, p.slice(0, 120)); return o.label.includes('critic') ? { model_id: 'x', verdict: 'clean', blocking: [], summary: 's' } : { model_id: 'x', summary: 's', measured: true } }
const f = new Function('agent', 'args', 'log', 'phase', 'return (async () => {' + src + '})()')
const r = await f(agent, {}, () => {}, () => {})
console.log(JSON.stringify(r).slice(0, 300), 'calls', n)
