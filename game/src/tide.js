// The Tide Clock: the game's signature mechanic. The wall clock's hand
// drags between LOW and HIGH; setting the tide reshapes the lighthouse.
// Low tide exposes the cellar and beaches the rowboat; high tide floods
// the basin and floats it. The jammed service hatch only eases at low tide.

import { silasPresent } from './state.js';

export function setTide(state, tide, say) {
  if (state.tide === tide) {
    say(`The tide is already ${tide}.`);
    return false;
  }
  state.tide = tide;
  state.tideModal = false;
  if (tide === 'high') {
    say('The Tide Clock chimes. Somewhere below, the sea comes in.');
  } else {
    say('The Tide Clock chimes. The sea draws back, and the stones breathe.');
  }
  // The ghost walks when the tide is high and his log has been read.
  if (silasPresent(state) && !state.flags.silasSeen) {
    state.flags.silasSeen = true;
  }
  return true;
}

// What the tide does to each room, for the renderer and the puzzles.
export function tideEffects(state) {
  return {
    cellarFlooded: state.flags.cellarFlooded,
    boatFloats: state.tide === 'high' && state.flags.sluiceOpen,
    hatchEases: state.tide === 'low',
  };
}
