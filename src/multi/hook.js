/* The only thing the ordinary game knows about playing together: an empty box of hooks. Every use stands behind MULTI, which is false when game.js is built,
   so the ordinary game has none of it. In razom.js the box is filled by main.js. */
export const MP = {
  ready() { },                   // the house is built: gets the game's own objects
  tick() { },                    // every frame, before people move
  left() { },                    // the player is back on the porch
  key: () => false,              // a key was pressed; true = it was ours
  gone: () => false,             // is this person of the house played by somebody (then the computer one is not called)
  sits: () => false,             // does another player sit on this place
  hid: () => false,              // and has the computer one already left the room
};
