import { useState, useEffect } from 'react';
import { BudgetComparison } from '../types';
import { apiFetch } from '../api/client';

export function useBudgets(month: number, year: number) {
  const [budgets, setBudgets] = useState<BudgetComparison[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    apiFetch<BudgetComparison[]>(`/api/budgets?month=${month}&year=${year}`)
      .then(setBudgets)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [month, year]);

  return { budgets, loading, error };
}
