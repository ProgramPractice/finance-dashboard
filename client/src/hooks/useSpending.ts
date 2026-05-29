import { useState, useEffect } from 'react';
import { CategorySpend } from '../types';
import { apiFetch } from '../api/client';

export function useSpending(month: number, year: number) {
  const [spending, setSpending] = useState<CategorySpend[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    apiFetch<CategorySpend[]>(`/api/spending/by-category?month=${month}&year=${year}`)
      .then(setSpending)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [month, year]);

  return { spending, loading, error };
}
