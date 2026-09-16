# Cout Growth Calculator

Routes: `/ferramentas` and `/ferramentas/calculadora-cac`.

Built from main `0e36e883d0af31292c9140e3aca259b5ed90403f`. No AGENTS.md exists in that revision. Existing React/Vite, explicit Vercel routes, GA4 consent helper, SMTP and Brevo list are reused. Home and commercial pages retain their designs. A contextual link is added to Insights and the internal footer.

## Product and calculations

The catalog in `src/tools/catalog.ts` registers available tools. No empty URLs or invented future tools are published. `cac.ts` owns parsing, validation, formulas and mathematical projections, independently of the interface.

CAC includes marketing plus sales; CPL uses marketing. Advertising spend is a subset of marketing, not an additional cost. ROAS requires ad spend and attributed ad revenue. Estimated acquisition ROI requires contribution margin before acquisition and revenue (explicit revenue takes precedence over ticket × customers). It is not company-wide ROI. Zero customers yields an undefined CAC. Inconsistent funnel stages show warnings and disable goal projection. No benchmarks or ratings are invented.

## Rendering and SEO

Vite's additional `tools.html` entry uses the same React components for browser hydration and build-time rendering via `scripts/generate-tools.tsx`. It does not load the Home experience or motion libraries. Canonical, social metadata, breadcrumbs, WebPage/CollectionPage, WebApplication and visible FAQ JSON-LD are produced in HTML. Both URLs are in the sitemap. The temporary `/tools.html` output is removed. Unknown URLs retain native Vercel HTTP 404 with `dist/404.html`; client navigation has a matching NotFound component, including unknown Insight slugs.

## Lead and privacy

Calculation values stay in React memory; they are not stored or transmitted. Only attribution uses the existing `cout_lead_attribution_v1` session key. Landing pages omit query strings; referrer stores origin only. UTM fields are separately allowlisted. Names, company, email, phone, consent and acquisition intent are posted to `/api/contact` only after the user's request. Consent authorizes responding to this request, not newsletter enrollment.

SMTP acceptance is the success gate. Brevo reuses `BREVO_API_KEY` and `BREVO_CONTACT_LIST_ID`. On first growth lead, the API ensures namespaced text attributes exist without changing existing definitions: `COUT_SOURCE`, `COUT_TOOL`, `COUT_INTENT`, `COUT_COMPANY`, `COUT_PHONE`, `COUT_LANDING_PAGE`, `COUT_REFERRER`, `COUT_UTM_SOURCE`, `COUT_UTM_MEDIUM`, `COUT_UTM_CAMPAIGN`, `COUT_UTM_CONTENT`, `COUT_UTM_TERM`, `COUT_CONTACT_CONSENT_AT`.

If CRM sync fails after SMTP delivery, the response remains successful with `brevoSynced: false`; the lead and attribution remain in the notification email. This avoids encouraging duplicate submissions. There is no durable CRM retry queue. The confirmation promises team follow-up, not an automatically generated report or delivery deadline. Existing anti-bot timing, honeypot, validation and CORS remain active.

## Analytics

The existing GA4 helper and consent key are reused. The dedicated tools entry uses GA4 directly and does not install another GTM container. Events: `tool_view`, `tool_start`, `tool_calculate`, `tool_result_view`, `tool_goal_simulation`, `tool_lead_open`, `tool_lead_submit_attempt`, `generate_lead`. The last event fires only after `ok: true`. Tool view/start are deduplicated per mounted tool; result view uses visibility observation. No PII, free-text answers or strategic calculation numbers are sent as event parameters. Events before analytics consent are not replayed; funnel data covers consenting visitors only.

## Verification

Run `npm ci`, `npm run lint`, `npm run build`, `npm run test:contact`, `npm run test:tools`. CI repeats these checks. Tests cover currency parsing, blanks, zero, upper bounds, all formulas, rounding, invalid funnels, API validation, SMTP and Brevo failures, attribution, consent, event payloads, crawlable HTML, canonical, schema, sitemap and absence of a catch-all rewrite.

Preview/public HTTP and browser results should be recorded in the PR after deployment. Automated unit tests mock external delivery and do not by themselves prove mailbox receipt, real Brevo contact creation, GA4 ingestion, Google indexation or a Lighthouse score.
