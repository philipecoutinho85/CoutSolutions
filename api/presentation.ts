import type { VercelRequest, VercelResponse } from '@vercel/node';
import { gunzipSync } from 'node:zlib';

const PAYLOAD_PATTERN = /const b64='([^']+)'/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const host = String(req.headers.host || 'www.coutsolutions.com.br');
    const forwardedProto = String(req.headers['x-forwarded-proto'] || 'https');
    const proto = forwardedProto.split(',')[0].trim() === 'http' ? 'http' : 'https';
    const payloadUrl = `${proto}://${host}/apresentacao-institucional.html?source=1`;

    const sourceResponse = await fetch(payloadUrl, {
      headers: { 'user-agent': 'CoutSolutions-Presentation-Renderer/1.0' },
      redirect: 'follow',
      cache: 'no-store'
    });

    if (!sourceResponse.ok) {
      throw new Error(`Presentation payload returned ${sourceResponse.status}`);
    }

    const source = await sourceResponse.text();
    const match = source.match(PAYLOAD_PATTERN);

    if (!match?.[1]) {
      throw new Error('Presentation payload was not found');
    }

    const html = gunzipSync(Buffer.from(match[1], 'base64')).toString('utf8');

    if (!html.includes('<!doctype html>') || !html.includes('Cout Solutions')) {
      throw new Error('Decoded presentation is invalid');
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (req.method === 'HEAD') {
      return res.status(200).end();
    }

    return res.status(200).send(html);
  } catch (error) {
    console.error('presentation-render-error', error);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(500).send(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cout Solutions | Apresentação Institucional</title><style>html,body{margin:0;height:100%;background:#020307;color:#fff;font-family:Arial,sans-serif}body{display:grid;place-items:center}.msg{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#aeb5c1}</style></head><body><div class="msg">Não foi possível carregar a apresentação.</div></body></html>`);
  }
}
