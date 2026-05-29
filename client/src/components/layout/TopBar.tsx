import { MonthSelector } from '../shared/MonthSelector';

interface Props {
  month: number;
  year: number;
  onMonthChange: (month: number, year: number) => void;
}

export function TopBar({ month, year, onMonthChange }: Props) {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <h1 className="text-base font-semibold text-gray-800">Overview</h1>
      <MonthSelector month={month} year={year} onChange={onMonthChange} />
    </header>
  );
}
