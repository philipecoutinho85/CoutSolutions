import CacPage from './CacPage';
import FunnelPage from './FunnelPage';
import ToolsHub from './ToolsHub';
import './tools.css';
import './tools-polish.css';
import './mobile-overflow-fix.css';
import './funnel.css';

export default function ToolsRoute({
  calculator = false,
  funnel = false,
}: {
  calculator?: boolean;
  funnel?: boolean;
}) {
  if (funnel) return <FunnelPage />;
  if (calculator) return <CacPage />;
  return <ToolsHub />;
}
