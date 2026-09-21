import { hasAnalyticsConsent, trackEvent } from '../lib/analytics';
import { baseUrl, budgetPlannerPath } from './catalog';

export type BudgetEvent =
  | 'google_ads_budget_view'
  | 'google_ads_budget_started'
  | 'google_ads_budget_completed'
  | 'google_ads_budget_scenario_changed'
  | 'google_ads_budget_cta_click';

export function trackBudget(event: BudgetEvent, extra: Record<string, string | number | boolean> = {}) {
  if (!hasAnalyticsConsent()) return false;
  trackEvent(event, {
    tool_id: 'google_ads_budget_planner',
    tool_name: 'Google Ads Budget Planner',
    source: 'Cout Growth Tools',
    page_path: budgetPlannerPath,
    page_location: baseUrl + budgetPlannerPath,
    ...extra,
  });
  return true;
}
