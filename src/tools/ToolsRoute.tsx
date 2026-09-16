import CacPage from './CacPage';
import ToolsHub from './ToolsHub';
import './tools.css';
import './tools-polish.css';
export default function ToolsRoute({ calculator = false }: { calculator?: boolean }) { return calculator ? <CacPage /> : <ToolsHub />; }
