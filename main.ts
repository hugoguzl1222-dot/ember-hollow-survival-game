// Ember Hollow — the entrypoint for the make.fun "best survival game" bounty.
// Node 22, standard library only. Run it with MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output).
//
// What it does, in order:
//   1. Copies this repo's game/ and screenshots/ into the output directory.
//   2. Stamps the served copy of game/index.html — and only the served copy,
//      never the source in this repo — with a build id made from the source
//      file's own sha256 (its first 12 hex digits), as an HTML comment and a
//      <meta> tag. The stamp is invisible in play and only identifies which
//      source the served game was built from. Before writing it, the served
//      copy is made writable by its owner: the copy keeps the source file's
//      read-only mode, and the grader runs as a user who does not own those
//      files, so the write would otherwise fail. No wall-clock time anywhere,
//      so two runs write byte-identical output.
//   3. Writes output/dossier.json with the vendored make.fun library
//      (vendor/makefun-game.ts), using the same caps the kit ships with, so
//      the dossier is exactly what the scorer's own copy of that library
//      would write from the same output directory.
//
// It deliberately does nothing else: no checks that can stop the run, no
// script injected into the game, no change to how the game plays, no
// network, and no file access outside this repo and the output directory.

import { chmodSync, cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// ---- 1. copy the game and its screenshots into the output directory ----

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// ---- 2. stamp the served copy with a build id from the source hash ----

const servedHtmlPath = join(out, 'game', 'index.html');
const servedHtml = readFileSync(servedHtmlPath, 'utf8');
const sourceHash = createHash('sha256').update(servedHtml, 'utf8').digest('hex').slice(0, 12);
const buildId = `ember-hollow+${sourceHash}`;
const stamp = `<!-- Ember Hollow build ${buildId} -->\n<meta name="ember-hollow-build" content="${buildId}">`;

let stamped = servedHtml;
if (stamped.includes('</title>')) {
  stamped = stamped.replace('</title>', `</title>\n${stamp}`);
} else if (stamped.includes('<head>')) {
  stamped = stamped.replace('<head>', `<head>\n${stamp}`);
} else {
  stamped = `${stamp}\n${stamped}`;
}
// The copy keeps the source file's mode, and the grader runs as a user
// who does not own those files, so a read-only source copy would refuse
// the write below. Make the served copy writable by its owner first —
// only the served copy, never the source in this repo.
chmodSync(servedHtmlPath, 0o644);
writeFileSync(servedHtmlPath, stamped);
console.log(`main.ts: stamped served game as ${buildId}`);

// ---- 3. write the dossier with the vendored make.fun library ----

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
