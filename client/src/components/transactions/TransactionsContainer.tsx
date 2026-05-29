import { useTransactions } from '../../hooks/useTransactions';
import { RecentTransactionsTable } from './RecentTransactionsTable';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { ErrorBanner } from '../shared/ErrorBanner';

interface Props {
  month: number;
  year: number;
}

export function TransactionsContainer({ month, year }: Props) {
  const { transactions, loading, error } = useTransactions(month, year);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">Recent Transactions</h2>
      {loading && <LoadingSpinner />}
      {error && <ErrorBanner message={error} />}
      {!loading && !error && <RecentTransactionsTable transactions={transactions} />}
    </div>
  );
}
