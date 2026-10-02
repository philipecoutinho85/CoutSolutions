import { useParams } from 'react-router-dom';
import NotFound from './NotFound';
import EditorialArticlePage from '../components/EditorialArticlePage';
import type { EditorialArticle } from '../components/EditorialArticlePage';
import { getEditorialArticle } from '../data/editorialArticles.mjs';
import { leadQualificationArticle } from '../data/leadQualificationArticle.mjs';
import { enhanceLeadQualificationArticle } from '../data/leadQualificationEnhancements.mjs';
import { salesGrowthArticle } from '../data/salesGrowthArticle.mjs';
import { claudeWatermarkArticle } from '../data/claudeWatermarkArticle.mjs';
import { sitePriceNiteroiArticle } from '../data/sitePriceNiteroiArticle.mjs';
import { googleAdsBudgetNiteroiArticle } from '../data/googleAdsBudgetNiteroiArticle.mjs';
import { googleVsMetaNiteroiArticle } from '../data/googleVsMetaNiteroiArticle.mjs';
import { paidTrafficManagementCostNiteroiArticle } from '../data/paidTrafficManagementCostNiteroiArticle.mjs';
import { agenciaVsEquipeNiteroiArticle } from '../data/agenciaVsEquipeNiteroiArticle.mjs';
import { prospectarClientesAdvocaciaArticle } from '../data/prospectarClientesAdvocaciaArticle.mjs';
import { insideSalesArticles } from '../data/insideSalesArticles.mjs';
import { agenciaMarketingCostNiteroiArticle } from '../data/agenciaMarketingCostNiteroiArticle.mjs';
import { applyArticleVisualOverride } from '../data/articleVisualOverrides.mjs';
export default function EditorialArticleRoute(){const{id=''}=useParams();const insideSalesArticle=insideSalesArticles.find(item=>item.slug===id);const sourceArticle=id===agenciaMarketingCostNiteroiArticle.slug?agenciaMarketingCostNiteroiArticle:id===prospectarClientesAdvocaciaArticle.slug?prospectarClientesAdvocaciaArticle:id===agenciaVsEquipeNiteroiArticle.slug?agenciaVsEquipeNiteroiArticle:id===paidTrafficManagementCostNiteroiArticle.slug?paidTrafficManagementCostNiteroiArticle:id===googleVsMetaNiteroiArticle.slug?googleVsMetaNiteroiArticle:id===googleAdsBudgetNiteroiArticle.slug?googleAdsBudgetNiteroiArticle:id===sitePriceNiteroiArticle.slug?sitePriceNiteroiArticle:id===leadQualificationArticle.slug?enhanceLeadQualificationArticle(leadQualificationArticle):id===salesGrowthArticle.slug?salesGrowthArticle:id===claudeWatermarkArticle.slug?claudeWatermarkArticle:insideSalesArticle??getEditorialArticle(id);const article=applyArticleVisualOverride(sourceArticle) as EditorialArticle|null;if(!article)return <NotFound/>;return <EditorialArticlePage article={article}/>}
