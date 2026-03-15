// ==========================================
// REGRA GLOBAL DO PROJETO (AI INSTRUCTION):
// NUNCA altere os caminhos (src) das imagens, nem modifique os arquivos SVG/PNG/JPG
// da pasta /public ou qualquer outra imagem do site automaticamente.
// O usuário gerenciará todas as imagens (incluindo o logotipo) manualmente.
// ==========================================
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="insights" element={<Insights />} />
          <Route path="article/:id" element={<Article />} />
          <Route path="search" element={<Search />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="cookies" element={<Cookies />} />
          <Route path="agencia-de-marketing-em-niteroi" element={<MarketingNiteroi />} />
          <Route path="criacao-de-sites-em-niteroi" element={<CriacaoDeSitesNiteroi />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
