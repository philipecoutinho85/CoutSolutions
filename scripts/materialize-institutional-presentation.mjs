import { readFile, mkdir, writeFile, rename } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';

const sourcePath = resolve('public/apresentacao-institucional.html');
const outputPath = resolve('public/apresentacao-institucional/index.html');
const tempPath = `${outputPath}.tmp`;

const source = await readFile(sourcePath, 'utf8');
const match = source.match(/const b64='([^']+)'/);

if (!match?.[1]) {
  throw new Error('Institutional presentation payload was not found in public/apresentacao-institucional.html');
}

let decoded = gunzipSync(Buffer.from(match[1], 'base64')).toString('utf8');

if (!/^\s*<!doctype html>/i.test(decoded)) {
  throw new Error('Decoded institutional presentation is not a valid HTML document');
}

if (!decoded.includes('Cout Solutions')) {
  throw new Error('Decoded institutional presentation failed brand integrity validation');
}

if (!decoded.includes('07 / ENTERPRISE STANDARD')) {
  throw new Error('Decoded institutional presentation failed content integrity validation');
}

const mobilePerformancePatch = `
  <style id="mobile-performance-patch">
    @media (max-width: 1060px) {
      html, body, .deck {
        touch-action: pan-y;
        overscroll-behavior-y: auto;
      }

      .scene {
        transition: none !important;
        will-change: auto !important;
      }

      @supports (content-visibility: auto) {
        .scene {
          content-visibility: auto;
          contain-intrinsic-block-size: 820px;
        }
      }
    }
  </style>
`;

decoded = decoded.replace('</head>', `${mobilePerformancePatch}</head>`);

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(tempPath, decoded, 'utf8');
await rename(tempPath, outputPath);

console.log(`Institutional presentation materialized: ${outputPath}`);
