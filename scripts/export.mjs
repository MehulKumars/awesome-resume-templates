// Copies one template into a folder you can upload anywhere.
// Usage: node scripts/export.mjs maquette [output-folder]
import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [template, out = 'my-site'] = process.argv.slice(2);

const found = {};
for (const category of await readdir(join(root, 'templates')))
  for (const name of await readdir(join(root, 'templates', category))) found[name] = join(root, 'templates', category, name);

if (!Object.hasOwn(found, template ?? '')) {
  console.error(`Choose a template: ${Object.keys(found).join(', ')}\nFor example: node scripts/export.mjs maquette`);
  process.exit(1);
}

const target = resolve(out);
await mkdir(target, { recursive: true });
const html = await readFile(join(found[template], 'index.html'), 'utf8');
await writeFile(join(target, 'index.html'), html.replaceAll('../../../', ''));
for (const file of ['resume.js', 'shared.js']) await cp(join(root, file), join(target, file));
console.log(`Your site is in ${target}`);
