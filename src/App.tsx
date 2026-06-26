import { lazy, Suspense, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AnalyticsInteractionTracker from './components/AnalyticsInteractionTracker';
import AnalyticsRouteTracker from './components/AnalyticsRouteTracker';
import SeoRouteOverrides from './components/SeoRouteOverrides';
import Layout from './components/Layout';
import Home from './pages/Home';

const SalesChat = lazy(() => import('./components/SalesChat'));
const Insights = lazy(() => import('./pages/Insights'));
const Article = lazy(() => import('./pages/Article'));
const Search = lazy(() => import('./pages/Search'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Cookies = lazy(() => import('./pages/Cookies'));
const MarketingNiteroi = lazy(() => import('./pages/MarketingNiteroi'));
const CriacaoDeSitesNiteroi = lazy(() => import('./pages/CriacaoDeSitesNiteroi'));
const SeoNiteroi = lazy(() => import('./pages/SeoNiteroi'));
const TrafegoPagoNiteroi = lazy(() => import('./pages/TrafegoPagoNiteroi'));
const MarketingSaoGoncalo = lazy(() => import('./pages/MarketingSaoGoncalo'));
const MarketingMarica = lazy(() => import('./pages/MarketingMarica'));
const MarketingRioDeJaneiro = lazy(() => import('./pages/MarketingRioDeJaneiro'));
const MarketingPetropolis = lazy(() => import('./pages/MarketingPetropolis'));
const MarketingTeresopolis = lazy(() => import('./pages/MarketingTeresopolis'));
const MarketingClinicas = lazy(() => import('./pages/MarketingClinicas'));
const SeoService = lazy(() => import('./pages/SeoService'));
const TrafficService = lazy(() => import('./pages/TrafficService'));
const SitesService = lazy(() => import('./pages/SitesService'));
const AutomationService = lazy(() => import('./pages/AutomationService'));
const MobileAppsService = lazy(() => import('./pages/MobileAppsService'));
const CloudService = lazy(() => import('./pages/CloudService'));
const MarketingReferenciaArticle = lazy(() => import('./pages/MarketingReferenciaArticle'));
const PoderMarketingDigitalArticle = lazy(() => import('./pages/PoderMarketingDigitalArticle'));
const ComoEscolherAgenciaArticle = lazy(() => import('./pages/ComoEscolherAgenciaArticle'));
const SalesCRM = lazy(() => import('./pages/SalesCRM'));
const SalesControl = lazy(() => import('./pages/SalesControl'));

function LazyRoute({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

function DeferredSalesChat() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Suspense fallback={null}>
      <SalesChat />
    </Suspense>
  );
}

function App() {
  return (
    <Router>
      <AnalyticsRouteTracker />
      <AnalyticsInteractionTracker />
      <SeoRouteOverrides />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="insights" element={<LazyRoute><Insights /></LazyRoute>} />
          <Route path="insights/marketing-de-referencia-saiba-como-planejar-a-sua-estrategia" element={<LazyRoute><MarketingReferenciaArticle /></LazyRoute>} />
          <Route path="insights/o-poder-do-marketing-digital" element={<LazyRoute><PoderMarketingDigitalArticle /></LazyRoute>} />
          <Route path="insights/como-escolher-agencia-de-marketing-em-niteroi" element={<LazyRoute><ComoEscolherAgenciaArticle /></LazyRoute>} />
          <Route path="insights/:id" element={<LazyRoute><Article /></LazyRoute>} />
          <Route path="search" element={<LazyRoute><Search /></LazyRoute>} />
          <Route path="privacy" element={<LazyRoute><Privacy /></LazyRoute>} />
          <Route path="terms" element={<LazyRoute><Terms /></LazyRoute>} />
          <Route path="cookies" element={<LazyRoute><Cookies /></LazyRoute>} />
          <Route path="crm" element={<LazyRoute><SalesCRM /></LazyRoute>} />
          <Route path="controle" element={<LazyRoute><SalesControl /></LazyRoute>} />
          <Route path="atendimento" element={<LazyRoute><SalesControl /></LazyRoute>} />
          <Route path="servicos/seo" element={<LazyRoute><SeoService /></LazyRoute>} />
          <Route path="servicos/trafego-pago" element={<LazyRoute><TrafficService /></LazyRoute>} />
          <Route path="servicos/criacao-de-sites" element={<LazyRoute><SitesService /></LazyRoute>} />
          <Route path="servicos/automacao-com-ia" element={<LazyRoute><AutomationService /></LazyRoute>} />
          <Route path="servicos/aplicativos-mobile" element={<LazyRoute><MobileAppsService /></LazyRoute>} />
          <Route path="servicos/solucoes-em-nuvem" element={<LazyRoute><CloudService /></LazyRoute>} />
          <Route path="agencia-de-marketing-em-niteroi" element={<LazyRoute><MarketingNiteroi /></LazyRoute>} />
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
      <DeferredSalesChat />
    </Router>
  );
}

export default App;
