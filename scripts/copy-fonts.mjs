// Copies the self-hosted latin woff2 subsets from @fontsource into public/fonts.
// Run with `npm run fonts` after upgrading the @fontsource packages.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const files = [
  ['sora', 'sora-latin-600-normal.woff2'],
  ['sora', 'sora-latin-700-normal.woff2'],
  ['inter', 'inter-latin-400-normal.woff2'],
  ['inter', 'inter-latin-500-normal.woff2'],
  ['jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff2'],
  ['jetbrains-mono', 'jetbrains-mono-latin-500-normal.woff2'],
];

mkdirSync('public/fonts', { recursive: true });
for (const [pkg, file] of files) {
  copyFileSync(join('node_modules/@fontsource', pkg, 'files', file), join('public/fonts', file));
  console.log('copied', file);
}
