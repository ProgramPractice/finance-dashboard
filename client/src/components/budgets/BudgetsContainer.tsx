import { useBudgets } from '../../hooks/useBudgets';
import { BudgetVsActualChart } from './BudgetVsActualChart';
import { BudgetProgressList } from './BudgetProgressList';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { ErrorBanner } from '../shared/ErrorBanner';

interface Props {
  month: number;
  year: number;
}

export function BudgetsContainer({ month, year }: Props) {
  const { budgets, loading, error } = useBudgets(month, year);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">Budget vs Actual</h2>
      {loading && <LoadingSpinner />}
      {error && <ErrorBanner message={error} />}
      {!loading && !error && (
        <div className="space-y-6">
          <BudgetVsActualChart data={budgets} />
          <BudgetProgressList data={budgets} />
        </div>
      )}
    </div>
  );
}
