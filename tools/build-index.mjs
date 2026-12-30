// Rebuilds world/index.js from the level files.
// GitHub runs this for you after every upload (see .github/workflows/deploy.yml).
// To run it yourself: node tools/build-index.mjs
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), dir = path.join(root, 'world');
const KIND = { T: 'tree:elm', P: 'tree:pine', O: 'tree:oak', W: 'tree:willow', M: 'tree:maple', C: 'tree:cherry', A: 'tree:palm', B: 'tree:bluegum', D: 'tree:goldleaf', 1: 'rock:copper', 2: 'rock:tin', 3: 'rock:iron', 4: 'rock:coal', 5: 'rock:silver', 6: 'rock:gold', 7: 'rock:cobalt', 8: 'rock:titanium', 9: 'rock:tungsten', 0: 'rock:starmetal', G: 'rock:gem', S: 'rock:stone', a: 'rock:salt', j: 'rock:jade', o: 'rock:obsidian', n: 'rock:sunstone', x: 'rock:meteor', b: 'forage:berries', u: 'forage:mushrooms', y: 'forage:flowers', h: 'forage:shells', $: 'dig:relic', '%': 'fish:', ',': 'lawn' };
const letters = new Set('.;,:#+srf~=wmLTPOWMCABD1234567890GSajonxbuyh$^FHK%i');
let old = {}; try { vm.runInNewContext(fs.readFileSync(path.join(dir, 'index.js'), 'utf8'), { WORLD: w => { old = w.regions; } }); } catch { }
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const stamp = f => { try { const t = execSync(`git log -1 --format=%ct -- "world/${f}"`, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); if (t) return +t; } catch { } return Math.floor(fs.statSync(path.join(dir, f)).mtimeMs / 1000); };

const regions = {}; let bad = 0; const oops = (f, m) => { console.error(`${f}: ${m}`); bad++; };
for (const f of fs.readdirSync(dir).filter(f => /^r_-?\d+_-?\d+\.js$/.test(f)).sort()) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8'), [, x, y] = f.match(/^r_(-?\d+)_(-?\d+)\.js$/); let key, d;
  try { vm.runInNewContext(src, { REGION: (k, v) => { key = k; d = v; } }); } catch (e) { oops(f, 'does not parse: ' + e.message); continue; }
  if (key !== `${x},${y}`) { oops(f, `says it is ${key}, but the file name says ${x},${y}`); continue; }
  if (d.rows.length !== 48) oops(f, `has ${d.rows.length} rows, needs 48`);
  d.rows.forEach((r, i) => { if (r.length !== 48) oops(f, `row ${i} has ${r.length} letters, needs 48`); for (const c of r) if (!letters.has(c)) oops(f, `row ${i} has an unknown letter "${c}"`); });
  const has = new Set(); for (const c of d.rows.join('')) if (KIND[c]) has.add(KIND[c]); if (d.cross) has.add('cross');
  const pads = [], npc = {}; for (const t of d.things || []) { if (t.t === 'house' && t.shop) has.add('shop:' + t.shop); if (['smelter', 'anvil', 'stove', 'bench', 'rocket', 'board'].includes(t.t)) has.add('at:' + t.t); if (t.t === 'chest') has.add('shop:bank'); if (t.t === 'heli' || t.t === 'strip') { const k = t.t === 'heli' ? 'heli' : 'plane'; has.add('pad:' + k); pads.push({ x: x * 48 + t.x, y: y * 48 + t.y, k }); } if (t.t === 'npc') npc[t.id] = [x * 48 + t.x, y * 48 + t.y]; }
  const h = hash(src); // v = unix second of the last real change; unchanged files keep their old stamp
  regions[key] = { v: old[key] && old[key].h === h ? old[key].v : stamp(f), h, n: d.name, c: d.c, has: [...has].sort(), pads, npc };
}
if (bad) { console.error(`${bad} problem(s). index.js was not changed.`); process.exit(1); }
fs.writeFileSync(path.join(dir, 'index.js'), `// Made by tools/build-index.mjs. Do not edit by hand.\nWORLD({ regions: {\n${Object.entries(regions).map(([k, r]) => `  ${JSON.stringify(k)}: ${JSON.stringify(r)}`).join(',\n')}\n} });\n`);
console.log(`Indexed ${Object.keys(regions).length} places.`);
