// Dialogue: what the keeper hears. Old Silas remembers whether the logbook
// was read before or after the cellar flooded, and his tone changes with it.

import { SILAS, LOGBOOK_ENTRY } from './config.js';

export function showDialogue(state, speaker, text) {
  state.dialogue = { speaker, text };
}

export function clearDialogue(state) {
  state.dialogue = null;
}

// Silas's greeting when he first appears: the line the game is built around.
export function silasGreeting(state) {
  if (!state.flags.silasGreeted) {
    state.flags.silasGreeted = true;
    return SILAS.firstLine;
  }
  return silasToneLine(state);
}

// After the cellar floods, his tone depends on what the keeper did first.
export function silasToneLine(state) {
  if (!state.flags.cellarFlooded) return SILAS.firstLine;
  if (state.flags.logReadBeforeFlood === true) return SILAS.sorrowful;
  return SILAS.warning;
}

export function logbookText() {
  return LOGBOOK_ENTRY;
}
