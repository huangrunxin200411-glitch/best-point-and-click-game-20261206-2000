# THE CLOCKWORK TIDE — 4 Rooms, 12 Objects, 6 Puzzles, 1 Final Night to Light the Lamp

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/huangrunxin200411-glitch/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/huangrunxin200411-glitch/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point-and-click adventure for the
[make.fun best point-and-click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

## The story

A lighthouse keeper on the lighthouse's final night must light the lamp
before dawn. The oil is cold, the tide is turning, and the ghost of the
First Keeper, Old Silas, walks when the water is high.

## The signature mechanic — the Tide Clock

A clock on the Keeper's Quarters wall advances and rewinds the tide.
Click it to open its face, then drag the hand — or choose a tide.

- **Low tide** exposes the cellar and beaches the rowboat; it also eases
  the jammed service hatch, which the sea presses shut.
- **High tide** floods the basin and floats the rowboat; it is also when
  the ghost walks, if you have read his logbook.

## Rooms (4)

- **Keeper's Quarters** — the Tide Clock (focal point), the logbook, the
  stove, and the matches on the mantel.
- **Lantern Room** — the great Fresnel lens (focal point), the copper
  burner, and the seagull carving.
- **Winding Stair** — the service hatch (focal point), the iron crank
  behind it, and a looped rope.
- **Cellar & Shoreline** — the rowboat (focal point), the winch, the
  sluice valve, and the oars.

## Objects (12)

matches, tide clock, Fresnel lens, logbook, iron crank, service hatch,
heavy chain, rowboat, oars, sluice valve, seagull carving, brass key.

## Puzzles (6, in story order)

1. Read the logbook's final entry, then set the tide HIGH so the ghost
   appears.
2. Align the seagull carving by the logbook's equinox clue and take the
   brass key from its beak.
3. Set the tide LOW to ease the jammed service hatch.
4. Use the brass key on the hatch padlock at low tide and take the iron
   crank inside.
5. Set the tide HIGH and turn the sluice valve with the crank to flood
   the basin and float the rowboat.
6. Use the matches on the copper burner to light the Fresnel lens —
   and the lamp is lit before dawn.

## The ghost who remembers

Old Silas remembers whether you read his log entry before or after
flooding the cellar, and his tone changes with it — sorrowful if you
read first, warning if you let the water in first. His line:

> "The oil is cold, lad, but your boots are dry — did you leave the
> sluice gate open for the dead?"

## How to play

Click a hotspot to examine it, pick it up, or use it. Click an item in
the inventory strip to select it, then click a hotspot to use it there.
Hover a hotspot to see what it is. Keys: 1–5 select inventory, Esc
closes or deselects, M mutes, R restarts after the win.

## Files

- `game/index.html` — the page; `game/src/` holds one file per job:
  `config.js` (rooms, objects, puzzles, dialogue), `state.js` (game
  state), `tide.js` (the Tide Clock), `dialogue.js` (Silas's lines),
  `inventory.js` (carried items), `audio.js` (synthesized sound),
  `actions.js` (hotspots and the six puzzles), `render.js` (all art),
  `input.js` (mouse, touch, keyboard), `main.js` (boot and loop),
  `shots.js` (screenshot staging).
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes
  `/output/dossier.json` with the kit's `buildDossier`.
- `screenshots/` — 1-start.jpg (cover), 2-play.jpg, 3-end.jpg, real
  renders from the game's own code.

All art is drawn in code on canvas; all sound is synthesized with
WebAudio. No network requests, no libraries.

Referral code: `5djcravp`
