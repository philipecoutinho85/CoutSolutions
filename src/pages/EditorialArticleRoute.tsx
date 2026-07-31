import { Navigate, useParams } from 'react-router-dom';
import EditorialArticlePage from '../components/EditorialArticlePage';
import type { EditorialArticle } from '../components/EditorialArticlePage';
import { getEditorialArticle } from '../data/editorialArticles.mjs';

export default function EditorialArticleRoute() {
  const { id = '' } = useParams();
  const article = getEditorialArticle(id) as EditorialArticle | null;

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  return <EditorialArticlePage article={article} />;
}
