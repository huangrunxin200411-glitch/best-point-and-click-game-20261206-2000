// Game state: one object, reset by newGame(). Flags record what the keeper
// has done, so Old Silas can remember it and the puzzles can gate on it.

export function newGame() {
  return {
    room: 'quarters',
    tide: 'low', // 'low' | 'high'
    inventory: [], // item ids, in pickup order
    selected: null, // selected inventory item id, or null
    flags: {
      logbookRead: false,
      silasSeen: false,
      silasGreeted: false,
      logReadBeforeFlood: null, // true/false, set when the cellar floods
      cellarFlooded: false,
      carvingAligned: false,
      brassKeyTaken: false,
      hatchUnjammed: false,
      hatchUnlocked: false,
      crankTaken: false,
      sluiceOpen: false,
      boatFloated: false,
      burnerLit: false,
      matchesTaken: false,
      oarsTaken: false,
      chainTaken: false,
      won: false,
    },
    dialogue: null, // { speaker, text } shown in the dialogue box
    tideModal: false, // the Tide Clock face is open
    tideHand: 0, // modal hand angle, -1 (low) .. +1 (high)
    message: '', // short narrator line under the scene
    messageAt: 0, // timestamp the message was set
    hover: null, // hotspot id under the cursor
    pulse: 0, // animation clock for hotspot glow
  };
}

// Silas appears when the tide is HIGH and the logbook has been read.
export function silasPresent(state) {
  return state.flags.logbookRead && state.tide === 'high' && !state.flags.won;
}

// After the win, Silas stands by the lit lens.
export function silasAtLantern(state) {
  return state.flags.won;
}
