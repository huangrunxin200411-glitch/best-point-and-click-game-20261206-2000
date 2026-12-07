// Screenshot staging: put the game into a known state for each shot, so the
// screenshots show the game at its best. Every staged state is reachable
// by playing: the cover shows the Keeper's Quarters with the Tide Clock,
// the keeper, a dialogue line from Old Silas, and two objects in the strip.

import { SILAS } from './config.js';
import { addItem } from './inventory.js';
import { showDialogue } from './dialogue.js';

export function stageShot(state, shot) {
  const f = state.flags;
  if (shot === 'start') {
    // Cover: Quarters, tide HIGH, logbook read, Silas speaking, 2 items.
    state.room = 'quarters';
    state.tide = 'high';
    f.logbookRead = true;
    f.silasSeen = true;
    f.silasGreeted = true;
    f.matchesTaken = true;
    f.carvingAligned = true;
    f.brassKeyTaken = true;
    addItem(state, 'matches');
    addItem(state, 'brass-key');
    showDialogue(state, 'Old Silas', SILAS.firstLine);
    state.message = 'The Tide Clock chimes. Somewhere below, the sea comes in.';
    state.messageAt = Date.now();
  } else if (shot === 'play') {
    // Mid-game: the Cellar at high tide, the rowboat afloat, sluice open.
    state.room = 'cellar';
    state.tide = 'high';
    f.logbookRead = true;
    f.carvingAligned = true;
    f.brassKeyTaken = true;
    f.hatchUnjammed = true;
    f.hatchUnlocked = true;
    f.crankTaken = true;
    f.sluiceOpen = true;
    f.cellarFlooded = true;
    f.boatFloated = true;
    f.logReadBeforeFlood = true;
    f.oarsTaken = true;
    addItem(state, 'iron-crank');
    addItem(state, 'oars');
    state.message = 'You fit the crank and turn the sluice. The sea pours in — and the rowboat lifts off the shingle.';
    state.messageAt = Date.now();
  } else if (shot === 'end') {
    // The win: the Lantern Room, the lens lit, Silas by the light.
    state.room = 'lantern';
    state.tide = 'high';
    f.logbookRead = true;
    f.carvingAligned = true;
    f.brassKeyTaken = true;
    f.hatchUnjammed = true;
    f.hatchUnlocked = true;
    f.crankTaken = true;
    f.sluiceOpen = true;
    f.cellarFlooded = true;
    f.boatFloated = true;
    f.logReadBeforeFlood = true;
    f.burnerLit = true;
    f.won = true;
    f.oarsTaken = true;
    addItem(state, 'oars');
    addItem(state, 'brass-key');
    showDialogue(state, 'Old Silas', SILAS.winLine);
    state.message = 'The lens catches. Light pours out over the sea — the lamp is lit before dawn.';
    state.messageAt = Date.now();
  }
}
