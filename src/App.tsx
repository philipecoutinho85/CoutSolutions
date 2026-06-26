import { lazy, Suspense } from 'react';
import type { ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AnalyticsInteractionTracker from './components/AnalyticsInteractionTracker';
import AnalyticsRouteTracker from './components/AnalyticsRouteTracker';
import SeoRouteOverrides from './components/SeoRouteOverrides';
import SalesChat from './components/SalesChat';
import Layout from './components/Layout';
import Home from './pages/Home';
import Insights from './pages/Insights';
import Article from './pages/Article';
import Search from './pages/Search';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Cookies from './pages/Cookies';
import MarketingNiteroi from './pages/MarketingNiteroi';
import CriacaoDeSitesNiteroi from './pages/CriacaoDeSitesNiteroi';
import SeoNiteroi from './pages/SeoNiteroi';
import TrafegoPagoNiteroi from './pages/TrafegoPagoNiteroi';
import MarketingSaoGoncalo from './pages/MarketingSaoGoncalo';
import MarketingMarica from './pages/MarketingMarica';
import MarketingRioDeJaneiro from './pages/MarketingRioDeJaneiro';
import MarketingPetropolis from './pages/MarketingPetropolis';
import MarketingTeresopolis from './pages/MarketingTeresopolis';
import MarketingClinicas from './pages/MarketingClinicas';
import SeoService from './pages/SeoService';
import TrafficService from './pages/TrafficService';
import SitesService from './pages/SitesService';
import AutomationService from './pages/AutomationService';
import MobileAppsService from './pages/MobileAppsService';
import CloudService from './pages/CloudService';
import MarketingReferenciaArticle from './pages/MarketingReferenciaArticle';
import PoderMarketingDigitalArticle from './pages/PoderMarketingDigitalArticle';

const SalesCRM = lazy(() => import('./pages/SalesCRM'));
const SalesControl = lazy(() => import('./pages/SalesControl'));

function LazyAdminRoute({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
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
          <Route path="insights" element={<Insights />} />
          <Route path="insights/marketing-de-referencia-saiba-como-planejar-a-sua-estrategia" element={<MarketingReferenciaArticle />} />
          <Route path="insights/o-poder-do-marketing-digital" element={<PoderMarketingDigitalArticle />} />
          <Route path="insights/:id" element={<Article />} />
          <Route path="search" element={<Search />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="cookies" element={<Cookies />} />
          <Route path="crm" element={<LazyAdminRoute><SalesCRM /></LazyAdminRoute>} />
          <Route path="controle" element={<LazyAdminRoute><SalesControl /></LazyAdminRoute>} />
          <Route path="atendimento" element={<LazyAdminRoute><SalesControl /></LazyAdminRoute>} />
          <Route path="servicos/seo" element={<SeoService />} />
          <Route path="servicos/trafego-pago" element={<TrafficService />} />
          <Route path="servicos/criacao-de-sites" element={<SitesService />} />
          <Route path="servicos/automacao-com-ia" element={<AutomationService />} />
          <Route path="servicos/aplicativos-mobile" element={<MobileAppsService />} />
          <Route path="servicos/solucoes-em-nuvem" element={<CloudService />} />
          <Route path="agencia-de-marketing-em-niteroi" element={<MarketingNiteroi />} />
          <Route path="criacao-de-sites-em-niteroi" element={<CriacaoDeSitesNiteroi />} />
          <Route path="seo-em-niteroi" element={<SeoNiteroi />} />
          <Route path="trafego-pago-em-niteroi" element={<TrafegoPagoNiteroi />} />
          <Route path="agencia-de-marketing-em-sao-goncalo" element={<MarketingSaoGoncalo />} />
          <Route path="agencia-de-marketing-em-marica" element={<MarketingMarica />} />
          <Route path="agencia-de-marketing-no-rio-de-janeiro" element={<MarketingRioDeJaneiro />} />
          <Route path="agencia-de-marketing-em-petropolis" element={<MarketingPetropolis />} />
          <Route path="agencia-de-marketing-em-teresopolis" element={<MarketingTeresopolis />} />
          <Route path="nichos/marketing-para-clinicas" element={<MarketingClinicas />} />
        </Route>
      </Routes>
      <SalesChat />
    </Router>
  );
}

export default App;
