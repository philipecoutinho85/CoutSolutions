import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const forbidden = /100% digital|não depende de presença física|focada na intenção de busca/iu;
const failures = [];
async function check(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await check(path);
    else if (entry.name.endsWith('.html')) {
      const html = await readFile(path, 'utf8');
      // Ignore documents explicitly excluded from indexing by the existing Vercel policy or meta robots.
      if (/\/apresentacao-institucional(?:\/|\.html$)/.test(path) ||
        /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*\bnoindex\b/i.test(html)) continue;
      const text = html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      const match = text.match(forbidden);
      if (match) failures.push(path + ': ' + match[0]);
    }
  }
}
await check('dist');
if (failures.length) throw new Error('Forbidden indexable copy:\n' + failures.join('\n'));
console.log('PASS: no forbidden phrases in indexable HTML');
