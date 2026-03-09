import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Insights from './pages/Insights';
import Article from './pages/Article';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="insights" element={<Insights />} />
          <Route path="article/:id" element={<Article />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
