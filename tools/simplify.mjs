/* Fewer triangles in the rooms that Blender wrote, with the same look: points that lie on a flat or evenly curved, evenly lit piece go away.
   Works on finished files, so nothing has to be baked again. A second run changes almost nothing.
   Once: npm install --no-save --legacy-peer-deps meshoptimizer;  then: node tools/simplify.mjs            (all rooms, in place) */
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { MeshoptSimplifier as S } from 'meshoptimizer';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), at = f => path.join(ROOT, f);
const ERR = .2;                                                                         // how far a surface may move; a person is 32 tall, so this is about 1 cm
const FILES = [['ROOMFPS', ['room-data-1.js', 'room-data-2.js', 'room-data-3.js']], ['KITCHENFPS', ['room-data-4.js']], ['FLOOR2FPS', ['room-data-5.js']], ['GYMFPS', ['room-data-6.js']], ['BATHFPS', ['bath-data.js']]];
const KEEP = new Set(['rug']);                                                          // bends by itself (rug.js), needs its points
await S.ready; S.useExperimentalFeatures = true;
let was = 0, now = 0;
for (const [name, files] of FILES) {
  const window = {}; for (const f of files) new Function('window', fs.readFileSync(at(f), 'utf8'))(window); const R = window[name], head = fs.readFileSync(at(files[0]), 'utf8').split('\n')[0], buf = zlib.inflateSync(Buffer.from(R.bin, 'base64')), out = []; let p = 0, a0 = 0, a1 = 0;
  for (const n of R.nodes) {
    const { v, i, lo, sc } = n, B = buf.subarray(p, p + 19 * v), J = buf.subarray(p + 19 * v, p + 19 * v + 4 * i); p += 19 * v + 4 * i; const ix = new Uint32Array(i); let run = 0; for (let q = 0; q < i; q++) { run += J[q] | J[i + q] << 8 | J[2 * i + q] << 16 | J[3 * i + q] << 24; ix[q] = run; }
    const shell = n.n.endsWith('shell'), pos = new Float32Array(v * 3), K = shell ? 5 : 11, at = new Float32Array(v * K); for (let q = 0; q < v; q++) { for (let c = 0; c < 3; c++) { pos[q * 3 + c] = lo[c] + (B[c * 2 * v + q] | B[(c * 2 + 1) * v + q] << 8) / 65535 * sc[c]; at[q * K + c] = (B[(6 + c) * v + q] << 24 >> 24) / 127; } if (shell) for (let c = 0; c < 2; c++) at[q * K + 3 + c] = (B[(11 + c * 2) * v + q] | B[(12 + c * 2) * v + q] << 8) / 65535; else for (let c = 0; c < 8; c++) at[q * K + 3 + c] = B[(11 + c) * v + q] / 255; }
    /* walls carry thin painted shapes, so they are treated more carefully */
    const W = shell ? [.24, .24, .24, 180, 180] : [.24, .24, .24, 1.7, 1.7, 1.7, 1.2, 1.2, 1.2, 1.2, 1.2]; let jx = ix;
    /* two kinds of surface (mi) that touch must not be mixed: they are simplified one after the other with the border between them held */
    if (!KEEP.has(n.n) && i > 300) { const kinds = new Map(); for (let q = 0; q < i; q += 3) { const m = B[9 * v + ix[q]] | B[10 * v + ix[q]] << 8; (kinds.get(m) || kinds.set(m, []).get(m)).push(ix[q], ix[q + 1], ix[q + 2]); } const parts = [];
      for (const L of kinds.values()) { const [r] = S.simplifyWithAttributes(new Uint32Array(L), pos, 3, at, K, W, null, 0, shell ? .04 : ERR, kinds.size > 1 && L.length < 60 ? ['ErrorAbsolute', 'LockBorder'] : ['ErrorAbsolute']); parts.push(r); } jx = new Uint32Array(parts.reduce((a, b) => a + b.length, 0)); let o = 0; for (const r of parts) { jx.set(r, o); o += r.length; } }
    const map = new Int32Array(v).fill(-1), use = []; const nx = jx.map(q => map[q] < 0 ? (use.push(q), map[q] = use.length - 1) : map[q]), V = use.length, C = Buffer.alloc(19 * V); for (let c = 0; c < 19; c++) for (let q = 0; q < V; q++) C[c * V + q] = B[c * v + use[q]];
    const D = Buffer.alloc(4 * nx.length); let prev = 0; for (let q = 0; q < nx.length; q++) { const d = nx[q] - prev; prev = nx[q]; for (let c = 0; c < 4; c++) D[c * nx.length + q] = d >> 8 * c & 255; } out.push(C, D); n.v = V; n.i = nx.length; a0 += i / 3; a1 += nx.length / 3;
  }
  R.bin = zlib.deflateSync(Buffer.concat(out), { level: 9 }).toString('base64'); const bin = R.bin; R.bin = '@@'; const js = head + '\nwindow.' + name + '=' + JSON.stringify(R) + ';\n', [A, Z] = js.split('@@'), k = files.length, all = A.length + bin.length;
  if (k === 1) fs.writeFileSync(at(files[0]), A + bin + Z); else { const step = Math.ceil(all / k), first = Math.max(0, step - A.length); fs.writeFileSync(at(files[0]), A + bin.slice(0, first) + '"};\n'.replace('"}', Z.slice(0, Z.indexOf(';')))); for (let q = 1; q < k; q++) fs.writeFileSync(at(files[q]), `window.${name}.bin+="${bin.slice(first + (q - 1) * step, first + q * step)}";\n`); }
  console.log(name, Math.round(a0), '→', Math.round(a1), 'трикутників'); was += a0; now += a1;
}
console.log('разом', Math.round(was), '→', Math.round(now));
