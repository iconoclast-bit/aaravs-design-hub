// Puts the kernel and the figure into embed.html and writes it to public/hairline/.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const kernel = readFileSync(join(root, '.claude/skills/hairline-create/kernel.js'), 'utf8');
const name = process.argv[2] || 'fitout';
const figure = readFileSync(join(here, `${name}.js`), 'utf8');
const page = readFileSync(join(here, 'embed.html'), 'utf8')
  .split('/*KERNEL*/').join(kernel)
  .split('/*FIGURE*/').join(figure);
mkdirSync(join(root, 'public/hairline'), { recursive: true });
writeFileSync(join(root, `public/hairline/${name}.html`), page);
console.log(`public/hairline/${name}.html`);
