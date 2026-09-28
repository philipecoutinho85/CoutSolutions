import { hasAnalyticsConsent, trackEvent } from '../lib/analytics';
import { baseUrl, getToolMeta, type ToolId } from './catalog';

export type ToolEvent =
  | 'tool_view'
  | 'tool_start'
  | 'tool_calculate'
  | 'tool_result_view'
  | 'tool_guide_open'
  | 'tool_example_fill'
  | 'tool_goal_simulation'
  | 'tool_lead_open'
  | 'tool_lead_submit_attempt'
  | 'generate_lead';

export function trackTool(event: ToolEvent, toolId: ToolId = 'cac') {
  if (!hasAnalyticsConsent()) return false;
  const tool = getToolMeta(toolId);
  trackEvent(event, {
    tool_id: tool.id,
    tool_name: tool.name,
    source: 'Growth Calculator',
    page_path: tool.path,
    page_location: baseUrl + tool.path,
    page_referrer: safeReferrer(typeof document === 'undefined' ? '' : document.referrer),
    ...(event === 'generate_lead' ? { method: 'growth_calculator', form_id: `${tool.id}_diagnosis` } : {}),
  });
  return true;
}

export function safeReferrer(value: string) {
  try { return new URL(value).origin; } catch { return ''; }
}

export function attribution() {
  const params = new URLSearchParams(window.location.search);
  let previous: Record<string, string> = {};
  try { previous = JSON.parse(sessionStorage.getItem('cout_lead_attribution_v1') || '{}') || {}; } catch { /* Storage is optional. */ }

  const cleanPath = (value: string) => {
    try { return new URL(value, baseUrl).pathname.slice(0, 500); } catch { return '/ferramentas'; }
  };

  const data = {
    landingPage: cleanPath(previous.landingPage || window.location.pathname),
    referrer: safeReferrer(previous.referrer || document.referrer),
    ...Object.fromEntries(['Source', 'Medium', 'Campaign', 'Content', 'Term'].map(key => [
      'utm' + key,
      (params.get('utm_' + key.toLowerCase()) || previous['utm' + key] || '').slice(0, 180),
    ])),
  };

  try { sessionStorage.setItem('cout_lead_attribution_v1', JSON.stringify(data)); } catch { /* Continue without storage. */ }
  return data;
}

