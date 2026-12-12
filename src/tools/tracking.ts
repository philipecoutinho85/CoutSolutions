import { hasAnalyticsConsent, trackEvent } from '../lib/analytics';
import { getToolMeta, type ToolId } from './catalog';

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
  | 'sign_up'
  | 'generate_lead';

export function trackTool(event: ToolEvent, toolId: ToolId = 'cac') {
  if (!hasAnalyticsConsent()) return false;
  const tool = getToolMeta(toolId);
  trackEvent(event, {
    tool_id: tool.id,
    tool_name: tool.name,
    ui_origin: 'growth_calculator',
    ...(event === 'generate_lead' ? { method: 'growth_calculator', form_id: `${tool.id}_diagnosis` } : {}),
  });
  return true;
}
