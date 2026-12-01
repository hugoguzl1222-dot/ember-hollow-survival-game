# Ember Hollow — make.fun survival game entry pack
Bounty: Make the best survival game — $100, ends Tue 2026-12-01 22:00 UTC (Wed 2026-12-02 06:00 Beijing)
Slug: best-survival-game-20261130-2200
Game folder: game/ — open game/index.html in Chrome, it plays offline, no network.

## What the game has (all required elements)
- Character on a world, WASD/arrows to move
- Day and night cycle (a full day ~90 seconds; night is dark, wolves come out)
- Health and hunger readouts in the HUD, hunger drains, eating berries (Q) restores hunger
- Small inventory: wood / stone / berries / fires
- Gathering: walk to a tree / rock / berry bush, press E
- Building: press B with 5 wood + 3 stone to build a campfire; fire heals you and keeps wolves away
- Threat: wolves at night, they bite; swing the axe with Space
- Win: survive until the morning of Day 4. Lose: health reaches 0. R restarts.

## Files in this pack
- game/index.html — the complete game, single file, original code, no copied assets
- screenshots/ — 3-4 real renders (day, night with wolves, campfire)
- README.md — this file

## How Hugo submits tonight (on his own computer, with Codex)
This is the part Muse on the cloud cannot do for him: the submission must come from
his own GitHub account and his own make.fun account / Phantom wallet.

1. On his computer, install Node.js 22.18 or later (node --version) and Chrome.
2. In Codex, open https://make.fun/skill.md and paste:
   "Enter the bounty 'Make the best survival game' (best-survival-game-20261130-2200).
   The game is already built in game/index.html in this folder. Follow skill.md exactly:
   download the kit, copy vendor/makefun-game.ts unchanged, create main.ts in the repo root,
   put the game under game/, take 3-4 screenshots under screenshots/, and submit with the kit CLI."
3. Codex / the kit will create a NEW public GitHub repo owned by Hugo, created after the
   competition opened, under an OSI-approved license, with main.ts in its root.
4. The kit's `bundle` step must include the Codex session transcripts that built it.
   Build in Codex on his computer so its session log is the one bundled — do not try to
   bundle a Muse-cloud session for a Codex build.
5. Submit before 2026-12-02 06:00 Beijing. At most 10 submissions a day, 20 in all;
   the last submission before the deadline is the final entry.
6. After results are posted, claim any reward in USDC on Solana to his Phantom wallet
   from make.fun. 50 places are paid: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3,
   6th-14th $2 each, 15th-50th $1 each.

## Notes / honesty
- No entry fee for this bounty.
- The game code here was written by Muse (the assistant) in this workspace, not by Codex
  on Hugo's computer. If Hugo submits it as-is, the transcript bundle must honestly
  reflect how it was built — Codex should be the session that finishes / verifies it
  on his computer, and Hugo should not claim Codex wrote code it did not write.
  Safest honest route: let Codex on his computer re-run / rebuild and verify the game
  from this file, take its own screenshots, and bundle that Codex session.
- Do NOT share the Phantom seed phrase with anyone, including Muse / Codex.
