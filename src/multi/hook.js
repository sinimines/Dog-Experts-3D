/* The only thing the ordinary game knows about playing together: an empty box of hooks. Every use stands behind MULTI, which is false when game.js is built,
   so the ordinary game has none of it. In razom.js the box is filled by main.js. */
export const MP = {
  ready() { },                   // the house is built: gets the game's own objects
  tick() { },                    // every frame, before people move
  left() { },                    // the player is back on the porch
  key: () => false,              // a key was pressed; true = it was ours
  gone: () => false,             // is this person of the house played by somebody (then the computer one is not called)
  sits: () => false,             // does another player sit on this place
  belt: () => 0,                 // how fast another player runs on treadmill i
  chair: () => false,            // does another player sit on poker chair i
  smoke() { },                   // I have just sat down at the hookah
  music() { },                   // I switched the music on (kind, source) or off (null) by hand: the room has one music (tune.js)
  note() { },                    // I struck a key of the piano (key, loudness): the others hear it (tune.js)
  lights() { },                  // my own lights went out (false) or came back: meanwhile the room's old music is not for me
  /* the house in common (share.js) */
  ghost: null,                   // the other player whose action is being repeated here: no toasts, no sitting down, sounds from where they stand
  keep: f => f,                  // a timer set during such a repeat stays a repeat
  act: (h, k, a) => a[1](),      // E, F or R on something: do it, and tell the others
  yes: () => false,              // Y or N while an invitation is on the screen
  kart: null,                    // the racing cabinet for two (kart.js)
  /* what the person one plays does in the house (acts.js) */
  roll: false,                   // I am on skates
  view() { },                    // the camera, after it has been placed
  skates: () => null,            // E on the skates
  pet: () => null,               // E and F on a pet
  gear: () => null,              // E on a leash or an overall in the wardrobe
  cat: () => false,              // the cat is wanted on the sofa
  soft: () => false,             // my own dog lets me by
  dog: () => false,              // a dog walked by a player: true = it has been moved
  yard: () => false,             // the same outside
  led() { },                     // a dog that another player leads on the playground
  leads: () => undefined,        // E and F on it
  hand: () => null,              // the right hand of that player
  outside: () => undefined,      // E and F on it there
  hold: () => null,              // where my hand with the leash is
  hid: () => false,              // and has the computer one already left the room
};
