/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Insights from './pages/Insights';
import Article from './pages/Article';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="insights" element={<Insights />} />
          <Route path="article/:id" element={<Article />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
