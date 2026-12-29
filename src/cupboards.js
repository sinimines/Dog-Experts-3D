/* The cupboards and drawers of the kitchen: they open, and there is something in every one. */
export class Cupboards {
  constructor(K) { this.K = K; this.C = K.C; }
  /* the vegetable crate: opens its door for a while; returns the point where vegetables are taken */
  veg() { return null; }
  tick(dt) { }
}
