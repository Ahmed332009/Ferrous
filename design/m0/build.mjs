// Inlines the Lucide SVGs from icons/ into index.src.html -> index.html.
// Run: node build.mjs   (no dependencies)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const dir = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(dir, 'index.src.html'), 'utf8');
const out = src.replace(/\{\{icon:([a-z0-9-]+)\}\}/g, (_, name) => {
  const svg = readFileSync(join(dir, 'icons', `${name}.svg`), 'utf8');
  return svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s*class="[^"]*"/, '')
    .replace(/\s+/g, ' ')
    .replace(/> </g, '><')
    .trim();
});
writeFileSync(join(dir, 'index.html'), out);
console.log('wrote index.html');
