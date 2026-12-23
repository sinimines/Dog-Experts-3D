/* New things for the room go here. Everything in this file is lit live, so nothing has to be re-baked in Blender.
   main room x: −130 … 130, y: 0 (window wall) … −285 (entrance); lounge x: 136 … 336, y: −95 … −285, z: 0 (floor) … 90 (ceiling). A person is about 32 tall. */
import * as THREE from 'three';
import { weave } from './mesh.js';
import { model } from './models.js';
export default function addItems({ scene, N, hit, solidDisc, say, sfx, moving }) {
  /* ---------- the same colours, but every piece in its own cloth or wood ---------- */
  const [VELVET, STRIPES, CHECK, BOUCLE] = [10, 11, 12, 13];
  const cloth = { sofa: [VELVET, 1], sofaarms: [VELVET, 1], cush0: [CHECK, 1.3], love: [BOUCLE, 1], pouf: [STRIPES, 1.6], curtain: [VELVET, 1], curtainR: [VELVET, 1], pch0: [VELVET, 1], pch1: [STRIPES, 1], pch2: [VELVET, 1], pch3: [STRIPES, 1], pch4: [VELVET, 1], pch5: [STRIPES, 1] };
  for (const n in N) { const hc = /^hc(\d)/.exec(n), c = hc ? [[STRIPES, 1.4], [CHECK, 1.4], [BOUCLE, 1], [VELVET, 1], [CHECK, 1]][+hc[1]] : cloth[n]; if (c) weave(N[n].geometry, c[0], c[1]); }
  for (const [n, tone] of [['bookcase', .72], ['nook', .8], ['desk', 1.14], ['bar', .82], ['barback', .9], ['ptable', 1.1]]) if (N[n]) weave(N[n].geometry, null, 1, tone, [3, 4, 5, 8, 9]);

  /* ---------- real models (polyhaven.com, CC0), lighter and in our colours ---------- */
  scene.updateMatrixWorld(true);
  const ray = new THREE.Raycaster(), down = new THREE.Vector3(0, 0, -1), solids = Object.values(N).filter(n => n.visible && n.name !== 'shell');
  const surface = (x, y, from = 45) => { ray.set(new THREE.Vector3(x, y, from), down); const h = ray.intersectObjects(solids, false)[0]; return h ? Math.max(0, h.point.z) : 0; };
  const put = (name, size, x, y, turn = 0, z = surface(x, y)) => { const m = model(name, size); m.name = name; m.position.set(x, y, z); m.rotation.z = turn; scene.add(moving(m)); return m; };
  const touch = (m, name, verb, act) => { m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), at = () => new THREE.Vector3((b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, b.max.z + 3);
    hit({ box: [b.min.x, b.max.x, b.min.y, b.max.y, b.min.z, b.max.z], name, e: [verb, () => { sfx.pop(); say('mod-' + name, act(), at); }] }); };
  const next = list => { let i = 0; return () => list[i++ % list.length]; };
  put('mid_century_lounge_chair', 36, -98, -42, .6, 1.1);   // in the reading corner, on its rug; measured so that Sonya's home seat (game.js, HOME.Ave) is on its cushion
  touch(put('boombox', 17, -104, -181, .7, 0), 'Бумбокс', 'послухати', next(['📻 Шшш… лоу-фай!', '📻 «З Новим роком!»'])); solidDisc(-104, -181, 8);
  const otto = put('Ottoman_01', 17, -108, -199, .2, 0); otto.userData.ottoman = true; touch(otto, 'Шкіряний пуф', 'поплескати', next(['Пуф! 💨', 'М’якенький'])); solidDisc(-108, -199, 9);
  touch(put('throw_pillows_01', 17, -61, -275, .1, 0), 'Подушки', 'збити', next(['Пух-пух! 🪶', 'Зручно!'])); solidDisc(-61, -275, 9);
  touch(put('potted_plant_04', 18, 122, -76), 'Сукулент', 'полити', next(['💧 Дякую!', '🌵 Не перелий']));
  touch(put('cassette_player', 7, 121, -179, -1.3), 'Касетник', 'натиснути play', next(['▶️ Клац!', '📼 Перемотую…']));
  const uke = put('Ukulele_01', 22, 124, -92, -1.57, 0); uke.rotation.y = .12; touch(uke, 'Укулеле', 'побриньчати', next(['🎵 Брінь-брінь', '🎶 Ля-ля-ля'])); solidDisc(124, -92, 5);
  solids.push(scene.children.find(m => m.userData.ottoman));
  touch(put('tea_set_01', 13, -108, -199, .5), 'Чайний сервіз', 'налити чаю', next(['🫖 Ромашковий', '☕ Ще горнятко?']));
}
