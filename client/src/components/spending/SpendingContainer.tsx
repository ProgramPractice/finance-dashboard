import { useSpending } from '../../hooks/useSpending';
import { SpendingByCategoryChart } from './SpendingByCategoryChart';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { ErrorBanner } from '../shared/ErrorBanner';

interface Props {
  month: number;
  year: number;
}

export function SpendingContainer({ month, year }: Props) {
  const { spending, loading, error } = useSpending(month, year);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">Spending by Category</h2>
      {loading && <LoadingSpinner />}
      {error && <ErrorBanner message={error} />}
      {!loading && !error && <SpendingByCategoryChart data={spending} />}
    </div>
  );
}
