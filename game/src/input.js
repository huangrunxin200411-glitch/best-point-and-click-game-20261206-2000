// Input: mouse, touch and keyboard. Clicks hit-test the room's hotspots
// and the inventory strip; hovering a hotspot shows its label and a
// pointer cursor. The Tide Clock modal takes drags on its hand and
// clicks on its HIGH / LOW buttons.

import { VIEW, SCENE_H } from './config.js';
import { hotspotsFor, activateHotspot, setTideFromModal } from './actions.js';
import { selectItem } from './inventory.js';
import { clearDialogue } from './dialogue.js';
import { sfx } from './audio.js';

function canvasPos(canvas, e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * VIEW.width,
    y: ((e.clientY - r.top) / r.height) * VIEW.height,
  };
}

function hitHotspot(state, x, y) {
  for (const s of hotspotsFor(state)) {
    const dx = x - s.x;
    const dy = y - s.y;
    if (dx * dx + dy * dy <= (s.r + 8) * (s.r + 8)) return s;
  }
  return null;
}

function hitInventory(state, x, y) {
  if (y < SCENE_H + 22 || y > SCENE_H + 138) return -1;
  const slot = 110;
  const x0 = 190;
  const i = Math.floor((x - x0) / (slot + 14));
  if (i < 0 || i >= state.inventory.length) return -1;
  const sx = x0 + i * (slot + 14);
  if (x < sx || x > sx + slot) return -1;
  return i;
}

export function bindInput(canvas, state, onRestart) {
  let dragging = false;

  function modalHit(x, y) {
    // returns 'low' | 'high' | 'close' | 'hand' | null
    if (x >= 400 && x <= 600 && y >= 500 && y <= 552) return 'low';
    if (x >= 680 && x <= 880 && y >= 500 && y <= 552) return 'high';
    const dx = x - 640;
    const dy = y - 340;
    if (dx * dx + dy * dy <= 150 * 150) return 'hand';
    if (x < 340 || x > 940 || y < 110 || y > 590) return 'close';
    return null;
  }

  canvas.addEventListener('pointermove', (e) => {
    const p = canvasPos(canvas, e);
    if (state.tideModal) {
      canvas.style.cursor = modalHit(p.x, p.y) ? 'pointer' : 'default';
      if (dragging) {
        // drag the hand: angle from the clock centre decides the tide
        const dx = p.x - 640;
        state.tideHand = dx >= 0 ? 1 : -1;
      }
      return;
    }
    if (p.y > SCENE_H) {
      state.hover = null;
      canvas.style.cursor = hitInventory(state, p.x, p.y) >= 0 ? 'pointer' : 'default';
      return;
    }
    const s = hitHotspot(state, p.x, p.y);
    state.hover = s ? s.id : null;
    canvas.style.cursor = s ? 'pointer' : 'default';
  });

  canvas.addEventListener('pointerdown', (e) => {
    const p = canvasPos(canvas, e);
    if (state.tideModal) {
      const hit = modalHit(p.x, p.y);
      if (hit === 'hand') dragging = true;
      return;
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    const p = canvasPos(canvas, e);
    if (state.tideModal) {
      const hit = modalHit(p.x, p.y);
      if (hit === 'low') {
        setTideFromModal(state, 'low');
        sfx.tideLow();
      } else if (hit === 'high') {
        setTideFromModal(state, 'high');
        sfx.tideHigh();
      } else if (hit === 'close') {
        state.tideModal = false;
      } else if (dragging) {
        // a drag on the hand snaps to the tide it points at
        if (state.tideHand >= 0) { setTideFromModal(state, 'high'); sfx.tideHigh(); }
        else { setTideFromModal(state, 'low'); sfx.tideLow(); }
      }
      dragging = false;
      return;
    }
    dragging = false;
    // dialogue box: click inside it to dismiss
    if (state.dialogue && p.x >= 90 && p.x <= 1190 && p.y >= 440 && p.y <= 590) {
      clearDialogue(state);
      return;
    }
    // inventory strip
    if (p.y > SCENE_H) {
      const i = hitInventory(state, p.x, p.y);
      if (i >= 0) {
        selectItem(state, state.inventory[i]);
        sfx.click();
      }
      return;
    }
    const s = hitHotspot(state, p.x, p.y);
    if (s) {
      activateHotspot(state, s.id);
      state.selected = null;
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.tideModal) state.tideModal = false;
      else if (state.selected) state.selected = null;
      else if (state.dialogue) clearDialogue(state);
    } else if (e.key === ' ' && state.dialogue) {
      clearDialogue(state);
    } else if (e.key === 'm' || e.key === 'M') {
      sfx.toggleMute();
    } else if ((e.key === 'r' || e.key === 'R') && state.flags.won) {
      onRestart();
    } else if (/^[1-5]$/.test(e.key)) {
      const i = Number(e.key) - 1;
      if (i < state.inventory.length) selectItem(state, state.inventory[i]);
    }
  });
}
