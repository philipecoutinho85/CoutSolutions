import { build } from 'esbuild';
import { mkdtemp, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve, join } from 'node:path';

// Keep temporary SSR bundle within the project for package resolution, outside dist.
const dir = await mkdtemp(resolve('.seo-parity-'));
try {
  const outfile = join(dir, 'render.mjs');
  await build({
    entryPoints: ['scripts/render-route-parity.tsx'],
    outfile,
    bundle: true,
    platform: 'node',
    format: 'esm',
    packages: 'external',
    loader: { '.css': 'empty' },
    jsx: 'automatic',
  });
  await import(pathToFileURL(outfile).href);
} finally {
  await rm(dir, { recursive: true, force: true });
}
