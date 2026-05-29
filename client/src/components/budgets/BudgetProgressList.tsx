import { BudgetComparison } from '../../types';
import { toNum, formatCurrency } from '../../utils/format';

interface Props {
  data: BudgetComparison[];
}

export function BudgetProgressList({ data }: Props) {
  return (
    <div className="space-y-3">
      {data.map((item) => {
        const pct = Math.min(item.utilization_pct, 100);
        const over = toNum(item.actual_amount) > toNum(item.budget_amount);

        return (
          <div key={item.category_id}>
            <div className="flex justify-between items-baseline mb-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: item.category_color }}
                />
                <span className="text-sm text-gray-700">{item.category_name}</span>
              </div>
              <span className={`text-xs font-medium ${over ? 'text-red-600' : 'text-gray-500'}`}>
                {formatCurrency(item.actual_amount)} / {formatCurrency(item.budget_amount)}
              </span>
            </div>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${over ? 'bg-red-500' : ''}`}
                style={{
                  width: `${pct}%`,
                  backgroundColor: over ? undefined : item.category_color,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
