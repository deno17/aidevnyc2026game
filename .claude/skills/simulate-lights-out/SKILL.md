---
name: simulate-lights-out
description: Simulate a playthrough of the Lights Out museum game (lights-out.html) and print it turn by turn. Use when the user wants to run an example game, demo or check a strategy, test balance after a rule change (moves, drone loop, corridors), or get a script for a trailer.
---

# Simulate Lights Out

Runs the game's real logic (the `<script id="logic">` block in `lights-out.html`) headlessly and prints every turn.

## Run

```bash
node .claude/skills/simulate-lights-out/simulate.js --night 1 --strategy safe
```

Options:
- `--night N` sets which night to play. The real artifact and the clue placement change by night.
- `--strategy` sets how the player decides:
  - `safe` reads all 3 clues, takes the real artifact and returns by the cheapest route, waiting to dodge the drone.
  - `gamble` doesn't go looking for clues. It heads for the nearest suspect not yet ruled out and takes it, so it wins only if the guess is right.
  - `random` makes random moves and takes the artifact only after all clues are read. This shows how a careless player does.
- `--seed S` sets the random seed for `random`.
- `--game PATH` points at a different copy of the game file.

## After running

Summarize the result for the user: whether it was a win or a loss, how many moves were left, and the key moments (clues found, alarms, the take). If they changed a rule such as `START_MOVES`, `EDGES` or `DRONE_LOOP`, run `safe` on nights 1–4. If `safe` loses, warn them that the change makes those nights unwinnable.
