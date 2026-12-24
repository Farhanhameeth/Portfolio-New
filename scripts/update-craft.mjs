#!/usr/bin/env node
// Usage: npm run update:craft [-- /path/to/craft-ui]
// Builds a new version of the Craft UI library and installs it in this site.
import { execSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const lib = process.argv[2] ?? join(homedir(), 'Desktop', 'craft-ui');
if (!existsSync(join(lib, 'package.json'))) {
  console.error(`No library found at ${lib}. Pass its folder: npm run update:craft -- /path/to/craft-ui`);
  process.exit(1);
}
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit' });

try {
  if (!existsSync(join(lib, 'node_modules'))) run('npm install', lib);
  // Check it compiles before using up a version number.
  run('npm run typecheck', lib);
  run('npm version patch --no-git-tag-version', lib);
  run('npm run release', lib);

  const { version } = JSON.parse(readFileSync(join(lib, 'package.json'), 'utf8'));
  const file = `craft-ui-${version}.tgz`;
  mkdirSync('public/craft-ui', { recursive: true });
  copyFileSync(join(lib, file), join('public/craft-ui', file));
  run(`npm install ./public/craft-ui/${file}`);
  console.log(`\nCraft UI ${version} is installed. Next: add its demo and gallery entry in src/components/craft/.`);
} catch {
  // The failing command has already printed its own error.
  console.error('\nStopped. Fix the error above and run it again.');
  process.exit(1);
}
