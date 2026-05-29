import { useState } from 'react';
import { TransactionRow } from '../../types';
import { formatCurrency, formatDate } from '../../utils/format';

interface Props {
  transactions: TransactionRow[];
}

export function RecentTransactionsTable({ transactions }: Props) {
  const [query, setQuery] = useState('');

  const filtered = query
    ? transactions.filter((t) =>
        t.description.toLowerCase().includes(query.toLowerCase())
      )
    : transactions;

  return (
    <div>
      <input
        type="search"
        placeholder="Search transactions..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-4 w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
      />
      {filtered.length === 0 ? (
        <p className="text-sm text-gray-400 py-8 text-center">No transactions found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left font-medium text-gray-500 pb-2 pr-4">Date</th>
                <th className="text-left font-medium text-gray-500 pb-2 pr-4">Description</th>
                <th className="text-left font-medium text-gray-500 pb-2 pr-4">Category</th>
                <th className="text-right font-medium text-gray-500 pb-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-2.5 pr-4 text-gray-500 whitespace-nowrap">
                    {formatDate(t.transaction_date)}
                  </td>
                  <td className="py-2.5 pr-4 text-gray-800">{t.description}</td>
                  <td className="py-2.5 pr-4">
                    <span
                      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
                      style={{ backgroundColor: t.category_color }}
                    >
                      {t.category_name}
                    </span>
                  </td>
                  <td className="py-2.5 text-right font-medium text-gray-800">
                    {formatCurrency(t.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
