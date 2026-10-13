import CacPage from './CacPage';
import FunnelPage from './FunnelPage';
import RoiRoasPage from './RoiRoasPage';
import UtmPage from './UtmPage';
import InsideSalesPage from './InsideSalesPage';
import ToolsHub from './ToolsHub';
import './tools.css';
import './tools-polish.css';
import './mobile-overflow-fix.css';
import './funnel.css';
import './growth-lab-tools.css';
import './inside-sales.css';
import './inside-sales-access.css';
import './tools-hub.css';

export default function ToolsRoute({
  calculator = false,
  funnel = false,
  roiRoas = false,
  utm = false,
  insideSales = false,
}: {
  calculator?: boolean;
  funnel?: boolean;
  roiRoas?: boolean;
  utm?: boolean;
  insideSales?: boolean;
}) {
  if (insideSales) return <InsideSalesPage />;
  if (utm) return <UtmPage />;
  if (roiRoas) return <RoiRoasPage />;
  if (funnel) return <FunnelPage />;
  if (calculator) return <CacPage />;
  return <ToolsHub />;
}
