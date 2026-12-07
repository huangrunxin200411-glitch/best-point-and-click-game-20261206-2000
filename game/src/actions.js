// Hotspots and puzzle actions: what happens when the keeper clicks a thing,
// or uses a carried item on it. All six puzzles live here, in story order:
// 1 logbook + tide HIGH (ghost appears), 2 seagull + brass key,
// 3 tide LOW eases the hatch, 4 brass key unlocks it (iron crank inside),
// 5 tide HIGH + sluice floods the basin (rowboat floats),
// 6 matches on the burner light the lens — and the lamp is lit.

import { SILAS } from './config.js';
import { silasPresent } from './state.js';
import { addItem, hasItem, removeItem } from './inventory.js';
import { setTide } from './tide.js';
import { showDialogue, silasGreeting, silasToneLine, logbookText } from './dialogue.js';
import { sfx } from './audio.js';

function say(state, text) {
  state.message = text;
  state.messageAt = Date.now();
}

// Hotspots per room: id, label, circle (x, y, radius), and when it shows.
export function hotspotsFor(state) {
  const f = state.flags;
  const list = [];
  if (state.room === 'quarters') {
    list.push(
      { id: 'clock', label: 'Tide Clock', x: 1060, y: 190, r: 78 },
      { id: 'logbook', label: 'Logbook', x: 330, y: 440, r: 60 },
      { id: 'stove', label: 'Stove', x: 720, y: 460, r: 70 },
    );
    if (!f.matchesTaken) list.push({ id: 'matches', label: 'Matches', x: 170, y: 310, r: 42 });
    if (silasPresent(state)) list.push({ id: 'silas', label: 'Old Silas', x: 640, y: 400, r: 70 });
    list.push(
      { id: 'go-lantern', label: 'Up to the Lantern Room', x: 1180, y: 90, r: 46, nav: true },
      { id: 'go-stair', label: 'Down to the Winding Stair', x: 1180, y: 560, r: 46, nav: true },
    );
  } else if (state.room === 'lantern') {
    list.push(
      { id: 'lens', label: 'Fresnel Lens', x: 640, y: 290, r: 115 },
      { id: 'burner', label: 'Copper Burner', x: 640, y: 500, r: 55 },
      { id: 'carving', label: 'Seagull Carving', x: 180, y: 250, r: 55 },
      { id: 'go-quarters', label: 'Down to the Keeper’s Quarters', x: 1180, y: 560, r: 46, nav: true },
    );
    if (f.won) list.push({ id: 'silas', label: 'Old Silas', x: 920, y: 400, r: 70 });
  } else if (state.room === 'stair') {
    if (f.hatchUnlocked && !f.crankTaken) {
      list.push({ id: 'crank', label: 'Iron Crank', x: 640, y: 300, r: 60 });
    } else {
      list.push({ id: 'hatch', label: 'Service Hatch', x: 640, y: 300, r: 82 });
    }
    list.push(
      { id: 'rope', label: 'Looped Rope', x: 180, y: 420, r: 50 },
      { id: 'go-quarters', label: 'Up to the Keeper’s Quarters', x: 1180, y: 90, r: 46, nav: true },
      { id: 'go-cellar', label: 'Down to the Cellar', x: 1180, y: 560, r: 46, nav: true },
    );
  } else if (state.room === 'cellar') {
    list.push(
      { id: 'boat', label: 'Rowboat', x: 620, y: 430, r: 105 },
      { id: 'sluice', label: 'Sluice Valve', x: 960, y: 340, r: 55 },
      { id: 'winch', label: 'Winch', x: 1080, y: 470, r: 50 },
      { id: 'go-stair', label: 'Up to the Winding Stair', x: 1180, y: 90, r: 46, nav: true },
    );
    if (!f.oarsTaken) list.push({ id: 'oars', label: 'Oars', x: 170, y: 430, r: 50 });
    if (!f.chainTaken) list.push({ id: 'chain', label: 'Heavy Chain', x: 350, y: 510, r: 45 });
  }
  return list;
}

// Click a hotspot. Returns true when something happened.
export function activateHotspot(state, id) {
  const f = state.flags;
  const sel = state.selected;
  switch (id) {
    // ---- Keeper's Quarters ----
    case 'clock':
      state.tideModal = true;
      sfx.clock();
      say(state, 'The Tide Clock. Its hand drags the sea in and out.');
      return true;
    case 'logbook':
      if (!f.logbookRead) {
        f.logbookRead = true;
        sfx.pickup();
        showDialogue(state, 'Logbook', logbookText());
        say(state, 'The final entry. Silas wrote it the night he died.');
        if (state.tide === 'high') f.silasSeen = true;
      } else {
        showDialogue(state, 'Logbook', '“High water floats the boat. Low water eases the hatch. Light the lens before dawn.”');
      }
      return true;
    case 'matches':
      f.matchesTaken = true;
      addItem(state, 'matches');
      sfx.pickup();
      say(state, 'Taken: Matches. Dry, by some mercy.');
      return true;
    case 'stove':
      say(state, 'The stove ticks as it cools. The kettle is empty; the night is long.');
      return true;
    case 'silas': {
      const line = f.silasGreeted ? silasToneLine(state) : silasGreeting(state);
      showDialogue(state, 'Old Silas', line);
      sfx.click();
      return true;
    }
    // ---- Lantern Room ----
    case 'lens':
      if (f.won) {
        say(state, 'The lens turns, throwing its light across the black water.');
      } else if (sel === 'matches') {
        say(state, 'Light the burner first — the lens takes its fire from below.');
      } else {
        say(state, 'The great Fresnel lens stands dark. The burner below it is cold.');
      }
      return true;
    case 'burner':
      if (f.won) { say(state, 'The burner roars, warm as a small sun.'); return true; }
      if (sel === 'matches') {
        f.burnerLit = true;
        f.won = true;
        removeItem(state, 'matches');
        sfx.win();
        showDialogue(state, 'Old Silas', SILAS.winLine);
        say(state, 'The lens catches. Light pours out over the sea — the lamp is lit before dawn.');
      } else if (sel) {
        say(state, 'That will not light the burner. It needs a flame.');
      } else {
        say(state, 'The copper burner is cold. It needs a flame — matches, perhaps.');
      }
      return true;
    case 'carving':
      if (!f.logbookRead) {
        say(state, 'A wooden seagull, wings folded. An inscription: “At the equinox, the gull looks to the sea.”');
      } else if (!f.carvingAligned) {
        f.carvingAligned = true;
        f.brassKeyTaken = true;
        addItem(state, 'brass-key');
        sfx.unlock();
        say(state, 'The wings turn to the sea, as the logbook said. A brass key drops from the carving’s beak.');
      } else {
        say(state, 'The seagull keeps its wings to the sea. Its work is done.');
      }
      return true;
    // ---- Winding Stair ----
    case 'hatch':
      if (f.hatchUnlocked) { say(state, 'The hatch stands open.'); return true; }
      if (!f.hatchUnjammed) {
        if (state.tide === 'low') {
          f.hatchUnjammed = true;
          sfx.clock();
          say(state, 'The pressure eases with the low tide. The hatch can be opened — but it is padlocked.');
        } else {
          say(state, 'The hatch is jammed shut. Something presses against it from below — the tide, perhaps.');
        }
        return true;
      }
      if (sel === 'brass-key') {
        f.hatchUnlocked = true;
        sfx.unlock();
        say(state, 'The brass key turns. The padlock falls open — and there, inside, an iron crank.');
      } else if (sel) {
        say(state, 'That is not the hatch’s key.');
      } else {
        say(state, 'Padlocked. It needs a key — brass, by the look of it.');
      }
      return true;
    case 'crank':
      f.crankTaken = true;
      addItem(state, 'iron-crank');
      sfx.pickup();
      say(state, 'Taken: Iron Crank. Heavy, oiled, ready to turn something stiff.');
      return true;
    case 'rope':
      say(state, 'A looped rope, salt-stiff. It has held this stair for forty years.');
      return true;
    // ---- Cellar & Shoreline ----
    case 'boat':
      if (f.boatFloated) {
        if (sel === 'oars') say(state, 'The oars are ready — after the lamp is lit, you will row out.');
        else if (sel === 'heavy-chain') say(state, 'You chain the boat to its mooring — it will not drift when the tide comes in.');
        else say(state, 'The rowboat floats on the flooded basin, chained to its mooring.');
      } else if (sel === 'heavy-chain') {
        say(state, 'You chain the boat to its mooring — it will not drift when the tide comes in.');
      } else {
        say(state, 'The rowboat sits beached on the shingle. It needs water under it.');
      }
      return true;
    case 'sluice':
      if (f.sluiceOpen) { say(state, 'The sluice stands open; the basin is full.'); return true; }
      if (state.tide === 'low') {
        say(state, 'The sluice is dry. The tide is out — there is nothing to let in.');
        return true;
      }
      if (!hasItem(state, 'iron-crank')) {
        say(state, 'The sluice wheel is missing its handle. A crank would turn it.');
        return true;
      }
      f.sluiceOpen = true;
      f.cellarFlooded = true;
      f.boatFloated = true;
      f.logReadBeforeFlood = f.logbookRead;
      sfx.splash();
      say(state, 'You fit the crank and turn the sluice. The sea pours in — and the rowboat lifts off the shingle.');
      return true;
    case 'winch':
      if (sel === 'iron-crank') say(state, 'The crank fits the winch — but the winch has nothing left to haul.');
      else say(state, 'A rusted winch. Its handle is gone; a crank would fit it.');
      return true;
    case 'oars':
      f.oarsTaken = true;
      addItem(state, 'oars');
      sfx.pickup();
      say(state, 'Taken: Oars. For after the lamp is lit.');
      return true;
    case 'chain':
      f.chainTaken = true;
      addItem(state, 'heavy-chain');
      sfx.pickup();
      say(state, 'Taken: Heavy Chain. It could moor a boat — or hold a door.');
      return true;
    // ---- Navigation ----
    case 'go-lantern': state.room = 'lantern'; sfx.click(); return true;
    case 'go-quarters': state.room = 'quarters'; sfx.click(); return true;
    case 'go-stair': state.room = 'stair'; sfx.click(); return true;
    case 'go-cellar': state.room = 'cellar'; sfx.click(); return true;
    default:
      return false;
  }
}

// Set the tide from the clock modal. `say` is the narrator function.
export function setTideFromModal(state, tide) {
  return setTide(state, tide, (t) => say(state, t));
}
