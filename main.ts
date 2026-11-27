// Bargain Beacon — the hand-in. The site is plain static files under app/
// (index.html and its ES modules, no network, no build step); its deals live
// in app/data.js, each one checked by the agent against a named source on
// Friday 27 November 2026, with its store link, sale price, usual price and
// check time. The screenshots are real renders of that code in a browser.
// This program copies both into the output directory and writes
// dossier.json with make.fun's vendored library, exactly as the
// competition's gate rebuilds it.
//
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output).
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, as the kit states them: at most 4 screenshots of
// 256 KiB each, app/ at most 993 files and 16 MiB, the whole of /output at
// most 1000 entries and 64 MiB, and the dossier text capped at 160 KiB.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(source, target) {
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

function emptyDirContents(dir) {
  // The grader bind-mounts /output, so the directory itself must never be
  // removed — only its contents are emptied, and it is created if missing.
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function handIn() {
  // Start from an empty output directory so a stale file can never ride along.
  emptyDirContents(outputDir);

  copyTree(join(repoRoot, 'app'), join(outputDir, 'app'));
  if (!existsSync(join(outputDir, 'app', 'index.html'))) {
    throw new Error('app/index.html is missing after the copy — refusing a broken hand-in');
  }

  // The screenshots are the entry's face: never ship a hand-in without them.
  const shots = join(repoRoot, 'screenshots');
  if (!existsSync(shots)) throw new Error('screenshots/ is missing — capture the renders first');
  const shotFiles = readdirSync(shots).filter((f) => !f.startsWith('.'));
  if (shotFiles.length < 3 || shotFiles.length > 4) {
    throw new Error(`screenshots/ holds ${shotFiles.length} images — the gate wants 3 or 4`);
  }
  copyTree(shots, join(outputDir, 'screenshots'));

  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, DOSSIER_LIMITS));
}

handIn();
