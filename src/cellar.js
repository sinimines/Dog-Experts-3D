/* Floor −2, under the gym: the owner's own scene, the folder basement/ exactly as it is in An-eck/Christmas (aceb8cd): its page, script and four tracks. Nothing in it is to be changed.
   The way there is the hatch behind the monstera (hatch.js): its lid opens, red light comes from below, then the page of the scene takes the whole screen; the game waits meanwhile.
   Over the scene's own «↑ Нагору» lies a button of ours without a look: it leads back to the hatch, and so does Esc. */
import * as THREE from 'three';
import { hush } from './audio.js';
const PAGE = 'basement/index.html';
export class Cellar {
  constructor(C, w, h, left) {
    this.C = C; this.left = left; const el = this.el = document.createElement('div'); el.id = 'cellar'; el.className = 'hide'; el.innerHTML = '<div class="stage"><button class="up" type="button" title="Нагору">↑ Нагору</button></div>'; document.body.append(el); el.querySelector('.up').addEventListener('click', () => this.close());
    /* what is seen in the hole */
    this.peek = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: '#6a0c18' })); this.peek.visible = false; this.peek.noShadow = true;
    /* while the scene is on, the keys of the game are asleep */
    this.key = e => { if (!this.full || e.metaKey || e.ctrlKey) return; e.stopImmediatePropagation(); if (e.code === 'Escape' && !e.repeat) this.close(); }; addEventListener('keydown', this.key, true);
  }
  /* the lid begins to open */
  come() { this.peek.visible = true; }
  open() {
    if (this.full) return; this.C.guests.close(); this.full = true; this.C.pause(true); hush(true);
    const f = this.page = document.createElement('iframe'); f.title = 'Підвал'; f.allow = 'autoplay'; f.src = PAGE;
    f.addEventListener('load', () => { try { f.contentWindow.addEventListener('keydown', this.key, true); } catch { /* opened as a file: the keys inside belong to the scene, the button still works */ } f.focus(); });
    this.el.prepend(f); this.el.classList.remove('hide');
  }
  close() { if (!this.full) return; this.full = false; this.page.remove(); this.page = null; this.el.classList.add('hide'); hush(false); this.C.pause(false); this.left(); }
  gone() { this.peek.visible = false; }
}
