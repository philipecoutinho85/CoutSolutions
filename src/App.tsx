import { lazy, Suspense } from 'react';
import type { ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AnalyticsInteractionTracker from './components/AnalyticsInteractionTracker';
import AnalyticsRouteTracker from './components/AnalyticsRouteTracker';
import SeoRouteOverrides from './components/SeoRouteOverrides';
import RequiredLeadCapture from './components/RequiredLeadCapture';
import Layout from './components/Layout';
const Home = lazy(() => import('./pages/Home'));

const ToolsRoute = lazy(() => import('./tools/ToolsRoute'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Insights = lazy(() => import('./pages/Insights'));
const EditorialArticleRoute = lazy(() => import('./pages/EditorialArticleRoute'));
const Search = lazy(() => import('./pages/Search'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Cookies = lazy(() => import('./pages/Cookies'));
const AboutCoutSolutions = lazy(() => import('./pages/AboutCoutSolutions'));
const PhilipeCoutinhoAuthor = lazy(() => import('./pages/PhilipeCoutinhoAuthor'));
const Cases = lazy(() => import('./pages/Cases'));
const CaseLeadOrigin = lazy(() => import('./pages/CaseLeadOrigin'));
const CaseWagnerMoraes = lazy(() => import('./pages/CaseWagnerMoraes'));
const CaseFernandesLopes = lazy(() => import('./pages/CaseFernandesLopes'));
const CaseNatalieBarbosa = lazy(() => import('./pages/CaseNatalieBarbosa'));
const CaseTooClean = lazy(() => import('./pages/CaseTooClean'));
const CaseCasaNiteroi = lazy(() => import('./pages/CaseCasaNiteroi'));
const CaseRaizToken = lazy(() => import('./pages/CaseRaizToken'));
const CasePascualSaude = lazy(() => import('./pages/CasePascualSaude'));
const CasePodologyBrasil = lazy(() => import('./pages/CasePodologyBrasil'));
const CaseLandingCrm = lazy(() => import('./pages/CaseLandingCrm'));
const CriacaoDeSitesNiteroi = lazy(() => import('./pages/CriacaoDeSitesNiteroiPriority'));
const SeoNiteroi = lazy(() => import('./pages/SeoNiteroi'));
const TrafegoPagoNiteroi = lazy(() => import('./pages/TrafegoPagoNiteroi'));
const MarketingNiteroi = lazy(() => import('./pages/MarketingNiteroi'));
const MarketingSaoGoncalo = lazy(() => import('./pages/MarketingSaoGoncalo'));
const MarketingMarica = lazy(() => import('./pages/MarketingMarica'));
const MarketingRioDeJaneiro = lazy(() => import('./pages/MarketingRioDeJaneiro'));
const MarketingPetropolis = lazy(() => import('./pages/MarketingPetropolis'));
const MarketingTeresopolis = lazy(() => import('./pages/MarketingTeresopolis'));
const MarketingClinicas = lazy(() => import('./pages/MarketingClinicas'));
const MarketingAdvogados = lazy(() => import('./pages/MarketingAdvogados'));
const SeoService = lazy(() => import('./pages/SeoService'));
const TrafficService = lazy(() => import('./pages/TrafficService'));
const SitesService = lazy(() => import('./pages/SitesService'));
const AutomationService = lazy(() => import('./pages/AutomationService'));
const MobileAppsService = lazy(() => import('./pages/MobileAppsService'));
const CloudService = lazy(() => import('./pages/CloudService'));

function LazyRoute({ children }: { children: ReactNode }) {
  return <Suspense fallback={<div className="route-loading-placeholder" style={{ minHeight: '100svh' }} aria-hidden="true" />}>{children}</Suspense>;
}

function App() {
  return (
    <Router>
      <AnalyticsRouteTracker />
      <AnalyticsInteractionTracker />
      <SeoRouteOverrides />
      <Routes>
        <Route path="/ferramentas" element={<LazyRoute><ToolsRoute /></LazyRoute>} />
        <Route path="/ferramentas/calculadora-cac" element={<LazyRoute><ToolsRoute calculator /></LazyRoute>} />
        <Route path="/ferramentas/calculadora-funil-de-vendas" element={<LazyRoute><ToolsRoute funnel /></LazyRoute>} />
        <Route path="/ferramentas/calculadora-roi-roas" element={<LazyRoute><ToolsRoute roiRoas /></LazyRoute>} />
        <Route path="/ferramentas/gerador-utm" element={<LazyRoute><ToolsRoute utm /></LazyRoute>} />
        <Route path="/ferramentas/simulador-inside-sales" element={<LazyRoute><ToolsRoute insideSales /></LazyRoute>} />
        <Route path="/" element={<Layout />}>
          <Route index element={<LazyRoute><Home /></LazyRoute>} />
          <Route path="*" element={<LazyRoute><NotFound /></LazyRoute>} />
          <Route path="sobre-a-cout-solutions" element={<LazyRoute><AboutCoutSolutions /></LazyRoute>} />
          <Route path="autor/philipe-coutinho" element={<LazyRoute><PhilipeCoutinhoAuthor /></LazyRoute>} />
          <Route path="cases" element={<LazyRoute><Cases /></LazyRoute>} />
          <Route path="cases/funil-digital-rastreamento-origem" element={<LazyRoute><CaseLeadOrigin /></LazyRoute>} />
          <Route path="cases/wagner-moraes" element={<LazyRoute><CaseWagnerMoraes /></LazyRoute>} />
          <Route path="cases/fernandes-lopes" element={<LazyRoute><CaseFernandesLopes /></LazyRoute>} />
          <Route path="cases/natalie-barbosa" element={<LazyRoute><CaseNatalieBarbosa /></LazyRoute>} />
          <Route path="cases/too-clean" element={<LazyRoute><CaseTooClean /></LazyRoute>} />
          <Route path="cases/casa-niteroi" element={<LazyRoute><CaseCasaNiteroi /></LazyRoute>} />
          <Route path="cases/raiz-token" element={<LazyRoute><CaseRaizToken /></LazyRoute>} />
          <Route path="cases/pascual-saude" element={<LazyRoute><CasePascualSaude /></LazyRoute>} />
          <Route path="cases/podology-brasil" element={<LazyRoute><CasePodologyBrasil /></LazyRoute>} />
          <Route path="cases/landing-page-integrada-crm" element={<LazyRoute><CaseLandingCrm /></LazyRoute>} />
          <Route path="insights" element={<LazyRoute><Insights /></LazyRoute>} />
          <Route path="insights/:id" element={<LazyRoute><EditorialArticleRoute /></LazyRoute>} />
          <Route path="search" element={<LazyRoute><Search /></LazyRoute>} />
          <Route path="privacy" element={<LazyRoute><Privacy /></LazyRoute>} />
          <Route path="terms" element={<LazyRoute><Terms /></LazyRoute>} />
          <Route path="cookies" element={<LazyRoute><Cookies /></LazyRoute>} />
          <Route path="servicos/seo" element={<LazyRoute><SeoService /></LazyRoute>} />
          <Route path="servicos/trafego-pago" element={<LazyRoute><TrafficService /></LazyRoute>} />
          <Route path="servicos/criacao-de-sites" element={<LazyRoute><SitesService /></LazyRoute>} />
          <Route path="servicos/automacao-com-ia" element={<LazyRoute><AutomationService /></LazyRoute>} />
          <Route path="servicos/aplicativos-mobile" element={<LazyRoute><MobileAppsService /></LazyRoute>} />
          <Route path="servicos/solucoes-em-nuvem" element={<LazyRoute><CloudService /></LazyRoute>} />
          <Route path="marketing-para-advogados" element={<LazyRoute><MarketingAdvogados /></LazyRoute>} />
          <Route path="agencia-de-marketing-em-niteroi" element={<div className="marketing-niteroi-route"><LazyRoute><MarketingNiteroi /></LazyRoute></div>} />
          <Route path="marketing-digital-em-niteroi" element={<Navigate to="/agencia-de-marketing-em-niteroi" replace />} />
          <Route path="criacao-de-sites-em-niteroi" element={<LazyRoute><CriacaoDeSitesNiteroi /></LazyRoute>} />
          <Route path="seo-em-niteroi" element={<LazyRoute><SeoNiteroi /></LazyRoute>} />
          <Route path="trafego-pago-em-niteroi" element={<LazyRoute><TrafegoPagoNiteroi /></LazyRoute>} />
          <Route path="agencia-de-marketing-em-sao-goncalo" element={<LazyRoute><MarketingSaoGoncalo /></LazyRoute>} />
          <Route path="agencia-de-marketing-em-marica" element={<LazyRoute><MarketingMarica /></LazyRoute>} />
          <Route path="agencia-de-marketing-no-rio-de-janeiro" element={<LazyRoute><MarketingRioDeJaneiro /></LazyRoute>} />
          <Route path="agencia-de-marketing-em-petropolis" element={<LazyRoute><MarketingPetropolis /></LazyRoute>} />
          <Route path="agencia-de-marketing-em-teresopolis" element={<LazyRoute><MarketingTeresopolis /></LazyRoute>} />
          <Route path="nichos/marketing-para-clinicas" element={<LazyRoute><MarketingClinicas /></LazyRoute>} />
        </Route>
      </Routes>
      <RequiredLeadCapture />
    </Router>
  );
}

export default App;
