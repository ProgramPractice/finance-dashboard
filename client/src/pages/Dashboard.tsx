import { useState } from 'react';
import { TopBar } from '../components/layout/TopBar';
import { SpendingContainer } from '../components/spending/SpendingContainer';
import { TransactionsContainer } from '../components/transactions/TransactionsContainer';
import { BudgetsContainer } from '../components/budgets/BudgetsContainer';

export function Dashboard() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());

  function handleMonthChange(m: number, y: number) {
    setMonth(m);
    setYear(y);
  }

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <TopBar month={month} year={year} onMonthChange={handleMonthChange} />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <SpendingContainer month={month} year={year} />
            <BudgetsContainer month={month} year={year} />
          </div>
          <TransactionsContainer month={month} year={year} />
        </div>
      </main>
    </div>
  );
}
