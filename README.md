# Ember Hollow — make.fun survival game entry

[![make.fun](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/hugoguzl1222-dot/ember-hollow-survival-game/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/hugoguzl1222-dot/ember-hollow-survival-game/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200)

Bounty: Make the best survival game — $100, ends Tue 2026-12-01 22:00 UTC (Wed 2026-12-02 06:00 Beijing)
Slug: best-survival-game-20261130-2200
Game folder: game/ — open game/index.html in Chrome, it plays offline, no network.

## What the game has (all required elements)
- Character on a world, WASD/arrows to move, Shift to sprint
- Day and night cycle (a full day ~90 seconds; night is dark, wolves come out)
- Health and hunger readouts in the HUD, hunger drains, eating berries (Q) restores hunger, mushrooms (H) restore health
- Small inventory: wood / stone / berries / mushrooms / fires / lean-tos
- Gathering: walk to a tree / rock / berry bush / mushroom, press E
- Building: press B with 5 wood + 3 stone to build a campfire; fire heals you and keeps wolves away (fires burn out after ~90s). Press C with 4 wood to build a lean-to shelter.
- Threat: wolves at night, they bite; swing the axe with Space. From Night 2, a bear can appear — slow, 8 axe hits to drive off, not scared by campfires.
- Weather: rain can roll in after Day 1, with lightning; rain doubles hunger drain, wolves move 40% faster, campfire healing is halved. Morning day events from Day 2: berry bloom, cold snap, wolf pack, or blood moon.
- Win: survive until the morning of Day 4. Lose: health reaches 0. R restarts. P pauses.

## Files
- game/index.html — the complete game, single file, original code, no copied assets
- screenshots/ — 3 real renders (day, night with wolves, campfire)
- main.ts — the make.fun entry program (kit starter, unchanged in logic), vendor/makefun-game.ts — the kit library, unchanged
- README.md — this file

## Notes
- No entry fee for this bounty.
- 50 places are paid: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th-14th $2 each, 15th-50th $1 each.
- Do NOT share the Phantom seed phrase with anyone.
