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
const letters = new Set('.;,:#+srf~=wmLTPOWMCABD1234567890GSajonxbuyh$^FHK%izdpgv');
let old = {}; try { vm.runInNewContext(fs.readFileSync(path.join(dir, 'index.js'), 'utf8'), { WORLD: w => { old = w.regions; } }); } catch { }
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const stamp = f => { try { const t = execSync(`git log -1 --format=%ct -- "world/${f}"`, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); if (t) return +t; } catch { } return Math.floor(fs.statSync(path.join(dir, f)).mtimeMs / 1000); };

const regions = {}; let bad = 0; const oops = (f, m) => { console.error(`${f}: ${m}`); bad++; };
for (const f of fs.readdirSync(dir).filter(f => /^r_-?\d+_-?\d+\.js$/.test(f)).sort()) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8'), [, x, y] = f.match(/^r_(-?\d+)_(-?\d+)\.js$/); let key, d;
  try { vm.runInNewContext(src, { REGION: (k, v) => { key = k; d = v; } }); } catch (e) { oops(f, 'does not parse: ' + e.message); continue; }
  if (key !== `${x},${y}`) { oops(f, `says it is ${key}, but the file name says ${x},${y}`); continue; }
  if (d.rows.length !== 48) oops(f, `has ${d.rows.length} rows, needs 48`);
  d.rows.forEach((r, i) => { if (r.length !== 48) oops(f, `row ${i} has ${r.length} letters, needs 48`); for (const c of new Set(r)) if (!letters.has(c)) oops(f, `row ${i} has an unknown letter "${c}"`); });
  const has = new Set(); for (const c of d.rows.join('')) if (KIND[c]) has.add(KIND[c]); if (d.cross) has.add('cross');
  const pads = [], npc = {}, who = {}; for (const t of d.things || []) { if (t.t === 'house' && t.shop) has.add('shop:' + t.shop); if (['smelter', 'anvil', 'stove', 'bench', 'rocket', 'board', 'dock'].includes(t.t)) has.add('at:' + t.t); if (t.t === 'chest') has.add('shop:bank'); if (t.t === 'shaft' || t.t === 'rail') has.add('at:' + t.t); if (t.t === 'heli' || t.t === 'strip') { const k = t.t === 'heli' ? 'heli' : 'plane'; has.add('pad:' + k); pads.push({ x: x * 48 + t.x, y: y * 48 + t.y, k }); } if (t.t === 'npc') { npc[t.id] = [x * 48 + t.x, y * 48 + t.y, t.n]; who[t.id] = { l: t.look, ...(t.fr ? { b: t.fr.bd, v: t.fr.loves } : {}) }; if (t.fr && t.fr.bd && !/^\d\d-\d\d$/.test(t.fr.bd)) oops(f, `the birthday of ${t.id} should look like 03-14`); } if (t.open && t.t === 'house') has.add('open:' + t.open); }
  const cl = (d.clients || []).map(c => { const seen = new Set(), q = [[c.x, c.y]]; while (q.length) { const [a, b] = q.pop(), k = a + ',' + b; if (seen.has(k) || (d.rows[b] || '')[a] !== ',') continue; seen.add(k); q.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); } if (!seen.size) oops(f, `client "${c.id}" is not on a lawn`); return { id: c.id, n: c.n, x: x * 48 + c.x, y: y * 48 + c.y, t: seen.size, ...(c.need ? { need: c.need } : {}), say: c.say }; });
  const lots = Object.fromEntries((d.things || []).filter(t => t.t === 'lot').map(t => [t.who, [x * 48 + t.x, y * 48 + t.y]]));
  const dk = (d.things || []).filter(t => t.t === 'dock').map(t => ({ n: t.n, x: x * 48 + t.wx, y: y * 48 + t.wy })), rc = (d.courses || []).map(c => ({ id: c.id, n: c.n, lv: c.lv, mul: c.mul, len: c.len, x: c.line[0][0], y: c.line[0][1] }));
  const mn = (d.things || []).filter(t => t.t === 'shaft').map(t => ({ id: t.id, x: x * 48 + t.x, y: y * 48 + t.y }));
  const rl = (d.things || []).filter(t => t.t === 'rail').map(t => [x * 48 + t.x + 1, y * 48 + t.y + 1])[0], dz = (d.drops || []).map(([n, a, b, k]) => { const c = d.rows[b] && d.rows[b][a]; if (!c || (k === 'sea') !== (c === '~' || c === '%')) oops(f, `landing zone "${n}" is not on ${k === 'sea' ? 'water' : 'land'}`); return [n, x * 48 + a, y * 48 + b, ...(k ? [k] : [])]; });
  const sp = (d.things || []).filter(t => t.t === 'spot').map(t => ({ id: t.id, x: x * 48 + t.x + (t.w || 1) / 2, y: y * 48 + t.y + (t.h || 1) })); for (const s of sp) has.add('spot:' + s.id); if (d.bugs) has.add('bugs'); if (d.pan) has.add('pan');
  const cr = d.cross && { id: d.cross.id || 'highway', n: d.cross.name || 'Highway and river', mul: d.cross.mul || 1, par: d.cross.par || 8, prize: d.cross.prize || 'blue_ribbon', tip: d.cross.tip, x: x * 48 + (((d.lanes || [])[0] || { x0: 20 }).x0 + ((d.lanes || [])[0] || { x1: 28 }).x1 >> 1), y: y * 48 + d.cross.s }; if (d.cross) for (const l of d.lanes || []) if (l.y <= d.cross.n || l.y >= d.cross.s) oops(f, `lane at row ${l.y} is outside the crossing`);
  const ms = (d.missions || []).map(m => { if (!npc[m.giver]) oops(f, `mission "${m.id}" is given by "${m.giver}", who does not live here`); return [m.id, m.name, m.giver, m.h || .5, m.hearts || 0, m.after || 0, m.lv || 0]; }), fg = Object.values(d.forage || {}).flat().map(n => n.toLowerCase().replace(/[^a-z0-9]+/g, '_'));
  const h = hash(src); // v = unix second of the last real change; unchanged files keep their old stamp
  regions[key] = { v: old[key] && old[key].h === h ? old[key].v : stamp(f), h, n: d.name, c: d.c, has: [...has].sort(), pads, npc, ...(cl.length ? { cl } : {}), ...(Object.keys(lots).length ? { lots } : {}), ...(dk.length ? { dk } : {}), ...(rc.length ? { rc } : {}), ...(cr ? { cr } : {}), ...(mn.length ? { mn } : {}), ...(sp.length ? { sp } : {}), ...(d.bugs ? { bg: d.bugs } : {}), ...(dz.length ? { dz } : {}), ...(rl ? { rl } : {}), ...(Object.keys(who).length ? { who } : {}), ...(ms.length ? { ms } : {}), ...(fg.length ? { fg } : {}), ...(d.fish ? { fw: d.fish } : {}), ...(d.crowd !== undefined ? { cw: d.crowd } : {}), ...(d.fest ? { ft: [x * 48 + d.fest[0], y * 48 + d.fest[1]] } : {}) };
}
{ const mi = {}, pe = {}; for (const [k, r] of Object.entries(regions)) { const f = `r_${k.replace(',', '_')}.js`; for (const [id] of r.ms || []) { if (mi[id]) oops(f, `mission "${id}" has the same id as one in ${mi[id]}. Give it another`); mi[id] = f; } for (const id in r.npc || {}) { if (pe[id]) oops(f, `person "${id}" has the same id as one in ${pe[id]}. Give them another`); pe[id] = f; } } } // two with one id would silently replace each other
if (bad) { console.error(`${bad} problem(s). index.js was not changed.`); process.exit(1); }
fs.writeFileSync(path.join(dir, 'index.js'), `// Made by tools/build-index.mjs. Do not edit by hand.\nWORLD({ regions: {\n${Object.entries(regions).map(([k, r]) => `  ${JSON.stringify(k)}: ${JSON.stringify(r)}`).join(',\n')}\n} });\n`);
console.log(`Indexed ${Object.keys(regions).length} places.`);
