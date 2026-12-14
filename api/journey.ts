import type { VercelRequest, VercelResponse } from '@vercel/node';
import { clearJourneyCookie, journeyEmail } from '../server/journeyIdentity.js';
import { origin, sitePath } from '../src/lib/measurement.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'POST') return res.status(405).json({ok:false});
  if (req.headers.origin !== origin) return res.status(403).json({ok:false});
  if (req.body?.revoke === true) {
    res.setHeader('Set-Cookie',clearJourneyCookie());
    return res.status(200).json({ok:true});
  }
  const email = journeyEmail(String(req.headers.cookie || ''));
  if (!email || !process.env.BREVO_API_KEY) return res.status(401).json({ok:false});
  const p = req.body || {};
  const path = sitePath(p.path);
  if (!path || typeof p.pageId !== 'string' || !/^[a-f0-9-]{36}$/i.test(p.pageId) ||
      !Number.isFinite(p.activeMs) || !Number.isFinite(p.maxScroll)) return res.status(400).json({ok:false});
  const sections = Object.fromEntries(Object.entries(p.sections || {}).filter(([id,ms]) =>
    /^section_[1-9]\d?$/.test(id) && typeof ms === 'number' && Number.isFinite(ms) && ms >= 0).slice(0,80));
  const clicks = Array.isArray(p.clicks) ? p.clicks.slice(0,60).map((v: any) => ({
    target: sitePath(v?.target) || (['contact','external','phone','email','whatsapp'].includes(v?.target) ? v.target : ''),
    element: /^control_[1-9]\d{0,3}$/.test(v?.element) ? v.element : '',
    at: Number.isFinite(v?.at) && v.at > 0 && v.at <= Date.now()+300000 ? v.at : null,
    section: /^section_[1-9]\d?$/.test(v?.section) ? v.section : ''
  })) : [];
  try {
    const response = await fetch('https://api.brevo.com/v3/events', {
      method:'POST', headers: {'api-key':process.env.BREVO_API_KEY,'content-type':'application/json'},
      body: JSON.stringify({event_name:'cout_jornada_retorno',identifiers:{email_id:email},
        event_properties:{page_view_id:p.pageId, path, started_at: Number.isFinite(p.startedAt) && p.startedAt > 0 && p.startedAt<=Date.now()+300000 ? p.startedAt : null, ended_at: Number.isFinite(p.endedAt) && p.endedAt > 0 && p.endedAt<=Date.now()+300000 ? p.endedAt : null, active_ms:Math.min(86400000,Math.max(0,p.activeMs)),
          max_scroll:Math.min(100,Math.max(0,p.maxScroll)),sections,clicks}}),
      signal:AbortSignal.timeout(4000)
    });
    return res.status(response.ok?200:502).json({ok:response.ok});
  } catch { return res.status(502).json({ok:false}); }
}
