/* Furniture and things from real models: light meshes, painted with the game's own materials and lit by the room's probes. */
import * as THREE from 'three';
import { mat, fabric, LITMAT } from './mesh.js';
import DATA from './models-data.js';
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const wood = c => mat(c, .45, { kind: 'woodx', scale: 8 }), paint = (c, r = .4) => mat(c, r), metal = c => mat(c, .3, { metal: .8 });
const STYLE = {                                              // one material per group, dark → light
  mid_century_lounge_chair: () => [fabric('#2f8258', 1.4), wood('#b9824f'), metal('#c9bfd6')],
  Ottoman_01: () => [fabric('#2f6d78', 1.4), fabric('#3f8893', 1.4)],
  throw_pillows_01: () => [fabric('#7a4f8e', 1.6), fabric('#e58ba3', 1.6), fabric('#f4e8d2', 1.6)],
  potted_plant_04: () => [paint('#2f6b4a', .6), paint('#55a06a', .6), paint('#d98c6a', .7), paint('#f0dcc4', .5)],
  boombox: () => [paint('#2d2740', .5), paint('#7d5fa6'), paint('#a988cf'), metal('#e3dcef')],
  cassette_player: () => [paint('#2d2740', .5), paint('#3f6f7c'), paint('#e8965a'), paint('#f0e6d6')],
  Ukulele_01: () => [wood('#4a2c1c'), wood('#96653f'), wood('#e0b276')],
  tea_set_01: () => [paint('#8fc4c8', .25), paint('#f6efe4', .2)],
};
/* size: the longest side in game units; the model stands on its own z = 0 */
export function model(name, size) {
  const d = DATA[name], P = new Int16Array(bytes(d.p).buffer), N = new Int8Array(bytes(d.n).buffer), G = bytes(d.g), I = new Uint16Array(bytes(d.i).buffer), m = STYLE[name]();
  const g = new THREE.BufferGeometry(), k = size / 32000;
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(P, v => v * k), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(N, v => v / 127), 3));
  g.setAttribute('mi', new THREE.BufferAttribute(Float32Array.from(G, v => m[v]), 1));
  g.setIndex(new THREE.BufferAttribute(I, 1));
  return new THREE.Mesh(g, LITMAT);
}
