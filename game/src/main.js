// Boot and game loop: sizes the canvas, binds input, and paints every frame.
// Also exposes a small debug API (window.__tide) that the playtest and the
// screenshot staging use: it drives the same hotspot clicks a player makes.

import { VIEW } from './config.js';
import { newGame } from './state.js';
import { render } from './render.js';
import { bindInput } from './input.js';
import { hotspotsFor, activateHotspot, setTideFromModal } from './actions.js';
import { addItem } from './inventory.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW.width;
canvas.height = VIEW.height;

let state = newGame();

function restart() {
  state = newGame();
  window.__tide.state = state;
}

bindInput(canvas, state, restart);

function frame() {
  render(ctx, state);
  requestAnimationFrame(frame);
}

// Staged screenshots (?shot=start|play|end) set the game to a known state.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(state, shot);
  window.__shotReady = true;
} else {
  window.__shotReady = true;
}

requestAnimationFrame(frame);

// ---- debug / test API: the playtest drives the game through this ----
window.__tide = {
  get state() { return state; },
  set state(s) { state = s; },
  hotspots() { return hotspotsFor(state).map((h) => h.id); },
  click(id) {
    const ok = activateHotspot(state, id);
    state.selected = null;
    return ok;
  },
  select(id) { state.selected = id; },
  setTide(tide) { return setTideFromModal(state, tide); },
  room() { return state.room; },
  go(room) { state.room = room; },
  inventory() { return [...state.inventory]; },
  flags() { return { ...state.flags }; },
  restart,
};
