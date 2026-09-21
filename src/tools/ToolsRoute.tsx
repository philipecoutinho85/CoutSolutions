import CacPage from './CacPage';
import GoogleAdsBudgetPlanner from './GoogleAdsBudgetPlanner';
import ToolsHub from './ToolsHub';
import './tools.css';
import './tools-polish.css';
import './mobile-overflow-fix.css';
import './budget-planner.css';

export default function ToolsRoute({ calculator = false, budgetPlanner = false }: { calculator?: boolean; budgetPlanner?: boolean }) {
  if (budgetPlanner) return <GoogleAdsBudgetPlanner />;
  return calculator ? <CacPage /> : <ToolsHub />;
}
