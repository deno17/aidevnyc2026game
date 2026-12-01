#!/usr/bin/env node
// Simulate a Lights Out playthrough using the real game logic from lights-out.html.
// Usage: node simulate.js [--night N] [--strategy safe|gamble|random] [--seed S] [--game path/to/lights-out.html]
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const night = parseInt(opt('night', '1'), 10);
const strategy = opt('strategy', 'safe');
let seed = parseInt(opt('seed', '1'), 10);
const gamePath = opt('game', path.resolve(__dirname, '../../../lights-out.html'));

const html = fs.readFileSync(gamePath, 'utf8');
const src = html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const mod = { exports: {} };
new Function('module', src)(mod);
const G = mod.exports;

const clone = s => JSON.parse(JSON.stringify(s));
function apply(s, step) {
  const [a, b] = step;
  return a === 'move' ? G.move(s, b) : a === 'wait' ? G.wait(s) : G.take(s, b);
}

// Cheapest winning plan from state s. needAllClues: only take after reading all 3 clues.
// guessId: the object the player intends to take (may be a fake for the gamble strategy).
function plan(s0, needAllClues, guessId) {
  const target = G.OBJECTS.find(o => o.id === guessId);
  const key = s => [s.room, s.droneIdx, s.cluesRead.slice().sort().join(','), s.holding].join('|');
  const frontier = [{ s: s0, used: 0, path: [] }];
  const seen = new Map();
  let best = null;
  while (frontier.length) {
    frontier.sort((a, b) => a.used - b.used);
    const { s, used, path: p } = frontier.shift();
    if (best && used >= best.used) continue;
    const k = key(s);
    if (seen.has(k) && seen.get(k) <= used) continue;
    seen.set(k, used);
    const opts = G.neighbors(s.room).map(r => ['move', r]).concat([['wait']]);
    if (s.room === target.room && !s.holding && (!needAllClues || s.cluesRead.length === 3)) opts.push(['take', guessId]);
    for (const o of opts) {
      const t = clone(s);
      t.realId = guessId; // plan as if the guess were real
      t.moves = 99;
      apply(t, o);
      const u = used + (99 - t.moves);
      const np = p.concat([o]);
      if (t.status === 'won') { if (!best || u < best.used) best = { used: u, path: np }; continue; }
      if (u > 20) continue;
      frontier.push({ s: t, used: u, path: np });
    }
  }
  return best ? best.path : [];
}

function rng() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }

const s = G.newGame(night);
const label = r => G.ROOMS[r].name;
console.log(`=== Lights Out simulation: Night ${night}, strategy "${strategy}" ===`);
console.log(`Start: Lobby, ${s.moves} moves. Drone in ${label(G.droneRoom(s))}.\n`);

let steps;
if (strategy === 'safe') {
  steps = plan(s, true, s.realId);
} else if (strategy === 'gamble') {
  // Skip clues: head for the nearest suspect not yet ruled out; re-plan every turn.
  steps = null;
} else if (strategy === 'random') {
  steps = null; // decided turn by turn
} else {
  console.error('Unknown strategy. Use safe, gamble or random.');
  process.exit(2);
}

let turn = 0;
while (s.status === 'playing' && turn < 40) {
  let step;
  if (steps) {
    step = steps[turn];
    if (!step) break;
  } else if (strategy === 'gamble') {
    const guess = s.holding || G.OBJECTS.find(o => !s.eliminated.includes(o.id)).id;
    step = plan(s, false, guess)[0];
    if (!step) break;
    if (step[0] === 'take') console.log(`         ?? Gambling on the ${G.OBJECTS.find(o => o.id === guess).name} (${3 - s.eliminated.length} fake(s) still possible).`);
  } else {
    // Random walker: takes an object only once it has ruled out all fakes.
    const here = G.OBJECTS.find(o => o.room === s.room && o.id === s.realId);
    if (here && !s.holding && s.eliminated.length === 3) step = ['take', here.id];
    else {
      const n = G.neighbors(s.room);
      step = rng() < 0.15 ? ['wait'] : ['move', n[Math.floor(rng() * n.length)]];
    }
  }
  turn++;
  const res = apply(s, step);
  const what = step[0] === 'move' ? `move to ${label(step[1])}` : step[0] === 'wait' ? 'wait' : `take ${G.OBJECTS.find(o => o.id === step[1]).name}`;
  console.log(`Turn ${String(turn).padStart(2)}: ${what.padEnd(24)} | moves left ${String(s.moves).padStart(2)} | drone at ${label(G.droneRoom(s))}`);
  for (const e of res.events) {
    if (e.text.startsWith('You moved') || e.text.startsWith('You waited') || e.text.startsWith('The drone moved')) continue;
    console.log(`         ${e.kind === 'bad' ? '!!' : e.kind === 'good' ? '++' : '--'} ${e.text}`);
  }
}

const real = G.OBJECTS.find(o => o.id === s.realId).name;
console.log(`\nResult: ${s.status.toUpperCase()} after ${turn} turns, ${s.moves} moves left. Real artifact: ${real}.`);
process.exit(0);
