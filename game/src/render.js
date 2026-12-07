// Rendering: every pixel is drawn in code on one canvas. Painted rooms with a
// clear focal point, the keeper by silhouette, Old Silas as a pale ghost,
// the Tide Clock face, the dialogue box and the inventory strip.

import { VIEW, SCENE_H, ROOMS, TITLE, ITEM_LABELS } from './config.js';
import { silasPresent, silasAtLantern } from './state.js';
import { hotspotsFor } from './actions.js';

// ---- palette ----
const INK = '#1c1a16';
const WOOD = '#4a3421';
const WOOD_D = '#33241280';
const BRASS = '#c9a227';
const GOLD = '#e8c33c';
const RED = '#a33327';
const PALE = '#e8e0cc';
const GHOST = 'rgba(150, 200, 235, 0.75)';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, s, x, y, font, fill, align = 'left') {
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.fillText(s, x, y);
}

function circle(ctx, x, y, r, fill, stroke = null, lw = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

// ---- the keeper and the ghost ----
function drawKeeper(ctx, x, y, scale = 1, ghost = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const coat = ghost ? GHOST : '#3d3222';
  const skin = ghost ? 'rgba(200, 225, 245, 0.8)' : '#d9a066';
  const beard = ghost ? 'rgba(220, 235, 250, 0.85)' : '#e8e0cc';
  // coat
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.lineTo(26, 0);
  ctx.lineTo(34, 96);
  ctx.lineTo(-34, 96);
  ctx.closePath();
  ctx.fill();
  // belt + buttons
  ctx.fillStyle = ghost ? 'rgba(200,225,245,0.5)' : BRASS;
  ctx.fillRect(-26, 46, 52, 6);
  // head + beard
  circle(ctx, 0, -22, 20, skin);
  ctx.fillStyle = beard;
  ctx.beginPath();
  ctx.arc(0, -12, 15, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.fill();
  // sou'wester hat
  ctx.fillStyle = ghost ? 'rgba(180,210,240,0.8)' : '#2e2a22';
  ctx.beginPath();
  ctx.ellipse(0, -34, 30, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -36, 17, Math.PI, 0);
  ctx.fill();
  // lantern in the right hand
  ctx.strokeStyle = ghost ? 'rgba(200,225,245,0.7)' : '#222';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(26, 30);
  ctx.lineTo(44, 44);
  ctx.stroke();
  ctx.fillStyle = ghost ? 'rgba(255,240,180,0.55)' : '#f5c542';
  rr(ctx, 36, 44, 16, 24, 4);
  ctx.fill();
  ctx.restore();
}

// ---- item icons for the inventory strip ----
export function drawItemIcon(ctx, id, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s / 64, s / 64);
  ctx.lineWidth = 3;
  if (id === 'matches') {
    ctx.fillStyle = '#8a6b3f';
    rr(ctx, 10, 22, 44, 26, 4);
    ctx.fill();
    ctx.strokeStyle = '#5a4526';
    ctx.strokeRect(10, 22, 44, 26);
    ctx.strokeStyle = '#c9a227';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(18 + i * 12, 22);
      ctx.lineTo(18 + i * 12, 12);
      ctx.stroke();
      circle(ctx, 18 + i * 12, 10, 4, '#a33327');
    }
  } else if (id === 'brass-key') {
    ctx.strokeStyle = BRASS;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(20, 32, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(30, 32);
    ctx.lineTo(54, 32);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(46, 32);
    ctx.lineTo(46, 44);
    ctx.moveTo(54, 32);
    ctx.lineTo(54, 42);
    ctx.stroke();
  } else if (id === 'iron-crank') {
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(14, 48);
    ctx.lineTo(14, 18);
    ctx.lineTo(44, 18);
    ctx.lineTo(44, 34);
    ctx.stroke();
    circle(ctx, 14, 48, 7, '#4b5563');
    ctx.fillStyle = '#8a6b3f';
    rr(ctx, 38, 30, 12, 16, 3);
    ctx.fill();
  } else if (id === 'oars') {
    ctx.strokeStyle = '#7a5a34';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(18, 52);
    ctx.lineTo(46, 12);
    ctx.moveTo(46, 52);
    ctx.lineTo(18, 12);
    ctx.stroke();
    ctx.fillStyle = '#a9803e';
    ctx.beginPath();
    ctx.ellipse(46, 12, 6, 12, 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(18, 12, 6, 12, -0.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'heavy-chain') {
    ctx.strokeStyle = '#9aa0a6';
    ctx.lineWidth = 5;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(16 + i * 12, 32, 8, 12, i % 2 ? 0.5 : -0.5, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// ---- rooms ----
function roomBackdrop(ctx, state) {
  const g = ctx.createLinearGradient(0, 44, 0, SCENE_H);
  if (state.room === 'lantern') {
    g.addColorStop(0, '#0e1a2e');
    g.addColorStop(1, '#274060');
  } else if (state.room === 'cellar') {
    g.addColorStop(0, '#1d2b26');
    g.addColorStop(1, '#3a3a30');
  } else if (state.room === 'stair') {
    g.addColorStop(0, '#241d18');
    g.addColorStop(1, '#4a3a28');
  } else {
    g.addColorStop(0, '#3a2c1e');
    g.addColorStop(1, '#5c452a');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 44, VIEW.width, SCENE_H - 44);
  // floor
  ctx.fillStyle = state.room === 'cellar' ? '#2e2a22' : WOOD;
  ctx.fillRect(0, 520, VIEW.width, SCENE_H - 520);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, 520, VIEW.width, 6);
  // window with moon and sea
  ctx.fillStyle = '#0b1526';
  rr(ctx, 60, 80, 200, 170, 8);
  ctx.fill();
  ctx.strokeStyle = '#6b5a3a';
  ctx.lineWidth = 6;
  ctx.strokeRect(60, 80, 200, 170);
  circle(ctx, 210, 130, 26, '#f2e9c9');
  ctx.fillStyle = '#1d3a5c';
  ctx.fillRect(66, 200, 188, 44);
  ctx.fillStyle = 'rgba(242,233,201,0.5)';
  for (let i = 0; i < 4; i++) ctx.fillRect(80 + i * 44, 208 + (i % 2) * 12, 30, 3);
}

function drawQuarters(ctx, state) {
  roomBackdrop(ctx, state);
  const f = state.flags;
  // desk with logbook
  ctx.fillStyle = '#5a3d22';
  ctx.fillRect(230, 470, 220, 18);
  ctx.fillRect(245, 488, 14, 60);
  ctx.fillRect(420, 488, 14, 60);
  ctx.fillStyle = '#e8dcc0';
  ctx.save();
  ctx.translate(330, 440);
  ctx.rotate(-0.06);
  ctx.fillRect(-45, -18, 90, 36);
  ctx.strokeStyle = '#8a6b3f';
  ctx.lineWidth = 2;
  ctx.strokeRect(-45, -18, 90, 36);
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(0, 18);
  ctx.stroke();
  ctx.restore();
  // stove
  ctx.fillStyle = '#22201e';
  rr(ctx, 660, 380, 130, 140, 10);
  ctx.fill();
  circle(ctx, 725, 440, 26, '#3a2c1e', '#c9a227', 3);
  ctx.fillStyle = '#e07840';
  circle(ctx, 725, 440, 10, '#e07840');
  // mantel + matches
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(110, 330, 130, 14);
  if (!f.matchesTaken) {
    ctx.fillStyle = '#8a6b3f';
    rr(ctx, 150, 292, 44, 22, 3);
    ctx.fill();
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(160, 292);
    ctx.lineTo(160, 282);
    ctx.moveTo(172, 292);
    ctx.lineTo(172, 282);
    ctx.stroke();
  }
  // Tide Clock — the focal point
  drawTideClock(ctx, 1060, 190, 78, state);
  // keeper stands by the stove
  drawKeeper(ctx, 560, 420, 1.05);
  if (silasPresent(state)) drawKeeper(ctx, 640, 400, 1.0, true);
}

function drawTideClock(ctx, x, y, r, state) {
  circle(ctx, x, y, r, '#f2e9c9', '#3a2c1e', 5);
  circle(ctx, x, y, r - 10, '#f7f1dd', '#8a6b3f', 2);
  // wave marks
  ctx.strokeStyle = '#2e5a7a';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x - 34 + i * 34, y + 34, 10, Math.PI, 0);
    ctx.stroke();
  }
  text(ctx, 'HIGH', x + 50, y + 6, 'bold 13px Georgia', '#2e5a7a', 'center');
  text(ctx, 'LOW', x - 50, y + 6, 'bold 13px Georgia', '#2e5a7a', 'center');
  text(ctx, 'TIDE', x, y + 52, 'bold 13px Georgia', '#3a2c1e', 'center');
  // hand points to the current tide, short of the labels
  const ang = state.tide === 'high' ? -0.35 : Math.PI + 0.35;
  ctx.strokeStyle = '#a33327';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(ang) * (r - 34), y + Math.sin(ang) * (r - 34));
  ctx.stroke();
  circle(ctx, x, y, 7, '#a33327');
}

function drawLantern(ctx, state) {
  roomBackdrop(ctx, state);
  const f = state.flags;
  // glass panes
  ctx.strokeStyle = '#8a6b3f';
  ctx.lineWidth = 8;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(440 + i * 100, 90);
    ctx.lineTo(440 + i * 100, 500);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(420, 90);
  ctx.lineTo(860, 90);
  ctx.moveTo(420, 500);
  ctx.lineTo(860, 500);
  ctx.stroke();
  // Fresnel lens — the focal point
  const lit = f.won || f.burnerLit;
  if (lit) {
    const glow = ctx.createRadialGradient(640, 290, 20, 640, 290, 320);
    glow.addColorStop(0, 'rgba(255, 220, 120, 0.85)');
    glow.addColorStop(1, 'rgba(255, 220, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(300, 0, 680, 620);
  }
  circle(ctx, 640, 290, 115, lit ? '#ffe9a8' : '#b8c4c8', '#3a2c1e', 6);
  for (let r = 95; r > 15; r -= 20) {
    circle(ctx, 640, 290, r, null, lit ? '#d9a83c' : '#7a8a90', 3);
  }
  circle(ctx, 640, 290, 22, lit ? '#fff3c4' : '#5a6a70', '#3a2c1e', 3);
  if (lit) {
    ctx.strokeStyle = 'rgba(255, 230, 150, 0.7)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(640, 290);
    ctx.lineTo(1200, 180);
    ctx.moveTo(640, 290);
    ctx.lineTo(1200, 400);
    ctx.stroke();
  }
  // copper burner
  ctx.fillStyle = '#b87333';
  rr(ctx, 590, 480, 100, 44, 8);
  ctx.fill();
  ctx.strokeStyle = '#7a4a1e';
  ctx.lineWidth = 3;
  ctx.strokeRect(590, 480, 100, 44);
  if (lit) {
    ctx.fillStyle = '#ff9a3c';
    ctx.beginPath();
    ctx.moveTo(620, 480);
    ctx.quadraticCurveTo(640, 440, 660, 480);
    ctx.closePath();
    ctx.fill();
  }
  // seagull carving on a shelf
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(120, 300, 130, 12);
  ctx.fillStyle = '#8a6b3f';
  ctx.beginPath();
  ctx.moveTo(185, 296);
  ctx.quadraticCurveTo(150, 260, 130, 270);
  ctx.quadraticCurveTo(160, 262, 185, 282);
  ctx.quadraticCurveTo(210, 262, 240, 270);
  ctx.quadraticCurveTo(220, 260, 185, 296);
  ctx.closePath();
  ctx.fill();
  circle(ctx, 185, 278, 8, '#8a6b3f');
  if (f.carvingAligned) {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(185, 278);
    ctx.lineTo(260, 250);
    ctx.stroke();
  }
  drawKeeper(ctx, 420, 420, 1.05);
  if (f.won) drawKeeper(ctx, 920, 400, 1.0, true);
}

function drawStair(ctx, state) {
  roomBackdrop(ctx, state);
  const f = state.flags;
  // spiral steps
  ctx.fillStyle = '#3a2f24';
  for (let i = 0; i < 7; i++) {
    const y = 120 + i * 58;
    ctx.fillRect(880 - i * 40, y, 260, 16);
  }
  // service hatch — the focal point
  ctx.fillStyle = '#4a4a48';
  rr(ctx, 560, 220, 160, 160, 10);
  ctx.fill();
  ctx.strokeStyle = '#2a2a28';
  ctx.lineWidth = 5;
  ctx.strokeRect(560, 220, 160, 160);
  ctx.strokeStyle = '#333';
  ctx.beginPath();
  ctx.moveTo(640, 220);
  ctx.lineTo(640, 380);
  ctx.moveTo(560, 300);
  ctx.lineTo(720, 300);
  ctx.stroke();
  if (f.hatchUnlocked) {
    ctx.fillStyle = '#0e0e0c';
    ctx.fillRect(600, 250, 80, 100);
    if (!f.crankTaken) {
      ctx.strokeStyle = '#9aa0a6';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(620, 330);
      ctx.lineTo(620, 280);
      ctx.lineTo(660, 280);
      ctx.lineTo(660, 305);
      ctx.stroke();
    }
  } else {
    circle(ctx, 640, 300, 18, BRASS, '#7a5a10', 3);
    ctx.fillStyle = '#7a5a10';
    ctx.fillRect(636, 300, 8, 22);
  }
  // looped rope
  ctx.strokeStyle = '#a9803e';
  ctx.lineWidth = 6;
  for (let i = 0; i < 3; i++) circle(ctx, 180, 420, 26 - i * 7, null, '#a9803e', 5);
  drawKeeper(ctx, 900, 420, 1.0);
}

function drawCellar(ctx, state) {
  roomBackdrop(ctx, state);
  const f = state.flags;
  const flooded = f.cellarFlooded;
  // water or shingle
  if (flooded) {
    ctx.fillStyle = '#1d3a5c';
    ctx.fillRect(0, 440, VIEW.width, SCENE_H - 440);
    ctx.strokeStyle = 'rgba(242,233,201,0.6)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(80 + i * 150, 480 + (i % 3) * 40);
      ctx.quadraticCurveTo(120 + i * 150, 470 + (i % 3) * 40, 160 + i * 150, 480 + (i % 3) * 40);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#3a3428';
    ctx.fillRect(0, 440, VIEW.width, SCENE_H - 440);
    ctx.fillStyle = '#55503f';
    for (let i = 0; i < 40; i++) circle(ctx, 60 + ((i * 173) % 1160), 460 + ((i * 97) % 140), 3 + (i % 3), '#55503f');
  }
  // rowboat — the focal point
  const by = flooded ? 470 : 500;
  ctx.fillStyle = '#7a4a26';
  ctx.beginPath();
  ctx.moveTo(500, by);
  ctx.lineTo(760, by);
  ctx.lineTo(720, by + 46);
  ctx.lineTo(540, by + 46);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a2c14';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#5a3a1e';
  ctx.fillRect(540, by + 8, 180, 8);
  ctx.fillRect(580, by + 8, 10, 38);
  ctx.fillRect(670, by + 8, 10, 38);
  if (flooded) {
    ctx.strokeStyle = 'rgba(242,233,201,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(500, by + 52);
    ctx.lineTo(760, by + 52);
    ctx.stroke();
  }
  // sluice valve
  ctx.fillStyle = '#4a4a48';
  ctx.fillRect(930, 300, 60, 90);
  circle(ctx, 960, 340, 34, '#6b7280', '#333', 4);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.4;
    ctx.strokeStyle = '#9aa0a6';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(960, 340);
    ctx.lineTo(960 + Math.cos(a) * 34, 340 + Math.sin(a) * 34);
    ctx.stroke();
  }
  // winch
  ctx.fillStyle = '#3a3a30';
  rr(ctx, 1030, 430, 90, 70, 8);
  ctx.fill();
  circle(ctx, 1075, 465, 22, '#6b7280', '#333', 3);
  // oars leaning
  if (!f.oarsTaken) {
    ctx.strokeStyle = '#7a5a34';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(150, 520);
    ctx.lineTo(185, 380);
    ctx.moveTo(185, 520);
    ctx.lineTo(150, 380);
    ctx.stroke();
  }
  // heavy chain coil
  if (!f.chainTaken) {
    ctx.strokeStyle = '#9aa0a6';
    ctx.lineWidth = 5;
    for (let i = 0; i < 3; i++) circle(ctx, 350, 510, 24 - i * 6, null, '#9aa0a6', 4);
  }
  drawKeeper(ctx, 830, 430, 1.0);
}

// ---- hotspot markers ----
function drawHotspots(ctx, state) {
  const spots = hotspotsFor(state);
  const t = state.pulse;
  for (const s of spots) {
    if (s.nav) {
      // navigation arrow button: up for climbs, down for descents
      const goesUp = s.id === 'go-lantern'
        || (s.id === 'go-quarters' && state.room === 'stair')
        || (s.id === 'go-stair' && state.room === 'cellar');
      circle(ctx, s.x, s.y, s.r, 'rgba(20,18,14,0.75)', GOLD, 2);
      ctx.fillStyle = GOLD;
      ctx.beginPath();
      if (goesUp) {
        ctx.moveTo(s.x, s.y - 16);
        ctx.lineTo(s.x + 14, s.y + 10);
        ctx.lineTo(s.x - 14, s.y + 10);
      } else {
        ctx.moveTo(s.x, s.y + 16);
        ctx.lineTo(s.x + 14, s.y - 10);
        ctx.lineTo(s.x - 14, s.y - 10);
      }
      ctx.closePath();
      ctx.fill();
      continue;
    }
    const hovered = state.hover === s.id;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 + s.x);
    ctx.strokeStyle = hovered ? GOLD : `rgba(232, 195, 60, ${0.35 + 0.4 * pulse})`;
    ctx.lineWidth = hovered ? 4 : 2.5;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r + 6 + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();
    circle(ctx, s.x, s.y - s.r - 2, 4, GOLD);
    if (hovered) {
      text(ctx, s.label, s.x, s.y - s.r - 16, 'bold 15px Georgia', '#ffe9a8', 'center');
    }
  }
}

// ---- tide clock modal ----
function drawTideModal(ctx, state) {
  ctx.fillStyle = 'rgba(10, 10, 14, 0.72)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = '#1c1a16';
  rr(ctx, 340, 110, 600, 480, 16);
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.strokeRect(340, 110, 600, 480);
  text(ctx, 'THE TIDE CLOCK', 640, 160, 'bold 28px Georgia', '#e8e0cc', 'center');
  text(ctx, 'Drag the hand — or choose a tide', 640, 192, 'italic 16px Georgia', '#a89a7a', 'center');
  drawTideClock(ctx, 640, 340, 130, state);
  // buttons
  ctx.fillStyle = '#2e5a7a';
  rr(ctx, 400, 500, 200, 52, 8);
  ctx.fill();
  text(ctx, 'SET LOW TIDE', 500, 533, 'bold 18px Georgia', '#fff', 'center');
  ctx.fillStyle = '#2e5a7a';
  rr(ctx, 680, 500, 200, 52, 8);
  ctx.fill();
  text(ctx, 'SET HIGH TIDE', 780, 533, 'bold 18px Georgia', '#fff', 'center');
  text(ctx, 'Esc closes', 640, 578, '14px Georgia', '#a89a7a', 'center');
}

// ---- dialogue box ----
function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d) return;
  ctx.fillStyle = 'rgba(12, 10, 8, 0.92)';
  rr(ctx, 90, 440, 1100, 150, 12);
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2;
  ctx.strokeRect(90, 440, 1100, 150);
  text(ctx, d.speaker, 120, 478, 'bold 18px Georgia', '#e8c33c');
  wrapText(ctx, d.text, 120, 508, 1040, '17px Georgia', '#f2ead2', 24);
  text(ctx, 'click to continue', 1160, 576, '12px Georgia', '#a89a7a', 'right');
}

function wrapText(ctx, s, x, y, maxW, font, fill, lh) {
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.textAlign = 'left';
  const words = s.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) {
      ctx.fillText(line, x, yy);
      yy += lh;
      line = w;
    } else line = t;
  }
  if (line) ctx.fillText(line, x, yy);
}

// ---- inventory strip ----
function drawInventory(ctx, state) {
  ctx.fillStyle = '#241a10';
  ctx.fillRect(0, SCENE_H, VIEW.width, VIEW.height - SCENE_H);
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(0, SCENE_H, VIEW.width, 4);
  text(ctx, 'INVENTORY', 36, SCENE_H + 36, 'bold 15px Georgia', '#a89a7a');
  const slot = 110;
  const x0 = 190;
  state.inventory.forEach((id, i) => {
    const x = x0 + i * (slot + 14);
    const y = SCENE_H + 22;
    const sel = state.selected === id;
    ctx.fillStyle = sel ? '#3a2c1e' : '#1c1a16';
    rr(ctx, x, y, slot, 116, 10);
    ctx.fill();
    ctx.strokeStyle = sel ? GOLD : '#6b5a3a';
    ctx.lineWidth = sel ? 3 : 2;
    ctx.strokeRect(x, y, slot, 116);
    drawItemIcon(ctx, id, x + 23, y + 14, 64);
    text(ctx, ITEM_LABELS[id] || id, x + slot / 2, y + 102, '13px Georgia', sel ? '#ffe9a8' : '#e8e0cc', 'center');
  });
  if (state.inventory.length === 0) {
    text(ctx, '— empty —', x0, SCENE_H + 80, 'italic 15px Georgia', '#6b5a3a');
  }
  // tide + room state on the right
  const tideTxt = `Tide: ${state.tide.toUpperCase()}`;
  text(ctx, tideTxt, VIEW.width - 36, SCENE_H + 40, 'bold 16px Georgia', state.tide === 'high' ? '#7ab8e0' : '#d9a83c', 'right');
  const done = state.flags;
  const solved = [done.logbookRead, done.brassKeyTaken, done.hatchUnjammed, done.crankTaken, done.boatFloated, done.won].filter(Boolean).length;
  text(ctx, `Puzzles ${solved} / 6`, VIEW.width - 36, SCENE_H + 68, '15px Georgia', '#a89a7a', 'right');
  text(ctx, 'Click an item, then a hotspot, to use it.  M: sound', VIEW.width - 36, SCENE_H + 118, '13px Georgia', '#6b5a3a', 'right');
}

// ---- top bar + win overlay ----
function drawTopBar(ctx, state) {
  ctx.fillStyle = '#141210';
  ctx.fillRect(0, 0, VIEW.width, 44);
  text(ctx, TITLE, 36, 29, 'bold 20px Georgia', '#e8c33c');
  const room = ROOMS[state.room];
  text(ctx, `${room.name} — ${room.blurb}`, 300, 29, 'italic 15px Georgia', '#c9bfa5');
  text(ctx, state.tide === 'high' ? '▲ HIGH TIDE' : '▼ LOW TIDE', VIEW.width - 36, 29, 'bold 15px Georgia', state.tide === 'high' ? '#7ab8e0' : '#d9a83c', 'right');
}

function drawWin(ctx, state) {
  if (!state.flags.won) return;
  ctx.fillStyle = 'rgba(10, 10, 14, 0.55)';
  ctx.fillRect(0, 44, VIEW.width, SCENE_H - 44);
  text(ctx, 'THE LAMP IS LIT', 640, 260, 'bold 56px Georgia', '#ffe9a8', 'center');
  text(ctx, 'The light pours out over the black water. Dawn will find the lamp burning.', 640, 310, 'italic 20px Georgia', '#f2ead2', 'center');
  text(ctx, 'Press R to keep the light — play again', 640, 350, '16px Georgia', '#c9bfa5', 'center');
}

export function render(ctx, state) {
  state.pulse += 0.016;
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = '#141210';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  drawTopBar(ctx, state);
  if (state.room === 'quarters') drawQuarters(ctx, state);
  else if (state.room === 'lantern') drawLantern(ctx, state);
  else if (state.room === 'stair') drawStair(ctx, state);
  else drawCellar(ctx, state);
  drawHotspots(ctx, state);
  // narrator message line
  if (state.message && Date.now() - state.messageAt < 9000) {
    ctx.fillStyle = 'rgba(12, 10, 8, 0.8)';
    const w = ctx.measureText(state.message).width + 40;
    rr(ctx, (VIEW.width - w) / 2, SCENE_H - 58, w, 34, 8);
    ctx.fill();
    text(ctx, state.message, VIEW.width / 2, SCENE_H - 35, 'italic 15px Georgia', '#f2ead2', 'center');
  }
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  drawWin(ctx, state);
  if (state.tideModal) drawTideModal(ctx, state);
}
