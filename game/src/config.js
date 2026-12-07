// THE CLOCKWORK TIDE — configuration: canvas, rooms, objects, puzzles, dialogue.
// A lighthouse keeper's final night: light the lamp before dawn. The Tide
// Clock on the wall advances or rewinds the tide; low tide exposes the
// cellar and a beached rowboat, high tide floods the basin and floats it.

export const VIEW = { width: 1280, height: 800 };
export const SCENE_H = 640; // scene area; below it is the inventory strip
export const TITLE = 'THE CLOCKWORK TIDE';

export const ROOMS = {
  quarters: {
    id: 'quarters',
    name: "Keeper's Quarters",
    blurb: 'The keeper’s room. A stove ticks, the Tide Clock counts the sea.',
  },
  lantern: {
    id: 'lantern',
    name: 'Lantern Room',
    blurb: 'Glass and brass. The great Fresnel lens waits, dark.',
  },
  stair: {
    id: 'stair',
    name: 'Winding Stair',
    blurb: 'Iron steps spiral down. A service hatch is set into the wall.',
  },
  cellar: {
    id: 'cellar',
    name: 'Cellar & Shoreline',
    blurb: 'Salt, rope and cold stone. A rowboat rests on the shingle.',
  },
};

// The twelve objects of the game, in the order the story meets them.
export const OBJECTS = [
  'matches', 'tide-clock', 'fresnel-lens', 'logbook', 'iron-crank',
  'service-hatch', 'heavy-chain', 'rowboat', 'oars', 'sluice-valve',
  'seagull-carving', 'brass-key',
];

export const ITEM_LABELS = {
  matches: 'Matches',
  'brass-key': 'Brass Key',
  'iron-crank': 'Iron Crank',
  oars: 'Oars',
  'heavy-chain': 'Heavy Chain',
};

// The six puzzles, in story order. Each names what it needs.
export const PUZZLES = [
  { n: 1, name: 'Read the logbook, raise the tide', need: 'logbook + tide HIGH' },
  { n: 2, name: 'Align the seagull, take the brass key', need: 'logbook read' },
  { n: 3, name: 'Ease the jammed hatch', need: 'tide LOW' },
  { n: 4, name: 'Unlock the hatch, take the iron crank', need: 'brass key + tide LOW' },
  { n: 5, name: 'Flood the basin, float the rowboat', need: 'tide HIGH + sluice valve' },
  { n: 6, name: 'Light the Fresnel lens', need: 'matches on the burner' },
];

export const SILAS = {
  name: 'Old Silas',
  role: 'Ghost of the First Keeper',
  // The line the dialogue box shows when he first appears.
  firstLine: 'The oil is cold, lad, but your boots are dry — did you leave the sluice gate open for the dead?',
  // Tone by memory: did you read his log entry before or after flooding the cellar?
  sorrowful: 'You read my words before the water came. Thank you, lad. The lamp remembers kindness.',
  warning: 'You let the water in before you knew my name. Mind the sluice, lad — the dead do not knock twice.',
  winLine: 'There she burns. The tide turns, the lamp turns with it. Go on, lad — the sea is yours tonight.',
};

export const LOGBOOK_ENTRY = "Silas's final entry, in a shaking hand: 'The tide must be HIGH when the dead walk. At the equinox the gull's wings point to the sea, and the sea gives back what it took. Low water eases the hatch. High water floats the boat. Light the lens before dawn, or the light dies with me.'";
