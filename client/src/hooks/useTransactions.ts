import { useState, useEffect } from 'react';
import { TransactionRow } from '../types';
import { apiFetch } from '../api/client';

export function useTransactions(month: number, year: number) {
  const [transactions, setTransactions] = useState<TransactionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    apiFetch<TransactionRow[]>(`/api/transactions?month=${month}&year=${year}&limit=20`)
      .then(setTransactions)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [month, year]);

  return { transactions, loading, error };
}
