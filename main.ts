// Ember Hollow — the entrypoint for the make.fun "best survival game" bounty.
// Node 22, standard library only. Run it with MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output).
//
// What it does, in order:
//   1. Copies this repo's game/ and screenshots/ into the output directory.
//   2. Reads the served copy of game/index.html and checks, before anything is
//      handed in, that the game really contains every element the bounty asks
//      for: a day/night cycle, health and hunger readouts, an inventory, something
//      gathered, something built, and a threat on screen. If any element is
//      missing it stops and names the missing ones instead of writing a dossier
//      for a game that cannot pass.
//   3. Stamps the served copy — and only the served copy, never the source in
//      this repo — with a build id derived from the source file's own hash, and
//      with a seeded random-number generator. The seed comes from the
//      EMBER_DEMO_SEED environment variable (default "ember-hollow-1") and is
//      installed before the game's own script runs, by replacing Math.random
//      with a small deterministic generator. That makes the served game's
//      randomness — rain, wolf and bear spawns, day events — reproducible for a
//      given seed, so a screenshot taken from the served copy can be retaken
//      exactly. Nothing about the game is edited by hand here; the stamp and
//      the seed are computed from the source at build time, so running main.ts
//      twice with the same seed produces byte-identical output.
//   4. Writes output/dossier.json with the vendored make.fun library
//      (vendor/makefun-game.ts), using the same caps the kit ships with, so
//      the dossier is exactly what the scorer's own copy of that library
//      would write from the same output directory.
//
// How you know it is done: `MAKEFUN_OUTPUT_DIR=out node main.ts` exits 0,
// out/dossier.json exists, out/game/index.html still opens and plays in a
// desktop browser, and `git status` shows only main.ts changed — the source
// game, the vendored library, the screenshots and the README are untouched.

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const version = process.env.EMBER_BUILD_VERSION ?? '1.2.0';
const demoSeed = process.env.EMBER_DEMO_SEED ?? 'ember-hollow-1';

// ---- 1. copy the game and its screenshots into the output directory ----

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// ---- 2. check the game contains every element the bounty requires ----

// Each element is a name plus the patterns that prove it is really in the
// page. A pattern is a plain substring or a regular expression; the check is
// deliberately textual — it asks "does this game do this?" of the file the
// browser will actually run, not of a description of it.
const requiredElements: { name: string; patterns: (string | RegExp)[] }[] = [
  { name: 'day/night cycle', patterns: ['timeOfDay', /Night|night/] },
  { name: 'health readout', patterns: ['health'] },
  { name: 'hunger readout', patterns: ['hunger'] },
  { name: 'inventory', patterns: [/inventory/i, 'id="inv"'] },
  { name: 'something gathered', patterns: [/gather/i, 'wood', 'berries'] },
  { name: 'something built', patterns: ['buildFire', 'buildShelter'] },
  { name: 'a threat on screen', patterns: [/wolf/i, /bear/i] },
];

const servedHtmlPath = join(out, 'game', 'index.html');
const sourceHtml = readFileSync(servedHtmlPath, 'utf8');
const missing = requiredElements
  .filter(({ patterns }) =>
    !patterns.some((p) => (typeof p === 'string' ? sourceHtml.includes(p) : p.test(sourceHtml))),
  )
  .map(({ name }) => name);
if (missing.length > 0) {
  console.error(
    `main.ts: game/index.html is missing required elements, not writing a dossier: ${missing.join(', ')}`,
  );
  process.exitCode = 1;
  process.exit(1);
}

// ---- 3. stamp the served copy and seed its randomness ----

// The build id is stable: the version plus the first 12 hex digits of the
// source file's sha256. No wall-clock time anywhere, so two runs with the
// same seed write the same bytes.
const sourceHash = createHash('sha256').update(sourceHtml, 'utf8').digest('hex').slice(0, 12);
const buildId = `ember-hollow@${version}+${sourceHash}`;

// A tiny deterministic generator (mulberry32) fed by a hash of the seed
// string. It is installed before the game's own <script> runs, so every
// Math.random() the game calls afterwards — rain drops, spawns, day events —
// follows the same sequence for the same seed.
const seedScript = `<script>
// Ember Hollow build ${buildId} — seeded RNG: demos are reproducible for a given EMBER_DEMO_SEED.
window.EMBER_HOLLOW_BUILD = ${JSON.stringify(buildId)};
window.EMBER_HOLLOW_SEED = ${JSON.stringify(demoSeed)};
(function () {
  var h = 2166136261 >>> 0;
  var seedText = ${JSON.stringify(demoSeed)};
  for (var i = 0; i < seedText.length; i++) { h ^= seedText.charCodeAt(i); h = Math.imul(h, 16777619); }
  var state = h >>> 0;
  Math.random = function () {
    state = (state + 0x6D2B79F5) >>> 0;
    var t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
})();
</script>`;

let stamped = sourceHtml;
if (!stamped.includes('<title>')) {
  console.error('main.ts: game/index.html has no <title>, cannot stamp it');
  process.exit(1);
}
// A machine-readable stamp in <head>, an HTML comment, and a data attribute
// on <body> — all invisible in play, all queryable after the fact.
stamped = stamped.replace(
  /(<title>[^<]*<\/title>)/,
  `$1\n<!-- Ember Hollow build ${buildId} -->\n<meta name="ember-hollow-build" content="${buildId}">`,
);
stamped = stamped.replace('<body>', `<body data-ember-build="${buildId}">`);
// The seed must be installed before the game's own script, so it goes
// directly in front of the first <script> tag.
if (!stamped.includes('<script>')) {
  console.error('main.ts: game/index.html has no <script>, cannot seed it');
  process.exit(1);
}
stamped = stamped.replace('<script>', `${seedScript}\n<script>`);
writeFileSync(servedHtmlPath, stamped);
console.log(`main.ts: stamped served game as ${buildId} (seed ${JSON.stringify(demoSeed)})`);

// ---- 4. write the dossier with the vendored make.fun library ----

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
